
const $=id=>document.getElementById(id), colors=['#d04b47','#237eb3','#47945d','#a15bc0','#e39a28','#4c777a','#d65b91','#78513b','#6575d4','#168d89','#a4a12d','#45515e'];
let cities=structuredClone(valenciaCities);

let history=[];
function colorIndex(k){
  return lines[k]?.colorIndex??k
}
function lineColor(k){
  let i=colorIndex(k);
  return colors[i] || `hsl(${(i*137.508)%360},65%,42%)`
}
function freeColor(){
  let i=0;
  while(lines.some((l,k)=>colorIndex(k)===i))i++;
  return i
}
function railWidth(){
  return (national()?5:7)*(0.80+0.20*Math.max(0,Math.min(1,(1-view.w/initialView.w)/.65)))*(matchMedia('(pointer:coarse)').matches?1.2:1)
}
function travelDuration(a,b,express=false){
  return dist(a,b)/((national()?.48:1.2)*.9)+(express&&!expressStop(b)?0:2)
}
function national(){
  return mapKinds[activeMap] === 'long'
}
function lineName(k){
  return escapeText(lines[k]?.name || (national()?'L'+(k+1):'C-'+(k+1)))
}
// Larga distancia tiene trenes más capaces y ciudades cada seis horas.
function unlockInterval(){ return national() ? 360 : 240; }
function wagonCapacity(){ return national() ? 200 : 120; }
let unlocked=new Set(),unlockRadius=0,nextUnlock=0,completed=false,completionSpeed=1;

function available(i){
  return creative||unlocked.has(i)
}

// La capital (índice 0) siempre está disponible. Las otras dos estaciones se
// eligen en bandas de distancia para combinar variedad con un inicio asequible.
function selectInitialStations(){
  const selected=[0];
  if(cities.length<2)return selected;
  const ordered=Array.from({length:cities.length-1},(_,i)=>i+1)
    .map(i=>({i,d:dist(0,i)}))
    .filter(x=>Number.isFinite(x.d))
    .sort((a,b)=>a.d-b.d);
  if(!ordered.length)return selected;
  // El coste estimado de dos líneas nuevas deja al menos 100.000 € para operar.
  const maxInitialCost=Math.max(0,money-100000);
  const firstAffordable=ordered.filter(x=>36000+450*x.d<=maxInitialCost);
  const pool=firstAffordable.length?firstAffordable:ordered;
  const chooseBand=(list,lo,hi)=>{
    const from=Math.floor((list.length-1)*lo),to=Math.max(from+1,Math.ceil(list.length*hi));
    const band=list.slice(from,to);
    return band[Math.min(band.length-1,Math.floor(Math.random()*band.length))];
  };
  const first=chooseBand(pool,.3,.75);
  selected.push(first.i);
  const candidates=ordered.filter(x=>x.i!==first.i).map(x=>({
    i:x.i,d:Math.min(dist(0,x.i),dist(first.i,x.i))
  })).sort((a,b)=>a.d-b.d);
  if(candidates.length){
    const affordable=candidates.filter(x=>36000+450*(first.d+x.d)<=maxInitialCost);
    const second=chooseBand(affordable.length?affordable:candidates,.4,.9);
    selected.push(second.i);
  }
  return selected;
}
function initUnlocks(){
  completed=false;
  $("victoryModal").hidden=true;
  unlocked=new Set(creative?cities.map((_,i)=>i):selectInitialStations());
  // El radio continúa derivándose del árbol mínimo para que ninguna región
  // del mapa quede aislada durante los desbloqueos posteriores.
  const reached=new Set([0]),nearest=cities.map((_,i)=>i?dist(0,i):0);
  let maxEdge=0;
  while(reached.size<cities.length){
    let best=-1,d=Infinity;
    for(let i=0;i<cities.length;i++)if(!reached.has(i)&&nearest[i]<d){d=nearest[i];best=i}
    if(best<0)break;
    reached.add(best);
    maxEdge=Math.max(maxEdge,d);
    for(let i=0;i<cities.length;i++)if(!reached.has(i))nearest[i]=Math.min(nearest[i],dist(best,i));
  }
  unlockRadius=Math.max(maxEdge*1.05,Math.min(initialView.w,initialView.h)/12*.20);
  nextUnlock=time+(unlocked.size>=cities.length?240:unlockInterval());
}

let reveal=null;

function unlockCity(){
  if(creative||time<nextUnlock||unlocked.size>=cities.length)return;
  let candidates=cities.map((c,i)=>({
    i,d:Math.min(...Array.from(unlocked,j=>dist(i,j)))
  }
  )).filter(v=>!unlocked.has(v.i)&&v.d<=unlockRadius);
  if(!candidates.length)return;
  let v=candidates[Math.floor(Math.random()*candidates.length)];
  unlocked.add(v.i);
  stopFollow();
  reveal={
    id:v.i,start:performance.now(),x:view.x,y:view.y
  }
  ;
  nextUnlock=time+(unlocked.size>=cities.length?240:unlockInterval());
  window.MiniRailwaySounds?.play('unlock');
  logEvent("Desbloqueo: "+cities[v.i].name);
  msg='Nueva estación: '+cities[v.i].name+' · '+unlocked.size+'/'+cities.length;
}

function animateReveal(now){
  if(!reveal||homeOpen)return;
  let c=cities[reveal.id],elapsed=Math.max(0,now-reveal.start);
  if(!c||!available(reveal.id)||elapsed>3600){
    $('newCityPulse')?.remove();
    reveal=null;
    return
  }
  if(elapsed<900&&!drag&&!pan&&!segmentDrag&&!followTrain){
    let f=1-Math.pow(1-elapsed/900,3);
    view.x=reveal.x+(c.x-view.w/2-reveal.x)*f;
    view.y=reveal.y+(c.y-view.h/2-reveal.y)*f;
    map.setAttribute('viewBox',`${view.x} ${view.y} ${view.w} ${view.h}`)
  }
  let g=$('newCityPulse');
  if(!g){
    g=document.createElementNS('http://www.w3.org/2000/svg','g');
    g.id='newCityPulse';
    g.setAttribute('pointer-events','none');
    map.append(g)
  }
  let z=symbolScale(),f=(elapsed%1200)/1200;
  g.innerHTML=`<circle cx="${c.x}" cy="${c.y}" r="${(15+65*f)*z}" fill="none" stroke="#e49b23" stroke-width="${3*z}" opacity="${1-f}"/><circle cx="${c.x}" cy="${c.y}" r="${(19+35*f)*z}" fill="none" stroke="white" stroke-width="${2*z}" opacity="${1-f}"/>`
}

function weightedDestination(i){
  let choices=cities.map((c,j)=>({
    j,w:Math.max(1,c.p)
  }
  )).filter(v=>v.j!==i&&available(v.j));
  let r=Math.random()*choices.reduce((a,v)=>a+v.w,0);
  for(let v of choices){
    r-=v.w;
    if(r<0)return v.j
  }
  return choices.at(-1)?.j??i
}

function rememberAction(){
}
 // Solo se registran construcciones de vía.
function undoAction(){

   while(history.length){
    let h=history.pop(),l=h.line,k=lines.indexOf(l);
    if(k<0)continue;

     if(h.kind==='new'){
      if(l.stops.length!==2||l.stops[0]!==h.a||l.stops[1]!==h.b)continue;
      for(const t of l.trains)disembarkAll(t,l,cities[l.stops[t.i]??h.a]);
      refund(l.costs[0],l);
      retireLine(l,k);
      lines.splice(k,1);
      if(selected===k)selected=-1;
      else if(selected>k)selected--;
      networkKey='';
      motionCache.clear();
      return note('Último tramo deshecho.');
    }

     if(h.kind==='end'&&l.stops.at(-1)===h.to&&l.stops.at(-2)===h.from){
      if(l.trains.some(t=>t.express)&&l.stops.length>2&&!expressEligible(l.stops.slice(0,-1))){
        history.push(h);return note('El tren exprés necesita al menos dos estaciones cuadradas.');
      }
      trimLine(l,h.from,'end');
      return;
    }

     if(h.kind==='start'&&l.stops[0]===h.to&&l.stops[1]===h.from){
      if(l.trains.some(t=>t.express)&&l.stops.length>2&&!expressEligible(l.stops.slice(1))){
        history.push(h);return note('El tren exprés necesita al menos dos estaciones cuadradas.');
      }
      trimLine(l,h.from,'start');
      return;
    }

     if(h.kind==='insert'){
      let j=l.stops.findIndex((v,i)=>v===h.a&&l.stops[i+1]===h.to&&l.stops[i+2]===h.b);
      if(j<0)continue;
      if(l.trains.some(t=>t.express)&&!expressEligible(l.stops.filter((_,i)=>i!==j+1))){
        history.push(h);return note('El tren exprés necesita al menos dos estaciones cuadradas.');
      }
      for(const t of l.trains){
        let current=l.stops[t.i],target=l.stops[t.i+t.d];
        if(current===h.to||target===h.to){
          disembarkAll(t,l,cities[current]);
          t.i=j;
          t.d=1;
          t.f=0;
        }
        else if(t.i>j+1)t.i--;
      }
      l.stops.splice(j+1,1);
      l.costs.splice(j,2,h.oldCost);
      refund(h.cost,l);
      networkKey='';
      motionCache.clear();
      return note('Última estación intercalada deshecha.');
    }

 
  }
  note('No hay tramos construidos que se puedan deshacer.');

}
let finance={
  income:0,expense:0,points:[],retired:[],events:[]
}
;

function financeRecord(){
  if(creative)return;
  let p={
    time,income:finance.income,expense:finance.expense
  }
  ;
  let a=finance.points;
  if(a.length&&a.at(-1).time===time)a[a.length-1]=p;
  else a.push(p);
  if(a.length>2400)finance.points=[a[0],...a.slice(1,-1).filter((_,i)=>i%2===0),a.at(-1)]
}

function lineCost(l,n){if(!creative&&l)l.expense=Math.round((l.expense||0)+n)}
function spend(n,reason="Construcción de vía",line=null){
  n=Math.round(n);
  money=Math.round(money-n);
  if(!creative){
    finance.expense=Math.round(finance.expense+n);
    lineCost(line,n);
    financeRecord();
    if(n)logEvent(reason+": -"+n+" €")
  }
}

function refund(n,line=null){
  if(creative||!n)return;
  n=Math.round(n);
  money=Math.round(money+n);
  finance.expense=Math.round(finance.expense-n);
  lineCost(line,-n);
  financeRecord();
  logEvent("Reembolso de construcción: +"+n+" €")
}
function earn(l,n){
  n=Math.round(n);
  money=Math.round(money+n);
  if(!creative){
    finance.income=Math.round(finance.income+n);
    l.revenue=Math.round((l.revenue||0)+n);
    financeRecord()
  }
}

// Los tramos se registran al bajar y el billete se reparte al llegar al destino.
function finishLineRide(t,l,p){
  const start=p.boardedAt;
  if(Number.isFinite(start)){
    const distance=Math.max(0,(t.odometer||0)-start);
    if(distance>0){
      p.legs??=[];
      let leg=p.legs.find(x=>x.line===l);
      if(!leg){leg={line:l,distance:0};p.legs.push(leg)}
      leg.distance+=distance;
      l.carried=(l.carried||0)+1;
    }
  }
  delete p.boardedAt;
}
function disembarkAll(t,l,station){
  for(const p of t.on){finishLineRide(t,l,p);p.queuedAt=time;station.q.push(p)}
  t.on=[];
}
function awardFare(p,lastLine,fare){
  const legs=(p.legs||[]).filter(x=>x.line&&x.distance>0);
  const total=legs.reduce((n,x)=>n+x.distance,0);
  if(!total){earn(lastLine,fare);return}
  const pieces=legs.map((x,i)=>{
    const exact=fare*x.distance/total,amount=Math.floor(exact);
    return {line:x.line,i,amount,remainder:exact-amount};
  });
  let rest=fare-pieces.reduce((n,x)=>n+x.amount,0);
  pieces.sort((a,b)=>b.remainder-a.remainder||a.i-b.i);
  for(let i=0;i<rest;i++)pieces[i].amount++;
  for(const part of pieces)if(part.amount)earn(part.line,part.amount);
}
function retireLine(l,k){
  if(l.retired)return;
  l.retired=true;l.reportName=lineName(k)+' (eliminada)';l.reportColor=lineColor(k);
  finance.retired.push(l);
}
let journeyTotals={completedRoutes:new Map()};
function rememberCompletedJourney(p){
  const origin=p.origin;
  if(Number.isInteger(origin)&&cities[origin]&&cities[p.dest]){
    const key=origin+':'+p.dest;
    journeyTotals.completedRoutes.set(key,(journeyTotals.completedRoutes.get(key)||0)+1);
  }
}

function logEvent(message){
  if(homeOpen)return;
  let h=String(Math.floor(time%1440/60)).padStart(2,"0"),m=String(time%60).padStart(2,"0");
  finance.events.push(`Día ${Math.floor(time/1440)+1} ${h}:${m} | ${message} | Saldo ${creative?"ilimitado":money+" €"} | Ingresos ${finance.income} | Gastos ${finance.expense} | Transportados ${served} | Retrasados ${lost} | Esperando ${cities.reduce((a,c)=>a+c.q.length,0)} | A bordo ${lines.reduce((a,l)=>a+l.trains.reduce((b,t)=>b+t.on.length,0),0)}`)
}

function logText(){
  return `Mini RailWay 1.06 — ${scenarios[activeMap].name} — ${creative?"Creativo":"Clásico"}\n`+finance.events.join("\n")+"\n\nIngresos por línea:\n"+lines.map((l,k)=>lineName(k)+": "+(l.revenue||0)+" €").join("\n")
}
function openLog(){
  if(homeOpen)return;
  $("eventModal").hidden=false;
  updateLog()
}
function closeLog(){
  $("eventModal").hidden=true
}
function updateLog(){
  if(!$("eventModal").hidden)$("eventText").textContent=logText()
}
function downloadLog(){
  let u=URL.createObjectURL(new Blob([logText()],{
    type:"text/plain;charset=utf-8"
  }
  )),a=document.createElement("a");
  a.href=u;
  a.download="mini-railway-eventos.txt";
  a.click();
  setTimeout(()=>URL.revokeObjectURL(u),1000)
}

function closeFinance(){
  $('financeModal').hidden=true
}

function openFinance(){
  if(creative||homeOpen)return;
  $('financeModal').hidden=false;
  updateFinance()
}

function updateFinance(){
  if($('financeModal').hidden)return;
  let f=finance,fmt=n=>Math.round(n).toLocaleString('es-ES')+' €';
  $('financeTotals').innerHTML=`<div>Ingresos<strong>${fmt(f.income)}</strong></div><div>Gastos<strong>${fmt(f.expense)}</strong></div><div>Balance neto<strong>${fmt(f.income-f.expense)}</strong></div>`;
  let a=[...f.points,{
    time,income:f.income,expense:f.expense
  }
  ],lo=Math.min(0,...a.map(p=>p.income-p.expense)),hi=Math.max(1,...a.map(p=>Math.max(p.income,p.expense))),span=Math.max(1,time-360),x=p=>76+(p.time-360)/span*604,y=n=>20+(hi-n)/(hi-lo)*180;
  let svg='';
  for(let i=0;i<=4;i++){
    let n=lo+(hi-lo)*i/4;
    svg+=`<path d="M76 ${y(n)} H680" stroke="#dce4df"/><text x="70" y="${y(n)+4}" text-anchor="end" font-size="11">${Math.round(n).toLocaleString('es-ES')}</text>`
  }
  for(let [key,c] of [['income','#27854c'],['expense','#d83c38'],['balance','#347bc5']])svg+=`<polyline points="${a.map(p=>x(p)+','+y(key==='balance'?p.income-p.expense:p[key])).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5"/>`;
  svg+=`<text x="76" y="224" font-size="12">Inicio</text><text x="680" y="224" text-anchor="end" font-size="12">Día ${Math.floor(time/1440)+1} · ${Math.floor(time%1440/60)}:${String(time%60).padStart(2,'0')}</text>`;
  $('financeChart').innerHTML=svg;
  let rows=lines.map((l,k)=>({name:lineName(k),color:lineColor(k),revenue:l.revenue||0})).concat(f.retired.map(l=>({name:l.reportName,color:l.reportColor,revenue:l.revenue||0}))).sort((a,b)=>b.revenue-a.revenue);
  $('financeRows').innerHTML=rows.length?rows.map(r=>`<div class="financeRow"><i style="background:${r.color}"></i><span>${r.name}</span><strong>${fmt(r.revenue)}</strong></div>`).join(''):'<p>Todavía no hay líneas.</p>'
}

