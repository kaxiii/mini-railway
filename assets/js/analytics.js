import {

     SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, APP_VERSION 
}

 from './supabase-config.js';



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


let clientPromise = null, sessionPromise = null, flushPromise = null;


let accountBusy = false, currentUser = null;


const GUEST_BACKUP = 'miniRailway.guestRecords.v1';


const AUTH_RETURN = 'miniRailway.authReturn.v1';


const HOME_URL = location.origin === 'https://kaxiii.github.io'
  ? 'https://kaxiii.github.io/mini-railway/'
  : new URL('./', location.href).href;


const callbackParams = new URLSearchParams(location.search);


const callbackHash = new URLSearchParams(location.hash.slice(1));


const callbackError = callbackParams.get('error_code') || callbackHash.get('error_code') || callbackParams.get('error') || callbackHash.get('error');


const isAuthReturn = !!(callbackError || callbackParams.has('code') || callbackHash.has('access_token'));


function safeRead(key) {

     try {

         return JSON.parse(localStorage.getItem(key) || 'null');

 
  
  }

     catch {

         return null;

 
  
  }

 
}


function safeWrite(key, value) {

     try {

         localStorage.setItem(key, JSON.stringify(value));

 
  
  }

     catch {

  
  }

 
}


function clearReturn() {

     try {

         sessionStorage.removeItem(AUTH_RETURN);

 
  
  }

     catch {

  
  }

 
}


function tellAccount(message, show = false) {


      window.dispatchEvent(new CustomEvent('mr:account-message', {

         detail: {

             message, show 
    
    }

 
  
  }

    ));


}


function accountError(error) {


      const code = error?.code || String(error?.message || error || '');


      if (/email_exists|identity_already_exists|already.*(registered|linked|in use)|user_already_exists/i.test(code))
    return 'Esa cuenta ya existe. Selecciona «Entrar en mi cuenta» en lugar de vincularla al invitado.';


      if (/otp_expired|flow_state|code_verifier|bad_code_verifier|expired/i.test(code))
    return 'El enlace ha caducado o se abrió en otro navegador. Solicita uno nuevo y ábrelo en el mismo navegador.';


      if (/manual.*link|identity.*link.*disabled/i.test(code)) return 'La vinculación manual no está habilitada en Supabase.';


      if (/bearer|session|jwt/i.test(code)) return 'No hay una sesión válida. Recarga el juego e inténtalo de nuevo.';


      if (/rate.limit|over_email_send_rate_limit|too many/i.test(code)) return 'Demasiadas solicitudes. Espera unos minutos antes de volver a intentarlo.';


      if (/signup_disabled|user_not_found|otp_disabled/i.test(code)) return 'No se encontró una cuenta habilitada. Si eres nuevo, selecciona «Vincular invitado».';


      if (/access_denied|cancel/i.test(code)) return 'El acceso se canceló. Puedes volver a intentarlo.';


      if (error?.message && /^[¿¡]|[áéíóúñ]|^Primero |^Activa |^Hay otra |^Algunos /i.test(error.message)) return error.message;


      console.warn('Error de acceso:', error?.code || error?.message || error);


      return 'No se pudo completar el acceso. Comprueba tu conexión y la configuración de Supabase.';


}


function applyUser(user) {


      const previous = userId;


      currentUser = user || null;


      userId = user?.id || null;


      if (userId) window.MiniRailwayBridge?.switchRecordProfile?.(userId);


      else if (previous) window.MiniRailwayBridge?.switchRecordProfile?.('local');


      if (previous && userId !== previous) activeSession = null;


      window.dispatchEvent(new CustomEvent('mr:account-changed', {

         detail: {

             user: currentUser 
    
    }

 
  
  }

    ));


      if (getConsent() === 'no') setStatus('Estadísticas desactivadas · juego local');


      else if (currentUser) setStatus(currentUser.is_anonymous ? 'Estadísticas en la nube activas · jugador invitado' : 'Estadísticas en la nube activas · sesión iniciada');


}


let approximateLocation = null;


const LOCATION_KEY = 'miniRailway.ipLocation.v1';



const platform = (() => {


      const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
  return 'desktop';
}

)();



function setStatus(message) {


      if (statusNode) statusNode.textContent = message;


}


function readPending() {


      try {

         return JSON.parse(localStorage.getItem(PENDING_KEY) || '{"sessions":[],"events":[]}');

 
  
  }


      catch {

         return {

             sessions: [], events: [] 
    
    }

        ;

 
  
  }


}


