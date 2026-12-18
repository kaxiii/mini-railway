
import {
  SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY
}
 from './supabase-config.js';

const maps=[['valencia','València'],['barcelona','Barcelona'],['madrid','Madrid'],['zaragoza','Zaragoza'],['bilbao','Bilbao'],['castellon','Castelló'],['milano','Milano'],['naples','Nápoles'],['athens','Atenas'],['frankfurt','Frankfurt'],['rhein','Rin-Ruhr'],['marseille','Marsella'],['randstad','Randstad'],['bucharest','Bucarest'],['petersburg','San Petersburgo'],['vladivostok','Vladivostok'],['mumbai','Mumbai'],['delhi','Delhi'],['newyork','Nueva York'],['viennabratislava','Viena–Bratislava'],['batumi','Batumi'],['georgia','Georgia'],['bahrain','Baréin'],['italy','Italia'],['london','Londres'],['manchester','North West England'],['tokyo','Kantō'],['shanghai','Shanghái'],['kansai','Kansai'],['seoul','Seúl'],['busan','Busan'],['pearl','Delta del río Perla'],['uae','Abu Dabi–Dubái'],['hanoi','Hanói'],['jakarta','Yakarta'],['doha','Doha'],['adelaide','Adelaida'],['auckland','Auckland'],['lagos','Lagos'],['cairo','El Cairo'],['sanfrancisco','San Francisco'],['rio','Río de Janeiro'],['buenosaires','Buenos Aires'],['oran','Orán'],['tunis','Túnez'],['cascadia','Seattle–Vancouver'],['spain','Península Ibérica'],['france','Francia']];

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

      const message=missing?'Falta instalar la función de clasificación en Supabase. Ejecuta leaderboard_names_v085.sql desde SQL Editor.':e.name==='AbortError'?'La conexión tardó demasiado. Comprueba Internet y pulsa Actualizar.':'No se pudo cargar la clasificación. Comprueba la conexión o la configuración de Supabase.';

      $('status').textContent=message;
    $('rows').innerHTML='<tr><td colspan="5" class="empty">Clasificación no disponible.</td></tr>';
    console.warn('Clasificación:',e.code||e.message||e);

 
  }
  finally{
    clearTimeout(timeout)
  }

}

function escapeHtml(v){
  return String(v??'').replace(/[&<>"']/g,c=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }
  [c]))
}
$('refresh').onclick=load;
$('map').onchange=load;
$('limit').onchange=load;
load();

