
let accountMode='login',accountInFlight=false;

const accountEl=id=>document.getElementById(id);

function accountState(){
  return window.MiniRailwayCloud?.getStatus?.()||{
  }
}

function refreshAccountView(){

   const state=accountState(),user=state.user,permanent=!!user&&!user.is_anonymous;

   const name=permanent?(user.user_metadata?.game_name||user.user_metadata?.full_name||user.user_metadata?.name||user.email?.split('@')[0]||'Jugador registrado'):'';

   accountEl('homeAccountName').textContent=name;

   accountEl('homeAccountName').title=name;

   accountEl('homeAccountName').hidden=!permanent;

   accountEl('accountHomeLabel').textContent=permanent?'Mi cuenta':'Iniciar sesión';

   accountEl('accountHome').setAttribute('aria-label',permanent?'Mi cuenta':'Iniciar sesión');

   accountEl('accountTitle').textContent=permanent?'Mi cuenta':'Iniciar sesión';

   accountEl('accountChoices').hidden=permanent;

   accountEl('accountProfile').hidden=!permanent;

   accountEl('accountLinkTab').hidden=permanent;

   if(permanent){

       accountEl('accountName').textContent=user.user_metadata?.full_name||user.user_metadata?.name||'Jugador registrado';

       accountEl('accountAddress').textContent=user.email||'';

       accountEl('accountImport').hidden=!state.guestBackup;

 
  }

}

function selectAccountMode(mode){

   accountMode=mode;

   accountEl('accountLoginTab').setAttribute('aria-pressed',String(mode==='login'));

   accountEl('accountLinkTab').setAttribute('aria-pressed',String(mode==='link'));

   accountEl('accountHint').textContent=mode==='link'?'Convierte tu jugador invitado en una cuenta nueva sin cambiar su identidad. Si el correo ya está registrado, usa «Entrar en mi cuenta».':'Entra en una cuenta existente. Google también permite crear una cuenta. Los récords del invitado se conservarán en este dispositivo para importarlos después.';

   accountEl('accountForm').querySelector('button').textContent=mode==='link'?'Enviar enlace de vinculación':'Enviar enlace de acceso';

   accountEl('googleLogin').lastChild.textContent=mode==='link'?' Vincular con Google':' Continuar con Google';

   accountEl('accountMessage').textContent='';

}

function openAccount(){

   if(accountState().user&&!accountState().user.is_anonymous){
    location.href='./account.html';
    return;
  }

   refreshAccountView();
  selectAccountMode('login');

   accountEl('accountModal').hidden=false;

   accountEl('accountTitle').focus?.();

}

function closeAccount(){
  accountEl('accountModal').hidden=true;
  accountEl('accountHome').focus()
}

accountEl('accountModal').addEventListener('click',e=>{
  if(e.target.id==='accountModal')closeAccount()
}
);

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!accountEl('accountModal').hidden){
    e.stopImmediatePropagation();closeAccount()
  }
}
,true);

accountEl('accountLoginTab').onclick=()=>selectAccountMode('login');

accountEl('accountLinkTab').onclick=()=>selectAccountMode('link');

async function runAccount(action,success){

   if(accountInFlight)return;

   const cloud=window.MiniRailwayCloud, msg=accountEl('accountMessage');

   if(!cloud){
    msg.textContent='El servicio de cuenta todavía se está inicializando. Inténtalo en unos segundos.';
    return
  }

   accountInFlight=true;

   const buttons=accountEl('accountModal').querySelectorAll('button:not(.accountClose)');

   buttons.forEach(b=>b.disabled=true);

   msg.textContent='Conectando…';

   try{
    const result=await action(cloud);
    refreshAccountView();
    msg.textContent=typeof success==='function'?success(result):success
  }

   catch(error){
    msg.textContent=cloud.accountError?.(error)||error.message||'No se pudo completar la solicitud.'
  }

   finally{
    accountInFlight=false;
    buttons.forEach(b=>b.disabled=false)
  }

}

accountEl('googleLogin').onclick=()=>runAccount(c=>c.accountGoogle(accountMode),'Volviendo a Mini RailWay después del acceso…');

accountEl('accountForm').onsubmit=e=>{

   e.preventDefault();
  const email=accountEl('accountEmail').value.trim(),mode=accountMode;

   if(email)runAccount(c=>c.accountEmail(email,mode),'Revisa tu correo y abre el enlace en este mismo navegador. Si no aparece, comprueba la carpeta de spam.');

}
;

accountEl('accountLogout').onclick=()=>runAccount(c=>c.logout(),'Sesión cerrada. Puedes seguir jugando como invitado.');

accountEl('accountImport').onclick=()=>{
  if(confirm('¿Quieres importar los mejores récords del invitado guardados en este dispositivo? Se conservará la puntuación mayor de cada mapa.'))runAccount(c=>c.importGuestRecords(),n=>'Récords importados: '+n+'.')
}
;

window.addEventListener('mr:account-changed',refreshAccountView);

window.addEventListener('mr:account-message',e=>{
  if(e.detail.show)openAccount();accountEl('accountMessage').textContent=e.detail.message
}
);


// Tras mostrar el resultado, ofrecer vincular el invitado sin interrumpir la animación.
let resultReminderTimer=null;
window.addEventListener('mr:result-ready',()=>{
  clearTimeout(resultReminderTimer);
  resultReminderTimer=setTimeout(()=>{
    const user=accountState().user;
    if(user&&!user.is_anonymous)return;
    accountEl('profileReminder').hidden=false;
    accountEl('profileReminderContinue').focus();
  },2200);
});
window.addEventListener('mr:game-start',()=>{
  clearTimeout(resultReminderTimer);
  accountEl('profileReminder').hidden=true;
});
function closeProfileReminder(){
  accountEl('profileReminder').hidden=true;
}
accountEl('profileReminderLater').onclick=closeProfileReminder;
accountEl('profileReminderContinue').onclick=()=>{
  closeProfileReminder();
  if(!homeOpen)showHome();
  openAccount();
  if(!accountEl('accountModal').hidden)selectAccountMode('link');
};
accountEl('profileReminder').addEventListener('click',e=>{
  if(e.target.id==='profileReminder')closeProfileReminder();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!accountEl('profileReminder').hidden){
    e.preventDefault();e.stopImmediatePropagation();closeProfileReminder();
  }
},true);
