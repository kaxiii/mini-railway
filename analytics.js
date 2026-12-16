import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, APP_VERSION } from './supabase-config.js';

const CONSENT_KEY = 'miniRailway.cloudConsent.v1';
const PENDING_KEY = 'miniRailway.cloudPending.v1';
const statusNode = document.getElementById('cloudStatus');
const consentNode = document.getElementById('cloudConsent');
const acceptNode = document.getElementById('cloudAccept');
const rejectNode = document.getElementById('cloudReject');
let supabase = null;
let userId = null;
let activeSession = null;
let sessionStartedAt = 0;
let syncTimer = null;
let initialized = false;
let initializationPromise = null;

const platform = (() => {
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
  return 'desktop';
})();

function setStatus(message) {
  if (statusNode) statusNode.textContent = message;
}
function readPending() {
  try { return JSON.parse(localStorage.getItem(PENDING_KEY) || '{"sessions":[],"events":[]}'); }
  catch { return { sessions: [], events: [] }; }
}
function writePending(value) {
  try { localStorage.setItem(PENDING_KEY, JSON.stringify(value)); } catch {}
}
function uuid() {
  return crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
}
function snapshot() {
  try { return window.MiniRailwayBridge?.snapshot?.() || {}; } catch { return {}; }
}
function getConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
}
function setConsent(value) {
  try { localStorage.setItem(CONSENT_KEY, value); } catch {}
}

async function initializeCloud() {
  if (supabase) return true;
  if (initializationPromise) return initializationPromise;
  if (initialized) initialized = false;
  initializationPromise = (async () => {
    try {
      // Carga opcional: si no hay Internet, el juego sigue funcionando en local.
      const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
      supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true, flowType: 'pkce' },
        global: { headers: { 'x-mini-railway-version': APP_VERSION } }
      });
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      if (data.session?.user) userId = data.session.user.id;
      else {
        const { data: anon, error: anonError } = await supabase.auth.signInAnonymously();
        if (anonError) throw anonError;
        userId = anon.user.id;
      }
      initialized = true;
      setStatus('Estadísticas en la nube activas · jugador anónimo');
      await recordEvent('app_open', { platform, app_version: APP_VERSION });
      try { await syncPersonalRecords(); } catch (error) { console.warn('Récords en la nube no disponibles todavía:', error.message); }
      await flushPending();
      if (!syncTimer) syncTimer = setInterval(flushPending, 60000);
      window.addEventListener('online', flushPending);
      return true;
    } catch (error) {
      console.warn('Mini RailWay: Supabase no disponible', error);
      supabase = null;
      userId = null;
      initialized = false;
      const message = String(error?.message || error || 'Error de conexión');
      setStatus(message.toLowerCase().includes('anonymous') || message.toLowerCase().includes('disabled')
        ? 'Supabase conectado, pero debes activar Anonymous Sign-Ins en Authentication.'
        : 'Estadísticas no disponibles · el juego sigue funcionando en local');
      return false;
    }
  })();
  const result = await initializationPromise;
  initializationPromise = null;
  return result;
}

async function ensureUser() {
  if (!supabase && !(await initializeCloud())) return null;
  if (userId) return userId;
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  if (data.session?.user) userId = data.session.user.id;
  else {
    const { data: anon, error: anonError } = await supabase.auth.signInAnonymously();
    if (anonError) throw anonError;
    userId = anon.user.id;
  }
  return userId;
}

async function syncPersonalRecords() {
  if (!supabase || !userId) return;
  const { data, error } = await supabase.from('map_records').select('map_id,passengers');
  if (error) throw error;
  for (const row of data || []) window.MiniRailwayBridge?.mergeRecord?.(row.map_id, Number(row.passengers));
}

