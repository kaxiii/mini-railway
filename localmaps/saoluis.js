/* São Luís y la isla de Upaon-Açu, interpretación ferroviaria esquemática. */
(() => {
  const rows = [
    ['São Luís',-420,-360], ['São José de Ribamar',540,-260], ['Paço do Lumiar',250,-260],
    ['Raposa',350,-650], ['Cidade Operária',-80,-80], ['Cohab',-110,-290],
    ['Cohama',-280,-390], ['Anil',-250,-250], ['Maiobão',160,-210],
    ['Turu',40,-470], ['Cohatrac',20,-310], ['Renascença',-470,-520],
    ['Calhau',-280,-630], ['Ponta d’Areia',-600,-560], ['Centro Histórico',-510,-310],
    ['São Francisco',-510,-440], ['Vinhais',-310,-450], ['Olho d’Água',-110,-690],
    ['Araçagy',140,-700], ['Ponta do Farol',-530,-550], ['Bequimão',-200,-420],
    ['Ipase',-210,-330], ['Forquilha',-120,-180], ['Angelim',-20,-250],
    ['João Paulo',-380,-230], ['Monte Castelo',-450,-190], ['Fátima',-380,-100],
    ['Coroadinho',-440,0], ['Bairro de Fátima',-310,-120], ['Vila Palmeira',-340,-10],
    ['Liberdade',-480,-230], ['Alemanha',-470,-100], ['João de Deus',-290,50],
    ['São Cristóvão',-160,120], ['Tirirical',-110,250], ['Jardim América',80,70],
    ['Cohabiano',-10,-360], ['Maiobinha',70,-120], ['Vila Luizão',70,-550],
    ['São Bernardo',-20,20], ['Vila Embratel',-600,80], ['Bacanga',-590,200],
    ['Anjo da Guarda',-690,120], ['Itaqui-Bacanga',-760,220], ['Maracanã',-350,450],
    ['Quebra Pote',-510,630], ['Pedrinhas',-150,560], ['Vila Maranhão',-520,420],
    ['Estiva',-340,730], ['Tajipuru',-80,700], ['Tibiri',20,560],
    ['Sítio Grande',300,420], ['Ribamar Centro',600,-170], ['Panaquatira',690,-40],
    ['Maioba',220,-80], ['Mojó',400,160], ['Pindoba',170,260], ['Porto Grande',60,390],
    ['Rosário',900,850], ['Bacabeira',700,700], ['Alcântara',-1310,-470],
    ['Aeropuerto Marechal Cunha Machado',-190,210,'airport'], ['Puerto de Itaqui',-790,120,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const river=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  const water='#c5e0e8',land='#f5f4ed',forest='#dce4d0';
  let geography=area([[-2300,-1500],[2100,-1500],[2100,1950],[-2300,1950]],water);
  geography+=area([[-870,-380],[-660,-590],[-440,-590],[-320,-710],[180,-710],[310,-840],[480,-840],[650,-670],[650,-480],[760,-370],[760,-60],[660,40],[660,350],[520,490],[520,750],[350,920],[-310,920],[-480,750],[-620,750],[-760,610],[-760,360],[-870,250]],land);
  geography+=area([[570,600],[2100,600],[2100,1950],[430,1950],[430,900],[570,760]],land);
  geography+=area([[-2300,-1500],[-1880,-1500],[-1600,-1220],[-1600,-900],[-1250,-900],[-1100,-750],[-1100,-350],[-1260,-190],[-1260,400],[-1400,540],[-1400,1000],[-1550,1150],[-1550,1950],[-2300,1950]],land);
  geography+=area([[-650,330],[-360,330],[-260,430],[-260,590],[-370,700],[-590,700],[-680,610],[-680,420]],forest);
  geography+=river([[-450,600],[-450,400],[-550,300],[-550,170],[-650,70],[-650,-70],[-570,-150]],20);
  geography+=river([[-100,730],[-100,560],[20,440],[20,300],[140,180],[140,-20],[250,-130]],16);
  geography+=river([[-300,50],[-300,-80],[-410,-190],[-410,-300],[-510,-400]],15);
  geography+=area([[-2150,1070],[-1780,1070],[-1630,1220],[-1630,1510],[-1770,1650],[-2150,1650]],forest);
  geography+=river([[-1900,1950],[-1900,1680],[-1760,1540],[-1760,1320],[-1600,1160],[-1600,950],[-1420,770],[-1420,550]],30);
  geography+=river([[-2250,1700],[-2050,1700],[-1930,1580],[-1760,1580]],18);
  geography+=river([[1540,1950],[1540,1700],[1370,1530],[1370,1280],[1190,1100],[1190,870],[1020,700]],28);
  geography+=label(-1840,1490,'RIO MEARIM','#648d9b',24)+label(-2130,1650,'RIO PINDARÉ','#648d9b',20)
    +label(1460,1580,'RIO ITAPECURU','#648d9b',24)+label(1050,740,'BAÍA DO ARRAIAL','#648d9b',22)
    +label(-1150,400,'BAÍA DE SÃO MARCOS','#648d9b',24)+label(1000,-250,'BAÍA DE SÃO JOSÉ','#648d9b',24)
    +label(0,1040,'ESTREITO DOS MOSQUITOS','#648d9b',19)+label(-650,430,'RIO BACANGA','#648d9b',19)
    +label(60,540,'RIO PACIÊNCIA','#648d9b',19)+label(-420,-760,'ILHA DE SÃO LUÍS');
  scenarios.saoluis={name:'São Luís',region:'América',country:'Brasil',flag:'🇧🇷',desc:'Upaon-Açu · São Marcos · São José',bounds:{x:-2300,y:-1500,w:4400,h:3450},cities,geography,coastalLayoutValidated:true};
})();
