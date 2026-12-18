/* Honolulu: isla completa de Oʻahu. Geografía esquemática. */
(() => {
  const rows = [
    ['Honolulu',350,500],['Pearl City',-130,390],['Kailua',740,130],['Kāneʻohe',620,-120],
    ['Waipahu',-360,380],['Kapolei',-820,520],['ʻEwa Beach',-520,650],['Mililani',-350,-20],
    ['Wahiawā',-420,-260],['Waikīkī',470,600],['Haleʻiwa',-680,-780],['Kahuku',340,-930],
    ['Lāʻie',690,-700],['Waiʻanae',-1180,-30],['Mākaha',-1280,-220],['Nānākuli',-1140,230],
    ['Makakilo',-830,350],['ʻAiea',50,320],['Hālawa',160,370],['Moanalua',230,390],
    ['Kalihi',260,480],['Kakaʻako',380,540],['Kaimukī',580,530],['Kahala',710,520],
    ['Hawaiʻi Kai',980,390],['Waimānalo',1000,130],['Hauʻula',800,-540],['Punaluʻu',770,-430],
    ['Kaʻaʻawa',820,-310],['Kualoa',830,-200],['ʻĀhuimanu',730,-100],['Kahaluʻu',660,-220],
    ['ʻĀina Haina',850,480],['Kuliʻouʻou',920,440],['Maunawili',820,220],['Kāneʻohe Bay',740,-20],
    ['Kailua Beach',850,80],['Enchanted Lake',890,170],['Mōʻiliʻili',460,480],['Mānoa',470,350],
    ['Makiki',380,400],['Nuʻuanu',300,300],['Salt Lake',150,450],['Hickam',80,520],
    ['ʻEwa Villages',-600,480],['Waipiʻo',-320,240],['Waikele',-430,300],['Royal Kunia',-550,300],
    ['Kunia',-650,80],['Whitmore Village',-490,-380],['Waialua',-740,-680],['Mokulēʻia',-920,-670],
    ['Pūpūkea',-400,-850],['Waimea',-500,-820],['Sunset Beach',-180,-930],['Kawela Bay',180,-980],
    ['Kahaluʻu Beach',710,-300],['Waiāhole',760,-250],['ʻĀiea Heights',40,200],['Kalihi Valley',190,300],
    ['Aeropuerto de Honolulu',120,540,'airport'],['Puerto de Honolulu',300,570,'port']
  ];
  const count=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/count),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  const water='#c5e0e8',land='#f5f4ed',forest='#dce4d0',high='#c4d2b7';
  let geography=area([[-1800,-1400],[1600,-1400],[1600,1100],[-1800,1100]],water);
  geography+=area([[-1500,-360],[-1300,-560],[-1050,-560],[-850,-760],[-500,-900],[-260,-1140],[250,-1140],[450,-940],[650,-940],[850,-740],[950,-480],[1100,-330],[1100,-80],[1200,20],[1200,200],[1110,290],[1110,460],[920,650],[650,650],[500,800],[-950,800],[-1120,630],[-1120,390],[-1300,210],[-1300,0],[-1500,-200]],land);
  geography+=area([[-1170,-430],[-950,-650],[-700,-650],[-620,-570],[-620,-300],[-760,-160],[-760,70],[-900,210],[-1070,210],[-1170,110]],forest);
  geography+=area([[-1050,-420],[-920,-550],[-750,-550],[-720,-520],[-720,-320],[-820,-220],[-820,-60],[-920,40],[-1050,40]],high);
  geography+=area([[-330,-700],[-160,-870],[80,-870],[170,-780],[170,-580],[360,-390],[360,-210],[500,-70],[500,140],[650,290],[650,390],[520,390],[370,240],[370,80],[220,-70],[220,-260],[30,-450],[-120,-450],[-330,-660]],forest);
  geography+=area([[-150,-710],[-50,-810],[50,-810],[110,-750],[110,-580],[300,-390],[300,-220],[440,-80],[440,70],[530,160],[530,280],[470,280],[330,140],[330,-40],[180,-190],[180,-370],[-10,-560],[-150,-560]],high);
  geography+=area([[-350,430],[-220,430],[-170,480],[-170,550],[-110,610],[-110,720],[-290,720],[-290,630],[-350,570]],water);
  geography+=label(-940,-240,'CORDILLERA WAIʻANAE')+label(100,-480,'CORDILLERA KOʻOLAU')+label(-230,700,'PEARL HARBOR','#648d9b',20)+label(-1450,-900,'OCÉANO PACÍFICO','#648d9b',28)+label(800,720,'OʻAHU');
  scenarios.honolulu={name:'Honolulu · Oʻahu',desc:'Oʻahu · Pearl Harbor · Koʻolau · Waiʻanae',bounds:{x:-1800,y:-1400,w:3400,h:2500},cities,geography,coastalLayoutValidated:true};
})();
