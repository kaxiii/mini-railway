/* Barranquilla y el bajo Magdalena: geografía ferroviaria esquemática. */
(() => {
  const rows = [
    ['Barranquilla',0,80], ['Soledad',220,500], ['Malambo',350,820], ['Puerto Colombia',-800,-400],
    ['Galapa',-560,560], ['Sabanalarga',-600,1290], ['Baranoa',-400,980], ['Sabanagrande',560,1070],
    ['Centro',90,110], ['El Prado',-100,-100], ['Riomar',-130,-350], ['Alto Prado',-60,-200],
    ['Las Flores',300,-560], ['La Playa',-440,-450], ['Siape',260,-370], ['La Loma',210,10],
    ['Barranquillita',220,160], ['Boston',-40,20], ['El Recreo',-180,-70], ['La Concepción',-260,-200],
    ['Las Delicias',-200,80], ['Ciudad Jardín',-310,-70], ['Los Alpes',-330,-190], ['Villa Santos',-310,-310],
    ['Villa Carolina',-220,-400], ['Villa Campestre',-510,-320], ['Villa Country',-100,-290], ['Las Mercedes',-380,20],
    ['La Paz',-360,200], ['El Bosque',-260,300], ['La Victoria',-140,260], ['La Chinita',100,300],
    ['Rebolo',140,230], ['San Roque',20,200], ['La Unión',-20,280], ['Ciudadela 20 de Julio',-170,420],
    ['Siete de Abril',-430,330], ['El Pueblo',-440,180], ['La Manga',-430,460], ['Carrizal',-270,480],
    ['La Pradera',-560,250], ['Los Olivos',-530,70], ['Juan Mina',-930,300], ['Salgar',-860,-540],
    ['Sabanilla',-690,-550], ['Pradomar',-930,-460], ['Miramar',-450,-200], ['Tubará',-1240,260],
    ['Palmar de Varela',650,1270], ['Santo Tomás',600,1170], ['Polonuevo',-110,1220], ['Ponedera',850,1320],
    ['Puerto Mocho',180,-650], ['Bocas de Ceniza',460,-700], ['Sitionuevo',860,120],
    ['Remolino',1090,280], ['Palermo',650,260], ['El Salado',-300,690],
    ['Aeropuerto Ernesto Cortissoz',60,640,'airport'], ['Puerto de Barranquilla',300,50,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(points,color)=>`<path d="${path(points,true)}" fill="${color}"/>`;
  const river=(points,width)=>`<path d="${path(points)}" fill="none" stroke="#c5e0e8" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,text,color='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  const water='#c5e0e8',forest='#dce4d0';
  let geography=area([[-1450,-1250],[1450,-1250],[1450,-1040],[1250,-1040],[1110,-900],[850,-900],[750,-800],[450,-800],[350,-700],[100,-700],[0,-800],[-300,-800],[-450,-950],[-900,-950],[-1040,-810],[-1450,-810]],water);
  geography+=area([[-380,-720],[-130,-720],[-60,-650],[40,-650],[90,-600],[90,-530],[20,-460],[-240,-460],[-310,-530],[-380,-530]],water);
  geography+=area([[-1150,-50],[-770,-50],[-660,60],[-660,200],[-770,310],[-1030,310],[-1150,190]],forest);
  geography+=river([[820,1450],[820,1200],[710,1090],[710,870],[600,760],[600,510],[490,400],[490,160],[390,60],[390,-180],[490,-280],[490,-500],[410,-580],[410,-850],[500,-940]],75);
  geography+=river([[1250,-650],[1080,-650],[970,-540],[820,-540],[720,-440],[490,-440]],20);
  geography+=label(0,-1050,'MAR CARIBE','#648d9b',29)
    +label(-140,-760,'CIÉNAGA DE MALLORQUÍN','#648d9b',20)
    +label(620,560,'RÍO MAGDALENA','#648d9b')
    +label(-940,10,'COLINAS DE TUBARÁ')
    +label(1000,-570,'ISLA DE SALAMANCA','#648d9b',19);
  scenarios.barranquilla={name:'Barranquilla',region:'América',country:'Colombia',flag:'🇨🇴',desc:'Magdalena · Mallorquín · Caribe',bounds:{x:-1450,y:-1250,w:2900,h:2750},cities,geography};
})();
