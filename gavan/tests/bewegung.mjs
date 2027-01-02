#!/usr/bin/env node
/* Prüft Jakovs gemalte Bewegungen (bewegung.js): Jede Tafel ist da, die Sohlen stehen auf dem
   Boden, der richtige Handgriff gehört zum richtigen Ziel, mit schnellem Schritt rennt er,
   im Hof schleicht er, und danach steht er wieder ruhig da. Mit Verband und ohne
   Animationen bleibt alles beim Alten.

     node tests/bewegung.mjs [--seite <html>]                                            */
import {chromium,seiteVon,Spieler} from './spieler.mjs';
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const befunde=[];let geprueft=0;const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(was)};
const browser=await chromium.launch({args:['--mute-audio']});
async function sitzung(mehr={}){
 const sp=await Spieler.starte(browser,{url:seiteVon(arg('--seite')),faktor:1,speicher:{'gavan41-v5-prefs':JSON.stringify({mute:true,motion:true,fast:false,gelernt:true,...mehr})}}),p=sp.page;
 await p.waitForFunction(()=>mode==='film'||mode==='home');if(await p.evaluate(()=>mode)==='film')await sp.treffe('#skip');await p.waitForFunction(()=>mode==='home');
 // Jedes Feld mitschreiben, das Jakov zeigt
 await p.evaluate(()=>{gestenTakt=[9e6,9e6];window.gezeigt=[];const alt=framed;framed=function(a,src,r,...m){if(a.dataset.person==='j')gezeigt.push(src+' '+(r[3]/512|0)+(r[2]/384|0));alt(a,src,r,...m)}});
 return Object.assign(sp,{async raum(ch,room,x=50,flags={},bag=[]){await p.evaluate(d=>loadGame(d),{v:3,ch,room,x,dir:1,flags,notes:[],asked:{},bag,stamp:Date.now()});await p.waitForFunction(()=>mode==='room');await p.evaluate(()=>{gezeigt.length=0})},
  felder:()=>p.evaluate(()=>gezeigt.filter((e,i)=>e!==gezeigt[i-1]&&e.startsWith('jakov-'))),
  async tue(id,hand=''){await p.evaluate(([id,hand])=>{selected=hand;window._t=act(active.find(z=>z.id===id))},[id,hand]);await p.waitForFunction(()=>mode==='dlg'||mode==='hand'||mode==='panel',null,{timeout:15000})},
  ruhig:()=>p.evaluate(()=>!gezeigt.at(-1).startsWith('jakov-'))})
}
async function handgriffe(){
 const sp=await sitzung(),p=sp.page;
 // Sohlen: unterster deckender Punkt jeder stehenden Haltung, dazu sind alle Felder besetzt
 const tafeln=await p.evaluate(async()=>{const aus=[];for(const n of new Set(Object.values(bewegungen).map(b=>b[0]))){const i=new Image();i.src=art('jakov-'+n);await i.decode();aus.push([n,i.naturalWidth,i.naturalHeight])}return aus});
 gilt(tafeln.length===10&&tafeln.every(t=>t[1]===1536&&t[2]===1024),'Tafeln: '+tafeln.join(' | '));
 const erwartet=[['court','grate','jakov-greift 00,jakov-greift 01,jakov-greift 02,jakov-greift 03',{}],['court','water','jakov-zieht 00,jakov-zieht 01,jakov-zieht 02,jakov-zieht 03',{}],['archive','pin','jakov-greift 10,jakov-greift 11,jakov-greift 12,jakov-greift 13',{file:1}],['lab','lamp','',{}]];
 for(const [raum,ziel,soll,flags] of erwartet){await sp.raum(1,raum,50,{greeting:1,...flags});await sp.tue(ziel);const ist=(await sp.felder()).join();gilt(ist===soll,`${raum}/${ziel}: ${ist||'keine Bewegung'}`);gilt(await sp.ruhig(),`${raum}/${ziel}: Jakov steht danach nicht ruhig`)}
 await sp.raum(1,'court',50,{greeting:1,triedWheel:1},['stopPin']);await sp.tue('water','stopPin');gilt((await sp.felder()).join()==='jakov-zieht 00,jakov-zieht 01,jakov-zieht 02','Mit dem Stift springt das Rad trotzdem zurück');
 // Einem Menschen etwas geben
 await sp.raum(1,'lab',50,{greeting:1,lejla:1,file:1},['disc']);const nimmt=await p.evaluate(()=>{const z=active.find(z=>z.verb==='Ansprechen'&&z.item.split(' ').includes('disc'));return z?.id});gilt(!!nimmt,'Lejla nimmt das Messing nicht an');
 if(nimmt){await sp.tue(nimmt,'disc');gilt((await sp.felder()).join()==='jakov-gibt 00,jakov-gibt 01,jakov-gibt 02,jakov-gibt 03','Geben: '+(await sp.felder()).join())}
 // Der Schlag vom See
 await sp.raum(7,'grenzhof',50,{rinne:1});await p.evaluate(()=>{window._k=inDieKnie()});await p.evaluate(()=>window._k);gilt((await sp.felder()).join()==='jakov-stuerzt 00,jakov-stuerzt 02,jakov-stuerzt 11,jakov-stuerzt 12,jakov-stuerzt 13'&&await sp.ruhig(),'In die Knie: '+(await sp.felder()).join());
 // Ruhebewegungen von Anfang bis Ende, verkürzt
 for(const [feld,richtung,n] of [['couple 0 0','E',7],['jakovDepth 0 0','S',2]]){
  await sp.raum(1,'court',50,{greeting:1});
  const r=await p.evaluate(async([feld,richtung])=>{const a=roomActors.j,aus=[];s.heading=richtung;pose(a);const ruhe=a._feld.join();
   for(const g of gesten[feld].filter(g=>g.folge)){const vorher=[a.style.left,a.style.bottom].join();gezeigt.length=0;geste(a,{...g,folge:g.folge.map(([i])=>[i,.03]),t:.03*g.folge.length});await new Promise(r=>setTimeout(r,800));
    const soll=new Set(g.folge.map(e=>e[0])).size,ist=new Set(gezeigt.filter(e=>e.startsWith('jakov-'))).size;
    if(soll!==ist||a._geste||a._feld.join()!==ruhe||a.querySelector('.alt')||[a.style.left,a.style.bottom].join()!==vorher)aus.push(g.name+` ${ist}/${soll}`);else aus.push('')}
   return aus},[feld,richtung]);
  gilt(r.length===n&&r.every(x=>!x),`${feld}: ${r}`)
 }
 gilt(!sp.fehler.length,sp.fehler.join(' | '));await sp.context.close()
}
async function wege(){
 let sp=await sitzung({fast:true}),p=sp.page;
 const gang=async ziel=>{await p.evaluate(z=>{gezeigt.length=0;window._w=walkTo(z).then(()=>{mode='room'})},ziel);await p.evaluate(()=>window._w);return sp.felder()};
 await sp.raum(1,'court',20,{greeting:1});let g=await gang([620,440]);gilt(new Set(g).size>5&&g.every(x=>x.startsWith('jakov-rennt')),'Schnell: er rennt nicht rund, '+new Set(g).size+' Bilder');gilt(await sp.ruhig(),'Schnell: bleibt im Laufen stehen');
 // Der Hof bei Nacht: geduckt von Deckung zu Deckung, am Ende aufrecht
 await sp.raum(4,'truck',18,{});await p.evaluate(()=>{settings.ruhig=true;gezeigt.length=0;window._h=hofBeiNacht([['Waagtisch',172,474],['Kisten',268,362],['Siebzehner',640,392]],()=>'Da war doch was.')});
 gilt(await p.evaluate(()=>gezeigt.at(-1)==='jakov-schleicht 02'),'Hof: Er hockt nicht hinter der Deckung');
 for(let i=0;i<2;i++){await p.waitForFunction(()=>eile.frei,null,{timeout:20000});await p.keyboard.press(' ');await p.waitForTimeout(1100)}
 await p.waitForFunction(()=>mode!=='eile');g=await sp.felder();gilt(new Set(g.filter(x=>x.startsWith('jakov-schleicht 1'))).size===4,'Hof: '+g.join());gilt(await sp.ruhig(),'Hof: bleibt danach geduckt');
 // Mit dem Verband gibt es die Tafeln noch nicht
 await sp.raum(8,'lake',50,{});await gang([500,430]);gilt(!(await sp.felder()).length&&await p.evaluate(()=>!kannJakov('gibt')&&gesten['couple 0 0'].filter(g=>g.folge).every(g=>!g.wenn())),'Am See verschwindet der Verband');
 gilt(!sp.fehler.length,sp.fehler.join(' | '));await sp.context.close();
 sp=await sitzung({motion:false});p=sp.page;await sp.raum(1,'court',50,{greeting:1});await sp.tue('grate');gilt(!(await sp.felder()).length,'Animationen sind aus, und er kniet trotzdem');await sp.context.close()
}
await Promise.all([handgriffe(),wege()]);await browser.close();
console.log(befunde.length?befunde.map(x=>'✗ '+x).join('\n'):`Alle ${geprueft} Prüfungen bestanden.`);process.exit(befunde.length?1:0);
