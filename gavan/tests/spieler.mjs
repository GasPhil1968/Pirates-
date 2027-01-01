/* Spielt über die Oberfläche: Ziele antippen oder gedrückt halten, Gespräche blättern,
   Tasche und Orte benutzen. Gelesen wird der Zustand, geändert wird er nie. */
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

const ordner=path.dirname(fileURLToPath(import.meta.url));
function holePlaywright(){
 const require=createRequire(import.meta.url);
 for(const name of ['playwright','playwright-core','/opt/node22/lib/node_modules/playwright'])try{return require(name)}catch{}
 throw Error('Playwright fehlt. In diesem Ordner: npm install --no-save playwright')
}
export const {chromium}=holePlaywright();
export const seiteVon=ziel=>pathToFileURL(path.resolve(ziel||path.join(ordner,'../dist/index.html'))).href;

// Uhren laufen schneller, damit Wege und Filme den Durchlauf nicht aufhalten.
const zeitraffer=k=>{
 const warten=window.setTimeout.bind(window),jetzt=performance.now.bind(performance),bild=window.requestAnimationFrame.bind(window);
 window.setTimeout=(f,ms,...r)=>warten(f,(ms||0)/k,...r);
 performance.now=()=>jetzt()*k;
 window.requestAnimationFrame=f=>bild(t=>f(t*k));
};

