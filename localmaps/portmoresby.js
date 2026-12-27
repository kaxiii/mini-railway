/* Puerto Moresby: geografía ferroviaria esquemática de la costa y Sogeri. */
(() => {
  const rows = [
    ['Puerto Moresby',0,160],['Waigani',220,-120],['Gerehu',-100,-440],['Boroko',440,100],
    ['Gordons',420,-60],['Hohola',100,-80],['Koki',210,370],['Konedobu',-160,80],
    ['Hanuabada',-320,-40],['Badili',360,260],['Kaugere',420,410],['Sabama',550,420],
    ['Kila Kila',680,350],['Vabukori',760,500],['Gordons 5',540,-180],['Morata',130,-420],
    ['Tokarara',-20,-210],['Ensisi Valley',120,-260],['Rainbow Estate',-120,-320],
    ['June Valley',-230,-170],['Baruni',-550,-200],['Tatana',-530,100],['Napa Napa',-750,140],
    ['Roku',-930,270],['Gabutu',640,510],['Korobosea',490,250],['Saraga',650,150],
    ['Erima',640,-70],['8 Mile',940,-210],['9 Mile',1080,-340],['Bomana',1120,-560],
    ['Laloki',900,-900],['Sogeri',1500,-920],['Rouna',1280,-740],['Crystal Rapids',1510,-740],
    ['Idubada',-420,-280],['Poreporena',-280,-130],['Ela Beach',80,270],['Touaguba Hill',80,60],
    ['Paga Hill',-80,280],['Koitaki',1710,-1000],['Owers Corner',1900,-1160],
    ['Nokutababa',820,-710],['Madoguba',680,-600],['Moitaka',850,-430],['Bootless Bay',1190,410],
    ['Loloata',1510,580],['Motupore',1320,690],['Manubada',500,780],['Gemo',-650,600],
    ['Parlamento Nacional',250,-260],['Universidad de PNG',-20,-360],['Aeropuerto Jacksons',700,-190,'airport'],
    ['Puerto de Moresby',-200,230,'port']
  ];
  const count=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{
    const tier=Math.floor(i*4/count),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);
    return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};
  });
  function path(points,closed=false){
    const list=[points[0]];
    for(let i=1;i<points.length+(closed?1:0);i++){
      const a=list[list.length-1],b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));
      if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);
      list.push(b);
    }
    return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');
  }
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const river=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  const water='#c5e0e8',land='#f5f4ed',wood='#dce4d0',high='#c4d2b7';
  let geography=area([[-1400,320],[-1100,320],[-1020,400],[-810,400],[-750,340],[-580,340],[-460,460],[-280,460],[-160,340],[0,340],[100,440],[250,440],[350,540],[600,540],[720,660],[960,660],[1060,560],[1200,560],[1300,660],[2200,660],[2200,1300],[-1400,1300]],water);
  geography+=area([[-720,510],[-620,510],[-570,560],[-570,640],[-620,690],[-720,690],[-770,640],[-770,560]],land);
  geography+=area([[1270,610],[1360,610],[1410,660],[1410,730],[1360,780],[1270,780],[1220,730],[1220,660]],land);
  geography+=area([[1440,480],[1560,480],[1620,540],[1620,620],[1560,680],[1440,680],[1380,620],[1380,540]],land);
  geography+=area([[-1050,-1000],[-500,-1000],[-350,-850],[-350,-640],[-550,-440],[-850,-440],[-1050,-640]],wood);
  geography+=area([[650,-1300],[1450,-1300],[1600,-1150],[1600,-900],[1450,-750],[1050,-750],[900,-900],[650,-900]],wood);
  geography+=area([[1250,-1500],[2050,-1500],[2200,-1350],[2200,-650],[1950,-400],[1650,-400],[1550,-500],[1550,-900],[1350,-1100],[1250,-1100]],high);
  geography+=river([[1900,-1260],[1630,-1260],[1510,-1140],[1310,-1140],[1190,-1020],[1000,-1020],[900,-920],[900,-720],[790,-610],[790,-480],[640,-330],[640,-180]],22);
  geography+=area([[1670,-1410],[1910,-1410],[1980,-1340],[1980,-1250],[1880,-1150],[1720,-1150],[1630,-1240],[1630,-1370]],water);
  geography+=label(-560,510,'BAHÍA DE FAIRFAX','#648d9b')+label(1000,970,'MAR DEL CORAL','#648d9b',30)
    +label(1730,-1340,'EMBALSE DE SIRINUMU','#648d9b',19)+label(1120,-1090,'RÍO LALOKI','#648d9b',20)
    +label(1780,-620,'MESETA DE SOGERI')+label(-740,-740,'COLINAS DE IDUBADA')+label(1520,780,'ISLA LOLOATA','#648d9b',18);
  scenarios.portmoresby={name:'Puerto Moresby',desc:'Fairfax · Laloki · Sogeri',bounds:{x:-1400,y:-1550,w:3700,h:2900},cities,geography};
})();
