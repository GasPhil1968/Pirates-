#!/usr/bin/env node
/* Prüft die Reisekarte in echter Geschwindigkeit: Die Linie wächst, der erste Tipp führt sie
   zu Ende, der zweite geht weiter, „Überspringen“ und „Still“ wirken, und auf jedem Format
   stehen alle Ortsnamen im Bild und frei.

     node tests/reise.mjs [--seite <html>] [--bilder <ordner>]                              */
import fs from 'node:fs';
import {chromium,seiteVon,Spieler} from './spieler.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const url=seiteVon(arg('--seite')),bilder=arg('--bilder');if(bilder)fs.mkdirSync(bilder,{recursive:true});
const befunde=[];let geprueft=0;const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(was)};
const browser=await chromium.launch({args:['--mute-audio']});
async function fenster(name,groesse,extra={}){
 const sp=await Spieler.starte(browser,{url,faktor:1,touch:true,groesse,name,speicher:{'gavan41-v5-prefs':JSON.stringify({mute:true,motion:true,fast:true,gelernt:true,...extra})}}),p=sp.page;
 await p.waitForFunction(()=>mode==='film'||mode==='home');await p.evaluate(()=>skipMovie?.());await p.waitForFunction(()=>mode==='home');
 // Die Karte gehört zum Kapitelanfang, in den drei Höfen auch zu jeder Nacht. Hier läuft sie wirklich ab.
 const los=async n=>{await p.evaluate(n=>{f={apology:'ester'};s={ch:n-1,flags:f,bag:[],notes:[],asked:{},room:'museum',x:50,dir:1};window.begonnen=performance.now();(typeof n==='number'?startChapter(n):reise(n).then(()=>{mode='busy';place(s.room='museum',50,1)})).catch(e=>console.error(e))},n);await p.waitForSelector('.reisekarte',{state:'attached'})};
 const stand=()=>p.evaluate(()=>({mode,karte:!!document.querySelector('.reisekarte'),da:!!document.querySelector('.reisekarte.da'),neu:[...document.querySelectorAll('.reisekarte .neu')].map(e=>+parseFloat(getComputedStyle(e).strokeDashoffset).toFixed(3)),titel:document.querySelector('#movie .kapitel')?.innerText.replace(/\s+/g,' ')||''}));
 const tipp=async()=>{const [x,y]=await p.evaluate(()=>{const r=stage.getBoundingClientRect();return [r.left+r.width*.5,r.top+r.height*.6]});await p.touchscreen.tap(x,y)};
 return {sp,p,los,stand,tipp,name}
}
/* Ablauf: wachsen, antippen, weiter, überspringen, von selbst enden. */
async function ablauf(){
 const {sp,p,los,stand,tipp}=await fenster('ablauf',{width:1180,height:820});
 await los(4);await p.waitForTimeout(300);let z=await stand();gilt(z.mode==='film'&&z.neu.every(v=>v>.98)&&!z.titel,'Die Linie ist schon am Anfang da: '+JSON.stringify(z));
 await p.waitForTimeout(1100);const a=await stand();await p.waitForTimeout(400);const b=await stand();gilt(a.neu[0]<.98&&a.neu[0]>.02&&b.neu[0]<a.neu[0]&&b.neu[1]>.98&&!b.da,'Die Linie wächst nicht Abschnitt für Abschnitt: '+JSON.stringify([a.neu,b.neu]));
 if(bilder)await p.screenshot({path:`${bilder}/waechst.png`});
 await tipp();const eins=Date.now();await p.waitForTimeout(120);z=await stand();gilt(z.mode==='film'&&z.da&&z.neu.every(v=>v===0)&&/Kapitel IV/i.test(z.titel)&&/Mostar/.test(z.titel),'Der erste Tipp führt die Linie nicht zu Ende: '+JSON.stringify(z));
 // Ein Doppeltipp ist es nur, wenn der Rechner ihn auch schnell genug schafft.
 await tipp();const schnell=Date.now()-eins<330;await p.waitForTimeout(100);z=await stand();gilt(!schnell||z.karte&&z.mode==='film','Ein Doppeltipp überspringt den Titel');
 await p.waitForTimeout(400);await tipp();await p.waitForFunction(()=>mode!=='film'&&s.room==='truck',null,{timeout:4000}).catch(()=>{});gilt(await p.evaluate(()=>mode!=='film'&&s.room==='truck'&&s.ch===4),'Der zweite Tipp beginnt das Kapitel nicht');
 gilt(await p.evaluate(()=>!document.querySelector('.reisekarte')&&!stage.classList.contains('unterwegs')&&!document.getElementById('painting').style.transform),'Von der Karte bleibt etwas stehen');
 await p.evaluate(()=>menu());await los(5);await p.waitForTimeout(400);await sp.treffe('#skip');await p.waitForFunction(()=>mode!=='film',null,{timeout:3000}).catch(()=>{});gilt(await p.evaluate(()=>mode!=='film'&&s.ch===5),'„Überspringen“ beendet die Karte nicht');
 await p.evaluate(()=>menu());await los(2);await p.waitForFunction(()=>mode!=='film',null,{timeout:14000}).catch(()=>{});const dauer=await p.evaluate(()=>(performance.now()-begonnen)/1000);gilt(dauer>5&&dauer<12,`Ohne Tippen dauert die Karte ${dauer.toFixed(1)} s`);
 befunde.push(...sp.fehler);await sp.ende()
}
async function still(extra,name){
 const {sp,p,los,stand}=await fenster(name,{width:1024,height:768},extra);
 await los(7);await p.waitForTimeout(150);const z=await stand();gilt(z.da&&z.neu.every(v=>v===0)&&/Kapitel VII/i.test(z.titel),`${name}: Die Karte bewegt sich noch: `+JSON.stringify(z));
 befunde.push(...sp.fehler);await sp.ende()
}
/* Jeder Name im Bild, nicht unter Titel, Satz oder Knopf. Der Weg liegt ganz im Bild. */
async function lesbar(name,groesse){
 const {sp,p,los,tipp}=await fenster(name,groesse);
 for(const n of [2,3,4,5,6,7,8,'hof2','hof3','irr1','irr2']){
  await los(n);await p.waitForTimeout(420);await tipp();await p.waitForTimeout(750);
  const r=await p.evaluate(()=>{
   const eck=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]},schneidet=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
   const satz=document.querySelector('#movie .subtitle'),bereich=document.createRange();bereich.selectNodeContents(satz);const q=bereich.getBoundingClientRect();
   const zu=[['Titel',eck(document.querySelector('#movie .kapitel'))],['Satz',[q.left,q.top,q.right,q.bottom]],['Knopf',eck(document.getElementById('skip'))]],raus=[];
   const namen=[...document.querySelectorAll('.reisekarte .station text')].map(t=>[t.textContent,eck(t),t.closest('.ziel,.halt')||document.querySelectorAll('.reisekarte .da text').length?1:0,parseFloat(getComputedStyle(t).fontSize)*t.getScreenCTM().a]);
   for(const [t,e,,gross] of namen){const drin=e[0]>=2&&e[1]>=2&&e[2]<=innerWidth-2&&e[3]<=innerHeight-2,halb=e[2]>0&&e[0]<innerWidth&&e[3]>0&&e[1]<innerHeight;
    if(!drin)raus.push([t,halb?'angeschnitten':'außerhalb']);else for(const [w,z] of zu)if(schneidet(e,z))raus.push([t,'unter '+w]);if(gross<12)raus.push([t,`nur ${gross.toFixed(1)} Bildpunkte hoch`])}
   for(let i=0;i<namen.length;i++)for(let j=0;j<i;j++)if(schneidet(namen[i][1],namen[j][1]))raus.push([namen[i][0],'über '+namen[j][0]]);
   for(const w of document.querySelectorAll('.reisekarte .neu')){const m=w.getScreenCTM(),l=w.getTotalLength();for(let i=0;i<=20;i++){const a=w.getPointAtLength(l*i/20),x=a.x*m.a+m.e,y=a.y*m.d+m.f;if(x<4||y<4||x>innerWidth-4||y>innerHeight-4){raus.push(['Weg','außerhalb']);break}if(schneidet([x-3,y-3,x+3,y+3],zu[0][1])||schneidet([x-3,y-3,x+3,y+3],zu[1][1])){raus.push(['Weg','verdeckt']);break}}}
   return raus});
  geprueft+=5;for(const [t,w] of r)befunde.push(`${name}, Kapitel ${n}: ${t} ${w}`);
  if(bilder)await p.screenshot({path:`${bilder}/${name}-${n}.png`});
  await p.evaluate(()=>{skipMovie()});await p.waitForFunction(()=>mode!=='film');await p.evaluate(()=>menu())
 }
 befunde.push(...sp.fehler.map(e=>name+': '+e));await sp.ende()
}
const t0=Date.now();
await Promise.all([ablauf(),lesbar('ipad',{width:1024,height:768}),lesbar('telefon',{width:844,height:390}),(async()=>{await still({reise:false},'Schalter Still');await still({motion:false},'Ohne Animationen');await lesbar('rechner',{width:1280,height:720})})()]);
await browser.close();
for(const b of new Set(befunde))console.log('! '+b);
console.log(`${befunde.length?new Set(befunde).size+' Befunde':'Reisekarte in Ordnung'} · ${geprueft} Prüfungen · ${Math.round((Date.now()-t0)/1000)} s`);process.exit(befunde.length?1:0);