export class Spieler{
 /* einwerfen: drückt „Etwas sagen“, sooft es im Bild steht. Auch als Funktion, die jedes Mal neu entscheidet. */
 constructor(page,{touch=false,faktor=1,laut=false,name='',einwerfen=false,eilig=''}={}){
  Object.assign(this,{page,touch,faktor,laut,name,einwerfen,eilig,einwuerfe:0,fehler:[],verdeckt:new Map(),schritte:0,zeilen:0,feldbuch:new Map(),protokoll:[],tafeln:[]});
  page.on('pageerror',e=>this.fehler.push('Seite: '+e.message));
  page.on('console',m=>{if(['error','warning'].includes(m.type())&&!/AudioContext was not allowed|autoplay/i.test(m.text()))this.fehler.push('Konsole: '+m.text())});
  page.on('requestfailed',r=>{if(!r.url().startsWith('blob:'))this.fehler.push('Ladefehler: '+r.url().slice(0,120))});
 }
 static async starte(browser,{url=seiteVon(),faktor=10,touch=false,groesse=touch?{width:1180,height:820}:{width:1280,height:720},ruhig=false,speicher=null,offline=false,...rest}={}){
  const context=await browser.newContext({viewport:groesse,hasTouch:touch,isMobile:touch,deviceScaleFactor:1,locale:'de-DE',offline,reducedMotion:ruhig?'reduce':'no-preference'});
  if(speicher)await context.addInitScript(d=>{for(const [k,v] of Object.entries(d))if(localStorage.getItem(k)===null)localStorage.setItem(k,v)},speicher);
  if(faktor!==1)await context.addInitScript(zeitraffer,faktor);
  const page=await context.newPage();page.setDefaultTimeout(20000);
  const sp=new Spieler(page,{touch,faktor,...rest});sp.context=context;
  await page.goto(url,{waitUntil:'load',timeout:60000});
  return sp
 }
 merke(t){this.protokoll.push(t);if(this.laut)console.log('   ',this.name,t)}
 stand(){return this.page.evaluate(()=>({mode,ch:s?.ch,room:s?.room,f:s?{...s.flags}:{},bag:s?[...s.bag]:[],gefragt:s?{...s.asked}:{},notizen:s?.notes.length||0,tuer:s?.room==='lake'&&typeof krumm==='function'?krumm('tuer'):null,hof:s?.ch===7?{kerben:angabe('klopf',relief('hof1')),zuerst:angabe('hof',relief('hof2')),krumm:krumm('hof3')}:null,gavan:s?.ch===8&&f.tor?{klopf:angabe('klopf',relief('vorhof')),siebte:siebte(),zug:hofsoll(),krumm:krumm('back'),korb:f.draussen?loesung():null}:null,ruft:typeof rufer!=='undefined'&&!!rufer,wahl:[...document.querySelectorAll('[data-ans]')].map(b=>b.textContent),meldung:document.getElementById('msg').textContent}))}
 /* Im Zeitraffer wäre schon ein gewöhnliches Tippen ein langes Drücken. Darum wartet das Spiel beim Tippen länger. */
 async geduld(ms){if(this.faktor>1)await this.page.evaluate(ms=>{if(typeof griff!=="undefined")griff.lang=ms},ms)}
 async tippe(x,y){await this.geduld(430*this.faktor*4);if(this.touch)await this.page.touchscreen.tap(x,y);else await this.page.mouse.click(x,y)}
 /* Drückt an einer Stelle, bis fertig() gilt, und lässt dann los. */
 async halte(x,y,fertig=()=>this.page.waitForFunction(()=>!['room','moveFree'].includes(mode))){
  await this.geduld(430);
  if(!this.touch){await this.page.mouse.move(x,y);await this.page.mouse.down();await fertig();return this.page.mouse.up()}
  this.cdp??=await this.context.newCDPSession(this.page);
  await this.cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
  await fertig();await this.cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 }
 /* Sucht im Element eine Stelle, die wirklich getroffen wird. Gibt es keine, ist das Ziel für Spieler unerreichbar. */
 async treffe(wahl,name=wahl){const p=await this.frei(wahl,name);await this.tippe(p[0],p[1])}
 async frei(wahl,name=wahl){
  const p=await this.page.evaluate(w=>{
   const e=[...document.querySelectorAll(w)].find(e=>e.getClientRects().length);if(!e)return null;
   const r=e.getBoundingClientRect(),n=9,frei=[];
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const x=r.left+r.width*(i+.5)/n,y=r.top+r.height*(j+.5)/n,t=document.elementFromPoint(x,y);
    if(t&&(t===e||e.contains(t)))frei.push([x,y,Math.hypot(i-4,j-4)])
   }
   frei.sort((a,b)=>a[2]-b[2]);
   return {frei:frei.length/(n*n),punkt:frei[0],breite:r.width,hoehe:r.height}
  },wahl);
  if(!p)throw Error(`Nicht vorhanden: ${name}`);
  if(!p.punkt)throw Error(`Vollständig verdeckt: ${name}`);
  if(p.frei<.4)this.verdeckt.set(name,Math.round(p.frei*100));
  return p.punkt
 }
 /* Führt Gespräche, Filme und Wege weiter, bis der Raum wieder frei ist.
    antworten: Liste für die nächsten Fragen (Nummer oder Muster) oder eine Funktion.
    Ist die Liste verbraucht, gilt die erste Antwort. Aus einer Themenliste führt dann der Abschied. */
 async weiter(antworten=[]){
  const offen=typeof antworten==='function'?null:[...antworten];
  for(let n=0;n<2000;n++){
   /* Gewartet wird in der Seite: bis eine Zeile, ein Film oder eine Auswahl steht
      oder der Raum über mehrere Takte frei bleibt. Zwischen zwei Gesprächen ist er
      für einen Augenblick frei. */
   const z=await this.page.evaluate(filme=>new Promise(fertig=>{
    let ruhe=0;const ende=performance.now()+4e5;
    const lies=()=>({mode,wahl:[...document.querySelectorAll('[data-ans]')].map(b=>b.textContent),themen:!!document.querySelector('.topics'),film:!!document.getElementById('skip'),tafel:(document.querySelector('#movie .tafel.gemalt')?document.querySelector('#changes .aufschrift'):document.querySelector('#movie .tafel'))?.innerText.trim().replace(/\s*\n\s*/g,' / ')||'',zwischen:!!document.getElementById('zwischen')});
    const takt=()=>{
     if(mode==='dlg'&&document.querySelector('.dlg'))return fertig(lies());
     if(mode==='hand'&&document.querySelector('.handtisch'))return fertig({...lies(),hand:true});
     if(mode==='eile'&&document.querySelector('.eile'))return fertig({...lies(),eile:true});
     if(mode==='panel'&&document.querySelector('.fahne')){if(!document.querySelector('#zeile.weg'))return fertig({...lies(),fahne:true});ruhe=0;return setTimeout(takt,60)}
     if(mode==='panel'&&document.querySelector('.steintisch,.korbtisch'))return fertig({...lies(),tisch:document.querySelector('.korbtisch')?'korb':'stein'});
     if(mode==='film'&&!filme&&document.getElementById('skip'))return fertig(lies());
     if(['room','home','end','panel'].includes(mode)){if(++ruhe>3)return fertig({...lies(),frei:true})}else ruhe=0;
     if(performance.now()>ende)return fertig({...lies(),haengt:true});
     setTimeout(takt,60)
    };
    takt()
   }),!!this.filme);
   if(z.tafel&&z.tafel!==this.tafeln.at(-1))this.tafeln.push(z.tafel);
   if(z.frei)return this.stand();
   if(z.haengt)break;
   if(z.hand){
    /* Die Bronzehand: Der Plan steht als {hand:[0,0,0,1,0],gelenk:2} unter den Antworten. Ohne Plan wird sie erst falsch eingesetzt und dann weggesteckt. */
    const plan=offen&&typeof offen[0]==='object'&&!(offen[0] instanceof RegExp)?offen.shift():null;await this.stelle(plan);continue
   }
   if(z.eile){await this.spute();continue}
   /* Der Korrekturbogen von 1937. Wer wahllos spielt, macht ihn auch einmal wieder zu. */
   if(z.fahne){if(!offen&&antworten(['ja','nein'],false)){this.merke('      Bogen: zu');await this.treffe('.fahne .x','Bogen schließen')}else{this.merke('      Bogen: gestrichen');await this.treffe('#zeile','Zeile im Bogen')}continue}
   /* Der Steintisch {mulde:3} und die Waage am Korb {korb:['k','i'],ab:true}. Ohne Plan wird einmal danebengegriffen und dann geschlossen. */
   if(z.tisch){const i=offen?offen.findIndex(a=>a&&typeof a==='object'&&!(a instanceof RegExp)):-1;await this.tisch(z.tisch,i<0?null:offen.splice(i,1)[0]);continue}
   if(z.mode==='dlg'){
    if(z.wahl.length){
     let a=!offen?antworten(z.wahl,z.themen):offen.length?offen.shift():z.themen?z.wahl.length-1:0;
     if(a instanceof RegExp){const i=z.wahl.findIndex(t=>a.test(t));if(i<0)throw Error(`Antwort ${a} fehlt in: ${z.wahl.join(' | ')}`);a=i}
     a=Math.min(a,z.wahl.length-1);this.merke('      → '+z.wahl[a]);
     if(this.touch||a>8)await this.treffe(`[data-ans="${a}"]`);else await this.page.keyboard.press(String(a+1));
    }else if(z.zwischen&&(typeof this.einwerfen==='function'?this.einwerfen():this.einwerfen)){
     this.einwuerfe++;this.merke('      → Etwas sagen');
     if(this.touch||this.einwuerfe%2)await this.treffe('#zwischen');else await this.page.keyboard.press('1')
    }else{
     /* Auf dem Tablet wird jede vierte Zeile wirklich angetippt. Bei den übrigen prüft
        frei(), dass die Zeile zu treffen wäre, und die Leertaste blättert schneller. */
     if(this.touch&&this.zeilen%4)await this.frei('.dlg .speech');
     if(this.touch&&this.zeilen%4===0)await this.treffe('.dlg .speech');else await this.page.keyboard.press('Space');
     this.zeilen++
    }
   }else await this.treffe('#skip').catch(()=>{})
  }
  throw Error('Kein Ende in Sicht: '+JSON.stringify(await this.stand()))
 }
 /* Die Szenen mit Tempo. Die Uhr läuft dort wieder in echter Zeit, damit der Spieler mitkommt.
    eilig: 'ruhig' schaltet den ruhigen Modus ein, 'patzer' greift einmal daneben. */
 async spute(){
  this.merke('      Tempo: '+(this.eilig||'im Takt'));
  await this.page.evaluate(k=>{eile.lauf=Math.min(1,2.5/k)},this.faktor);
  if(this.eilig==='ruhig'&&!await this.page.evaluate(()=>gemach()))await this.treffe('#ruhig','Ruhiger Modus');
  let daneben=this.eilig==='patzer';const ende=Date.now()+60000;
  while(Date.now()<ende){
   const z=await this.page.evaluate(daneben=>new Promise(r=>{const bis=performance.now()+2e5,takt=()=>{
    if(mode!=='eile'||!document.querySelector('.eile'))return r({fertig:true});
    const decke=document.querySelector('.deckung:not([hidden])');
    if(daneben&&(decke&&!eile.frei&&!document.querySelector('.ertappt')||document.querySelector('.lenke')&&eile.frei))return r({wahl:decke?'.deckung:not([hidden])':`[data-lenke="${-eile.frei}"]`});
    if(daneben&&document.querySelector('.eile.weht #seil'))return r({wahl:'#seil'});
    if(!daneben&&eile.frei)return r({wahl:decke?'.deckung:not([hidden])':document.querySelector('.lenke')?`[data-lenke="${eile.frei}"]`:'#seil'});
    if(performance.now()>bis)return r({haengt:true});setTimeout(takt,20)};takt()}),daneben);
   if(z.fertig)return;if(z.haengt)break;
   if(this.touch)await this.treffe(z.wahl,'Tempo').catch(()=>{});
   else await this.page.evaluate(w=>document.querySelector(w)?.click(),z.wahl);
   daneben=false;await this.page.waitForTimeout(60)
  }
  if(Date.now()>=ende)throw Error('Die Szene mit Tempo endet nicht')
 }
 async tisch(art,plan){
  this.merke(`      ${art==='korb'?'Korb':'Steintisch'}: `+JSON.stringify(plan));const q=w=>this.page.evaluate(w=>document.querySelectorAll(w).length,w),lage=()=>this.page.evaluate(()=>document.querySelector('.lage')?.textContent);
  if(art==='stein'){
   for(const m of plan?.vorher||(plan?[]:[Math.floor(this.schritte%7)])){await this.treffe(`[data-mulde="${m}"]`,'Mulde');await this.treffe('#brotEin','Brot hineinlegen');if(!await q('.steintisch'))return;}
   if(!plan)return this.treffe('#brotWeg','Zurück');
   await this.treffe(`[data-mulde="${plan.mulde}"]`,'Mulde '+plan.mulde);return this.treffe('#brotEin','Brot hineinlegen')
  }
  const fuelle=async wer=>{for(const p of wer)await this.treffe(`[data-wer="${p}"]`,'Person '+p)};
  for(const wer of plan?.vorher||(plan?[]:[await this.page.evaluate(n=>{const l=[...document.querySelectorAll('[data-wer]')].map(b=>b.dataset.wer);return [l[n%l.length],l[(n*3+1)%l.length]].filter((p,i,a)=>a.indexOf(p)===i)},this.schritte)])){
   const vorher=await lage();await fuelle(wer);await this.treffe('#korbLos','Hochziehen');if(!await q('.korbtisch'))return;
   if(plan&&await lage()===vorher)this.fehler.push('Der Korb sagt nicht, was falsch ist');await fuelle(wer)
  }
  if(!plan)return this.treffe('#korbWeg','Zurück');
  await fuelle(plan.korb);
  for(let i=0;i<2&&await q('.korbtisch');i++){await this.treffe('#korbLos','Hochziehen');if(await q('#ablegen:not([hidden])'))await this.treffe('#ablegen','Werkzeug hierlassen')}
  if(await q('.korbtisch'))throw Error('Der Korb fährt nicht: '+await lage())
 }
 async stelle(plan){
  this.merke('      Hand: '+JSON.stringify(plan));
  const jetzt=()=>this.page.evaluate(()=>({finger:[...document.querySelectorAll('[data-finger]')].map(b=>+(b.getAttribute('aria-pressed')==='true')),gelenk:[...document.querySelectorAll('[data-gelenk]')].findIndex(b=>b.getAttribute('aria-checked')==='true'),offen:mode==='hand',lage:document.querySelector('.lage')?.textContent}));
  if(!plan){const vorher=(await jetzt()).lage;await this.treffe('#handEin','Hand einsetzen');const z=await jetzt();if(z.offen){if(z.lage===vorher)this.fehler.push('Die Hand sagt nicht, was falsch ist');await this.treffe('#handWeg','Hand zurück')}return}
  const z=await jetzt();
  for(const [i,k] of plan.hand.entries())if(k!==z.finger[i]){if(this.touch||i%2)await this.treffe(`[data-finger="${i}"]`,'Finger '+i);else await this.page.keyboard.press(String(i+1))}
  if(plan.gelenk!==undefined&&plan.gelenk!==z.gelenk)await this.treffe(`[data-gelenk="${plan.gelenk}"]`,'Gelenk '+plan.gelenk);
  await this.treffe('#handEin','Hand einsetzen');const da=await jetzt();
  if(da.offen!==!!plan.falsch)throw Error('Die Hand passt nicht: '+da.lage);
  if(da.offen)await this.treffe('#handWeg','Hand zurück')
 }
 async waehle(k){await this.treffe('#bag','Tasche');await this.treffe(`[data-prop="${k}"]`,'Tasche: '+k);const w=await this.page.evaluate(()=>selected);if(w!==k)throw Error(`${k} ist nicht ausgewählt`)}
 async ziel(name,{mit=null,ansehen=false,ant=[]}={}){
  this.schritte++;this.merke(`${mit?mit+' + ':''}${name}${ansehen?' (ansehen)':''}`);
  if(mit)await this.waehle(mit);
  const p=await this.frei(`#zones .hot[aria-label="${name}"]`,name);
  if(ansehen)await this.halte(p[0],p[1]);
  else{
   await this.tippe(p[0],p[1]);
   // Was sich nicht zurücknehmen lässt, will ein zweites Mal angetippt sein.
   if(await this.page.evaluate(()=>mode==='room'&&!!bestaetigt))await this.tippe(p[0],p[1])
  }
  const z=await this.weiter(ant);
  if(/unterbrochen/.test(z.meldung))this.fehler.push(`Aktion unterbrochen: ${name}`);
  return z
 }
 async kombiniere(a,b,ant=[]){
  this.schritte++;this.merke(`${a} & ${b}`);
  await this.waehle(a);await this.treffe('#bag','Tasche');await this.treffe(`[data-prop="${b}"]`,'Tasche: '+b);
  return this.weiter(ant)
 }
 async reise(raum,ant=[]){
  this.merke('Orte: '+raum);
  if(this.touch)await this.treffe('#town','Orte');else await this.page.keyboard.press('m');
  if(await this.page.evaluate(r=>document.querySelector(`[data-to="${r}"]`)?.disabled,raum))throw Error('Ort gesperrt: '+raum);
  await this.treffe(`[data-to="${raum}"]`,'Ort: '+raum);return this.weiter(ant)
 }
 /* Schlägt das Feldbuch auf und liest Frage, Denkanstoß und Lösung. */
 async nachschlagen(){
  if(this.touch)await this.treffe('#journal','Feldbuch');else await this.page.keyboard.press('f');
  const text=k=>this.page.evaluate(k=>document.getElementById(k)?.textContent||'',k);
  const frage=await text('question');await this.treffe('#hint','Denkanstoß');const anstoss=await text('clue');
  let loesung='';if(await this.page.evaluate(()=>!document.getElementById('solve').hidden)){await this.treffe('#solve','Lösung');loesung=await text('clue')}
  await this.treffe('.diary .x','Feldbuch schließen');await this.weiter();
  this.feldbuch.set(frage+' / '+loesung,anstoss);return {frage,anstoss,loesung}
 }
 speicher(){return this.page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))}
 ende(){return this.context.close()}
}
