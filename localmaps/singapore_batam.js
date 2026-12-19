/* Singapur–Batam: Singapur, sur de Johor y Batam. Geografía esquemática.
   Referencias: Autoridad Marítima de Singapur y BP Batam. */
(() => {
  const rows=[
    ['Singapur',120,-150],['Batam Centre',420,730],['Johor Bahru',-100,-1000],['Woodlands',-320,-520],
    ['Jurong East',-760,-260],['Tampines',760,-240],['Bedok',590,-190],['Yishun',-90,-480],
    ['Sengkang',410,-410],['Punggol',500,-510],['Clementi',-450,-180],['Bukit Batok',-660,-360],
    ['Choa Chu Kang',-690,-480],['Ang Mo Kio',80,-360],['Bishan',110,-260],['Toa Payoh',110,-200],
    ['Hougang',360,-300],['Serangoon',240,-260],['Geylang',350,-150],['Kallang',250,-110],
    ['Queenstown',-260,-140],['Bukit Merah',-100,-130],['Pasir Ris',830,-330],['Changi',980,-210],
    ['Sembawang',-10,-570],['Bukit Panjang',-510,-400],['Boon Lay',-900,-290],['Tuas',-1160,-230],
    ['Clementi West',-480,-110],['Bukit Timah',-300,-280],['Orchard',20,-140],['Marina Bay',160,-70],
    ['Sentosa',20,100],['Pulau Ubin',870,-500],['Seletar',220,-500],['Lim Chu Kang',-1030,-510],
    ['Tanjung Pagar',80,-50],['Jurong Island',-840,80],['Nagoya',110,670],['Batu Ampar',20,570],
    ['Sekupang',-280,730],['Nongsa',920,610],['Kabil',880,850],['Batu Aji',-170,1000],
    ['Sagulung',40,1080],['Tiban',-100,820],['Sungai Beduk',530,980],['Batam Kota',500,820],
    ['Bengkong',250,640],['Lubuk Baja',160,740],['Bengkong Sadai',350,600],['Teluk Tering',520,620],
    ['Tanjung Uncang',-280,1100],['Mukakuning',310,970],['Sambau',1030,720],['Duriangkang',710,1110],
    ['Masai',480,-1000],['Pasir Gudang',720,-960],['Skudai',-420,-1030],['Gelang Patah',-820,-1000],
    ['Aeropuerto Changi',920,-270,'airport'],['Aeropuerto Hang Nadim',760,740,'airport'],
    ['Puerto de Singapur',-180,-50,'port'],['Puerto de Batam',520,700,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(points,color)=>`<path d="${path(points,true)}" fill="${color}"/>`;
  const label=(x,y,text,color='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  const water='#c5e0e8',land='#f5f4ed',forest='#dce4d0';
  let geography=area([[-1500,-1300],[1450,-1300],[1450,1400],[-1500,1400]],water);
  geography+=area([[-1500,-1300],[1450,-1300],[1450,-860],[-1500,-860]],land);
  geography+=area([[-1290,-580],[-1120,-750],[-790,-750],[-690,-650],[-340,-650],[-240,-750],[570,-750],[660,-660],[910,-660],[1070,-500],[1070,-160],[910,0],[650,0],[530,120],[100,120],[-20,0],[-400,0],[-500,100],[-1050,100],[-1290,-140]],land);
  geography+=area([[-930,30],[-750,30],[-710,70],[-710,130],[-760,180],[-940,180],[-980,140],[-980,80]],land);
  geography+=area([[-80,50],[100,50],[150,100],[150,150],[100,200],[-80,200],[-130,150],[-130,100]],land);
  geography+=area([[790,-570],[950,-570],[1010,-510],[1010,-440],[950,-380],[790,-380],[740,-430],[740,-520]],land);
  geography+=area([[-420,510],[-280,370],[90,370],[210,490],[620,490],[730,380],[960,380],[1120,540],[1120,800],[1030,890],[1030,1120],[900,1250],[550,1250],[430,1370],[100,1370],[-30,1240],[-250,1240],[-420,1070]],land);
  geography+=area([[-380,-590],[-190,-590],[-130,-530],[-130,-460],[-190,-400],[-380,-400],[-440,-460],[-440,-530]],forest);
  geography+=area([[550,890],[730,890],[800,960],[800,1120],[700,1220],[570,1220],[510,1160],[510,960]],forest);
  geography+=label(100,300,'ESTRECHO DE SINGAPUR','#648d9b',25)+label(60,-800,'ESTRECHO DE JOHOR','#648d9b',19)
    +label(450,1320,'BATAM')+label(-20,-690,'SINGAPUR')+label(-50,-1160,'JOHOR · MALASIA')
    +label(950,520,'NONGSA')+label(-250,1150,'ISLAS RIAU');
  scenarios.singapore_batam={name:'Singapur–Batam',region:'Sudeste asiático y Oceanía',country:'Singapur, Indonesia y Malasia',flag:'🇸🇬 🇮🇩 🇲🇾',desc:'Estrecho de Singapur · Johor · Batam',bounds:{x:-1500,y:-1300,w:2950,h:2700},cities,geography,coastalLayoutValidated:true};
})();