function writePending(value) {


      try {

         localStorage.setItem(PENDING_KEY, JSON.stringify(value));

 
  
  }

     catch {

  
  }


}


function uuid() {


      return crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {

         const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); 
  
  }

    );


}


function snapshot() {


      try {

         return window.MiniRailwayBridge?.snapshot?.() || {

    
    }

        ;

 
  
  }

     catch {

         return {

    
    }

        ;

 
  
  }


}


function getConsent() {


      try {

         return localStorage.getItem(CONSENT_KEY);

 
  
  }

     catch {

         return null;

 
  
  }


}


function setConsent(value) {


      try {

         localStorage.setItem(CONSENT_KEY, value);

 
  
  }

     catch {

  
  }


}



async function getClient() {


      if (supabase) return supabase;


      if (clientPromise) return clientPromise;


      clientPromise = (async () => {


            const {

             createClient 
    
    }

         = await import('https://esm.sh/@supabase/supabase-js@2');
    supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {


                  auth: {

                 autoRefreshToken: true, persistSession: true, detectSessionInUrl: true, flowType: 'pkce' 
      
      }

            ,
      global: {

                 headers: {

                     'x-mini-railway-version': APP_VERSION 
        
        }

 
      
      }


    
    
    }

        );
    supabase.auth.onAuthStateChange((event, session) => {


                  // No esperar otras llamadas de Supabase dentro de este callback.
      setTimeout(() => {


                        applyUser(session?.user || null);
        if (session?.user && ['SIGNED_IN', 'USER_UPDATED'].includes(event) && getConsent() !== 'no' && !accountBusy) {


                              syncPersonalRecords().catch(console.warn);syncPersonalWins().catch(console.warn);syncProgression();
        
        
        }


      
      
      }

            , 0);
    
    
    }

        );
    return supabase;
  
  
  }

    )();


      try {

         return await clientPromise;

 
  
  }


      finally {

         clientPromise = null;

 
  
  }


}



async function ensureSession(allowAnonymous = true) {


      if (sessionPromise) return sessionPromise;


      sessionPromise = (async () => {


            const db = await getClient();
    const {

             data, error 
    
    }

         = await db.auth.getSession();
    if (error) throw error;
    let session = data?.session;
    if (!session && allowAnonymous) {


                  const result = await db.auth.signInAnonymously();
      if (result.error) throw result.error;
      session = result.data?.session;
    
    
    }


            if (!session?.access_token) return null;
    applyUser(session.user);
    return session;
  
  
  }

    )();


      try {

         return await sessionPromise;

 
  
  }


      finally {

         sessionPromise = null;

 
  
  }


}


async function initializeCloud() {


      if (initialized) return true;


      if (initializationPromise) return initializationPromise;


      initializationPromise = (async () => {


            try {


                  const session = await ensureSession(getConsent() !== 'no');
      if (!session) return false;
      initialized = true;
      if (getConsent() !== 'no') {


                        // Los datos pendientes anteriores conservan su propietario.
        const pending = readPending();
        pending.events = pending.events.map(e => ({

                     ...e, user_id: e.user_id || session.user.id 
        
        }

                ));
        pending.sessions = pending.sessions.map(e => ({

                     ...e, user_id: e.user_id || session.user.id 
        
        }

                ));
        writePending(pending);
        await recordEvent('app_open', {

                     platform, app_version: APP_VERSION 
        
        }

                );
        try {

                     await syncPersonalRecords(); 
        
        }

                 catch (error) {

                     console.warn('Récords en la nube:', error.message); 
        
        }


                        await flushPending();
        try {

                     await syncPersonalWins();await syncProgression(); 
        
        }

                 catch (error) {

                     console.warn('Victorias en la nube:', error.message); 
        
        }


      
      
      }


                  if (!syncTimer) syncTimer = setInterval(flushPending, 60000);
      return true;
    
    
    }

         catch (error) {


                  initialized = false;
      console.warn('Mini RailWay: Supabase no disponible', error);
      if (getConsent() !== 'no') setStatus('Estadísticas no disponibles · el juego sigue funcionando en local');
      return false;
    
    
    }


  
  
  }

    )();


      try {

         return await initializationPromise;

 
  
  }


      finally {

         initializationPromise = null;

 
  
  }


}


