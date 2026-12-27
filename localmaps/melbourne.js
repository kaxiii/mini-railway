/* Melbourne y Port Phillip: interpretación ferroviaria esquemática. */
(() => {
  const rows=[
    ['Melbourne',0,0],['Geelong',-1100,700],['Dandenong',770,430],['Frankston',620,850],
    ['Sunshine',-410,20],['Footscray',-250,20],['Box Hill',470,-50],['Ringwood',730,-70],
    ['Werribee',-820,440],['Craigieburn',-230,-850],['Broadmeadows',-250,-540],['St Kilda',100,220],
    ['Richmond',140,10],['South Yarra',180,110],['Docklands',-100,30],['North Melbourne',-100,-100],
    ['Carlton',40,-120],['Fitzroy',130,-100],['Collingwood',200,-90],['Brunswick',-50,-260],
    ['Coburg',-60,-390],['Preston',160,-380],['Northcote',160,-260],['Heidelberg',350,-320],
    ['Doncaster',540,-260],['Templestowe',610,-340],['Ivanhoe',300,-250],['Kew',280,-110],
    ['Hawthorn',300,10],['Camberwell',390,60],['Glen Waverley',560,210],['Chadstone',430,210],
    ['Oakleigh',490,290],['Clayton',590,330],['Springvale',690,360],['Noble Park',730,510],
    ['Berwick',1040,480],['Pakenham',1330,490],['Cranbourne',960,690],['Fountain Gate',930,430],
    ['Croydon',900,-120],['Lilydale',1160,-170],['Mooroolbark',1010,-180],['Belgrave',1100,120],
    ['Ferntree Gully',930,180],['Rowville',830,280],['Knoxfield',810,170],['Eltham',690,-480],
    ['Greensborough',520,-500],['Epping',250,-710],['South Morang',400,-780],['Mernda',490,-980],
    ['Reservoir',170,-520],['Fawkner',-20,-570],['Essendon',-280,-280],['Moonee Ponds',-240,-190],
    ['Flemington',-200,-100],['Maribyrnong',-340,-180],['St Albans',-560,-150],['Keilor',-650,-300],
    ['Taylors Lakes',-720,-440],['Caroline Springs',-850,-190],['Melton',-1220,-240],['Sunbury',-900,-720],
    ['Hoppers Crossing',-710,360],['Point Cook',-630,430],['Laverton',-530,310],['Altona',-430,260],
    ['Williamstown',-270,230],['Newport',-300,140],['Yarraville',-330,70],['Port Melbourne',-60,180],
    ['Brighton',250,350],['Sandringham',340,420],['Moorabbin',450,470],['Mordialloc',480,620],
    ['Seaford',570,730],['Mornington',700,1060],['Rosebud',680,1320],['Sorrento',410,1450],
    ['Queenscliff',-770,1310],['Wyndham Vale',-1010,420],['Lara',-1120,480],
    ['Aeropuerto de Melbourne',-560,-650,'airport'],['Puerto de Melbourne',-160,130,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const river=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  let geography=area([[-470,330],[-340,330],[-260,250],[-100,250],[10,360],[170,360],[260,450],[260,650],[360,750],[360,1050],[240,1170],[240,1370],[300,1430],[300,1550],[-730,1550],[-730,1390],[-650,1310],[-650,1130],[-800,980],[-800,790],[-690,680],[-690,550]],'#c5e0e8');
  geography+=area([[980,-1000],[1510,-1000],[1600,-910],[1600,-430],[1450,-280],[1200,-280],[980,-500]],'#dce4d0');
  geography+=area([[1080,-900],[1450,-900],[1510,-840],[1510,-540],[1410,-440],[1240,-440],[1080,-600]],'#c4d2b7');
  geography+=area([[900,-20],[1260,-20],[1380,100],[1380,310],[1260,430],[1080,430],[900,250]],'#dce4d0');
  geography+=area([[-1200,-1130],[-600,-1130],[-500,-1030],[-500,-900],[-620,-780],[-1020,-780],[-1200,-960]],'#dce4d0');
  geography+=river([[1320,-460],[1110,-460],[1010,-360],[840,-360],[740,-260],[570,-260],[440,-130],[290,-130],[190,-30],[30,-30],[-70,70],[-170,70],[-270,170]],22);
  geography+=river([[-450,-890],[-450,-630],[-360,-540],[-360,-330],[-260,-230],[-260,50],[-180,130]],16);
  geography+=river([[-1360,80],[-1150,80],[-1040,190],[-1040,350],[-930,460],[-930,610],[-820,720]],16);
  geography+=area([[1280,-430],[1410,-430],[1470,-370],[1470,-270],[1410,-210],[1280,-210],[1220,-270],[1220,-370]],'#c5e0e8');
  geography+=label(-260,930,'BAHÍA DE PORT PHILLIP','#648d9b',25)+label(600,-170,'RÍO YARRA','#648d9b',19)
    +label(-450,-410,'RÍO MARIBYRNONG','#648d9b',19)+label(-1250,350,'RÍO WERRIBEE','#648d9b',19)
    +label(1200,0,'CORDILLERA DANDENONG')+label(1320,-980,'CORDILLERA YARRA')+label(1350,-460,'EMBALSE DE UPPER YARRA','#648d9b',17);
  scenarios.melbourne={name:'Melbourne',region:'Sudeste asiático y Oceanía',country:'Australia',flag:'🇦🇺',desc:'Port Phillip · Yarra · Dandenong',bounds:{x:-1500,y:-1200,w:3200,h:2900},cities,geography};
})();
