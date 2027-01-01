#!/usr/bin/env node
/* Prüft die Bewegung in Räumen und Figuren: Jeder Raum hat eigene Ebenen, bewegt werden
   nur Lage, Drehung, Größe und Deckkraft, Figuren merken Jakovs Nähe, und wer spricht,
   bewegt sich. Wer wartet, tut alle acht bis fünfzehn Sekunden eine Kleinigkeit, nie zwei
   zugleich und nie im Reden oder Gehen. Nichts davon verschiebt Füße oder Tippflächen, und alles lässt sich
   abschalten.

     node tests/leben.mjs [--seite <html>] [--bilder <ordner>] [--teil ruhe]            */
import fs from 'node:fs';
import {chromium,seiteVon,Spieler} from './spieler.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const url=seiteVon(arg('--seite')),bilder=arg('--bilder');if(bilder)fs.mkdirSync(bilder,{recursive:true});
const kapitelVon={museum:1,archive:1,court:1,lab:1,cafe:2,bazaar:2,studio:2,print:3,post:3,station:3,truck:4,quay:5,inn:5,kitchen:6,ruin:8,lake:8,saal:0,bruecke:4};const nurStand=['saal','bruecke'];
const befunde=[];let geprueft=0;
const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(was)};
const browser=await chromium.launch({args:['--mute-audio']});
async function sitzung(name,mehr={},groesse={width:1180,height:820}){
 const sp=await Spieler.starte(browser,{url,faktor:1,touch:true,groesse,name,speicher:{'gavan41-v5-prefs':JSON.stringify({mute:true,motion:true,fast:true,gelernt:true,...mehr})}});
 const p=sp.page;await p.waitForFunction(()=>mode==='film'||mode==='home');if(await p.evaluate(()=>mode)==='film')await sp.treffe('#skip');await p.waitForFunction(()=>mode==='home');
 return Object.assign(sp,{async raum(room,x=50,flags={}){
  await p.evaluate(d=>loadGame(d),{v:3,ch:kapitelVon[room],room,x,dir:1,flags,notes:[],asked:{},bag:[],stamp:Date.now()});
  await p.waitForFunction(()=>mode==='room')
 }})
}
/* Alles, was sich gerade bewegt, mit den Eigenschaften, die es ändert. */
const bewegt=p=>p.evaluate(()=>document.getAnimations().filter(a=>a.effect.target?.closest('#painting,#people,#speaking')).map(a=>{
 const e=a.effect.target;return {wer:e.className||e.tagName,wo:e.closest('[id]').id,eigen:[...new Set(a.effect.getKeyframes().flatMap(k=>Object.keys(k)))].filter(k=>!['offset','computedOffset','easing','composite'].includes(k))}}));
const erlaubt=new Set(['transform','opacity','scale','rotate','translate']);

