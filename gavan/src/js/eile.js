/* Drei Szenen mit Tempo: der Hof bei Nacht (IV), die Straße ohne Licht (V), der Korb am
   Seil (VIII). Kein Kampf, keine Lebenspunkte. Wer danebengreift, steht sofort wieder an
   derselben Stelle. Im ruhigen Modus wartet die Szene, bis der Spieler so weit ist. Er
   lässt sich in den Einstellungen und mitten in der Szene einschalten.
     await szeneMitTempo(kennung,html,spiel=>({takt(t,dt){…},taste(k){…}}))
   spiel.ende() beendet die Szene, spiel.fehler() zählt einen Fehlschlag. Zeit in Millisekunden.
   Alles Bewegte sind DOM-Elemente mit transform und opacity. */
const eile={lauf:1,frei:false};   // lauf: Tests stellen die Uhr langsamer · frei: Jetzt ist der richtige Augenblick
const gemach=()=>settings.ruhig??!settings.motion;
function szeneMitTempo(k,html,bauen){
 lock();mode='eile';el('speaking');el('msg');
 el('movie',`<div class="eile eile-${k}">${html}</div><button id="ruhig" class="skip"></button>`);
 return new Promise(fertig=>{
  let an=true,zuletzt=performance.now(),t=0,fehl=0;
  const knopf=$('ruhig'),schrift=()=>{knopf.textContent=gemach()?'Ruhiger Modus an':'Ruhiger Modus';knopf.setAttribute('aria-pressed',String(gemach()));knopf.classList.toggle('an',gemach())};
  const taste=e=>{if(mode!=='eile'||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Escape'){knopf.click();return}if([' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))e.preventDefault();spiel.taste?.(e.key,e.repeat)},los=e=>{if(mode==='eile')spiel.los?.(e.key)};
  const griffe={ende(r){if(!an)return;an=false;document.removeEventListener('keydown',taste);document.removeEventListener('keyup',los);el('movie');mode='busy';fertig(r)},fehler(){if(++fehl===2&&!gemach())knopf.classList.add('ruft')}};
  knopf.onclick=e=>{e.stopPropagation();settings.ruhig=!gemach();write('prefs',settings);knopf.classList.remove('ruft');sound('click');schrift()};schrift();
  const spiel=bauen(griffe);document.addEventListener('keydown',taste);document.addEventListener('keyup',los);
  const lauf=()=>{if(!an)return;const j=performance.now(),dt=Math.min(110,j-zuletzt)*eile.lauf;zuletzt=j;t+=dt;spiel.takt?.(t,dt);requestAnimationFrame(lauf)};
  requestAnimationFrame(lauf)
 })
}
/* Eine Figur gleitet geduckt von a nach b. */
function huscht(a,von,bis,ms){
 return new Promise(r=>{
  const t0=performance.now();face(a,bis[0]-von[0]||1);
  const lauf=()=>{const n=lim((performance.now()-t0)*eile.lauf/ms,0,1),x=von[0]+(bis[0]-von[0])*n,y=von[1]+(bis[1]-von[1])*n;
   if(a.dataset.person==='j')fit(a,x,y);else alignActor(a,x,y,heightAt(y)*.95);const duckt=kann(a,'schleicht');if(!duckt)pose(a,Math.floor(n*7)%4,true);else if(n<1)zeigt(a,'schleicht',Math.floor(n*7)%4);else zeigt(a,'deckung',2);if(n<1)requestAnimationFrame(lauf);else{if(!duckt)pose(a);r()}};
  lauf()
 })
}

/* Der Hof bei Nacht. Eine Laterne schwenkt über die Steine. Von Deckung zu Deckung, solange
   sie weit genug weg ist. deckungen: [Wort, x, y]; die erste ist der Anfang. */