async function ensureUser() {


      if (accountBusy || getConsent() === 'no') return null;


      return (await ensureSession(true))?.user?.id || null;


}



let syncRecordsPromise=null,syncWinsPromise=null;


async function syncPersonalWins(){


     const uid=userId;

    if(!supabase||!uid||getConsent()==='no')return;


     if(syncWinsPromise)return syncWinsPromise;


     syncWinsPromise=(async()=>{


          const won=new Set();let from=0;
  for(;;){


               const {

                data,error
      
      }

            =await supabase.from('game_sessions').select('map_id').eq('user_id',uid).eq('mode','classic').eq('outcome','victory').range(from,from+999);
   if(error)throw error;if(uid!==userId||getConsent()==='no')return;
   for(const row of data||[])if(row.map_id)won.add(row.map_id);
   if(!data||data.length<1000)break;from+=1000;
  
    
    }


          if(uid===userId&&won.size)window.MiniRailwayBridge?.mergeVictories?.([...won]);
 
  
  }

    )();


     try{

        return await syncWinsPromise
  
  }

    finally{

        syncWinsPromise=null
  
  }


}


let progressionSyncPromise=null,progressionSyncAgain=false;
async function syncProgression(){
 if(!supabase||!userId||getConsent()==='no'||!navigator.onLine)return;
 if(progressionSyncPromise){progressionSyncAgain=true;return progressionSyncPromise}
 const uid=userId;
 progressionSyncPromise=(async()=>{
  const {data,error}=await supabase.rpc('get_my_map_unlocks');if(error)throw error;
  if(uid!==userId||getConsent()==='no')return;
  const remote={classic:[],creative:[]};for(const row of data||[])if(remote[row.mode])remote[row.mode].push(row.map_id);
  const bridge=window.MiniRailwayBridge;bridge?.mergeProgression?.(remote,false);const current=bridge?.refreshProgress?.()||remote;
  if(uid!==userId||getConsent()==='no')return;
  const rows=['classic','creative'].flatMap(mode=>(current[mode]||[]).map(map_id=>({map_id,mode})));
  const remoteKeys=new Set((data||[]).map(row=>row.mode+':'+row.map_id));
  if(rows.some(row=>!remoteKeys.has(row.mode+':'+row.map_id))){const result=await supabase.rpc('save_my_map_unlocks',{p_unlocks:rows});if(result.error)throw result.error}
  if(uid===userId){const n=document.getElementById('progressionSyncStatus');if(n)n.hidden=true}
 })().catch(error=>{console.warn('Sincronización de desbloqueos:',error);const n=document.getElementById('progressionSyncStatus');if(n&&uid===userId)n.hidden=false}).finally(()=>{progressionSyncPromise=null;if(progressionSyncAgain){progressionSyncAgain=false;syncProgression()}});
 return progressionSyncPromise;
}
window.addEventListener('mr:progression-changed',()=>{if(initialized)syncProgression()});
async function syncPersonalRecords(){


     const uid=userId;

    if(!supabase||!uid||getConsent()==='no')return;


     if(syncRecordsPromise)return syncRecordsPromise;


     syncRecordsPromise=(async()=>{


          const {

            data,error
    
    }

        =await supabase.from('map_records').select('map_id,passengers').eq('user_id',uid).eq('mode','classic');
  if(error)throw error;if(uid!==userId||getConsent()==='no')return;
  const local=window.MiniRailwayBridge?.getRecords?.()||{

    
    }

        ,remote={

    
    }

        ,newer={

    
    }

        ;
  for(const row of data||[]){

            remote[row.map_id]=Number(row.passengers)||0;if(remote[row.map_id]>(local[row.map_id]||0))newer[row.map_id]=remote[row.map_id]
    
    }


          // Apply new scores in one update so the map selector remains stable.
  if(Object.keys(newer).length){

            const bridge=window.MiniRailwayBridge;if(bridge?.mergeCloudRecords)bridge.mergeCloudRecords(newer);else for(const [map,score] of Object.entries(newer))bridge?.mergeRecord?.(map,score)
    
    }


          // Retry classic scores stored on this device while cloud was unavailable.
  for(const [map,score] of Object.entries(local)){


               if(uid!==userId||getConsent()==='no')return;
   if(Number.isSafeInteger(score)&&score>0&&score>(remote[map]||0))await savePersonalRecord(map,score,'classic');
  
    
    }


 
  
  }

    )();


     try{

        return await syncRecordsPromise
  
  }

    finally{

        syncRecordsPromise=null
  
  }


}


