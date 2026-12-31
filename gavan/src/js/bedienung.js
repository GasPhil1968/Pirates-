/* Bedienung. Ein Tippen tut das Naheliegende, langes Drücken sieht nur hin. Ein Verbmenü
   gibt es nicht. Alles, was Finger, Maus und Tasten an einem Ziel auslösen, steht hier:
   die Zeiten, das Schild am Ziel, der Ring um den Finger, die Erklärung beim ersten Mal.
   Was ein Ziel dann tut, steht bei hot() und npc() in den Kapiteln. act(z) in buehne.js
   ist die Haupthandlung, act(z,true) das Ansehen. */
const griff={
 lang:430,     // so lange halten, dann wird angesehen (Millisekunden)
 ruhig:130,    // erst danach erscheinen Ring und Schild, ein kurzes Tippen flackert nicht
 spiel:16,     // so weit darf der Finger dabei wandern (Bildpunkte)
 finger:46,    // so viel Platz lässt das Schild um den Finger (Bildpunkte)
 lehre:11000   // so lange steht die Erklärung, wenn niemand sie braucht
};
let gehalten=null,taubBis=0,taubFinger=null,gemeint=null,bestaetigt='',lehreUhr;

/* Nach einer Berührung liefert der Browser oft noch einen Klick. Der träfe schon die erste
   Zeile der Beschreibung. Darum ist das Spiel für Klicks taub, solange der Finger nach dem
   langen Drücken noch liegt, und danach für den Klick desselben Fingers. Wie spät er
   ankommt, ist gleich: Auf einem langsamen Gerät kann das dauern. Browser, die beim Klick
   keinen Finger nennen, werden an der Zeit der Berührung gemessen, nicht an der Ankunft. */
const taub=(p,ms=400)=>{taubBis=p.timeStamp+ms;taubFinger=p.pointerId};
for(const n of ['pointerdown','keydown'])document.addEventListener(n,()=>{taubBis=0;taubFinger=null},true);
for(const n of ['pointerup','pointercancel'])document.addEventListener(n,p=>{if(taubBis)taub(p)},true);
for(const n of ['click','contextmenu'])document.addEventListener(n,e=>{if(e.timeStamp<taubBis||taubFinger!==null&&e.pointerId===taubFinger){e.preventDefault();e.stopImmediatePropagation()}},true);

/* Macht ein Element haltbar. tipp: kurz angetippt · lang: gehalten · an/aus: Finger liegt
   auf oder ist weg. Maus und Tastatur lösen tipp über den gewöhnlichen Klick aus. */
function haltbar(e,{tipp,lang,an=()=>{},aus=()=>{}}){
 e.onclick=p=>{p.stopPropagation();loslassen();tipp()};
 e.oncontextmenu=p=>{p.preventDefault();p.stopPropagation();if(loslassen()?.finger)taubBis=Infinity;lang()};
 e.addEventListener('pointerdown',p=>{
  loslassen();if(p.button>0||!p.isPrimary)return;
  const h=gehalten={e,tipp,aus,id:p.pointerId,finger:p.pointerType!=='mouse',x:p.clientX,y:p.clientY,uhren:[]};
  an(h);
  h.uhren.push(setTimeout(()=>{ring(h.x,h.y);an(h,true)},griff.ruhig),setTimeout(()=>{
   ring(h.x,h.y,true);gehalten=null;aus();taubBis=Infinity;
   if(navigator.userActivation?.hasBeenActive)navigator.vibrate?.(14);
   lang()
  },griff.lang))
 })
}
function loslassen(){
 const h=gehalten;if(!h)return;
 gehalten=null;h.uhren.forEach(clearTimeout);el('ring');h.aus();return h
}
document.addEventListener('pointermove',p=>{
 const h=gehalten;if(!h||p.pointerId!==h.id||Math.hypot(p.clientX-h.x,p.clientY-h.y)<=griff.spiel)return;
 if(h.finger){h.uhren.forEach(clearTimeout);h.uhren=[];el('ring')}else loslassen()
});
document.addEventListener('pointerup',p=>{
 if(gehalten?.id!==p.pointerId)return;
 const h=loslassen();
 // Auch wenn der Finger etwas gerutscht ist: Hebt er sich über dem Ziel, war es ein Tippen.
 if(h.finger&&h.e.isConnected&&h.e.contains(document.elementFromPoint(p.clientX,p.clientY))){taub(p);h.tipp()}
});
document.addEventListener('pointercancel',loslassen);
function ring(x,y,voll=false){
 const b=stage.getBoundingClientRect(),r=$('ring');
 r.style.left=(x-b.left)/b.width*100+'%';r.style.top=(y-b.top)/b.height*100+'%';
 r.innerHTML=`<svg class="${voll?'voll':''}" style="--rest:${griff.lang-griff.ruhig}ms" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle class="lauf" cx="50" cy="50" r="44" pathLength="1"/></svg>`;
 if(voll){const da=r.firstChild;setTimeout(()=>{if(da.isConnected)el('ring')},320)}
}

