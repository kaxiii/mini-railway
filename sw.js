const VERSION='0.88',CACHE='mini-railway-v88';


const FILES = ['./', './index.html', './account.html', './admin.html', './leaderboard.html', './manifest.webmanifest', './mini_railway_scores.json', './icon-192.png', './icon-512.png', './icon-maskable.png', './account-1.js', './account.css', './admin-1.js', './admin.css', './analytics.js', './index-1.js', './index-2.js', './index-3.js', './index.css', './leaderboard-1.js', './leaderboard.css', './localmaps/adelaide.js', './localmaps/athens.js', './localmaps/auckland.js', './localmaps/portmoresby.js', './localmaps/mombasa.js', './localmaps/odesa.js', './localmaps/barcelona.js', './localmaps/batumi.js', './localmaps/bilbao.js', './localmaps/bucharest.js', './localmaps/buenosaires.js', './localmaps/busan.js', './localmaps/cairo.js', './localmaps/cascadia.js', './localmaps/castellon.js', './localmaps/delhi.js', './localmaps/doha.js', './localmaps/frankfurt.js', './localmaps/hanoi.js', './localmaps/jakarta.js', './localmaps/kansai.js', './localmaps/lagos.js', './localmaps/london.js', './localmaps/madrid.js', './localmaps/manchester.js', './localmaps/marseille.js', './localmaps/milano.js', './localmaps/mumbai.js', './localmaps/naples.js', './localmaps/newyork.js', './localmaps/oran.js', './localmaps/pearl.js', './localmaps/petersburg.js', './localmaps/randstad.js', './localmaps/rhein.js', './localmaps/rio.js', './localmaps/sanfrancisco.js', './localmaps/seoul.js', './localmaps/shanghai.js', './localmaps/tokyo.js', './localmaps/tunis.js', './localmaps/uae.js', './localmaps/valencia.js', './localmaps/viennabratislava.js', './localmaps/vladivostok.js', './localmaps/zaragoza.js', './map-registry.js', './maps-ready.js', './maps/bahrain.js', './maps/france.js', './maps/georgia.js', './maps/italy.js', './maps/spain.js', './supabase-config.js', './sw.js'];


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

        if(e.request.url.endsWith('/mini_railway_scores.json'))return fetch(e.request).catch(()=>c.match(e.request));return await c.match(e.request)||fetch(e.request)
  
  }

    ));
}

);


