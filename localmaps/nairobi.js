/* Nairobi y su área metropolitana. Geografía y estaciones esquemáticas. */
(() => {
  // La cuadrícula facilita enlaces rectos en ocho direcciones; no representa
  // distancias exactas. El centro es la estación principal de Nairobi.
  const rows = [
    ['Nairobi', 0, 0], ['Westlands', -200, -100], ['Upper Hill', -100, 100],
    ['Industrial Area', 200, 100], ['Eastleigh', 200, -100], ['Parklands', -100, -200],
    ['Kilimani', -300, 100], ['Kibera', -300, 300], ['Karen', -700, 500],
    ['Langata', -200, 400], ['Embakasi', 600, 200], ['Kasarani', 600, -500],
    ['Ruiru', 900, -800], ['Thika', 1300, -1200], ['Kiambu', -100, -700],
    ['Kikuyu', -1000, -200], ['Ngong', -1100, 600], ['Athi River', 1300, 900],
    ['Kitengela', 1000, 1100], ['Juja', 1100, -1000],
    ['Milimani', -100, 0], ['Kileleshwa', -300, 0], ['Lavington', -500, 0],
    ['Hurlingham', -200, 100], ['Ngara', 100, -100], ['Pangani', 300, -200],
    ['Mathare', 400, -300], ['Muthaiga', 100, -400], ['Gigiri', -200, -500],
    ['Runda', -300, -600], ['Ruaka', -600, -600], ['Rosslyn', -400, -500],
    ['Kangemi', -700, -100], ['Kawangware', -700, 100], ['Dagoretti', -900, 200],
    ['Riruta', -700, 200], ['Uthiru', -900, -100], ['Kinoo', -1100, -100],
    ['Kikuyu Town', -1100, -300], ['Kabete', -800, -300], ['Gikambura', -1300, -100],
    ['Thogoto', -1200, 100], ['Kiserian', -1200, 900], ['Ongata Rongai', -700, 900],
    ['Gataka', -900, 1000], ['Mbagathi', -400, 600], ['Nairobi West', 0, 200],
    ['South B', 200, 200], ['South C', 100, 300], ['Nairobi South', 0, 400],
    ['Mukuru', 400, 200], ['Makadara', 400, 0], ['Buruburu', 500, -100],
    ['Donholm', 700, 0], ['Umoja', 700, -200], ['Kariobangi', 600, -300],
    ['Dandora', 900, -200], ['Kayole', 1000, 0], ['Komarock', 900, 100],
    ['Utawala', 1200, 200], ['Tassia', 800, 200], ['Pipeline', 700, 300],
    ['Imara Daima', 500, 300], ['Mlolongo', 1000, 600], ['Syokimau', 800, 700],
    ['Machakos', 1700, 1200], ['Kangundo', 1600, 0], ['Kamulu', 1400, -100],
    ['Njiru', 1100, -300], ['Ruai', 1300, -300], ['Githurai', 700, -600],
    ['Kahawa West', 500, -700], ['Kahawa Sukari', 800, -700], ['Roy Sambu', 400, -500],
    ['Zimmerman', 500, -600], ['Kahawa Wendani', 700, -800], ['Kenyatta University', 800, -900],
    ['Githunguri', -100, -1200], ['Limuru', -1300, -800], ['Banana Hill', -700, -700],
    ['Ndenderu', -800, -800], ['Tigoni', -1100, -900], ['Tatu City', 300, -1000],
    ['Ridgeways', 100, -600], ['Kiambu Road', 200, -700], ['Gatundu', 600, -1300],
    ['Aeropuerto Jomo Kenyatta', 1000, 400, 'airport'],
    ['Aeropuerto Wilson', -100, 300, 'airport']
  ];

  const ordinary = rows.filter(row => !row[3]).length;
  const cities = rows.map(([name, x, y, special], index) => {
    const tier = Math.floor(index * 4 / ordinary);
    const hub = !special && tier === 0;
    const level = special || hub ? 3 : Math.max(1, 4 - tier);
    return {
      name, x, y, p: index === 0 ? 180 : special ? 100 : hub ? 100 : 20 * level,
      q: [], level, hub, ...(special ? { special } : {})
    };
  });

  function path(points, closed = false) {
    const list = [points[0]];
    for (let i = 1; i < points.length + (closed ? 1 : 0); i++) {
      const a = list.at(-1), b = points[i % points.length];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const diagonal = Math.min(Math.abs(dx), Math.abs(dy));
      if (diagonal && Math.abs(dx) !== Math.abs(dy)) {
        list.push([a[0] + Math.sign(dx) * diagonal, a[1] + Math.sign(dy) * diagonal]);
      }
      list.push(b);
    }
    return list.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ') + (closed ? ' Z' : '');
  }
  const area = (points, color) => `<path d="${path(points, true)}" fill="${color}"/>`;
  const river = (points, width) => `<path d="${path(points)}" fill="none" stroke="#c5e0e8" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label = (x, y, text, color = '#71816a', size = 22) =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  const forest = '#dce4d0', high = '#c4d2b7', water = '#c5e0e8';

  let geography = area([[-1550, 300], [-1250, 300], [-1150, 400], [-1150, 850], [-1250, 950], [-1500, 950], [-1600, 850], [-1600, 400]], forest);
  geography += area([[-1510, 430], [-1300, 430], [-1240, 490], [-1240, 790], [-1320, 870], [-1480, 870], [-1530, 820], [-1530, 450]], high);
  geography += area([[-350, -450], [100, -450], [180, -370], [180, -300], [50, -170], [-250, -170], [-350, -270]], forest);
  geography += area([[-750, 250], [-450, 250], [-350, 350], [-350, 470], [-430, 550], [-680, 550], [-750, 480]], forest);
  geography += area([[-320, 500], [500, 500], [650, 650], [650, 1050], [500, 1200], [-170, 1200], [-320, 1050]], forest);
  geography += river([[-1250, -450], [-850, -450], [-750, -350], [-450, -350], [-350, -250], [250, -250], [250, -350], [450, -150], [1050, -150], [1350, 150]], 8);
  geography += river([[-550, -650], [-250, -650], [-150, -550], [250, -550], [450, -350], [850, -350], [1050, -150]], 8);
  geography += river([[-1050, 150], [-850, 150], [-650, 350], [-450, 350], [-250, 150], [450, 150], [650, 350], [950, 350], [1150, 150], [1350, 150]], 8);
  geography += area([[-550, 250], [-490, 250], [-470, 270], [-470, 330], [-490, 350], [-550, 350], [-570, 330], [-570, 270]], water);
  geography += label(-1410, 360, 'COLINAS DE NGONG') + label(-100, -470, 'BOSQUE DE KARURA')
    + label(-550, 235, 'BOSQUE DE NGONG') + label(170, 1120, 'PARQUE NACIONAL DE NAIROBI')
    + label(-580, -375, 'RÍO NAIROBI', '#648d9b', 19)
    + label(360, -570, 'RÍO MATHARE', '#648d9b', 19)
    + label(320, 125, 'RÍO NGONG', '#648d9b', 19)
    + label(-520, 230, 'PRESA DE NAIROBI', '#648d9b', 17);

  scenarios.nairobi = {
    name: 'Nairobi', region: 'África', country: 'Kenia', flag: '🇰🇪',
    desc: 'Colinas de Ngong · Karura · Parque Nacional',
    bounds: { x: -1800, y: -1500, w: 3900, h: 3000 }, cities, geography
  };
})();
