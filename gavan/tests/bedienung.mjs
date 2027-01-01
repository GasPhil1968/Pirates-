#!/usr/bin/env node
/* Prüft die Ein-Tipp-Bedienung in echter Geschwindigkeit: Tippen handelt, Halten sieht an,
   mit Finger, Maus und Tastatur, auf Tablet, Telefon und Rechner.

     node tests/bedienung.mjs [--seite <html>] [--bilder <ordner>]                      */
import fs from 'node:fs';
import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {chromium,seiteVon,Spieler} from './spieler.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const url=seiteVon(arg('--seite')),bilder=arg('--bilder');if(bilder)fs.mkdirSync(bilder,{recursive:true});
export const kapitelVon={museum:1,archive:1,court:1,lab:1,cafe:2,bazaar:2,studio:2,print:3,post:3,station:3,truck:4,quay:5,inn:5,kitchen:6,tischhof:7,pferdehof:7,grenzhof:7,keller:7,ruin:8,lake:8,vorhof:8,sommerhof:8,winterhof:8,backstube:8,threshold:8};
/* Räume, die in einem zweiten Zustand andere Ziele haben. */
const zustaende={kitchen:[{},{epi:1,gerettet:true}],lake:[{},{draussen:true,tor:true,oben:true}],backstube:[{},{stuetze:true}]};
const formate={tablet:{touch:true,groesse:{width:1180,height:820}},klein:{touch:true,groesse:{width:1024,height:768}},telefon:{touch:true,groesse:{width:844,height:390}},rechner:{touch:false,groesse:{width:1280,height:720}}};
const befunde=[];let geprueft=0;
const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(was)};

const browser=await chromium.launch({args:['--mute-audio']});
async function sitzung(format,{gelernt=true,adresse=url}={}){
 const sp=await Spieler.starte(browser,{url:adresse,faktor:1,...formate[format],name:format,speicher:{'gavan41-v5-prefs':JSON.stringify({mute:true,motion:true,fast:true,...(gelernt?{gelernt:true}:{})})}});
 const p=sp.page;
 await p.waitForFunction(()=>mode==='film'||mode==='home');if(await p.evaluate(()=>mode)==='film')await sp.treffe('#skip');await p.waitForFunction(()=>mode==='home');
 return Object.assign(sp,{
  format,
  async raum(room,mehr={}){
   await p.evaluate(d=>loadGame(d),{v:3,ch:kapitelVon[room],room,x:50,dir:1,flags:{},notes:[],asked:{},bag:[],stamp:Date.now(),...mehr});
   await p.waitForFunction(()=>mode==='room')
  },
  frei1:t=>sp.frei(`#zones .hot[aria-label="${t}"]`,t),
  zeile:()=>p.evaluate(()=>document.querySelector('.speech')?.textContent.replace('◆','')||''),
  modus:()=>p.evaluate(()=>mode),
  /* Verlässt jedes Gespräch, bis der Raum über mehrere Takte frei bleibt. */
  async raus(){for(let n=0,ruhe=0;n<150;n++){
   const z=await p.evaluate(()=>({m:mode,w:document.querySelectorAll('[data-ans]').length,frei:mode==='room'&&!!document.querySelector('#zones .hot')}));
   if(z.frei){if(++ruhe>4)return}else ruhe=0;
   if(z.m==='dlg')await p.evaluate(w=>w?[...document.querySelectorAll('[data-ans]')].at(-1).click():document.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true})),z.w);
   await p.waitForTimeout(40)
  }throw Error('Kein Ausweg aus dem Gespräch: '+await p.evaluate(()=>[mode,document.querySelector('.speech')?.textContent,document.getElementById('panel').textContent.slice(0,80)].join(' · ')))},
  async finger(typ,punkte){sp.cdp??=await sp.context.newCDPSession(p);await sp.cdp.send('Input.dispatchTouchEvent',{type:typ,touchPoints:punkte.map(([x,y])=>({x,y}))})}
 })
}

