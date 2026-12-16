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
let approximateLocation = null;
const LOCATION_KEY = 'miniRailway.ipLocation.v1';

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
    wagons: Number(s.wagons || 0),
    location_lat: activeSession.location_lat ?? null,
    location_lon: activeSession.location_lon ?? null,
    location_country: activeSession.location_country ?? null,
    location_country_code: activeSession.location_country_code ?? null,
    location_region: activeSession.location_region ?? null,
    location_city: activeSession.location_city ?? null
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
  if (getConsent() === 'no' || !navigator.onLine) return;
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

async function getApproximateLocation() {
  if (approximateLocation) return approximateLocation;
  try {
    const cached = JSON.parse(localStorage.getItem(LOCATION_KEY) || 'null');
    if (cached && cached.country_code) {
      approximateLocation = cached;
      return cached;
    }
  } catch {}

  // Geolocalización por IP: no solicita permiso del navegador y no guarda la IP.
  // El proveedor externo recibe la IP para estimar país, región y ciudad.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(
      'https://ipwho.is/?fields=success,country,country_code,region,city,latitude,longitude',
      { signal: controller.signal, cache: 'no-store', credentials: 'omit' }
    );
    if (!response.ok) return null;
    const data = await response.json();
    if (!data.success || !data.country_code) return null;

    // Redondeo adicional: coordenadas aproximadas de unos 10 km.
    const loc = {
      country: String(data.country || '').slice(0, 80),
      country_code: String(data.country_code || '').slice(0, 2).toUpperCase(),
      region: String(data.region || '').slice(0, 100),
      city: String(data.city || '').slice(0, 100),
      lat: Number.isFinite(Number(data.latitude)) ? Math.round(Number(data.latitude) * 10) / 10 : null,
      lon: Number.isFinite(Number(data.longitude)) ? Math.round(Number(data.longitude) * 10) / 10 : null
    };
    approximateLocation = loc;
    try { localStorage.setItem(LOCATION_KEY, JSON.stringify(loc)); } catch {}
    return loc;
  } catch (error) {
    console.info('Ubicación aproximada por IP no disponible:', error?.message || error);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function startGame(detail = {}) {
  if (getConsent() === 'no') return;
  if (activeSession) await saveActiveSession('abandoned', 'abandoned');
  const s = snapshot();
  const locationPromise = getApproximateLocation();
  activeSession = {
    id: uuid(), user_id: userId, map_id: detail.mapId || s.mapId,
    mode: detail.mode || s.mode || 'classic', rail_type: detail.railType || s.railType || 'local',
    started_at: new Date().toISOString(), status: 'playing', outcome: null,
    location_lat: null, location_lon: null,
    location_country: null, location_country_code: null,
    location_region: null, location_city: null
  };
  const sessionId = activeSession.id;
  sessionStartedAt = Date.now();
  await recordEvent('game_started', { map_id: activeSession.map_id, mode: activeSession.mode, rail_type: activeSession.rail_type, platform, app_version: APP_VERSION });
  await saveActiveSession('playing');
  locationPromise.then(async loc => {
    if (!loc || activeSession?.id !== sessionId) return;
    Object.assign(activeSession, {
      location_lat: loc.lat, location_lon: loc.lon,
      location_country: loc.country, location_country_code: loc.country_code,
      location_region: loc.region, location_city: loc.city
    });
    await saveActiveSession(activeSession.status, activeSession.outcome);
  }).catch(() => {});
}

async function endGame(detail = {}) {
  if (!activeSession || activeSession.status === 'finished' || getConsent() === 'no') return;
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
    setStatus('Sincronización desactivada · juego local');
    if (consentNode) consentNode.hidden = true;
  },
  async enableAnalytics() {
    setConsent('yes');
    if (consentNode) consentNode.hidden = true;
    setStatus('Conectando con Supabase…');
    await initializeCloud();
    await flushPending();
  }
};

const privacyButton = document.createElement('button');
privacyButton.type = 'button';
privacyButton.textContent = 'Privacidad y sincronización';
privacyButton.style.cssText = 'display:block;margin:4px auto;padding:4px 9px;font-size:11px';
statusNode?.after(privacyButton);
privacyButton.addEventListener('click', () => {
  if (!consentNode) return;
  consentNode.hidden = !consentNode.hidden;
});
const consent = getConsent();
if (consent === 'no') {
  if (consentNode) consentNode.hidden = false;
  setStatus('Sincronización desactivada · juego local');
} else {
  // La sincronización de estadísticas de juego queda activa por defecto en instalaciones nuevas.
  if (consent !== 'yes') setConsent('yes');
  if (consentNode) consentNode.hidden = true;
  setStatus('Estadísticas de juego activas · sincronización automática');
  initializeCloud();
}

window.addEventListener('mr:game-start', event => { startGame(event.detail || {}); });
window.addEventListener('mr:game-end', event => { endGame(event.detail || {}); });
window.addEventListener('pagehide', () => { if (activeSession) saveActiveSession('playing'); });
setInterval(() => { if (getConsent() !== 'no' && !supabase && navigator.onLine) initializeCloud(); }, 60000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') flushPending(); });