/* 1. Räume: eigene Ebenen, nichts ragt weit heraus, Ruhelage gleich dem Gemälde. */
async function raeume(){
 const sp=await sitzung('Räume'),p=sp.page,arten=new Map();
 for(const r of Object.keys(kapitelVon).filter(r=>!nurStand.includes(r))){
  await sp.raum(r);const alles=await bewegt(p),ebenen=alles.filter(a=>a.wo==='painting');
  gilt(ebenen.length>1,`${r}: keine bewegten Ebenen`);
  for(const a of alles)gilt(a.eigen.every(k=>erlaubt.has(k)),`${r}: ${a.wer} bewegt ${a.eigen}`);
  arten.set(r,await p.evaluate(()=>[...document.querySelectorAll('.lb')].map(e=>[...e.classList][1]+e.style.left+e.style.top).join()));
  const lage=await p.evaluate(()=>[...document.querySelectorAll('.lb')].filter(e=>[e.style.left,e.style.top].some(v=>parseFloat(v)<0)||parseFloat(e.style.left)+parseFloat(e.style.width)>100.01||parseFloat(e.style.top)+parseFloat(e.style.height)>100.01).length);
  gilt(!lage,`${r}: ${lage} Ebenen ragen aus dem Bild`);
  gilt(await p.evaluate(()=>getComputedStyle($('painting')).pointerEvents==='none'||getComputedStyle($('set')).pointerEvents==='none'),`${r}: Die Ebenen fangen Tippen ab`);
  gilt(!await p.evaluate(()=>document.querySelector('canvas')),`${r}: Canvas gefunden`);
  if(bilder)await p.screenshot({path:`${bilder}/raum-${r}.png`})
 }
 gilt(new Set(arten.values()).size===arten.size,'Zwei Räume haben dieselben Ebenen');
 // Der Morgen des 6. April hat ein anderes Bild und andere Bewegung als die Regennacht.
 await sp.raum('kitchen');const nacht=await p.evaluate(()=>document.querySelectorAll('.lb').length);
 await p.evaluate(()=>kulisse('kitchen-morgen'));gilt(await p.evaluate(()=>document.querySelectorAll('.lb').length)<nacht,'Am Morgen brennt der Herd wie in der Nacht');
 gilt(!sp.fehler?.length,'Konsolenfehler: '+sp.fehler?.join(' · '));await sp.context.close()
}
/* 2. Figuren: Köpfe, Nähe an und aus, Füße und Tippflächen bleiben. */
async function figuren(){
 const sp=await sitzung('Figuren'),p=sp.page;
 for(const [r,wer] of [['cafe','r'],['museum','e'],['station','b'],['kitchen','m']]){
  await sp.raum(r);
  const maße=()=>p.evaluate(wer=>{const a=roomActors[wer],z=active.find(z=>z.title===names[wer]);return JSON.stringify([a.style.left,a.style.bottom,a._size,a._depth,z&&[z.x,z.y,z.w,z.h]])},wer);
  const stelle=(weit,seite=1)=>p.evaluate(([wer,weit,seite])=>{const a=roomActors[wer],x=pxX(parseFloat(a.style.left)),y=pxY(100-parseFloat(a.style.bottom)),h=pxY(a._size)*a._depth;fit(roomActors.j,x+seite*weit*h,y)},[wer,weit,seite]);
  const nah=()=>p.evaluate(wer=>roomActors[wer].classList.contains('nah'),wer);
  const kopf=()=>p.evaluate(wer=>{const k=roomActors[wer].querySelector('.kopf');return k?getComputedStyle(k).rotate:'kein Kopf'},wer);
  /* Wartet, bis etwas eintritt. Die Uhr allein taugt nicht: Ist der Rechner beschäftigt,
     hinken Übergänge hinterher. Was nach fünf Sekunden nicht da ist, kommt nicht mehr. */
  const bis=async(frage)=>{for(let n=0;n<50;n++){if(await frage())return true;await p.waitForTimeout(100)}return false};
  /* Ester stützt in Pausen das Kinn in die Hand. Diese Haltung hat keinen eigenen Kopf. */
  const kopfDa=async()=>{await bis(async()=>await kopf()!=='kein Kopf');return kopf()};
  const steht=()=>p.evaluate(wer=>{const k=roomActors[wer].querySelector('.kopf');return !k||!k.getAnimations().some(a=>a instanceof CSSTransition&&a.playState!=='finished')},wer);
  await stelle(2.6);await p.waitForTimeout(100);await bis(steht);const vorher=await maße();gilt(!await nah(),`${r}: ${wer} reagiert aus der Ferne`);
  const ruhig=await kopfDa();gilt(ruhig==='none'||Math.abs(parseFloat(ruhig))<.05,`${r}: Der Kopf von ${wer} steht nicht in Ruhe (${ruhig})`);
  await stelle(.9);gilt(await nah(),`${r}: ${wer} bemerkt Jakov nicht`);
  gilt(await p.evaluate(wer=>roomActors[wer].classList.contains('merkt'),wer),`${r}: ${wer} atmet nicht auf`);
  await bis(async()=>!['none','0deg','kein Kopf'].includes(await kopf()));await bis(steht);const vorn=await kopfDa();gilt(!['none','0deg','kein Kopf'].includes(vorn),`${r}: Der Kopf von ${wer} wendet sich nicht (${vorn}, ${await p.evaluate(wer=>roomActors[wer].className+" "+mode,wer)})`);
  if(bilder)await p.screenshot({path:`${bilder}/nah-${r}.png`});
  gilt(await maße()===vorher,`${r}: Die Nähe hat ${wer} oder die Tippfläche verschoben`);
  await stelle(1.3);gilt(await nah(),`${r}: Die Reaktion von ${wer} flackert an der Grenze`);
  await stelle(.9,-1);await bis(async()=>await kopf()!==vorn);gilt(await kopf()!==vorn,`${r}: ${wer} unterscheidet vorn und hinten nicht`);
  gilt(await bis(()=>p.evaluate(wer=>!roomActors[wer].classList.contains('merkt'),wer)),`${r}: Das Aufatmen von ${wer} hört nicht auf`);
  await stelle(2.6);gilt(!await nah(),`${r}: ${wer} bleibt zugewandt, obwohl Jakov fort ist`);
  gilt(await maße()===vorher,`${r}: Nach der Nähe steht ${wer} anders`)
 }
 gilt(!sp.fehler?.length,'Konsolenfehler: '+sp.fehler?.join(' · '));await sp.context.close()
}
/* 3. Gespräch: Wer redet, nickt und bewegt den Mund, alle Porträts blinzeln, danach ist Ruhe. */
async function gespraech(){
 const sp=await sitzung('Gespräch'),p=sp.page;await sp.raum('cafe');
 await p.evaluate(()=>{window._f=say('r|Der Kaffee ist heiß, und die Zeitung ist von gestern.','Dann lese ich sie morgen.')});
 await p.waitForFunction(()=>mode==='dlg');await p.waitForTimeout(250);
 const lage=()=>p.evaluate(()=>({redet:Object.keys(roomActors).filter(k=>roomActors[k].classList.contains('spricht')).join(),mund:document.getAnimations().filter(a=>a.animationName==='kiefer').map(a=>a.playState+!!a.effect.target.closest('.active')),lider:document.querySelectorAll('.lid').length,nah:roomActors.r.classList.contains('nah')}));
 const eins=await lage();gilt(eins.redet==='r'&&eins.mund.join()==='runningtrue'&&eins.lider===4&&eins.nah,'Rahela spricht, aber: '+JSON.stringify(eins));
 if(bilder)await p.screenshot({path:`${bilder}/gespraech.png`});
 for(const a of await bewegt(p))gilt(a.eigen.every(k=>erlaubt.has(k)),`Gespräch: ${a.wer} bewegt ${a.eigen}`);
 let redet=true;for(let n=0;n<80&&redet;n++){await p.waitForTimeout(100);redet=(await lage()).mund.includes('runningtrue')}
 gilt(!redet,'Der Mund geht weiter, wenn die Zeile längst gelesen ist');
 await p.keyboard.press(' ');await p.waitForTimeout(200);const zwei=await lage();gilt(zwei.redet==='j','Jakov spricht, aber: '+JSON.stringify(zwei));
 await p.keyboard.press(' ');await p.waitForTimeout(200);gilt(!(await lage()).redet,'Nach dem Gespräch redet noch jemand');
 gilt(!sp.fehler?.length,'Konsolenfehler: '+sp.fehler?.join(' · '));await sp.context.close()
}
/* 4. Schalter: Nähe aus, alles aus. */
async function schalter(){
 let sp=await sitzung('Nähe aus',{naehe:false}),p=sp.page;await sp.raum('cafe');
 const heran=()=>p.evaluate(()=>{const a=roomActors.r;fit(roomActors.j,pxX(parseFloat(a.style.left))+60,pxY(100-parseFloat(a.style.bottom)));return a.classList.contains('nah')});
 gilt(!await heran(),'Nähe ist aus, und Rahela reagiert trotzdem');gilt((await bewegt(p)).length>5,'Nähe aus schaltet auch den Rest ab');await sp.context.close();
 sp=await sitzung('Alles aus',{motion:false});p=sp.page;await sp.raum('cafe');gilt(!await heran(),'Animationen sind aus, und Rahela reagiert trotzdem');
 await p.waitForTimeout(200);gilt(!(await bewegt(p)).length,'Animationen sind aus, und es bewegt sich noch etwas');
 gilt(await p.evaluate(()=>[...document.querySelectorAll('.lb')].every(e=>getComputedStyle(e).display==='none')),'Animationen sind aus, und die Ebenen liegen noch da');
 if(bilder)await p.screenshot({path:`${bilder}/aus.png`});
 // Umschalten mitten im Raum wirkt sofort, in beide Richtungen.
 await p.evaluate(()=>{settings.motion=true;prefs()});await p.waitForTimeout(100);gilt((await bewegt(p)).length>5,'Einschalten wirkt erst nach dem Raumwechsel');
 await sp.context.close()
}
/* 5. Ruhebewegungen: Jede Geste jeder Hauptfigur beginnt, bewegt nur Erlaubtes, lässt Füße
   und Tippfläche stehen und räumt hinter sich auf. Ansprechen und Losgehen brechen sie ab. */
