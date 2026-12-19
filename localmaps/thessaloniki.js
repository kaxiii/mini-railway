/* Salónica y Macedonia central: representación ferroviaria esquemática. */
(() => {
  const rows=[
    ['Salónica',80,40],['Kalamaria',290,190],['Evosmos',-180,-70],['Neapoli',-20,-120],
    ['Stavroupoli',-250,-170],['Pylaia',350,0],['Thermi',500,230],['Kordelio',-310,10],
    ['Ampelokipoi',-110,-30],['Sykies',30,-170],['Peraia',350,480],['Oreokastro',-380,-370],
    ['Chortiatis',650,-260],['Panorama',500,-40],['Triandria',170,-60],['Toumba',200,20],
    ['Ano Poli',70,-80],['Menemeni',-250,70],['Diavata',-470,-80],['Sindos',-640,60],
    ['Chalastra',-900,210],['Kymina',-1050,350],['Malakara',-1120,450],['Epanomi',500,800],
    ['Neoi Epivates',390,600],['Agia Triada',400,700],['Mikra',500,420],['Tagarades',660,430],
    ['Vasilika',900,270],['Lakkia',1030,430],['Plagiari',730,620],['Nea Michaniona',420,880],
    ['Kavallari',490,-500],['Lagkadas',700,-740],['Liti',200,-500],['Asvestochori',400,-270],
    ['Exochi',530,-330],['Retziki',170,-350],['Pefka',100,-280],['Efkarpia',-150,-310],
    ['Polichni',-170,-210],['Agios Athanasios',-780,-210],['Gefyra',-1040,-280],
    ['Koufalia',-1330,-530],['Giannitsa',-1510,-330],['Alexandreia',-1390,380],['Katerini',-1170,1120],
    ['Nea Moudania',1110,1130],['Nea Kallikrateia',830,960],['Sochos',1180,-900],['Assiros',470,-950],
    ['Langyna',480,-440],['Nea Apollonia',1280,-230],['Stavros',1620,-300],['Asprovalta',1770,-380],
    ['Aeropuerto de Salónica',400,350,'airport'],['Puerto de Salónica',-100,90,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const river=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  const water='#c5e0e8',forest='#dce4d0',high='#c4d2b7';
  let geography=area([[-980,600],[-980,490],[-930,440],[-710,360],[-590,240],[-370,240],[-260,130],[-70,130],[40,240],[180,240],[300,360],[300,660],[190,770],[190,960],[330,1100],[330,1650],[-980,1650]],water);
  geography+=area([[380,-690],[850,-690],[960,-580],[960,-420],[830,-290],[510,-290],[380,-420]],forest);
  geography+=area([[370,-370],[680,-370],[750,-300],[750,-160],[660,-70],[450,-70],[370,-150]],forest);
  geography+=area([[490,-300],[650,-300],[710,-240],[710,-160],[640,-90],[510,-90],[460,-140],[460,-250]],high);
  geography+=area([[-1480,-1000],[-1030,-1000],[-900,-870],[-900,-660],[-1050,-510],[-1320,-510],[-1480,-670]],forest);
  geography+=area([[570,-500],[860,-500],[930,-430],[930,-340],[850,-260],[620,-260],[570,-310]],water);
  geography+=area([[1070,-570],[1430,-570],[1520,-480],[1520,-370],[1440,-290],[1110,-290],[1040,-360],[1040,-500]],water);
  geography+=river([[-1250,-1110],[-1250,-820],[-1150,-720],[-1150,-410],[-1050,-310],[-1050,-60],[-950,40],[-950,300],[-1050,400],[-940,550]],24);
  geography+=river([[-470,-800],[-470,-620],[-380,-530],[-380,-340],[-290,-250],[-290,-40],[-400,70],[-400,180],[-510,290]],15);
  geography+=label(-850,950,'GOLFO TERMÁICO','#648d9b',27)+label(-1170,-580,'RÍO AXIOS','#648d9b',20)
    +label(-460,-470,'RÍO GALLIKÓS','#648d9b',19)+label(750,-540,'LAGO KORONEIA','#648d9b',20)
    +label(1260,-610,'LAGO VOLVI','#648d9b',20)+label(600,-400,'MONTE CHORTIATIS');
  scenarios.thessaloniki={name:'Salónica',region:'Europa oriental',country:'Grecia',flag:'🇬🇷',desc:'Golfo Termáico · Axios · Koroneia',bounds:{x:-1800,y:-1200,w:3800,h:2800},cities,geography};
})();
