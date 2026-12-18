/* Batumi y Ayaria: interpretación esquemática, no cartografía exacta. */
(() => {
  const previousGeography = geography;
  const stations = [
    ['Batumi', 0, 0], ['Kobuleti', 20, -900], ['Khelvachauri', 470, 340],
    ['Chakvi', -170, -540], ['Gonio', -100, 670], ['Keda', 1250, 340],
    ['Makhinjauri', -170, -280], ['Ureki', 90, -1280], ['Sarpi', -100, 1000],
    ['Kvariati', -110, 840], ['Tsikhisdziri', -50, -720], ['Shuakhevi', 1600, 130],
    ['Khulo', 1880, 60], ['Makhuntseti', 980, 380], ['Mirveti', 710, 720],
    ['Adjaristsqali', 720, 340], ['Akhaltsikhe de Ayaria', 1480, 230],
    ['Batumi Viejo', -80, -70], ['Rustaveli', -170, 20], ['Bagrationi', 120, 110],
    ['Javakhishvili', 150, 210], ['Agmashenebeli', 290, 180], ['Boni-Gorodok', 130, -70],
    ['Tamari', 60, -190], ['Angisa', -120, 300], ['Kakhaberi', 170, 360],
    ['Aeropuerto de Batumi', -120, 490, 'airport'], ['Puerto de Batumi', -50, -140, 'port'],
    ['Mtsvane Kontskhi', -250, -400], ['Jardín Botánico', -80, -400],
    ['Chakvistavi', 130, -580], ['Mtirala', 490, -640], ['Salibauri', 320, -130],
    ['Kapreshumi', 310, 20], ['Erge', 610, 490], ['Jocho', 770, 540],
    ['Kirnati', 830, 710], ['Maradidi', 1070, 870],
    ['Zeda Makhuntseti', 1100, 250], ['Dandalo', 1380, 430], ['Medzibna', 1360, 560],
    ['Ochkhamuri', 320, -900], ['Bobokvati', 80, -790],
    ['Mukhuri', 420, -840], ['Khala', 290, -500], ['Gvara', 450, -450],
    ['Kvirike', 360, -720], ['Kintrishi', 620, -900],
    ['Khutsubani', 340, -600], ['Zeda Sameba', 460, -270], ['Peria', 420, -40],
    ['Uchkhiti', 500, 140], ['Tkhilnari', 700, 160], ['Akhalsheni', 570, 260],
    ['Tskhemlara', 920, 600], ['Kokoleti', 1030, 710],
    ['Akhalsopeli', 300, 520], ['Makho', 620, 630],
    ['Meriisi', 1280, 90], ['Zeda Meriisi', 1400, -40], ['Tsoniarisi', 1540, 300],
    ['Khichauri', 1710, 400], ['Diakonidzeebi', 1790, 210]
  ];
  const region = newRegionalMap('Batumi', 'Mar Negro · Ayaria · Chorokhi · Mtirala', stations);
  region.bounds = { x: -1100, y: -1500, w: 3400, h: 2850 };
  scenarios.batumi = region;

  function octagonalPath(points, close = false) {
    const expanded = [points[0]];
    for (let i = 1; i < points.length + (close ? 1 : 0); i++) {
      const a = expanded[expanded.length - 1], b = points[i % points.length];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const diagonal = Math.min(Math.abs(dx), Math.abs(dy));
      if (diagonal && Math.abs(dx) !== Math.abs(dy)) {
        expanded.push([a[0] + Math.sign(dx) * diagonal, a[1] + Math.sign(dy) * diagonal]);
      }
      expanded.push(b);
    }
    return expanded.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ') + (close ? ' Z' : '');
  }
  const area = (points, fill) => `<path d="${octagonalPath(points, true)}" fill="${fill}"/>`;
  const river = (points, width) => `<path d="${octagonalPath(points)}" fill="none" stroke="#c5e0e8" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label = (x, y, text, color = '#71816a', size = 22) => `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle" pointer-events="none">${text}</text>`;
  function batumiGeography() {
    const water = '#c5e0e8', woods = '#dce4d0', mountain = '#c4d2b7';
    let out = area([[-1100,-1500],[-400,-1500],[-400,-1100],[-300,-1000],[-300,-800],[-400,-700],[-400,-450],[-300,-350],[-300,-100],[-400,0],[-400,400],[-300,500],[-300,1100],[-400,1200],[-400,1350],[-1100,1350]], water);
    out += area([[300,-1450],[1000,-1450],[1100,-1350],[1100,-1100],[900,-900],[750,-900],[650,-1000],[400,-1000],[300,-1100]], woods);
    out += area([[650,-1380],[1250,-1380],[1400,-1230],[1400,-1050],[1250,-900],[950,-900],[800,-1050],[650,-1050]], mountain);
    out += area([[800,-650],[1550,-650],[1750,-450],[1750,-180],[1620,-50],[1350,-50],[1250,-150],[1000,-150],[800,-350]], woods);
    out += area([[1400,-700],[2100,-700],[2250,-550],[2250,-100],[2050,100],[1850,100],[1750,0],[1750,-250],[1550,-450],[1400,-450]], mountain);
    out += area([[600,900],[1100,900],[1250,1050],[1600,1050],[1800,1250],[1800,1350],[600,1350]], woods);
    out += area([[1100,1000],[1550,1000],[1750,1200],[2150,1200],[2250,1300],[2250,1350],[1100,1350]], mountain);
    out += river([[2250,300],[1850,300],[1700,450],[1450,450],[1300,600],[1100,600],[1000,700],[780,700],[650,570],[450,570],[330,450],[160,450],[40,570],[-300,570]], 34);
    out += river([[2000,0],[1700,0],[1550,150],[1350,150],[1200,300],[980,300],[850,430],[730,430],[600,560]], 22);
    out += river([[200, -1120],[200,-930],[100,-830],[-100,-830],[-250,-680],[-400,-680]], 16);
    out += river([[650,-770],[550,-670],[550,-520],[430,-400],[300,-400],[150,-250],[50,-250]], 12);
    out += area([[-260,90],[-210,90],[-190,110],[-190,150],[-210,170],[-260,170],[-280,150],[-280,110]], water);
    out += area([[-230,235],[-170,235],[-150,255],[-150,285],[-170,305],[-230,305],[-250,285],[-250,255]], water);
    return out + label(-720,-400,'MAR NEGRO','#648d9b',30)
      + label(1110,-1120,'MONTAÑAS DE AYARIA') + label(760,-720,'PARQUE NACIONAL MTIRALA')
      + label(1370,760,'RÍO CHOROKHI','#648d9b') + label(1510,70,'RÍO ADJARISTSKALI','#648d9b',20)
      + label(-50,-930,'RÍO CHAKVISTSKALI','#648d9b',18)
      + label(-290,55,'LAGO NURI','#648d9b',17) + label(-280,220,'LAGO ARDAGANI','#648d9b',17)
      + label(1550,1190,'MONTAÑAS DE MACHAKHELA');
  }
  geography = function () { return activeMap === 'batumi' ? batumiGeography() : previousGeography(); };
})();
