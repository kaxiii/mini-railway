const VERSION='1.06',CACHE='mini-railway-v106';


const FILES = ["./", "./index.html", "./account.html", "./admin.html", "./leaderboard.html", "./sw.js", "./assets/css/account.css", "./assets/css/admin.css", "./assets/css/index.css", "./assets/css/leaderboard.css", "./assets/icons/icon-192.png", "./assets/icons/icon-512.png", "./assets/icons/icon-maskable.png", "./assets/js/account-1.js", "./assets/js/admin-1.js", "./assets/js/analytics.js", "./assets/js/i18n.js", "./assets/js/sound-effects.js", "./assets/sfx/click.mp3", "./assets/sfx/aviso.mp3", "./assets/sfx/exito.mp3", "./assets/js/index-1.js", "./assets/js/index-2.js", "./assets/js/index-3.js", "./assets/js/leaderboard-1.js", "./assets/js/map-loader.js", "./assets/js/map-registry.js", "./assets/js/maps-manifest.js", "./assets/js/maps-ready.js", "./assets/js/supabase-config.js", "./data/mini_railway_scores.json", "./localmaps/adelaide.js", "./localmaps/athens.js", "./localmaps/auckland.js", "./localmaps/barcelona.js", "./localmaps/barranquilla.js", "./localmaps/batumi.js", "./localmaps/belgrade.js", "./localmaps/bilbao.js", "./localmaps/bucharest.js", "./localmaps/buenosaires.js", "./localmaps/busan.js", "./localmaps/cairo.js", "./localmaps/cancun.js", "./localmaps/capetown.js", "./localmaps/cascadia.js", "./localmaps/castellon.js", "./localmaps/dakar.js", "./localmaps/delhi.js", "./localmaps/doha.js", "./localmaps/frankfurt.js", "./localmaps/hanoi.js", "./localmaps/honolulu.js", "./localmaps/jakarta.js", "./localmaps/kansai.js", "./localmaps/kinshasa_brazzaville.js", "./localmaps/lagos.js", "./localmaps/london.js", "./localmaps/madrid.js", "./localmaps/manchester.js", "./localmaps/manila.js", "./localmaps/marseille.js", "./localmaps/melbourne.js", "./localmaps/milano.js", "./localmaps/mombasa.js", "./localmaps/montreal.js", "./localmaps/mumbai.js", "./localmaps/nairobi.js", "./localmaps/naples.js", "./localmaps/newyork.js", "./localmaps/odesa.js", "./localmaps/oran.js", "./localmaps/pearl.js", "./localmaps/petersburg.js", "./localmaps/portmoresby.js", "./localmaps/randstad.js", "./localmaps/rhein.js", "./localmaps/riga.js", "./localmaps/rio.js", "./localmaps/sanfrancisco.js", "./localmaps/saoluis.js", "./localmaps/seoul.js", "./localmaps/shanghai.js", "./localmaps/singapore_batam.js", "./localmaps/thessaloniki.js", "./localmaps/tokyo.js", "./localmaps/tunis.js", "./localmaps/uae.js", "./localmaps/valencia.js", "./localmaps/viennabratislava.js", "./localmaps/vladivostok.js", "./localmaps/warsaw.js", "./localmaps/zaragoza.js", "./manifest.webmanifest", "./maps/bahrain.js", "./maps/france.js", "./maps/georgia.js", "./maps/germany.js", "./maps/italy.js", "./maps/japan.js", "./maps/korea.js", "./maps/romania.js", "./maps/spain.js"];


self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{

    cache:'reload'
}

))))));


self.addEventListener('message',e=>{

    if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting());if(e.data?.type==='VERSION')e.source?.postMessage({

        type:'VERSION',version:VERSION
  
  }

    );
}

);


self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mini-railway-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));


self.addEventListener('fetch',e=>{

    if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(caches.open(CACHE).then(async c=>{

        if(e.request.mode==='navigate'){

            const u=new URL(e.request.url),file=u.pathname.endsWith('/')?'index.html':u.pathname.split('/').pop();return await c.match('./'+file)||fetch(e.request);
    
    }

        if(e.request.url.endsWith('/mini_railway_scores.json'))return fetch(e.request).catch(()=>c.match(e.request));
        const path = new URL(e.request.url).pathname;
        if (/\/(?:localmaps|maps)\/[^/]+\.js$/.test(path)) {
          try { const response = await fetch(e.request); if (response.ok) await c.put(e.request, response.clone()); return response; }
          catch (error) { const cached = await c.match(e.request); if (cached) return cached; throw error; }
        }
        return await c.match(e.request)||fetch(e.request)
  
  }

    ));
}

);