let creative=false;
let lines=[],selected=-1,money=300000,served=0,lost=0,time=360,speed=0,tick=0,msg='Crea tu primera línea para empezar.';
function note(s){
  if(/^(Nueva línea|Parada añadida|Estación intercalada|Tren incorporado|Tren exprés incorporado|Vagón incorporado)/.test(s))window.MiniRailwaySounds?.play('build');
  msg=s;
  logEvent(s);
  render()
}
function dist(a,b){
  return Math.hypot(cities[a].x-cities[b].x,cities[a].y-cities[b].y)/12
}
// Tarifa única de origen a destino: usa la misma distancia aproximada del mapa que la construcción.
function passengerFare(origin,dest){
  return Math.round(8+dist(origin,dest));
}
function expressEligible(stops){
  return new Set(stops.filter(hub)).size>=2;
}
function expressStop(id){return hub(id)||cities[id]?.special==="airport"||cities[id]?.special==="port"}
function serviceBounds(l,express=false){
  if(!express||circular(l))return [0,l.stops.length-1];
  return [l.stops.findIndex(expressStop),l.stops.findLastIndex(expressStop)];
}
function servesStation(t,id){return !t.express||expressStop(id)}
function nextServiceStop(l,t){
  const [first,last]=serviceBounds(l,t.express);
  let i=t.i;
  for(let n=0;n<l.stops.length;n++){
    i+=t.d;
    if(i<first||i>last){
      if(!circular(l))return null;
      i=t.d>0?1:last-1;
    }
    if(servesStation(t,l.stops[i]))return l.stops[i];
  }
  return null;
}
// Una modificación de la vía puede dejar una locomotora fuera del tramo exprés.
function normalizeExpress(l,t){
  if(!t.express)return;
  const [first,last]=serviceBounds(l,true);
  if(circular(l))return;
  if(t.i<first||t.i>last||(t.i===first&&t.d<0)||(t.i===last&&t.d>0)){
    const i=t.i<=first?first:last;
    if(t.f>0||t.i!==i){
      disembarkAll(t,l,cities[l.stops[i]]);
    }
    t.i=i;t.d=i===first?1:-1;t.f=0;t.wait=0;t.ready=false;
  }
}
function insertStop(k,j,id){
  if(!available(id))return;
  let l=lines[k];
  if(l.stops.includes(id))return note('La estación ya pertenece a esta línea.');
  let proposed=l.stops.slice();proposed.splice(j+1,0,id);
  if(lineCrossesItself({...l,stops:proposed}))return note('Esta línea no puede cruzarse consigo misma.');
  let a=l.stops[j],b=l.stops[j+1],cost=Math.max(0,Math.round((dist(a,id)+dist(id,b)-dist(a,b))*750));
  if(cost>money)return note('Presupuesto insuficiente.');
  rememberAction();
  spend(cost,"Construcción de vía",l);
  for(let t of l.trains){
    if(t.i===j&&t.d===1||t.i===j+1&&t.d===-1){
      let first=t.d===1?dist(a,id):dist(b,id),second=t.d===1?dist(id,b):dist(id,a),f=t.f*(first+second);
      if(f>=first){
        t.i=j+1;
        t.f=(f-first)/(second||1)
      }
      else{
        t.i=t.d===1?j:j+2;
        t.f=f/(first||1)
      }
    }
    else if(t.i>j)t.i++
  }
  let oldCost=l.costs[j];
  history.push({
    kind:'insert',line:l,a,b,to:id,oldCost,cost
  }
  );
  let total=l.costs[j]+cost,firstCost=Math.round(total*dist(a,id)/(dist(a,id)+dist(id,b)));
  l.costs.splice(j,1,firstCost,total-firstCost);
  l.stops.splice(j+1,0,id);
  note('Estación intercalada: '+cities[id].name)
}
function circular(l){
  return l.stops.length>3&&l.stops[0]===l.stops.at(-1)
}
function add(i,side="end",k=selected){
  if(!available(i))return;
  let l=lines[k];
  if(!l)return note('Primero crea una línea.');
  if(circular(l))return note("Tira del extremo hacia atrás para abrir el circuito antes de ampliarlo.");
  if(l.stops.includes(i)&&!(l.stops.length>=3&&i===(side==="start"?l.stops.at(-1):l.stops[0])))return trimLine(l,i,side);
  let proposed=side==='start'?[i,...l.stops]:[...l.stops,i];
  if(lineCrossesItself({...l,stops:proposed}))return note('Esta línea no puede cruzarse consigo misma.');
  let cost=l.stops.length?Math.round(dist(side==="start"?l.stops[0]:l.stops.at(-1),i)*750):0;
  if(cost>money)return note('No hay presupuesto para este tramo.');
  history.push({
    kind:side,line:l,from:side==='start'?l.stops[0]:l.stops.at(-1),to:i
  }
  );
  spend(cost,"Construcción de vía",l);
  if(side==="start"){
    l.costs.unshift(cost);
    l.stops.unshift(i);
    l.trains.forEach(t=>t.i++);
  }
  else {
    l.costs.push(cost);
    l.stops.push(i);
  }
  note('Parada añadida: '+cities[i].name)
}
function deleteSelectedLine(){
  let k=selected,l=lines[k];
  if(!l)return;
  if(!confirm("¿Eliminar toda la línea "+(l.name||lineName(k))+"?"))return;
  rememberAction();
  refund(l.costs.reduce((a,b)=>a+b,0),l);
  stopFollow();
  for(let t of l.trains)disembarkAll(t,l,cities[l.stops[t.i]??l.stops[0]]);
  retireLine(l,k);
  lines.splice(k,1);
  selected=-1;
  note("Línea eliminada.")
}
function trimLine(l,i,side){
  let at=l.stops.indexOf(i),old=l.stops.slice(),next=side==='start'?old.slice(at):old.slice(0,at+1);
  if(next.length<2){
    rememberAction();
    refund(l.costs.reduce((a,b)=>a+b,0),l);
    for(const t of l.trains)disembarkAll(t,l,cities[old[t.i]??old[0]]);
    retireLine(l,lines.indexOf(l));
    let removed=lines.indexOf(l);
    lines.splice(removed,1);
    if(selected===removed)selected=-1;
    else if(selected>removed)selected--;
    return note('Línea eliminada.');
  }
  if(next.length===old.length)return render();
  if(l.trains.some(t=>t.express)&&!expressEligible(next)){
    return note('No puedes dejar una línea con trenes exprés y menos de dos estaciones cuadradas.');
  }
  rememberAction();
  refund((side==='start'?l.costs.slice(0,at):l.costs.slice(at)).reduce((a,b)=>a+b,0),l);
  l.costs=side==='start'?l.costs.slice(at):l.costs.slice(0,at);
  for(const t of l.trains){
    let current=old[t.i],target=old[t.i+t.d],idx=next.indexOf(current);
    if(idx>=0&&next.includes(target)){
      t.i=idx;
    }
    else{
      let dest=idx>=0?idx:side==='start'?0:next.length-1;
      disembarkAll(t,l,cities[next[dest]]);
      t.i=dest;
      t.f=0;
      t.d=dest===next.length-1?-1:1;
    }
  }
  l.stops=next;
  note('Recorrido acortado. ');
}
function trainCapacity(t){
  return (national()?200:100)+wagonCapacity()*(t.wagons||0)
}
function buy(position=null,express=false){
  let l=lines[selected];
  if(!l||l.stops.length<2)return note('Necesitas una línea con dos paradas.');
  if(express&&!expressEligible(l.stops))return note(expressEligible(cities.map((_,i)=>i))?'Un tren exprés necesita al menos dos estaciones cuadradas distintas en la línea.':'Este mapa tiene menos de dos estaciones cuadradas: no admite trenes exprés.');
  const [first,last]=serviceBounds(l,express);
  if(express&&position&&(position.i<first||position.i>last||position.i+position.d<first||position.i+position.d>last)){
    return note('Suelta el exprés dentro del recorrido entre sus paradas.');
  }
  if(money<50000)return note('Presupuesto insuficiente.');
  rememberAction();
  spend(50000,express?'Compra de tren exprés':'Compra de tren',l);
  l.trains.push(position?{
    i:position.i,d:position.d,f:position.f,on:[],ready:true,express
  }:{
    i:last,d:-1,f:0,on:[],express
  });
  note(express?'Tren exprés incorporado. Para en estaciones cuadradas, aeropuertos y puertos.':'Tren incorporado.')
}
function cycle(l,express=false){
  const [first,last]=serviceBounds(l,express),a=[];
  for(let i=first;i<last;i++)a.push({i,d:1,w:travelDuration(l.stops[i],l.stops[i+1],express)});
  for(let i=last;i>first;i--)a.push({i,d:-1,w:travelDuration(l.stops[i],l.stops[i-1],express)});
  return a;
}
function spaceTrains(l){
  l.trains.forEach(t=>{
    t.wait=0
  }
  );
}
function phase(l,t){
  let a=cycle(l,t.express),v=0;
  for(let x of a){
    if(x.i===t.i&&x.d===t.d)return v+t.f*x.w;
    v+=x.w
  }
  return 0
}
function regulate(l,t){
  if(circular(l))return 0;
  let peers=l.trains.filter(u=>!!u.express===!!t.express);
  if(peers.length<2)return 0;
  let total=cycle(l,t.express).reduce((n,x)=>n+x.w,0),p=phase(l,t),gap=Math.min(...peers.filter(u=>u!==t).map(u=>(phase(l,u)-p+total)%total));
  return Math.max(0,Math.min(total/peers.length,total/peers.length-gap));
}
function headway(l){
  const frequency=l.trains.reduce((sum,t)=>sum+1/Math.max(1,cycle(l,t.express).reduce((n,x)=>n+x.w,0)),0);
  return frequency?1/frequency:Infinity;
}
let heat=false,flowEnabled=false,flowOrigin=-1;
function toggleHeat(){
  heat=!heat;
  $('heat').classList.toggle('active',heat);
  render()
}
function lineQueue(l,k){
  let waiting=0,oldest=0;
  for(const id of new Set(l.stops))for(const p of cities[id].q){
    const path=route(id,p.dest)?.[0];
    if(path?.[0]?.k===k){waiting++;oldest=Math.max(oldest,time-(p.queuedAt??p.born))}
  }
  return {waiting,oldest};
}
function lineDiagnostic(l,k){
  const n=l.trains.length,occupied=l.trains.reduce((v,t)=>v+t.on.length,0);
  const capacity=l.trains.reduce((v,t)=>v+trainCapacity(t),0),q=lineQueue(l,k);
  const current=capacity?100*occupied/capacity:0;
  const recent=(l.recentBoardings||[]).filter(x=>x.time>=time-360).reduce((v,x)=>v+x.count,0);
  let status='Servicio estable';
  if(!n)status='Sin trenes';
  else if(q.waiting&&current>=85)status='Trenes casi llenos';
  else if(q.waiting&&q.oldest>=60)status='Espera elevada';
  else if(time-(l.openedAt??time)>=360&&recent<5)status='Pocos pasajeros';
  return {status,waiting:q.waiting,current,capacity};
}
function stats(){
  let l=lines[selected];if(!l)return '';
  const n=l.trains.length,express=l.trains.some(t=>t.express),d=lineDiagnostic(l,selected);
  const avg=l.capacityTotal?Math.round(100*l.occupancyTotal/l.capacityTotal):0;
  const rev=l.revenue||0,cost=l.expense||0,fmt=n=>Math.round(n).toLocaleString('es-ES')+' €';
  const totalDistance=Math.round(l.stops.slice(1).reduce((a,id,j)=>a+dist(l.stops[j],id),0));
  const head=n?Math.round(headway(l))+' min':'—';
  const cap=n?Math.round(l.trains.reduce((sum,t)=>sum+60*trainCapacity(t)/Math.max(1,cycle(l,t.express).reduce((a,x)=>a+x.w,0)),0)):0;
  return `<section class="stats"><b style="color:${lineColor(selected)}">${lineName(selected)} · Indicadores</b><p class="line-diagnostic" role="status">${d.status}</p><p class="stats-note">Avisos: ocupación actual ≥85 % con espera; espera ≥60 min; o menos de 5 subidas en 6 h.</p><div class="statgrid"><div><small>Ingresos acumulados</small><strong>${creative?'—':fmt(rev)}</strong></div><div><small>Gastos acumulados</small><strong>${creative?'—':fmt(cost)}</strong></div><div><small>Balance de la línea</small><strong>${creative?'—':fmt(rev-cost)}</strong></div><div><small>Pasajeros transportados</small><strong>${(l.carried||0).toLocaleString('es-ES')}</strong></div><div><small>Ocupación media</small><strong>${l.capacityTotal?avg+' %':'—'}</strong></div><div><small>Ocupación actual</small><strong>${n?Math.round(d.current)+' %':'—'}</strong></div><div><small>${express?'Frecuencia combinada (paradas comunes)':'Frecuencia estimada'}</small><strong>${head}</strong></div><div><small>Capacidad/h/sentido</small><strong>${cap}</strong></div><div><small>Esperan esta línea</small><strong>${d.waiting}</strong></div><div><small>Mantenimiento diario estimado</small><strong>${creative?'—':fmt(840*n)}</strong></div><div><small>Distancia aprox.</small><strong>${totalDistance} km</strong></div></div><p class="stats-note">Ingresos repartidos por distancia; gastos incluyen inversiones, mantenimiento y multas. Los pasajeros se cuentan al bajar de cada línea.</p><button onclick="rememberAction();spaceTrains(lines[selected]);render()">Regular frecuencias</button></section>`;
}

function undo(){
  undoAction()
}
let routeCache=new Map(),networkKey="",routeNetworkKey="",trackCache=[],trackPaths=[];
function syncNetwork(){
  for(const l of lines)for(const t of l.trains)normalizeExpress(l,t);
  let topology=JSON.stringify(lines.map(l=>[l.stops,l.trains.some(t=>!t.express),l.trains.some(t=>t.express)]));
  if(topology!==routeNetworkKey){
    routeNetworkKey=topology;
    routeCache.clear();
    routeGraphCache=null
  }
  let key=JSON.stringify([lines.map(l=>[l.stops,l.align]),Math.round(railWidth()*railScale()*1000)/1000]);
  if(key!==networkKey){
    networkKey=key;
    trackCache=parallelTracks();
    trackPaths=trackCache.map(p=>{
      let groups=[];for(let q of p){
        let g=groups.at(-1);if(!g||Math.hypot(g.raw[0]-q.rawA[0],g.raw[1]-q.rawA[1])>.01){
          g={
            pts:[q.a],raw:q.rawA
          }
          ;groups.push(g)
        }
        else if(Math.hypot(g.pts.at(-1)[0]-q.a[0],g.pts.at(-1)[1]-q.a[1])>.01)g.pts.push(q.a);g.pts.push(q.b);g.raw=q.rawB
      }
      return groups.map(g=>rounded(g.pts,10)).join(" ")
    }
    );
  }
}
function route(a,b){
  let key=a*1000+b;
  if(!routeCache.has(key))routeCache.set(key,findRoute(a,b));
  return routeCache.get(key)
}

let routeGraphCache=null;
function getRouteGraph(){
  if(routeGraphCache)return routeGraphCache;
  const graph=new Map();
  lines.forEach((l,k)=>{
    for(const express of [false,true]){
      if(!l.trains.some(t=>!!t.express===express))continue;
      const stops=l.stops.map((id,i)=>({id,i})).filter(v=>!express||expressStop(v.id));
      if(circular(l)&&stops.length>1&&stops[0].id!==stops.at(-1).id){
        stops.push({...stops[0],i:stops[0].i+l.stops.length-1});
      }
      for(let j=1;j<stops.length;j++){
        const a=stops[j-1],b=stops[j],end=l.stops.length-1;
        if(a.id===b.id)continue;
        let cost=0,reverseCost=0;
        for(let i=a.i;i<b.i;i++){
          const from=l.stops[circular(l)?i%end:i],to=l.stops[circular(l)?(i+1)%end:i+1];
          cost+=travelDuration(from,to,express);
          reverseCost+=travelDuration(to,from,express);
        }
        for(const [x,y,d,w] of [[a.id,b.id,1,cost],[b.id,a.id,-1,reverseCost]]){
          if(!graph.has(x))graph.set(x,[]);
          graph.get(x).push({v:y,k,d,w,express,s:k+':'+Number(express)});
        }
      }
    }
  });
  routeGraphCache=graph;
  return graph;
}
function findRoute(a,b){
  if(a===b)return [];
  let graph=getRouteGraph();
  if(!graph.has(a)||!graph.has(b))return null;
  const heap=[];
  const push=n=>{
    heap.push(n);
    let i=heap.length-1;
    while(i){
      let p=(i-1)>>1;
      if(heap[p].c<=n.c)break;
      heap[i]=heap[p];
      i=p
    }
    heap[i]=n
  }
  ;
  const pop=()=>{
    let root=heap[0],last=heap.pop();
    if(heap.length){
      let i=0;
      while(true){
        let l=i*2+1,r=l+1;
        if(l>=heap.length)break;
        let c=r<heap.length&&heap[r].c<heap[l].c?r:l;
        if(heap[c].c>=last.c)break;
        heap[i]=heap[c];
        i=c
      }
      heap[i]=last
    }
    return root
  }
  ;
  let best=new Map(),prev=new Map();
  push({
    u:a,k:-1,c:0,key:a+':-1'
  }
  );
  best.set(a+':-1',0);
  let finish=null,guard=0,maxStates=Math.max(100,lines.reduce((n,l)=>n+l.stops.length*2,0)*2);
  while(heap.length&&guard++<maxStates*4){
    let n=pop();
    if(n.c!==best.get(n.key))continue;
    if(n.u===b){
      finish=n;
      break
    }
    for(let e of graph.get(n.u)||[]){
      if(e.v===a)continue;
      let c=n.c+e.w+(n.k!==-1&&n.k!==e.s?10000:0),key=e.v+':'+e.s;
      if(c>=(best.get(key)??Infinity))continue;
      best.set(key,c);
      prev.set(key,{
        from:n.key,edge:e
      }
      );
      push({
        u:e.v,k:e.s,c,key
      }
      )
    }
  }
  if(!finish)return null;
  let path=[],key=finish.key,steps=0;
  while(prev.has(key)&&steps++<maxStates*2){
    let p=prev.get(key);
    path.push(p.edge);
    key=p.from
  }
  path.reverse();
  return path.length?[path]:null
}

