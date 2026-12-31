#!/usr/bin/env node
/* Mehrere Fassungen nacheinander unter derselben Adresse, etwa V4, Demo, ganzes Spiel.
   Jede muss die vorige ablösen, eigene Stände anlegen und fremde liegen lassen.

     node tests/adresse.mjs <auslieferung> <auslieferung> …                               */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,Spieler} from './spieler.mjs';

const ordner=process.argv.slice(2).map(o=>path.resolve(o)),hier=path.dirname(fileURLToPath(import.meta.url));
if(ordner.length<2){console.log('Mindestens zwei Auslieferungen angeben.');process.exit(1)}
const v4=JSON.parse(fs.readFileSync(path.join(hier,'altstaende-v4.json'))),speicher={};
for(const [k,aus] of [['auto','split-mitte'],['1','polje-mitte'],['start2','start2'],['start3','start3'],['start4','start4'],['prefs','prefs']])speicher['gavan41-v4-'+k]=JSON.stringify(v4[aus]);

const typen={'.html':'text/html; charset=utf-8','.js':'text/javascript','.webmanifest':'application/manifest+json','.png':'image/png','.txt':'text/plain; charset=utf-8'};
let liegt=ordner[0];
const server=http.createServer((q,r)=>{
 const name=decodeURIComponent(new URL(q.url,'http://x').pathname).slice(1)||'index.html',datei=path.join(liegt,path.basename(name)),da=fs.existsSync(datei);
 r.writeHead(da?200:404,{'Content-Type':typen[path.extname(name)]||'application/octet-stream','Cache-Control':'no-cache'});r.end(da?fs.readFileSync(datei):'')
});
await new Promise(f=>server.listen(0,'127.0.0.1',f));
const fehler=[],pruefe=(gut,text)=>{console.log(`${gut?'ok    ':'FEHLER'} ${text}`);if(!gut)fehler.push(text)};
const browser=await chromium.launch({args:['--mute-audio']}),url=`http://127.0.0.1:${server.address().port}/`;
const titelVon=o=>/<title>([^<]*)/.exec(fs.readFileSync(path.join(o,'index.html'),'utf8'))[1],fassungVon=o=>/'(gavan-[^']+)'/.exec(fs.readFileSync(path.join(o,'sw.js'),'utf8'))[1];
const zeige=o=>titelVon(o)+' '+fassungVon(o).slice(6);
const sp=await Spieler.starte(browser,{url,ruhig:true,speicher}),lesen=()=>sp.page.evaluate(async()=>({titel:document.title,caches:await caches.keys(),stand:document.getElementById('cacheState')?.textContent||'',weiter:!!document.getElementById('resume'),speicher:{...localStorage}}));
const bereit=async o=>{for(let n=0;n<150;n++){if((await lesen()).caches.join()===fassungVon(o))return true;await sp.page.waitForTimeout(200)}return false};

for(const [n,o] of ordner.entries()){
 const vorher=n?await lesen():null;
 if(n){
  liegt=o;await sp.page.reload({waitUntil:'load'});await sp.weiter();
  pruefe((await lesen()).titel===titelVon(ordner[n-1]),`Erster Besuch nach dem Austausch: noch einmal „${zeige(ordner[n-1])}“`);
  pruefe(await bereit(o),`Im Hintergrund kommt „${zeige(o)}“, der alte Speicher ist weg`);
  await sp.page.reload({waitUntil:'load'})
 }
 await sp.weiter();if(!n)pruefe(await bereit(o),`„${zeige(o)}“ liegt für den Betrieb ohne Netz bereit`);
 const z=await lesen(),demo=/Demo/.test(z.titel);
 pruefe(z.titel===titelVon(o),`Es läuft „${zeige(o)}“`);
 if(n)pruefe(Object.entries(vorher.speicher).every(([k,v])=>z.speicher[k]===v),'Alle früheren Stände liegen unverändert da');
 pruefe(z.weiter===!demo,demo?'Die Demo bietet keinen fremden Stand an':'Der Stand aus V4 lässt sich fortsetzen');
 if(demo){
  await sp.treffe('#chapters','Kapitel');pruefe(await sp.page.evaluate(()=>[...document.querySelectorAll('[data-ch]')].map((b,i)=>b.disabled===i>1).every(Boolean)),'Im Kapitelmenü sind nur der Auftakt und Kapitel I offen');
  await sp.treffe('#panel .x','Schließen');await sp.treffe('#slots','Spielstände');pruefe(await sp.page.evaluate(()=>[...document.querySelectorAll('[data-slot]')].every(b=>b.disabled)),'Alle Plätze sind leer');
  await sp.treffe('#panel .x','Schließen')
 }
 /* Eine Partie beginnen, damit jede Fassung einen eigenen Stand hinterlässt. */
 await sp.treffe('#new','Neues Spiel');if(z.weiter)await sp.treffe('#yes','Bestätigen');
 const lage=await sp.weiter();pruefe(lage.mode==='room'&&['museum','saal'].includes(lage.room),'Ein neues Spiel beginnt');
}
fehler.push(...sp.fehler);await sp.ende();await browser.close();server.close();
for(const t of new Set(sp.fehler))console.log('! '+t);
console.log(fehler.length?fehler.length+' Fehler':'Adresse bestanden');process.exit(fehler.length?1:0);
