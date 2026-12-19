/* Metro Manila: bahía, Pasig, Marikina y Laguna de Bay. Mapa esquemático. */
(() => {
  const rows=[
    ['Manila',-500,0],['Quezon City',0,-400],['Caloocan',-470,-520],['Pasig',200,20],
    ['Makati',-220,160],['Taguig',100,340],['Pasay',-400,230],['Mandaluyong',-130,10],
    ['Marikina',420,-250],['Parañaque',-360,500],['Las Piñas',-410,700],['Muntinlupa',-150,850],
    ['Valenzuela',-520,-720],['Malabon',-620,-390],['Navotas',-760,-280],['San Juan',-90,-150],
    ['Antipolo',780,-170],['Cainta',550,0],['Taytay',620,160],['Rodriguez',550,-920],
    ['San Mateo',430,-700],['Meycauayan',-470,-950],['Bocaue',-400,-1190],['Santa Maria',-100,-1110],
    ['San Jose del Monte',200,-1090],['Marilao',-450,-1080],['Obando',-700,-750],['Malolos',-810,-1250],
    ['Cavite City',-900,600],['Bacoor',-650,760],['Imus',-580,920],['Dasmariñas',-510,1190],
    ['General Trias',-850,1110],['Kawit',-830,740],['Noveleta',-990,760],['Rosario',-1100,850],
    ['Biñan',-150,1140],['San Pedro',-200,1010],['Santa Rosa',-60,1270],['Cabuyao',120,1410],
    ['Angono',750,270],['Binangonan',930,350],['Teresa',1000,-60],
    ['Tanay',1240,210],['Baras',1150,80],['Morong',1130,270],['Cardona',1050,390],
    ['Pateros',70,210],['Ermita',-550,90],['Tondo',-590,-110],
    ['Sampaloc',-400,-100],['Santa Mesa',-310,-70],['Diliman',-20,-270],['Cubao',30,-160],
    ['Novaliches',-160,-700],['Fairview',60,-750],['Commonwealth',150,-600],['Batasan Hills',230,-520],
    ['Alabang',-250,700],['Sucat',-280,580],['BGC',20,160],
    ['Pasig Kapitolyo',100,50],['Merville',-280,380],
    ['Aeropuerto Ninoy Aquino',-340,330,'airport'],['Puerto de Manila',-650,20,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const river=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  const water='#c5e0e8',forest='#dce4d0',high='#c4d2b7';
  let geography=area([[-1500,-1450],[-1000,-1450],[-1000,-650],[-900,-550],[-900,-270],[-800,-170],[-800,100],[-900,200],[-900,470],[-1030,600],[-1120,600],[-1250,730],[-1250,1600],[-1500,1600]],water);
  geography+=area([[330,460],[470,460],[560,370],[850,370],[960,480],[1260,480],[1380,600],[1380,1300],[1270,1410],[380,1410],[250,1280],[250,1050],[150,950],[150,700],[260,590]],water);
  geography+=area([[100,-1030],[370,-1030],[470,-930],[470,-830],[390,-750],[180,-750],[100,-830]],water);
  geography+=area([[950,-1120],[1450,-1120],[1600,-970],[1600,-310],[1450,-160],[1200,-160],[950,-410]],forest);
  geography+=area([[1180,-1000],[1510,-1000],[1560,-950],[1560,-500],[1460,-400],[1290,-400],[1180,-510]],high);
  geography+=river([[330,520],[330,340],[230,240],[230,150],[120,40],[-50,40],[-150,-60],[-330,-60],[-440,50],[-700,50],[-800,-50]],26);
  geography+=river([[360,-800],[360,-560],[460,-460],[460,-250],[340,-130],[340,0],[230,110]],18);
  geography+=river([[-510,-1120],[-510,-850],[-620,-740],[-620,-510],[-720,-410],[-720,-170],[-800,-90]],13);
  geography+=label(-1170,-10,'BAHÍA DE MANILA','#648d9b',26)+label(850,900,'LAGUNA DE BAY','#648d9b',25)
    +label(-250,0,'RÍO PASIG','#648d9b',19)+label(500,-530,'RÍO MARIKINA','#648d9b',19)
    +label(260,-1060,'EMBALSE LA MESA','#648d9b',19)+label(1370,-840,'SIERRA MADRE');
  scenarios.manila={name:'Manila',region:'Sudeste asiático y Oceanía',country:'Filipinas',flag:'🇵🇭',desc:'Bahía de Manila · Pasig · Laguna de Bay',bounds:{x:-1500,y:-1450,w:3200,h:3000},cities,geography};
})();