function canServeLeg(l,t,legEnd){
  const [first,last]=serviceBounds(l,t.express);
  let i=t.i;
  for(let n=0;n<l.stops.length;n++){
    i+=t.d;
    if(i<first||i>last){
      if(!circular(l))return false;
      i=t.d>0?1:last-1;
    }
    if(l.stops[i]===legEnd&&servesStation(t,legEnd))return true;
  }
  return false;
}
function stop(t,l,k){
  let u=l.stops[t.i];
  if(u===undefined)return false;
  const [first,last]=serviceBounds(l,t.express);
  if(circular(l)){
    if(t.i===0&&t.d<0)t.i=l.stops.length-1;
    else if(t.i===l.stops.length-1&&t.d>0)t.i=0;
  }else{
    if(t.i===first)t.d=1;
    if(t.i===last)t.d=-1;
  }
  // Los exprés atienden ciudades principales, aeropuertos y puertos.
  if(!servesStation(t,u))return false;
  let c=cities[u];
  const usable=p=>route(u,p.dest)?.some(r=>{
    if(r[0]?.k!==k||r[0]?.d!==t.d)return false;
    let last=r[0];
    for(const e of r.slice(1)){
      if(e.s!==r[0].s||e.d!==t.d)break;
      last=e;
    }
    return canServeLeg(l,t,last.v);
  });
  t.on=t.on.filter(p=>{
    if(p.dest===u){
      served++;finishLineRide(t,l,p);rememberCompletedJourney(p);
      const fare=passengerFare(p.origin??u,p.dest);
      awardFare(p,l,fare);
      if(p.late&&!creative)spend(fare*.1,"Multa por retraso",l);
      return false;
    }
    if(!usable(p)){
      finishLineRide(t,l,p);p.queuedAt=time;c.q.push(p);return false;
    }
    return true;
  });
  let boarded=0;
  c.q=c.q.filter(p=>{
    if(t.on.length<trainCapacity(t)&&usable(p)){
      p.boardedAt=t.odometer||0;delete p.queuedAt;t.on.push(p);boarded++;return false;
    }
    return true;
  });
  if(boarded){
    l.recentBoardings=(l.recentBoardings||[]).filter(x=>x.time>=time-360);
    l.recentBoardings.push({time,count:boarded});
  }
  return true;
}
function step(){
  syncNetwork();
  time+=2;
  tick++;
  unlockCity();
  let h=(time%1440)/60,day=Math.floor(time/1440);
  if(tick%5===0){
    cities.forEach((c,i)=>{
      if(!available(i))return;let peak=i===0?(h>=16&&h<20?1.2:1):(h>=6&&h<10?1.2:1);let growth=1+Math.max(0,time-360)/1440*.05;let expected=c.p/28*peak*growth;let n=Math.floor(expected)+(Math.random()<expected%1?1:0);for(let j=0;j<n;j++){
        let dest=weightedDestination(i);if(dest!==i)c.q.push({
          dest,origin:i,born:time,queuedAt:time
        }
        );if(dest!==i)c.generated=(c.generated||0)+1
      }
    }
    )
  }
  cities.forEach(c=>c.q.forEach(p=>{
    if(!p.late&&time-p.born>180){
      p.late=true;lost++
    }
  }
  ));
  for(const l of lines){
    const occupied=l.trains.reduce((sum,t)=>sum+t.on.length,0);
    const capacity=l.trains.reduce((sum,t)=>sum+trainCapacity(t),0);
    l.occupancyTotal=(l.occupancyTotal||0)+occupied;
    l.capacityTotal=(l.capacityTotal||0)+capacity;
  }
  if(tick%30===0){
    const total=lines.reduce((s,l)=>s+l.trains.length*35,0);
    spend(total,"Mantenimiento");
    for(const l of lines)lineCost(l,l.trains.length*35);
  }
  if(tick%30===0)logEvent("Resumen horario")
}
function passengerColor(n){
  return n>150?"#781c3b":n>=100?"#d83c38":n>=50?"#df891d":"#27854c"
}
function updateUnlockProgress(){
  let p=$('unlockProgress'),remaining=Math.max(0,nextUnlock-time);
  let final=unlocked.size>=cities.length;
  p.hidden=creative||homeOpen||completed;
  if(!p.hidden&&final&&time>=nextUnlock){
    completed=true;
    p.hidden=true;
    completionSpeed=speed||lastSpeed;
    setSpeed(0);
    finishScore('victoryScore');
    $('victoryModal').hidden=false;
  }
   $('unlockFill').style.background=final?'#347bc5':'#27854c';
  let interval=final?240:unlockInterval(),elapsed=Math.max(0,Math.min(interval,interval-remaining));
  p.setAttribute('aria-valuemax',interval);
  $('unlockFill').style.width=(elapsed/interval*100)+'%';
  p.setAttribute('aria-valuenow',elapsed);
  p.title=(final?'Fin del desafío en ':'Próxima ciudad en ')+Math.floor(remaining/60)+' h '+remaining%60+' min de juego';
  p.setAttribute('aria-valuetext',p.title)
}
// Flujos de los pasajeros que esperan ahora, incluidos los transbordos.
function waitingFlows(origin){
  if(!available(origin)||!cities[origin])return [];
  const counts=new Map();
  for(const p of cities[origin].q){
    if(p.dest!==origin&&cities[p.dest]&&available(p.dest))counts.set(p.dest,(counts.get(p.dest)||0)+1);
  }
  return [...counts].map(([id,count])=>({id,count})).sort((a,b)=>b.count-a.count||a.id-b.id).slice(0,5);
}
function flowOverlay(){
  if(!flowEnabled||flowOrigin<0||!cities[flowOrigin])return '';
  const from=cities[flowOrigin],flows=waitingFlows(flowOrigin),max=flows[0]?.count||1;
  return `<g id="flowOverlay" pointer-events="none">${flows.map(({id,count})=>{
    const to=cities[id],width=(2+7*Math.sqrt(count/max)).toFixed(2),mx=(from.x+to.x)/2,my=(from.y+to.y)/2;
    return `<path d="M${from.x} ${from.y} L${to.x} ${to.y}" fill="none" stroke="#d1791c" stroke-opacity=".72" stroke-width="${width}" stroke-linecap="round" vector-effect="non-scaling-stroke"/><text data-flow-count x="${mx}" y="${my}" text-anchor="middle" font-size="${13*symbolScale()}" fill="#633400" stroke="#fffefa" stroke-width="3" paint-order="stroke" font-weight="bold">${count}</text>`;
  }).join('')}</g>`;
}
function updateFlowControls(){
  const button=$('flowToggle'),legend=$('flowLegend');
  button.classList.toggle('active',flowEnabled);button.setAttribute('aria-pressed',String(flowEnabled));
  legend.hidden=!flowEnabled||homeOpen;
  if(flowEnabled){
    $('flowLegendText').textContent=flowOrigin>=0&&cities[flowOrigin]?'Flujos desde '+cities[flowOrigin].name+' · pasajeros en espera':'Pulsa una estación para elegir el origen.';
  }
}
function toggleFlows(){
  flowEnabled=!flowEnabled;
  if(flowEnabled&&stationId>=0)flowOrigin=stationId;
  if(flowEnabled&&flowOrigin<0)msg='Pulsa una estación para elegir el origen.';
  render();
}
$('flowToggle').addEventListener('click',toggleFlows);
$('closeFlowLegend').addEventListener('click',()=>{flowEnabled=false;render()});
let lineTab='route';
function selectLineTab(tab,focus=false){
  lineTab=tab==='diagnostic'?'diagnostic':'route';
  const diagnostic=lineTab==='diagnostic';
  $('lineRoutePanel').hidden=diagnostic;$('lineInsights').hidden=!diagnostic;
  for(const [id,active] of [['lineTabRoute',!diagnostic],['lineTabDiagnostic',diagnostic]]){
    const button=$(id);button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;
  }
  if(diagnostic)$('lineInsightsBody').innerHTML=stats();
  $('linePanel').scrollTop=0;
  if(focus)$(diagnostic?'lineTabDiagnostic':'lineTabRoute').focus();
}
$('lineTabRoute').addEventListener('click',()=>selectLineTab('route'));
$('lineTabDiagnostic').addEventListener('click',()=>selectLineTab('diagnostic'));
for(const id of ['lineTabRoute','lineTabDiagnostic'])$(id).addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'||e.key==='Home'||e.key==='End'){
    e.preventDefault();selectLineTab(e.key==='Home'?'route':e.key==='End'?'diagnostic':lineTab==='route'?'diagnostic':'route',true);
  }
});
function render(){
  updateLog();
  updateFinance();
  updateUnlockProgress();
  syncNetwork();
  let h=Math.floor(time%1440/60),m=time%60;
  $('clock').title=creative?'Todas las estaciones disponibles':`${unlocked.size}/${cities.length} estaciones desbloqueadas`;
   $('clock').textContent=`Día ${Math.floor(time/1440)+1} · ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
  $('money').textContent=creative?'Sin límite':money.toLocaleString('es-ES')+' €';
  $('served').textContent=served;
  $('lost').textContent=lost;
  $('msg').textContent=msg;
  let b=initialView;

  // Geography does not change during a game: preserve its SVG nodes between ticks.
let dynamic=map.querySelector('#mapDynamic');

  if(!dynamic){
    map.innerHTML=`<defs><clipPath id="playableBounds"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="28" ry="28"/></clipPath></defs><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="28" ry="28" fill="#f5f4ed"/><g id="mapGeography" clip-path="url(#playableBounds)">${geography()}</g><g id="mapDynamic"></g>`;
    dynamic=map.querySelector('#mapDynamic')
  }

  let s=flowOverlay();
  updateFlowControls();
  let tracks=trackCache;
  trackPaths.forEach((d,k)=>{
    s+=`<path d="${d}" stroke="${lineColor(k)}" stroke-width="${railWidth()}" stroke-linecap="round" stroke-linejoin="round" fill="none" data-line="${k}" style="cursor:pointer"/><path d="${d}" stroke="white" stroke-opacity=".26" stroke-width="${railWidth()}" stroke-dasharray="${railWidth()*1.5} ${railWidth()*1.5}" fill="none" pointer-events="none" data-stripe="${k}"/><path d="${d}" stroke="transparent" stroke-width="${2*hitRadiusMapUnits(matchMedia('(pointer:coarse)').matches?36:28)}" stroke-linecap="round" stroke-linejoin="round" fill="none" data-line="${k}" data-hit-area="true" pointer-events="stroke"/>`
  }
  );
  lines.forEach((l,k)=>l.trains.forEach((t,j)=>{
    s+=`<g id="train-${k}-${j}" data-train="${k}:${j}" data-service="${t.express?"express":"local"}" style="cursor:pointer" pointer-events="all">${Array.from({length:t.wagons||0},(_,i)=>{let load=Math.min(1,t.on.length/trainCapacity(t));return `<g data-wagon="${i}" transform="translate(${-32-i*29} 0)"><path d="M12 0H18" stroke="#78888a" stroke-width="3"/><rect x="-13" y="-7" width="26" height="14" rx="1" fill="${lineColor(k)}" stroke="white" stroke-width="2"/><rect x="-11" y="-3" width="${22*load}" height="6" fill="white"/></g>`}).join('')}<path d="M-13.6 -7.2 H6.4 Q15.2 -7.2 16.8 0 Q15.2 7.2 6.4 7.2 H-13.6 Q-16 7.2 -16 4 V-4 Q-16 -7.2 -13.6 -7.2Z" fill="${lineColor(k)}" stroke="white" stroke-width="2"/><rect x="-10.4" y="-4" width="16.8" height="8" fill="#c5e0e8" opacity=".62"/><rect x="-10.4" y="-4" width="${16.8*Math.min(1,t.on.length/trainCapacity(t))}" height="8" fill="white"/>${t.express?'<path d="M8 -5 L12 0 L8 5" stroke="#fff" stroke-width="2" fill="none" pointer-events="none"/><text x="-2" y="2.7" text-anchor="middle" fill="#172326" font-size="7.5" font-weight="900" pointer-events="none">E</text>':''}</g>`}));if(heat)cities.forEach((c,i)=>{if(!available(i))return;let n=c.q.length,col=n>=100?'#dc5147':n>=40?'#e7aa32':'#58a77a',r=20+Math.min(55,Math.sqrt(n)*3);s+=`<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${col}" opacity=".23" pointer-events="none"/>`});lines.forEach((l,k)=>{for(let h of endHandles(k)){let dx=h.x-h.c.x,dy=h.y-h.c.y,d=Math.hypot(dx,dy)||1;let z=citySymbolScale(),x=h.x,y=h.y;s+=`<g data-endgroup="${k}:${h.side}" data-z="${citySymbolScale()}" data-x="${h.c.x}" data-y="${h.c.y}"><path d="M${h.c.x} ${h.c.y} L${x} ${y}" stroke="${lineColor(k)}" stroke-width="${5*z}" pointer-events="none"/><circle cx="${x}" cy="${y}" r="${9*z}" fill="${lineColor(k)}" stroke="white" stroke-width="${2*z}" data-handle="${h.side}" data-handle-line="${k}" style="cursor:grab"/>`;if(!hub(h.id)||national()){let tx=x+dx/d*15*z,ty=y+dy/d*15*z;s+=`<text x="${tx}" y="${ty}" text-anchor="${dx>1?'start':dx< -1?'end':'middle'}" dominant-baseline="central" font-size="${12*z}" font-weight="bold" fill="${lineColor(k)}" stroke="#fffefa" stroke-width="${3*z}" paint-order="stroke" pointer-events="none">${
      lineName(k)
    }
    </text>`}s+=`</g>`}});
  // Se dibujan todos los nombres antes que los símbolos y nunca interceptan el tacto.
  cities.forEach((c,i)=>{
    if(!available(i))return;
    const r=hub(i)?11:c.special?13:9,showOverload=(overload.get(i)||0)>=3000;
    const nameY=c.y+(showOverload?34:r)+14;
    s+=`<g data-city-label="${i}" pointer-events="none"><text data-city-name x="${c.x}" y="${nameY}" text-anchor="middle" font-size="11" font-weight="bold" fill="#233b3d" stroke="#fffefa" stroke-width="3" paint-order="stroke">${escapeText(c.name)}</text></g>`;
  });
  cities.forEach((c,i)=>{if(!available(i))return;let r=hub(i)?11:c.special?13:9,ot=overload.get(i)||0,showOverload=ot>=3000;s+=`<g data-city="${i}" style="cursor:grab"><title>${
      c.name
    }
     · ${
      hub(i)?"Ciudad principal":c.special? (c.special==="airport"?"Aeropuerto · demanda especial":"Puerto · demanda especial"): ["","Demanda baja","Demanda media","Demanda alta"][c.level]
    }
    </title>${hub(i)?`<rect x="${c.x-r}" y="${c.y-r}" width="${2*r}" height="${2*r}" rx="3" fill="${passengerColor(c.q.length)}" stroke="#172326" stroke-width="3"/>`:`<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${passengerColor(c.q.length)}" stroke="#172326" stroke-width="${[0,1.8,3,4.5][c.level]}"/>`}${c.special?`<g transform="translate(${c.x-9} ${c.y-9})" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${c.special==="airport"?`<path d="M9 1v15M2 10l7-5 7 5M5 17l4-3 4 3"/>`:`<path d="M2 10l7-3 7 3-3 5H5ZM5 8V4h8v4M9 4V1M1 17q2 2 4 0t4 0t4 0t4 0"/>`}</g><text x="${c.x+16}" y="${c.y-10}" font-size="10" fill="${passengerColor(c.q.length)}" font-weight="bold">${c.q.length}</text>`:`<text x="${c.x}" y="${c.y+3}" text-anchor="middle" font-size="9" fill="white" font-weight="bold">${c.q.length}</text>`}${showOverload?`<circle cx="${c.x}" cy="${c.y}" r="34" fill="none" stroke="#f1c84b" stroke-width="8" pointer-events="none"/><circle data-overload-ring="${i}" cx="${c.x}" cy="${c.y}" r="34" fill="none" stroke="#7c1734" stroke-width="8" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="${100-Math.max(0,Math.min(1,(ot-3000)/20000))*100}" transform="rotate(-90 ${c.x} ${c.y})" pointer-events="none"/><text data-overload-label="${i}" x="${c.x}" y="${c.y-34}" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="bold" fill="#d83c38" stroke="#fffefa" stroke-width="3" paint-order="stroke" pointer-events="none">${Math.max(0,Math.ceil((23000-ot)/1000))} s</text>`:''}</g>`
  }
  );;dynamic.innerHTML=s+`<path id="preview" fill="none" stroke="#526b80" stroke-width="${railWidth()*railScale()}" opacity="0.58" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`; drawPreview();$('lineCount').textContent=national()?String(lines.length):lines.length+' / 7';$('lines').innerHTML=lines.map((l,k)=>`<div class="line"><button class="${selected===k?'active':''}" onclick="selected=${k};render()" style="border-left:6px solid ${lineColor(k)}">${lineName(k)}</button> ${l.trains.length} tren(es)<br><div class="linegraph" style="--route:${lineColor(k)}">${routeStops(l,k)}</div></div>`).join('');$('stats').innerHTML=stats();$('legend').hidden=!heat;sizeSymbols();updateLinePanel();if(!$('lineInsights').hidden)$('lineInsightsBody').innerHTML=stats()
}


function rounded(points,r=10,closed=false){
  let p=points.filter((v,i)=>!i||Math.hypot(v[0]-points[i-1][0],v[1]-points[i-1][1])>.001);if(p.length<2)return '';let corners=p.map((v,i)=>{
    if(!closed&&(i===0||i===p.length-1))return [v,v];let a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],d1=Math.hypot(a[0]-v[0],a[1]-v[1]),d2=Math.hypot(b[0]-v[0],b[1]-v[1]),t=Math.min(r,d1/2,d2/2);return [[v[0]+(a[0]-v[0])*t/d1,v[1]+(a[1]-v[1])*t/d1],[v[0]+(b[0]-v[0])*t/d2,v[1]+(b[1]-v[1])*t/d2]]
  }
  );let d='M'+corners[0][0].join(' ');for(let i=0;i<p.length;i++){
    if(i)d+=' L'+corners[i][0].join(' ');d+=' Q'+p[i].join(' ')+' '+corners[i][1].join(' ')
  }
  return d+(closed?' Z':'')
}

function options(a,b){
  let dx=b.x-a.x,dy=b.y-a.y,m=Math.min(Math.abs(dx),Math.abs(dy)),x=Math.sign(dx)*m,y=Math.sign(dy)*m;return [[[a.x,a.y],[a.x+x,a.y+y],[b.x,b.y]],[[a.x,a.y],[b.x-x,b.y-y],[b.x,b.y]]].map(p=>p.filter((v,i)=>!i||v[0]!==p[i-1][0]||v[1]!==p[i-1][1]))
}
function turn(a,b){
  let u=a.at(-2),v=a.at(-1),w=b[1];return Math.acos(Math.max(-1,Math.min(1,((v[0]-u[0])*(w[0]-v[0])+(v[1]-u[1])*(w[1]-v[1]))/(Math.hypot(v[0]-u[0],v[1]-u[1])*Math.hypot(w[0]-v[0],w[1]-v[1])))))||0
}
function lineGeometry(l){
  let states=[];for(let i=1;i<l.stops.length;i++){
    let a=l.stops[i-1],b=l.stops[i],opts=options(cities[a],cities[b]),forced=l.align?.[a+":"+b];if(forced)opts=[forced];states=opts.map(p=>{
      if(!states.length)return {
        cost:0,paths:[p]
      }
      ;let best=states.map(q=>({
        cost:q.cost+turn(q.paths.at(-1),p)**2,paths:[...q.paths,p]
      }
      )).sort((a,b)=>a.cost-b.cost)[0];return best
    }
    )
  }
  return states.sort((a,b)=>a.cost-b.cost)[0]?.paths||[]
}
// Only adjacent pieces may touch, and only at their common station or bend.
function segmentsIntersect(a,b,c,d){
  const eps=1e-7;
  const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
  const between=(p,q,r)=>Math.abs(cross(p,q,r))<eps&&r[0]>=Math.min(p[0],q[0])-eps&&r[0]<=Math.max(p[0],q[0])+eps&&r[1]>=Math.min(p[1],q[1])-eps&&r[1]<=Math.max(p[1],q[1])+eps;
  const x=cross(a,b,c),y=cross(a,b,d),z=cross(c,d,a),w=cross(c,d,b);
  return ((x>eps&&y< -eps)||(x< -eps&&y>eps))&&((z>eps&&w< -eps)||(z< -eps&&w>eps))||between(a,b,c)||between(a,b,d)||between(c,d,a)||between(c,d,b);
}
function lineCrossesItself(line){
  const paths=lineGeometry(line),pieces=[];
  for(const path of paths)for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i];
    if(Math.hypot(b[0]-a[0],b[1]-a[1])>1e-7)pieces.push([a,b]);
  }
  const closed=line.stops.length>3&&line.stops[0]===line.stops.at(-1);
  for(let i=0;i<pieces.length;i++)for(let j=i+1;j<pieces.length;j++){
    const [a,b]=pieces[i],[c,d]=pieces[j];
    if(!segmentsIntersect(a,b,c,d))continue;
    const adjacent=j===i+1, closing=closed&&i===0&&j===pieces.length-1;
    if(adjacent||closing){
      // A shared endpoint is allowed, but retracing or overlapping is not.
      const p=adjacent?b:a, u=adjacent?a:b, v=adjacent?d:c;
      const cross=(u[0]-p[0])*(v[1]-p[1])-(u[1]-p[1])*(v[0]-p[0]);
      const dot=(u[0]-p[0])*(v[0]-p[0])+(u[1]-p[1])*(v[1]-p[1]);
      if(Math.abs(cross)>1e-7||dot<=0)continue;
    }
    return true;
  }
  return false;
}
function geometry(a,b,k){
  let l=lines[k];if(l){
    let i=l.stops.indexOf(cities.indexOf(a)),j=l.stops.indexOf(cities.indexOf(b));if(i>=0&&j>=0&&Math.abs(i-j)===1){
      let p=lineGeometry(l)[Math.min(i,j)];return i<j?p:p.slice().reverse()
    }
  }
  return options(a,b)[0]
}


function rawEndHandles(k=selected){
  let l=lines[k];if(!l||l.stops.length<2)return [];return ['start','end'].map(side=>{
    let start=side==='start',id=start?l.stops[0]:l.stops.at(-1),c=cities[id],a=cities[start?l.stops[1]:l.stops.at(-2)],p=geometry(a,c,k).filter((v,i,arr)=>!i||v[0]!==arr[i-1][0]||v[1]!==arr[i-1][1]),b=p.at(-2),dx=c.x-b[0],dy=c.y-b[1],d=Math.hypot(dx,dy)||1,r=(hub(id)?25:23)*citySymbolScale();if(circular(l)){
      let tmp=dx;dx=-dy;dy=tmp;if(side==='start'){
        dx=-dx;dy=-dy
      }
    }
    return {
      c,id,side,k,x:c.x+dx/d*r,y:c.y+dy/d*r
    }
  }
  )
}

function endHandles(k=selected){
  let all=lines.flatMap((_,j)=>rawEndHandles(j)),z=citySymbolScale();for(let h of all){
    let dx=h.x-h.c.x,dy=h.y-h.c.y,d=Math.hypot(dx,dy)||1;let group=all.filter(q=>q.id===h.id&&Math.abs(q.x-h.x)<5*z&&Math.abs(q.y-h.y)<5*z);h.offset=(group.indexOf(h)-(group.length-1)/2)*17*z;h.nx=-dy/d;h.ny=dx/d;
  }
  return all.filter(h=>h.k===k).map(h=>({
    ...h,x:h.x+h.nx*h.offset,y:h.y+h.ny*h.offset
  }
  ));
}

function onSegment(p,a,b){
  let dx=b[0]-a[0],dy=b[1]-a[1];return Math.abs(dx*(p[1]-a[1])-dy*(p[0]-a[0]))<0.01&& (p[0]-a[0])*(p[0]-b[0])+(p[1]-a[1])*(p[1]-b[1])<0.01
}

function parallelTracks(){
  let seg=[];lines.forEach((l,k)=>l.stops.slice(1).forEach((id,j)=>{
    let p=geometry(cities[l.stops[j]],cities[id],k);for(let i=1;i<p.length;i++){
      let a=p[i-1],b=p[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(len<.001)continue;let ux=dx/len,uy=dy/len;if(ux<0||(Math.abs(ux)<1e-8&&uy<0)){
        ux=-ux;uy=-uy
      }
      let nx=-uy,ny=ux,baseOffset=a[0]*nx+a[1]*ny,tA=a[0]*ux+a[1]*uy,tB=b[0]*ux+b[1]*uy,key=Math.round(ux*10000)+':'+Math.round(uy*10000)+':'+Math.round(baseOffset*10);seg.push({
        a,b,k,ux,uy,nx,ny,baseOffset,tA,tB,lo:Math.min(tA,tB),hi:Math.max(tA,tB),key
      }
      )
    }
  }
  ));let groups=new Map();for(let q of seg){
    if(!groups.has(q.key))groups.set(q.key,[]);groups.get(q.key).push(q)
  }
  let out=lines.map(()=>[]);for(let q of seg){
    let group=groups.get(q.key),cuts=group.flatMap(v=>[v.lo,v.hi]).filter(t=>t>=q.lo-.001&&t<=q.hi+.001).sort((a,b)=>a-b).filter((v,i,a)=>!i||Math.abs(v-a[i-1])>.001);if(q.tA>q.tB)cuts.reverse();for(let i=1;i<cuts.length;i++){
      let lo=Math.min(cuts[i-1],cuts[i]),hi=Math.max(cuts[i-1],cuts[i]);if(hi-lo<.001)continue;let mid=(lo+hi)/2,shared=group.filter(v=>v.lo<mid+.001&&v.hi>mid-.001).map(v=>v.k).filter((v,i,a)=>a.indexOf(v)===i).sort((a,b)=>a-b),index=shared.indexOf(q.k);if(index<0)continue;let reference=group.find(v=>v.k===shared[0]&&v.lo<mid+.001&&v.hi>mid-.001),orientation=reference.tA<reference.tB?1:-1;let offset=(index-(shared.length-1)/2)*railWidth()*railScale()*orientation,point=t=>[q.ux*t+q.nx*(q.baseOffset+offset),q.uy*t+q.ny*(q.baseOffset+offset)],raw=t=>[q.ux*t+q.nx*q.baseOffset,q.uy*t+q.ny*q.baseOffset],forward=q.tA<q.tB,ta=forward?lo:hi,tb=forward?hi:lo;out[q.k].push({
        rawA:raw(ta),rawB:raw(tb),a:point(ta),b:point(tb)
      }
      )
    }
  }

   // Meet at the intersection of the actual offset rails, not at the centreline.
 for(const pieces of out){
    for(let i=1;i<pieces.length;i++){

         const prev=pieces[i-1],next=pieces[i];
   if(Math.hypot(prev.rawB[0]-next.rawA[0],prev.rawB[1]-next.rawA[1])>.01)continue;
   const u=[prev.rawB[0]-prev.rawA[0],prev.rawB[1]-prev.rawA[1]],v=[next.rawB[0]-next.rawA[0],next.rawB[1]-next.rawA[1]];
   const cross=u[0]*v[1]-u[1]*v[0],ul=Math.hypot(...u),vl=Math.hypot(...v);
   if(Math.abs(cross)>1e-8*ul*vl){
        const dx=next.a[0]-prev.b[0],dy=next.a[1]-prev.b[1],t=(dx*v[1]-dy*v[0])/cross;
     const p=[prev.b[0]+t*u[0],prev.b[1]+t*u[1]];
     if(Math.hypot(p[0]-prev.b[0],p[1]-prev.b[1])<Math.min(ul,vl)*.7+railWidth()*railScale()*3){
          prev.b=p;next.a=p;
        }

   
      }

 
    }
  }
  return out
}

function position(a,b,f){
  let p=geometry(a,b),d=p.slice(1).map((v,i)=>Math.hypot(v[0]-p[i][0],v[1]-p[i][1])),n=Math.max(0,Math.min(1,f))*(d[0]+d[1]);let i=n<d[0]&&d[0]>0?0:1;if(!d[i])i=0;let t=d[i]? (n-(i?d[0]:0))/d[i]:0;return [p[i][0]+(p[i+1][0]-p[i][0])*t,p[i][1]+(p[i+1][1]-p[i][1])*t,Math.atan2(p[i+1][1]-p[i][1],p[i+1][0]-p[i][0])*180/Math.PI]
}

let dragLine=-1;let segmentDrag=null;let drag=null, cursor=null, dragSide=null;const map=$('map');
function hitRadiusMapUnits(pixelRadius=28){

   const matrix=map.getScreenCTM?.(),scale=matrix?Math.hypot(matrix.a,matrix.b):0;
 return Math.max(28*symbolScale(),scale>0?pixelRadius/scale:0);
}

function coords(e){
  let p=map.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(map.getScreenCTM().inverse())
}

function hub(i){
  return i===0||!!cities[i]?.hub
}
function nearest(p){
  let best=-1,d=Infinity,z=citySymbolScale();cities.forEach((c,i)=>{
    if(!available(i))return;let n=Math.hypot(c.x-p.x,c.y-p.y);if(n<(hub(i)?25:24)*z&&n<d){
      best=i;d=n
    }
  }
  );return best
}

function drawPreview(){
  let el=$('preview'),tag=$('previewCost');if(tag)tag.remove();if(!el||drag===null||!cursor)return;el.setAttribute('stroke-width',railWidth()*railScale());let a=cities[drag],b=cursor;let l=lines[dragLine],idx=cities.indexOf(b);let z=symbolScale(),price=dragSide?Math.round(Math.hypot(a.x-b.x,a.y-b.y)/12*750):18000+Math.round(Math.hypot(a.x-b.x,a.y-b.y)/12*450);let label=(value)=>{
    if(creative)return;let t=document.createElementNS("http://www.w3.org/2000/svg","text");t.id="previewCost";for(let [k,v] of Object.entries({
      x:b.x,y:b.y-26*z,"text-anchor":"middle","font-size":15*z,"font-weight":"bold",fill:"#233b3d",stroke:"#fffefa","stroke-width":4*z,"paint-order":"stroke","pointer-events":"none"
    }
    ))t.setAttribute(k,v);t.textContent=value;el.after(t)
  }
  ;if(dragSide&&l&&l.stops.includes(idx)&&!(l.stops.length>=3&&idx===(dragSide==="start"?l.stops.at(-1):l.stops[0]))){
    let j=l.stops.indexOf(idx),removed=dragSide==='start'?l.stops.slice(0,j+1):l.stops.slice(j);el.setAttribute('stroke',lineColor(dragLine));el.setAttribute('stroke-dasharray',`${5*z} ${5*z}`);el.setAttribute('d',rounded(removed.slice(1).flatMap((id,k)=>geometry(cities[removed[k]],cities[id]))));return;
  }
  label('−'+price.toLocaleString('es-ES')+' €');el.removeAttribute('stroke-dasharray');el.setAttribute('stroke',lineColor(dragSide?dragLine:lines.length)||'#526b80');el.setAttribute('d',rounded(geometry(a,b)));
}

map.addEventListener('pointerdown',e=>{
  let hit=e.target.closest('[data-train]');if(hit&&e.button===0&&!spaceHeld){
    let [k,j]=hit.dataset.train.split(':').map(Number);followTrain=lines[k]?.trains[j]||null;selected=-1;stationDown=null;render();return
  }
  if(followTrain)stopFollow();stationDown={
    x:e.clientX,y:e.clientY,i:nearest(coords(e))
  }
  ;let p=coords(e),directHandle=e.target.closest('[data-handle]'),h=lines.flatMap((_,k)=>endHandles(k)).sort((a,b)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(p.x-b.x,p.y-b.y)).find(h=>Math.hypot(p.x-h.x,p.y-h.y)<hitRadiusMapUnits(e.pointerType==='touch'?36:28)&&(directHandle||Math.hypot(p.x-h.c.x,p.y-h.c.y)>14*citySymbolScale())),i=h?h.id:nearest(p);if(i<0&&e.target.dataset.line!==undefined&&!spaceHeld&&e.button===0){
    let hit=dropPosition(e,{
      x:1,y:0
    }
    );if(hit)segmentDrag={
      k:hit.k,j:hit.d===1?hit.i:hit.i-1,x:e.clientX,y:e.clientY
    }
    ;map.setPointerCapture(e.pointerId);render();return
  }
  if(i<0||e.button===1||e.button===2||spaceHeld){
    stationDown=null;
    reveal=null;
    startPan(e);return
  }
  let l=lines[selected];dragLine=h?h.k:-1;dragSide=h?h.side:null;drag=i;cursor=p;map.setPointerCapture(e.pointerId);drawPreview();e.preventDefault()
}
);
function snapSegment(g,e){
  let l=lines[g.k],a=l.stops[g.j],b=l.stops[g.j+1],p=coords(e),best=null,limit=32*symbolScale();lines.forEach((o,k)=>{
    if(k===g.k)return;for(let j=0;j<o.stops.length-1;j++){
      let u=o.stops[j],v=o.stops[j+1];if(!((u===a&&v===b)||(u===b&&v===a)))continue;let pts=geometry(cities[a],cities[b],k);for(let z=1;z<pts.length;z++){
        let [x,y]=pts[z-1],[X,Y]=pts[z],dx=X-x,dy=Y-y,t=Math.max(0,Math.min(1,((p.x-x)*dx+(p.y-y)*dy)/(dx*dx+dy*dy||1))),d=Math.hypot(p.x-x-t*dx,p.y-y-t*dy);if(d<limit){
          limit=d;best=pts
        }
      }
    }
  }
  );return best
}

let edgePointer=null;map.addEventListener('pointermove',e=>{
  edgePointer=e.pointerType==='touch'?null:{
    clientX:e.clientX,clientY:e.clientY
  }
}
);for(let event of ['pointerup','pointercancel','lostpointercapture'])map.addEventListener(event,()=>edgePointer=null);function edgeScroll(dt){
  if(!edgePointer||homeOpen||drag===null&&!segmentDrag)return;let r=map.getBoundingClientRect(),p=edgePointer,m=65,axis=(v,a,b)=>v<a+m?-Math.min(1,(a+m-v)/m):v>b-m?Math.min(1,(v-b+m)/m):0,dx=axis(p.clientX,r.left,r.right),dy=axis(p.clientY,r.top,r.bottom);if(!dx&&!dy)return;let scale=map.getScreenCTM().a;view.x+=dx*dt*.55/scale;view.y+=dy*dt*.55/scale;applyView();map.dispatchEvent(new PointerEvent('pointermove',p))
}

map.addEventListener('pointermove',e=>{
  if(segmentDrag){
    let g=segmentDrag,l=lines[g.k],p=coords(e),i=nearest(p),b=i>=0?cities[i]:p,el=$('preview');if(el){
      el.setAttribute('stroke-width',railWidth()*railScale());el.setAttribute('stroke',lineColor(g.k));el.setAttribute('stroke-dasharray',`${5*symbolScale()} ${5*symbolScale()}`);el.setAttribute('d',rounded(snapSegment(g,e)||[...geometry(cities[l.stops[g.j]],b),...geometry(b,cities[l.stops[g.j+1]]).slice(1)]))
    }
    return
  }
  if(pan){
    movePan(e);return
  }
  if(drag===null)return;let p=coords(e),i=nearest(p);cursor=i>=0?cities[i]:p;drawPreview()
}
);
map.addEventListener('pointercancel',()=>{
  segmentDrag=null;pan=null;drag=null;dragSide=null;cursor=null;stationDown=null;map.style.cursor='';render()
}
);
map.addEventListener('pointerup',e=>{
  let click=stationDown;stationDown=null;if(segmentDrag){
    let g=segmentDrag;segmentDrag=null;let b=nearest(coords(e));if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>6){
      let pts=snapSegment(g,e),l=lines[g.k];if(pts){
        let a=l.stops[g.j],b=l.stops[g.j+1];
        let proposedAlign={...l.align,[a+":"+b]:pts,[b+":"+a]:pts.slice().reverse()};
        if(lineCrossesItself({...l,align:proposedAlign})){note('Esta línea no puede cruzarse consigo misma.');return;}
        rememberAction();l.align??={
        }
        ;l.align[a+":"+b]=pts;l.align[b+":"+a]=pts.slice().reverse();render()
      }
      else if(b>=0)insertStop(g.k,g.j,b);else render()
    }
    else{
      selected=g.k;render()
    }
    return
  }
  if(click&&click.i>=0&&e.button===0&&!dragSide&&!pan&&Math.hypot(e.clientX-click.x,e.clientY-click.y)<6){
    drag=dragSide=cursor=null;render();openStation(click.i);return
  }
  if(pan){
    pan=null;map.style.cursor='';return
  }
  if(drag===null)return;let a=drag,p=coords(e),b=nearest(p),side=dragSide;drag=null;dragSide=null;cursor=null;let l=lines[dragLine];if(side&&l&&(b<0||b===a)){
    let h=endHandles(dragLine).find(h=>h.side===side),c=cities[a];if(h){
      let dx=h.x-c.x,dy=h.y-c.y,d=Math.hypot(dx,dy)||1;let back=((h.x-p.x)*dx+(h.y-p.y)*dy)/d;if(back>9*symbolScale()&&click&&Math.hypot(e.clientX-click.x,e.clientY-click.y)>5){
        trimLine(l,side==='start'?l.stops[1]:l.stops.at(-2),side);return
      }
    }
  }
  if(b<0||a===b){
    render();return
  }
  if(side&&l){
    add(b,side,dragLine);return
  }
  let cost=18000+Math.round(dist(a,b)*450);if(!national()&&lines.length>=7){
    note('Has alcanzado el máximo de 7 líneas.');return
  }
  if(money<cost){
    note('Presupuesto insuficiente para una nueva línea.');return
  }
  rememberAction();spend(cost);lines.push({
    colorIndex:freeColor(),stops:[a,b],costs:[cost],expense:creative?0:cost,openedAt:time,trains:[{
      i:0,d:1,f:0,on:[]
    }
    ]
  }
  );history.push({
    kind:'new',line:lines.at(-1),a,b
  }
  );note('Nueva línea '+lineName(lines.length-1)+' · '+cities[a].name+' — '+cities[b].name)
}
);

for(const event of ['pointerup','pointercancel'])map.addEventListener(event,()=>focusPendingOverload());

let view={
  x:-45,y:-215,w:900,h:940
}
,pan=null,spaceHeld=false;
function citySymbolScale(){

   if(initialView.w<1400)return symbolScale();
 const ratio=Math.max(0,Math.min(1.12,view.w/initialView.w)),touch=matchMedia('(pointer:coarse)').matches;
 const base=ratio*(1+.65*ratio)*(touch?1.22:1);
 // Retain the established distant view; progressively enforce a screen-size floor while zooming in.
 const matrix=map.getScreenCTM?.(),pixelsPerUnit=matrix?Math.hypot(matrix.a,matrix.b):0;
 if(!Number.isFinite(pixelsPerUnit)||pixelsPerUnit<=0)return base;
 const close=Math.max(0,Math.min(1,(1-ratio)/.65)),radius=11*base*pixelsPerUnit;
 const distantRadius=11*1.65*ratio*pixelsPerUnit*(touch?1.22:1);
 const floor=distantRadius+Math.max(0,(touch?20:16)-distantRadius)*close;
 return Math.max(base,Math.max(radius,floor)/(11*pixelsPerUnit));
}

function symbolScale(){
  return Math.pow(view.w/initialView.w,.65)*(matchMedia('(pointer:coarse)').matches?1.22:1)
}
function railScale(){
  let z=symbolScale();if(initialView.w<1400)return z;let m=map.getScreenCTM?.(),ppu=m?Math.hypot(m.a,m.b):0;if(!Number.isFinite(ppu)||ppu<=0)return z;let close=Math.max(0,Math.min(1,(1-view.w/initialView.w)/.65)),farWidth=railWidth()*z*ppu,target=(matchMedia('(pointer:coarse)').matches?10.8:9),floor=farWidth+Math.max(0,target-farWidth)*close;return Math.max(z,floor/(railWidth()*ppu))
}
function sizeSymbols(){
  let z=symbolScale(),cityZ=citySymbolScale(),preview=$('preview');if(preview)preview.setAttribute('stroke-width',railWidth()*railScale());map.querySelectorAll('[data-endgroup]').forEach(el=>{
    let x=+el.dataset.x,y=+el.dataset.y,r=cityZ/+el.dataset.z;el.setAttribute('transform',`translate(${x} ${y}) scale(${r}) translate(${-x} ${-y})`)
  }
  );map.querySelectorAll('[data-city]').forEach(el=>{
    let c=cities[+el.dataset.city];if(!c)return;el.setAttribute('transform',`translate(${c.x} ${c.y}) scale(${cityZ}) translate(${-c.x} ${-c.y})`)
  }
  );map.querySelectorAll('[data-city-label]').forEach(el=>{
    const c=cities[+el.dataset.cityLabel];if(!c)return;
    const label=el.querySelector('[data-city-name]');
    if(label)label.setAttribute('font-size',11*(.82+.18*Math.max(0,Math.min(1,(1-view.w/initialView.w)/.65)))*(matchMedia('(pointer:coarse)').matches?1.12:1));
    el.setAttribute('transform',`translate(${c.x} ${c.y}) scale(${cityZ}) translate(${-c.x} ${-c.y})`);
  }
  );map.querySelectorAll('[data-flow-count]').forEach(el=>el.setAttribute('font-size',13*symbolScale()));map.querySelectorAll('[data-line]').forEach(el=>el.setAttribute('stroke-width',el.hasAttribute('data-hit-area')?2*hitRadiusMapUnits(matchMedia('(pointer:coarse)').matches?36:28):railWidth()*railScale()));map.querySelectorAll('[data-stripe]').forEach(el=>{
    el.setAttribute('stroke-width',railWidth()*railScale());el.setAttribute('stroke-dasharray',`${railWidth()*1.5*railScale()} ${railWidth()*1.5*railScale()}`)
  }
  );paintTrains()
}
function applyView(){
  map.setAttribute('viewBox',`${view.x} ${view.y} ${view.w} ${view.h}`);syncNetwork();map.querySelectorAll('[data-line],[data-stripe]').forEach(el=>{
    let k=+(el.dataset.line??el.dataset.stripe);el.setAttribute('d',trackPaths[k]||'');if(el.hasAttribute('data-stripe')){
      el.setAttribute('stroke-width',railWidth()*railScale());el.setAttribute('stroke-dasharray',`${railWidth()*1.5*railScale()} ${railWidth()*1.5*railScale()}`)
    }
  }
  );sizeSymbols()
}

function zoom(f,p){
  let w=Math.max(180,Math.min(initialView.w*1.12,view.w*f)),r=w/view.w;view.x=p.x+(view.x-p.x)*r;view.y=p.y+(view.y-p.y)*r;view.w=w;view.h*=r;applyView()
}

function zoomCenter(f){
  zoom(f,{
    x:view.x+view.w/2,y:view.y+view.h/2
  }
  )
}

function resetView(){
  view={
    ...initialView
  }
  ;applyView()
}

function startPan(e){
  pan={
    x:e.clientX,y:e.clientY
  }
  ;map.setPointerCapture(e.pointerId);map.style.cursor='grabbing';e.preventDefault()
}

function movePan(e){
  let scale=map.getScreenCTM().a;view.x-=(e.clientX-pan.x)/scale;view.y-=(e.clientY-pan.y)/scale;pan={
    x:e.clientX,y:e.clientY
  }
  ;applyView()
}

map.addEventListener('wheel',e=>{
  e.preventDefault();zoom(Math.exp(e.deltaY*.0015),coords(e))
}
,{
  passive:false
}
);map.addEventListener('contextmenu',e=>e.preventDefault());window.addEventListener('keydown',e=>{
  if(!homeOpen&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.target.matches('input,textarea,[contenteditable=true]')){
    e.preventDefault();if(!e.repeat)undoAction();return
  }
  if(!homeOpen&&$('pauseMenu').hidden&&e.code==='Space'&&!e.target.matches('input,textarea,select,[contenteditable=true]')){
    e.preventDefault();if(!e.repeat)setSpeed(speed?0:lastSpeed);
  }
}
);window.addEventListener('keyup',e=>{
  if(e.code==='Space')spaceHeld=false
}
);window.addEventListener('blur',()=>spaceHeld=false);
let lastSpeed=1;function setSpeed(n){
  if(n&&defeated)return;if(n)lastSpeed=n;speed=n;document.querySelectorAll("[data-speed]").forEach(b=>b.classList.toggle("active",Number(b.dataset.speed)===n))
}

let activeMap='valencia',homeOpen=true,initialView={
  x:-45,y:-215,w:900,h:940
}
;
function specialDest(){
  let a=cities.map((c,i)=>c.special?i:-1).filter(i=>i>=0);return a.length?a[Math.floor(Math.random()*a.length)]:0
}

const checkedWater=new Set();function clearWater(only){
  if(checkedWater.has(only))return;let v=scenarios[only];if(!v)return;if(v.coastalLayoutValidated){
    checkedWater.add(only);return
  }
  let old=activeMap,svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.style.cssText='position:absolute;width:1px;height:1px;visibility:hidden';document.body.append(svg);activeMap=only;svg.innerHTML=geography();let paths=[...svg.querySelectorAll('path')].filter(p=>p.getAttribute('stroke')==='#c5e0e8'||p.getAttribute('fill')==='#c5e0e8'),filled=paths.filter(p=>p.getAttribute('fill')==='#c5e0e8'),cell=36,grid=new Map,maxStroke=0;const key=(x,y)=>Math.floor(x/cell)+':'+Math.floor(y/cell);for(let p of paths){
    let len=p.getTotalLength(),r=(+p.getAttribute('stroke-width')||0)/2;maxStroke=Math.max(maxStroke,r);let count=Math.max(1,Math.ceil(len/12));for(let i=0;i<=count;i++){
      let q=p.getPointAtLength(len*i/count),k=key(q.x,q.y);if(!grid.has(k))grid.set(k,[]);grid.get(k).push({
        x:q.x,y:q.y,r
      }
      )
    }
  }
  let point=new DOMPoint();const safe=(x,y,r)=>{
    point.x=x;point.y=y;for(let p of filled)if(p.isPointInFill(point))return false;let reach=r+maxStroke+13,x0=Math.floor((x-reach)/cell),x1=Math.floor((x+reach)/cell),y0=Math.floor((y-reach)/cell),y1=Math.floor((y+reach)/cell);for(let gx=x0;gx<=x1;gx++)for(let gy=y0;gy<=y1;gy++)for(let q of grid.get(gx+':'+gy)||[])if(Math.hypot(q.x-x,q.y-y)<=r+q.r+11)return false;return true
  }
  ;for(let c of v.cities){
    let r=(c.level===0||c.hub)?32:c.special?19:15;if(safe(c.x,c.y,r))continue;let ox=c.x,oy=c.y,found=false;for(let d=10;d<=220&&!found;d+=10)for(let a=0;a<8;a++){
      let angle=a*Math.PI/4,x=ox+Math.round(d*Math.cos(angle)),y=oy+Math.round(d*Math.sin(angle));if(safe(x,y,r)&&v.cities.every(o=>o===c||Math.hypot(o.x-x,o.y-y)>32)){
        c.x=x;c.y=y;found=true;break
      }
    }
  }
  svg.remove();activeMap=old;checkedWater.add(only)
}

function advanceTrains(minutes){
  lines.forEach((l,k)=>l.trains.forEach(t=>{
    if(!t.ready){
      stop(t,l,k);t.ready=true
    }
    let left=minutes;if(t.wait>0){
      let used=Math.min(left,t.wait);t.wait-=used;left-=used;
    }
    let guard=0;while(left>0&&guard++<32){
      if(l.stops.length<2||!Number.isFinite(t.f))break;let next=t.i+t.d;if(l.stops[next]===undefined){
        if(circular(l))t.i=t.d>0?0:l.stops.length-1;else t.d=-t.d;next=t.i+t.d
      }
      let duration=travelDuration(l.stops[t.i],l.stops[next],t.express),remaining=(1-t.f)*duration;if(!Number.isFinite(duration)||duration<=0||!Number.isFinite(remaining))break;if(left<remaining){
        t.odometer=(t.odometer||0)+dist(l.stops[t.i],l.stops[next])*(left/duration);
        t.f+=left/duration;break
      }
      t.odometer=(t.odometer||0)+dist(l.stops[t.i],l.stops[next])*(1-t.f);
      left-=remaining;t.i=next;t.f=0;t.wait=stop(t,l,k)?regulate(l,t):0;let used=Math.min(left,t.wait);t.wait-=used;left-=used;
    }
  }
  ))
}

const motionCache = new Map();
let motionKey = '';

// La misma vía y geometría sirven para locomotora y vagones.
function motionPath(line, lineIndex, station, direction) {
  const key = `${lineIndex}:${station}:${direction}`;
  if (motionCache.has(key)) return motionCache.get(key);
  const a = cities[line.stops[station]], b = cities[line.stops[station + direction]];
  if (!a || !b) return null;
  const points = geometry(a, b, lineIndex);
  let pieces = trackCache[lineIndex].filter(piece => points.slice(1).some((point, i) =>
    onSegment(piece.rawA, points[i], point) && onSegment(piece.rawB, points[i], point)
  ));
  if (direction < 0) pieces = pieces.slice().reverse().map(piece => ({ ...piece, a: piece.b, b: piece.a }));
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  node.setAttribute('d', rounded(pieces.length ? pieces.flatMap(piece => [piece.a, piece.b]) : points, 10));
  const result = { node, len: node.getTotalLength() };
  motionCache.set(key, result);
  return result;
}
function pathPose(path, distance) {
  const d = Math.max(0, Math.min(path.len, distance));
  const p = path.node.getPointAtLength(d);
  const before = path.node.getPointAtLength(Math.max(0, d - 1));
  const after = path.node.getPointAtLength(Math.min(path.len, d + 1));
  return { x: p.x, y: p.y, angle: Math.atan2(after.y - before.y, after.x - before.x) };
}
function wagonPose(line, lineIndex, train, offset) {
  let station = train.i, direction = train.d;
  let path = motionPath(line, lineIndex, station, direction);
  if (!path) return null;
  let distance = train.f * path.len - offset;
  // Retrocede por tramos anteriores; en los extremos sigue la vía de regreso.
  for (let guard = 0; distance < 0 && guard < 100; guard++) {
    let previous = station - direction;
    if (previous < 0 || previous >= line.stops.length) {
      if (circular(line)) {
        station = direction > 0 ? line.stops.length - 1 : 0;
        previous = station - direction;
      } else {
        direction = -direction;
        previous = station - direction;
      }
    }
    const prior = motionPath(line, lineIndex, previous, direction);
    if (!prior || prior.len <= 0) break;
    station = previous;
    path = prior;
    distance += path.len;
  }
  return pathPose(path, distance);
}
function paintTrains() {
  if (motionKey !== networkKey) { motionCache.clear(); motionKey = networkKey; }
  lines.forEach((line, k) => line.trains.forEach((train, j) => {
    const el = $(`train-${k}-${j}`);
    const path = motionPath(line, k, train.i, train.d);
    if (!el || !path) return;
    const locomotive = pathPose(path, train.f * path.len);
    const scale = symbolScale() * (national() ? .62 : 1);
    if (train === followTrain && !homeOpen) {
      view.x = locomotive.x - view.w / 2;
      view.y = locomotive.y - view.h / 2;
      map.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
      el.querySelector(':scope > path').setAttribute('stroke', '#172326');
    }
    el.setAttribute('transform', `translate(${locomotive.x} ${locomotive.y}) rotate(${locomotive.angle * 180 / Math.PI}) scale(${scale})`);
    el.querySelectorAll('[data-wagon]').forEach(wagon => {
      const index = Number(wagon.dataset.wagon);
      const pose = wagonPose(line, k, train, (32 + index * 29) * scale);
      if (!pose) return;
      const dx = (pose.x - locomotive.x) / scale, dy = (pose.y - locomotive.y) / scale;
      const cos = Math.cos(locomotive.angle), sin = Math.sin(locomotive.angle);
      const x = dx * cos + dy * sin, y = -dx * sin + dy * cos;
      wagon.setAttribute('transform', `translate(${x} ${y}) rotate(${(pose.angle - locomotive.angle) * 180 / Math.PI})`);
    });
  }));
}

function boundsFor(v){
  if(v.bounds)return {
    ...v.bounds
  }
  ;let xs=v.cities.map(c=>c.x),ys=v.cities.map(c=>c.y),pad=Math.max(110,...v.cities.map(c=>c.name.length*4+35)),x=Math.min(...xs)-pad,y=Math.min(...ys)-110,right=Math.max(...xs)+pad,bottom=Math.max(...ys)+Math.max(120,v===scenarios.spain?145:120);if(v===scenarios.tokyo){
    x=Math.min(x,-940);y=Math.min(y,-980);right=Math.max(right,1940);bottom=Math.max(bottom,1580)
  }
  return {
    x,y,w:right-x,h:bottom-y
  }
}

function openNetwork(){
  $('networkModal').hidden=false;render()
}
function closeNetwork(){
  $('networkModal').hidden=true
}
$('networkModal').onclick=e=>{
  if(e.target===$('networkModal'))closeNetwork()
}
;function showHome(){
  window.dispatchEvent(new CustomEvent('mr:game-end',{
    detail:{
      outcome:'abandoned'
    }
  }
  ));overload.clear();pendingOverloadFocus.clear();defeated=false;$("defeatModal").hidden=true;$("victoryModal").hidden=true;closeLog();closeFinance();reveal=null;stopFollow();closeStation();segmentDrag=null;edgePointer=null;drag=cursor=dragSide=pan=null;closeHelp();$('linePanel').hidden=true;closeNetwork();setSpeed(0);homeOpen=true;$('home').hidden=false;chooseModes()
}

function play(id){
  if(!scenarios[id])return;const progress=evaluateProgression();if(!progress.classic.has(id)){alert('Consigue estrellas para desbloquear este mapa.');return}if(creative&&!progress.creative.has(id)){alert('Consigue 3 estrellas en este mapa para jugar en Creativo.');return}
  refreshStarAverages();
  overload.clear();pendingOverloadFocus.clear();defeated=false;$("defeatModal").hidden=true;reveal=null;if(!scenarios[id])return;clearWater(id);stopFollow();closeStation();closeHelp();closeNetwork();$('pauseMenu').hidden=true;segmentDrag=null;edgePointer=null;map.style.cursor='';map.replaceChildren();history=[];activeMap=id;networkKey="";motionCache.clear();let v=scenarios[id];cities=JSON.parse(JSON.stringify(v.cities));lines=[];selected=-1;routeCache.clear();routeGraphCache=null;routeNetworkKey='';networkKey='';money=creative?Infinity:300000;finance={
    income:0,expense:0,points:[{
      time:360,income:0,expense:0
    }
    ],retired:[],events:[]
  }
  ;journeyTotals={completedRoutes:new Map()};flowEnabled=false;flowOrigin=-1;closeFinance();served=lost=tick=0;time=360;acc=0;drag=cursor=dragSide=pan=null;heat=false;$('heat').classList.remove('active');msg='Crea tu primera línea para empezar.';initialView=boundsFor(v);initUnlocks();if(!creative)msg=`Conecta las tres primeras ciudades. Nuevas estaciones cada ${unlockInterval()/60} horas de juego.`;$('wagonToken').title=`Arrastra sobre un tren para añadir ${wagonCapacity()} plazas`;$('region').textContent=national()?'Larga distancia':'Cercanías';$('mapTitle').textContent=v.name;$('hintRegion').textContent=v.name.toUpperCase()+(national()?' · LARGA DISTANCIA':' · ÁREA METROPOLITANA');homeOpen=false;$('home').hidden=true;logEvent("Inicio de partida");setSpeed(0);resetView();render();window.dispatchEvent(new CustomEvent('mr:game-start',{
    detail:{
      mapId:id,mode:creative?'creative':'classic',railType
    }
  }
  ))
}

const mapGroups=[
 ['Europa occidental',['valencia','barcelona','madrid','zaragoza','bilbao','castellon','milano','naples','spain','italy','frankfurt','rhein','marseille','randstad','france','london','manchester','viennabratislava']],
 ['Europa oriental',['athens','bucharest','petersburg','georgia','batumi','odesa']],
 ['Asia',['tokyo','shanghai','kansai','seoul','busan','pearl','vladivostok','mumbai','delhi','uae','doha','bahrain']],
 ['Sudeste asiático y Oceanía',['jakarta','hanoi','adelaide','auckland','portmoresby','honolulu']],
 ['África',['lagos','cairo','oran','tunis','mombasa']],
 ['América',['cascadia','sanfrancisco','newyork','rio','buenosaires','montreal','cancun']]
];
// Las regiones declaradas por mapas nuevos también cuentan en estadísticas.
for (const [id, scenario] of Object.entries(scenarios)) {
  if (!scenario.region || mapGroups.some(([, ids]) => ids.includes(id))) continue;
  let group = mapGroups.find(([label]) => label === scenario.region);
  if (!group) { group = [scenario.region, []]; mapGroups.push(group); }
  group[1].push(id);
}
// Orden estable: regiones del selector; dentro de cada región, Cercanías y luego Larga distancia.
function progressionGroups(){
  const groups=mapGroups.map(([label,ids])=>[label,[...ids]]);
  const included=new Set(groups.flatMap(([,ids])=>ids));
  const others=Object.keys(scenarios).filter(id=>!included.has(id));
  if(others.length)groups.push(['Otros mapas',others]);
  const order=(a,b)=>scenarios[a].cities.length-scenarios[b].cities.length||scenarios[a].name.localeCompare(scenarios[b].name)||a.localeCompare(b);
  return ['local','long'].flatMap(kind=>groups.map(([label,ids])=>({
    label,kind,ids:[...new Set(ids)].filter(id=>Object.hasOwn(scenarios,id)&&(kind==='long'?mapKinds[id]==='long':mapKinds[id]!=='long')).sort(order)
  })).filter(group=>group.ids.length));
}
function computeUnlockedMaps(earnedStars,existing=[]){
  const groups=progressionGroups(),unlocked=new Set(existing);
  if(!groups.length)return unlocked;
  unlocked.add(groups[0].ids[0]);
  for(let g=0;g<groups.length;g++){
    const ids=groups[g].ids;
    for(let i=0;i<ids.length;i++){
      const id=ids[i];if(!unlocked.has(id))continue;
      const stars=earnedStars(id);
      if(stars>=1&&ids[i+1])unlocked.add(ids[i+1]);
      if(stars>=2&&groups[g+1])unlocked.add(groups[g+1].ids[0]);
    }
  }
  return unlocked;
}

function closeMapStats(){
  $('mapStats').hidden=true
}
function openMapStats(){
  const all=Object.entries(scenarios),long=new Set(Object.keys(mapKinds).filter(id=>mapKinds[id]==='long')),total=all.reduce((a,[,v])=>a+v.cities.length,0),used=new Set(mapGroups.flatMap(g=>g[1])),groups=[...mapGroups,['Otros mapas',all.map(([id])=>id).filter(id=>!used.has(id))]];const rows=groups.map(([label,ids],regionIndex)=>{
    const maps=all.filter(([id])=>ids.includes(id));return {
      label,n:maps.length,stations:maps.reduce((a,[,v])=>a+v.cities.length,0),local:maps.filter(([id])=>!long.has(id)).length
    }
  }
  ).filter(r=>r.n);const continents={
  }
  ;for(const r of rows){
    const key=r.label.split(' · ')[0];const c=continents[key]??={
      n:0,stations:0
    }
    ;c.n+=r.n;c.stations+=r.stations
  }
  const fmt=n=>n.toLocaleString('es-ES');$('statsContent').innerHTML=`<div class="statsTotals"><span><b>${all.length}</b>Mapas</span><span><b>${fmt(total)}</b>Estaciones</span><span><b>${all.filter(([id])=>!long.has(id)).length}</b>Cercanías</span><span><b>${all.filter(([id])=>long.has(id)).length}</b>Larga distancia</span></div><h3>Continentes</h3><table><thead><tr><th>Continente</th><th>Mapas</th><th>Estaciones</th></tr></thead><tbody>${Object.entries(continents).map(([k,v])=>`<tr><td>${k}<div class="statsBar" style="width:${v.n/all.length*100}%"></div></td><td>${v.n}</td><td>${fmt(v.stations)}</td></tr>`).join('')}</tbody></table><h3>Regiones</h3><table><thead><tr><th>Región</th><th>Mapas</th><th>Estaciones</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.label}</td><td>${r.n}</td><td>${fmt(r.stations)}</td></tr>`).join('')}</tbody></table>`;$('mapStats').hidden=false
}
 $('mapStats').addEventListener('click',e=>{
  if(e.target===$('mapStats'))closeMapStats()
}
);window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('mapStats').hidden){
    closeMapStats();e.preventDefault()
  }
}
);
const jsonRecords={
}
;const jsonWins=new Set();let recordFile=null;
const PROFILE_KEY='miniRailway.recordProfile.v1';
const STAR_AVERAGES_KEY='miniRailway.starAverages.v1';
let starAverages={},starAverageState='unavailable',starRequest=0,starGameToken=0,gameStarFinalized=false,gameStarAverage=15000,gameStarAverageSource='referencia provisional';
try { starAverages=JSON.parse(localStorage.getItem(STAR_AVERAGES_KEY)||'{}')||{}; } catch {}
function mapStars(id){return starsForScore(mapRecord(id),starAverage(id))}
function getStars(){return Object.fromEntries(Object.keys(scenarios).map(id=>[id,mapStars(id)]))}
function paintStars(){
  document.querySelectorAll('[data-map-stars]').forEach(node=>{
    const n=mapStars(node.dataset.mapStars);
    node.innerHTML=starsMarkup(n);node.setAttribute('aria-label',starDescription(n));node.title=starDescription(n);
  });
  document.querySelectorAll('[data-result-stars]').forEach(node=>{
    const id=node.dataset.resultStars,n=mapStars(id);
    if(node.dataset.count!==String(n)){
      node.innerHTML=starsMarkup(n,true);node.dataset.count=String(n);
    }
    node.setAttribute('aria-label',starDescription(n));
  });
  if(homeOpen&&homeStep===2)paintMapLocks(evaluateProgression());
  document.querySelectorAll('[data-result-average]').forEach(node=>{
    const id=node.dataset.resultAverage;
    node.textContent='Media actual: '+Math.round(starAverage(id)).toLocaleString('es-ES')+' · '+(starAverageState==='ready'?(Object.hasOwn(starAverages,id)?'media mundial':'sin partidas anteriores'):(Object.hasOwn(starAverages,id)?'última media guardada':'referencia provisional'));
  });
}
const progressionCache=new Map();
function getProgressState(){
 const profile=recordProfile||'local';if(progressionCache.has(profile))return progressionCache.get(profile);
 let saved={};try{saved=JSON.parse(localStorage.getItem('miniRailway.progression.v1.'+profile)||'{}')||{}}catch{}
 const valid=arr=>Array.isArray(arr)?arr.filter(id=>typeof id==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(id)):[];
 const state={classic:new Set(valid(saved.classic)),creative:new Set(valid(saved.creative))};for(const id of state.creative)state.classic.add(id);progressionCache.set(profile,state);return state;
}
function progressionSnapshot(){const p=getProgressState();return {classic:[...p.classic],creative:[...p.creative]}}
function persistProgression(notify=true){try{localStorage.setItem('miniRailway.progression.v1.'+(recordProfile||'local'),JSON.stringify(progressionSnapshot()))}catch{}if(notify)window.dispatchEvent(new CustomEvent('mr:progression-changed'));if(recordFile)saveRecords()}
function mergeProgression(data,notify=true){
 const p=getProgressState();let changed=false;for(const mode of ['classic','creative'])for(const id of Array.isArray(data?.[mode])?data[mode]:[]){if(typeof id!=='string'||!/^[A-Za-z0-9_-]{1,100}$/.test(id))continue;if(!p[mode].has(id)){p[mode].add(id);changed=true}if(mode==='creative'&&!p.classic.has(id)){p.classic.add(id);changed=true}}
 if(changed)persistProgression(notify);return changed;
}
function evaluateProgression(){
 const p=getProgressState(),classic=computeUnlockedMaps(id=>mapStars(id),p.classic),newCreative=[];
 for(const id of classic)if(Object.hasOwn(scenarios,id)&&mapStars(id)>=3&&!p.creative.has(id))newCreative.push(id);
 mergeProgression({classic:[...classic],creative:newCreative});return p;
}
function paintMapLocks(p=evaluateProgression()){
 document.querySelectorAll('[data-map-id]').forEach(card=>{
  const id=card.dataset.mapId,classicOpen=p.classic.has(id),creativeOpen=p.creative.has(id),locked=!classicOpen||(creative&&!creativeOpen);
  const hint=!classicOpen?'🔒 Consigue estrellas para desbloquear este mapa':'🔒 Consigue 3 estrellas en este mapa para jugar en Creativo';
  card.classList.toggle('map-card-won',creativeOpen);
  card.querySelectorAll('.play-map').forEach(button=>{button.disabled=locked;button.textContent=locked?'Bloqueado':'Jugar';button.title=locked?hint:'';button.setAttribute('aria-label',locked?hint:'Jugar')});
  card.querySelectorAll('[data-map-lock-hint]').forEach(node=>{node.hidden=!locked;node.textContent=locked?hint:''});
 });
}
function starsForScore(score,average){
  if(!Number.isFinite(score)||score<=0||!Number.isFinite(average)||average<0)return 0;
  return score*2>average*5?4:score*5>=average*9?3:score*10>=average*11?2:score*5>=average*4?1:0;
}
function starDescription(n){return n+' de '+(n>=4?4:3)+' estrellas'}
function starsLabel(n){return '★'.repeat(n)+'☆'.repeat(Math.max(0,3-n))}
function starsMarkup(n,animate=false){
  const path='M12 2.4 14.9 8.5 21.6 9.5 16.8 14.2 17.9 20.9 12 17.7 6.1 20.9 7.2 14.2 2.4 9.5 9.1 8.5Z';
  return Array.from({length:n>=4?4:3},(_,i)=>{
    const filled=i<n;
    const shape='<svg class="star-svg" viewBox="0 0 24 24" focusable="false"><path d="'+path+'" fill="'+(filled?'currentColor':'none')+'" stroke="'+(filled?'none':'currentColor')+'" stroke-width="0.85" stroke-linejoin="round"/></svg>';
    return '<span class="star-icon '+(filled?'star-filled':'star-empty')+(i===3?' star-secret':'')+(animate?' star-reveal':'')+'" style="--star-index:'+i+'" aria-hidden="true">'+shape+'</span>';
  }).join('');
}
function starAverage(id){const n=Number(starAverages[id]);return Object.hasOwn(starAverages,id)&&Number.isFinite(n)&&n>=0?n:15000}
async function refreshStarAverages(){
  const request=++starRequest;
  try{
    if(!window.MiniRailwayCloud?.getMapScoreAverages)throw Error('Conexión no disponible');
    const rows=await window.MiniRailwayCloud.getMapScoreAverages();
    if(request!==starRequest)return;
    const next={};for(const row of rows){let n=Number(row.average_score);if(typeof row.map_id==='string'&&Number.isFinite(n)&&n>=0)next[row.map_id]=n}
    starAverages=next;starAverageState='ready';
    try{localStorage.setItem(STAR_AVERAGES_KEY,JSON.stringify(next))}catch{}
    paintStars();
  }catch(e){if(request===starRequest)starAverageState='unavailable'}
}
function snapshotStarAverage(id){
  gameStarAverage=starAverage(id);
  gameStarAverageSource=starAverageState==='ready'?(Object.hasOwn(starAverages,id)?'media mundial':'sin partidas anteriores'):(Object.hasOwn(starAverages,id)?'última media guardada':'referencia provisional');
}
let recordProfile='';try{
  recordProfile=localStorage.getItem(PROFILE_KEY)||''
}
catch{
}

