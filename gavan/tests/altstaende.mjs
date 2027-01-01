#!/usr/bin/env node
/* Ältere Spielstände: Echte Stände aus V4 (altstaende-v4.json, beim Durchspielen der
   alten Fassung gesichert) müssen sich öffnen lassen und an den Anfang des Kapitels
   führen, das erreicht war. Dort liegen genau die Dinge in der Tasche, mit denen das
   Kapitel beginnt, und nur frühere Entscheidungen zählen weiter.

     node tests/altstaende.mjs [--seite <html>]                                      */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,seiteVon,Spieler} from './spieler.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const ordner=path.dirname(fileURLToPath(import.meta.url)),url=seiteVon(arg('--seite'));
const alt=JSON.parse(fs.readFileSync(path.join(ordner,'altstaende-v4.json'),'utf8'));
const roemisch=['','I','II','III','IV','V','VI','VII','VIII'],anfaenge=[,'museum','cafe','print','truck','quay','kitchen','tischhof','ruin'];
const kapitel={museum:1,basar:2,nacht:3,mostar:4,split:5,polje:6,see:8};
const text=o=>JSON.stringify(o),jobs=[];

/* Jeder Stand einmal als automatischer Stand und einmal auf Platz 2. */
for(const [name,stand] of Object.entries(alt)){
 const wo=/^(museum|basar|nacht|mostar|split|polje|see)-/.exec(name)?.[1];if(!wo)continue;
 jobs.push({name,async lauf(sp,meldet){
  const ch=kapitel[wo];
  await sp.treffe('#slots','Spielstände');
  const zeile=await sp.page.evaluate(()=>[...document.querySelectorAll('[data-slot]')].map(b=>b.querySelector('small').textContent));
  if(!zeile[0].startsWith(`Älterer Stand · ${roemisch[ch]} · `))meldet(`Anzeige des automatischen Stands: ${zeile[0]}`);
  if(!zeile[2].startsWith(`Älterer Stand · ${roemisch[ch]} · `))meldet(`Anzeige auf Platz 2: ${zeile[2]}`);
  if(zeile[1]!=='Leer'||zeile[3]!=='Leer')meldet('Leere Plätze zeigen etwas an: '+zeile);
  await sp.page.evaluate(()=>{window.meldungen=[];const m=document.getElementById('msg');new MutationObserver(()=>m.textContent&&meldungen.push(m.textContent)).observe(m,{childList:true})});   // Der Hinweis verschwindet nach vier Sekunden
  await sp.treffe(`[data-slot="${name.endsWith('anfang')?'auto':'2'}"]`,'Älterer Stand');
  const z=await sp.weiter(),lage=await sp.page.evaluate(c=>({beginn:beginnings[c],mit:carried({...s.flags},c),meldungen,importiert:!!s.imported}),ch);
  if(z.mode!=='room'||z.ch!==ch||z.room!==anfaenge[ch])meldet(`Einstieg in Kapitel ${z.ch}, ${z.room} statt ${ch}, ${anfaenge[ch]}`);
  if(!lage.meldungen.some(t=>/^Älterer Stand/.test(t)))meldet('Kein Hinweis auf den Einstieg am Anfang des Kapitels');
  if(lage.importiert)meldet('Der Stand gilt weiter als älterer Stand');
  if(text(z.bag)!==text(lage.beginn[3]))meldet(`Tasche ${z.bag} statt ${lage.beginn[3]}`);
  const soll=await sp.page.evaluate(([f,c])=>carried(f,c),[stand.flags,ch]);
  if(text(lage.mit)!==text(soll))meldet(`Entscheidungen ${text(lage.mit)} statt ${text(soll)}`);
  if('phase' in z.f)meldet('Die alte Zählung der Phasen lebt weiter');
  /* Das Feldbuch hilft sofort weiter. */
  const hilfe=await sp.nachschlagen();if(!hilfe.frage||!hilfe.anstoss||!hilfe.loesung)meldet('Das Feldbuch hilft am Einstieg nicht weiter');
  /* Ein neuer Stand aus derselben Lage ist kein älterer mehr. */
  const neu=await sp.speicher();if(JSON.parse(neu['gavan41-v5-start'+ch]||'{}').v!==3)meldet('Der Kapitelanfang ist nicht im neuen Format gesichert');
  if(neu['gavan41-v4-auto']!==text(stand))meldet('Der alte Stand wurde verändert')
 },speicher:{'gavan41-v4-auto':text(stand),'gavan41-v4-2':text(stand),'gavan41-v4-prefs':text(alt.prefs)}})
}

/* Das Kapitelmenü steht ganz offen. Was in V4 erreicht war, beginnt mit den alten Entscheidungen. */
for(const [bis,frei] of [[1,1],[2,4],[3,5],[4,6],[5,8]])jobs.push({name:`Kapitelmenü nach V4-Kapitel ${bis}`,async lauf(sp,meldet){
 await sp.treffe('#chapters','Kapitel');
 const offen=await sp.page.evaluate(()=>[...document.querySelectorAll('[data-ch]')].filter(b=>!b.disabled).length);
 if(offen!==9)meldet(`${offen} Einträge offen statt 9`);
 const soll=await sp.page.evaluate(n=>carried(read('start'+n).flags,n),frei);
 await sp.treffe(`[data-ch="${frei}"]`,'Kapitel '+frei);
 const z=await sp.weiter();if(z.ch!==frei||z.room!==anfaenge[frei])meldet(`Start in Kapitel ${z.ch}, ${z.room}`);
 for(const [k,v] of Object.entries(soll))if(text(z.f[k])!==text(v))meldet(`Entscheidung ${k}: ${text(z.f[k])} statt ${text(v)}`)
},speicher:Object.fromEntries(Array.from({length:bis},(_,i)=>['gavan41-v4-start'+(i+1),text(alt['start'+(i+1)])]))});

