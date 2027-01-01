#!/usr/bin/env node
/* Prüft Hauptmenü und Tafeln auf fünf Bildschirmen: alles im Bild und groß genug, Jakov und
   die Tür frei, Schalter, Tastatur, Rückkehr ins Menü und Stillstand ohne Animationen.
   Dazu das Vorspiel auf sechs: Dauer, Text im Bild, keine Bildkante, kein Schnitt ins Menü,
   Vorblättern, Überspringen und dass es von selbst nur beim ersten Öffnen läuft.

     node tests/menue.mjs [--seite <html>] [--nur <Name>]                                              */
import {chromium,seiteVon,Spieler} from './spieler.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]},url=seiteVon(arg('--seite'));
const befunde=[];let geprueft=0;const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(was)};
const browser=await chromium.launch({args:['--mute-audio']}),beginn=Date.now();
const stand={v:3,ch:2,room:'cafe',x:50,dir:1,flags:{},notes:[],asked:{},bag:[],stamp:Date.now()};
const punkte=['#resume','#new','#chapters','#slots','#config','#again'];
async function lauf(name,groesse,touch,mitStand,motion=true){
 const speicher={'gavan41-v5-prefs':JSON.stringify({mute:true,motion,fast:false,gelernt:true})};if(mitStand)speicher['gavan41-v5-auto']=JSON.stringify(stand);
 const sp=await Spieler.starte(browser,{url,faktor:1,touch,groesse,name,speicher}),p=sp.page,wo=t=>`${name}: ${t}`;
 await p.waitForFunction(()=>mode==='film'||mode==='home');if(await p.evaluate(()=>mode)==='film')await sp.treffe('#skip');await p.waitForFunction(()=>mode==='home');
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(motion?2400:200);
 const kasten=w=>p.evaluate(w=>{const r=document.querySelector(w)?.getBoundingClientRect();return r&&{l:r.left,r:r.right,o:r.top,u:r.bottom,b:r.width,h:r.height}},w);
 const drin=r=>r&&r.l>=-1&&r.r<=groesse.width+1&&r.o>=-1&&r.u<=groesse.height+1,fern=(a,b)=>a.r<=b.l||b.r<=a.l||a.u<=b.o||b.u<=a.o;
 // Alles im Bild, nichts übereinander, Jakov und die Tür frei
 const da=punkte.filter(w=>mitStand||w!=='#resume'),k={};for(const w of [...da,'.schriftzug em','.unterzeile','.front footer','#sound','#screen'])k[w]=await kasten(w);
 for(const [w,r] of Object.entries(k))gilt(drin(r)||w==='#screen'&&!r?.b,wo(w+' liegt nicht ganz im Bild'));
 for(const w of da){gilt(k[w].h>=Math.min(44,groesse.height*.088),wo(`${w} ist nur ${Math.round(k[w].h)} Punkte hoch`));gilt(fern(k[w],k['.front footer']),wo(w+' liegt auf der Fußzeile'));for(const v of da)if(v>w)gilt(fern({...k[w],u:k[w].u-1,r:k[w].r-1},k[v]),wo(`${w} und ${v} überlappen`))}
 const jakov=await p.evaluate(()=>{const r=document.querySelector('#people .actor .cel').getBoundingClientRect(),m=(r.left+r.right)/2;return {l:m-r.height*.17,r:m+r.height*.17,o:r.top,u:r.bottom}});
 for(const w of [...da,'.schriftzug em'])gilt(fern(k[w],jakov),wo(w+' liegt auf Jakov'));
 const tuer=await p.evaluate(()=>{const r=document.querySelector('#painting').getBoundingClientRect();return {l:r.left+r.width*.823,r:r.left+r.width*.903,o:r.top+r.height*.06,u:r.top+r.height*.26}});
 gilt(tuer.r<=groesse.width&&tuer.o>=-2,wo('Die Tür ist angeschnitten'));
 gilt(await p.evaluate(()=>document.fonts.check('700 40px Almendra')&&document.fonts.check('400 20px Almendra')),wo('Die Zierschrift ist nicht geladen'));
 gilt(mitStand===await p.evaluate(()=>/Kapitel II/.test(document.querySelector('#resume')?.textContent||'')),wo('„Fortsetzen“ nennt das Kapitel nicht'));
 // Einstellungen: ohne Blättern auf einen Blick, jeder Schalter zeigt, was gilt, und die Tafel bleibt stehen
 const rollt=()=>p.evaluate(()=>{const b=document.querySelector('#panel .box'),r=b.getBoundingClientRect();return {roll:b.scrollHeight-b.clientHeight,quer:Math.max(getComputedStyle(b).overflowX==='hidden'?0:b.scrollWidth-b.clientWidth,...[...b.querySelectorAll('.orn,.volume,h2,h3,p,.wahl')].map(e=>{const q=e.getBoundingClientRect();return Math.max(q.right-r.right,r.left-q.left)})),l:r.left,r:r.right,o:r.top,u:r.bottom}});
 await sp.treffe('#config');await p.waitForTimeout(500);let t=await rollt();gilt(t.roll<=2&&t.quer<=2&&drin(t),wo('Einstellungen passen nicht: '+JSON.stringify(t)));
 const zeigt=()=>p.evaluate(()=>Object.fromEntries(Object.keys(regler).map(k=>[k,[document.querySelectorAll(`#${k} .an`).length,document.querySelector(`#${k} .an`)?.textContent,document.getElementById(k).getAttribute('aria-label').split(': ')[1],regler[k][1][regler[k][2]()?0:1]].join('|')])));
 const stimmt=z=>Object.values(z).every(v=>{const [n,a,b,c]=v.split('|');return n==='1'&&a===b&&b===c});
 gilt(stimmt(await zeigt()),wo('Schalter zeigen Falsches: '+JSON.stringify(await zeigt())));
 await p.evaluate(()=>{window.tafel=document.querySelector('#panel .box')});
 for(const s of ['naehe','hinweise','reise','fast','hoverSound','musik','motion','motion']){const a=(await zeigt())[s];await sp.treffe('#'+s);const z=await zeigt();gilt(z[s]!==a&&stimmt(z),wo(`${s} schaltet nicht um: ${a} → ${z[s]}`))}
 gilt(await p.evaluate(()=>window.tafel===document.querySelector('#panel .box')),wo('Die Tafel wird beim Umschalten neu aufgebaut'));
 const merkt=await p.evaluate(()=>JSON.parse(localStorage.getItem('gavan41-v5-prefs')));gilt(merkt.naehe===false&&merkt.hinweise===false&&merkt.reise===false&&merkt.fast===true&&merkt.musik===false&&merkt.motion===motion,wo('Einstellungen werden nicht gemerkt: '+JSON.stringify(merkt)));
 await p.evaluate(()=>{$('volume').value=40;$('volume').dispatchEvent(new Event('input'))});gilt(await p.evaluate(()=>settings.volume===.4&&$('volP').textContent==='40 %'),wo('Die Lautstärke folgt dem Schieber nicht'));
 // Unterseiten führen zurück in die Einstellungen, von dort ins stehende Menü
 for(const w of ['#help','#leute']){await sp.treffe(w);await p.waitForTimeout(450);t=await rollt();gilt(t.quer<=2&&drin(t),wo(w+' passt nicht: '+JSON.stringify(t)));await sp.treffe('#panel .x');gilt(await p.evaluate(()=>!!document.querySelector('.regler')),wo(w+' führt nicht zurück'))}
 await p.evaluate(()=>{window.bild=document.querySelector('.front')});await sp.treffe('#panel .x');await p.waitForTimeout(700);
 gilt(await p.evaluate(()=>mode==='home'&&!$('home').inert&&window.bild===document.querySelector('.front')&&getComputedStyle(document.querySelector('.titleBlock')).opacity==='1'&&document.activeElement.id==='config'),wo('Nach der Tafel steht das Menü nicht wieder da'));
 // Die übrigen Tafeln
 for(const w of ['#chapters','#slots']){await sp.treffe(w);await p.waitForTimeout(450);t=await rollt();gilt(t.roll<=2&&t.quer<=2&&drin(t),wo(w+' passt nicht: '+JSON.stringify(t)));await sp.treffe('#panel .x')}
 if(mitStand){await sp.treffe('#new');gilt(await p.evaluate(()=>!!$('yes')&&!!$('no')),wo('Keine Rückfrage vor dem neuen Spiel'));await sp.treffe('#no');gilt(await p.evaluate(()=>mode==='home'),wo('„Abbrechen“ führt nicht ins Menü'))}
 if(!touch){
  // Tastatur: hinunter, im Kreis, mit Enter hinein, mit Escape heraus
  await p.evaluate(()=>document.activeElement.blur());for(const w of [...da,da[0]]){await p.keyboard.press('ArrowDown');gilt('#'+await p.evaluate(()=>document.activeElement.id)===w,wo('Pfeiltaste: erwartet '+w))}
  await p.keyboard.press('ArrowUp');await p.keyboard.press('ArrowUp');await p.keyboard.press('Enter');gilt(await p.evaluate(()=>mode==='panel'&&!!document.querySelector('.regler')),wo('Enter öffnet die Einstellungen nicht'));
  await p.keyboard.press('ArrowDown');gilt(await p.evaluate(()=>document.activeElement.id==='mute'),wo('Pfeiltaste in der Tafel'));await p.keyboard.press('Escape');gilt(await p.evaluate(()=>mode==='home'&&document.activeElement.id==='config'),wo('Escape führt nicht zurück'));
  // Die Tür antwortet auf die Auswahl
  await p.evaluate(()=>document.activeElement.blur());await p.mouse.move(groesse.width-5,groesse.height/2);await p.waitForTimeout(motion?1100:100);const hell=()=>p.evaluate(()=>+getComputedStyle(document.querySelector('.t-antwort')).opacity);
  gilt(await hell()<.05,wo('Die Tür leuchtet ohne Auswahl'));await p.hover('#chapters');await p.waitForTimeout(600);gilt(await hell()>.95,wo('Die Tür antwortet nicht auf die Auswahl'));
  const versatz=await p.evaluate(()=>getComputedStyle(document.querySelector('#set')).transform);gilt(motion===(versatz!=='none'),wo('Der Blick mit der Maus: '+versatz))
 }
 if(!motion){const laeuft=await p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length);gilt(laeuft===0,wo(laeuft+' Bewegungen laufen trotz Schalter'))}
 // Ins Spiel: Vom Titelbild bleibt nichts hängen
 await sp.treffe(mitStand?'#resume':'#new');await sp.weiter();gilt(await p.evaluate(()=>!document.querySelector('[class^=t-]')&&!document.querySelector('.front')),wo('Vom Titelbild bleibt etwas im Spiel hängen'));
 if(sp.fehler.length)befunde.push(wo(sp.fehler.join(' | ')));await sp.ende()
}
/* Das Vorspiel. ganz: einmal in voller Länge in Echtzeit, sonst wird vorgeblättert.
   Ohne vorgegebenen Speicher, denn das Spiel soll sich hier selbst merken, dass es schon lief. */