function recordKey(id){
  return recordProfile?'miniRailway.profileRecord.'+recordProfile+'.'+id:'miniRailway.record.'+id
}

function winKey(id){
  return recordProfile?'miniRailway.profileVictory.'+recordProfile+'.'+id:'miniRailway.victory.'+id
}

function mapWon(id){
  if(!Object.hasOwn(scenarios,id))return false;if(jsonWins.has(id))return true;try{
    return localStorage.getItem(winKey(id))==='1'
  }
  catch{
    return false
  }
}

function markVictory(id){
  if(!Object.hasOwn(scenarios,id))return false;const was=mapWon(id);jsonWins.add(id);try{
    localStorage.setItem(winKey(id),'1')
  }
  catch{
  }
  return !was
}

function mergeVictories(ids){
  if(!Array.isArray(ids))return 0;let added=0;for(const id of ids)if(typeof id==='string'&&markVictory(id))added++;if(added&&homeOpen&&homeStep===2)makeHome();return added
}

function victories(){
  return Object.keys(scenarios).filter(mapWon)
}

function switchRecordProfile(next){

   if(!next||next===recordProfile)return;
 const legacy=!recordProfile;
 const previous=Object.fromEntries(Object.keys(scenarios).map(id=>[id,mapRecord(id)]));const previousWins=victories();const previousProgress=progressionSnapshot();
 recordFile=null;refreshRecordLink();
 for(const id of Object.keys(jsonRecords))delete jsonRecords[id];jsonWins.clear();
 recordProfile=next;
 try{
    localStorage.setItem(PROFILE_KEY,next)
  }
  catch{
  }

   if(legacy){
    for(const [id,n] of Object.entries(previous))if(n>0){
      jsonRecords[id]=Math.max(mapRecord(id),n);try{
        localStorage.setItem(recordKey(id),String(jsonRecords[id]))
      }
      catch{
      }
    }
  }

   if(legacy){for(const id of previousWins)markVictory(id);mergeProgression(previousProgress)}
 if(homeOpen&&homeStep===2)makeHome()
}

