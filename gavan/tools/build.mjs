#!/usr/bin/env node
/* Baut aus src/ eine einzelne dist/index.html samt Begleitdateien.
   Braucht nur Node, keine Pakete.

     node tools/build.mjs                      baut nach dist/
     node tools/build.mjs --ziel <ordner>      baut in einen anderen Ordner
     node tools/build.mjs --zip <datei.zip>    packt die Auslieferung zusätzlich
     node tools/build.mjs --demo <n>           eine einzelne Datei mit den Kapiteln I bis n (n = 1 bis 3)
     node tools/build.mjs --demo <n> --netlify dieselbe Demo als vollständige Auslieferung, offline spielbar

   Beide Demos vertragen --ziel und --zip.

   Platzhalter in den Quelltexten:
     {{js/kern.js}}              Inhalt der Datei, ohne den letzten Zeilenwechsel
     {{daten:beilagen/x.png}}    Datei als Data-URI
     {{bilder}}                  alle Bilder aus src/assets, alphabetisch nach Dateiname
     {{pruefsumme}}              nur in sw.js: Prüfsumme der fertigen index.html
     {{kapitel}}                 nur in den Beilagen der Demo: „Kapitel I“, „Kapitel I und II“ …  */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),src=path.join(root,'src');
const option=name=>{const i=process.argv.indexOf(name);return i<0?null:process.argv[i+1]};
const demo=+option('--demo')||0,netlify=process.argv.includes('--netlify');
if(demo>3)throw Error('Eine Demo gibt es nur für die Kapitel I bis III.');
const kapitel=['','Kapitel I','Kapitel I und II','Kapitel I bis III'][demo];
const ziel=path.resolve(option('--ziel')||path.join(root,!demo?'dist':netlify?'dist-demo-netlify':'dist-demo'));
const typen={'.webp':'image/webp','.png':'image/png','.ttf':'font/ttf','.woff2':'font/woff2'};
const beilagen=['sw.js','manifest.webmanifest','_headers','icon-192.png','icon-512.png','QUERFORMAT.txt','Schriften.txt','Spielanleitung.txt'];

const daten=file=>{
 const typ=typen[path.extname(file)];if(!typ)throw Error('Unbekannter Dateityp: '+file);
 return `data:${typ};base64,${fs.readFileSync(path.join(src,file)).toString('base64')}`;
};
/* Die Demo braucht nur die Bilder ihrer Kapitel. */
const demoBilder=['lake prologue vision sarajevo cast npcs couple walk jakovDepth jakov-ruhe-1 jakov-ruhe-2 jakov-ruhe-3 jakov-ruhe-4 jakov-greift jakov-zieht jakov-gibt jakov-rennt jakov-schleicht ester-ansichten ester-geht-seite ester-kommt-und-geht ester-geht-schraeg ester-ruhe-1 ester-ruhe-2 ester-sucht-und-wechselt ester-greift ester-rennt faces townSprites townFaces items caseitems props','karte-sarajevo plan-blatt museum archive court court-still lab lab-buecher ruin saal saal-halb saal-leer saal-veit saal-platz grabung hand-offen hand-zu hand-jakov hand-jakov-zu mulde figur-1937','cafe bazaar studio','print post station bank bank-ester'].slice(0,demo+1).join(' ').split(' ');
const bilder=()=>{
 const namen=fs.readdirSync(path.join(src,'assets')).filter(n=>n.endsWith('.webp')&&(!demo||demoBilder.includes(n.slice(0,-5)))).sort((a,b)=>{a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0});
 return '{'+namen.map(n=>`${JSON.stringify(n.slice(0,-5))}:${JSON.stringify(daten('assets/'+n))}`).join(',')+'}';
};
const setzen=(text,herkunft)=>text.replace(/\{\{(bilder|(?:daten:)?[a-z]+\/[\w./-]+)\}\}/g,(_,was)=>{
 if(was==='bilder')return bilder();
 if(was.startsWith('daten:'))return daten(was.slice(6));
 const p=path.join(src,was);if(!fs.existsSync(p))throw Error(`${was} fehlt, verlangt von ${herkunft}`);
 return setzen(fs.readFileSync(p,'utf8').replace(/\n$/,''),was);
});

