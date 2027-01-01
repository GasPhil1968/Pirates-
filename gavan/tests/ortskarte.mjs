#!/usr/bin/env node
/* Prüft die Ortskarte in allen Kapiteln und auf fünf Bildschirmen: Jeder Ort
   ist zu treffen und ganz zu lesen, nichts verdeckt etwas anderes, der Weg endet an der richtigen
   Tür, und Tippen, Tasten und Schließen tun, was sie sollen.

     node tests/ortskarte.mjs [--seite <html>]                                                */
import {chromium,seiteVon,Spieler} from './spieler.mjs';
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]},url=seiteVon(arg('--seite'));
const schirme={Monitor:{groesse:{width:1280,height:720}},breit:{groesse:{width:1720,height:720}},iPad:{touch:true,groesse:{width:1180,height:820}},'iPad klein':{touch:true,groesse:{width:1024,height:768},ruhig:true},Telefon:{touch:true,groesse:{width:844,height:390}}};
/* Raum, Kapitel, Merker, erwartete Orte, Tasche; ein „-“ heißt: zu, ein „*“: hier. */
const lagen=[['museum',1,{},'*museum archive court lab'],['court',1,{eBook:1},'museum archive *court lab'],['bazaar',2,{},'cafe *bazaar studio'],['print',3,{},'*print -post -station'],['post',3,{carbon:1},'print *post -station'],['station',3,{carbon:1,green:1,october:1},'print post *station'],
 ['truck',4,{},'*truck bruecke -kontor'],['bruecke',4,{yDriver:1,warned:1,veitDa:1},'truck *bruecke -kontor tabak'],['kontor',4,{yDriver:1,imKontor:1,kontorAuf:1,warned:1,tabak:1},'truck bruecke *kontor -tabak'],
 ['quay',5,{},'inn cafesplit *quay'],['cafesplit',5,{allein:1},'inn *cafesplit quay riva1',['mail']],['riva1',5,{spurAuf:1},'inn cafesplit quay *riva1',['mail']],
 ['kitchen',6,{},'*polje'],['tischhof',7,{},'-polje *hof1'],['grenzhof',7,{},'-polje -hof1 -hof2 *hof3'],['lake',8,{},'-polje -hof1 -hof2 -hof3 *see'],
 ['vorhof',8,{},'*vorhof'],['backstube',8,{traded:1},'-vorhof -sommerhof -winterhof *backstube']];
