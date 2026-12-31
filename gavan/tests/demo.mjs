#!/usr/bin/env node
/* Prüft die Demo: spielt ihre Kapitel auf allen Wegen bis zur Schlusstafel, mit Maus
   und Touch, dazu im hochformatigen Fenster und in einer Umgebung ohne Speicher
   und ohne Netz (Sandbox mit strenger CSP).

     node tools/build.mjs --demo 1
     node tests/demo.mjs [--seite dist-demo/index.html]                                  */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,seiteVon,Spieler} from './spieler.mjs';
import {spieleAbschnitt} from './wege.mjs';

const hier=path.dirname(fileURLToPath(import.meta.url)),i=process.argv.indexOf('--seite');
const datei=path.resolve(i<0?path.join(hier,'../dist-demo/index.html'):process.argv[i+1]);
const ergebnis=path.join(hier,'ergebnis');fs.mkdirSync(ergebnis,{recursive:true});

const server=http.createServer((q,a)=>{
 if(q.url!=='/')return a.writeHead(404).end();
 a.writeHead(200,{'content-type':'text/html; charset=utf-8','content-security-policy':"sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; worker-src blob:"});
 fs.createReadStream(datei).pipe(a)
}).listen(0,'127.0.0.1');
await new Promise(r=>server.on('listening',r));
const url=seiteVon(datei),sandkasten=`http://127.0.0.1:${server.address().port}/`;

const zwei={pulver:'buch',zeichen:'buch',zeuge:0,post:'faecher',spiegel:'tablett',korn:'leine',gewicht:'hand',druck:'presse',wachs:'lampe',koffer:'hand',pfeife:'ester',plan:'aushang'};
const reisen=[
 {name:'Siegel, Maus',url,freigabe:'siegel',siegel:'lejla',lejla:1,berichtigung:0,abschied:0,relief:true},
 {name:'Ester, Touch',url,touch:true,freigabe:'ester',ausrede:true,mappe:true,berichtigung:1,abschied:1},
 {name:'Siegel, Hochformatfenster',url,groesse:{width:720,height:900},freigabe:'siegel',siegel:'thema',ausrede:true,berichtigung:0,abschied:0,lejla:3},
 {name:'Ester, Sandbox ohne Speicher',url:sandkasten,freigabe:'ester',berichtigung:0,abschied:0,relief:true}
];
async function reise(browser,w,nr){
 const t0=Date.now(),sp=await Spieler.starte(browser,{url:w.url,touch:!!w.touch,groesse:w.groesse||(w.touch?{width:1180,height:820}:{width:1280,height:720}),name:`[${nr}]`}),wege={...zwei,...w};
 let tafel='',kapitel=[];
 try{
  await sp.weiter();await sp.treffe('#chapters','Kapitel');
  const n=await sp.page.evaluate(()=>document.querySelectorAll('[data-ch]').length);
  await sp.treffe('[data-ch="1"]','Kapitel I');let z=await sp.weiter();
  while(z.mode!=='end'){kapitel.push(z.ch);z=await spieleAbschnitt(sp,wege,{feldbuch:nr===1})}
  if(kapitel.length!==n)throw Error(`${n} Kapitel im Menü, ${kapitel.length} gespielt`);
  tafel=await sp.page.evaluate(()=>[...document.querySelectorAll('.finish .eyebrow,.finish h2,.finish p:not(.endcredit)')].map(e=>e.textContent).join(' | '));
  if(!/Ende der Demo/.test(tafel))throw Error('Die Schlusstafel fehlt');
  await sp.page.screenshot({path:path.join(ergebnis,`demo-${nr}.png`)});
  await sp.treffe('#demoMenue','Hauptmenü');z=await sp.weiter();if(z.mode!=='home')throw Error('Kein Hauptmenü nach der Schlusstafel');
  await sp.treffe('#resume','Fortsetzen');z=await sp.weiter();if(z.mode!=='room'||z.ch!==kapitel.at(-1))throw Error('Fortsetzen führt nicht zurück ins letzte Kapitel');
  z=await spieleAbschnitt(sp,wege);if(z.mode!=='end')throw Error('Die Schlusstafel kommt kein zweites Mal');
  await sp.treffe('#demoNeu','Noch einmal spielen');z=await sp.weiter();if(z.ch!==1||z.mode!=='room'||z.bag.length)throw Error('Kein neuer Anfang')
 }catch(e){sp.fehler.push(e.message);await sp.page.screenshot({path:path.join(ergebnis,`demo-abbruch-${nr}.png`)}).catch(()=>{})}
 console.log(`${sp.fehler.length?'FEHLER':'ok    '} ${w.name}: ${sp.schritte} Schritte, ${Math.round((Date.now()-t0)/1000)} s · ${tafel}`);
 for(const [k,v] of sp.verdeckt)console.log(`         Schwer zu treffen: ${k} (${v} % frei)`);
 for(const e of sp.fehler)console.log('         ! '+e);
 await sp.ende();return sp.fehler.length
}
const browser=await chromium.launch({args:['--mute-audio','--autoplay-policy=no-user-gesture-required']});
const n=(await Promise.all(reisen.map((w,k)=>reise(browser,w,k+1)))).reduce((a,b)=>a+b,0);
await browser.close();server.close();
console.log(n?`${n} Fehler`:'Demo bestanden');process.exit(n?1:0);