// Kleiner ZIP-Schreiber, damit auch die Auslieferung ohne fremde Werkzeuge entsteht.
const crcTafel=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^n>>>1:n>>>1;return n>>>0});
const crc=b=>{let c=0xFFFFFFFF;for(const x of b)c=crcTafel[(c^x)&255]^c>>>8;return(c^0xFFFFFFFF)>>>0};
function zip(dateien,wohin){
 const t=new Date(),zeit=t.getHours()<<11|t.getMinutes()<<5|t.getSeconds()>>1,tag=t.getFullYear()-1980<<9|t.getMonth()+1<<5|t.getDate();
 const teile=[],verzeichnis=[];let ort=0;
 for(const [name,inhalt] of dateien){
  const n=Buffer.from(name),z=zlib.deflateRawSync(inhalt,{level:9}),kopf=Buffer.alloc(26);
  kopf.writeUInt16LE(20,0);kopf.writeUInt16LE(0x800,2);kopf.writeUInt16LE(8,4);kopf.writeUInt16LE(zeit,6);kopf.writeUInt16LE(tag,8);
  kopf.writeUInt32LE(crc(inhalt),10);kopf.writeUInt32LE(z.length,14);kopf.writeUInt32LE(inhalt.length,18);kopf.writeUInt16LE(n.length,22);
  teile.push(Buffer.from('PK\x03\x04'),kopf,n,z);
  const rest=Buffer.alloc(14);rest.writeUInt32LE(0o100644*65536,6);rest.writeUInt32LE(ort,10);
  verzeichnis.push(Buffer.from('PK\x01\x02'),Buffer.from([20,3]),kopf,rest,n);ort+=30+n.length+z.length;
 }
 const v=Buffer.concat(verzeichnis),ende=Buffer.alloc(18);
 ende.writeUInt16LE(dateien.length,4);ende.writeUInt16LE(dateien.length,6);ende.writeUInt32LE(v.length,8);ende.writeUInt32LE(ort,12);
 fs.writeFileSync(wohin,Buffer.concat([...teile,v,Buffer.from('PK\x05\x06'),ende]));
}

let text=setzen(fs.readFileSync(path.join(src,'index.html'),'utf8').replace(/\n$/,''),'index.html');
if(demo){
 const tausche=(alt,neu)=>{if(text.split(alt).length!==2)throw Error('Für die Demo nicht genau einmal gefunden: '+alt);text=text.replace(alt,()=>neu)};
 tausche('<title>Gavans letzter Gast · V5 ·','<title>Gavans letzter Gast · Demo ·');
 tausche('Point-and-Click-Adventure in acht Kapiteln.',`Point-and-Click-Adventure. Demo mit ${kapitel}.`);
 // Eigene Spielstände: Das ganze Spiel und die Demo dürfen nacheinander unter derselben Adresse liegen.
 tausche("storeName='gavan41-v5-'","storeName='gavan41-demo-'");
 tausche('<span>Version ${version}</span><span>© by FG',`<span>Demo mit ${kapitel}</span><span>© by FG`);
 if(!netlify){
  // Eine einzelne Datei hat keinen Service Worker.
  tausche("if(location.protocol.startsWith('http'))",'if(false)');
  tausche("if(location.protocol.startsWith('http')&&'serviceWorker' in navigator)",'if(false)');
  // Auch in einem hochformatigen Fenster spielbar. Nur auf dem Telefon kommt die Bitte ums Querformat.
  tausche("matchMedia('(orientation: portrait)')","matchMedia('(orientation: portrait) and (max-width: 559px)')")
 }
 tausche('</body></html>',`<script>${fs.readFileSync(path.join(src,'js/demo.js'),'utf8').replace(/\n$/,'').replace('const bis=1',`const bis=${demo}`)}</script></body></html>`)
}
const seite=Buffer.from(text);
const summe=crypto.createHash('sha256').update(seite).digest('hex').slice(0,12);
/* Der Demo liegen eigene Fassungen bei, soweit es sie in beilagen/demo gibt. */
const beilage=n=>{
 const eigene=path.join(src,'beilagen/demo',n),b=fs.readFileSync(demo&&fs.existsSync(eigene)?eigene:path.join(src,'beilagen',n));
 return /\.(js|txt|webmanifest)$/.test(n)?Buffer.from(b.toString('utf8').replace('{{pruefsumme}}',summe).replaceAll('{{kapitel}}',kapitel)):b
};
const ausgabe=[['index.html',seite],...(demo&&!netlify?[]:beilagen).map(n=>[n,beilage(n)])];
fs.mkdirSync(ziel,{recursive:true});
for(const [n,b] of ausgabe)fs.writeFileSync(path.join(ziel,n),b);
const paket=option('--zip');if(paket)zip([...ausgabe].sort((a,b)=>a[0]<b[0]?-1:1),path.resolve(paket));
console.log(`index.html ${(seite.length/1e6).toFixed(2)} MB, Fassung ${summe}${paket?', '+path.basename(paket):''}`);