async function savePersonalRecord(mapId, passengers, mode) {


      if (mode !== 'classic' || !mapId || !Number.isFinite(passengers)) return false;


      try {


            const uid = await ensureUser();


            if (!uid) return false;


            const {

             data: current, error: readError 
    
    }

         = await supabase.from('map_records').select('passengers').eq('user_id', uid).eq('map_id', mapId).maybeSingle();


            if (readError) throw readError;


            const best = Math.max(Number(current?.passengers || 0), Math.floor(passengers));


            const {

             error 
    
    }

         = await supabase.from('map_records').upsert({

             user_id: uid, map_id: mapId, passengers: best, mode: 'classic', updated_at: new Date().toISOString() 
    
    }

        , {

             onConflict: 'user_id,map_id' 
    
    }

        );


            if (error) throw error;


            if (uid === userId) window.MiniRailwayBridge?.mergeRecord?.(mapId, best);


            return true;


  
  
  }

     catch (error) {

         console.warn('No se pudo sincronizar el récord personal:', error.message);

         return false;

 
  
  }


}



async function recordEvent(eventName, properties = {

}

) {


      const event = {

         id: uuid(), user_id: userId, event_name: eventName, properties, created_at: new Date().toISOString() 
  
  }

    ;


      try {


            const uid = await ensureUser();


            if (!uid) throw new Error('No hay sesión de jugador');


            event.user_id = uid;


            const {

             error 
    
    }

         = await supabase.from('analytics_events').insert({

             ...event, user_id: uid 
    
    }

        );


            if (error) throw error;


  
  
  }

     catch (error) {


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
    user_id: activeSession.user_id || userId,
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
    passengers_transported: outcome === 'abandoned' || status === 'abandoned' ? 0 : Number(s.passengersTransported || 0),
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
  
  
  }

    ;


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


      if (accountBusy || getConsent() === 'no' || !navigator.onLine) return;


      if (flushPromise) return flushPromise;


      flushPromise = (async () => {


            try {


                  const uid = await ensureUser();
      if (!uid) return;
      if (activeSession && (!activeSession.user_id || activeSession.user_id === uid)) {


                        activeSession.user_id = uid;
        const row = buildSession(activeSession.status || 'playing', activeSession.outcome || null);
        if (row) queueSession(row);
      
      
      }


                  const pending = readPending();
      for (const [kind, table] of [['sessions','game_sessions'],['events','analytics_events']]) {


                        for (const row of pending[kind]) {


                              if (accountBusy || userId !== uid || getConsent() === 'no') return;
          if (row.user_id && row.user_id !== uid) continue;
          const {

                         error 
          
          }

                     = await supabase.from(table).upsert({

                         ...row, user_id: uid 
          
          }

                    , {

                         onConflict: 'id' 
          
          }

                    );
          if (error) {

                         console.warn('Sincronización pendiente:', error.message); continue; 
          
          }


                              const latest = readPending();
          latest[kind] = latest[kind].filter(item => item.id !== row.id || JSON.stringify(item) !== JSON.stringify(row));
          writePending(latest);
        
        
        }


      
      
      }


    
    
    }

         catch (error) {

             console.warn('Sincronización pendiente:', error.message || error); 
    
    }


  
  
  }

    )();


      try {

         await flushPromise;

 
  
  }


      finally {

         flushPromise = null;

 
  
  }


}


window.addEventListener('online', () => {

     flushPending().then(()=>{

        syncPersonalRecords().catch(console.warn);syncPersonalWins().catch(console.warn);syncProgression()
  
  }

    ); 
}

);



async function getApproximateLocation() {


      if (approximateLocation) return approximateLocation;


      try {


            const cached = JSON.parse(localStorage.getItem(LOCATION_KEY) || 'null');


            if (cached && cached.country_code) {


                  approximateLocation = cached;


                  return cached;


    
    
    }


  
  
  }

     catch {

  
  }



      // Geolocalización por IP: no solicita permiso del navegador y no guarda la IP.
  // El proveedor externo recibe la IP para estimar país, región y ciudad.
  const controller = new AbortController();


      const timeout = setTimeout(() => controller.abort(), 5000);


      try {


            const response = await fetch(
      'https://ipwho.is/?fields=success,country,country_code,region,city,latitude,longitude',
      {

             signal: controller.signal, cache: 'no-store', credentials: 'omit' 
    
    }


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
    
    
    }

        ;


            approximateLocation = loc;


            try {

             localStorage.setItem(LOCATION_KEY, JSON.stringify(loc));

 
    
    }

         catch {

    
    }


            return loc;


  
  
  }

     catch (error) {


            console.info('Ubicación aproximada por IP no disponible:', error?.message || error);


            return null;


  
  
  }

     finally {


            clearTimeout(timeout);


  
  
  }


}