const laternenweg={mitte:480,weite:410,dauer:7000,schein:92,sprung:800};
function hofBeiNacht(deckungen,ruf){
 const licht=t=>laternenweg.mitte+laternenweg.weite*Math.sin(t*2*Math.PI/laternenweg.dauer);
 return szeneMitTempo('hof',`<div class="nacht"></div><div class="schein"></div>${deckungen.map(([wort,x,y],i)=>`<button class="deckung" data-decke="${i}" style="left:${pcX(x)}%;top:${pcY(y)}%"><span>${wort}</span></button>`).join('')}<div class="ruf" aria-live="polite"></div>`,spiel=>{
  let wo=0,unterwegs=false,uhr=0;const e=one('.eile .schein'),j=roomActors.j,zweite=roomActors.e,punkt=i=>deckungen[i].slice(1),daneben=([x,y])=>y>450?[x-22,y+48]:[x-.47*heightAt(y),y+.1*heightAt(y)];   // Ester, geduckt neben ihm
  /* Sicher ist ein Sprung, wenn der Schein bis zur Ankunft keinen Punkt des Wegs berührt. */
  const sicher=()=>{const [a]=punkt(wo),[b]=punkt(wo+1),l=Math.min(a,b)-laternenweg.schein,r=Math.max(a,b)+laternenweg.schein;for(let d=0;d<=laternenweg.sprung;d+=100){const x=licht(uhr+d);if(x>l&&x<r)return false}return true};
  const zeige=()=>all('.deckung').forEach((b,i)=>{b.hidden=i!==wo+1});
  const spring=async()=>{
   if(unterwegs||wo>=deckungen.length-1)return;unterwegs=true;const gut=sicher(),von=punkt(wo),ziel=punkt(wo+1),bis=gut?ziel:[von[0]+(ziel[0]-von[0])*.4,von[1]+(ziel[1]-von[1])*.4];
   const gleite=(a,p,q,ms)=>Promise.all([huscht(j,p,q,ms),zweite&&huscht(zweite,daneben(p),daneben(q),ms)]);
   if(gut){sound('cloth');await gleite(j,von,ziel,laternenweg.sprung);wo++;sound('put');if(wo===deckungen.length-1){pose(j);pose(zweite);return spiel.ende()}}
   else{await gleite(j,von,bis,360);one('.eile')?.classList.add('ertappt');sound('reject');el2('.eile .ruf',ruf());await gleite(j,bis,von,300);one('.eile')?.classList.remove('ertappt');spiel.fehler()}
   unterwegs=false;zeige()
  };
  fit(j,...punkt(0));if(kannJakov('deckung'))zeigt(j,'deckung',2);if(zweite){zweite._gang?.ende();alignActor(zweite,...daneben(punkt(0)),heightAt(punkt(0)[1])*.95);if(kannEster('deckung'))zeigt(zweite,'deckung',2)}
  all('.deckung').forEach(b=>b.onclick=ev=>{ev.stopPropagation();spring()});zeige();
  return {taste:k=>{if([' ','Enter','ArrowRight','ArrowUp'].includes(k))spring()},takt(t,dt){
   // Im ruhigen Modus bleibt die Laterne stehen, sobald der Weg frei ist.
   if(!(gemach()&&(unterwegs||sicher())))uhr+=dt;
   eile.frei=!unterwegs&&sicher();e.style.transform=`translateX(${(licht(uhr)-480)/9.6}cqw)`;one('.eile').classList.toggle('jetzt',eile.frei)
  }}
 })
}
const el2=(q,t)=>{const e=one(q);if(e)e.textContent=t};

/* Der Korb am Seil. In der Bö hält man fest, in der Ruhe danach gibt man Seil. Wer in der
   Bö loslässt, dem schwingt der Korb gegen den Fels und rutscht ein Stück zurück. */