async function vorspiel(name,groesse,{touch=false,ganz=false,motion=true}={}){
 const sp=await Spieler.starte(browser,{url,faktor:1,touch,groesse,name,ruhig:!motion}),p=sp.page,wo=t=>`Vorspiel, ${name}: ${t}`;
 await p.waitForFunction(()=>mode==='film'&&document.querySelector('.v-text p'));const anfang=Date.now();
 gilt(await p.evaluate(()=>document.querySelector('.v-knoepfe #skip')&&!document.querySelector('.front')),wo('läuft beim ersten Öffnen nicht'));
 // Bis zum letzten Akt deckt das Gemälde das Fenster. Danach dürfen auf sehr breiten Schirmen die Ränder wie im Menü stehen.
 const lies=()=>p.evaluate(()=>{const e=s=>{const r=document.querySelector(s)?.getBoundingClientRect();return r&&[r.left,r.top,r.right,r.bottom].map(Math.round)},t=e('.v-text'),k=e('#skip');return {akt:+stage.dataset.akt||0,mode,bild:e('#painting'),jakov:e('#people .actor .cel'),text:t,frei:!t||!k||t[3]<=k[1]||t[2]<=k[0],drin:!t||t[0]>=0&&t[1]>=0&&t[2]<=innerWidth&&t[3]<=innerHeight,deckt:!!e('#painting')&&e('#painting')[0]<=1&&e('#painting')[1]<=1&&e('#painting')[2]>=innerWidth-1&&e('#painting')[3]>=innerHeight-1}});
 const gesehen={};let letzte=null,z;
 while((z=await lies()).mode==='film'){
  const g=gesehen[z.akt]||={n:0,drin:true,frei:true,deckt:true};g.n++;for(const k of ['drin','frei','deckt'])g[k]&&=z[k];letzte=z;
  if(!ganz&&g.n>3){await p.waitForTimeout(z.akt<5?900:400);await p.keyboard.press('ArrowRight')}else await p.waitForTimeout(ganz?60:120);
  if(Date.now()-anfang>45e3)break
 }
 const dauer=(Date.now()-anfang)/1000;
 gilt(Object.keys(gesehen).join()==='1,2,3,4,5',wo('Akte: '+Object.keys(gesehen)));
 for(const [k,g] of Object.entries(gesehen)){gilt(g.drin,wo(`Akt ${k}: Text ragt aus dem Bild`));gilt(g.frei,wo(`Akt ${k}: Text liegt auf dem Knopf`));if(k<5)gilt(g.deckt,wo(`Akt ${k}: Bildkante zu sehen`))}
 if(ganz){
  gilt(dauer>=15&&dauer<=40,wo(`dauert ${dauer.toFixed(1)} s`));
  // Kein Schnitt: Gemälde und Jakov stehen im letzten Bild des Vorspiels schon dort, wo sie im Menü stehen
  await p.waitForTimeout(1300);const danach=await lies(),weg=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])));
  gilt(weg(letzte.bild,danach.bild)<=4,wo('Sprung ins Menü: '+letzte.bild+' → '+danach.bild))
 }
 await p.waitForFunction(()=>mode==='home');await p.waitForTimeout(1900);
 gilt(await p.evaluate(()=>!document.querySelector('.t-nacht,.t-zu,.v-text')&&!stage.classList.contains('vorspiel')&&!stage.dataset.akt&&getComputedStyle($('people')).opacity==='1'),wo('Im Menü bleibt etwas vom Vorspiel hängen'));
 // Das zweite Öffnen führt gleich ins Menü
 await p.reload();await p.waitForFunction(()=>mode==='home'||mode==='film');gilt(await p.evaluate(()=>mode==='home'),wo('läuft beim zweiten Öffnen wieder von selbst'));
 // Auf Wunsch noch einmal, mit Escape und mit dem Knopf heraus. Die Kamera findet in die Ruhelage.
 const ruhe=(await p.waitForTimeout(1500),await lies()).bild;
 for(const raus of [()=>p.keyboard.press('Escape'),()=>sp.treffe('#skip')]){
  await sp.treffe('#again');await p.waitForFunction(()=>mode==='film');await p.waitForTimeout(700);if(!motion)gilt(await p.evaluate(()=>getComputedStyle($('set')).transform==='none'),wo('Die Kamera fährt trotz Schalter'));
  await p.keyboard.press('ArrowRight');await p.waitForTimeout(500);await raus();await p.waitForFunction(()=>mode==='home');await p.waitForTimeout(1400);/* Auf einem ausgelasteten Rechner braucht die Kamera länger. */await p.waitForFunction(()=>!$('set').getAnimations().some(a=>a instanceof CSSTransition&&a.playState==='running'),null,{timeout:6000});if(!touch)await p.mouse.move(groesse.width/2,groesse.height/2);await p.waitForTimeout(touch?0:1200);
  const jetzt=(await lies()).bild;gilt(Math.max(...jetzt.map((v,i)=>Math.abs(v-ruhe[i])))<=12,wo('Nach dem Überspringen steht das Bild falsch: '+jetzt+' statt '+ruhe))
 }
 if(sp.fehler.length)befunde.push(wo(sp.fehler.join(' | ')));await sp.ende()
}
/* In zwei Gruppen, die lange Fahrt läuft nebenher. --nur <Wort> nimmt nur Läufe, deren Name das Wort enthält,
   --teil lauf oder --teil vorspiel nur eine der beiden Hälften. */
