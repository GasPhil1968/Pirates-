#!/usr/bin/env node
/* Prüft die Demo: spielt ihre Kapitel auf allen Wegen bis zur Schlusstafel, mit Maus
   und Touch. Die einzelne Datei dazu im hochformatigen Fenster und in einer Umgebung
   ohne Speicher und ohne Netz (Sandbox mit strenger CSP). Die Auslieferung für Netlify
   über einen Webserver, auf dem Telefon und nach dem ersten Besuch ohne Netz.

     node tools/build.mjs --demo 1
     node tests/demo.mjs [--seite dist-demo/index.html]
     node tools/build.mjs --demo 1 --netlify
     node tests/demo.mjs --ordner dist-demo-netlify                                      */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,seiteVon,Spieler} from './spieler.mjs';
import {spieleAbschnitt} from './wege.mjs';

const hier=path.dirname(fileURLToPath(import.meta.url)),arg=n=>{const i=process.argv.indexOf(n);return i<0?null:path.resolve(process.argv[i+1])};
const ordner=arg('--ordner'),datei=arg('--seite')||path.join(hier,'../dist-demo/index.html');
const ergebnis=path.join(hier,'ergebnis');fs.mkdirSync(ergebnis,{recursive:true});

const typen={'.html':'text/html; charset=utf-8','.js':'text/javascript','.webmanifest':'application/manifest+json','.png':'image/png','.txt':'text/plain; charset=utf-8'};
const server=http.createServer((q,a)=>{
 if(ordner){
  const n=path.basename(decodeURIComponent(new URL(q.url,'http://x').pathname))||'index.html',f=path.join(ordner,n),da=fs.existsSync(f);
  a.writeHead(da?200:404,{'content-type':typen[path.extname(n)]||'application/octet-stream','cache-control':'no-cache'});return a.end(da?fs.readFileSync(f):'')
 }
 if(q.url!=='/')return a.writeHead(404).end();
 a.writeHead(200,{'content-type':'text/html; charset=utf-8','content-security-policy':"sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; worker-src blob:"});
 fs.createReadStream(datei).pipe(a)
}).listen(0,'127.0.0.1');
await new Promise(r=>server.on('listening',r));
const netz=`http://127.0.0.1:${server.address().port}/`,url=ordner?netz:seiteVon(datei);

