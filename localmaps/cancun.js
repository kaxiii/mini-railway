/* Cancún: ciudad, isla Mujeres y lagunas costeras; mapa esquemático. */
(() => {
  const rows=[
    ['Cancún',0,80],['Puerto Morelos',-180,1050],['Isla Mujeres',900,-790],['Leona Vicario',-1080,180],
    ['Alfredo V. Bonfil',-170,500],['Puerto Juárez',220,-200],['Zona Hotelera',600,180],['Punta Sam',380,-480],
    ['Costa Mujeres',370,-730],['Punta Cancún',760,-40],['Punta Nizuc',510,700],['Puerto Morelos playa',10,1030],
    ['Tres Reyes',-380,470],['Avante',-210,260],['Alamos',-260,340],
    ['Donceles',-40,-80],['El Crucero',80,0],['Puerto Cancún',300,50],['Punta Tanchacté',390,-10],
    ['Playa Delfines',610,560],['Playa Tortugas',560,0],['Playa Caracol',690,-70],['Playa Langosta',470,20],
    ['Isla Dorada',520,270],['Kukulcán',650,350],['Punta Sur Isla Mujeres',910,-650],['Centro Isla Mujeres',900,-900],
    ['Ciudad Mujeres',530,-680],['Isla Blanca',420,-1030],['Laguna del Amor',-90,830],
    ['Riviera Cancún',150,730],['Bahía Petempich',70,860],['Jardines del Sur',-300,200],['Región 100',-220,20],
    ['Región 101',-330,-20],['Región 102',-430,20],['Región 200',-450,-150],['Región 220',-320,-230],
    ['Región 230',-180,-240],['Región 240',-520,-270],['Región 247',-560,-120],['Región 251',-510,120],
    ['Región 259',-670,-80],['Región 510',-230,150],['Región 511',-340,150],['Región 512',-440,200],
    ['Aeropuerto de Cancún',-80,630,'airport'],['Puerto de Cancún',250,-100,'port']
  ];
  const count=rows.filter(r=>!r[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/count),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  const water='#c5e0e8',land='#f5f4ed';
  let geography=area([[800,-1250],[1300,-1250],[1300,1450],[400,1450],[400,1150],[500,1050],[500,820],[650,670],[650,490],[760,380],[760,150],[870,40],[870,-180],[780,-270],[780,-620],[800,-640]],water);
  geography+=area([[300,100],[410,100],[490,180],[490,370],[410,450],[410,550],[330,630],[240,540],[240,420],[300,360]],water);
  geography+=area([[850,-1030],[940,-1030],[990,-980],[990,-650],[940,-600],[850,-600],[810,-640],[810,-990]],land);
  geography+=area([[-1300,-700],[-700,-700],[-560,-560],[-560,-420],[-700,-280],[-1100,-280],[-1300,-480]],'#dce4d0');
  geography+=label(1090,400,'MAR CARIBE','#648d9b',28)+label(370,420,'LAGUNA NICHUPTÉ','#648d9b',19)+label(900,-1080,'ISLA MUJERES','#648d9b',19)+label(-980,-490,'SELVA DE QUINTANA ROO');
  scenarios.cancun={name:'Cancún',desc:'Caribe · Nichupté · Isla Mujeres',bounds:{x:-1450,y:-1250,w:2850,h:2700},cities,geography,coastalLayoutValidated:true};
})();