/* Ein Ziel im Raum: unsichtbare Fläche, bei Figuren etwas breiter als der Körper. */
function zielknopf(z){
 const b=document.createElement('button');
 b.className='hot';b.dataset.hot=z.id;b.setAttribute('aria-label',z.title);
 b.setAttribute('aria-description',z.verb+(z.look?'. Lange drücken: ansehen.':'.'));
 b.style.cssText=`left:${z.x}%;top:${z.y}%;width:${z.w}%;height:${z.h}%`;
 const frei=()=>['room','moveFree'].includes(mode),maus=e=>e.pointerType==='mouse';
 b.onpointerenter=e=>{if(maus(e)&&frei())meine(z,b,z.verb)};
 b.onpointerleave=e=>{if(maus(e))vergiss(z)};
 b.onfocus=()=>{if(b.matches(':focus-visible')&&frei())meine(z,b,z.verb)};b.onblur=()=>vergiss(z);
 haltbar(b,{
  tipp:()=>press(z),lang:()=>press(z,true),
  an:(h,liegt)=>{if(frei())meine(z,b,liegt&&z.look?'Ansehen':liegt||!h.finger?z.verb:'',h.finger?h:null)},
  aus:()=>{if(bestaetigt!==z.id)vergiss(z)}
 });
 z.knopf=b;return b
}
/* Hebt das Ziel leicht hervor. Ohne Wort bleibt es beim Licht, sonst steht ein Schild daneben. */
function meine(z,b,wort='',finger=null){
 vergiss();
 gemeint=z.verb==='Ansprechen'&&roomActors[z.id]||b;gemeint._ziel=z;gemeint.classList.add('gemeint');
 if(wort)schild(z,selected?inventory[selected][1]+' + '+z.title:z.title,wort,finger)
}
function vergiss(z){if(z&&gemeint?._ziel!==z)return;gemeint?.classList.remove('gemeint');gemeint=null;el('hover')}
/* Das Schild probiert Plätze rund um das Ziel. Es deckt keinen Kopf, keine Schaltfläche und
   keinen Finger zu und liegt bei Figuren am liebsten unter den Füßen. */
function schild(z,name,wort,finger){
 el('hover',`${name}<small>${wort}</small>`);
 const p=$('hover'),W=stage.clientWidth,H=stage.clientHeight,w=p.offsetWidth,h=p.offsetHeight,rand=W*.012,figur=gemeint!==z.knopf;
 const X=(z.x-z.w/2)*W/100,Y=(z.y-z.h/2)*H/100,B=z.w*W/100,T=z.h*H/100,rahmen=stage.getBoundingClientRect(),tabu=[];
 for(const a of Object.values(roomActors)){
  const hoch=a._size*(a._depth||1)*H/100,x=parseFloat(a.style.left)*W/100,oben=H-parseFloat(a.style.bottom)*H/100-hoch;
  tabu.push([x-hoch*.15,oben-hoch*.03,hoch*.3,hoch*.27,30],[x-hoch*.13,oben+hoch*.24,hoch*.26,hoch*.76,a===gemeint?.4:1.2])
 }
 for(const k of all('#hud .sq')){const r=k.getBoundingClientRect();tabu.push([r.left-rahmen.left,r.top-rahmen.top,r.width,r.height,5])}
 if(finger){const d=griff.finger;tabu.push([finger.x-rahmen.left-d,finger.y-rahmen.top-d,2*d,2*d,8])}
 if(!figur)tabu.push([X,Y,B,T,1]);
 let beste=null;
 for(const x of [X+B/2-w/2,X,X+B-w,X+B+rand,X-w-rand])for(const y of [Y+T+rand,Y-h-rand,Y+T-h,Y+T*.7-h/2,Y+T/2-h/2]){
  const u=lim(x,rand,W-w-rand),v=lim(y,rand,H-h-rand);
  const preis=tabu.reduce((n,[a,b,c,d,k])=>n+k*Math.max(0,Math.min(u+w,a+c)-Math.max(u,a))*Math.max(0,Math.min(v+h,b+d)-Math.max(v,b)),0)/(w*h)+Math.hypot(u+w/2-X-B/2,v+h/2-Y-T/2)/W*.6;
  if(!beste||preis<beste[0]-1e-6)beste=[preis,u,v]
 }
 p.style.left=beste[1]/W*100+'%';p.style.top=beste[2]/H*100+'%'
}
/* Was sich nicht zurücknehmen lässt, trägt z.sicher und will zweimal angetippt sein. */
function press(z,ansehen=false){
 if(mode==='moveFree'){walkSerial++;roomActors.j.classList.remove('moving');pose(roomActors.j);mode='room'}
 if(mode!=='room')return;
 ansehen=ansehen&&!!z.look;
 if(z.sicher&&!ansehen&&!selected&&bestaetigt!==z.id){bestaetigt=z.id;sound(z.sicher===true?'click':z.sicher);meine(z,z.knopf,`${z.verb}? Noch einmal tippen.`);return}
 if(ansehen)gelernt();
 vergessen();hideTips();act(z,ansehen)
}
function vergessen(){bestaetigt='';vergiss()}

/* Einmal, im ersten Raum: Tippen handelt, Halten sieht an. Steht unten, wo keine Figur
   den Kopf hat, hält nichts auf und kommt nicht wieder, sobald jemand etwas angesehen hat. */
const finger=lang=>`<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="18" cy="13" r="${lang?10:5}"/>${lang?'<circle class="lauf" cx="18" cy="13" r="10" pathLength="1"/>':''}<path d="M15 40c-4-4-7-9-8-13 1-2 4-2 6 1l2 3V14a3 3 0 0 1 6 0v11l9 2c3 1 4 3 4 6l-2 7"/></svg>`;
function erklaere(){
 clearTimeout(lehreUhr);el('lehre');
 if(settings.gelernt||selected||s.room==='threshold')return;
 const maus=!matchMedia('(any-pointer:coarse)').matches;
 el('lehre',`<span>${finger(false)}<b>${maus?'Klicken':'Tippen'}</b>ansprechen, nehmen, benutzen</span><span>${finger(true)}<b>${maus?'Halten oder rechte Taste':'Lange drücken'}</b>ansehen</span>`);
 lehreUhr=setTimeout(gelernt,griff.lehre)
}
function gelernt(){clearTimeout(lehreUhr);el('lehre');if(!settings.gelernt){settings.gelernt=true;write('prefs',settings)}}