function mapRecord(id){
  let n=jsonRecords[id]||0;try{
    n=Math.max(n,Number(localStorage.getItem(recordKey(id)))||0)
  }
  catch(e){
  }
  return n
}
function mergeRecords(data){
  if(data?.unlocks)mergeProgression(data.unlocks);
  if(Array.isArray(data?.wins))for(const id of data.wins)if(typeof id==='string')markVictory(id);for(let id of Object.keys(scenarios)){
    let n=data?.records?.[id];if(Number.isSafeInteger(n)&&n>=0){
      jsonRecords[id]=Math.max(mapRecord(id),n);try{
        localStorage.setItem(recordKey(id),String(jsonRecords[id]))
      }
      catch(e){
      }
    }
  }
  if(homeOpen&&homeStep===2)makeHome()
}
function recordJSON(){
  return JSON.stringify({
    version:1,wins:victories(),unlocks:progressionSnapshot(),records:Object.fromEntries(Object.keys(scenarios).map(id=>[id,mapRecord(id)]))
  }
  ,null,2)
}
function exportRecords(){
  let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([recordJSON()],{
    type:'application/json'
  }
  ));a.download='mini_railway_scores.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);recordsMessage('Copia JSON preparada para descargar.')
}
let recordFileBusy=false,recordWriteCount=0;
function validRecordData(data){
  if(data?.unlocks!==undefined&&(!data.unlocks||typeof data.unlocks!=='object'||['classic','creative'].some(k=>!Array.isArray(data.unlocks[k])||data.unlocks[k].some(id=>typeof id!=='string'||!/^[A-Za-z0-9_-]{1,100}$/.test(id)))))throw Error('La lista de desbloqueos no es válida.');
  if(data?.stars!==undefined&&(!data.stars||typeof data.stars!=='object'||Array.isArray(data.stars)||Object.values(data.stars).some(n=>!Number.isInteger(n)||n<0||n>3)))throw Error('La lista de estrellas no es válida.');

   if(!data||typeof data.records!=='object'||!data.records||Array.isArray(data.records))throw Error('El archivo no contiene un objeto de récords válido.');
 if(data.wins!==undefined&&(!Array.isArray(data.wins)||data.wins.some(id=>typeof id!=='string')))throw Error('La lista de victorias no es válida.');
 for(const [id,n] of Object.entries(data.records))if(Object.hasOwn(scenarios,id)&&(!Number.isSafeInteger(n)||n<0))throw Error('El archivo contiene una puntuación no válida.');
 return data;
}

