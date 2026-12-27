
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
    persistSession:false,autoRefreshToken:false,detectSessionInUrl:false
  }
}
);

const $=id=>document.getElementById(id);
let busy=false;

function esc(s){
  return String(s??'').replace(/[&<>"']/g,c=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }
  [c]))
}

function metric(label,value){
  return `<div class="metric"><span>${label}</span><strong>${Number(value||0).toLocaleString('es-ES')}</strong></div>`
}

async function refresh(){
  if(busy)return;
  busy=true;
  $('status').textContent='Consultando estadísticas…';
  try{
    const {
      data,error
    }
    =await db.rpc('get_admin_dashboard');
    if(error)throw error;
    if(!data)throw new Error('Supabase no devolvió estadísticas.');
    render(data);
    $('dashboard').classList.remove('hidden');
    $('status').textContent='Estadísticas actualizadas correctamente.';
    renderGeo(data);
    await renderAgeStatistics();
  }
  catch(e){
    $('dashboard').classList.add('hidden');
    $('status').textContent='No se pudieron cargar las estadísticas: '+(e.message||'error desconocido')+'. Comprueba que has ejecutado la migración SQL actualizada y que estás conectado a Internet.';
  }
  finally{
    busy=false
  }
}

async function renderAgeStatistics(){
  const box=$('ageChart');box.textContent='Cargando edades…';
  try{
    const {data,error}=await db.rpc('get_age_statistics');
    if(error)throw error;
    box.innerHTML=(data||[]).length?pie(data,'age_group','players'):'<p class="muted">No hay grupos con suficientes datos de edad.</p>';
  }catch(error){
    box.textContent='Estadísticas de edad no disponibles. Comprueba la conexión y ejecuta la migración SQL de edad.';
    console.warn('Estadísticas de edad:',error.message);
  }
}

let geoMap=null,geoLayer=null;

async function renderGeo(d){

   const points=(d.locations||[]).filter(x=>Number.isFinite(Number(x.lat))&&Number.isFinite(Number(x.lon)));

   try{

      const L=await import('https://esm.sh/leaflet@1.9.4');

      if(!geoMap){

         geoMap=L.map('geoMap',{
        scrollWheelZoom:false
      }
      ).setView([25,0],2);

         L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
        maxZoom:12,attribution:'© OpenStreetMap'
      }
      ).addTo(geoMap);

  
    }

      if(geoLayer)geoLayer.remove();

      geoLayer=L.layerGroup().addTo(geoMap);

      points.forEach(x=>{

         const marker=L.circleMarker([Number(x.lat),Number(x.lon)],{
        radius:Math.min(18,6+Math.sqrt(Number(x.players||1))*2),color:'#246b70',fillColor:'#438d91',fillOpacity:.65,weight:1.5
      }
      );
   marker.bindPopup('<strong>'+esc([x.city,x.region,x.country].filter(Boolean).join(', ')||'Ubicación aproximada')+'</strong><br>Jugadores: '+Number(x.players||0)+'<br>Partidas: '+Number(x.sessions||0)+'<br>Mapas: '+esc((x.maps||[]).join(', ')||'—'));
   marker.addTo(geoLayer);
  
    }
    );

      requestAnimationFrame(()=>geoMap.invalidateSize());

 
  }
  catch(e){
    $('geoMap').innerHTML='<p class="muted" style="padding:16px">No se pudo cargar el mapa mundial. Puedes consultar los datos en las tablas inferiores.</p>';
  }

}

function pie(items, labelKey, valueKey) {

   const colors=['#438d91','#dc7659','#e9b653','#698ac4','#9f79b5','#79ad83','#b88e68','#647780'];

   const data=items.map(x=>({
    label:String(x[labelKey]??'Sin datos'),value:Math.max(0,Number(x[valueKey])||0)
  }
  )).filter(x=>x.value>0);

   const total=data.reduce((sum,x)=>sum+x.value,0);

   if(!total)return '<p class="muted">Sin datos todavía.</p>';

   let start=0;

   const stops=data.map((x,i)=>{
    const end=start+x.value/total*100;const stop=`${colors[i%colors.length]} ${start}% ${end}%`;start=end;return stop
  }
  ).join(',');

   const description=data.map(x=>`${x.label}: ${x.value} (${(100*x.value/total).toFixed(1)}%)`).join('; ');

   return `<div class="pie-layout"><div class="pie" role="img" aria-label="${esc(description)}" style="background:conic-gradient(${stops})"></div><ul class="pie-legend">${data.map((x,i)=>`<li><i style="background:${colors[i%colors.length]}"></i><span>${esc(x.label)}</span><strong>${x.value.toLocaleString('es-ES')} · ${(100*x.value/total).toFixed(1)} %</strong></li>`).join('')}</ul></div>`;

}

