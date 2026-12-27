/* Auckland / Tāmaki Makaurau: mapa ferroviario y geográfico esquemático. */
(() => {
  const rows = [
    ['Auckland', 70, 120], ['Manukau', 430, 760], ['Henderson', -680, 120],
    ['Albany', -130, -620], ['Papakura', 450, 1060], ['Takapuna', 210, -380],
    ['Newmarket', 140, 250], ['Onehunga', 40, 440], ['Ōtāhuhu', 250, 560],
    ['Pukekohe', 280, 1430], ['Devonport', 420, -300], ['Howick', 860, 410],
    ['Mount Eden', -10, 250], ['Ellerslie', 250, 330], ['Panmure', 500, 300],
    ['Glen Innes', 620, 200], ['Avondale', -430, 240], ['New Lynn', -520, 200],
    ['Glen Eden', -780, 260], ['Māngere', 130, 650], ['Ōtara', 520, 650],
    ['Botany Downs', 770, 520], ['Flat Bush', 690, 710], ['Takanini', 500, 930],
    ['Warkworth', -400, -1450], ['Orewa', -50, -1090], ['Silverdale', -70, -950],
    ['Whangaparāoa', 370, -990], ['Browns Bay', 230, -700], ['Mairangi Bay', 210, -600],
    ['Milford', 200, -480], ['Birkenhead', -20, -330], ['Northcote', 90, -260],
    ['Glenfield', -170, -430], ['Hobsonville', -500, -360], ['Westgate', -660, -430],
    ['Kumeū', -960, -520], ['Huapai', -1060, -590], ['Riverhead', -800, -670],
    ['Helensville', -1300, -920], ['Swanson', -1040, -60], ['Massey', -760, -260],
    ['Te Atatū', -510, -70], ['Mount Albert', -230, 160], ['Kingsland', -120, 160],
    ['Parnell', 250, 150], ['Ōrākei', 430, 100], ['Meadowbank', 450, 210],
    ['Remuera', 300, 240], ['Greenlane', 240, 430], ['Penrose', 140, 470],
    ['Papatoetoe', 300, 700], ['Manurewa', 390, 870], ['Drury', 440, 1170],
    ['Waiuku', -300, 1370], ['Patumāhoe', 40, 1350], ['Pōkeno', 500, 1510],
    ['Beachlands', 1110, 340], ['Maraetai', 1290, 440], ['Ōneroa', 1220, -240],
    ['Ostend', 1410, -180], ['Onetangi', 1620, -200],
    ['Aeropuerto de Auckland', 40, 820, 'airport'], ['Puerto de Auckland', 180, 40, 'port']
  ];
  const ordinaryCount = rows.filter(row => !row[3]).length;
  const cities = rows.map(([name, x, y, special], i) => {
    const tier = Math.floor(i * 4 / ordinaryCount);
    const hub = !special && tier === 0;
    const level = special || hub ? 3 : Math.max(1, 4 - tier);
    return { name, x, y, p: i === 0 ? 180 : special === 'airport' ? 100 : special === 'port' ? 80 : hub ? 100 : 20 * level, q: [], level, hub, ...(special ? { special } : {}) };
  });
  function path(points, closed = false) {
    const expanded = [points[0]];
    for (let i = 1; i < points.length + (closed ? 1 : 0); i++) {
      const a = expanded[expanded.length - 1], b = points[i % points.length];
      const dx = b[0] - a[0], dy = b[1] - a[1], diagonal = Math.min(Math.abs(dx), Math.abs(dy));
      if (diagonal && Math.abs(dx) !== Math.abs(dy)) expanded.push([a[0] + Math.sign(dx) * diagonal, a[1] + Math.sign(dy) * diagonal]);
      expanded.push(b);
    }
    return expanded.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ') + (closed ? ' Z' : '');
  }
  const area = (points, color) => `<path d="${path(points, true)}" fill="${color}"/>`;
  const river = (points, width) => `<path d="${path(points)}" fill="none" stroke="#c5e0e8" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label = (x, y, text, color = '#71816a', size = 23) => `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  const water = '#c5e0e8', forest = '#dce4d0', mountain = '#c4d2b7', land = '#f5f4ed';
  let geography = area([[1700,-1700],[2100,-1700],[2100,700],[1700,700],[1550,550],[1500,350],[1600,250],[1600,30],[1450,-120],[1500,-350],[1700,-550]], water);
  geography += area([[-1400,-1450],[-900,-1450],[-800,-1350],[-800,-1050],[-950,-900],[-1150,-900],[-1400,-1150]], forest);
  geography += area([[-1650,-300],[-1250,-300],[-1050,-100],[-1050,250],[-1250,450],[-1550,450],[-1650,350]], forest);
  geography += area([[-1550,-200],[-1320,-200],[-1180,-60],[-1180,230],[-1320,370],[-1550,370]], mountain);
  geography += area([[950,700],[1500,700],[1680,880],[1680,1370],[1500,1550],[1100,1550],[950,1400]], forest);
  geography += area([[1200,850],[1510,850],[1600,940],[1600,1300],[1450,1450],[1200,1450],[1100,1350],[1100,950]], mountain);
  // Waitematā is an inlet opening east into the Hauraki Gulf.
  geography += area([[-460,-180],[-280,-180],[-220,-120],[0,-120],[80,-200],[450,-200],[560,-90],[850,-90],[980,-220],[1500,-220],[1700,-420],[1900,-420],[1900,10],[1700,10],[1540,170],[1130,170],[1000,40],[600,40],[520,-40],[110,-40],[30,40],[-180,40],[-300,-80],[-460,-80]], water);
  // Manukau opens to the west and is separated from Waitematā by the isthmus.
  geography += area([[-1700,520],[-1050,520],[-900,670],[-650,670],[-550,570],[-300,570],[-200,670],[-200,920],[-340,1060],[-650,1060],[-800,1210],[-1300,1210],[-1450,1060],[-1700,1060]], water);
  geography += area([[1120,-380],[1520,-380],[1600,-300],[1650,-300],[1720,-230],[1720,-120],[1630,-30],[1380,-30],[1300,-110],[1150,-110],[1070,-190],[1070,-330]], land);
  geography += area([[710,-650],[870,-650],[940,-580],[940,-460],[870,-390],[710,-390],[650,-450],[650,-590]], land);
  geography += area([[100,-540],[160,-540],[190,-510],[190,-450],[160,-420],[100,-420],[70,-450],[70,-510]], water);
  geography += river([[-1350,-1350],[-1200,-1350],[-1110,-1260],[-1110,-1080],[-1010,-980]], 16);
  geography += river([[550,1620],[550,1480],[650,1380],[800,1380],[900,1280],[1080,1280]], 18);
  geography += label(1100,-870,'GOLFO DE HAURAKI','#648d9b',28) + label(600,-130,'WAITEMATĀ','#648d9b',20)
    + label(-900,850,'PUERTO DE MANUKAU','#648d9b',22) + label(-1380,60,'CORDILLERA WAITĀKERE')
    + label(1350,1100,'CORDILLERA HŪNUA') + label(100,-555,'LAGO PUPUKE','#648d9b',18)
    + label(800,-680,'RANGITOTO') + label(1420,-410,'ISLA WAIHEKE') + label(700,1570,'RÍO WAIKATO','#648d9b',20);
  scenarios.auckland = { name: 'Auckland', desc: 'Waitematā · Manukau · Golfo de Hauraki', bounds: { x: -1800, y: -1700, w: 4000, h: 3400 }, cities, geography };
})();
