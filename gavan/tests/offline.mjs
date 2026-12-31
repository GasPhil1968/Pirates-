#!/usr/bin/env node
/* Die Auslieferung ohne Netz: Einmal über einen Webserver geladen, muss das Spiel danach
   ohne ihn starten, eine neue Fassung muss die alte ablösen, und die einzelne index.html
   muss auch allein aus einem Ordner laufen.

     node tests/offline.mjs [--ordner <auslieferung>]                                 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,seiteVon,Spieler} from './spieler.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const ordner=path.resolve(arg('--ordner')||path.join(path.dirname(fileURLToPath(import.meta.url)),'../dist'));
const typen={'.html':'text/html; charset=utf-8','.js':'text/javascript','.webmanifest':'application/manifest+json','.png':'image/png','.txt':'text/plain; charset=utf-8'};
const inhalt=new Map(fs.readdirSync(ordner).map(n=>[n,fs.readFileSync(path.join(ordner,n))])),anfragen=[];
const server=http.createServer((q,r)=>{
 const name=decodeURIComponent(new URL(q.url,'http://x').pathname).slice(1)||'index.html',b=inhalt.get(name);anfragen.push(name);
 r.writeHead(b?200:404,{'Content-Type':typen[path.extname(name)]||'application/octet-stream','Cache-Control':'no-cache'});r.end(b||'')
});
await new Promise(f=>server.listen(0,'127.0.0.1',f));
const url=`http://127.0.0.1:${server.address().port}/`,browser=await chromium.launch({args:['--mute-audio']}),fehler=[];
const pruefe=(gut,text)=>{console.log(`${gut?'ok    ':'FEHLER'} ${text}`);if(!gut)fehler.push(text)};
const fassung=sp=>sp.page.evaluate(async()=>({caches:await caches.keys(),text:document.getElementById('cacheState')?.textContent||''}));

/* 1. Erster Besuch: Der Service Worker legt alles ab. */
const sp=await Spieler.starte(browser,{url,ruhig:true});await sp.weiter();
await sp.page.waitForFunction(()=>/Offline bereit/.test(document.getElementById('cacheState')?.textContent),null,{timeout:30000}).catch(()=>{});
let z=await fassung(sp);const version=/'gavan-[0-9a-f]{12}'/.exec(inhalt.get('sw.js').toString())?.[0].slice(1,-1);
pruefe(/Offline bereit/.test(z.text),'Nach dem ersten Besuch meldet das Menü „Offline bereit“');
pruefe(z.caches.length===1&&z.caches[0]===version,`Ein Speicher mit der Fassung ${version}: ${z.caches}`);

/* 2. Ohne Netz: neu laden, neues Spiel, erster Raum. */
await sp.context.setOffline(true);anfragen.length=0;
await sp.page.reload({waitUntil:'load'});await sp.weiter();
await sp.treffe('#new','Neues Spiel');let lage=await sp.weiter();
pruefe(lage.mode==='room'&&lage.room==='museum','Ohne Netz startet ein neues Spiel');
pruefe(!anfragen.length,'Ohne Netz geht keine Anfrage an den Server');
await sp.page.reload({waitUntil:'load'});await sp.weiter();
await sp.treffe('#resume','Fortsetzen');lage=await sp.weiter();
pruefe(lage.mode==='room'&&lage.room==='museum','Der Spielstand überlebt das Neuladen ohne Netz');

/* 3. Eine neue Fassung löst die alte ab, der Spielstand bleibt. */
await sp.context.setOffline(false);
inhalt.set('index.html',Buffer.from(inhalt.get('index.html').toString().replace('<title>','<title>Neu · ')));
inhalt.set('sw.js',Buffer.from(inhalt.get('sw.js').toString().replace(version,'gavan-000000000000')));
await sp.page.evaluate(async()=>{const r=await navigator.serviceWorker.ready;await r.update()});
for(let n=0;n<100;n++){if((await fassung(sp)).caches.join()==='gavan-000000000000')break;await sp.page.waitForTimeout(200)}
z=await fassung(sp);pruefe(z.caches.join()==='gavan-000000000000','Die neue Fassung räumt den alten Speicher auf: '+z.caches);
await sp.page.reload({waitUntil:'load'});await sp.weiter();
pruefe((await sp.page.title()).startsWith('Neu · '),'Beim nächsten Start läuft die neue Fassung');
pruefe(await sp.page.evaluate(()=>!!document.getElementById('resume')),'Der Spielstand ist noch da');
/* Der unterbrochene Weg ins Netz gehört zur Prüfung und ist kein Fehler des Spiels. */
fehler.push(...sp.fehler.filter(t=>!/ERR_INTERNET_DISCONNECTED/.test(t)));await sp.ende();server.close();

/* 4. Die einzelne Datei, ohne Netz und ohne Begleitdateien. */
const allein=fs.mkdtempSync(path.join(fs.realpathSync(process.env.TMPDIR||'/tmp'),'gavan-'));
try{
 fs.copyFileSync(path.join(ordner,'index.html'),path.join(allein,'index.html'));
 const d=await Spieler.starte(browser,{url:seiteVon(path.join(allein,'index.html')),offline:true,ruhig:true,touch:true});await d.weiter();
 await d.treffe('#new','Neues Spiel');lage=await d.weiter();
 pruefe(lage.mode==='room'&&lage.room==='museum','Die einzelne index.html läuft ohne Netz und ohne Begleitdateien');
 const aussen=await d.page.evaluate(()=>performance.getEntriesByType('resource').map(e=>e.name).filter(n=>/^https?:/.test(n)));
 pruefe(!aussen.length,'Sie fragt nichts aus dem Netz an');fehler.push(...d.fehler);await d.ende()
}finally{fs.rmSync(allein,{recursive:true,force:true})}
await browser.close();
for(const t of new Set(fehler))console.log('! '+t);
console.log(fehler.length?fehler.length+' Fehler':'Offline bestanden');process.exit(fehler.length?1:0);
