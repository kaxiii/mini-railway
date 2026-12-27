/* Odesa: costa y limanes del mar Negro; esquema no cartográfico. */
(() => {
  const rows = [
    ['Odesa',160,120], ['Chornomorsk',-210,780], ['Pivdenne',930,-820], ['Teplodar',-1030,350],
    ['Ovidiopol',-1110,900], ['Bilhorod-Dnistrovskyi',-1700,1200], ['Fontanka',650,-330],
    ['Kryzhanivka',540,-220], ['Avanhard',-240,230], ['Tairove',-150,430], ['Usatove',-420,-110],
    ['Nerubaiske',-580,-200], ['Khlibodarske',-650,80], ['Dobroslav',650,-780], ['Vapniarka',750,-450],
    ['Velykyi Dalnyk',-570,430], ['Mizikevycha',-50,560], ['Hrebnyi Port',50,220], ['Arcàdia',330,300],
    ['Peresyp',310,-40], ['Kotovskoho',510,-80], ['Luzanivka',420,-120], ['Slobidka',80,-80],
    ['Moldavanka',20,120], ['Cheryomushky',40,300], ['Fontan',210,430], ['Lustdorf',90,560],
    ['Suvorove',320,-210], ['Dachne',-800,-420], ['Velyka Balka',-880,-160], ['Mayaky',-1470,690],
    ['Nadlymanske',-1050,680], ['Roksolany',-1230,750], ['Karolino-Buhaz',-540,1120], ['Zatoka',-740,1280],
    ['Sanzhiika',-260,1000], ['Novi Biliari',850,-570], ['Chornomorske',870,-660], ['Korsuntsi',420,-320],
    ['Aleksandrivka',-300,650], ['Molodizhne',-470,720], ['Burlacha Balka',-70,680], ['Kubanka',250,-540],
    ['Krasnosilka',100,-410], ['Sychavka',1020,-990], ['Liubopil',930,-1030],
    ['Novodofinivka',800,-670], ['Illichanka',490,-590], ['Radisne',-570,250], ['Petrodolynske',-760,600],
    ['Aeropuerto de Odesa',-90,270,'airport'], ['Puerto de Odesa',300,50,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const river=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  let geography=area([[1350,-1450],[1850,-1450],[1850,1550],[250,1550],[250,1400],[350,1300],[350,1160],[460,1050],[460,870],[570,760],[570,530],[680,420],[680,200],[790,90],[790,-130],[900,-240],[900,-500],[1010,-610],[1010,-820],[1130,-940],[1130,-1230]],'#c5e0e8');
  geography+=area([[-650,-1050],[-520,-1050],[-450,-980],[-450,-650],[-380,-580],[-380,-360],[-450,-290],[-580,-290],[-650,-360],[-650,-590],[-710,-650],[-710,-990]],'#c5e0e8');
  geography+=area([[-260,-990],[-130,-990],[-60,-920],[-60,-670],[10,-600],[10,-390],[-60,-320],[-190,-320],[-260,-390],[-260,-580],[-320,-640],[-320,-930]],'#c5e0e8');
  geography+=area([[-1580,850],[-1400,850],[-1330,920],[-1330,1200],[-1260,1270],[-1260,1450],[-1330,1520],[-1520,1520],[-1590,1450],[-1590,1220],[-1650,1160],[-1650,920]],'#c5e0e8');
  geography+=area([[-1150,-1200],[-780,-1200],[-690,-1110],[-690,-950],[-780,-860],[-1080,-860],[-1150,-930]],'#dce4d0');
  geography+=river([[-1500,650],[-1380,650],[-1300,730],[-1300,850]],16);
  geography+=label(1190,520,'MAR NEGRO','#648d9b',30)+label(-550,-1070,'LIMÁN JADZHIBÉI','#648d9b',20)
    +label(-180,-1020,'LIMÁN KUYÁLNYK','#648d9b',20)+label(-1430,1570,'LIMÁN DEL DNIÉSTER','#648d9b',20)
    +label(-1400,610,'RÍO DNIÉSTER','#648d9b',19)+label(-970,-990,'ESTEPA DE ODESA');
  scenarios.odesa={name:'Odesa',desc:'Mar Negro · Kuyálnyk · Dniéster',bounds:{x:-1750,y:-1450,w:3700,h:3100},cities,geography};
})();