async function savePersonalRecord(mapId, passengers, mode) {
  if (mode !== 'classic' || !mapId || !Number.isFinite(passengers)) return;
  try {
    const uid = await ensureUser();
    const { data: current, error: readError } = await supabase.from('map_records').select('passengers').eq('user_id', uid).eq('map_id', mapId).maybeSingle();
    if (readError) throw readError;
    const best = Math.max(Number(current?.passengers || 0), Math.floor(passengers));
    const { error } = await supabase.from('map_records').upsert({ user_id: uid, map_id: mapId, passengers: best, mode: 'classic', updated_at: new Date().toISOString() }, { onConflict: 'user_id,map_id' });
    if (error) throw error;
    window.MiniRailwayBridge?.mergeRecord?.(mapId, best);
  } catch (error) { console.warn('No se pudo sincronizar el récord personal:', error.message); }
}

async function recordEvent(eventName, properties = {}) {
  const event = { id: uuid(), event_name: eventName, properties, created_at: new Date().toISOString() };
  try {
    const uid = await ensureUser();
    if (!uid) throw new Error('No hay sesión de jugador');
    const { error } = await supabase.from('analytics_events').insert({ ...event, user_id: uid });
    if (error) throw error;
  } catch (error) {
    const pending = readPending();
    pending.events.push(event);
    pending.events = pending.events.slice(-150);
    writePending(pending);
    if (navigator.onLine) console.warn('Evento pendiente de sincronización:', error.message);
  }
}

function buildSession(status = 'playing', outcome = null) {
  const s = snapshot();
  if (!activeSession) return null;
  return {
    id: activeSession.id,
    user_id: userId || activeSession.user_id,
    map_id: s.mapId || activeSession.map_id,
    mode: s.mode || activeSession.mode || 'classic',
    rail_type: s.railType || activeSession.rail_type || 'local',
    app_version: APP_VERSION,
    platform,
    started_at: activeSession.started_at,
    ended_at: status === 'finished' ? new Date().toISOString() : null,
    status,
    outcome,
    duration_seconds: Math.max(0, Math.round((Date.now() - sessionStartedAt) / 1000)),
    game_minutes: Number(s.gameMinutes || 0),
    passengers_transported: Number(s.passengersTransported || 0),
    delayed_passengers: Number(s.delayedPassengers || 0),
    lines_built: Number(s.linesBuilt || 0),
    trains: Number(s.trains || 0),
    wagons: Number(s.wagons || 0)
  };
}

function queueSession(row) {
  const pending = readPending();
  const index = pending.sessions.findIndex(item => item.id === row.id);
  if (index >= 0) pending.sessions[index] = row;
  else pending.sessions.push(row);
  pending.sessions = pending.sessions.slice(-50);
  writePending(pending);
}

async function saveActiveSession(status = 'playing', outcome = null) {
  const row = buildSession(status, outcome);
  if (!row) return;
  queueSession(row);
  await flushPending();
}

async function flushPending() {
  if (!getConsent() || getConsent() !== 'yes' || !navigator.onLine) return;
  try {
    const uid = await ensureUser();
    if (!uid) return;
    const pending = readPending();
    const remainingSessions = [];
    for (const row of pending.sessions) {
      const { error } = await supabase.from('game_sessions').upsert({ ...row, user_id: uid }, { onConflict: 'id' });
      if (error) { remainingSessions.push(row); console.warn('No se pudo sincronizar partida:', error.message); }
    }
    const remainingEvents = [];
    for (const event of pending.events) {
      const { error } = await supabase.from('analytics_events').upsert({ ...event, user_id: uid }, { onConflict: 'id' });
      if (error) { remainingEvents.push(event); console.warn('No se pudo sincronizar evento:', error.message); }
    }
    writePending({ sessions: remainingSessions, events: remainingEvents });
    if (activeSession) {
      const row = buildSession(activeSession.status || 'playing', activeSession.outcome || null);
      if (row) {
        const { error } = await supabase.from('game_sessions').upsert({ ...row, user_id: uid }, { onConflict: 'id' });
        if (error) console.warn('No se pudo actualizar la sesión:', error.message);
        else {
          const left = readPending();
          left.sessions = left.sessions.filter(item => item.id !== row.id);
          writePending(left);
        }
      }
    }
  } catch (error) {
    console.warn('Sincronización pendiente:', error.message || error);
  }
}

