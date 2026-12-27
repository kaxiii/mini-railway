/* Efectos breves, locales y con preferencia de silencio persistente. */
(() => {
  const key='miniRailway.sound.v1';
  let enabled=true;
  try{enabled=localStorage.getItem(key)!=='off'}catch{}
  const sounds={
    click:{path:'./assets/sfx/click.mp3',volume:.22,rate:1},
    build:{path:'./assets/sfx/exito.mp3',volume:.33,rate:1},
    unlock:{path:'./assets/sfx/exito.mp3',volume:.32,rate:.82},
    victory:{path:'./assets/sfx/exito.mp3',volume:.38,rate:.9},
    defeat:{path:'./assets/sfx/aviso.mp3',volume:.30,rate:.8},
    warning:{path:'./assets/sfx/aviso.mp3',volume:.32,rate:1}
  };
  const audio=new Map(),last=new Map();
  function play(kind){
    if(!enabled||!sounds[kind])return;
    const now=Date.now();if(now-(last.get(kind)||0)<350)return;last.set(kind,now);
    try{
      const spec=sounds[kind];let player=audio.get(kind);
      if(!player){player=new Audio(spec.path);player.preload='auto';audio.set(kind,player)}
      player.volume=spec.volume;player.playbackRate=spec.rate;player.currentTime=0;
      const promise=player.play();if(promise?.catch)promise.catch(()=>{});
    }catch{}
  }
  function updateButtons(){
    const label=enabled?'Sonido activado':'Sonido desactivado';
    for(const id of ['soundHome','soundGame']){
      const b=document.getElementById(id);if(!b)continue;
      b.setAttribute('aria-pressed',String(enabled));b.setAttribute('aria-label',label);b.title=label;
      if(id==='soundHome')b.textContent=(enabled?'🔊 ':'🔇 ')+label;
      else{b.querySelector('.sound-icon').textContent=enabled?'🔊':'🔇';b.querySelector('.sound-label').textContent='Sonido'}
    }
  }
  function toggle(){
    enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch{}
    updateButtons();if(enabled)play('click');
  }
  function init(){
    for(const id of ['soundHome','soundGame'])document.getElementById(id)?.addEventListener('click',toggle);
    document.addEventListener('click',e=>{
      const button=e.target.closest?.('button');
      if(button&&!button.disabled&&!['soundHome','soundGame'].includes(button.id))play('click');
    });
    updateButtons();
  }
  window.MiniRailwaySounds={play,isEnabled:()=>enabled};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