const zwei={pulver:'buch',zeichen:'buch',zeuge:0,post:'faecher',spiegel:'tablett',korn:'leine',gewicht:'hand',druck:'presse',wachs:'lampe',koffer:'hand',pfeife:'ester',plan:'aushang'};
const reisen=[
 {name:'Siegel, Maus',url,freigabe:'siegel',siegel:'lejla',lejla:1,berichtigung:0,abschied:0,relief:true},
 {name:'Ester, Touch',url,touch:true,freigabe:'ester',ausrede:true,mappe:true,berichtigung:1,abschied:1},
 {name:ordner?'Siegel, Telefon quer':'Siegel, Hochformatfenster',url,touch:!!ordner,groesse:ordner?{width:844,height:390}:{width:720,height:900},freigabe:'siegel',siegel:'thema',ausrede:true,berichtigung:0,abschied:0,lejla:3},
 {name:ordner?'Ester, ohne Netz':'Ester, Sandbox ohne Speicher',url:netz,ohneNetz:!!ordner,freigabe:'ester',berichtigung:0,abschied:0,relief:true}
];
async function reise(browser,w,nr){
 const t0=Date.now(),sp=await Spieler.starte(browser,{url:w.url,touch:!!w.touch,groesse:w.groesse||(w.touch?{width:1180,height:820}:{width:1280,height:720}),name:`[${nr}]`}),wege={...zwei,...w};
 let tafel='',kapitel=[];
 try{
  await sp.weiter();
  if(w.ohneNetz){
   /* Nach dem ersten Besuch die Verbindung trennen und alles aus dem Speicher spielen. */
   await sp.page.waitForFunction(()=>/Offline bereit/.test(document.getElementById('cacheState')?.textContent),null,{timeout:30000});
   await sp.context.setOffline(true);await sp.page.reload({waitUntil:'load'});await sp.weiter()
  }
  await sp.treffe('#chapters','Kapitel');
  const n=await sp.page.evaluate(()=>document.querySelectorAll('[data-ch]').length);
  await sp.treffe('[data-ch="0"]','Auftakt');let z=await sp.weiter();
  while(z.mode!=='end'){kapitel.push(z.ch);z=await spieleAbschnitt(sp,wege,{feldbuch:nr===1})}
  if(kapitel.length!==n)throw Error(`${n} Kapitel im Menü, ${kapitel.length} gespielt`);
  tafel=await sp.page.evaluate(()=>[...document.querySelectorAll('.finish .eyebrow,.finish h2,.finish p:not(.endcredit)')].map(e=>e.textContent).join(' | '));
  if(!/Ende der Demo/.test(tafel))throw Error('Die Schlusstafel fehlt');
  await sp.page.screenshot({path:path.join(ergebnis,`demo-${nr}.png`)});
  await sp.treffe('#demoMenue','Hauptmenü');z=await sp.weiter();if(z.mode!=='home')throw Error('Kein Hauptmenü nach der Schlusstafel');
  await sp.treffe('#resume','Fortsetzen');z=await sp.weiter();if(z.mode!=='room'||z.ch!==kapitel.at(-1))throw Error('Fortsetzen führt nicht zurück ins letzte Kapitel');
  z=await spieleAbschnitt(sp,wege);if(z.mode!=='end')throw Error('Die Schlusstafel kommt kein zweites Mal');
  await sp.treffe('#demoNeu','Noch einmal spielen');z=await sp.weiter();if(z.ch!==0||z.mode!=='room'||z.bag.length)throw Error('Kein neuer Anfang')
  /* Die getrennte Leitung gehört zur Prüfung und ist kein Fehler des Spiels. */
  if(w.ohneNetz)sp.fehler=sp.fehler.filter(t=>!/ERR_INTERNET_DISCONNECTED/.test(t))
 }catch(e){sp.fehler.push(e.message);await sp.page.screenshot({path:path.join(ergebnis,`demo-abbruch-${nr}.png`)}).catch(()=>{})}
 console.log(`${sp.fehler.length?'FEHLER':'ok    '} ${w.name}: ${sp.schritte} Schritte, ${Math.round((Date.now()-t0)/1000)} s · ${tafel}`);
 for(const [k,v] of sp.verdeckt)console.log(`         Schwer zu treffen: ${k} (${v} % frei)`);
 for(const e of sp.fehler)console.log('         ! '+e);
 await sp.ende();return sp.fehler.length
}
const browser=await chromium.launch({args:['--mute-audio','--autoplay-policy=no-user-gesture-required']});
/* Auf Netlify gilt die Regel des ganzen Spiels: hochkant kommt die Bitte ums Querformat. */
async function hochkant(){
 if(!ordner)return 0;
 const sp=await Spieler.starte(browser,{url,touch:true,groesse:{width:820,height:1180}});
 const wird=soll=>sp.page.waitForFunction(soll=>!!document.elementFromPoint(innerWidth/2,innerHeight/2)?.shadowRoot?.getElementById('turn-title')?.getClientRects().length===soll,soll,{timeout:8000}).then(()=>true,()=>false);
 const an=await wird(true);await sp.page.setViewportSize({width:1180,height:820});const aus=await wird(false);
 console.log(`${an&&aus?'ok    ':'FEHLER'} Hochkant bittet das Spiel ums Querformat, quer läuft es weiter`);await sp.ende();return an&&aus?0:1
}
const n=(await Promise.all([...reisen.map((w,k)=>reise(browser,w,k+1)),hochkant()])).reduce((a,b)=>a+b,0);
await browser.close();server.close();
console.log(n?`${n} Fehler`:'Demo bestanden');process.exit(n?1:0);