async function startGame(detail = {}) {
  if (!getConsent() || getConsent() !== 'yes') return;
  if (activeSession) await saveActiveSession('abandoned', 'abandoned');
  const s = snapshot();
  activeSession = {
    id: uuid(), user_id: userId, map_id: detail.mapId || s.mapId,
    mode: detail.mode || s.mode || 'classic', rail_type: detail.railType || s.railType || 'local',
    started_at: new Date().toISOString(), status: 'playing', outcome: null
  };
  sessionStartedAt = Date.now();
  await recordEvent('game_started', { map_id: activeSession.map_id, mode: activeSession.mode, rail_type: activeSession.rail_type, platform, app_version: APP_VERSION });
  await saveActiveSession('playing');
}

async function endGame(detail = {}) {
  if (!activeSession || activeSession.status === 'finished' || !getConsent() || getConsent() !== 'yes') return;
  activeSession.status = 'finished';
  activeSession.outcome = detail.outcome || 'unknown';
  await saveActiveSession('finished', activeSession.outcome);
  const s = snapshot();
  const endSnapshot = snapshot();
  await savePersonalRecord(endSnapshot.mapId, endSnapshot.passengersTransported || 0, endSnapshot.mode || 'classic');
  await recordEvent('game_finished', {
    map_id: endSnapshot.mapId, mode: endSnapshot.mode, outcome: activeSession.outcome,
    passengers_transported: endSnapshot.passengersTransported || 0,
    game_minutes: endSnapshot.gameMinutes || 0, platform, app_version: APP_VERSION
  });
  activeSession = null;
  sessionStartedAt = 0;
}

// Preparado para vincular una identidad más adelante, sin cambiar el user_id ni perder partidas.
async function linkEmail(email) {
  if (!(await ensureUser())) throw new Error('No hay sesión activa');
  const { data, error } = await supabase.auth.updateUser({ email });
  if (error) throw error;
  return data;
}
async function linkGoogle() {
  if (!(await ensureUser())) throw new Error('No hay sesión activa');
  const { data, error } = await supabase.auth.linkIdentity({ provider: 'google' });
  if (error) throw error;
  return data;
}
window.MiniRailwayCloud = {
  getStatus: () => ({ enabled: !!supabase, userId, consent: getConsent() }),
  linkEmail,
  linkGoogle,
  async refresh() { await flushPending(); },
  async disableAnalytics() {
    setConsent('no');
    activeSession = null;
    writePending({ sessions: [], events: [] });
    setStatus('Estadísticas desactivadas · juego local');
  },
  async enableAnalytics() { setConsent('yes'); await initializeCloud(); await flushPending(); }
};

acceptNode?.addEventListener('click', async () => {
  setConsent('yes');
  consentNode.hidden = true;
  setStatus('Conectando con Supabase…');
  await initializeCloud();
});
rejectNode?.addEventListener('click', () => {
  setConsent('no');
  activeSession = null;
  writePending({ sessions: [], events: [] });
  consentNode.hidden = true;
  setStatus('Estadísticas desactivadas · juego local');
});

const privacyButton = document.createElement('button');
privacyButton.type = 'button'; privacyButton.textContent = 'Privacidad'; privacyButton.style.cssText = 'display:block;margin:4px auto;padding:4px 9px;font-size:11px';
statusNode?.after(privacyButton);
privacyButton.addEventListener('click', () => { consentNode.hidden = !consentNode.hidden; });
const consent = getConsent();
if (consent === 'yes') {
  consentNode.hidden = true;
  setStatus('Conectando con Supabase…');
  initializeCloud();
} else if (consent === 'no') {
  consentNode.hidden = true;
  setStatus('Estadísticas desactivadas · juego local');
} else {
  consentNode.hidden = false;
  setStatus('Elige si quieres compartir estadísticas anónimas');
}
window.addEventListener('mr:game-start', event => { startGame(event.detail || {}); });
window.addEventListener('mr:game-end', event => { endGame(event.detail || {}); });
window.addEventListener('pagehide', () => { if (activeSession) saveActiveSession('playing'); });
setInterval(() => { if (getConsent() === 'yes' && !supabase && navigator.onLine) initializeCloud(); }, 60000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') flushPending(); });