function render(d){
  $('metrics').innerHTML=metric('Usuarios totales',d.users_total)+metric('Jugadores anónimos',d.users_anonymous)+metric('Cuentas permanentes',d.users_permanent)+metric('Nuevos · 7 días',d.users_created_7d)+metric('Nuevos · 30 días',d.users_created_30d)+metric('Activos · 7 días',d.active_7d)+metric('Activos · 30 días',d.active_30d)+metric('Partidas registradas',d.sessions_total)+metric('Partidas en curso',d.sessions_playing)+metric('Partidas finalizadas',d.sessions_finished)+metric('Partidas abandonadas',d.sessions_abandoned)+metric('Pasajeros transportados',d.passengers_total)+metric('Pasajeros retrasados',d.passengers_delayed)+metric('Duración media · segundos',d.average_duration)+metric('Minutos de juego · media',d.average_game_minutes)+metric('Pasajeros · media por partida',d.average_passengers)+metric('Líneas construidas',d.total_lines_built)+metric('Trenes registrados',d.total_trains)+metric('Vagones registrados',d.total_wagons)+metric('Eventos · últimos 30 días',d.recent_events_30d);

  const daily=d.daily||[],max=Math.max(1,...daily.map(x=>Number(x.players)));
  const points=daily.map((x,i)=>`${30+i/Math.max(1,daily.length-1)*580},${185-Number(x.players)/max*155}`).join(' ');
  $('daily').innerHTML=`<path d="M30 185H620" stroke="#d7dfda"/><polyline points="${points}" fill="none" stroke="#438d91" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${daily.map((x,i)=>{let xx=30+i/Math.max(1,daily.length-1)*580,yy=185-Number(x.players)/max*155;return `<circle cx="${xx}" cy="${yy}" r="3.5" fill="#438d91"><title>${esc(x.day)}: ${x.players} jugadores</title></circle>`}).join('')}`;

  function bars(items,labelKey,valueKey){
    let maxv=Math.max(1,...items.map(x=>Number(x[valueKey]||0)));
    return items.map(x=>`<div class="barrow"><span>${esc(x[labelKey])}</span><div class="bar"><i style="width:${Number(x[valueKey]||0)/maxv*100}%"></i></div><strong style="text-align:right">${Number(x[valueKey]||0).toLocaleString('es-ES')}</strong></div>`).join('')||'<p class="muted">Sin datos todavía.</p>'
  }

  $('outcomeChart').innerHTML=(d.outcomes_by_map||[]).slice(0,10).map(x=>{
    let v=Number(x.victories)||0,def=Number(x.defeats)||0,a=Number(x.abandoned)||0,total=v+def+a;return `<div class="barrow"><span>${esc(x.map_id)}</span><div class="bar" style="display:flex" title="Victorias: ${v}; derrotas: ${def}; abandonos: ${a}"><i style="width:${total?v/total*100:0}%;background:#438d91"></i><i style="width:${total?def/total*100:0}%;background:#d76558"></i><i style="width:${total?a/total*100:0}%;background:#e4ac4d"></i></div><strong>${total}</strong></div>`
  }
  ).join('')||'<p class="muted">Sin datos todavía.</p>';

  $('passengerChart').innerHTML=bars([...(d.popular_maps||[])].sort((a,b)=>(b.passengers||0)-(a.passengers||0)).slice(0,10),'map_id','passengers');

  $('countryChart').innerHTML=bars([...(d.countries||[])].sort((a,b)=>(b.players||0)-(a.players||0)).slice(0,10),'country','players');

  $('modeChart').innerHTML=pie(d.modes||[],'mode','players');

  $('maps').innerHTML=bars(d.popular_maps||[],'map_id','sessions');
  $('platforms').innerHTML=bars(d.platforms||[],'platform','sessions');
  $('versions').innerHTML=bars(d.versions||[],'version','sessions');
  $('outcomes').innerHTML=pie([{
    platform:'Victorias',sessions:d.outcomes?.victory
  }
  ,{
    platform:'Derrotas',sessions:d.outcomes?.defeat
  }
  ,{
    platform:'Abandonos',sessions:d.outcomes?.abandoned
  }
  ,{
    platform:'Sin resultado',sessions:d.outcomes?.unknown
  }
  ],'platform','sessions');

  $('modes').innerHTML=pie(d.modes||[],'mode','sessions');

  $('railtypes').innerHTML=pie(d.rail_types||[],'rail_type','sessions');

  $('events').innerHTML=bars((d.events||[]).map(x=>({
    platform:x.event,sessions:x.count
  }
  )),'platform','sessions');

  const table=(headers,rows)=>'<table><thead><tr>'+headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>';

  $('mapdetails').innerHTML=table(['Mapa','Partidas','Jugadores','Pasajeros','Duración media (s)','Líneas medias','Trenes medios','Vagones medios'],(d.popular_maps||[]).map(x=>'<tr><td>'+esc(x.map_id)+'</td><td>'+Number(x.sessions||0).toLocaleString('es-ES')+'</td><td>'+Number(x.players||0).toLocaleString('es-ES')+'</td><td>'+Number(x.passengers||0).toLocaleString('es-ES')+'</td><td>'+Number(x.avg_duration||0).toLocaleString('es-ES')+'</td><td>'+Number(x.avg_lines||0).toLocaleString('es-ES')+'</td><td>'+Number(x.avg_trains||0).toLocaleString('es-ES')+'</td><td>'+Number(x.avg_wagons||0).toLocaleString('es-ES')+'</td></tr>').join('')||'<tr><td colspan="8">Sin datos.</td></tr>');

  $('mapoutcomes').innerHTML=table(['Mapa','Victorias','Derrotas','Abandonos'],(d.outcomes_by_map||[]).map(x=>'<tr><td>'+esc(x.map_id)+'</td><td>'+Number(x.victories||0)+'</td><td>'+Number(x.defeats||0)+'</td><td>'+Number(x.abandoned||0)+'</td></tr>').join('')||'<tr><td colspan="4">Sin datos.</td></tr>');

  const countries=d.countries||[];

  const flag=code=>String(code||'').toUpperCase().replace(/[A-Z]/g,c=>String.fromCodePoint(127397+c.charCodeAt(0)));

  $('countries').innerHTML=table(['País','Jugadores','Partidas','Mapas'],countries.map(x=>'<tr><td><span class="geoFlag">'+flag(x.country_code)+'</span> '+esc(x.country||'Desconocido')+'</td><td>'+Number(x.players||0).toLocaleString('es-ES')+'</td><td>'+Number(x.sessions||0).toLocaleString('es-ES')+'</td><td>'+esc((x.maps||[]).join(', ')||'—')+'</td></tr>').join('')||'<tr><td colspan="4">Aún no hay datos de ubicación por IP.</td></tr>');

  const locs=d.locations||[];

  $('locations').innerHTML=table(['Ciudad','Región','País','Jugadores','Partidas','Escenarios'],locs.map(x=>{

     const place=[x.city,x.region,x.country].filter(Boolean).join(', ');
 return '<tr><td>'+esc(x.city||'No disponible')+'</td><td>'+esc(x.region||'—')+'</td><td>'+esc(x.country||'—')+'</td><td>'+Number(x.players||0).toLocaleString('es-ES')+'</td><td>'+Number(x.sessions||0).toLocaleString('es-ES')+'</td><td>'+esc((x.maps||[]).join(', ')||'—')+'</td></tr>';
  }
  ).join('')||'<tr><td colspan="6">Aún no hay ciudades disponibles.</td></tr>');


}

$('refresh').onclick=refresh;
refresh();