/* Stände aus V5 in Arbeit, Format 2: Der See war dort Kapitel VII. */
for(const [ch,soll] of [[2,2],[6,6],[7,8]])jobs.push({name:`Format 2, Kapitel ${ch}`,async lauf(sp,meldet){
 await sp.treffe('#slots','Spielstände');await sp.treffe('[data-slot="1"]','Älterer Stand');
 const z=await sp.weiter();if(z.ch!==soll||z.room!==anfaenge[soll])meldet(`Einstieg in Kapitel ${z.ch}, ${z.room} statt ${soll}`);
 if(soll===8&&(!z.f.cow||z.f.rig))meldet('Entscheidungen falsch übernommen: '+text(z.f));
 const sage=await sp.page.evaluate(()=>s.sage?.werte?.klopf?.kata);if(sage!==4)meldet('Die Sage wurde neu verteilt: '+sage)
},speicher:{'gavan41-v5-1':text({v:2,ch,room:ch===7?'lake':'kitchen',x:40,dir:1,flags:{cow:true,rig:true,apology:'ester'},notes:[],asked:{},bag:['hand'],sage:{werte:{klopf:{kata:4,gross:2,ester:3},finger:{kata:1,gross:2,ester:3},hof:{kata:'winter',gross:'sommer',ester:'beide'}},relief:{},da:[],gesehen:[]},stamp:1})}});
jobs.push({name:'Format 2, Kapitelmenü',async lauf(sp,meldet){
 await sp.treffe('#chapters','Kapitel');const offen=await sp.page.evaluate(()=>[...document.querySelectorAll('[data-ch]')].filter(b=>!b.disabled).map(b=>+b.dataset.ch).join());
 if(offen!=='0,1,2,3,4,5,6,7,8')meldet('Offen sind '+offen);
 await sp.treffe('[data-ch="7"]','Kapitel 7');const z=await sp.weiter();if(z.ch!==7||z.room!=='tischhof'||!z.bag.includes('wehrpass'))meldet(`Start in ${z.ch}, ${z.room}`)
},speicher:{'gavan41-v5-start7':text({v:2,ch:7,room:'ruin',x:40,dir:1,flags:{cow:true},notes:[],asked:{},bag:[],stamp:1})}});

/* Ohne jeden Stand: Jedes Kapitel lässt sich aufschlagen und steht mit Tasche, Entscheidungen und Hilfe da. */
for(let n=0;n<9;n++)jobs.push({name:`Kapitel ${n} ohne Vorgeschichte`,async lauf(sp,meldet){
 await sp.treffe('#chapters','Kapitel');const offen=await sp.page.evaluate(()=>[...document.querySelectorAll('[data-ch]')].map(b=>b.disabled?'zu':b.textContent));
 if(offen.length!==9||offen.some(t=>t==='zu'||/nicht erreicht/.test(t)))meldet('Nicht alles offen: '+offen);
 await sp.treffe(`[data-ch="${n}"]`,'Kapitel '+n);const z=await sp.weiter(),[raum,,,tasche]=await sp.page.evaluate(n=>beginnings[n],n);
 if(z.ch!==n||z.room!==raum||tasche.some(k=>!z.bag.includes(k)))meldet(`Start in ${z.ch}, ${z.room} mit ${z.bag}`);
 const fehlt=n<2?[]:await sp.page.evaluate(n=>Object.keys(geraderWeg).filter(k=>decisions[k]<n&&!Object.hasOwn(f,k)),n);if(fehlt.length)meldet('Ohne Entscheidung: '+fehlt);
 if(n){const h=await sp.nachschlagen();if(!h.frage||!h.anstoss)meldet('Das Feldbuch hilft nicht weiter')}
},speicher:{}});

/* Beschädigte oder fremde Einträge dürfen den Start nicht verhindern. */
jobs.push({name:'Beschädigte Einträge',async lauf(sp,meldet){
 if(await sp.page.evaluate(()=>!!document.getElementById('resume')))meldet('„Fortsetzen“ erscheint trotz unbrauchbarer Stände');
 await sp.treffe('#new','Neues Spiel');const z=await sp.weiter();if(z.ch!==0||z.room!=='saal')meldet('Neues Spiel startet nicht')
},speicher:{'gavan41-v4-auto':'{"ch":9,"flags":{},"bag":[]}','gavan41-v4-1':'null','gavan41-v2-2':'kein JSON','gavan41-v4-start2':'{"ch":2}'}});

const browser=await chromium.launch({args:['--mute-audio']}),offen=[...jobs];let fehler=0;
await Promise.all(Array.from({length:4},async()=>{
 while(offen.length){
  const job=offen.shift(),sp=await Spieler.starte(browser,{url,ruhig:true,speicher:job.speicher,name:job.name});
  const meldet=t=>sp.fehler.push(t);
  try{await sp.weiter();await job.lauf(sp,meldet)}catch(e){meldet(e.message)}
  console.log(`${sp.fehler.length?'FEHLER':'ok    '} ${job.name}`);for(const t of sp.fehler)console.log('         ! '+t);
  fehler+=sp.fehler.length;await sp.ende()
 }
}));
await browser.close();
console.log(fehler?fehler+' Fehler':`Alle ${jobs.length} Fälle bestanden`);process.exit(fehler?1:0);