async function startGame(detail = {

}

) {


      if (getConsent() === 'no' || accountBusy) return;


      if (activeSession && activeSession.status!=='finished') { activeSession.status='finished'; activeSession.outcome='abandoned'; await saveActiveSession('finished', 'abandoned'); }


      const s = snapshot();


      const locationPromise = getApproximateLocation();


      activeSession = {


            id: uuid(), user_id: userId, map_id: detail.mapId || s.mapId,
    mode: detail.mode || s.mode || 'classic', rail_type: detail.railType || s.railType || 'local',
    started_at: new Date().toISOString(), status: 'playing', outcome: null,
    location_lat: null, location_lon: null,
    location_country: null, location_country_code: null,
    location_region: null, location_city: null
  
  
  }

    ;


      const sessionId = activeSession.id;


      sessionStartedAt = Date.now();


      await recordEvent('game_started', {

         map_id: activeSession.map_id, mode: activeSession.mode, rail_type: activeSession.rail_type, platform, app_version: APP_VERSION 
  
  }

    );


      if(activeSession?.id!==sessionId||activeSession.status!=='playing')return;


      await saveActiveSession('playing');


      locationPromise.then(async loc => {


            if (!loc || activeSession?.id !== sessionId) return;
    Object.assign(activeSession, {


                  location_lat: loc.lat, location_lon: loc.lon,
      location_country: loc.country, location_country_code: loc.country_code,
      location_region: loc.region, location_city: loc.city
    
    
    }

        );
    await saveActiveSession(activeSession.status, activeSession.outcome);
  
  
  }

    ).catch(() => {

  
  }

    );


}



async function endGame(detail = {

}

) {


      if (!activeSession || activeSession.status === 'finished' || getConsent() === 'no') return;


      // Capture before the first await: the player can already be opening another map.
  const session=activeSession,endSnapshot=snapshot(),outcome=detail.outcome||'unknown',endingUser=userId;


      session.status='finished';

    session.outcome=outcome;


      await saveActiveSession('finished',outcome);
      window.dispatchEvent(new CustomEvent('mr:score-averages-changed'));


      if(endingUser===userId){


            const score=outcome === 'abandoned' ? 0 : (endSnapshot.passengersTransported||0),mode=endSnapshot.mode||'classic';


            if(mode==='classic' && (outcome==='victory' || outcome==='defeat'))window.MiniRailwayBridge?.mergeRecord?.(endSnapshot.mapId,score);


            const saved = (outcome==='victory' || outcome==='defeat') ? await savePersonalRecord(endSnapshot.mapId,score,mode) : false;


            if (saved && endingUser === userId) window.dispatchEvent(new CustomEvent('mr:records-synced'));


            await recordEvent('game_finished',{

            map_id:endSnapshot.mapId,mode,outcome,passengers_transported:score,game_minutes:endSnapshot.gameMinutes||0,platform,app_version:APP_VERSION
    
    }

        );


  
  
  }


      if(activeSession===session){

        activeSession=null;

        sessionStartedAt=0
  
  }


}