async function ruhe(){
 const sp=await sitzung('Ruhe'),p=sp.page,eigene={lab:'l',museum:'e',court:'j',cafe:'r',bruecke:'v'};
 gilt(await p.evaluate(()=>gestenTakt.join())==='8000,15000','Der Takt der Gesten ist nicht acht bis fünfzehn Sekunden');
 await p.evaluate(()=>{gestenTakt=[9e6,9e6]});
 for(const [r,wer] of Object.entries(eigene)){
  await sp.raum(r,50,r==='bruecke'?{yDriver:1}:{});
  const da=await p.evaluate(wer=>!!roomActors[wer],wer);gilt(da,`${r}: ${wer} fehlt`);if(!da)continue;
  const funde=await p.evaluate(async([wer,erlaubt])=>{
   const a=roomActors[wer],aus=[],warte=n=>new Promise(r=>setTimeout(r,n)),leib=a.firstElementChild.firstElementChild;
   const maße=()=>{const z=active.find(z=>z.title===names[wer]);return JSON.stringify([a.style.left,a.style.bottom,a._size,a._depth,z&&[z.x,z.y,z.w,z.h]])};
   const sauber=()=>!a.querySelector('.teil:not(.alt)')&&!a.style.getPropertyValue('--geste-kopf')&&!a.style.getPropertyValue('--geste-leib')&&!a._geste;
   const richtungen=wer==='j'?['E','S','SE','N','NE']:[''];let n=0;
   for(const w of richtungen){
    if(w){s.heading=w;pose(a)}
    const liste=gestenVon(a),feld=a._feld.join(),schnitt=leib.style.clipPath;
    if(!w&&liste===gesten.sonst)aus.push(wer+' hat keine eigenen Gesten');
    for(const g of liste){
     n++;const vorher=maße(),was=`${wer}${w} ${g.kopf||g.leib||g.blick||'Bild '+g.bild}`;geste(a,g);
     const laeuft=a.getAnimations({subtree:true}).filter(x=>x.animationName?.startsWith('idle-'));
     if(!a._geste||!laeuft.length)aus.push(was+': nichts bewegt sich');
     for(const x of laeuft)for(const k of new Set(x.effect.getKeyframes().flatMap(k=>Object.keys(k))))if(!['offset','computedOffset','easing','composite',...erlaubt].includes(k))aus.push(was+' bewegt '+k);
     if(a.firstElementChild.firstElementChild!==leib)aus.push(was+': Der Leib ist nicht mehr das erste Kind');
     if(maße()!==vorher)aus.push(was+': Füße oder Tippfläche verschoben');
     pose(a);if(!sauber()||a._feld.join()!==feld||leib.style.clipPath!==schnitt)aus.push(was+': Ein neues Bild räumt die Geste nicht weg');
     if(maße()!==vorher)aus.push(was+': steht danach anders')
    }
   }
   // Eine ganze Geste bis zum Ende, ohne dass jemand eingreift
   const kurz=gestenVon(a).find(g=>g.kopf);geste(a,{...kurz,t:.3});await warte(900);if(!sauber())aus.push(wer+': Nach der Zeit bleibt etwas stehen');
   const bild=gestenVon(a).find(g=>g.bild);if(bild){const feld=a._feld.join();geste(a,{...bild,t:.3,klang:''});await warte(1300);if(!sauber()||a.querySelector('.alt')||a._feld.join()!==feld)aus.push(wer+': Das andere Bild bleibt stehen')}
   if(n<3)aus.push(`${wer}: nur ${n} Gesten`);return aus
  },[wer,[...erlaubt]]);
  for(const x of funde)gilt(false,`${r}: ${x}`);gilt(true,r)
 }
 gilt(await p.evaluate(()=>!!roomActors.v?.querySelector('.blatt')),'Veit hält an der Brücke kein Blatt');
 // Reden und Gehen
 await sp.raum('cafe');
 gilt(await p.evaluate(()=>{geste(roomActors.r,gestenVon(roomActors.r)[2]);window._f=say('r|Der Kaffee ist heiß.');return !roomActors.r._geste&&!roomActors.r.querySelector('.teil')}),'Rahela wischt weiter, während sie spricht');
 await p.waitForFunction(()=>mode==='dlg');for(let n=0;n<20&&await p.evaluate(()=>mode)!=='room';n++){await p.waitForTimeout(200);await p.keyboard.press(' ')}
 await p.evaluate(()=>{geste(roomActors.j,gestenVon(roomActors.j)[0]);walkTo([640,420])});
 gilt(await p.waitForFunction(()=>roomActors.j.classList.contains('moving')&&!roomActors.j._geste,null,{timeout:4000}).then(()=>true,()=>false),'Jakov geht los und behält die Geste');
 // Jakov sieht sich um und wird dabei unterbrochen: Er steht wieder in seiner Richtung.
 await p.waitForFunction(()=>!roomActors.j.classList.contains('moving'),null,{timeout:8000});
 for(const dir of [1,-1]){
  const blick=await p.evaluate(async dir=>{
   const a=roomActors.j,bild=()=>a.style.transform+a._feld.join(),g=gesten['jakovDepth 0 0'].find(g=>g.dann);
   s.heading='S';s.dir=dir;face(a,dir);pose(a);const vorher=bild();geste(a,{...g,t:.8});const links=bild();
   await new Promise(r=>setTimeout(r,550));const rechts=bild();gesteAus(a);return {wendet:new Set([vorher,links,rechts]).size===3,steht:bild()===vorher}
  },dir);
  gilt(blick.wendet&&blick.steht,`Jakov sieht sich um (${dir}): ${JSON.stringify(blick)}`)
 }
 // Die Uhr, zwanzigmal so schnell: nie zwei zugleich, und von selbst genug.
 await sp.raum('museum');
 const uhr=await p.evaluate(async()=>{
  const alt=geste;let n=0,zwei=0;const kurz=[];geste=(a,g)=>{n++;if(g===a._vorige)kurz.push('zweimal dasselbe');a._vorige=g;return alt(a,{...g,t:.5,klang:''})};gestenTakt=[400,750];
  for(const a of Object.values(roomActors))a._dran=0;
  for(let i=0;i<120;i++){await new Promise(r=>setTimeout(r,100));if(Object.values(roomActors).filter(a=>a._geste).length>1)zwei++}
  geste=alt;return {n,zwei,kurz}
 });
 gilt(uhr.n>2,`Die Uhr hat in zwölf Sekunden nur ${uhr.n} Gesten angestoßen`);gilt(!uhr.zwei,'Zwei Figuren bewegen sich zugleich');gilt(!uhr.kurz.length,'Dieselbe Geste zweimal nacheinander');
 await p.evaluate(()=>{settings.motion=false;prefs()});await p.waitForTimeout(800);gilt(await p.evaluate(()=>Object.values(roomActors).every(a=>!a._geste&&!a.querySelector('.teil:not(.alt)'))),'Animationen sind aus, und eine Geste läuft weiter');
 gilt(!sp.fehler?.length,'Konsolenfehler: '+sp.fehler?.join(' · '));await sp.context.close()
}
/* 6. Hintergründe hängen am Zustand: Brunnen, Saal, Archiv, See. */
async function zustaende(){
 const sp=await sitzung('Zustände'),p=sp.page,zahl=q=>p.evaluate(q=>document.querySelectorAll(q).length,q);
 await sp.raum('court');
 const hof=()=>p.evaluate(()=>({faden:document.querySelectorAll('.lb-rinnt').length,wellen:document.querySelectorAll('.lb-wasser').length,ringe:document.querySelectorAll('.av-ring').length,tropfen:document.querySelectorAll('.av-tropfen').length,still:document.querySelectorAll('#painting>.auflage').length,vorn:document.querySelectorAll('.sceneryCut>.auflage').length,glanz:document.querySelectorAll('#changes .gleam').length}));
 const laeuft=await hof();gilt(laeuft.faden===6&&laeuft.wellen===1&&laeuft.ringe>3&&laeuft.tropfen===4&&!laeuft.still&&!laeuft.vorn,'Der Brunnen läuft, aber: '+JSON.stringify(laeuft));
 if(bilder)await p.screenshot({path:`${bilder}/hof-laeuft.png`});
 await p.evaluate(()=>{f.flow=true;applyChanges()});const steht=await hof();
 gilt(!steht.faden&&!steht.wellen&&steht.ringe===1&&steht.tropfen===4&&steht.still===1&&steht.vorn===1&&steht.glanz<laeuft.glanz,'Der Brunnen steht, aber: '+JSON.stringify(steht));
 gilt(await p.evaluate(()=>{const e=document.querySelector('.av-ring');applyChanges();applyChanges();return e.isConnected}),'Jeder Handgriff im Garten beginnt das Wasser von vorn');
 if(bilder){await p.waitForTimeout(2700);await p.screenshot({path:`${bilder}/hof-steht.png`})}
 await sp.raum('court',50,{flow:true,file:true});const neu=await hof();gilt(neu.still===1&&neu.vorn===1&&!neu.faden,'Nach dem Laden läuft der stehende Brunnen: '+JSON.stringify(neu));gilt(!await zahl('.sinkt'),'Nach dem Laden sinkt das Wasser noch einmal');
 await p.evaluate(()=>{f.disc=true;f.flow=false;applyChanges()});const wieder=await hof();gilt(JSON.stringify(wieder)===JSON.stringify(laeuft),'Das Wasser kommt nicht zurück: '+JSON.stringify(wieder));
 const koepfe={};for(const leute of [80,34,5]){await sp.raum('saal',50,{leute,dia:2});await p.evaluate(()=>applyChanges());koepfe[leute]=await zahl('.lb-haupt')}
 gilt(koepfe[80]>koepfe[34]&&koepfe[34]>koepfe[5]&&koepfe[5]>0,'Im Saal nicken die falschen Köpfe: '+JSON.stringify(koepfe));
 const atem=()=>p.evaluate(()=>{const d=document.querySelector('.dia');return d?getComputedStyle(d,'::after').animationName:'kein Bild'});
 gilt(await atem()==='dia-atem','Das Projektorlicht atmet nicht');await p.evaluate(()=>{f.aus=true;applyChanges()});gilt(await atem()==='kein Bild','Der Projektor ist aus, und das Licht atmet weiter');
 await sp.raum('archive');gilt(await zahl('.av-dust')===38&&await zahl('.av-wolke')===1&&await zahl('.av-dunkelt')===1,'Im Archiv fehlt Staub oder Schatten');
 await sp.raum('lake');gilt(await zahl('.av-tiefe')===2,'Der Rote See liegt still');
 await p.evaluate(()=>{mode='busy';scenePic('schacht')});gilt(await zahl('.av-tiefe')===2&&await zahl('.lb')>3,'Im Felsenschacht bewegt sich nichts');
 for(const a of await p.evaluate(()=>document.getAnimations().filter(a=>a.effect.target?.closest('#atmo,.sceneryCut')).flatMap(a=>a.effect.getKeyframes().flatMap(k=>Object.keys(k)))))if(!['offset','computedOffset','easing','composite',...erlaubt].includes(a))gilt(false,'In der Luft bewegt sich '+a);
 gilt(!sp.fehler?.length,'Konsolenfehler: '+sp.fehler?.join(' · '));await sp.context.close()
}
const start=Date.now();
const teile={raeume,figuren,gespraech,schalter,ruhe,zustaende},nur=arg('--teil');
await Promise.all(Object.entries(teile).filter(([n])=>!nur||nur===n).map(([,t])=>t()));
await browser.close();
for(const b of befunde)console.log('✗ '+b);
console.log(befunde.length?`${befunde.length} Befunde bei ${geprueft} Prüfungen`:`Bewegung in Ordnung · ${geprueft} Prüfungen · ${Math.round((Date.now()-start)/1000)} s`);
process.exit(befunde.length?1:0);