const wind={ruhe:1900,boe:1700};
function korbAmSeil(stufen,rufe){
 return szeneMitTempo('korb',`<div class="tau${gibt('schacht')?' gemalt':''}"><i class="last${gibt('korb')?'':' form'}"${gibt('korb')?` style="background-image:url('${art('korb')}')"`:''}>${gibt('korb')?'':'<span>Korb · Bild fehlt noch</span>'}</i></div><div class="boe"></div><button id="seil"><b>Seil geben</b></button><div class="ruf" aria-live="polite"></div>`,spiel=>{
  let hoch=0,boe=false,rest=wind.ruhe*.8,gegeben=false,schwung=0;const e=one('.eile'),tau=one('.eile .tau');
  const wechsle=b=>{boe=b;gegeben=false;rest=b?wind.boe:wind.ruhe;e.classList.toggle('weht',b);if(b)sound('breath');el2('.eile .ruf',b?rufe.halt:rufe.gib)};
  const gib=()=>{
   if(!boe&&gegeben)return;
   if(boe){schwung=1;hoch=Math.max(0,hoch-1);sound('rattle');el2('.eile .ruf',rufe.nein);spiel.fehler()}
   else{gegeben=true;hoch++;sound('rope');if(hoch>=stufen)return spiel.ende()}
   tau.style.setProperty('--hoch',hoch/stufen)
  };
  $('seil').onclick=ev=>{ev.stopPropagation();gib()};wechsle(false);tau.style.setProperty('--hoch',0);
  return {taste:(k,noch)=>{if(!noch&&[' ','Enter','ArrowUp'].includes(k))gib()},takt(t,dt){
   // Im ruhigen Modus wartet der Wind, bis der Spieler Seil gegeben hat.
   if(!(gemach()&&!boe&&!gegeben))rest-=dt;if(rest<=0)wechsle(!boe);
   schwung*=Math.pow(.9992,dt);eile.frei=!boe&&!gegeben&&rest>160;e.classList.toggle('jetzt',eile.frei);
   tau.style.transform=`rotate(${((boe?3.4:.7)*Math.sin(t/430)+schwung*8*Math.sin(t/170)).toFixed(2)}deg)`
  }}
 })
}
/* Die Straße ohne Licht. Jemand ruft, was er sieht, ein wenig früher, als es da ist. Gelenkt
   wird mit zwei großen Flächen. rufe: [Text, freie Seite -1 links oder 1 rechts, Hindernis]. */
const fahrt={frist:3000,pause:900};
function strasseOhneLicht(rufe,wer,flucht){
 return szeneMitTempo('strasse',`<div class="bahn"><div class="hindernis"><b></b></div></div><div class="haube">${gibt('strasse-wagen')?'':'<span>Motorhaube · Bild fehlt noch</span>'}</div><button class="lenke links" data-lenke="-1" aria-label="Nach links"><i>‹</i></button><button class="lenke rechts" data-lenke="1" aria-label="Nach rechts"><i>›</i></button><div class="ruf" aria-live="polite"></div>`,spiel=>{
  let n=0,rest=fahrt.pause,da=false,steht=false;const h=one('.hindernis'),b=one('.bahn'),ruf=t=>el2('.eile .ruf',t?names[wer].split(' ')[0]+': „'+t+'“':'');
  const wagen='strasse-wagen';if(gibt(wagen)){const e=one('.haube');e.classList.add('gemalt');e.style.backgroundImage=`url("${art(wagen)}")`}
  const naechstes=()=>{da=false;h.style.opacity=0;ruf('');rest=fahrt.pause};
  const steh=()=>{steht=true;da=false;one('.eile').classList.add('steht');sound('rattle');h.style.opacity=0;ruf('');spiel.fehler();el2('.eile .ruf',flucht());rest=1500};
  const lenke=r=>{
   if(steht||!da)return;b.style.setProperty('--kurve',r*-7+'cqw');sound('turn');
   if(r!==rufe[n][1])return steh();
   da=false;n++;if(n>=rufe.length){spiel.ende();return}
   naechstes()
  };
  all('.lenke').forEach(k=>k.onclick=e=>{e.stopPropagation();lenke(+k.dataset.lenke)});
  return {taste:k=>{if(k==='ArrowLeft')lenke(-1);if(k==='ArrowRight')lenke(1)},takt(t,dt){
   eile.frei=da?rufe[n][1]:false;
   if(!da){rest-=dt;if(rest>0)return;
    if(steht){steht=false;one('.eile').classList.remove('steht')}
    const [text,seite,art_]=rufe[n];da=true;rest=fahrt.frist;ruf(text);b.style.setProperty('--kurve','0cqw');const bild='strasse-'+art_;
    h.style.setProperty('--seite',-seite);h.firstChild.textContent=gibt(bild)?'':art_[0].toUpperCase()+art_.slice(1);h.style.backgroundImage=gibt(bild)?`url("${art(bild)}")`:'';h.classList.toggle('form',!gibt(bild));return}
   // Im ruhigen Modus hält das Hindernis auf halbem Weg an.
   if(!(gemach()&&rest<fahrt.frist*.5))rest-=dt;
   const nah=1-rest/fahrt.frist;h.style.opacity=lim(nah*2.2-.35,0,1);h.style.setProperty('--nah',.12+nah*nah*1.1);
   if(rest<=0)steh()
  }}
 })
}