async function prepareAccount(mode) {


      if (accountBusy) throw new Error('Hay otra solicitud de acceso en curso.');


      if (initializationPromise) await initializationPromise;


      if (flushPromise) await flushPromise;


      accountBusy = true;


      try {


            const db = await getClient();


            const session = await ensureSession(mode === 'link');


            if (mode === 'link' && !session?.user?.is_anonymous)
      throw new Error('La vinculación requiere un jugador invitado.');


            if (session?.user?.id) {


                  const pending = readPending();


                  for (const kind of ['sessions','events']) pending[kind] = pending[kind].map(row => ({

                ...row,user_id:row.user_id || session.user.id
      
      }

            ));


                  writePending(pending);


    
    
    }


            if (session?.user?.is_anonymous && mode === 'login') {


                  // Conservar los mejores récords del invitado en este dispositivo;
      // nunca se reasignan partidas históricas a otra cuenta.
      const records = window.MiniRailwayBridge?.getRecords?.() || {

      
      }

            ;


                  if (getConsent() !== 'no') {


                        const {

                     data 
        
        }

                 = await db.from('map_records').select('map_id,passengers').eq('user_id',session.user.id).eq('mode','classic');


                        for (const row of data || []) records[row.map_id] = Math.max(records[row.map_id] || 0, Number(row.passengers)||0);


      
      
      }


                  const backup = safeRead(GUEST_BACKUP) || {

      
      }

            ;


                  for (const [map, score] of Object.entries(records)) if (score > 0) backup[map] = Math.max(backup[map]||0, score);


                  safeWrite(GUEST_BACKUP, backup);
                  const savedProgress=safeRead('miniRailway.guestProgression.v1')||{};
                  const guestProgress=window.MiniRailwayBridge?.getProgression?.()||{};
                  for(const mode of ['classic','creative'])savedProgress[mode]=[...new Set([...(savedProgress[mode]||[]),...(guestProgress[mode]||[])])];
                  safeWrite('miniRailway.guestProgression.v1',savedProgress);


    
    
    }


            try {

             sessionStorage.setItem(AUTH_RETURN, mode);

 
    
    }

         catch {

    
    }


            return db;


  
  
  }

     catch (error) {

         accountBusy = false;

         throw error;

 
  
  }


}


async function accountGoogle(mode = 'login') {


      const db = await prepareAccount(mode);


      try {


            const options = {

             redirectTo: HOME_URL, skipBrowserRedirect: true 
    
    }

        ;


            const result = mode === 'link'
      ? await db.auth.linkIdentity({

             provider: 'google', options 
    
    }

        )
      : await db.auth.signInWithOAuth({

             provider: 'google', options 
    
    }

        );


            if (result.error) throw result.error;


            if (!result.data?.url) throw new Error('Google no devolvió una URL de acceso.');


            location.assign(result.data.url);


  
  
  }

     catch (error) {

         clearReturn();

         throw error;

 
  
  }


      finally {

         accountBusy = false;

 
  
  }


}


async function accountEmail(email, mode = 'login') {


      const db = await prepareAccount(mode);


      try {


            const result = mode === 'link'
      ? await db.auth.updateUser({

             email 
    
    }

        , {

             emailRedirectTo: HOME_URL 
    
    }

        )
      : await db.auth.signInWithOtp({

             email, options: {

                 shouldCreateUser: false, emailRedirectTo: HOME_URL 
      
      }

 
    
    }

        );


            if (result.error) throw result.error;


            return result.data;


  
  
  }

     catch (error) {

         clearReturn();

         throw error;

 
  
  }


      finally {

         accountBusy = false;

 
  
  }


}


async function logout() {


      if (accountBusy) return;


      if (flushPromise) await flushPromise;


      accountBusy = true;


      try {


            const db = await getClient();


            const {

             error 
    
    }

         = await db.auth.signOut({

             scope: 'local' 
    
    }

        );


            if (error) throw error;


            applyUser(null);


            initialized = false;


            activeSession = null;


            clearReturn();


  
  
  }

     finally {

         accountBusy = false;

 
  
  }


      if (getConsent() !== 'no') await initializeCloud();


}


async function importGuestRecords() {


      if (!currentUser || currentUser.is_anonymous) throw new Error('Primero inicia sesión.');


      if (getConsent() === 'no') throw new Error('Activa la sincronización si quieres importar récords a la nube.');


      const backup = safeRead(GUEST_BACKUP) || {

  
  }

    ;


      let failures = 0, imported = 0;


      for (const [map, score] of Object.entries(backup)) {


            if (!Number.isSafeInteger(score) || score <= 0) continue;


            if (await savePersonalRecord(map, score, 'classic')) imported++;


            else failures++;


  
  
  }


      if (failures) throw new Error('Algunos récords no se pudieron guardar. La copia sigue disponible en este dispositivo.');


      const guestProgress=safeRead('miniRailway.guestProgression.v1');if(guestProgress){window.MiniRailwayBridge?.mergeProgression?.(guestProgress);await syncProgression();localStorage.removeItem('miniRailway.guestProgression.v1')}
      try {

         localStorage.removeItem(GUEST_BACKUP);

 
  
  }

     catch {

  
  }


      return imported;


}


