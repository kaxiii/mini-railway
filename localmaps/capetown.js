/* Ciudad del Cabo: península, bahías y relieve. Representación esquemática. */
(() => {
  const rows = [
    ['Ciudad del Cabo',0,0],['Stellenbosch',1000,-60],['Paarl',1300,-500],['Bellville',510,-230],
    ['Somerset West',920,450],['Khayelitsha',590,300],['Mitchells Plain',420,420],['Claremont',160,200],
    ['Wynberg',180,310],['Muizenberg',-60,660],['Fish Hoek',-120,940],['Simon’s Town',-150,1120],
    ['Sea Point',-240,30],['Green Point',-120,-50],['Woodstock',110,-30],['Observatory',180,20],
    ['Rondebosch',210,110],['Newlands',190,170],['Kenilworth',220,260],['Constantia',30,370],
    ['Hout Bay',-300,420],['Camps Bay',-320,150],['Llandudno',-350,330],['Noordhoek',-270,820],
    ['Kommetjie',-360,900],['Scarborough',-350,1120],['Cape Point',-280,1370],['Ocean View',-290,990],
    ['Tokai',20,500],['Lakeside',20,580],['Retreat',140,500],['Plumstead',170,400],
    ['Diep River',130,460],['Grassy Park',270,500],['Athlone',330,120],['Lansdowne',310,250],
    ['Pinelands',300,-30],['Goodwood',420,-110],['Parow',440,-210],['Elsies River',380,-290],
    ['Kuils River',700,-30],['Brackenfell',790,-230],['Durbanville',650,-460],['Kraaifontein',880,-390],
    ['Kensington',160,-130],['Milnerton',30,-260],['Bloubergstrand',-120,-570],['Table View',-20,-470],
    ['Parklands',10,-610],['Melkbosstrand',-120,-850],['Atlantis',0,-1100],['Mamre',90,-1270],
    ['Century City',170,-210],['Edgemead',300,-340],['Monte Vista',350,-400],['Delft',590,150],
    ['Belhar',550,50],['Bellville South',590,-140],['Macassar',790,350],['Strand',920,590],
    ['Gordon’s Bay',1110,660],['Grabouw',1540,610],['Sir Lowry’s Pass',1240,450],['Klapmuts',1050,-470],
    ['Wellington',1450,-670],['Franschhoek',1570,-130],['Eerste River',730,180],
    ['Blue Downs',630,220],['Philippi',350,340],['Nyanga',400,190],['Gugulethu',450,240],
    ['Kalk Bay',-30,810],['St James',-10,740],['Hout Bay Harbour',-330,500,'port'],
    ['Aeropuerto de Ciudad del Cabo',470,90,'airport'],['Puerto de Ciudad del Cabo',30,-90,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const river=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  const water='#c5e0e8',forest='#dce4d0',high='#c4d2b7';
  let geography=area([[-1500,-1500],[-250,-1500],[-250,-950],[-150,-850],[-150,-700],[-250,-600],[-250,-450],[-350,-350],[-350,-200],[-450,-100],[-450,100],[-500,150],[-500,400],[-550,450],[-550,750],[-500,800],[-500,1100],[-450,1150],[-450,1450],[-1500,1450]],water);
  geography+=area([[0,620],[100,620],[200,520],[470,520],[570,620],[570,900],[670,1000],[670,1500],[-1500,1500],[-1500,1450],[-40,1450],[-40,960],[0,920]],water);
  geography+=area([[-350,100],[-130,100],[-40,190],[-40,320],[-130,410],[-260,410],[-350,320]],forest);
  geography+=area([[-300,150],[-160,150],[-100,210],[-100,290],[-160,350],[-270,350],[-300,320]],high);
  geography+=area([[1100,-410],[1520,-410],[1670,-260],[1670,180],[1510,340],[1270,340],[1100,170]],forest);
  geography+=area([[1260,-290],[1510,-290],[1600,-200],[1600,110],[1500,210],[1340,210],[1260,130]],high);
  geography+=area([[1130,440],[1530,440],[1650,560],[1650,1000],[1490,1160],[1260,1160],[1130,1030]],forest);
  geography+=river([[830,-820],[830,-590],[700,-460],[700,-310],[560,-170],[560,-20],[420,120],[420,270],[310,380]],16);
  geography+=river([[1190,-500],[1190,-280],[1080,-170],[1080,10],[950,140],[950,280],[830,400]],15);
  geography+=area([[1300,590],[1450,590],[1510,650],[1510,740],[1450,800],[1300,800],[1240,740],[1240,650]],water);
  geography+=label(-870,-460,'OCÉANO ATLÁNTICO','#648d9b',27)+label(-100,-300,'BAHÍA DE LA MESA','#648d9b',19)
    +label(260,1050,'FALSE BAY','#648d9b',25)+label(-230,90,'MONTAÑA DE LA MESA')
    +label(1390,-350,'MONTES DRAKENSTEIN')+label(1400,420,'HOTTENTOTS HOLLAND')
    +label(530,-200,'RÍO DIEP','#648d9b',18)+label(1120,130,'RÍO EERSTE','#648d9b',18)
    +label(1400,560,'EMBALSE STEENBRAS','#648d9b',17);
  scenarios.capetown={name:'Ciudad del Cabo',region:'África',country:'Sudáfrica',flag:'🇿🇦',desc:'Montaña de la Mesa · False Bay · Cabo',bounds:{x:-1500,y:-1500,w:3300,h:3000},cities,geography};
})();