function recordsMessage(message,error=false){
  $('recordsMessage').textContent=message;$('recordsMessage').dataset.error=String(error)
}

function refreshRecordLink(){

   $('linkedFileStatus').textContent=recordFile?'Vinculado durante esta sesión: '+recordFile.name:'Ningún archivo vinculado.';
 $('unlinkRecordsButton').hidden=!recordFile;
 $('linkRecordsHint').textContent=window.showOpenFilePicker?'Mantén una copia actualizada en un archivo local.':'Tu navegador no admite vinculación directa. Usa Importar / Exportar.';
 $('linkRecordsButton').disabled=recordFileBusy||!window.showOpenFilePicker;
}

function openRecords(){
  recordsMessage('');refreshRecordLink();$('recordsDialog').showModal()
}

function closeRecords(){
  if(!recordFileBusy)$('recordsDialog').close()
}

function unlinkRecords(){
  if(recordFileBusy)return;recordFile=null;refreshRecordLink();recordsMessage('Archivo desvinculado. Tus récords no se han borrado.')
}

async function linkRecords(){

   if(recordFileBusy||!window.showOpenFilePicker)return;
 recordFileBusy=true;refreshRecordLink();recordsMessage('Selecciona el JSON de récords.');
 try{

      const profile=recordProfile;
  const [handle]=await showOpenFilePicker({
      types:[{
        description:'Récords JSON',accept:{
          'application/json':['.json']
        }
      }
      ]
    }
    );
  const data=validRecordData(JSON.parse(await (await handle.getFile()).text()));
  if(recordProfile!==profile)throw Error('La cuenta ha cambiado. Selecciona de nuevo el archivo.');
  mergeRecords(data);recordFile=handle;
  const ok=await saveRecords();
  recordsMessage(ok?'Archivo vinculado y récords combinados.':'Récords importados, pero no se pudo vincular el archivo para escribir.',!ok);
 
  }
  catch(e){
    if(e.name!=='AbortError')recordsMessage('No se pudo vincular el JSON. '+(e.message||'Usa Importar / Exportar.'),true);else recordsMessage('Selección cancelada.')
  }

   finally{
    recordFileBusy=false;refreshRecordLink()
  }

}

async function saveRecords(){

   const handle=recordFile;if(!handle)return false;recordWriteCount++;
 try{
    const content=recordJSON();let w=await handle.createWritable();await w.write(content);await w.close();return recordFile===handle
  }

   catch(e){
    console.warn('No se pudo guardar el respaldo JSON',e);if(recordFile===handle){
      recordFile=null;refreshRecordLink()
    }
    return false
  }

   finally{
    recordWriteCount--
  }

}

let personalRanks = {
}
, ranksState = 'pending', rankRequest = 0, rankAccount;
function rankLabel(id) {

   const score=mapRecord(id), rank=personalRanks[id];
 if (!score) return '';
 if (rank?.position > 0 && rank.passengers === score) return `${rank.position}º`;
 if (!rank?.position || rank.position < 1) return ranksState === 'pending' ? '…' : '—';
 return ranksState === 'pending' ? '…' : '—';
}

function paintRanks() {

   document.querySelectorAll('[data-map-rank]').forEach(node => {
     node.textContent=rankLabel(node.dataset.mapRank); 
  }
  );
 document.querySelectorAll('[data-result-rank]').forEach(node => {
     node.textContent=rankLabel(node.dataset.resultRank); node.dataset.rankLength=String(node.textContent.length); 
  }
  );
}

async function refreshPersonalRanks() {

   const request=++rankRequest, cloud=window.MiniRailwayCloud;
 paintRanks();
 try {

      if (!cloud?.getPersonalRanks) throw new Error('Sin sincronización');
  const rows=await cloud.getPersonalRanks();
  if(request!==rankRequest)return;
  personalRanks=Object.fromEntries(rows.map(row=>[row.map_id,{
      passengers:Number(row.passengers),position:Number(row.position)
    }
    ]));
  ranksState='ready';
 
  }
   catch(error) {
    if(request!==rankRequest)return;ranksState='unavailable';console.warn('Puesto personal:',error.message);
  }

   paintRanks();
}

window.addEventListener('mr:records-synced',()=>{refreshPersonalRanks();refreshStarAverages()});
window.addEventListener('mr:score-averages-changed',refreshStarAverages);
setInterval(()=>{if(document.visibilityState==='visible')refreshStarAverages()},60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshStarAverages()});
window.addEventListener('online',refreshStarAverages);
window.addEventListener('mr:cloud-ready',refreshStarAverages);
window.addEventListener('mr:account-changed',event=>{
  const account=event.detail?.user?.id||null;
  if(rankAccount===account)return;
  rankAccount=account;
  rankRequest++;ranksState='pending';
  personalRanks={
  }
  ;refreshPersonalRanks()
}
);
function renderGameSummary(target){
  const reports=[...lines.map((l,k)=>({line:l,name:lineName(k),color:lineColor(k)})),
    ...finance.retired.map(l=>({line:l,name:l.reportName,color:l.reportColor}))];
  const topLine=reports.filter(r=>(r.line.carried||0)>0).sort((a,b)=>(b.line.carried||0)-(a.line.carried||0))[0];
  const demand=cities.map((c,i)=>({id:i,count:c.generated||0})).filter(x=>x.count>0).sort((a,b)=>b.count-a.count||a.id-b.id)[0];
  const topRoute=[...journeyTotals.completedRoutes].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0];
  const saturated=cities.map((c,i)=>({id:i,count:c.overloadEvents||0})).filter(x=>x.count>0).sort((a,b)=>b.count-a.count||a.id-b.id).slice(0,3);
  const fmt=n=>Math.round(n).toLocaleString('es-ES'),currency=n=>fmt(n)+' €';
  const route=topRoute?topRoute[0].split(':').map(Number):null;
  const routeName=route&&cities[route[0]]&&cities[route[1]]?escapeText(cities[route[0]].name)+' → '+escapeText(cities[route[1]].name):'—';
  const cell=(label,value,detail)=>`<div class="summary-card"><span>${label}</span><strong>${value}</strong>${detail?`<small>${detail}</small>`:''}</div>`;
  const lineDetail=topLine?fmt(topLine.line.carried)+' pasajeros bajados · incluye transbordos':'Sin trayectos completados';
  const cityDetail=demand?fmt(demand.count)+' pasajeros generados':'Sin pasajeros generados';
  const routeDetail=topRoute?fmt(topRoute[1])+' viajes completados':'Sin viajes completados';
  const congestion=saturated.length?saturated.map(x=>escapeText(cities[x.id].name)+' · '+fmt(x.count)).join('<br>'):'Ninguna';
  $(target).innerHTML=`<section class="game-summary" aria-label="Resumen de la partida"><h3>Resumen de la partida</h3><div class="summary-grid">${cell('Línea con más pasajeros',topLine?topLine.name:'—',lineDetail)}${cell('Estación con más demanda',demand?escapeText(cities[demand.id].name):'—',cityDetail)}${cell('Trayecto más utilizado',routeName,routeDetail)}${cell('Ingresos totales',creative?'—':currency(finance.income),'Billetes cobrados')}${cell('Gastos totales',creative?'—':currency(finance.expense),'Inversiones, mantenimiento y multas')}${cell('Saturaciones',congestion,saturated.length?'Episodios por estación (máximo tres)':'Sin episodios registrados')}</div><p>Un pasajero que hace transbordo cuenta en cada línea utilizada. Los ingresos se reparten por distancia recorrida; el balance no incluye el presupuesto inicial.</p></section>`;
}
function finishScore(target){
  window.MiniRailwaySounds?.play(target==='victoryScore'?'victory':'defeat');
  const hadCreative=getProgressState().creative.has(activeMap);const wonNow=!creative&&target==='victoryScore'&&markVictory(activeMap);let old=mapRecord(activeMap),best=creative?old:Math.max(old,served);if(!creative&&best>old){
    jsonRecords[activeMap]=best;try{
      localStorage.setItem(recordKey(activeMap),String(best))
    }
    catch(e){
    }
    saveRecords()
  }
  else if(wonNow)saveRecords();const progress=evaluateProgression(),unlockedCreative=!creative&&!hadCreative&&progress.creative.has(activeMap);if(unlockedCreative)saveRecords();renderGameSummary(target==='victoryScore'?'victorySummary':'defeatSummary');$(target).innerHTML=`<span class="scoreLabel">Pasajeros transportados</span><span class="result-score"><span class="result-position" title="Posición mundial del récord" ${creative?'':`data-result-rank="${activeMap}"`}>${creative?'':rankLabel(activeMap)}</span><strong class="scoreNumber">${served.toLocaleString('es-ES')}</strong></span><span class="scoreLabel">🏆 Récord: ${best.toLocaleString('es-ES')}${!creative&&served>old?' · ¡Nuevo récord!':''}</span>${creative?'':`<div class="result-stars" data-result-stars="${activeMap}" data-count="${mapStars(activeMap)}" aria-label="${starDescription(mapStars(activeMap))}">${starsMarkup(mapStars(activeMap),true)}</div><span class="scoreLabel" data-result-average="${activeMap}"></span>`}`;$('creativeUnlocked').hidden=target!=='victoryScore'||!unlockedCreative;$('creativeUnlockedDefeat').hidden=target!=='defeatScore'||!unlockedCreative;window.dispatchEvent(new CustomEvent('mr:game-end',{
    detail:{
      outcome:target==='victoryScore'?'victory':'defeat'
    }
  }
  ));if(!creative){paintStars();refreshPersonalRanks()}
  window.dispatchEvent(new CustomEvent('mr:result-ready',{detail:{target}}));
}
function flipMapCard(button){

   const card=button.closest('.map-card'),front=card.querySelector('.map-front'),back=card.querySelector('.map-back');
 const showBack=back.hidden;front.hidden=showBack;back.hidden=!showBack;
 card.classList.toggle('is-flipped',showBack);
 (showBack?back:front).querySelector('.flip-map').focus();
}

let regionResizeObserver=null,regionFallbackInstalled=false;
function updateRegionArrows(carousel){

   if(!carousel||!carousel.isConnected)return;
 const strip=carousel.querySelector('.regionStrip'),arrows=carousel.querySelectorAll('.scrollArrow');if(!strip||arrows.length!==2)return;
 // Test the row against the full carousel width before reserving arrow space.
 const fits=strip.scrollWidth<=carousel.clientWidth+1;
 carousel.classList.toggle('no-overflow',fits);
 const max=Math.max(0,strip.scrollWidth-strip.clientWidth),overflow=!fits&&max>2;
 const show=[overflow&&strip.scrollLeft>1,overflow&&strip.scrollLeft<max-1];
 arrows.forEach((arrow,i)=>{
    arrow.classList.toggle('is-visible',show[i]);arrow.setAttribute('aria-hidden',String(!show[i]));arrow.tabIndex=show[i]?0:-1;
  }
  );
}

function watchRegionArrows(){

   if(regionResizeObserver)regionResizeObserver.disconnect();
 if(typeof ResizeObserver!=='undefined')regionResizeObserver=new ResizeObserver(entries=>entries.forEach(e=>updateRegionArrows(e.target.closest('.regionCarousel'))));
 document.querySelectorAll('#choices .regionStrip').forEach(strip=>{

      const carousel=strip.closest('.regionCarousel');strip.addEventListener('scroll',()=>updateRegionArrows(carousel),{
      passive:true
    }
    );
  if(regionResizeObserver)regionResizeObserver.observe(strip);updateRegionArrows(carousel);
 
  }
  );
 if(!regionFallbackInstalled){
    window.addEventListener('resize',()=>document.querySelectorAll('#choices .regionCarousel').forEach(updateRegionArrows),{
      passive:true
    }
    );regionFallbackInstalled=true;
  }

}