/* 1. Finger: Figur antippen, Figur halten, verrutschter Finger, weggezogener Finger. */
async function finger(format){
 const sp=await sitzung(format),p=sp.page,wer='Rahela Levi',wo=n=>`${format}: ${n}`;
 await sp.raum('cafe');let [x,y]=await sp.frei1(wer);
 const beschreibung=await p.evaluate(t=>active.find(z=>z.title===t).look,wer);
 await p.touchscreen.tap(x,y);await p.waitForFunction(()=>mode==='dlg',null,{timeout:4000}).catch(()=>{});
 gilt(await sp.modus()==='dlg'&&await sp.zeile()&&!(await sp.zeile()).includes(beschreibung),wo('Antippen einer Figur beginnt kein Gespräch'));
 gilt(await p.evaluate(()=>!document.querySelector('.fan')&&!document.getElementById('tools').textContent),wo('Es steht noch ein Verbmenü da'));
 await sp.raus();
 // Halten: Ring, Beschreibung noch während der Finger liegt, Loslassen blättert nicht weiter.
 [x,y]=await sp.frei1(wer);await sp.finger('touchStart',[[x,y]]);await p.waitForTimeout(260);
 const mitte=await p.evaluate(()=>({ring:!!document.querySelector('#ring svg'),schild:document.getElementById('hover').textContent,licht:!!document.querySelector('.actor.gemeint'),mode}));
 gilt(mitte.ring&&mitte.licht&&/Ansehen/.test(mitte.schild)&&mitte.mode==='room',wo('Beim Halten fehlen Ring, Licht oder Schild: '+JSON.stringify(mitte)));
 if(bilder)await p.screenshot({path:`${bilder}/halten-${format}.png`});
 await p.waitForTimeout(400);gilt((await sp.zeile()).includes(beschreibung),wo('Halten zeigt keine Beschreibung'));
 await p.waitForTimeout(300);await sp.finger('touchEnd',[]);await p.waitForTimeout(500);
 gilt((await sp.zeile()).includes(beschreibung),wo('Das Loslassen hat die Beschreibung weggeblättert'));
 await p.touchscreen.tap(x,y);await p.waitForTimeout(300);gilt(await sp.modus()==='room',wo('Ein Tippen schließt die Beschreibung nicht'));
 const eintraege=()=>p.evaluate(()=>s.notes.filter(n=>n.t===steckbrief.r).length);
 gilt(await eintraege()===1,wo('Kein Eintrag zur Figur im Feldbuch'));
 // Knapp nach der Schwelle loslassen: Genau dann schickt der Browser noch einen Klick hinterher.
 await sp.finger('touchStart',[[x,y]]);await p.waitForTimeout(455);await sp.finger('touchEnd',[]);await p.waitForTimeout(350);
 gilt((await sp.zeile()).includes(beschreibung),wo('Der nachgereichte Klick hat die Beschreibung geschlossen'));
 await sp.raus();gilt(await eintraege()===1,wo('Der Eintrag zur Figur steht doppelt im Feldbuch'));
 // Verrutscht, aber noch auf der Figur: zählt als Tippen.
 await sp.finger('touchStart',[[x,y]]);for(const d of [8,16,24])await sp.finger('touchMove',[[x,y+d]]);await sp.finger('touchEnd',[]);await p.waitForTimeout(350);
 gilt(await sp.modus()==='dlg',wo('Ein leicht verrutschtes Tippen geht verloren'));await sp.raus();
 /* Auf einem langsamen Gerät kommt der nachgereichte Klick spät und trifft, was inzwischen
    unter dem Finger liegt. Er darf einen gerade gewählten Gegenstand nicht wieder ablegen. */
 const gewaehlt=await p.evaluate(async()=>{
  s.bag=['key'];bag();const b=document.querySelector('[data-prop="key"]'),r=b.getBoundingClientRect(),d={bubbles:true,cancelable:true,composed:true,pointerId:77,pointerType:'touch',isPrimary:true,button:0,clientX:r.x+r.width/2,clientY:r.y+r.height/2};
  b.dispatchEvent(new PointerEvent('pointerdown',d));b.dispatchEvent(new PointerEvent('pointerup',d));const gleich=selected;
  await new Promise(f=>setTimeout(f,700));(document.getElementById('held')||stage).dispatchEvent(new PointerEvent('click',d));
  const danach=selected;selected='';s.bag=[];idle();return [gleich,danach]
 });
 gilt(gewaehlt.join()==='key,key',wo('Ein später Klick legt den gewählten Gegenstand ab: '+gewaehlt));await sp.raus();
 // Weggezogen: nichts.
 [x,y]=await sp.frei1(wer);const weg=await p.evaluate(()=>{const r=document.getElementById('stage').getBoundingClientRect();return [r.left+r.width*.4,r.top+r.height*.12]});
 await sp.finger('touchStart',[[x,y]]);for(const d of [.3,.6,1])await sp.finger('touchMove',[[x+(weg[0]-x)*d,y+(weg[1]-y)*d]]);await p.waitForTimeout(500);await sp.finger('touchEnd',[]);await p.waitForTimeout(250);
 gilt(await sp.modus()==='room'&&!await sp.zeile(),wo('Ein weggezogener Finger löst etwas aus'));
 gilt(await p.evaluate(()=>!document.querySelector('.gemeint')&&!document.getElementById('hover').textContent&&!document.getElementById('ring').innerHTML),wo('Licht, Schild oder Ring bleiben stehen'));
 // Gegenstand: Halten beschreibt und lässt Jakov stehen, Tippen geht hin und handelt.
 const ding='Lieferbuch',vor=await p.evaluate(()=>[s.x,s.y,s.bag.length]);
 [x,y]=await sp.frei1(ding);await sp.halte(x,y);await p.waitForTimeout(120);
 gilt((await sp.zeile()).length>10&&JSON.stringify(await p.evaluate(()=>[s.x,s.y,s.bag.length]))===JSON.stringify(vor),wo('Ansehen eines Gegenstands handelt oder bewegt Jakov'));await sp.raus();
 [x,y]=await sp.frei1(ding);await p.touchscreen.tap(x,y);await p.waitForFunction(()=>mode==='dlg',null,{timeout:8000}).catch(()=>{});
 gilt(await p.evaluate(v=>s.x!==v,vor[0])&&await sp.modus()==='dlg',wo('Antippen eines Gegenstands handelt nicht'));await sp.raus();
 // Tasche: Halten beschreibt und lässt sie offen, Tippen wählt, dann benutzt das Ziel den Gegenstand.
 await sp.raum('cafe',{bag:['hand','photo']});await sp.treffe('#bag');[x,y]=await sp.frei('[data-prop="hand"]');
 await sp.halte(x,y,()=>p.waitForFunction(()=>document.querySelector('.bag .hint')?.textContent===inventory.hand[2],null,{timeout:3000}).catch(()=>{}));await p.waitForTimeout(150);
 gilt(await p.evaluate(()=>mode==='panel'&&document.querySelector('.bag .hint')?.textContent===inventory.hand[2]),wo('Halten in der Tasche zeigt keine Beschreibung oder schließt sie'));
 await sp.treffe('[data-prop="hand"]');gilt(await p.evaluate(()=>selected==='hand'),wo('Antippen in der Tasche wählt nicht'));
 [x,y]=await sp.frei1(wer);await p.touchscreen.tap(x,y);await p.waitForFunction(()=>mode==='dlg',null,{timeout:4000}).catch(()=>{});gilt(await sp.modus()==='dlg'&&!await p.evaluate(()=>selected),wo('Der gewählte Gegenstand geht nicht auf die Figur'));await sp.raus();
 // Schwelle: Die letzte Entscheidung will zweimal angetippt sein.
 await sp.raum('threshold');[x,y]=await sp.frei1('Nikos Hand');await p.touchscreen.tap(x,y);await p.waitForTimeout(300);
 gilt(await p.evaluate(()=>mode==='room'&&/Noch einmal tippen/.test(document.getElementById('hover').textContent)),wo('Die letzte Entscheidung fällt beim ersten Tippen'));
 if(bilder)await p.screenshot({path:`${bilder}/schwelle-${format}.png`});
 [x,y]=await sp.frei1('Der Riegel');await p.touchscreen.tap(x,y);await p.waitForTimeout(200);gilt(await p.evaluate(()=>mode==='room'&&/verriegeln/.test(document.getElementById('hover').textContent)),wo('Das zweite Ziel an der Schwelle erbt die Bestätigung des ersten'));
 await p.touchscreen.tap(x,y);await p.waitForFunction(()=>mode!=='room',null,{timeout:3000}).catch(()=>{});gilt(await sp.modus()!=='room',wo('Das zweite Tippen entscheidet nicht'));
 befunde.push(...sp.fehler.map(e=>wo(e)));await sp.ende()
}
/* 2. Maus und Tastatur. */
async function rechner(){
 const sp=await sitzung('rechner'),p=sp.page;await sp.raum('cafe');
 const text=await p.evaluate(()=>active.find(z=>z.id==='r').look);let [x,y]=await sp.frei1('Rahela Levi');
 await p.mouse.move(x,y);await p.waitForTimeout(80);gilt(await p.evaluate(()=>/Rahela Levi/.test(document.getElementById('hover').textContent)&&/Ansprechen/.test(document.getElementById('hover').textContent)&&!!document.querySelector('.actor.gemeint')),'Rechner: Beim Überfahren fehlen Schild oder Licht');
 if(bilder)await p.screenshot({path:`${bilder}/maus.png`});
 await p.mouse.click(x,y);await p.waitForFunction(()=>mode==='dlg',null,{timeout:4000}).catch(()=>{});gilt(await sp.modus()==='dlg'&&!(await sp.zeile()).includes(text),'Rechner: Klick spricht nicht an');await sp.raus();
 await p.mouse.click(x,y,{button:'right'});await p.waitForTimeout(150);gilt((await sp.zeile()).includes(text),'Rechner: Rechte Taste sieht nicht an');await sp.raus();
 await sp.halte(x,y);await p.waitForTimeout(250);gilt((await sp.zeile()).includes(text),'Rechner: Halten mit der Maus sieht nicht an');await sp.raus();
 await p.evaluate(()=>document.querySelector('[data-hot=r]').focus());await p.keyboard.press('a');await p.waitForTimeout(150);gilt((await sp.zeile()).includes(text),'Rechner: Taste A sieht nicht an');await sp.raus();
 await p.evaluate(()=>document.querySelector('[data-hot=r]').focus());await p.keyboard.press('Enter');await p.waitForFunction(()=>mode==='dlg',null,{timeout:4000}).catch(()=>{});gilt(await sp.modus()==='dlg'&&!(await sp.zeile()).includes(text),'Rechner: Enter spricht nicht an');
 befunde.push(...sp.fehler.map(e=>'Rechner: '+e));await sp.ende()
}
/* 3. Alle Räume: Größe der Ziele, Trefferfläche, Schild gegen Köpfe und Schaltflächen. */
async function flaechen(format){
 const sp=await sitzung(format),p=sp.page,klein=[],eng=[];
 for(const [room,ch] of Object.entries(kapitelVon))for(const flags of zustaende[room]||[{}]){
  await sp.raum(room,{flags,ch:flags.epi?8:ch});
  const r=await p.evaluate(async()=>{
   const st=stage.getBoundingClientRect(),W=st.width,H=st.height,raus=[];
   const koepfe=Object.entries(roomActors).map(([k,a])=>{const h=a._size*(a._depth||1)*H/100,x=parseFloat(a.style.left)*W/100,o=H-parseFloat(a.style.bottom)*H/100-h;return [k,x-h*.1,o,h*.2,h*.23]});
   const tasten=[...document.querySelectorAll('#hud .sq')].map(b=>{const r=b.getBoundingClientRect();return ['Taste '+b.id,r.left-st.left,r.top-st.top,r.width,r.height]});
   for(const z of active){
    const b=z.knopf,g=b.getBoundingClientRect();let frei=0,punkte=0;
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){punkte++;const t=document.elementFromPoint(g.left+g.width*(i+.5)/8,g.top+g.height*(j+.5)/8);if(t===b)frei++}
    const deckt=[];
    for(const wort of [z.verb,'Ansehen']){meine(z,b,wort);const q=document.getElementById('hover').getBoundingClientRect(),q0=[q.left-st.left,q.top-st.top,q.width,q.height];
     for(const [k,x,y,w,h] of [...koepfe,...tasten]){const f=Math.max(0,Math.min(q0[0]+q0[2],x+w)-Math.max(q0[0],x))*Math.max(0,Math.min(q0[1]+q0[3],y+h)-Math.max(q0[1],y));if(f>.12*w*h)deckt.push(k)}}
    vergiss();raus.push({t:z.title,w:g.width,h:g.height,frei:frei/punkte,deckt:[...new Set(deckt)],look:!!z.look})
   }return raus});
  for(const z of r){geprueft+=3;
   if(Math.min(z.w,z.h)<44)klein.push(`${room}/${z.t} ${Math.round(z.w)}×${Math.round(z.h)}`);
   if(z.frei<.35)eng.push(`${room}/${z.t} ${Math.round(z.frei*100)} %`);
   if(z.deckt.length)befunde.push(`${format}: Das Schild von ${room}/${z.t} deckt ${z.deckt.join(', ')} zu`);
   if(!z.look)befunde.push(`${format}: ${room}/${z.t} hat keine Beschreibung`)
  }
 }
 /* Die Fenster am Steintisch und am Korb: alles groß genug und ganz auf der Bühne. */
 for(const [name,room,flags] of [['Steintisch','sommerhof',{tor:true}],['Korb','lake',{draussen:true,tor:true,oben:true,werkzeugda:true}]]){
  await sp.raum(room,{flags});
  const r=await p.evaluate(async k=>{(k==='Korb'?korbtisch:steintisch)();await Promise.all(document.querySelector('.raetsel').getAnimations().map(a=>a.finished)); // erst messen, wenn die Tafel steht
   if(k==='Korb'){document.querySelector('[data-wer=w]').click();document.querySelector('[data-wer=x]').click();document.getElementById('korbLos').click()}
   const st=stage.getBoundingClientRect(),q=document.querySelector('.steintisch,.korbtisch').getBoundingClientRect();
   const knoepfe=[...document.querySelectorAll('#panel button')].filter(b=>b.getClientRects().length).map(b=>{const g=b.getBoundingClientRect();return [b.getAttribute('aria-label')||b.textContent.trim(),g.width,g.height,g.left>=-1&&g.top>=-1&&g.right<=innerWidth+1&&g.bottom<=innerHeight+1]});
   const drin=q.left>=st.left-1&&q.right<=st.right+1&&q.top>=st.top-1&&q.bottom<=st.bottom+1;panelClose();return {knoepfe,drin,q:[q.width,q.height],st:[st.width,st.height]}},name);
  gilt(r.drin,`${format}: Das Fenster ${name} ragt über die Bühne: ${r.q.map(Math.round)} auf ${r.st.map(Math.round)}`);
  for(const [t,w,h,da] of r.knoepfe){gilt(Math.min(w,h)>=(format==='rechner'?36:43.5),`${format}: ${name}, Taste ${t} nur ${Math.round(w)}×${Math.round(h)}`);gilt(da,`${format}: ${name}, Taste ${t} ragt aus dem Bild`)}
  await p.waitForFunction(()=>mode!=='panel');await p.evaluate(()=>{mode='room'})
 }
 if(klein.length)befunde.push(`${format}: Ziele unter 44 Bildpunkten: ${klein.join(', ')}`);
 if(eng.length)befunde.push(`${format}: Ziele, von denen weniger als ein Drittel frei liegt: ${eng.join(', ')}`);
 befunde.push(...sp.fehler.map(e=>format+': '+e));await sp.ende()
}
/* 4. Die Erklärung kommt einmal, hält nichts auf und verschwindet mit dem ersten Halten.
   Läuft über einen kleinen Server: Lädt Chromium eine Datei von der Platte gleich nach dem
   Schreiben neu, ist ihr Speicher manchmal leer, auch bei einer leeren Seite. */
