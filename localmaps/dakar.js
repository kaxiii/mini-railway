/* Dakar y la península de Cap-Vert. Interpretación ferroviaria esquemática.
   Referencias: Misión de Senegal ante la ONU y cartografía Dakar–Rufisque. */
(() => {
  const rows = [
    ['Dakar',-650,260],['Pikine',0,80],['Guédiawaye',90,-170],['Rufisque',650,240],
    ['Parcelles Assainies',-310,-180],['Yoff',-770,-270],['Ouakam',-970,-80],['Mermoz',-850,30],
    ['Dakar-Plateau',-570,340],['Médina',-650,120],['Fann',-810,130],['Point E',-710,60],
    ['Grand Dakar',-500,50],['Hann',-280,130],['Biscuiterie',-400,70],['Colobane',-520,160],
    ['Gueule Tapée',-750,230],['Fass',-630,200],['Sicap Liberté',-570,-20],['Sacré-Cœur',-690,-80],
    ['Dieuppeul',-440,-80],['HLM',-360,30],['Patte d’Oie',-250,-100],['Cambérène',-80,-220],
    ['Ngor',-1080,-200],['Les Almadies',-1170,-130],['Virage',-890,-200],['Ouest-Foire',-600,-220],
    ['Grand Yoff',-430,-200],['Golf Sud',0,-110],['Médina Gounass',100,-50],['Dalifort',-100,60],
    ['Thiaroye',210,110],['Thiaroye Gare',220,30],['Yeumbeul',280,-120],['Keur Massar',510,-160],
    ['Malika',420,-280],['Tivaouane Peulh',650,-280],['Jaxaay',560,-50],['Mbao',370,190],
    ['Petit Mbao',290,170],['Hann Maristes',-210,50],['Diamaguène',170,30],['Diamniadio',1040,170],
    ['Sébikotane',1300,130],['Bargny',830,290],['Sendou',970,330],['Yène',1260,350],
    ['Lac Rose',1130,-300],['Sangalkam',760,-190],['Niaga',820,-70],['Bambilor',1040,-140],
    ['Gorée',-300,790],['Île de Ngor',-1120,-350],
    ['Aéroport Blaise Diagne',1250,20,'airport'],['Port de Dakar',-530,270,'port']
  ];
  const ordinary=rows.filter(row=>!row[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/ordinary),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(points,color)=>`<path d="${path(points,true)}" fill="${color}"/>`;
  const label=(x,y,text,color='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  const water='#c5e0e8',land='#f5f4ed',forest='#dce4d0';
  let geography=area([[-1600,-1100],[1600,-1100],[1600,1100],[-1600,1100]],water);
  geography+=area([[-1300,-220],[-1120,-400],[-1120,-470],[-1030,-560],[-780,-560],[-650,-430],[-250,-430],[-100,-580],[1600,-580],[1600,500],[410,500],[300,610],[-150,610],[-240,520],[-520,520],[-600,440],[-880,440],[-1050,270],[-1200,270],[-1300,170]],land);
  geography+=area([[-390,730],[-220,730],[-170,780],[-170,850],[-230,910],[-390,910],[-440,860],[-440,780]],land);
  geography+=area([[-1200,-400],[-1070,-400],[-1040,-370],[-1040,-300],[-1080,-260],[-1190,-260],[-1230,-300],[-1230,-370]],land);
  geography+=area([[870,-410],[1030,-410],[1080,-360],[1080,-290],[1030,-240],[870,-240],[820,-290],[820,-360]],water);
  geography+=area([[1100,-480],[1500,-480],[1550,-430],[1550,-300],[1480,-230],[1220,-230],[1100,-350]],forest);
  geography+=label(-1260,650,'OCÉAN ATLANTIQUE','#648d9b',28)+label(-750,-610,'PRESQU’ÎLE DU CAP-VERT')
    +label(950,-440,'LAC ROSE','#648d9b',20)+label(-300,960,'ÎLE DE GORÉE','#648d9b',20)
    +label(1300,-530,'NIAYES');
  scenarios.dakar={name:'Dakar',region:'África',country:'Senegal',flag:'🇸🇳',desc:'Cap-Vert · Lac Rose · Gorée',bounds:{x:-1600,y:-1100,w:3200,h:2200},cities,geography,coastalLayoutValidated:true};
})();
