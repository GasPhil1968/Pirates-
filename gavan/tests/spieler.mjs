/* Spielt über die Oberfläche: Ziele antippen, Verben wählen, Gespräche blättern,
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
 constructor(page,{touch=false,laut=false,name=''}={}){
  Object.assign(this,{page,touch,laut,name,fehler:[],verdeckt:new Map(),schritte:0,zeilen:0,feldbuch:new Map(),protokoll:[]});
  page.on('pageerror',e=>this.fehler.push('Seite: '+e.message));
  page.on('console',m=>{if(['error','warning'].includes(m.type())&&!/AudioContext was not allowed|autoplay/i.test(m.text()))this.fehler.push('Konsole: '+m.text())});
  page.on('requestfailed',r=>{if(!r.url().startsWith('blob:'))this.fehler.push('Ladefehler: '+r.url().slice(0,120))});
 }
 static async starte(browser,{url=seiteVon(),faktor=10,touch=false,groesse=touch?{width:1180,height:820}:{width:1280,height:720},speicher=null,offline=false,...rest}={}){
  const context=await browser.newContext({viewport:groesse,hasTouch:touch,isMobile:touch,deviceScaleFactor:1,locale:'de-DE',offline});
  if(speicher)await context.addInitScript(d=>{for(const [k,v] of Object.entries(d))if(localStorage.getItem(k)===null)localStorage.setItem(k,v)},speicher);
  if(faktor!==1)await context.addInitScript(zeitraffer,faktor);
  const page=await context.newPage();page.setDefaultTimeout(20000);
  const sp=new Spieler(page,{touch,...rest});sp.context=context;
  await page.goto(url,{waitUntil:'load',timeout:60000});
  return sp
 }
 merke(t){this.protokoll.push(t);if(this.laut)console.log('   ',this.name,t)}
 stand(){return this.page.evaluate(()=>({mode,ch:s?.ch,room:s?.room,f:s?{...s.flags}:{},bag:s?[...s.bag]:[],notizen:s?.notes.length||0,wahl:[...document.querySelectorAll('[data-ans]')].map(b=>b.textContent),meldung:document.getElementById('msg').textContent}))}
 async tippe(x,y){if(this.touch)await this.page.touchscreen.tap(x,y);else await this.page.mouse.click(x,y)}
 /* Sucht im Element eine Stelle, die wirklich getroffen wird. Gibt es keine, ist das Ziel für Spieler unerreichbar. */
 async treffe(wahl,name=wahl){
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
  await this.tippe(p.punkt[0],p.punkt[1]);
 }
 /* Führt Gespräche, Filme und Wege weiter, bis der Raum wieder frei ist.
    antworten: Liste für die nächsten Fragen (Nummer oder Muster) oder eine Funktion. */
 async weiter(antworten=[]){
  const offen=typeof antworten==='function'?null:[...antworten];let ruhe=0;
  for(let n=0;n<6000;n++){
   const z=await this.page.evaluate(()=>({mode,wahl:[...document.querySelectorAll('[data-ans]')].map(b=>b.textContent),film:!!document.getElementById('skip')}));
   if(z.mode==='dlg'){
    ruhe=0;
    if(z.wahl.length){
     let a=!offen?antworten(z.wahl):offen.length?offen.shift():0;
     if(a instanceof RegExp){const i=z.wahl.findIndex(t=>a.test(t));if(i<0)throw Error(`Antwort ${a} fehlt in: ${z.wahl.join(' | ')}`);a=i}
     a=Math.min(a,z.wahl.length-1);this.merke('      → '+z.wahl[a]);
     if(this.touch)await this.treffe(`[data-ans="${a}"]`);else await this.page.keyboard.press(String(a+1));
    }else{this.zeilen++;if(this.touch)await this.treffe('.dlg .speech');else await this.page.keyboard.press('Space')}
   }else if(z.mode==='film'){
    ruhe=0;if(z.film&&!this.filme)await this.treffe('#skip').catch(()=>{});else await this.page.waitForTimeout(20)
   }else if(['room','home','end','panel'].includes(z.mode)){
    // Zwischen zwei Gesprächen ist der Raum für einen Augenblick frei.
    if(++ruhe>1)return this.stand();await this.page.waitForTimeout(12)
   }else{ruhe=0;await this.page.waitForTimeout(12)}
  }
  throw Error('Kein Ende in Sicht: '+JSON.stringify(await this.stand()))
 }
 async waehle(k){await this.treffe('#bag','Tasche');await this.treffe(`[data-prop="${k}"]`,'Tasche: '+k);const w=await this.page.evaluate(()=>selected);if(w!==k)throw Error(`${k} ist nicht ausgewählt`)}
 async ziel(name,{mit=null,ansehen=false,ant=[]}={}){
  this.schritte++;this.merke(`${mit?mit+' + ':''}${name}${ansehen?' (ansehen)':''}`);
  if(mit)await this.waehle(mit);
  await this.treffe(`#zones .hot[aria-label="${name}"]`,name);
  if(await this.page.evaluate(()=>mode)==='fan')await this.treffe(ansehen?'#look':'#act');
  const z=await this.weiter(ant);
  if(/unterbrochen/.test(z.meldung))this.fehler.push(`Aktion unterbrochen: ${name}`);
  return z
 }
 async kombiniere(a,b,ant=[]){
  this.schritte++;this.merke(`${a} & ${b}`);
  await this.waehle(a);await this.treffe('#bag','Tasche');await this.treffe(`[data-prop="${b}"]`,'Tasche: '+b);
  return this.weiter(ant)
 }
 async reise(raum){
  this.merke('Orte: '+raum);
  if(this.touch)await this.treffe('#town','Orte');else await this.page.keyboard.press('m');
  if(await this.page.evaluate(r=>document.querySelector(`[data-to="${r}"]`)?.disabled,raum))throw Error('Ort gesperrt: '+raum);
  await this.treffe(`[data-to="${raum}"]`,'Ort: '+raum);return this.weiter()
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
