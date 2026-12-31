#!/usr/bin/env node
/* Prüft die Bewegung in Räumen und Figuren: Jeder Raum hat eigene Ebenen, bewegt werden
   nur Lage, Drehung, Größe und Deckkraft, Figuren merken Jakovs Nähe, und wer spricht,
   bewegt sich. Nichts davon verschiebt Füße oder Tippflächen, und alles lässt sich
   abschalten.

     node tests/leben.mjs [--seite <html>] [--bilder <ordner>]                          */
import fs from 'node:fs';
import {chromium,seiteVon,Spieler} from './spieler.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const url=seiteVon(arg('--seite')),bilder=arg('--bilder');if(bilder)fs.mkdirSync(bilder,{recursive:true});
const kapitelVon={museum:1,archive:1,court:1,lab:1,cafe:2,bazaar:2,studio:2,print:3,post:3,station:3,truck:4,quay:5,inn:5,kitchen:6,ruin:7,lake:7};
const befunde=[];let geprueft=0;
const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(was)};
const browser=await chromium.launch({args:['--mute-audio']});
async function sitzung(name,mehr={},groesse={width:1180,height:820}){
 const sp=await Spieler.starte(browser,{url,faktor:1,touch:true,groesse,name,speicher:{'gavan41-v5-prefs':JSON.stringify({mute:true,motion:true,fast:true,gelernt:true,...mehr})}});
 const p=sp.page;await p.waitForFunction(()=>mode==='film'||mode==='home');if(await p.evaluate(()=>mode)==='film')await sp.treffe('#skip');await p.waitForFunction(()=>mode==='home');
 return Object.assign(sp,{async raum(room,x=50){
  await p.evaluate(d=>loadGame(d),{v:2,ch:kapitelVon[room],room,x,dir:1,flags:{},notes:[],asked:{},bag:[],stamp:Date.now()});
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
 for(const r of Object.keys(kapitelVon)){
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
const start=Date.now();
await Promise.all([raeume(),figuren(),gespraech(),schalter()]);
await browser.close();
for(const b of befunde)console.log('✗ '+b);
console.log(befunde.length?`${befunde.length} Befunde bei ${geprueft} Prüfungen`:`Bewegung in Ordnung · ${geprueft} Prüfungen · ${Math.round((Date.now()-start)/1000)} s`);
process.exit(befunde.length?1:0);