function scrollRegion(button,direction){

   const strip=button.parentElement.querySelector('.regionStrip');
 const card=strip.querySelector('.map-card');const step=card?card.getBoundingClientRect().width+12:160;
 strip.scrollBy({
    left:direction*step*Math.max(1,Math.floor(strip.clientWidth/step)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'
  }
  );
}

function makeHome(){
 const progress=evaluateProgression();
   if (window.MiniRailwayCloud){refreshPersonalRanks();refreshStarAverages()}
 const groups=mapGroups.map(([label,ids])=>[label,[...ids]]);
 for (const [id, scenario] of Object.entries(scenarios)) {
   if (!scenario.region || groups.some(([, ids]) => ids.includes(id))) continue;
   let group = groups.find(([label]) => label === scenario.region);
   if (!group) { group = [scenario.region, []]; groups.push(group); }
   group[1].push(id);
 }
 const nationalIds=Object.keys(mapKinds).filter(id=>mapKinds[id]==='long');
 const eligible=Object.entries(scenarios).filter(([id])=>railType==='long'?nationalIds.includes(id):!nationalIds.includes(id));
 const used=new Set(groups.flatMap(g=>g[1]));groups.push(['Otros mapas',eligible.map(([id])=>id).filter(id=>!used.has(id))]);
 const nations={honolulu:['🇺🇸','Estados Unidos'],montreal:['🇨🇦','Canadá'],cancun:['🇲🇽','México'],odesa:['🇺🇦','Ucrania'],mombasa:['🇰🇪','Kenia'],portmoresby:['🇵🇬','Papúa Nueva Guinea'],auckland:['🇳🇿','Nueva Zelanda'],batumi:['🇬🇪','Georgia'],
    valencia:["🇪🇸","España"],barcelona:["🇪🇸","España"],madrid:["🇪🇸","España"],zaragoza:["🇪🇸","España"],bilbao:["🇪🇸","España"],castellon:["🇪🇸","España"],milano:["🇮🇹","Italia"],naples:["🇮🇹","Italia"],spain:["🇪🇸 🇵🇹 🇦🇩","España, Portugal y Andorra"],frankfurt:["🇩🇪","Alemania"],rhein:["🇩🇪","Alemania"],marseille:["🇫🇷","Francia"],france:["🇫🇷","Francia"],randstad:["🇳🇱","Países Bajos"],london:["🇬🇧","Reino Unido"],manchester:["🇬🇧","Reino Unido"],tokyo:["🇯🇵","Japón"],kansai:["🇯🇵","Japón"],shanghai:["🇨🇳","China"],pearl:["🇨🇳","China"],busan:["🇰🇷","Corea del Sur"],seoul:["🇰🇷","Corea del Sur"],hanoi:["🇻🇳","Vietnam"],bucharest:["🇷🇴","Rumanía"],petersburg:["🇷🇺","Rusia"],vladivostok:["🇷🇺","Rusia"],mumbai:["🇮🇳","India"],delhi:["🇮🇳","India"],georgia:["🇬🇪","Georgia"],bahrain:["🇧🇭","Baréin"],italy:["🇮🇹","Italia"],adelaide:["🇦🇺","Australia"],jakarta:["🇮🇩","Indonesia"],doha:["🇶🇦","Catar"],uae:["🇦🇪","Emiratos Árabes Unidos"],athens:["🇬🇷","Grecia"],viennabratislava:["🇦🇹 🇸🇰","Austria y Eslovaquia"],newyork:["🇺🇸","Estados Unidos"],sanfrancisco:["🇺🇸","Estados Unidos"],tunis:["🇹🇳","Túnez"],oran:["🇩🇿","Argelia"],cairo:["🇪🇬","Egipto"],cascadia:["🇺🇸 🇨🇦","Estados Unidos y Canadá"],lagos:["🇳🇬","Nigeria"],rio:["🇧🇷","Brasil"],buenosaires:["🇦🇷","Argentina"]
  }
  ;
 const card=([id,v])=>{

      const [flag,country]=nations[id]||[v.flag||'🌐',v.country||''];const counts=[0,0,0,0];
  v.cities.forEach((p,i)=>counts[i===0||p.hub?3:Math.max(0,Math.min(2,(p.level||1)-1))]++);
  const old=activeMap;activeMap=id;let bg;try{
      bg=geography()
    }
    finally{
      activeMap=old
    }

      const c=v.cities[0],bounds=Object.values(boundsFor(v)).join(' '),title=escapeText(v.name),record=mapRecord(id).toLocaleString('es-ES'),won=progress.creative.has(id),locked=!progress.classic.has(id)||(creative&&!won),lockAttr=locked?'disabled':'';
  const preview=v.cities.slice(1).filter((_,i)=>i%5===0).map((p,i)=>`<path d="${rounded(geometry(c,p),10)}" fill="none" stroke="${lineColor(i%7)}" stroke-width="9"/>`).join('')+v.cities.map((p,i)=>i&&!p.hub?`<circle cx="${p.x}" cy="${p.y}" r="10" fill="white" stroke="#263c46" stroke-width="4"/>`:`<rect x="${p.x-18}" y="${p.y-18}" width="36" height="36" fill="white" stroke="#263c46" stroke-width="5"/>`).join('');
  return `<article data-map-id="${id}" class="map-card${won?' map-card-won':''}" aria-label="${title}${won?' · Mapa desbloqueado en Creativo':''}">
   <div class="map-front"><div class="map-preview"><svg viewBox="${bounds}" aria-hidden="true">${bg}${preview}</svg></div><div class="map-ribbon"><h3 title="${title} · ${escapeText(country)}"><span aria-hidden="true">${flag}</span> ${title}</h3></div>
   <div class="map-bottom"><div class="map-record"><span class="map-position" title="Posición mundial del récord" data-map-rank="${id}">${rankLabel(id)}</span><div class="map-score"><strong>${record}</strong><span>Récord</span></div></div><span class="map-stars" data-map-stars="${id}" role="img" aria-label="${starDescription(mapStars(id))}" title="${starDescription(mapStars(id))}">${starsMarkup(mapStars(id))}</span><span class="unlock-hint" data-map-lock-hint hidden></span><div class="map-actions"><button class="flip-map" type="button" onclick="flipMapCard(this)" aria-label="Ver tipos de ciudades de ${title}">ⓘ</button><button class="play-map" type="button" ${lockAttr} onclick="play('${id}')">${locked?'Bloqueado':'Jugar'}</button></div></div></div>
   <div class="map-back" hidden><div class="map-ribbon"><h3><span aria-hidden="true">${flag}</span> ${title}</h3></div><div class="map-counts"><strong>${v.cities.length} estaciones</strong>${[3,2,1,0].map(n=>`<div><span><i class="stationSample tier${n}"></i>${['Pequeñas','Medias','Grandes','Principales'][n]}</span><b>${counts[n]}</b></div>`).join('')}</div><span class="unlock-hint back-hint" data-map-lock-hint hidden></span><div class="map-actions map-back-actions"><button class="flip-map" type="button" onclick="flipMapCard(this)" aria-label="Volver al mapa de ${title}">↶</button><button class="play-map" type="button" ${lockAttr} onclick="play('${id}')">${locked?'Bloqueado':'Jugar'}</button></div></div>
  </article>`;
 
  }
  ;
 $('choices').innerHTML=groups.map(([label,ids],regionIndex)=>{
    const entries=eligible.filter(([id])=>ids.includes(id)).sort((a,b)=>a[1].cities.length-b[1].cities.length||a[1].name.localeCompare(b[1].name));return entries.length?`<h2 class="regionHeading">${label}</h2><div class="regionCarousel" style="--region-color:${colors[regionIndex%colors.length]}"><button class="scrollArrow" type="button" onclick="scrollRegion(this,-1)" aria-hidden="true" tabindex="-1" aria-label="Mapas anteriores de ${label}">‹</button><div class="regionStrip" tabindex="0" aria-label="Mapas de ${label}">${entries.map(card).join('')}</div><button class="scrollArrow" type="button" onclick="scrollRegion(this,1)" aria-hidden="true" tabindex="-1" aria-label="Más mapas de ${label}">›</button></div>`:''
  }
  ).join('');
 paintMapLocks(progress);requestAnimationFrame(watchRegionArrows);
}

setSpeed(0);let lastFrame=performance.now(),acc=0;let overload=new Map(),defeated=false;
const pendingOverloadFocus=new Set();
function stationCapacity(i){
  return 150
}

function capacityColor(n){
  return passengerColor(n)
}

function focusPendingOverload(){
  // El gesto de construir o modificar una vía debe terminar antes de mover la cámara.
  if(homeOpen||defeated||drag!==null||segmentDrag||!pendingOverloadFocus.size)return;
  const candidates=[...pendingOverloadFocus]
    .filter(i=>available(i)&&cities[i]?.q.length>stationCapacity(i)&&overload.has(i))
    .sort((a,b)=>(overload.get(b)||0)-(overload.get(a)||0));
  pendingOverloadFocus.clear();
  if(!candidates.length)return;
  const i=candidates[0];stopFollow();reveal=null;$("newCityPulse")?.remove();
  view.x=cities[i].x-view.w/2;view.y=cities[i].y-view.h/2;applyView();
}
function updateOverload(dt){
  if(creative||homeOpen||!speed||defeated)return;
  for(let i=0;i<cities.length;i++){
    if(!available(i)||cities[i].q.length<=stationCapacity(i)){
      overload.delete(i);pendingOverloadFocus.delete(i);continue;
    }
    const wasOverloaded=overload.has(i);
    let previous=overload.get(i)||0,elapsed=previous+dt;
    if(!wasOverloaded)cities[i].overloadEvents=(cities[i].overloadEvents||0)+1;
    overload.set(i,elapsed);
    if((previous<3000&&elapsed>=3000)||(previous<18000&&elapsed>=18000)){
      pendingOverloadFocus.add(i);
      window.MiniRailwaySounds?.play('warning');
    }
    if(elapsed>=23000){
      pendingOverloadFocus.clear();defeated=true;setSpeed(0);
      logEvent('Fin de partida por saturación: '+cities[i].name);
      $('defeatCity').textContent=cities[i].name+' ha superado su capacidad durante demasiado tiempo.';
      finishScore('defeatScore');$('defeatModal').hidden=false;break;
    }
  }
  focusPendingOverload();
}

function paintOverload(){

    for(const [i,t] of overload){

        if(t<3000||!available(i))continue;
    const label=map.querySelector('[data-overload-label="'+i+'"]');
    if(label)label.textContent=Math.max(0,Math.ceil((23000-t)/1000))+' s';
    const ring=map.querySelector('[data-overload-ring="'+i+'"]');
    if(ring)ring.setAttribute('stroke-dashoffset',String(100-Math.max(0,Math.min(1,(t-3000)/20000))*100));
  
  }

}

let lastOverloadPaint=0;function frame(now){
  let dt=Math.min(80,now-lastFrame);lastFrame=now;edgeScroll(dt);if(speed&&!homeOpen){
    advanceTrains(dt*speed/110);acc+=dt*speed;let steps=0;while(acc>=220&&speed&&steps++<4){
      step();acc-=220;
    }
    if(steps){
      render();if(stationId>=0)openStation(stationId)
    }
    acc=Math.min(acc,880);paintTrains()
  }
  updateOverload(dt);if(now-lastOverloadPaint>140){
    paintOverload();lastOverloadPaint=now
  }
  animateReveal(now);requestAnimationFrame(frame)
}

let stationDown=null,stationId=-1,stationSpeed=0;
function stationConnections(a,b){
  let chip=s=>{let [k,express]=s.split(":").map(Number);return `<span class="routechip" style="background:${lineColor(k)}">${lineName(k)}${express?" · E":""}</span>`};let paths=route(a,b);if(!paths)return '<small>Sin conexión con trenes</small>';let seqs=[...new Map(paths.map(r=>{
    let v=r.filter((e,i)=>!i||e.s!==r[i-1].s).map(e=>e.s);return [v.join(','),v]
  }
  )).values()];function format(ss){
    if(!ss.length||!ss[0].length)return '';let groups=new Map();for(let v of ss){
      if(!groups.has(v[0]))groups.set(v[0],[]);groups.get(v[0]).push(v.slice(1))
    }
    let out=[...groups].map(([k,rest])=>chip(k)+(rest.some(v=>v.length)?' → '+format(rest.filter(v=>v.length)):''));return out.length>1?'('+out.join(' / ')+')':out[0]
  }
  return format(seqs)
}

function stationLineCounts(i){
  const counts=new Map();let unconnected=0;
  for(const p of cities[i].q){
    const first=route(i,p.dest)?.[0]?.[0],k=first?.k;
    if(Number.isInteger(k)&&lines[k])counts.set(k,(counts.get(k)||0)+1);
    else unconnected++;
  }
  const groups=[...counts].map(([k,count])=>({k,count})).sort((a,b)=>b.count-a.count||a.k-b.k);
  return {groups,unconnected};
}
function openStation(i){
  if(!available(i))return;
  if(flowEnabled&&flowOrigin!==i){flowOrigin=i;render()}
  stationId=i;syncNetwork();
  const c=cities[i],counts=new Map();
  for(const p of c.q)if(cities[p.dest])counts.set(p.dest,(counts.get(p.dest)||0)+1);
  $('stationTitle').textContent=c.name;
  const cap=stationCapacity(i),pct=Math.round(c.q.length/cap*100),ring=$('stationCapacity');
  ring.textContent=pct+'%';ring.style.borderColor=capacityColor(c.q.length);ring.title=c.q.length+' / '+cap+' pasajeros';
  $('stationTotal').textContent=c.q.length+' / '+cap+' pasajeros esperando';
  const {groups,unconnected}=stationLineCounts(i);
  let chips=groups.map(({k,count})=>`<span class="station-line-chip" style="--line-color:${lineColor(k)}" title="${lineName(k)} · ${count}"><span class="station-line-name">${lineName(k)}</span><strong>${count}</strong></span>`).join('');
  if(unconnected)chips+=`<span class="station-line-chip station-line-unconnected"><span>Sin conexión</span><strong>${unconnected}</strong></span>`;
  $('stationLines').innerHTML=chips||'<span class="station-lines-empty">Sin pasajeros esperando</span>';
  $('stationRows').innerHTML=[...counts].sort((a,b)=>b[1]-a[1]||a[0]-b[0]).map(([d,n])=>`<tr><td>${escapeText(cities[d].name)}</td><td>${n}</td><td>${stationConnections(i,d)}</td></tr>`).join('')||'<tr><td colspan="3">No hay pasajeros esperando.</td></tr>';
  $('stationModal').hidden=false;
}
function closeStation(){
  if(stationId<0)return;stationId=-1;$('stationModal').hidden=true
}
$('closeStation').onclick=closeStation;$('stationModal').onclick=e=>{
  if(e.target===$('stationModal'))closeStation()
}
;window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('profileReminder').hidden){
    e.preventDefault();e.stopImmediatePropagation();$('profileReminder').hidden=true;return;
  }
  if(e.key!=='Escape'||homeOpen)return;if(defeated){
    e.preventDefault();e.stopImmediatePropagation();return;
  }
  if(!$("victoryModal").hidden){
    e.preventDefault();return;
  }
  e.preventDefault();e.stopImmediatePropagation();if(!$('eventModal').hidden){
    closeLog();return
  }
  if(!$('financeModal').hidden){
    closeFinance();return
  }
  if(!$('linePalette').hidden){
    $('linePalette').hidden=true;return
  }
  if(!$('helpModal').hidden){
    closeHelp();return
  }
  if(stationId>=0){
    closeStation();return
  }
  if(!$('networkModal').hidden){
    closeNetwork();return
  }
  if(!$('pauseMenu').hidden){
    closeMenu();return
  }
  if(followTrain){
    stopFollow();render();return
  }
  if(selected>=0){
    selected=-1;drag=cursor=dragSide=null;render();return
  }
  openMenu()
}
,true);
function dropPosition(e,vec,only=null){
  syncNetwork();let p=coords(e),best=null,limit=hitRadiusMapUnits(e.pointerType==='touch'?36:28);lines.forEach((l,k)=>{
    if(only!==null&&k!==only)return;for(let i=0;i<l.stops.length-1;i++){
      let pts=geometry(cities[l.stops[i]],cities[l.stops[i+1]],k),pieces=trackCache[k].filter(q=>pts.slice(1).some((v,j)=>onSegment(q.rawA,pts[j],v)&&onSegment(q.rawB,pts[j],v))),points=pieces.length?pieces.flatMap(q=>[q.a,q.b]):pts,node=document.createElementNS('http://www.w3.org/2000/svg','path');node.setAttribute('d',rounded(points,10));let len=node.getTotalLength(),n=Math.max(2,Math.ceil(len/5));for(let j=0;j<n;j++){
        let a=node.getPointAtLength(len*j/n),b=node.getPointAtLength(len*(j+1)/n),dx=b.x-a.x,dy=b.y-a.y,u=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1))),x=a.x+u*dx,y=a.y+u*dy,dist=Math.hypot(p.x-x,p.y-y);if(dist<limit){
          limit=dist;let d=vec.x*dx+vec.y*dy<0?-1:1,f=(j+u)/n;best={
            k,i:d===1?i:i+1,d,f:d===1?f:1-f,x,y,angle:Math.atan2(d*dy,d*dx)*180/Math.PI
          }
        }
      }
    }
  }
  );return best
}

