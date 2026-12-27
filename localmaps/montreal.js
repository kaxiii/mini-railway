/* Montréal y su área metropolitana: representación esquemática del archipiélago. */
(() => {
  const rows=[
    ['Montréal',100,100],['Laval',-80,-400],['Longueuil',380,420],['Brossard',180,600],
    ['Terrebonne',720,-650],['Repentigny',1030,-420],['Saint-Jérôme',-300,-1150],['Saint-Laurent',-260,40],
    ['Dollard-des-Ormeaux',-600,-10],['Pointe-Claire',-630,200],['Dorval',-490,240],['Lachine',-290,280],
    ['LaSalle',-140,340],['Verdun',60,270],['Westmount',20,120],['Côte-Saint-Luc',-160,90],
    ['Mont-Royal',-100,-20],['Outremont',60,-10],['Plateau-Mont-Royal',170,10],['Rosemont',260,-60],
    ['Hochelaga-Maisonneuve',360,40],['Mercier',530,-50],['Anjou',570,-200],['Saint-Léonard',400,-200],
    ['Montréal-Nord',300,-300],['Ahuntsic',130,-250],['Cartierville',-120,-200],['Pierrefonds',-770,-80],
    ['Sainte-Geneviève',-910,-30],['Senneville',-1110,-30],['Sainte-Anne-de-Bellevue',-1100,100],
    ['Beaconsfield',-810,160],['Kirkland',-790,40],['Pointe-aux-Trembles',860,-240],['Montréal-Est',730,-150],
    ['Rivière-des-Prairies',660,-340],['Villeray',210,-180],['La Prairie',-30,760],['Saint-Lambert',260,440],
    ['Boucherville',650,380],['Varennes',900,250],['Sainte-Julie',960,490],['Saint-Bruno',700,690],
    ['Saint-Hubert',440,650],['Chambly',400,990],['Carignan',280,900],['Saint-Constant',-260,770],
    ['Candiac',-130,850],['Delson',-370,820],['Châteauguay',-640,700],['Vaudreuil-Dorion',-1330,100],
    ['Laval-des-Rapides',-40,-350],['Chomedey',-250,-400],['Sainte-Rose',-300,-600],['Auteuil',-50,-650],
    ['Mascouche',830,-730],['Blainville',-200,-850],['Boisbriand',-550,-730],['Deux-Montagnes',-910,-530],
    ['Sainte-Thérèse',-400,-780],['Île Bizard',-990,-240],['Île Sainte-Hélène',290,270],
    ['Aeropuerto Montréal-Trudeau',-440,150,'airport'],['Puerto de Montréal',410,170,'port']
  ];
  const count=rows.filter(r=>!r[3]).length;
  const cities=rows.map(([name,x,y,special],i)=>{const tier=Math.floor(i*4/count),hub=!special&&tier===0,level=special||hub?3:Math.max(1,4-tier);return {name,x,y,p:i===0?180:special==='airport'?100:special==='port'?80:hub?100:20*level,q:[],level,hub,...(special?{special}:{})};});
  function path(points,closed=false){const list=[points[0]];for(let i=1;i<points.length+(closed?1:0);i++){const a=list.at(-1),b=points[i%points.length],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.abs(dx),Math.abs(dy));if(d&&Math.abs(dx)!==Math.abs(dy))list.push([a[0]+Math.sign(dx)*d,a[1]+Math.sign(dy)*d]);list.push(b);}return list.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ')+(closed?' Z':'');}
  const area=(p,c)=>`<path d="${path(p,true)}" fill="${c}"/>`;
  const river=(p,w)=>`<path d="${path(p)}" fill="none" stroke="#c5e0e8" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,n,c='#71816a',size=22)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" pointer-events="none">${n}</text>`;
  let geography=area([[-1450,-1200],[-900,-1200],[-800,-1100],[-800,-970],[-950,-820],[-1250,-820],[-1450,-1020]],'#dce4d0');
  geography+=area([[30,-120],[190,-120],[240,-70],[240,10],[180,70],[80,70],[30,20]],'#dce4d0');
  geography+=river([[-1600,320],[-1300,320],[-1150,470],[-850,470],[-700,620],[-350,620],[-200,470],[40,470],[180,330],[410,330],[530,210],[780,210],[930,60],[1250,60],[1450,-140]],90);
  geography+=river([[-1450,-450],[-1130,-450],[-1000,-320],[-720,-320],[-600,-200],[-320,-200],[-200,-80],[60,-80],[200,-220],[440,-220],[560,-340],[850,-340],[1020,-510],[1300,-510]],58);
  geography+=river([[-1300,-900],[-1130,-900],[-1020,-790],[-1020,-590],[-930,-500]],30);
  geography+=label(450,300,'SAINT-LAURENT','#648d9b')+label(-340,-250,'RIVIÈRE DES PRAIRIES','#648d9b',19)+label(100,-130,'MONT ROYAL')+label(-1090,-990,'LAURENTIDES');
  scenarios.montreal={name:'Montréal',desc:'Saint-Laurent · Laval · Mont Royal',bounds:{x:-1650,y:-1400,w:3300,h:2600},cities,geography};
})();
