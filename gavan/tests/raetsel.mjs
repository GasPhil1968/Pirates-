/* Die Rätsel aus der Nähe (Hand, Steintisch, Korb) auf fünf Bildschirmen: Alles ist groß genug
   zum Antippen, nichts liegt übereinander oder ragt hinaus. Die gemalten Finger und die gemalten
   Mulden reagieren selbst, Name und Finger sagen dasselbe, Tastatur und ruhige Bilder gehen mit.
     node tests/raetsel.mjs [--seite <html>] [--bilder <ordner>] [--schirm Monitor,Telefon] */
import {chromium,seiteVon,Spieler} from './spieler.mjs';
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]},url=seiteVon(arg('--seite')),ordner=arg('--bilder');
const befunde=[];let anzahl=0;const gilt=(ok,text)=>{anzahl++;if(!ok)befunde.push(text)};
const haende=[
 ['stein',`{titel:'Die Mulde im Grenzstein',grund:'stein',text:'Fünf Finger tief im Stein. Darüber ist ein Kohlblatt eingeschlagen.',relief:'kohl'}`],
 ['andersherum',`{titel:'Die letzte Tür',grund:'andersherum',gelenk:2,text:'Die Mulde ist vom Wasser rund gewaschen. Wie tief die Finger sitzen, weiß nur, wer auf der anderen Seite steht.'}`],
 ['metall',`{titel:'Die Mulde im Beschlag',grund:'metall',gelenk:0,relief:'hand',text:'Fünf Finger tief im Metall. Darüber ist eine leere Hand eingeschlagen.'}`],
 ['sonne',`{titel:'Maßstab, lebend',haut:true,grund:'sonne',ein:'Stillhalten',text:'Ester steht acht Schritte entfernt unter dem Tuch. „Leg deine darauf. Sie soll genau decken.“'}`],
 ['strahl',`{titel:'Die Hand im Lichtstrahl',grund:'strahl',stand:[0,0,0,1,0],ein:'In den Strahl halten',text:'Ein Finger hat sich gekrümmt. Tippe ihn an, dann streckt er sich.'}`],
 ['glatt',`{titel:'Zwei Hände im Stein',ein:'Anlegen',text:'Von der zweiten Hand sieht man zwei eingeschlagene Finger, Ring und kleinen. Der Platz daneben ist frei.'}`]
];
async function schirm(name,groesse,{touch=false,motion=true}={}){
 const sp=await Spieler.starte(browser,{url,touch,groesse,faktor:1,speicher:{'gavan41-v5-prefs':JSON.stringify({mute:true,motion,fast:true,gelernt:true,vorspiel:true})}}),p=sp.page;
 await p.waitForFunction(()=>mode==='home');
 const wo=t=>`${name}, ${t}`,bild=async n=>{if(ordner)await p.screenshot({path:`${ordner}/${name.replace(/ /g,'-')}-${n}.png`})};
 const los=(ch,room,js,flags='{}',bag='[]')=>p.evaluate(([ch,room,js,flags,bag])=>{cleanUI();mode='busy';s={v:2,ch,room,x:50,dir:1,flags:(0,eval)('('+flags+')'),notes:[],asked:{},bag:(0,eval)(bag)};f=s.flags;place(room,50);idle();window.fertig=undefined;(0,eval)(js).then(r=>window.fertig=r??null)},[ch,room,js,flags,bag]);
 /* Jeder Knopf: im Fenster, groß genug, oben auf, und keiner verdeckt einen anderen. */
 const ordentlich=async t=>{
  await p.waitForTimeout(650);
  const r=await p.evaluate(touch=>{
   const gut=[],k=[...document.querySelectorAll('.raetsel button')].filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return {n:b.getAttribute('aria-label')||b.textContent,r,b}}),schlecht=[];
   for(const {n,r,b} of k){
    if(r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)schlecht.push(n+' ragt hinaus');
    if(touch&&Math.min(r.width,r.height)<43.5)schlecht.push(`${n} ist nur ${Math.round(r.width)}×${Math.round(r.height)} groß`);
    const da=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(!b.disabled&&!b.contains(da))schlecht.push(n+' ist verdeckt von '+(da?.className||da?.tagName))
   }
   const schrift=[...document.querySelectorAll('.raetsel :is(h2,.lage,.eyebrow,[data-finger] b,.orn,.leute span)')].filter(e=>e.offsetParent).map(e=>{const g=document.createRange();g.selectNodeContents(e);return {n:e.textContent.slice(0,30),e,r:g.getBoundingClientRect()}});
   for(const [i,a] of schrift.entries()){
    if(a.r.left<0||a.r.top<0||a.r.right>innerWidth||a.r.bottom>innerHeight)schlecht.push(`„${a.n}“ ragt hinaus`);
    for(const b of schrift.slice(i+1)){const x=Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left),y=Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top);if(x>2&&y>.35*Math.min(a.r.height,b.r.height)&&!a.e.contains(b.e)&&!b.e.contains(a.e))schlecht.push(`„${a.n}“ liegt auf „${b.n}“`)}
   }
   return schlecht
  },touch);
  gilt(!r.length,wo(t+': '+r.join(' · ')))
 };
 const tippe=(x,y)=>touch?p.touchscreen.tap(x,y):p.mouse.click(x,y);
 const stand=()=>p.evaluate(()=>[...document.querySelectorAll('[data-finger]')].map(b=>+(b.getAttribute('aria-pressed')==='true')).join(''));
 for(const [grund,opt] of haende){
  await los(grund==='strahl'?0:8,grund==='strahl'?'saal':'lake',`stelleHand({...${opt},pruefe:(finger,g)=>finger.join('')==='01000'&&(g===null||g===1)?'':'Ein Finger findet keinen Halt.'})`);
  await ordentlich('Hand '+grund);await bild('hand-'+grund);
  // Jeder gemalte Finger reagiert dort, wo er zu sehen ist, und der Name daneben sagt dasselbe.
  for(let i=0;i<5;i++){
   const ort=()=>p.evaluate(i=>{
    const e=document.querySelectorAll('.finger')[i],r=e.getBoundingClientRect(),v=[...e.style.clipPath.matchAll(/([\d.]+)% ([\d.]+)%/g)].map(m=>[+m[1],+m[2]]),o=Math.min(...v.map(q=>q[1])),x=v.filter(q=>q[1]<o+12).map(q=>q[0]);
    const spiegel=document.querySelector('.bronze').dataset.dreh==='0',fx=(Math.min(...x)+Math.max(...x))/200,y=r.top+r.height*(o+7)/100;return [r.left+r.width*(spiegel?1-fx:fx),y]
   },i);
   const a=await stand();await tippe(...await ort());const b=await stand();
   gilt([...a].every((k,n)=>(k!==b[n])===(n===i)),wo(`Hand ${grund}: Tipp auf Finger ${i+1} macht aus ${a} ${b}`));
   await p.waitForTimeout(260);await tippe(...await ort());gilt(await stand()===a,wo(`Hand ${grund}: Finger ${i+1} geht nicht zurück`));await p.waitForTimeout(240)
  }
  if(grund==='strahl')await p.keyboard.press('4');
  // Falsch: Die Hand bleibt, der Satz wechselt. Alle fünf krumm, der Name sagt es an.
  await sp.treffe('#handEin');gilt(await p.evaluate(()=>mode==='hand'&&document.querySelector('.lage').textContent==='Ein Finger findet keinen Halt.'),wo(`Hand ${grund}: Der Fehlversuch sagt nichts`));
  if(await p.evaluate(()=>!!document.querySelector('.gelenkreihe')))for(const g of [0,2,1]){
   await sp.treffe(`[data-gelenk="${g}"]`);await p.waitForTimeout(420);await ordentlich(`Hand ${grund}, Gelenk ${g}`);await bild(`hand-${grund}-${g}`);
   gilt(await p.evaluate(()=>{const t=[...document.querySelectorAll('.ranken path')].map(e=>{const l=e.getTotalLength(),q=e.getPointAtLength(l);return q.x>-2&&q.x<102});return t.every(Boolean)}),wo(`Hand ${grund}: Eine Ranke läuft ins Leere`))
  }
  await p.keyboard.press('2');gilt(await stand()==='01000',wo(`Hand ${grund}: Taste 2 krümmt nicht den Zeigefinger`));await p.waitForTimeout(400);
  gilt(await p.evaluate(()=>{const b=document.querySelector('[data-finger="1"]');return b.querySelector('small').textContent==='krumm'&&getComputedStyle(b,'::before').opacity>0}),wo(`Hand ${grund}: krumm ist nicht zu sehen`));
  await sp.treffe('#handEin');await p.waitForFunction(()=>window.fertig!==undefined,null,{timeout:4000}).catch(()=>{});
  gilt(await p.evaluate(()=>window.fertig?.finger?.join('')==='01000'&&!document.querySelector('.raetsel')&&mode==='busy'),wo(`Hand ${grund}: Passend eingesetzt geht es nicht weiter`))
 }
 // Wegstecken mit Zurück, mit dem Kreuz und mit Escape
 for(const raus of [()=>sp.treffe('#handWeg'),()=>sp.treffe('.raetsel .x'),()=>p.keyboard.press('Escape')]){
  await los(8,'lake',`stelleHand({titel:'Hand',grund:'stein',pruefe:()=>''})`);await p.waitForTimeout(450);await raus();await p.waitForTimeout(80);
  gilt(await p.evaluate(()=>window.fertig===null&&!document.querySelector('.raetsel')),wo('Die Hand lässt sich nicht wegstecken'))
 }
 // Der Steintisch: Licht an, Licht aus, alle sieben Mulden, die falsche und die richtige
 for(const licht of [true,false]){
  await los(8,'sommerhof','steintisch()',`{strahl:${licht}}`,`['kante']`);await ordentlich('Steintisch');
  gilt(await p.evaluate(()=>$('brotEin').disabled),wo('Steintisch: Das Brot geht ohne Mulde'));await bild('tisch-'+(licht?'hell':'dunkel'));
  const saetze=new Set();for(let i=0;i<7;i++){await sp.treffe(`[data-mulde="${i}"]`);saetze.add(await p.evaluate(()=>document.querySelector('.lage').textContent))}gilt(saetze.size===7,wo(`Steintisch: ${saetze.size} verschiedene Auskünfte`));
  const z=await p.evaluate(()=>siebte());await sp.treffe(`[data-mulde="${(z+1)%7}"]`);await sp.treffe('#brotEin');gilt(await p.evaluate(()=>!!document.querySelector('.steintisch .sinkt')),wo('Steintisch: Die falsche Mulde rührt sich nicht'));
  await sp.treffe(`[data-mulde="${z}"]`);await sp.treffe('#brotEin');await p.waitForTimeout(80);gilt(await p.evaluate(()=>window.fertig===true),wo('Steintisch: Die siebte Mulde nimmt das Brot nicht'))
 }
 // Der Korb mit zwei und mit drei Plätzen
 for(const motor of [false,true]){
  await los(8,'lake','korbtisch()',`{${motor?'traded':'rig'}:true}`);await ordentlich('Korb');
  gilt(await p.evaluate(()=>!$('ablegen').offsetParent),wo('Korb: Das Werkzeug steht zu früh zur Wahl'));
  for(const k of ['w','x'])await sp.treffe(`[data-wer="${k}"]`);await sp.treffe('#korbLos');await ordentlich('Korb zu schwer');await bild('korb-'+(motor?3:2));
  gilt(await p.evaluate(()=>$('kilo').textContent==='154'),wo('Korb: Die Waage zählt falsch'));
  await sp.treffe('#korbWeg');await p.waitForTimeout(80);gilt(await p.evaluate(()=>window.fertig===null),wo('Korb: Zurück führt nicht zurück'))
 }
 for(const t of sp.fehler)befunde.push(wo(t));await p.context().close()
}
const t0=Date.now(),browser=await chromium.launch({args:['--mute-audio']});
const nur=arg('--schirm')?.split(','),alle=[['Monitor',{width:1600,height:900}],['Telefon',{width:844,height:390},{touch:true}],['iPad',{width:1366,height:1024},{touch:true}],['iPad klein',{width:1180,height:820},{touch:true}],['ruhig',{width:1280,height:720},{motion:false}]].filter(a=>!nur||nur.includes(a[0])).map(a=>()=>schirm(...a));
await Promise.all([0,1,2].map(async()=>{while(alle.length){const los=alle.shift();try{await los()}catch(e){befunde.push('Abgebrochen: '+e.message.slice(0,300))}}}));
await browser.close();
for(const b of new Set(befunde))console.log('! '+b);
console.log(`${befunde.length?new Set(befunde).size+' Befunde':'Rätsel aus der Nähe in Ordnung'} · ${anzahl} Prüfungen · ${Math.round((Date.now()-t0)/1000)} s`);
process.exit(befunde.length?1:0);
