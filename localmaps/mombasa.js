/* Mombasa: isla, estuarios y costa de Kenia; esquema no cartográfico. */
(() => {
  const rows = [
    ['Mombasa',100,80], ['Nyali',540,-260], ['Bamburi',640,-600], ['Likoni',160,480],
    ['Mtwapa',800,-1030], ['Changamwe',-380,-150], ['Kisauni',300,-390], ['Miritini',-850,-190],
    ['Mikindani',-610,-320], ['Shanzu',760,-820], ['Tudor',40,-120], ['Majengo',80,0],
    ['Makadara',180,60], ['Kizingo',120,200], ['Tononoka',10,60], ['Ganjoni',-40,160],
    ['Old Town',250,-30], ['Mkomani',630,-100], ['Kongowea',430,-200], ['Kadzandani',370,-470],
    ['Mishomoroni',250,-560], ['Kiembeni',440,-690], ['Utange',550,-810], ['Bombolulu',500,-430],
    ['Mwandoni',690,-330], ['Maweni',740,-220], ['Frere Town',530,-150],
    ['Jomvu',-690,-180], ['Jomvu Kuu',-820,-70], ['Magongo',-450,-270], ['Port Reitz',-490,30],
    ['Chaani',-290,-90], ['Mazeras',-1180,-390], ['Mariakani',-1520,-580],
    ['Mikunguni',-940,-420], ['Kipevu',-250,120], ['Dongo Kundu',-340,560], ['Mtongwe',-80,540],
    ['Shelly Beach',220,680], ['Timbwani',10,720], ['Shika Adabu',-150,850], ['Bububu',-320,750],
    ['Mteza',-460,940], ['Kibundani',70,1050], ['Mtwapa Creek',760,-900],
    ['Mtepeni',620,-1130], ['Mtomondoni',530,-980], ['Kikambala',1020,-1270],
    ['Aeropuerto Moi',-750,10,'airport'], ['Puerto de Kilindini',-60,270,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const waterway=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  let geography=area([[1150,-1500],[1800,-1500],[1800,1300],[850,1300],[850,700],[760,610],[760,400],[850,310],[850,80],[960,-30],[960,-350],[1050,-440],[1050,-850],[1150,-950]],'#c5e0e8');
  geography+=area([[-1500,-1200],[-1000,-1200],[-850,-1050],[-850,-850],[-1000,-700],[-1300,-700],[-1500,-900]],'#dce4d0');
  geography+=waterway([[-1200,120],[-950,120],[-850,220],[-620,220],[-500,340],[-280,340],[-160,460],[300,460],[450,310],[850,310]],75);
  geography+=waterway([[-500,-600],[-300,-600],[-160,-460],[0,-460],[150,-310],[260,-310],[370,-200],[370,-50],[540,120],[740,120],[850,10]],68);
  geography+=waterway([[450,-1230],[570,-1230],[650,-1150],[650,-1020],[760,-910],[940,-910],[1050,-800]],45);
  geography+=label(1240,-350,'OCÉANO ÍNDICO','#648d9b',29)+label(-650,300,'PORT REITZ','#648d9b')
    +label(-20,-380,'ESTUARIO DE TUDOR','#648d9b',19)+label(730,-980,'MTWAPA CREEK','#648d9b',19)
    +label(-60,400,'KILINDINI','#648d9b',19)+label(-1120,-950,'COLINAS DE MAZERAS');
  scenarios.mombasa={name:'Mombasa',desc:'Isla de Mombasa · Tudor · Kilindini',bounds:{x:-1700,y:-1500,w:3600,h:2900},cities,geography};
})();