const befunde=[];let geprueft=0;
const browser=await chromium.launch({args:['--mute-audio']});
await Promise.all(Object.entries(schirme).map(async([name,sch])=>{
 const sp=await Spieler.starte(browser,{url,faktor:1,...sch,name,speicher:{'gavan41-v5-prefs':JSON.stringify({mute:true,motion:!sch.ruhig,fast:true,gelernt:true,vorspiel:true})}}),p=sp.page;
 const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(`${name}: ${was}`)};
 const raum=async(room,ch,flags={},bag=[])=>{await p.evaluate(d=>loadGame(d),{v:3,ch,room,x:50,dir:1,flags,notes:[],asked:{},bag,stamp:Date.now()});await p.waitForFunction(()=>mode==='room')};
 const auf=async()=>{if(sch.touch)await sp.treffe('#town','Orte');else await p.keyboard.press('m');await p.waitForSelector('.ortskarte');await p.waitForTimeout(sch.ruhig?60:620)};
 const zu=()=>p.waitForFunction(()=>mode==='room'&&!document.querySelector('.ortskarte'));
 try{
  await p.waitForFunction(()=>mode==='film'||mode==='home');if(await p.evaluate(()=>mode)==='film')await sp.treffe('#skip');await p.waitForFunction(()=>mode==='home');
  for(const [room,ch,flags,soll,bag] of lagen){
   const wo=`Kapitel ${ch}, ${room}`;await raum(room,ch,flags,bag);await auf();
   const k=await p.evaluate(()=>{
    const q=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(v=>Math.round(v*10)/10)},karte=document.querySelector('.ortskarte');
    return {schirm:[innerWidth,innerHeight],orte:[...document.querySelectorAll('.ort')].map(b=>({k:b.dataset.to,zu:b.disabled,hier:b.classList.contains('hier'),raum:b.classList.contains('raum'),feld:q(b),name:q(b.querySelector('b')),klein:q(b.querySelector('small')),text:b.textContent,gross:parseFloat(getComputedStyle(b.querySelector('small')).fontSize)})),
     titel:q(karte.querySelector('h2')),fuss:q(karte.querySelector('footer')),kopf:karte.querySelector('header').textContent+karte.querySelector('footer').textContent,schrift:[...karte.querySelectorAll('.tinte text:not(.legende)')].map(e=>[e.textContent,q(e)]),x:q(karte.querySelector('.x')),alt:!!document.querySelector('.traces,.panorama,.atlas')}
   });
   const [B,H]=k.schirm,schneidet=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];
   const ist=k.orte.map(o=>(o.hier?'*':o.zu?'-':'')+o.k).join(' '),hier=/\*(\w+)/.exec(soll)[1];
   gilt(ist===soll,`${wo}: Orte ${ist} statt ${soll}`);gilt(!/undefined|null|NaN/.test(k.kopf+k.orte.map(o=>o.text)),`${wo}: Es fehlt ein Text (${k.kopf})`);
   gilt(/Hier bist du/.test(k.orte.find(o=>o.hier)?.text),`${wo}: „Hier bist du“ fehlt`);
   gilt(!k.alt,`${wo}: Reste der alten Ortsauswahl`);
   for(const o of k.orte){
    for(const [art,r] of [['Name',o.name],['Angabe',o.klein],['Feld',o.feld]])gilt(r[0]>=0&&r[1]>=0&&r[2]<=B&&r[3]<=H,`${wo}: ${art} von ${o.k} ragt aus dem Bild (${r})`);
    gilt(o.feld[2]-o.feld[0]>=43.5&&o.feld[3]-o.feld[1]>=43.5,`${wo}: ${o.k} ist zu klein zum Tippen`);gilt(o.gross>=11,`${wo}: ${o.k} ist zu klein zum Lesen (${o.gross})`);
    for(const r of [k.titel,k.fuss,k.x])gilt(!schneidet(o.name,r)&&!schneidet(o.klein,r),`${wo}: ${o.k} liegt auf Titel, Datum oder Schließen`);
    for(const a of k.orte)if(a!==o)gilt(!schneidet(o.name,a.name)&&!schneidet(o.name,a.klein)&&!schneidet(o.klein,a.klein)&&(o.raum||!schneidet(o.name,a.feld)),`${wo}: ${o.k} und ${a.k} überdecken sich`);
    for(const [t,r] of k.schrift)gilt(!schneidet(o.name,r)&&!schneidet(o.klein,r)&&(o.raum||!schneidet(o.feld,r)),`${wo}: ${o.k} liegt auf der Schrift „${t}“`);
    if(o.raum){const [l,t,r,u]=o.feld;gilt(o.name[0]>=l&&o.name[2]<=r&&o.name[1]>=t&&o.klein[3]<=u&&o.klein[0]>=l-1&&o.klein[2]<=r+1,`${wo}: Die Schrift passt nicht in den Raum ${o.k}`)}
    const pt=await sp.frei(`[data-to="${o.k}"]`,o.k);gilt(!!pt,`${wo}: ${o.k} ist verdeckt`)
   }
   /* Der rote Weg beginnt bei Jakov und endet am gezeigten Ort. Auf eine Sperre zeigt er nicht. */
   for(const o of k.orte)if(!o.zu&&!o.hier){
    if(!sch.touch){await p.hover(`[data-to="${o.k}"]`);await p.waitForFunction(()=>{const e=document.querySelector('.gang path:last-child');return e&&e.getAnimations().every(a=>a.playState==='finished')});
     const w=await p.evaluate(k=>{const e=document.querySelector('.gang path:last-child');if(!e)return null;const m=e.getScreenCTM(),L=e.getTotalLength(),pt=l=>{const q=e.getPointAtLength(l).matrixTransform(m);return [q.x,q.y]},c=document.querySelector('.rotstift circle').getBoundingClientRect(),z=document.querySelector(`[data-to="${k}"]`).getBoundingClientRect(),[ax,ay]=pt(0),[bx,by]=pt(L);
      return {ab:Math.hypot(ax-(c.left+c.width/2),ay-(c.top+c.height/2)),an:bx>=z.left-2&&bx<=z.right+2&&by>=z.top-2&&by<=z.bottom+2,strich:getComputedStyle(e).strokeDashoffset,nah:document.querySelectorAll('.ort.nah').length}},o.k);
     gilt(w&&w.ab<2&&w.an&&parseFloat(w.strich)===0&&w.nah===1,`${wo}: Der Weg nach ${o.k} stimmt nicht (${JSON.stringify(w)})`)}
   }
   if(!sch.touch){await p.mouse.move(3,H/2);await p.waitForTimeout(60);gilt(await p.evaluate(()=>!document.querySelector('.gang path')&&!document.querySelector('.ort.nah')),`${wo}: Der Weg bleibt stehen, wenn niemand mehr zeigt`)}
   // Schließen: Kreuz, Escape, M und der Ort, an dem man schon steht.
   await sp.treffe('.ortskarte .x','Schließen');await zu();gilt(await p.evaluate(()=>s.room)===room,`${wo}: Schließen wechselt den Raum`);
   await auf();await p.keyboard.press('Escape');await zu();await auf();await p.keyboard.press('m');await zu();await auf();await sp.treffe(`[data-to="${hier}"]`,hier);await zu();gilt(await p.evaluate(()=>s.room)===room,`${wo}: „Hier bist du“ wechselt den Raum`);
  }
  // Tippen führt hin, ein Doppeltipp zählt einmal. Mit Pfeil und Eingabe geht es auch.
  await raum('lab',1);await auf();const pt=await sp.frei('[data-to="court"]','Garten');
  if(sch.touch){await p.touchscreen.tap(...pt);await p.touchscreen.tap(...pt)}else await p.mouse.dblclick(...pt);
  await p.waitForFunction(()=>s.room==='court'&&!document.querySelector('.ortskarte'));await p.waitForFunction(()=>['room','dlg','moveFree','walk'].includes(mode));gilt(true,'');
  await raum('print',3,{carbon:1});await auf();await p.keyboard.press('ArrowRight');const eins=await p.evaluate(()=>document.activeElement.dataset.to);await p.keyboard.press('ArrowRight');const zwei=await p.evaluate(()=>document.activeElement.dataset.to);
  gilt(eins==='print'&&zwei==='post',`Pfeiltasten gehen nach ${eins} und ${zwei}, der gesperrte Bahnhof zählt nicht mit`);
  gilt(await p.evaluate(()=>!!document.querySelector('.gang path')&&document.querySelector('.ort.nah')?.dataset.to==='post'),'Mit Tasten wächst kein Weg');
  await p.keyboard.press('Enter');await p.waitForFunction(()=>s.room==='post'&&!document.querySelector('.ortskarte'));gilt(true,'');
  /* Mostar: Der Schlüssel in der Tasche öffnet das Kontor auch von der Karte aus, und er ist danach weg. */
  await raum('bruecke',4,{yDriver:1,sonne:true},['kontorkey']);await auf();gilt(!await p.evaluate(()=>document.querySelector('[data-to="kontor"]').disabled),'Mit dem Schlüssel bleibt das Kontor auf der Karte zu');
  await sp.treffe('[data-to="kontor"]','Kontor');await p.waitForFunction(()=>s.room==='kontor'&&!document.querySelector('.ortskarte'));const kt=await p.evaluate(()=>[!!f.kontorAuf,got('kontorkey'),!!f.sonne].join());gilt(kt==='true,false,false',`Kontor über die Karte: ${kt}`);
  /* Split: Dem Boten folgt man auch von der Karte aus an die richtige Stelle. */
  await raum('inn',5,{},['mail']);await auf();await sp.treffe('[data-to="riva1"]','Dem Boten nach');await p.waitForFunction(()=>f.spurAuf);await sp.weiter();gilt(await p.evaluate(()=>s.room)==='riva1','Der Weg zum Boten führt nicht an die Riva');
  await raum('quay',5,{spur:2,spurAuf:1},['mail']);await auf();await sp.treffe('[data-to="riva1"]','Dem Boten nach');await p.waitForFunction(()=>s.room==='riva2'&&!document.querySelector('.ortskarte'));gilt(true,'');
  /* Wo es nicht zurückgeht, ist nichts auszuwählen. Und wo niemand eine Karte in der Hand hat, gibt es keine. */
  await raum('grenzhof',7);await auf();await p.evaluate(()=>document.querySelector('[data-to="hof1"]').click());await p.waitForTimeout(80);gilt(await p.evaluate(()=>s.room==='grenzhof'&&mode==='panel'&&!document.querySelector('.gang path')),'Auf der Wanderskizze geht es zurück');await p.keyboard.press('Escape');await zu();
  for(const [r,ch,fl] of [['saal',0,{}],['grabung',1,{}],['kitchen',8,{epi:1}]]){await raum(r,ch,fl);await p.evaluate(()=>travel());gilt(await p.evaluate(()=>!document.querySelector('#town,.ortskarte')),`${r}: Hier darf es keine Karte geben`)}
  // Wer schon unterwegs ist, kommt an. Kreuz und Escape unterbrechen den Weg nicht mehr.
  await raum('museum',1);await auf();const los=await p.evaluate(()=>{document.querySelector('[data-to="archive"]').click();document.querySelector('.ortskarte .x').click();window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));return [mode,!!document.querySelector('.ortskarte')].join()});
  gilt(los==='busy,true'||los==='busy,false'&&!!sch.ruhig,`Nach dem Losgehen: ${los}`);await p.waitForFunction(()=>s.room==='archive'&&!document.querySelector('.ortskarte'));gilt(!await p.evaluate(()=>!!document.querySelector('.pause')),'Escape öffnet unterwegs die Pause');
 }catch(e){befunde.push(`${name}: ${e.message.split('\n')[0]}`)}
 for(const f of sp.fehler)befunde.push(`${name}: ${f}`);await sp.ende()
}));
await browser.close();
for(const b of new Set(befunde))console.log('! '+b);
console.log(befunde.length?`${new Set(befunde).size} Befunde`:`Ortskarte in Ordnung · ${geprueft} Prüfungen`);process.exit(befunde.length?1:0);
