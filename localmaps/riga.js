/* Riga y área metropolitana: Daugava, lagos y golfo de Riga. Mapa esquemático. */
(() => {
  const rows = [
    ['Riga', 90, 90], ['Jūrmala', -930, -300], ['Jelgava', -760, 1040], ['Ogre', 1190, 760],
    ['Salaspils', 770, 600], ['Mārupe', -370, 380], ['Olaine', -480, 710], ['Ādaži', 620, -650],
    ['Sigulda', 1410, -580], ['Bolderāja', -540, -520], ['Daugavgrīva', -500, -690],
    ['Vecmīlgrāvis', 0, -700], ['Mežaparks', -80, -500], ['Ziepniekkalns', -60, 400],
    ['Purvciems', 390, 40], ['Pļavnieki', 540, 100], ['Ķengarags', 420, 290],
    ['Imanta', -430, 80], ['Zolitūde', -480, 210], ['Zasulauks', -280, 150],
    ['Āgenskalns', -160, 170], ['Torņakalns', -70, 230], ['Centrs', 120, 20],
    ['Vecrīga', 40, 80], ['Teika', 300, -170], ['Jugla', 540, -260], ['Brekši', 770, -160],
    ['Sarkandaugava', 30, -330], ['Čiekurkalns', 190, -260], ['Dreiliņi', 690, 70],
    ['Ulbroka', 770, 150], ['Rumbula', 610, 350], ['Dārziņi', 700, 420], ['Baloži', -60, 630],
    ['Ķekava', 180, 850], ['Ozolnieki', -480, 1040], 
    ['Ikšķile', 1010, 700], ['Lielvārde', 1410, 990], ['Baldone', 320, 1220],
     ['Tīnūži', 1130, 510], ['Stopiņi', 940, 180],
    ['Garkalne', 950, -250], ['Baltezers', 680, -450], ['Carnikava', 390, -850],
    ['Saulkrasti', 1020, -920], ['Vecāķi', 50, -920], ['Jaunciems', 390, -600],
    ['Mangaļsala', -150, -790], ['Daugmale', 560, 1000], ['Piņķi', -850, 200],
    ['Babīte', -700, 120], ['Jaunmārupe', -570, 450], 
    ['Spilve', -330, -160], ['Iļģuciems', -250, -20], 
    ['Majori', -1030, -250], ['Dubulti', -1140, -230], ['Sloka', -1320, -180],
    ['Aeropuerto de Riga', -570, 280, 'airport'], ['Puerto de Riga', -20, -240, 'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(points,color)=>`<path d="${path(points,true)}" fill="${color}"/>`;
  const river=(points,width)=>`<path d="${path(points)}" fill="none" stroke="#c5e0e8" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,text,color='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  const water='#c5e0e8',forest='#dce4d0';
  let geography=area([[-1550,-1350],[1550,-1350],[1550,-1190],[1430,-1070],[1170,-1070],[1060,-960],[820,-960],[720,-860],[450,-860],[350,-960],[80,-960],[-40,-840],[-320,-840],[-420,-740],[-700,-740],[-840,-600],[-1120,-600],[-1260,-460],[-1550,-460]],water);
  geography+=area([[40,-640],[250,-640],[320,-570],[320,-440],[240,-360],[40,-360],[-20,-420],[-20,-580]],water);
  geography+=area([[-1050,300],[-830,300],[-750,380],[-750,460],[-820,530],[-1050,530],[-1120,460],[-1120,370]],water);
  geography+=area([[790,-640],[1150,-640],[1270,-520],[1270,-290],[1150,-170],[910,-170],[790,-290]],forest);
  geography+=area([[-1400,600],[-1030,600],[-900,730],[-900,910],[-1030,1040],[-1300,1040],[-1400,940]],forest);
  geography+=river([[1400,1120],[1150,1120],[1010,980],[1010,850],[850,690],[700,690],[580,570],[450,570],[320,440],[200,440],[80,320],[-70,320],[-200,190],[-200,30],[-320,-90],[-320,-300],[-430,-410],[-430,-620],[-320,-730],[-320,-840]],48);
  geography+=river([[-1480,20],[-1260,20],[-1160,-80],[-980,-80],[-860,-200],[-650,-200],[-540,-310],[-540,-550],[-430,-660]],20);
  geography+=label(0,-1160,'GOLFO DE RIGA','#648d9b',27)+label(300,460,'RÍO DAUGAVA','#648d9b',21)
    +label(-1040,-110,'RÍO LIELUPE','#648d9b',18)+label(150,-680,'LAGO ĶĪŠEZERS','#648d9b',18)
    +label(-940,570,'LAGO BABĪTE','#648d9b',18)+label(1030,-650,'BOSQUES DE GARKALNE');
  scenarios.riga={name:'Riga',region:'Europa oriental',country:'Letonia',flag:'🇱🇻',desc:'Daugava · Golfo de Riga · Ķīšezers',bounds:{x:-1550,y:-1350,w:3100,h:2750},cities,geography};
})();
