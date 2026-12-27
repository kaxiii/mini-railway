
import {
  createClient
}
 from 'https://esm.sh/@supabase/supabase-js@2';

import {
  SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY
}
 from './supabase-config.js';

const db=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{
  auth:{
    autoRefreshToken:true,persistSession:true,detectSessionInUrl:true,flowType:'pkce'
  }
}
), $=id=>document.getElementById(id);
let user;

const metric=(label,value,detail)=>{
  const box=document.createElement('div');
  box.className='metric';
  const span=document.createElement('span');
  span.className='label';
  span.textContent=label;
  const strong=document.createElement('strong');
  strong.textContent=Number(value).toLocaleString('es-ES');
  box.append(span,strong);
  if(detail){
    const description=document.createElement('span');
    description.className='metric-detail';
    description.textContent=detail;
    box.append(description);
  }
  return box
}
;

function renderGamesChart(rows){
  const counts=[
    ['Ganadas',rows.filter(r=>r.outcome==='victory').length,'#28875c'],
    ['Perdidas',rows.filter(r=>r.outcome==='defeat').length,'#ca574d'],
    ['Abandonadas',rows.filter(r=>r.outcome==='abandoned').length,'#d99a31'],
    ['En curso u otras',rows.filter(r=>!['victory','defeat','abandoned'].includes(r.outcome)).length,'#78919a']
  ];
  const total=rows.length,root=$('gamesChart');root.replaceChildren();
  const chart=document.createElement('div');chart.className='games-pie';
  chart.setAttribute('role','img');chart.setAttribute('aria-label',`Partidas jugadas: ${total}. `+counts.map(([name,n])=>`${name}: ${n}`).join(', '));
  let pos=0;const segments=counts.filter(([,n])=>n>0).map(([,n,color])=>{let start=pos;pos+=100*n/total;return `${color} ${start}% ${pos}%`});
  chart.style.background=segments.length?`conic-gradient(${segments.join(',')})`:'#e1e9e5';
  const middle=document.createElement('div');middle.className='games-total';
  const number=document.createElement('strong');number.textContent=total.toLocaleString('es-ES');
  const label=document.createElement('span');label.textContent='partidas';middle.append(number,label);chart.append(middle);
  const legend=document.createElement('ul');legend.className='games-legend';
  for(const [name,n,color] of counts){
    if(!n&&name==='En curso u otras')continue;
    const item=document.createElement('li'),dot=document.createElement('i'),text=document.createElement('span'),value=document.createElement('strong');
    dot.style.background=color;text.textContent=name;value.textContent=n.toLocaleString('es-ES');item.append(dot,text,value);legend.append(item);
  }
  root.append(chart,legend);
}

