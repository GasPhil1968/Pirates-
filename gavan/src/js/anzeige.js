/* One display controller per game, including embedded chapters. */
(() => {
 'use strict';
 const doc=document, html=doc.documentElement;
 const cfg={"ink": "#18162a", "gold": "#fbcc8c", "title": "Gavans letzter Gast", "edge": "left:50%;transform:translateX(-50%);", "child": false};
 if(window!==window.top){
   try {
     if(parent.fgDisplay) {
       window.fgToggleFullscreen=parent.fgToggleFullscreen;
       parent.fgDisplay.connect(window);
       return;
     }
   }catch(_){}
   if(cfg.child)return;
 }
 if(window.fgDisplay)return;
 const portrait=matchMedia('(orientation: portrait)');
 const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
 const appleTouch=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const element=()=>doc.fullscreenElement||doc.webkitFullscreenElement;
 const asApp=()=>standalone()||(!element()&&matchMedia('(display-mode: fullscreen)').matches);
 let attempted=false, pending=false, button,toast,blocker,cue,tick,toastTimer,chrome,ready=false,fromPortrait=null,locked=false;
 const wired=new WeakSet();
 function hint(msg){
   if(!toast)return;
   toast.textContent=msg;toast.hidden=false;
   clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,5800);
 }
 function advice(){
   if(appleTouch())hint('Für Vollbild in Safari „Teilen“ und „Zum Home-Bildschirm“ wählen. Öffne das Spiel dann über sein Symbol.');
   else hint(/Mac/.test(navigator.platform)?'Für Vollbild auf dem Mac ⌃ ⌘ F drücken.':'Für Vollbild im Browser F11 drücken.');
 }
 function notify(){
   if(!button)return;
   const on=!!element();
   const label=on?'Vollbild beenden':'Vollbild';
   button.title=label+' · ⇧ Enter';button.setAttribute('aria-label',label);
   button.setAttribute('aria-pressed',String(on));
   button.hidden=asApp()||portrait.matches;
   if(asApp())html.classList.add('fg-installed');else html.classList.remove('fg-installed');
 }
 function show(ms=3000){
   if(!button||button.hidden)return;
   button.classList.add('up');clearTimeout(cue);
   cue=setTimeout(()=>button.classList.remove('up'),ms);
 }
 function align(){
   if(locked||portrait.matches||(!element()&&!asApp()))return;
   const api=screen.orientation;
   if(api&&typeof api.lock==='function'&&(navigator.maxTouchPoints||matchMedia('(pointer:coarse)').matches)){
     locked=true;
     try{Promise.resolve(api.lock('landscape')).catch(()=>{locked=false})}catch(_){locked=false}
   }
 }
 function update(){
   if(!element()&&!asApp()){if(locked)try{screen.orientation.unlock()}catch(_){}locked=false}
   else align();
   notify();if(button){button.classList.remove('up');button.blur()}
   if(!element()&&!asApp())show(4500);
   settle()
 }
 function toggle(auto=false){
   attempted=true;
   if(pending||portrait.matches)return;
   if(auto&&element())return;
   if(asApp()){align();if(!auto)hint('Das Spiel ist bereits im Vollbild geöffnet.');return}
   const on=!!element();
   const enter=html.requestFullscreen||html.webkitRequestFullscreen||html.webkitRequestFullScreen;
   const leave=doc.exitFullscreen||doc.webkitExitFullscreen||doc.webkitCancelFullScreen;
   const fail=()=>{pending=false;notify();if(!auto)advice();else show(4800)};
   if(!on&&(!enter||(doc.fullscreenEnabled===false&&!doc.webkitFullscreenEnabled))){fail();return}
   pending=true;
   try {
     let promise=on?leave.call(doc):html.requestFullscreen?enter.call(html,{navigationUI:'hide'}):enter.call(html);
     Promise.resolve(promise).then(()=>{pending=false;notify()},fail)
   }catch(_){fail()}
 }
 window.fgToggleFullscreen=()=>toggle(false);
 const connectionSelector='[data-fg-toggle],.vollbild,[data-do="fullscreen"],#screen,#full,#fg-view,dialog,input,select,textarea,a,[contenteditable="true"],#offline-open,#speaker19,[aria-label*="Vollbild"]';
 function connect(w){
   let d;
   try{d=w.document}catch(_){return}
   if(wired.has(d))return;wired.add(d);
   const on=(key,fn)=>w.addEventListener(key,fn,true);
   const own=e=>e.composedPath().some(el=>el===chrome);
   function guard(e){
     if(portrait.matches&&!own(e)){
       if(e.key==='Escape'||e.metaKey||e.ctrlKey)return;
       if(e.cancelable)e.preventDefault();
       e.stopImmediatePropagation();
     }
   }
   for(const name of ['keydown','keyup','click','pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','contextmenu'])on(name,guard);
   on('click',e=>{
     if(!e.isTrusted||attempted||e.defaultPrevented||portrait.matches||e.button!==0||own(e))return;
     if(e.target.closest?.(connectionSelector))return;
     if(/vollbild/i.test((e.target.closest?.('button,[role="button"]')?.textContent||'').trim()))return;
     toggle(true);
   });
   on('keydown',e=>{
     if(portrait.matches||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.matches?.('input,textarea,select,[contenteditable="true"]'))return;
     if(e.shiftKey&&e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();toggle(false);return}
     if(!attempted&&e.isTrusted&&(e.key==='Enter'||e.key===' ')&&!own(e)&&!e.target.closest?.(connectionSelector))toggle(true)
   });
   on('pointermove',e=>{if(e.pointerType==='mouse'&&e.clientY<=10&&!portrait.matches)show(2400)});
   on('pointerup',e=>{if(e.pointerType!=='mouse'&&e.clientY<34&&!portrait.matches&&!own(e)&&!e.target.closest?.('button,input,[role="button"]'))show(3500)});
   d.addEventListener('load',e=>{if(e.target.tagName==='IFRAME')connect(e.target.contentWindow)},true);
   for(const f of d.querySelectorAll('iframe'))connect(f.contentWindow)
 }
 function settle(){
   clearTimeout(tick);
   tick=setTimeout(()=>{
     if(portrait.matches)return;
     window.dispatchEvent(new Event('resize'));
     for(const f of doc.querySelectorAll('iframe'))try{const child=f.contentWindow;child.dispatchEvent(new child.Event('resize'))}catch(_){}
   },175);
 }
 function rotate(){
   const vertical=portrait.matches;
   html.toggleAttribute('data-fg-turn',vertical);notify();
   if(!ready)return;
   if(vertical){
     if(!blocker.open){
       fromPortrait=doc.activeElement;
       try{blocker.showModal()}catch(_){blocker.setAttribute('open','')}
     }
   }else{
     if(blocker.open){
       if(blocker.close)blocker.close();else blocker.removeAttribute('open');
       try{fromPortrait?.focus({preventScroll:true})}catch(_){}
       fromPortrait=null;
     }
     if(!attempted)show(7000);
     align();settle()
   }
 }
 function mount(){
   if(ready||!doc.body)return;ready=true;
   chrome=doc.createElement('div');chrome.id='fg-view';
   const ui=chrome.attachShadow({mode:'open'});
   ui.innerHTML=`<style>
   :host{all:initial!important;display:block!important;position:fixed!important;inset:0!important;pointer-events:none!important;z-index:2147483646!important;overflow:visible!important;--fga:${cfg.gold};--fgb:${cfg.ink}}
   *{box-sizing:border-box} [hidden]{display:none!important}
   button{position:absolute;top:max(10px,env(safe-area-inset-top));${cfg.edge}
    display:var(--fg-btn,grid);place-items:center;width:44px;height:44px;border-radius:50%;
    background:color-mix(in srgb,var(--fgb) 86%,transparent);color:var(--fga);
    background-color:var(--fgb);border:1px solid var(--fga);box-shadow:0 2px 9px #0006;
    margin:0;padding:0;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .22s;
    touch-action:manipulation;-webkit-tap-highlight-color:transparent}
   button:hover{background:#121c24;color:white}button:focus-visible{outline:2px solid #fff;outline-offset:3px}
   button.up,button:focus-visible,button.up:hover{opacity:.94;pointer-events:auto}
   button[aria-pressed=true] .expand,button[aria-pressed=false] .shrink{display:none}
   aside{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);width:max-content;max-width:min(86vw,550px);padding:12px 19px;font:500 16px/1.45 system-ui;text-align:center;border-radius:7px;color:#ffefcf;background:var(--fgb);border:1px solid var(--fga);box-shadow:0 6px 26px #0007}
   dialog{margin:0;position:fixed;inset:0;max-width:none;max-height:none;width:100%;height:100%;border:0;outline:0;padding:6vw;
   color:#fbefd8;background:radial-gradient(ellipse at 50% 32%,#ffffff0d,transparent 58%),linear-gradient(145deg,var(--fgb),#080e15);
   pointer-events:auto;text-align:center;user-select:none;touch-action:none;overflow:hidden}
   dialog[open]{display:flex;flex-direction:column;justify-content:center;align-items:center}
   dialog::backdrop{background:var(--fgb)}
   header{font:600 clamp(11px,2.4vw,16px)/1.45 system-ui;letter-spacing:.17em;text-transform:uppercase;color:var(--fga);max-width:85vw;text-wrap:balance}
   dialog svg{width:clamp(74px,22vw,140px);color:var(--fga);margin:clamp(26px,5vh,52px) 0}
   .device{transform-origin:56px 52px;animation:swing 4.8s ease-in-out infinite}
   h2{font:normal clamp(27px,6.6vw,48px)/1.16 Georgia,serif;margin:0;text-wrap:balance}
   p{font:400 clamp(15px,3.8vw,21px)/1.55 system-ui;max-width:27em;margin:1em 0 0;color:#e5dfd4;text-wrap:balance}
   @keyframes swing{0%,12%{transform:rotate(-90deg)}40%,87%{transform:none}100%{transform:rotate(-90deg)}}
   @media (prefers-reduced-motion:reduce){.device{animation:none}button{transition:none}}
   </style>
   <button id="fg-fs" type="button" aria-keyshortcuts="Shift+Enter" aria-label="Vollbild">
   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
   <path class="expand" d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>
   <path class="shrink" d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/></svg></button>
   <aside role="status" hidden></aside>
   <dialog id="fg-turn" aria-labelledby="turn-title" aria-describedby="turn-body">
    <header>${cfg.title}</header>
    <svg viewBox="0 0 112 104" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M66 5a48 48 0 0 1 36 33m-8-4 9 6 4-10M46 99A48 48 0 0 1 10 66m8 4-9-6-4 10"/>
    <g class="device"><rect x="17" y="24" width="78" height="56" rx="7"/><path d="M47 74h18"/></g></svg>
    <h2 id="turn-title">Bitte im Querformat spielen</h2><p id="turn-body">${navigator.maxTouchPoints?'Drehe dein Gerät oder öffne das Spiel in einem breiteren Fenster.':'Verbreitere dein Browserfenster, um weiterzuspielen.'}</p>
   </dialog>`;
   doc.body.append(chrome);
   button=ui.querySelector('button');toast=ui.querySelector('aside');blocker=ui.querySelector('dialog');
   blocker.addEventListener('cancel',e=>{e.preventDefault()});
   button.addEventListener('click',e=>{e.stopPropagation();toggle(false)});
   for(const ev of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend'])button.addEventListener(ev,e=>e.stopPropagation());
   button.addEventListener('pointerenter',()=>show(3200));
   doc.addEventListener('fullscreenchange',update);
   doc.addEventListener('webkitfullscreenchange',update);
   doc.addEventListener('fullscreenerror',()=>{pending=false;notify()});
   if(portrait.addEventListener)portrait.addEventListener('change',rotate);else portrait.addListener(rotate);
   window.addEventListener('pageshow',rotate);
   window.addEventListener('orientationchange',settle);
   window.visualViewport?.addEventListener('resize',settle);
   for(const f of doc.querySelectorAll('iframe'))connect(f.contentWindow);
   rotate()
 }
 window.fgDisplay={connect};
 connect(window);
 html.toggleAttribute('data-fg-turn',portrait.matches);
 if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();

