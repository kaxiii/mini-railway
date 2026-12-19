
import {
  SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY
}
 from './supabase-config.js';

const maps=[['valencia','València'],['barcelona','Barcelona'],['madrid','Madrid'],['zaragoza','Zaragoza'],['bilbao','Bilbao'],['castellon','Castelló'],['milano','Milano'],['naples','Nápoles'],['athens','Atenas'],['frankfurt','Frankfurt'],['rhein','Rin-Ruhr'],['marseille','Marsella'],['randstad','Randstad'],['bucharest','Bucarest'],['petersburg','San Petersburgo'],['vladivostok','Vladivostok'],['mumbai','Mumbai'],['delhi','Delhi'],['newyork','Nueva York'],['viennabratislava','Viena–Bratislava'],['batumi','Batumi'],['georgia','Georgia'],['bahrain','Baréin'],['italy','Italia'],['london','Londres'],['manchester','North West England'],['tokyo','Kantō'],['shanghai','Shanghái'],['kansai','Kansai'],['seoul','Seúl'],['busan','Busan'],['pearl','Delta del río Perla'],['uae','Abu Dabi–Dubái'],['hanoi','Hanói'],['jakarta','Yakarta'],['doha','Doha'],['adelaide','Adelaida'],['auckland','Auckland'],['portmoresby','Puerto Moresby'],['honolulu','Honolulu · Oʻahu'],['montreal','Montréal'],['cancun','Cancún'],['mombasa','Mombasa'],['odesa','Odesa'],['lagos','Lagos'],['cairo','El Cairo'],['sanfrancisco','San Francisco'],['rio','Río de Janeiro'],['buenosaires','Buenos Aires'],['oran','Orán'],['tunis','Túnez'],['saoluis','São Luís'],['melbourne','Melbourne'],['dakar','Dakar'],['singapore_batam','Singapur–Batam'],['warsaw','Varsovia'],['barranquilla','Barranquilla'],['belgrade','Belgrado'],['germany','Alemania'],['korea','Península de Corea'],['cascadia','Seattle–Vancouver'],['spain','Península Ibérica'],['france','Francia']];

const $=id=>document.getElementById(id);
for(const [id,name] of maps){
  const o=document.createElement('option');
  o.value=id;
  o.textContent=name;
  $('map').append(o)
}

let currentRequest=0;

async function load(){

   const request=++currentRequest,controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);

   $('status').textContent='Consultando Supabase…';
  $('rows').innerHTML='<tr><td colspan="5" class="empty">Cargando…</td></tr>';

   try{

      const response=await fetch(SUPABASE_URL+'/rest/v1/rpc/get_world_leaderboard_named',{

         method:'POST',headers:{
        apikey:SUPABASE_PUBLISHABLE_KEY,'Content-Type':'application/json'
      }
      ,
   body:JSON.stringify({
        p_map_id:$('map').value||null,p_limit:Number($('limit').value)
      }
      ),signal:controller.signal
  
    }
    );

      const data=await response.json().catch(()=>null);

      if(!response.ok){
      const error=new Error(data?.message||('Error '+response.status));
      error.code=data?.code||'';
      throw error
    }

      if(!Array.isArray(data))throw new Error('El servidor devolvió datos de clasificación no válidos.');

      if(request!==currentRequest)return;

      renderSummary(data);
      if(!data.length){
      $('rows').innerHTML='<tr><td colspan="5" class="empty">Todavía no hay puntuaciones para esta selección.</td></tr>';
      $('status').textContent='Clasificación actualizada';
      return
    }

      const names=Object.fromEntries(maps);
    $('rows').innerHTML=data.map(r=>`<tr><td class="rank">${Number(r.position)||'–'}</td><td>${escapeHtml(r.player_name)}</td><td>${escapeHtml(names[r.map_id]||r.map_id)}</td><td class="num"><strong>${Number(r.passengers).toLocaleString('es-ES')}</strong></td><td class="hideMobile">${r.updated_at?escapeHtml(new Date(r.updated_at).toLocaleDateString('es-ES')):'–'}</td></tr>`).join('');

      $('status').textContent=`${data.length} resultados · actualización en directo`;

 
  }
  catch(e){

      if(request!==currentRequest)return;

      const missing=/PGRST202|Could not find the function/i.test((e.code||'')+' '+(e.message||''));

      const message=missing?'Falta instalar la función de clasificación en Supabase. Ejecuta docs/sql/leaderboard_names_v085.sql desde SQL Editor.':e.name==='AbortError'?'La conexión tardó demasiado. Comprueba Internet y pulsa Actualizar.':'No se pudo cargar la clasificación. Comprueba la conexión o la configuración de Supabase.';

      renderSummary([]);
      $('status').textContent=message;
    $('rows').innerHTML='<tr><td colspan="5" class="empty">Clasificación no disponible.</td></tr>';
    console.warn('Clasificación:',e.code||e.message||e);

 
  }
  finally{
    clearTimeout(timeout)
  }

}

