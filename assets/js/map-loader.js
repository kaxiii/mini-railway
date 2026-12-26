/* Descubre archivos publicados; usa el inventario incluido cuando no hay listado. */
(() => {
  const inventoryKey = 'miniRailway.mapInventory.v1:' + location.pathname;
  const folders = ['localmaps', 'maps'];
  const safeName = name => typeof name === 'string' && /^[a-zA-Z0-9_-]+\.js$/.test(name);
  const normalize = value => {
    if (!value || !folders.every(folder => Array.isArray(value[folder]))) return null;
    const clean = {};
    for (const folder of folders) clean[folder] = [...new Set(value[folder].filter(safeName))].sort();
    return clean.localmaps.includes('valencia.js') ? clean : null;
  };
  const bundled = normalize(window.BUNDLED_MAP_FILES);
  function savedInventory() {
    try { return normalize(JSON.parse(localStorage.getItem(inventoryKey))); } catch { return null; }
  }
  function saveInventory(value) {
    try { localStorage.setItem(inventoryKey, JSON.stringify(value)); } catch {}
  }
  async function timedFetch(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(url, { signal: controller.signal, cache: 'no-store', credentials: 'omit' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response;
    } finally { clearTimeout(timer); }
  }
  // GitHub Pages: los contenidos públicos de la rama predeterminada del repositorio.
  async function githubInventory() {
    const match = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
    if (!match) return null;
    const parts = location.pathname.split('/').filter(Boolean);
    const userSite = !parts.length || parts[0].endsWith('.html');
    const owner = match[1];
    const repo = userSite ? owner + '.github.io' : parts[0];
    const directory = userSite ? '' : parts.slice(1).filter(part => !part.endsWith('.html')).join('/');
    const entries = await Promise.all(folders.map(async folder => {
      const path = [...directory.split('/').filter(Boolean), folder].map(encodeURIComponent).join('/');
      const response = await timedFetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Listado no disponible');
      return data.filter(item => item.type === 'file' && safeName(item.name)).map(item => item.name);
    }));
    return normalize(Object.fromEntries(folders.map((folder, i) => [folder, entries[i]])));
  }
  // Un servidor local con índice de directorios puede proporcionar su listado directamente.
  async function directoryInventory() {
    const entries = await Promise.all(folders.map(async folder => {
      const response = await timedFetch('./' + folder + '/');
      const type = response.headers.get('content-type') || '';
      if (!type.includes('text/html')) throw new Error('Sin índice de directorio');
      const documentIndex = new DOMParser().parseFromString(await response.text(), 'text/html');
      return [...documentIndex.querySelectorAll('a[href]')].map(a => {
        try { return decodeURIComponent(a.getAttribute('href').split('/').filter(Boolean).at(-1) || ''); }
        catch { return ''; }
      }).filter(safeName);
    }));
    return normalize(Object.fromEntries(folders.map((folder, i) => [folder, entries[i]])));
  }
  async function discover() {
    try {
      const found = await (location.hostname.endsWith('.github.io') ? githubInventory() : directoryInventory());
      if (found) return { files: found, live: true };
    } catch (error) { console.info('Usando la lista de mapas guardada:', error.message); }
    return { files: savedInventory() || bundled, live: false };
  }
  function loadScript(src, options = {}) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      if (options.kind) script.dataset.mapKind = options.kind;
      if (options.module) script.type = 'module';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('No se pudo cargar ' + src));
      document.body.appendChild(script);
    });
  }
  async function cacheMaps(files) {
    if (!('caches' in window)) return false;
    try {
      const cache = await caches.open('mini-railway-v100');
      const paths = folders.flatMap(folder => files[folder].map(name => './' + folder + '/' + name));
      await Promise.all(paths.map(async path => {
        if (!(await cache.match(path))) {
          const response = await fetch(path);
          if (!response.ok) throw new Error('No se pudo guardar ' + path);
          await cache.put(path, response);
        }
      }));
      return true;
    } catch (error) {
      console.warn('Algunos mapas no están disponibles sin conexión:', error.message);
      return false;
    }
  }
  async function start() {
    const { files, live } = await discover();
    if (!files) throw new Error('No hay una lista de mapas disponible.');
    const failed = [];
    await Promise.all(folders.flatMap(folder => files[folder].map(async name => {
      try { await loadScript('./' + folder + '/' + name, { kind: folder === 'maps' ? 'long' : 'local' }); }
      catch (error) { failed.push(folder + '/' + name); console.warn(error.message); }
    })));
    if (document.body.hasAttribute('data-maps-only')) return;
    if (!scenarios.valencia) throw new Error('No se pudo cargar el mapa inicial de València.');
    if (live && !failed.length && await cacheMaps(files)) saveInventory(files);
    if (failed.length) console.warn('Mapas no disponibles:', failed.join(', '));
    await loadScript('./assets/js/maps-ready.js');
    await loadScript('./assets/js/index-1.js');
    await loadScript('./assets/js/index-2.js');
    // El módulo de analítica se inicializa de forma diferida, como en la versión anterior.
    loadScript('./assets/js/analytics.js', { module: true }).catch(error => console.warn(error.message));
    await loadScript('./assets/js/index-3.js');
    if (failed.length) {
      const status = document.getElementById('cloudStatus');
      if (status) status.textContent = `No se pudieron cargar ${failed.length} mapas; comprueba la conexión o la publicación.`;
    }
  }
  window.MiniRailwayMapsReady = start().catch(error => {
    console.error(error);
    const home = document.getElementById('home');
    if (home) {
      const message = document.createElement('p');
      message.textContent = 'No se pudieron cargar los mapas. Comprueba la conexión y vuelve a abrir el juego.';
      message.setAttribute('role', 'alert');
      home.prepend(message);
    }
  });
})();