const token=$('trainToken'),expressToken=$('expressToken');
function bindTrainToken(button,express){
  let start=null,vec={x:1,y:0};
  const hide=()=>{start=null;$('trainGhost').hidden=true};
  button.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    start={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY};
    vec={x:1,y:0};
    button.setPointerCapture(e.pointerId);e.preventDefault();
  });
  button.addEventListener('pointermove',e=>{
    if(!start)return;
    const dx=e.clientX-start.lastX,dy=e.clientY-start.lastY;
    if(Math.hypot(dx,dy)>1)vec={x:dx,y:dy};
    start.lastX=e.clientX;start.lastY=e.clientY;
    const g=$('trainGhost'),p=dropPosition(e,vec);
    g.hidden=false;$('ghostExpress').style.display=express?'':'none';
    let x=e.clientX,y=e.clientY;
    if(p){
      let q=map.createSVGPoint();q.x=p.x;q.y=p.y;q=q.matrixTransform(map.getScreenCTM());x=q.x;y=q.y;
    }
    const valid=p&&(!express||expressEligible(lines[p.k].stops));
    g.style.left=x+'px';g.style.top=y+'px';
    g.style.transform=`translate(-50%,-50%) rotate(${p?p.angle:Math.atan2(vec.y,vec.x)*180/Math.PI}deg)`;
    $('ghostBody').setAttribute('fill',valid?lineColor(p.k):'#263c46');
  });
  button.addEventListener('pointercancel',hide);
  button.addEventListener('lostpointercapture',hide);
  button.addEventListener('pointerup',e=>{
    if(!start)return;
    const moved=Math.hypot(e.clientX-start.x,e.clientY-start.y)>6;
    hide();
    if(!moved){buy(null,express);return}
    const p=dropPosition(e,vec);
    if(!p)return note('Suelta el tren sobre una vía.');
    selected=p.k;buy(p,express);paintTrains();
  });
}
bindTrainToken(token,false);
bindTrainToken(expressToken,true);
let menuSpeed=0;function openMenu(){
  menuSpeed=speed;setSpeed(0);$('pauseMenu').hidden=false
}
function closeMenu(){
  $('pauseMenu').hidden=true;setSpeed(menuSpeed)
}
$('resumeMenu').onclick=closeMenu;$('exitMenu').onclick=()=>{
  $('pauseMenu').hidden=true;showHome()
}
;$('pauseMenu').onclick=e=>{
  if(e.target===$('pauseMenu'))closeMenu()
}
;let railType='local',homeStep=0;function chooseModes(){
  homeStep=0;$('homeContent').dataset.step='0';$('modes').hidden=false;$('railTypes').hidden=true;$('choices').hidden=true;$('backModes').hidden=true;document.querySelector('#home .intro').textContent='Elige el modo de juego.'
}
function chooseMode(c){
  creative=c;homeStep=1;$('homeContent').dataset.step='1';$('modes').hidden=true;$('railTypes').hidden=false;$('choices').hidden=true;$('backModes').hidden=false;document.querySelector('#home .intro').textContent='Elige el tipo de red ferroviaria.';token.querySelector('.depotPrice').textContent=c?'Gratis':'50.000 €';expressToken.querySelector('.depotPrice').textContent=c?'Gratis':'50.000 €';$('wagonToken').querySelector('.depotPrice').textContent=c?'Gratis':'25.000 €'
}
function chooseRail(t){
  railType=t;homeStep=2;$('homeContent').dataset.step='2';$('railTypes').hidden=true;$('choices').hidden=false;document.querySelector('#home .intro').textContent=''+(t==='long'?'Larga distancia':'Cercanías')+' · Elige el mapa.';makeHome()
}
function backHomeStep(){
  if(homeStep===2)chooseMode(creative);else chooseModes()
}
/* Original vector scenes for the game-mode cards. All coordinates are projected from a small 3D board. */
function modeScene(creativeMode,variant='mode'){

   const localScene=variant==='local',longScene=variant==='long',sceneId=variant+String(+creativeMode);
 const P=(u,v,z=0)=>[320+(u-v)*1.02,41+(u+v)*.435-z], pts=a=>a.map(p=>P(...p).map(n=>n.toFixed(1)).join(',')).join(' ');
 const poly=(a,fill,extra='')=>`<polygon points="${pts(a)}" fill="${fill}" ${extra}/>`;
 const path=(a,color,width,extra='')=>`<polyline points="${pts(a)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
 const rect=(u,v,w,d,z,color)=>poly([[u,v,z],[u+w,v,z],[u+w,v+d,z],[u,v+d,z]],color);
 function block(u,v,w,d,h,roof,side,front,z=0){

      return poly([[u,v+d,z],[u+w,v+d,z],[u+w,v+d,z+h],[u,v+d,z+h]],front)+poly([[u+w,v,z],[u+w,v+d,z],[u+w,v+d,z+h],[u+w,v,z+h]],side)+rect(u,v,w,d,z+h,roof);
 
  }

   let art='';
 art+=`<defs><filter id="sceneShadow${sceneId}" x="-40%" y="-50%" width="180%" height="220%"><feGaussianBlur stdDeviation="9"/></filter><linearGradient id="sceneSky${sceneId}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${longScene?'#e1eadc':localScene?'#e2edf0':creativeMode?'#ece9f3':'#e6f0e9'}"/><stop offset="1" stop-color="${longScene?'#cfdcbf':localScene?'#cfdfe7':creativeMode?'#dcdde9':'#d4e5db'}"/></linearGradient></defs><rect width="640" height="330" fill="url(#sceneSky${sceneId})"/>`;
 art+=`<polygon points="${pts([[4,4,-21],[282,4,-21],[282,282,-21],[4,282,-21]])}" fill="#243f3d" opacity=".22" filter="url(#sceneShadow${sceneId})"/>`;
 art+=block(0,0,280,280,15,longScene?'#b9d1a1':localScene?'#c6d7ce':creativeMode?'#c6d6c3':'#c3d6b7','#8fa99b','#a1bba4',-15);
 // A river follows the edge of the city; paths and rail bridges cross it.
 art+=poly([[0,145],[29,145],[47,159],[70,159],[90,178],[112,178],[128,195],[151,195],[172,217],[199,217],[222,236],[244,236],[264,253],[280,253],[280,280],[258,280],[241,258],[214,258],[194,240],[166,240],[145,218],[124,218],[104,200],[82,200],[64,182],[41,182],[22,166],[0,166]],'#94c9da');
 art+=path([[2,155],[22,155],[45,171],[65,171],[87,189],[108,189],[126,207],[150,207],[170,229],[198,229],[219,247],[244,247],[265,266]],'#c8e7e8',1.8);
 art+=rect(15,10,78,32,0,'#a8c5a5')+rect(209,14,52,47,0,'#a4c39f')+rect(14,198,45,58,0,'#a7c7a2')+rect(197,127,66,34,0,'#acc8a9');
 if(longScene){
    for(const [u,v,w,d,color] of [[20,95,90,35,'#d7cfa1'],[18,134,91,16,'#a9c48e'],[183,17,75,47,'#d7c998'],[185,74,68,35,'#a0bf87'],[180,129,80,40,'#d9d4a2'],[90,243,40,28,'#a3bc83']]){
      art+=rect(u,v,w,d,.15,color);for(let n=5;n<d;n+=7)art+=path([[u,v+n,.2],[u+w,v+n,.2]],'#96af7f',1.0)
    }
  }
  else for(const [u,v,w,d] of [[15,101,135,13],[15,114,13,35],[96,10,12,52],[205,96,59,12],[211,108,10,44],[83,237,142,10],[83,207,10,30]])art+=rect(u,v,w,d,.15,'#e5e3d5');
 function track(axis,coord,start,end,color){

       const q=(t,k=0,z=.7)=>axis==='u'?[t,coord+k,z]:[coord+k,t,z];
   let out=path([q(start),q(end)],'#73877d',17)+path([q(start),q(end)],color,13);
   for(let t=start+5;t<end;t+=8)out+=path([q(t,-7,1),q(t,7,1)],'#5d6e6a',1.8);
   return out+path([q(start,-4.5,2),q(end,-4.5,2)],'#f5f4e9',1.8)+path([q(start,4.5,2),q(end,4.5,2)],'#f5f4e9',1.8);
 
  }

   if(longScene){
    art+=track('v',150,5,275,'#6198ac');
  }

   else {
    art+=track('u',76,5,275,localScene?'#548caa':'#6198ac')+track('v',165,5,273,'#588c72');
 if(creativeMode){
      art+=track('u',224,5,267,'#bb8e53');if(!localScene)art+=track('v',62,12,272,'#a181b1')
    }
  }

   // Render objects from farthest to nearest to maintain perspective.
 const objects=[]; function obj(u,v,markup){
    objects.push({
      depth:u+v,markup
    }
    )
  }

   function building(u,v,w,d,h,palette){

       let [roof,side,front]=palette, b=rect(u+2,v+2,w+5,d+5,0,'#91aa96')+block(u,v,w,d,h,roof,side,front);
   for(let z=8;z<h-3;z+=10){
      for(let x=5;x<w-3;x+=9)b+=poly([[u+x,v+d,z],[u+x+4,v+d,z],[u+x+4,v+d,z+4],[u+x,v+d,z+4]],'#dce8e7');for(let y=5;y<d-3;y+=9)b+=poly([[u+w,v+y,z],[u+w,v+y+4,z],[u+w,v+y+4,z+4],[u+w,v+y,z+4]],'#afcbd1')
    }

       if(h>30)b+=block(u+w*.25,v+d*.22,w*.47,d*.5,4,'#e4e6dc','#94a1a0','#b6c1bd',h);
   obj(u+w/2,v+d/2,b);
 
  }

   const sand=['#f3e7d0','#afb6ae','#d0cdc1'],blue=['#e1ecec','#7e9ca4','#9dbbc3'], rose=['#e6d2bd','#b59383','#cfb3a5'], sage=['#e4ece1','#96b0a5','#b4c9bd'];
 (longScene?[[104,10,26,24,28,blue],[76,15,20,20,18,sand],[110,38,20,22,18,sage],[178,12,28,24,36,rose],[182,228,27,25,26,sand],[211,240,26,25,39,blue],[105,235,26,28,22,rose],[112,265,24,13,16,sage]]:[[23,19,21,21,19,sand],[49,23,23,22,32,blue],[116,19,25,26,38,blue],[198,19,26,28,47,sage],[235,22,21,25,31,sand],[21,113,24,24,24,rose],[95,119,24,24,37,sand],[124,125,24,26,54,blue],[191,107,20,20,24,rose],[228,110,24,23,47,blue],[205,166,26,22,31,sage],[110,243,24,20,22,sand],[139,242,19,23,30,blue],[213,243,21,20,18,rose]]).filter(b=>!(creativeMode&&!localScene&&b[0]<76&&b[0]+b[2]>53)).forEach(b=>building(...b));
 function tree(u,v,scale=1){
    let [x,y]=P(u,v,0);obj(u,v,`<ellipse cx="${x+4}" cy="${y+2}" rx="${8*scale}" ry="${3.5*scale}" fill="#658c70" opacity=".34"/><path d="M${x} ${y}v${-9*scale}" stroke="#85765f" stroke-width="2"/><ellipse cx="${x}" cy="${y-11*scale}" rx="${6.5*scale}" ry="${8*scale}" fill="#639d72"/><ellipse cx="${x-1.6*scale}" cy="${y-14*scale}" rx="${4*scale}" ry="${5*scale}" fill="#8fb692"/>`)
  }

   [[14,18],[18,37],[82,20],[88,34],[188,21],[269,28],[266,48],[20,205],[29,220],[20,239],[36,254],[247,140],[255,149],[195,147],[99,260],[265,189],[248,197],[206,205],[16,97],[46,44]].forEach(([u,v],i)=>{
    if(longScene||!creativeMode||(localScene||Math.abs(u-62)>8)&&Math.abs(v-224)>8)tree(u,v,.85+(i%3)*.13)
  }
  );
 // Stations: pale platforms and transparent-looking canopy.
 function station(axis,t,k,len){

       const q=(tt,kk,z=0)=>axis==='u'?[tt,kk,z]:[kk,tt,z];
   function platform(a,b){
      return poly([q(t,a,3),q(t+len,a,3),q(t+len,b,3),q(t,b,3)],'#f3efe0')+path([q(t,b,3.2),q(t+len,b,3.2)],'#c7a85d',1.5)
    }

       let out=platform(k+9,k+17)+platform(k-17,k-9);
   out+=poly([q(t+5,k-18,12),q(t+len-3,k-18,12),q(t+len-3,k-8,12),q(t+5,k-8,12)],'#eaf1ed','stroke="#9eabad" stroke-width=".8"');
   for(const a of [t+7,t+len-5])out+=path([q(a,k-17,3),q(a,k-17,12)],'#778f91',1.5);
   obj(...q(t+len/2,k),out);
 
  }

   if(longScene){
    station('v',12,150,52);station('v',216,150,53)
  }

   else {
    station('u',111,76,45);station('v',99,165,44);if(creativeMode)station('u',185,224,43);if(localScene){
      station('u',20,76,34);station('v',14,165,34)
    }
  }

   // Tapered locomotive noses, carriages and windows, aligned to the tracks.
 function train(axis,start,coord,direction,cars,paint){

       const q=(t,k,z)=>axis==='u'?[start+direction*t,coord+k,z]:[coord+k,start+direction*t,z];
   const shape=(list,fill,extra='')=>poly(list.map(a=>q(...a)),fill,extra);
   let out='';
   for(let car=cars-1;car>=0;car--){

          const t=-car*40,l=car?36:39, h=13,k=6.6;
    let footprint=car?[[t,-k],[t+l,-k],[t+l,k],[t,k]]:[[t,-k],[t+l-8,-k],[t+l,-2.5],[t+l,2.5],[t+l-8,k],[t,k]];
    out+=shape(footprint.map(([a,b])=>[a,b,2]),'#445a5c','opacity=".32"');
    for(let i=0;i<footprint.length;i++){
        let [a,b]=footprint[i],[c,d]=footprint[(i+1)%footprint.length];out+=shape([[a,b,4],[c,d,4],[c,d,h],[a,b,h]],b+d>0?paint[1]:paint[2]);
      }

          out+=shape(footprint.map(([a,b])=>[a,b,h]),paint[0],'stroke="#ffffff" stroke-width=".7"');
    for(let j=5;j<l-(car?3:11);j+=7){

              for(const side of [-1,1])out+=shape([[t+j,side*k,7],[t+j+4.4,side*k,7],[t+j+4.4,side*k,10.5],[t+j,side*k,10.5]],'#d5edf0');
    
      }

          out+=path([q(t+3,0,h+.3),q(t+l-(car?3:9),0,h+.3)],'#f8faf4',1.5);
    if(!car){
        out+=shape([[t+l-13,-4.5,h+.3],[t+l-8,-4.5,h+.3],[t+l-3,0,h+.3],[t+l-8,4.5,h+.3],[t+l-13,4.5,h+.3]],'#355865');
      }

   
    }

       const middle=q((39-(cars-1)*40)/2,0,0);obj(middle[0],middle[1],out);
 
  }

   if(longScene){
    train('v',190,150,1,5,['#f8fbf8','#376a8c','#559eb6'])
  }

   else {
    train('u',166,76,1,localScene?2:3,['#f9fcf6','#387c9c','#4f9ab5']);train('v',179,165,1,2,['#fff8df','#4e8668','#70a67d']);
 if(creativeMode){
      train('u',146,224,1,localScene?2:3,['#fff1c8','#ae783e','#d29a59']);if(!localScene)train('v',114,62,-1,2,['#f4e9f9','#83659d','#a78abf'])
    }
  }

   art+=objects.sort((a,b)=>a.depth-b.depth).map(o=>o.markup).join('');
 return `<svg class="scene" viewBox="0 0 640 330" aria-hidden="true" focusable="false">${art}</svg>`;
}

$('modes').innerHTML=[false,true].map(c=>`<button class="mode-card" data-mode="${c?'creative':'classic'}" onclick="chooseMode(${c})"><span class="mode-art">${modeScene(c)}</span><span class="mode-card-info"><span class="mode-card-text"><span class="mode-title">${c?'Creativo':'Clásico'}</span><span class="mode-description">${c?'Construye sin restricciones económicas.':'Gestiona el presupuesto y los costes de explotación.'}</span></span><span class="mode-arrow" aria-hidden="true">→</span></span></button>`).join('');
$('railTypes').innerHTML=['local','long'].map(t=>`<button class="mode-card rail-type-card" data-mode="${t}" onclick="chooseRail('${t}')"><span class="mode-art">${modeScene(t==='local',t)}</span><span class="mode-card-info"><span class="mode-card-text"><span class="mode-title">${t==='local'?'Cercanías':'Larga distancia'}</span><span class="mode-description">${t==='local'?'Conecta municipios de una región metropolitana.':'Conecta las principales ciudades de un país.'}</span></span><span class="mode-arrow" aria-hidden="true">→</span></span></button>`).join('');
chooseModes();requestAnimationFrame(frame);
function escapeText(v){
  return String(v).replace(/[&<>"']/g,c=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }
  [c]))
}

// El fantasma debe usar coordenadas del viewport, fuera de la cabecera transformada.
document.body.appendChild($('wagonGhost'));
var followTrain=null;const wagonToken=$('wagonToken');let wagonDrag=null;function attachWagon(t){
  if(!t||!lines.some(l=>l.trains.includes(t)))return note('Suelta el vagón sobre un tren.');if(!creative&&money<25000)return note('Presupuesto insuficiente.');rememberAction();if(!creative)spend(25000,'Compra de vagón',lines.find(l=>l.trains.includes(t)));t.wagons=(t.wagons||0)+1;note('Vagón incorporado: +'+wagonCapacity()+' plazas.');render();paintTrains();if(followTrain)updateTrainPanel()
}
function wagonTarget(e){
  let el=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-train]');if(el){
    let [k,j]=el.dataset.train.split(':').map(Number);return lines[k]?.trains[j]
  }
  let best=null,d=28;for(let el of map.querySelectorAll('[data-train]')){
    let r=el.getBoundingClientRect(),v=Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),Math.max(r.top-e.clientY,0,e.clientY-r.bottom));if(v<d){
      d=v;let [k,j]=el.dataset.train.split(':').map(Number);best=lines[k]?.trains[j]
    }
  }
  return best
}
wagonToken.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;wagonDrag={
    x:e.clientX,y:e.clientY
  }
  ;wagonToken.setPointerCapture(e.pointerId);e.preventDefault()
}
);wagonToken.addEventListener('pointermove',e=>{
  if(!wagonDrag)return;let g=$('wagonGhost');g.hidden=false;g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';let target=wagonTarget(e);g.style.opacity=target?'1':'.65';let k=lines.findIndex(l=>l.trains.includes(target)),j=k<0?-1:lines[k].trains.indexOf(target),transform=k<0?'':($(`train-${k}-${j}`)?.getAttribute('transform')||''),angle=Number(transform.match(/rotate\(([-.0-9]+)/)?.[1]||0);g.style.transform=`translate(-50%,-50%) rotate(${angle}deg)`
}
);function endWagon(){
  wagonDrag=null;$('wagonGhost').hidden=true
}
wagonToken.addEventListener('pointercancel',endWagon);wagonToken.addEventListener('pointerup',e=>{
  if(!wagonDrag)return;let moved=Math.hypot(e.clientX-wagonDrag.x,e.clientY-wagonDrag.y)>6;endWagon();attachWagon(moved?wagonTarget(e):followTrain)
}
);
function stopFollow(){
  followTrain=null;$('trainPanel').hidden=true
}

function updateTrainPanel(){
  let k=lines.findIndex(l=>l.trains.includes(followTrain)),p=$('trainPanel');if(homeOpen||k<0){
    stopFollow();return
  }
  let l=lines[k],t=followTrain,n=t.on.length;$('trainTitle').textContent=(t.express?'Exprés ':'Tren ')+(l.trains.indexOf(t)+1)+' · '+(l.name||(national()?'L'+(k+1):'C-'+(k+1)));$('trainCapacity').textContent='Capacidad: '+trainCapacity(t);$('trainPassengers').textContent='Pasajeros: '+n;$('trainPercent').textContent=Math.round(n/trainCapacity(t)*100)+' % ocupado';$('trainLoad').max=trainCapacity(t);$('trainLoad').value=n;$('trainNext').textContent='Próxima parada: '+(cities[nextServiceStop(l,t)]?.name||'—');p.hidden=false
}

var panelLine=null,panelRoute='';
function togglePalette(){
  let p=$('linePalette');if(!p.hidden){
    p.hidden=true;return
  }
  if(!lines[selected])return;p.innerHTML=colors.map((c,i)=>{
    let k=lines.findIndex((l,j)=>colorIndex(j)===i),occupied=k>=0&&k!==selected;return `<button class="${k===selected?'current':''}" style="background:${occupied?'repeating-linear-gradient(135deg,#ffffff88 0 3px,transparent 3px 7px),':''}${c}" title="${k>=0?'Ocupado por '+lineName(k):'Color disponible'}" aria-label="Color ${i+1}" onclick="chooseColor(${i})">${k>=0?`<span>${lineName(k)}</span>`:''}</button>`
  }
  ).join('');p.hidden=false
}
function chooseColor(i){
  if(!lines[selected])return;let old=colorIndex(selected),k=lines.findIndex((l,j)=>colorIndex(j)===i);if(old!==i){
    rememberAction();if(k>=0)lines[k].colorIndex=old;lines[selected].colorIndex=i;panelRoute='';render()
  }
  $('linePalette').hidden=true
}
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.swatchWrap'))$('linePalette').hidden=true
}
);function routeStops(l,k){
  return l.stops.map((i,j)=>{
    let ks=[k,...lines.map((r,k)=>k).filter(j=>j!==k&&lines[j].stops.includes(i))];return `<div class="routeStop ${hub(i)?'hubStop':''} ${!circular(l)&&j===0?'routeFirst':!circular(l)&&j===l.stops.length-1?'routeLast':''}"><div class="transferStack">${ks.slice().reverse().map(k=>`<i style="background:${lineColor(k)}" title="${escapeText(lineName(k))}"></i>`).join('')}</div><div class="routeRail"></div><div class="routeLabel">${escapeText(cities[i].name)}</div></div>`
  }
  ).join('')
}

function updateLinePanel(){
  updateTrainPanel();const p=$('linePanel'),l=lines[selected];p.hidden=homeOpen||!l;if(p.hidden){
    panelLine=null;$('linePalette').hidden=true;if(lineTab!=='route')selectLineTab('route');return
  }
  const edit=$('lineEdit');if(panelLine!==l||document.activeElement!==edit)edit.value=l.name||(national()?'L'+(selected+1):'C-'+(selected+1));$('lineEndpoints').textContent=circular(l)?' (Loop)':' ('+l.stops.filter((id,j)=>j===0||j===l.stops.length-1||hub(id)).map(id=>cities[id].name).join(' - ')+')';$('lineSwatch').style.background=lineColor(selected);$('lineStops').textContent=new Set(l.stops).size+' est.';$('lineStops').title=new Set(l.stops).size+' estaciones';$('linePassengers').textContent=l.trains.reduce((n,t)=>n+t.on.length,0)+' pas.';$('linePassengers').title=l.trains.reduce((n,t)=>n+t.on.length,0)+' pasajeros en tránsito';$('lineTrains').textContent=l.trains.length+' trenes'+(l.trains.some(t=>t.express)?' · '+l.trains.filter(t=>t.express).length+' exprés':'');$('lineTrains').title=l.trains.length+' trenes';let key=selected+':'+lines.map((r,k)=>r.stops.join(',')+':'+lineColor(k)).join('|');if(panelLine!==l||panelRoute!==key){
    $('lineDiagram').style.setProperty('--route',lineColor(selected));$('lineDiagram').innerHTML=routeStops(l,selected);panelRoute=key
  }
  panelLine=l;
}

$('lineEdit').addEventListener('change',()=>{
  let l=panelLine;if(!l||!lines.includes(l))return;let name=$('lineEdit').value.trim();if(name!==(l.name||'')){
    rememberAction();l.name=name;render()
  }
}
);$('lineEdit').addEventListener('keydown',e=>{
  if(e.key==='Enter')e.target.blur()
}
);
function openHelp(){
  $('helpModal').hidden=false
}
function closeHelp(){
  $('helpModal').hidden=true
}
$('helpModal').onclick=e=>{
  if(e.target===$('helpModal'))closeHelp()
}
;
function positionDepot(){
  document.documentElement.style.setProperty('--toolbar-bottom',document.querySelector('header').getBoundingClientRect().bottom+'px')
}
new ResizeObserver(positionDepot).observe(document.querySelector('header'));window.addEventListener('resize',positionDepot);window.addEventListener('resize',()=>{
  if(!homeOpen)applyView()
}
,{
  passive:true
}
);positionDepot();

const touches40=new Map();let pinch40=null,blockTouch40=false;
function touchPair40(){
  let [a,b]=[...touches40.values()];return {
    x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)
  }
}

map.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch')return;touches40.set(e.pointerId,{
    x:e.clientX,y:e.clientY
  }
  );map.setPointerCapture(e.pointerId);if(touches40.size>=2){
    blockTouch40=true;pinch40=touchPair40();drag=cursor=dragSide=pan=segmentDrag=stationDown=edgePointer=null;stopFollow();reveal=null;map.setPointerCapture(e.pointerId);map.style.cursor='';render();e.stopImmediatePropagation();e.preventDefault()
  }
}
,true);
map.addEventListener('pointermove',e=>{
  if(e.pointerType!=='touch'||!touches40.has(e.pointerId))return;touches40.set(e.pointerId,{
    x:e.clientX,y:e.clientY
  }
  );if(!blockTouch40)return;e.stopImmediatePropagation();e.preventDefault();if(touches40.size<2)return;let n=touchPair40();if(pinch40&&n.d>0&&pinch40.d>0){
    let scale=map.getScreenCTM().a;view.x-=(n.x-pinch40.x)/scale;view.y-=(n.y-pinch40.y)/scale;applyView();zoom(pinch40.d/n.d,coords({
      clientX:n.x,clientY:n.y
    }
    ))
  }
  pinch40=n
}
,true);
for(let event of ['pointerup','pointercancel'])map.addEventListener(event,e=>{
  if(e.pointerType!=='touch')return;touches40.delete(e.pointerId);if(blockTouch40){
    e.stopImmediatePropagation();if(touches40.size<2)pinch40=null;if(!touches40.size)blockTouch40=false
  }
}
,true);

function setNight(on){
  document.documentElement.classList.toggle('night',on);$('themeGame').setAttribute('aria-pressed',String(on));$('themeHome').textContent=on?'☀ Modo claro':'☾ Modo nocturno';$('themeGame').querySelector('span').textContent=on?'Día':'Noche';try{
    localStorage.setItem('miniRailwayNight',String(on))
  }
  catch(e){
  }
}

function toggleNight(){
  setNight(!document.documentElement.classList.contains('night'))
}
try{
  setNight(localStorage.getItem('miniRailwayNight')==='true')
}
catch(e){
  setNight(false)
}

$('recordsDialog').addEventListener('click',e=>{
  if(e.target===$('recordsDialog')){
    const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeRecords()
  }
}
);
$('recordsDialog').addEventListener('cancel',e=>{
  if(recordFileBusy)e.preventDefault()
}
);
$('scoreImport').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;const profile=recordProfile;recordFileBusy=true;refreshRecordLink();
 try{
    const data=validRecordData(JSON.parse(await file.text()));if(profile!==recordProfile)throw Error('La cuenta ha cambiado. Selecciona de nuevo el archivo.');mergeRecords(data);const linked=!!recordFile;const saved=linked&&await saveRecords();recordsMessage(linked&&!saved?'Récords importados, pero no se pudo actualizar el archivo vinculado.':'Récords importados: se mantiene la mejor puntuación de cada mapa.',linked&&!saved)
  }

   catch(err){
    recordsMessage('No se pudo importar el JSON. '+(err.message||'Archivo no válido.'),true)
  }
  finally{
    recordFileBusy=false;refreshRecordLink();e.target.value=''
  }
}
;
fetch('data/mini_railway_scores.json').then(r=>{
  if(!r.ok)throw Error();return r.json()
}
).then(mergeRecords).catch(()=>{
}
);
window.MiniRailwayBridge={
    switchRecordProfile,mergeVictories,getVictories:victories,getStars,refreshStarAverages,getProgression:progressionSnapshot,mergeProgression,refreshProgress:()=>{const p=evaluateProgression();if(homeOpen&&homeStep===2)paintMapLocks(p);return progressionSnapshot()},mergeCloudRecords:records=>mergeRecords({
    records
  }
  ),getRecords:()=>Object.fromEntries(Object.keys(scenarios).map(id=>[id,mapRecord(id)])),snapshot:()=>({
    mapId:activeMap,mode:creative?'creative':'classic',railType,passengersTransported:served,delayedPassengers:lost,gameMinutes:time,linesBuilt:lines.length,trains:lines.reduce((n,l)=>n+l.trains.length,0),wagons:lines.reduce((n,l)=>n+l.trains.reduce((m,t)=>m+(t.wagons||0),0),0),waiting:typeof cities!=='undefined'?cities.reduce((n,c)=>n+c.q.length,0):0,appVersion:'1.06'
  }
  ),mergeRecord:(mapId,score)=>{
    if(!Object.hasOwn(scenarios,mapId)||!Number.isSafeInteger(score)||score<0||score<=mapRecord(mapId))return;jsonRecords[mapId]=score;try{
      localStorage.setItem(recordKey(mapId),String(jsonRecords[mapId]))
    }
    catch{
    }
    if(homeOpen&&homeStep===2)makeHome()
  }
}
;
