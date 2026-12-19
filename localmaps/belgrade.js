/* Belgrado: área metropolitana, Danubio y Sava. Mapa esquemático. */
(() => {
  const rows = [
    ['Belgrado', 180, 130], ['Novi Beograd', -310, 110], ['Zemun', -580, -180],
    ['Pančevo', 1000, -450], ['Surčin', -950, 240], ['Obrenovac', -1250, 900],
    ['Grocka', 1290, 500], ['Mladenovac', 910, 1330], ['Lazarevac', -740, 1280],
    ['Stari Grad', 120, 10], ['Vračar', 300, 180], ['Savski Venac', 110, 260],
    ['Zvezdara', 470, 160], ['Voždovac', 350, 370], ['Čukarica', -140, 400],
    ['Rakovica', 30, 610], ['Palilula', 520, -20], ['Borča', 320, -460],
    ['Ovča', 590, -570], ['Krnjača', 320, -270], ['Kotež', 470, -400],
    ['Altina', -690, -310], ['Batajnica', -1070, -470], ['Zemun Polje', -850, -320],
    ['Bežanija', -570, 160], ['Ledine', -720, 280], ['Dobanovci', -1140, 70],
    ['Jakovo', -990, 420], ['Boljevci', -1100, 580], ['Ostružnica', -730, 620],
    ['Železnik', -490, 570], ['Sremčica', -530, 780], ['Umka', -950, 800],
    ['Banovo Brdo', -170, 300], ['Žarkovo', -190, 500], ['Cerak', -70, 480],
    ['Košutnjak', 40, 440], ['Topčider', 100, 370], ['Dedinje', 220, 320],
    ['Banjica', 250, 470], ['Jajinci', 280, 620], ['Resnik', 100, 760],
    ['Ripanj', 310, 1040], ['Beli Potok', 500, 720], ['Sopot', 650, 1140],
    ['Barajevo', -230, 1010], ['Vrčin', 730, 770], ['Leštane', 840, 410],
    ['Kaluđerica', 740, 300], ['Vinča', 1020, 300], ['Boleč', 990, 450],
    ['Mirijevo', 620, 160], ['Karaburma', 540, -120], ['Dorćol', 190, -20],
    ['Stari Banovci', -1190, -680], ['Nova Pazova', -1310, -800],
    ['Opovo', 450, -1070], ['Jabuka', 900, -820],
    ['Aeropuerto Nikola Tesla', -760, 150, 'airport'], ['Puerto de Belgrado', 350, -120, 'port']
  ];
  const ordinaryCount = rows.filter(row => !row[3]).length;
  const cities = rows.map(([name, x, y, special], index) => {
    const tier = Math.floor(index * 4 / ordinaryCount);
    const hub = !special && tier === 0;
    const level = special || hub ? 3 : Math.max(1, 4 - tier);
    return {
      name, x, y,
      p: index === 0 ? 180 : special === 'airport' ? 100 : special === 'port' ? 80 : hub ? 100 : 20 * level,
      q: [], level, hub, ...(special ? { special } : {})
    };
  });

  function path(points, closed = false) {
    const expanded = [points[0]];
    for (let i = 1; i < points.length + (closed ? 1 : 0); i++) {
      const a = expanded.at(-1), b = points[i % points.length];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const diagonal = Math.min(Math.abs(dx), Math.abs(dy));
      if (diagonal && Math.abs(dx) !== Math.abs(dy)) {
        expanded.push([a[0] + Math.sign(dx) * diagonal, a[1] + Math.sign(dy) * diagonal]);
      }
      expanded.push(b);
    }
    return expanded.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ') + (closed ? ' Z' : '');
  }
  const area = (points, color) => `<path d="${path(points, true)}" fill="${color}"/>`;
  const river = (points, width) => `<path d="${path(points)}" fill="none" stroke="#c5e0e8" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label = (x, y, text, color = '#71816a', size = 22) => `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  const water = '#c5e0e8', forest = '#dce4d0', high = '#c4d2b7';

  let geography = area([[350, 900], [620, 900], [750, 1030], [750, 1150], [650, 1250], [470, 1250], [350, 1130]], forest);
  geography += area([[450, 960], [590, 960], [680, 1050], [680, 1130], [610, 1200], [500, 1200], [450, 1150]], high);
  geography += area([[-350, 430], [-130, 430], [-70, 490], [-70, 590], [-160, 680], [-300, 680], [-350, 630]], forest);
  // El Danubio recibe al Sava junto al centro de Belgrado.
  geography += river([[-1450, -500], [-1100, -500], [-990, -390], [-800, -390], [-670, -260], [-510, -260], [-380, -130], [-180, -130], [-80, -230], [90, -230], [210, -110], [420, -110], [570, 40], [800, 40], [950, 190], [1500, 190]], 54);
  geography += river([[-1450, 700], [-1100, 700], [-950, 550], [-790, 550], [-650, 410], [-490, 410], [-340, 260], [-180, 260], [-70, 150], [-70, -120]], 42);
  geography += area([[-360, 280], [-240, 280], [-200, 320], [-200, 350], [-250, 400], [-370, 400], [-410, 360], [-410, 330]], water);
  geography += area([[-110, -230], [-30, -230], [20, -180], [20, -130], [-20, -90], [-100, -90], [-150, -140], [-150, -190]], '#f5f4ed');
  geography += label(720, -50, 'DANUBIO', '#648d9b')
    + label(-820, 500, 'RÍO SAVA', '#648d9b')
    + label(-330, 260, 'ADA CIGANLIJA', '#648d9b', 19)
    + label(560, 920, 'MONTE AVALA')
    + label(-50, -270, 'ISLA DE LA GRAN GUERRA', '#648d9b', 18);

  scenarios.belgrade = {
    name: 'Belgrado',
    region: 'Europa oriental',
    country: 'Serbia',
    flag: '🇷🇸',
    desc: 'Danubio · Sava · Avala',
    bounds: { x: -1550, y: -1250, w: 3200, h: 2800 },
    cities,
    geography
  };
})();