const nur=arg('--nur'),teil=arg('--teil'),los=(f,name,...r)=>(!nur||name.includes(nur))&&(!teil||teil===f.name)?f(name,...r):0;
const ganzeFahrten=[los(vorspiel,'Monitor',{width:1600,height:900},{ganz:true}),los(vorspiel,'Telefon',{width:844,height:390},{touch:true,ganz:true})];
await Promise.all([los(lauf,'Monitor',{width:1600,height:900},false,true),los(lauf,'Laptop ohne Bewegung',{width:1280,height:800},false,false,false),los(lauf,'iPad',{width:1366,height:1024},true,true)]);
await Promise.all([los(lauf,'iPad klein',{width:1180,height:820},true,false),los(lauf,'Telefon',{width:844,height:390},true,true)]);
await Promise.all([...ganzeFahrten,los(vorspiel,'iPad',{width:1366,height:1024},{touch:true}),los(vorspiel,'iPad klein',{width:1180,height:820},{touch:true}),los(vorspiel,'Breitbild',{width:932,height:430},{touch:true}),los(vorspiel,'Laptop ohne Bewegung',{width:1280,height:800},{motion:false})]);
await browser.close();
for(const b of befunde)console.log('! '+b);
console.log(`${befunde.length?befunde.length+' Befunde':'Hauptmenü, Tafeln und Vorspiel in Ordnung'} · ${geprueft} Prüfungen · ${Math.round((Date.now()-beginn)/1000)} s`);process.exit(befunde.length?1:0);
