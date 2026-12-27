/* Varsovia y su área metropolitana: geografía ferroviaria esquemática. */
(() => {
  const rows = [
    ['Varsovia', -80, 80], ['Praga-Północ', 240, -30], ['Mokotów', -60, 350],
    ['Wola', -300, 60], ['Ursynów', -50, 650], ['Białołęka', 360, -500],
    ['Bemowo', -650, -30], ['Bielany', -290, -350], ['Targówek', 450, -180],
    ['Praga-Południe', 380, 150], ['Wilanów', 100, 670], ['Ochota', -230, 220],
    ['Żoliborz', -180, -200], ['Śródmieście', -80, 0], ['Ursus', -760, 230],
    ['Włochy', -530, 220], ['Wawer', 510, 420], ['Rembertów', 750, 150],
    ['Wesoła', 850, 370], ['Legionowo', 150, -1080], ['Piaseczno', -20, 1070],
    ['Pruszków', -1150, 330], ['Otwock', 890, 900], ['Marki', 690, -380],
    ['Ząbki', 680, -60], ['Wołomin', 1130, -450], ['Zielonka', 950, -150],
    ['Józefów', 750, 740], ['Konstancin-Jeziorna', 300, 900], ['Milanówek', -1410, 380],
    ['Grodzisk Mazowiecki', -1600, 470], ['Ożarów Mazowiecki', -1230, 40], ['Łomianki', -570, -820],
    ['Izabelin', -1020, -760], ['Jabłonna', -160, -970], ['Serock', 510, -1320],
    ['Nieporęt', 250, -1040], ['Radzymin', 1050, -850], ['Wyszków', 1450, -1100],
    ['Piastów', -1030, 180], ['Raszyn', -640, 450], ['Nadarzyn', -1140, 680],
    ['Lesznowola', -480, 900], ['Tarczyn', -600, 1270], ['Góra Kalwaria', 340, 1280],
    ['Karczew', 930, 1100], ['Józefosław', -260, 850], ['Kobyłka', 1010, -340],
    ['Zielonki', -900, -310], ['Młociny', -360, -550], ['Tarchomin', 210, -570],
    ['Ursus Niedźwiadek', -900, 260], ['Falenica', 650, 650], ['Międzylesie', 610, 520],
    ['Radość', 570, 600], ['Sulejówek', 1100, 330], ['Halinów', 1320, 380],
    ['Łomianki Dolne', -440, -930], ['Błonie', -1580, 30],
    ['Aeropuerto de Varsovia-Chopin', -400, 390, 'airport'], ['Puerto de Żerań', 190, -350, 'port']
  ];
  const ordinary = rows.filter(row => !row[3]).length;
  const cities = rows.map(([name, x, y, special], i) => {
    const tier = Math.floor(i * 4 / ordinary), hub = !special && tier === 0;
    const level = special || hub ? 3 : Math.max(1, 4 - tier);
    return { name, x, y, p: i === 0 ? 180 : special === 'airport' ? 100 : special === 'port' ? 80 : hub ? 100 : 20 * level, q: [], level, hub, ...(special ? { special } : {}) };
  });
  function path(points, closed = false) {
    const list = [points[0]];
    for (let i = 1; i < points.length + (closed ? 1 : 0); i++) {
      const a = list.at(-1), b = points[i % points.length], dx = b[0] - a[0], dy = b[1] - a[1];
      const d = Math.min(Math.abs(dx), Math.abs(dy));
      if (d && Math.abs(dx) !== Math.abs(dy)) list.push([a[0] + Math.sign(dx) * d, a[1] + Math.sign(dy) * d]);
      list.push(b);
    }
    return list.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ') + (closed ? ' Z' : '');
  }
  const area = (points, color) => `<path d="${path(points, true)}" fill="${color}"/>`;
  const river = (points, width) => `<path d="${path(points)}" fill="none" stroke="#c5e0e8" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label = (x, y, text, color = '#71816a', size = 22) => `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  const water = '#c5e0e8', forest = '#dce4d0';
  let geography = area([[-1450,-1120],[-850,-1120],[-700,-970],[-700,-800],[-850,-650],[-1250,-650],[-1450,-850]], forest);
  geography += area([[800,500],[1200,500],[1320,620],[1320,830],[1200,950],[970,950],[800,780]], forest);
  geography += river([[480,1450],[480,1180],[350,1050],[350,810],[230,690],[230,500],[120,390],[120,190],[20,90],[20,-110],[-80,-210],[-80,-390],[-210,-520],[-210,-700],[-330,-820],[-330,-1100],[-470,-1240]], 42);
  geography += river([[1400,-1130],[1050,-1130],[900,-980],[700,-980],[580,-860],[390,-860],[260,-730],[-210,-730]], 24);
  geography += area([[350,-1100],[650,-1100],[730,-1020],[730,-950],[650,-870],[390,-870],[320,-940],[320,-1070]], water);
  geography += area([[0,700],[80,700],[120,740],[120,850],[80,890],[0,890],[-40,850],[-40,740]], water);
  geography += label(150,-100,'WISŁA · VÍSTULA','#648d9b')
    + label(-1070,-1140,'BOSQUE DE KAMPINOS')
    + label(520,-1130,'EMBALSE DE ZEGRZE','#648d9b',19)
    + label(1020,690,'BOSQUES DE MAZOVIA')
    + label(10,930,'LAGO WILANOWSKIE','#648d9b',18);
  scenarios.warsaw = {
    name: 'Varsovia', region: 'Europa oriental', country: 'Polonia', flag: '🇵🇱',
    desc: 'Vístula · Kampinos · Zegrze', bounds: {x:-1750,y:-1450,w:3450,h:3000},
    cities, geography
  };
})();
