/* Kinshasa–Brazzaville: ambas orillas del Congo y Pool Malebo. Mapa esquemático. */
(() => {
  const rows = [
    ['Kinshasa', 40, 260], ['Brazzaville', -80, -430], ['Mont-Ngafula', -470, 730],
    ['Masina', 720, 340], ['Nsele', 1110, 340], ['Kimbanseke', 920, 600],
    ['Matete', 400, 440], ['Limete', 340, 300], ['Lemba', 250, 560], ['Ngaliema', -470, 280],
    ['Gombe', -70, 180], ['Kintambo', -300, 210], ['Bandalungwa', -120, 330], ['Barumbu', 80, 190],
    ['Lingwala', -10, 290], ['Kinshasa commune', 60, 350], ['Kasa-Vubu', -80, 390],
    ['Ngiri-Ngiri', -110, 480], ['Kalamu', 50, 450], ['Bumbu', -160, 560], ['Selembao', -300, 550],
    ['Makala', -30, 570], ['Kisenso', 400, 660], ['Ngaba', 140, 540], ['Kikimi', 1000, 790],
    ['Mbanza-Lemba', 180, 680], ['Ndjili', 600, 510], ['Nsele centre', 1230, 430],
    ['Maluku', 1400, -450], ['Kingabwa', 470, 260], ['Kinsuka', -670, 280], ['Binza', -490, 400],
    ['Lukunga', -410, 500], ['Matadi-Kibala', -700, 820], ['Mitendi', -610, 1000],
    ['Kasangulu', -720, 1190], ['Kinkole', 1100, 300], ['Mikonga', 870, 390],
    ['Bandal', -230, 380], ['Camp Luka', -330, 330], ['Salongo', 230, 480],
    ['Bacongo', -220, -410], ['Makélékélé', -350, -520], ['Poto-Poto', 20, -470],
    ['Moungali', 120, -500], ['Ouenzé', 200, -610], ['Talangaï', 410, -700],
    ['Mfilou', -370, -730], ['Madibou', -540, -900], ['Djiri', 610, -920],
    ['Kintélé', 770, -720], ['Ngamakosso', 330, -840], ['Maya-Maya', -140, -600],
    ['Plateau des 15 ans', 310, -500], ['Mikalou', 120, -760], ['Massengo', 470, -850],
    ['Boukounda', -700, -610], ['Djoué', -620, -400], ['Nganga-Lingolo', -850, -870],
    ['Loua', -1040, -710], ['Île M’Bamou', 710, -80],
    ['Aeropuerto de N’djili', 800, 490, 'airport'], ['Aeropuerto Maya-Maya', -130, -690, 'airport'],
    ['Puerto de Kinshasa', 100, 160, 'port'], ['Puerto de Brazzaville', 90, -390, 'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(points,color)=>`<path d="${path(points,true)}" fill="${color}"/>`;
  const river=(points,width)=>`<path d="${path(points)}" fill="none" stroke="#c5e0e8" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,text,color='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  const water='#c5e0e8',land='#f5f4ed',forest='#dce4d0',high='#c4d2b7';
  let geography=area([[-1400,-1200],[-1000,-1200],[-850,-1050],[-850,-850],[-1010,-690],[-1250,-690],[-1400,-840]],forest);
  geography+=area([[1050,760],[1510,760],[1650,900],[1650,1350],[1120,1350],[1050,1280]],forest);
  geography+=area([[-1050,850],[-730,850],[-610,970],[-610,1260],[-720,1370],[-1050,1370],[-1150,1270],[-1150,950]],high);
  // El ensanchamiento oriental es el Pool Malebo; el Congo continúa hacia el oeste.
  geography+=area([[-1450,-30],[-1050,-30],[-950,-130],[-600,-130],[-500,-230],[-180,-230],[-50,-360],[250,-360],[370,-480],[950,-480],[1100,-330],[1450,-330],[1580,-200],[1580,10],[1450,140],[1190,140],[1070,260],[550,260],[440,150],[260,150],[160,50],[-80,50],[-180,150],[-510,150],[-610,250],[-930,250],[-1040,360],[-1450,360]],water);
  geography+=area([[380,-230],[500,-350],[900,-350],[1020,-230],[1020,-100],[900,20],[530,20],[380,-130]],land);
  geography+=river([[-1000,-1100],[-1000,-920],[-850,-770],[-850,-520],[-680,-350],[-680,-160]],16);
  geography+=river([[1500,1250],[1280,1250],[1160,1130],[1160,920],[1000,760],[1000,580]],18);
  geography+=label(760,-390,'POOL MALEBO','#648d9b',24)+label(-1000,90,'RÍO CONGO','#648d9b',25)
    +label(700,-270,'ISLA M’BAMOU','#648d9b',19)+label(-670,-980,'REPÚBLICA DEL CONGO')
    +label(1110,1130,'R. D. DEL CONGO')+label(-880,1180,'COLINAS DE MONT-NGAFULA');
  scenarios.kinshasa_brazzaville={name:'Kinshasa–Brazzaville',region:'África',country:'R. D. del Congo y República del Congo',flag:'🇨🇩 🇨🇬',desc:'Congo · Pool Malebo · Isla M’Bamou',bounds:{x:-1450,y:-1200,w:3100,h:2600},cities,geography,coastalLayoutValidated:true};
})();