// Todas las estadísticas proceden únicamente de las filas recibidas.
function renderSummary(rows) {
  const valid = rows.filter(row => Number.isFinite(Number(row.passengers)) && Number(row.passengers) >= 0);
  const scores = valid.map(row => Number(row.passengers)).sort((a, b) => a - b);
  const total = scores.reduce((sum, n) => sum + n, 0), n = scores.length;
  const median = n ? (n % 2 ? scores[(n - 1) / 2] : (scores[n / 2 - 1] + scores[n / 2]) / 2) : 0;
  const fmt = n => Math.round(n).toLocaleString('es-ES');
  const distinctMaps = new Set(valid.map(row => row.map_id)).size;
  const summary = [['Registros mostrados', n], ['Mayor puntuación', n ? scores[n - 1] : 0], ['Puntuación media', n ? total / n : 0], ['Mediana', median], ['Mapas representados', distinctMaps]];
  $('summary').innerHTML = summary.map(([label, value]) => `<div class="summary-item"><span>${escapeHtml(label)}</span><strong>${fmt(value)}</strong></div>`).join('');
  const bars = items => {
    if (!items.length) return '<p>Sin datos para esta selección.</p>';
    const max = Math.max(1, ...items.map(item => item.value));
    return items.map(item => `<div class="chart-row"><span title="${escapeHtml(item.label)}">${escapeHtml(item.label)}</span><div class="chart-bar"><i style="width:${100 * item.value / max}%"></i></div><strong>${fmt(item.value)}</strong></div>`).join('');
  };
  const names = Object.fromEntries(maps), byMap = new Map();
  valid.forEach(row => byMap.set(row.map_id, (byMap.get(row.map_id) || 0) + 1));
  $('mapChart').innerHTML = bars([...byMap].map(([id, value]) => ({label: names[id] || id, value})).sort((a,b) => b.value - a.value).slice(0, 10));
  const bins = [
    {label:'0–999',value:0}, {label:'1.000–4.999',value:0},
    {label:'5.000–9.999',value:0}, {label:'10.000–49.999',value:0}, {label:'50.000 o más',value:0}
  ];
  scores.forEach(score => bins[score < 1000 ? 0 : score < 5000 ? 1 : score < 10000 ? 2 : score < 50000 ? 3 : 4].value++);
  $('scoreChart').innerHTML = n ? bars(bins) : bars([]);
  $('topChart').innerHTML = bars(valid.slice().sort((a,b) => Number(b.passengers) - Number(a.passengers)).slice(0, 8).map(row => ({label: `${row.player_name} · ${names[row.map_id] || row.map_id}`, value: Number(row.passengers)})));
}
function escapeHtml(v){
  return String(v??'').replace(/[&<>"']/g,c=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }
  [c]))
}
renderSummary([]);
$('refresh').onclick=load;
$('map').onchange=load;
$('limit').onchange=load;
load();

