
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
    if(localStorage.getItem('miniRailway.cloudConsent.v1')==='no'){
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
    const values=[['Partidas jugadas',rows.length],['Partidas ganadas',rows.filter(r=>r.outcome==='victory').length],['Partidas perdidas',rows.filter(r=>r.outcome==='defeat').length],['Mayor puntuación',best?Number(best.passengers_transported):0],['Pasajeros transportados',rows.reduce((n,r)=>n+(Number(r.passengers_transported)||0),0)],['Pasajeros retrasados',rows.reduce((n,r)=>n+(Number(r.delayed_passengers)||0),0)]];
    const bestMetric=metric('Mayor puntuación',best?Number(best.passengers_transported):0,best?'Cargando mapa…':'Sin puntuación registrada');
    $('stats').replaceChildren(...values.map(([k,v])=>k==='Mayor puntuación'?bestMetric:metric(k,v)));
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
  $('save').disabled=true;
  try{
    const {
      error
    }
    =await db.auth.updateUser({
      data:{
        game_name:name
      }
    }
    );
    if(error)throw error;
    $('status').textContent='Nombre para el juego guardado.'
  }
  catch(e){
    $('status').textContent='No se pudo guardar: '+e.message
  }
  finally{
    $('save').disabled=false
  }
}
;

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