async function erklaerung(){
 const datei=fileURLToPath(url),server=http.createServer((q,r)=>{if(q.url!=='/'){r.writeHead(204);return r.end()}r.writeHead(200,{'content-type':'text/html; charset=utf-8'});fs.createReadStream(datei).pipe(r)});
 await new Promise(f=>server.listen(0,'127.0.0.1',f));
 const sp=await sitzung('tablet',{gelernt:false,adresse:`http://127.0.0.1:${server.address().port}/`}),p=sp.page,da=()=>p.evaluate(()=>document.getElementById('lehre').textContent);
 await sp.raum('cafe');gilt(/Tippen/.test(await da())&&/ansehen/.test(await da()),'Die Erklärung fehlt im ersten Raum');
 if(bilder)await p.screenshot({path:`${bilder}/erklaerung.png`});
 const [x,y]=await sp.frei1('Rahela Levi');await sp.halte(x,y);gilt(!await da(),'Die Erklärung steht noch im Gespräch');await sp.raus();gilt(!await da(),'Die Erklärung kommt nach dem ersten Ansehen wieder');
 await p.reload();await p.waitForFunction(()=>mode==='film'||mode==='home');await sp.raum('cafe').catch(()=>{});gilt(!await da(),'Die Erklärung kommt nach dem Neuladen wieder');await sp.ende();server.close()
}
const t0=Date.now();
await Promise.all([finger('tablet'),finger('telefon'),rechner(),erklaerung()]);
await Promise.all(['tablet','klein','telefon','rechner'].map(flaechen));
await browser.close();
for(const b of befunde)console.log('! '+b);
console.log(`${befunde.length?befunde.length+' Befunde':'Bedienung in Ordnung'} · ${geprueft} Prüfungen · ${Math.round((Date.now()-t0)/1000)} s`);
process.exit(befunde.length?1:0);