window.MiniRailwayCloud = {


      getStatus: () => ({

         enabled: !!supabase, userId, user: currentUser, consent: getConsent(),
    guestBackup: Object.values(safeRead(GUEST_BACKUP)||{

    
    }

        ).some(v => v>0) 
  
  }

    ),
  accountGoogle, accountEmail, logout, importGuestRecords, accountError,
  async getMapScoreAverages(){
    const db=await getClient();
    const {data,error}=await db.rpc('get_map_score_averages');
    if(error)throw error;
    return data||[];
  },
  async getPersonalRanks() {


            if (getConsent() === 'no' || !navigator.onLine) throw new Error('Sincronización desactivada o sin conexión');


            const db = await getClient();


            const uid = await ensureUser();


            if (!uid) throw new Error('No hay sesión disponible');


            const {

            data, error
    
    }

         = await db.rpc('get_my_map_ranks');


            if (error) throw error;


            if (uid !== userId || getConsent() === 'no') throw new Error('La cuenta ha cambiado');


            return data || [];


  
  
  }

    ,
  async refresh() {

         await flushPending();

 
  
  }

    ,
  async disableAnalytics() {


            setConsent('no');


            activeSession = null;


            writePending({

             sessions: [], events: [] 
    
    }

        );


            setStatus('Sincronización desactivada · juego local');


            showPrivacy(false);


  
  
  }

    ,
  async enableAnalytics() {


            setConsent('yes');


            showPrivacy(false);


            setStatus('Conectando con Supabase…');


            initialized = false;


            await initializeCloud();


            await flushPending();


  
  
  }


}

;


window.dispatchEvent(new CustomEvent('mr:cloud-ready'));
acceptNode?.addEventListener('click', () => window.MiniRailwayCloud.enableAnalytics());


rejectNode?.addEventListener('click', () => window.MiniRailwayCloud.disableAnalytics());



const privacyButton = document.getElementById('privacyHome');


function showPrivacy(open) {


      if (consentNode) consentNode.hidden = !open;


      privacyButton?.setAttribute?.('aria-expanded', String(open));


}


privacyButton?.addEventListener('click', () => {


      if (!consentNode) return;
  showPrivacy(consentNode.hidden);
  if (!consentNode.hidden) consentNode.scrollIntoView?.({

         block: 'nearest', behavior: 'smooth' 
  
  }

    );
}

);


const consent = getConsent();


if (consent !== 'no' && consent !== 'yes') setConsent('yes');


showPrivacy(false);


setStatus(consent === 'no' ? 'Sincronización desactivada · juego local' : 'Conectando con Supabase…');


(async () => {


      try {


            if (isAuthReturn) {


                  const db = await getClient();
      const {

                 data, error 
      
      }

             = await db.auth.getSession(); // PKCE gestiona el código de retorno.
      if (data?.session) applyUser(data.session.user);
      if (callbackError || error) tellAccount(accountError(error || {

                 code: callbackError 
      
      }

            ), true);
      else if (data?.session?.user && !data.session.user.is_anonymous) tellAccount('Sesión iniciada correctamente.', true);
      else tellAccount('No se completó el acceso. Solicita un enlace nuevo desde este navegador.', true);
      history.replaceState(null, '', HOME_URL);
      clearReturn();
    
    
    }


            if (getConsent() !== 'no') await initializeCloud();
    else if (!isAuthReturn) await ensureSession(false).catch(()=>{

    
    }

        );
  
  
  }

     catch (error) {


            if (isAuthReturn) tellAccount(accountError(error), true);
  
  
  }


}

)();



window.addEventListener('mr:game-start', event => {

     startGame(event.detail || {

  
  }

    ); 
}

);


window.addEventListener('mr:game-end', event => {

     endGame(event.detail || {

  
  }

    ); 
}

);


window.addEventListener('pagehide', () => {

     if (activeSession) saveActiveSession('playing'); 
}

);


setInterval(() => {

     if (getConsent() !== 'no' && !accountBusy && navigator.onLine) {

         if(!initialized)initializeCloud(); else {

            syncPersonalRecords().catch(console.warn);syncPersonalWins().catch(console.warn);syncProgression()
    
    }

 
  
  }

 
}

, 60000);


document.addEventListener('visibilitychange', () => {

     if (document.visibilityState === 'visible') flushPending(); 
}

);


