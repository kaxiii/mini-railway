
let installPrompt=null;

const installButton=document.getElementById('installHome');

function installed(){
  return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
}

function refreshInstallButton(force=false){

   const active=force||installed();
  installButton.disabled=active;

   document.getElementById('installHomeLabel').textContent=active?'Aplicación instalada':'Instalar aplicación';

}

refreshInstallButton();

window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();installPrompt=e;refreshInstallButton()
}
);

window.addEventListener('appinstalled',()=>{
  installPrompt=null;refreshInstallButton(true)
}
);

installButton.onclick=async()=>{

   if(installPrompt){
    const prompt=installPrompt;
    installPrompt=null;
    try{
      await prompt.prompt();
      const result=await prompt.userChoice;
      if(result?.outcome==='accepted')refreshInstallButton(true)
    }
    catch(e){
      console.warn(e)
    }
  }

   else alert('Para instalar Mini RailWay, abre el juego desde HTTPS. En Android o Chrome/Edge de escritorio, usa el menú del navegador y busca Instalar aplicación. En iPhone, Safari > Compartir > Añadir a pantalla de inicio.');

}
;

let registration=null,waitingWorker=null,applyingUpdate=false,pendingReload=false,reloadStarted=false,lastGameEndAt=0,updateCheck=null,applyRequestedAt=0;

let hadController=!!navigator.serviceWorker?.controller;

const updateNode=document.getElementById('updateStatus');

function updateInfo(message){
  updateNode.textContent=message;
  updateNode.hidden=!message
}

window.addEventListener('mr:game-end',()=>{
  lastGameEndAt=Date.now()
}
);

function safeToUpdate(){

   const url=new URL(location.href),hash=new URLSearchParams(location.hash.slice(1));

   return homeOpen&&document.getElementById('accountModal').hidden&&document.getElementById('profileReminder').hidden&&
  !document.getElementById('recordsDialog').open&&!recordFileBusy&&!recordWriteCount&&
  document.getElementById('cloudConsent').hidden&&document.getElementById('mapStats').hidden&&
  (typeof accountInFlight==='undefined'||!accountInFlight)&&
  !url.searchParams.has('code')&&!url.searchParams.has('error')&&!hash.has('access_token')&&!hash.has('error')&&
  Date.now()-lastGameEndAt>4000;

}

function applyUpdateWhenSafe(){

   if(reloadStarted)return;

   if(pendingReload){

      if(!safeToUpdate())return;

      reloadStarted=true;
    updateInfo('Instalando nueva versión…');
    location.reload();
    return;

 
  }

   if(!waitingWorker||!safeToUpdate())return;

   if(applyingUpdate&&Date.now()-applyRequestedAt<12000)return;

   applyingUpdate=true;
  applyRequestedAt=Date.now();

   updateInfo('Instalando nueva versión…');
  waitingWorker.postMessage({
    type:'SKIP_WAITING'
  }
  );

}

function offerUpdate(worker){

   if(!worker||!navigator.serviceWorker.controller)return;

   if(waitingWorker!==worker){
    waitingWorker=worker;
    applyingUpdate=false;
    updateInfo('Actualización descargada. Se instalará automáticamente al volver al menú.')
  }

   applyUpdateWhenSafe();

}

async function checkUpdate(){

   if(!registration||updateCheck)return;

   updateCheck=(async()=>{
    try{
      await registration.update();if(registration.waiting)offerUpdate(registration.waiting)
    }
    catch(e){
      console.info('Comprobación de actualizaciones pendiente:',e.message)
    }
    finally{
      updateCheck=null
    }
  }
  )();

   await updateCheck;

}

if('serviceWorker' in navigator&&location.protocol!=='file:'){

   navigator.serviceWorker.addEventListener('controllerchange',()=>{

      if(hadController||waitingWorker||applyingUpdate){
      pendingReload=true;updateInfo('Nueva versión preparada.');applyUpdateWhenSafe()
    }

      hadController=!!navigator.serviceWorker.controller;
 
  }
  );

   async function initializeUpdates(){

      try{

         registration=await navigator.serviceWorker.register('./sw.js',{
        updateViaCache:'none'
      }
      );
   if(registration.waiting)offerUpdate(registration.waiting);
   function watch(worker){
        if(!worker)return;worker.addEventListener('statechange',()=>{
          if(worker.state==='installed')offerUpdate(registration.waiting||worker)
        }
        )
      }

         registration.addEventListener('updatefound',()=>watch(registration.installing));watch(registration.installing);
   checkUpdate();
   setInterval(checkUpdate,300000);
   setInterval(applyUpdateWhenSafe,1000);
   document.addEventListener('visibilitychange',()=>{
        if(!document.hidden){
          checkUpdate();applyUpdateWhenSafe()
        }
      }
      );
   window.addEventListener('online',checkUpdate);
  
    }
    catch(e){
      console.warn('No se pudo activar la actualización automática:',e)
    }
  }
  // Este archivo puede cargarse después del evento load, tras descubrir mapas.
  if(document.readyState==='complete')initializeUpdates();
  else window.addEventListener('load',initializeUpdates,{once:true});
}