const STAR_AVERAGES_KEY='miniRailway.starAverages.v1';
let profileStarMetric=null,profileStarScores={},profileStarTimer=null,profileStarRefresh=0;
function profileStarsForScore(score,average){
  if(!Number.isFinite(score)||score<=0||!Number.isFinite(average)||average<0)return 0;
  return score*2>average*5?4:score*5>=average*9?3:score*10>=average*11?2:score*5>=average*4?1:0;
}
async function updateProfileStars(allowCloud){
  const request=++profileStarRefresh;
  await window.MiniRailwayMapsReady;
  let averages={};
  try{averages=JSON.parse(localStorage.getItem(STAR_AVERAGES_KEY)||'{}')||{}}catch{}
  let detail='Última media disponible';
  try{
    const {data,error}=await db.rpc('get_map_score_averages');
    if(error)throw error;
    if(request!==profileStarRefresh)return;
    averages={};
    for(const row of data||[]){const n=Number(row.average_score);if(typeof row.map_id==='string'&&Number.isFinite(n)&&n>=0)averages[row.map_id]=n}
    try{localStorage.setItem(STAR_AVERAGES_KEY,JSON.stringify(averages))}catch{}
    detail='Según la media mundial actual';
  }catch{detail='Sin conexión: última media guardada o referencia provisional'}
  const scores={};
  for(const id of Object.keys(scenarios)){
    try{scores[id]=Math.max(0,Number(localStorage.getItem('miniRailway.profileRecord.'+user.id+'.'+id))||0)}catch{}
  }
  if(allowCloud){
    try{
      const {data,error}=await db.from('map_records').select('map_id,passengers').eq('user_id',user.id).eq('mode','classic');
      if(error)throw error;
      if(request!==profileStarRefresh)return;
      for(const row of data||[])if(Object.hasOwn(scenarios,row.map_id))scores[row.map_id]=Math.max(scores[row.map_id]||0,Number(row.passengers)||0);
      profileStarScores=scores;
    }catch{for(const [id,n] of Object.entries(profileStarScores))scores[id]=Math.max(scores[id]||0,n);detail+=' · Récords guardados'}
  }
  if(request!==profileStarRefresh)return;
  let total=0;
  for(const [id,score] of Object.entries(scores)){
    const n=Number(averages[id]);
    total+=profileStarsForScore(score,Object.hasOwn(averages,id)&&Number.isFinite(n)&&n>=0?n:15000);
  }
  if(!profileStarMetric){profileStarMetric=metric('Estrellas actuales',total,detail);$('stats').append(profileStarMetric)}
  else{profileStarMetric.querySelector('strong').textContent=total.toLocaleString('es-ES');profileStarMetric.querySelector('.metric-detail').textContent=detail}
}
function startProfileStars(allowCloud){
  if(profileStarTimer)clearInterval(profileStarTimer);
  updateProfileStars(allowCloud).catch(console.warn);
  profileStarTimer=setInterval(()=>{if(document.visibilityState==='visible')updateProfileStars(allowCloud).catch(console.warn)},60000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')updateProfileStars(allowCloud).catch(console.warn)});
  window.addEventListener('online',()=>updateProfileStars(allowCloud).catch(console.warn));
}

async function load(){
  try{
    const {
      data,error
    }
    =await db.auth.getUser();
    if(error)throw error;
    user=data.user;
    if(!user||user.is_anonymous){
      $('status').textContent='Inicia sesión desde el menú para consultar tu cuenta.';
      return
    }
     $('content').hidden=false;
    $('status').textContent='';
    $('email').textContent=user.email||'No disponible';
    $('name').textContent=user.user_metadata?.full_name||user.user_metadata?.name||'No disponible';
    $('gameName').value=user.user_metadata?.game_name||'';
    $('profilePhone').value=user.user_metadata?.profile_phone||'';
    $('profileAge').value=user.user_metadata?.profile_age??'';
    try{const backup=JSON.parse(localStorage.getItem('miniRailway.guestRecords.v1')||'{}');$('importGuestProfile').hidden=!Object.values(backup).some(n=>Number.isSafeInteger(n)&&n>0)}catch{}
    if(localStorage.getItem('miniRailway.cloudConsent.v1')==='no'){
      startProfileStars(false);
      $('statsStatus').textContent='La sincronización está desactivada. Actívala en Privacidad para consultar y registrar estadísticas.';
      return
    }
    let rows=[],from=0;
    while(true){
      const {
        data:page,error:e
      }
      =await db.from('game_sessions').select('id,map_id,outcome,passengers_transported,delayed_passengers,duration_seconds').eq('user_id',user.id).order('id').range(from,from+999);
      if(e)throw e;
      rows.push(...page);
      if(page.length<1000)break;
      from+=page.length
    }
    const best=rows.filter(r=>r.outcome!=='abandoned'&&Number(r.passengers_transported)>0)
      .reduce((current,row)=>!current||Number(row.passengers_transported)>Number(current.passengers_transported)?row:current,null);
    renderGamesChart(rows);
    const values=[['Mayor puntuación',best?Number(best.passengers_transported):0],['Pasajeros transportados',rows.reduce((n,r)=>n+(Number(r.passengers_transported)||0),0)],['Pasajeros retrasados',rows.reduce((n,r)=>n+(Number(r.delayed_passengers)||0),0)]];
    const bestMetric=metric('Mayor puntuación',best?Number(best.passengers_transported):0,best?'Cargando mapa…':'Sin puntuación registrada');
    $('stats').replaceChildren(...values.map(([k,v])=>k==='Mayor puntuación'?bestMetric:metric(k,v)));
    startProfileStars(true);
    if(best){
      await window.MiniRailwayMapsReady;
      const mapName=typeof scenarios!=='undefined'&&scenarios[best.map_id]?.name;
      bestMetric.querySelector('.metric-detail').textContent=mapName||'Mapa no disponible';
    }
    try {
      const { data: ranks, error: rankError } = await db.rpc('get_my_map_ranks');
      if (rankError) throw rankError;
      const validRanks = (ranks || []).filter(r => Number(r.passengers) > 0 && Number(r.position) > 0);
      $('stats').append(
        metric('Mapas en 1.º puesto', validRanks.filter(r => Number(r.position) === 1).length),
        metric('Mapas en el top 3', validRanks.filter(r => Number(r.position) <= 3).length)
      );
    } catch (rankError) {
      $('statsStatus').textContent = 'Las posiciones no están disponibles. Comprueba la conexión y la función de puestos en Supabase.';
    }

    if(!rows.length && !$('statsStatus').textContent)$('statsStatus').textContent='Todavía no hay partidas sincronizadas.'
  }
  catch(e){
    if(user)$('statsStatus').textContent='No se pudieron cargar las estadísticas: '+(e.message||'comprueba la conexión');
    else $('status').textContent='No se pudo cargar la cuenta: '+(e.message||'comprueba la conexión')
  }
}

$('save').onclick=async()=>{
  const name=$('gameName').value.trim();
  if(!name){
    $('status').textContent='Escribe un nombre para el juego.';
    return
  }
  const phone=$('profilePhone').value.trim(),ageText=$('profileAge').value.trim(),age=ageText===''?null:Number(ageText);
  if(phone.length>40){$('status').textContent='El teléfono no puede superar 40 caracteres.';return}
  if(ageText!==''&&(!Number.isInteger(age)||age<0||age>120)){$('status').textContent='Introduce una edad entera entre 0 y 120 años.';return}
  $('save').disabled=true;
  try{
    const {
      error
    }
    =await db.auth.updateUser({
      data:{
        game_name:name,profile_phone:phone||null,profile_age:age
      }
    }
    );
    if(error)throw error;
    $('status').textContent='Perfil guardado.'
  }
  catch(e){
    $('status').textContent='No se pudo guardar: '+e.message
  }
  finally{
    $('save').disabled=false
  }
}
;

$('importGuestProfile').onclick=async()=>{
  if(localStorage.getItem('miniRailway.cloudConsent.v1')==='no'){
    $('status').textContent='Activa la sincronización en Privacidad para importar los récords a la nube.';return;
  }
  if(!confirm(window.MiniRailwayI18n?.translate('¿Quieres importar los mejores récords del invitado guardados en este dispositivo? Se conservará la puntuación mayor de cada mapa.')||'¿Importar récords del invitado?'))return;
  const button=$('importGuestProfile');button.disabled=true;
  try{
    const backup=JSON.parse(localStorage.getItem('miniRailway.guestRecords.v1')||'{}');
    let imported=0;
    await window.MiniRailwayMapsReady;
    for(const [id,score] of Object.entries(backup)){
      if(!Object.hasOwn(scenarios,id)||!Number.isSafeInteger(score)||score<=0)continue;
      const {data:existing,error:readError}=await db.from('map_records').select('passengers').eq('user_id',user.id).eq('map_id',id).maybeSingle();
      if(readError)throw readError;
      const best=Math.max(score,Number(existing?.passengers)||0);
      const {error}=await db.from('map_records').upsert({user_id:user.id,map_id:id,passengers:best,mode:'classic',updated_at:new Date().toISOString()},{onConflict:'user_id,map_id'});
      if(error)throw error;
      try{localStorage.setItem('miniRailway.profileRecord.'+user.id+'.'+id,String(best))}catch{}
      imported++;
    }
    const guestProgress=JSON.parse(localStorage.getItem('miniRailway.guestProgression.v1')||'null');
    if(guestProgress){
      const key='miniRailway.progression.v1.'+user.id,previous=JSON.parse(localStorage.getItem(key)||'{}');
      const combined={};for(const mode of ['classic','creative'])combined[mode]=[...new Set([...(previous[mode]||[]),...(guestProgress[mode]||[])])];
      localStorage.setItem(key,JSON.stringify(combined));
      const rows=['classic','creative'].flatMap(mode=>combined[mode].map(map_id=>({map_id,mode})));
      if(rows.length){const {error}=await db.rpc('save_my_map_unlocks',{p_unlocks:rows});if(error)throw error}
      localStorage.removeItem('miniRailway.guestProgression.v1');
    }
    localStorage.removeItem('miniRailway.guestRecords.v1');button.hidden=true;
    $('status').textContent='Récords del invitado importados: '+imported;
    updateProfileStars(true).catch(console.warn);
  }catch(error){$('status').textContent='No se pudieron importar todos los récords. La copia del invitado sigue en este dispositivo.'}
  finally{button.disabled=false}
};

$('logout').onclick=async()=>{
  const {
    error
  }
  =await db.auth.signOut();
  if(error)$('status').textContent='No se pudo cerrar sesión: '+error.message;
  else location.href='./index.html'
}
;
load();

