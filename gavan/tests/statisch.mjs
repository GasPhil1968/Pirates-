#!/usr/bin/env node
/* Prüft die Quellen, ohne sie auszuführen: Texte, Gegenstände, Entscheidungen, Bilder.

     node tests/statisch.mjs                                                          */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {auftraege} from './testbilder.mjs';

const src=path.join(path.dirname(fileURLToPath(import.meta.url)),'../src'),lies=p=>fs.readFileSync(path.join(src,p),'utf8');
const dateien=[...fs.readdirSync(path.join(src,'js')).filter(f=>f.endsWith('.js')).map(f=>'js/'+f),...fs.readdirSync(path.join(src,'js/kapitel')).map(f=>'js/kapitel/'+f)];
const quelle=Object.fromEntries(dateien.map(d=>[d,lies(d)])),alles=Object.values(quelle).join('\n'),fehler=[];
const zeile=(d,i)=>`${d}:${quelle[d].slice(0,i).split('\n').length}`;

/* Alle Zeichenketten einer Datei, ohne Kommentare und Vorlagen mit HTML. */
function* texte(d){
 const t=quelle[d],muster=/\/\*[\s\S]*?\*\/|\/\/[^\n]*|'(?:\\.|[^'\\\n])*'/g;
 for(const m of t.matchAll(muster))if(m[0][0]==="'")yield [m[0].slice(1,-1),m.index]
}
/* 0. Alle Dateien teilen einen Namensraum: Die spätere Funktion gleichen Namens ersetzt still die frühere. */
{const wo={};for(const d of dateien)for(const m of quelle[d].matchAll(/^(?:async )?function\*? ?([\wäöüÄÖÜß$]+)/gm))(wo[m[1]]??=[]).push(d);
for(const [n,w] of Object.entries(wo))if(w.length>1)fehler.push(`Funktion ${n} steht mehrfach: ${w.join(', ')}`)}
/* 1. Keine Gedankenstriche im Dialog. Auslassungspunkte als ein Zeichen, deutsche Anführungszeichen. */
for(const d of dateien.filter(d=>d.includes('kapitel')||/ablauf|wechsel|menue/.test(d)))for(const [t,i] of texte(d)){
 if(!/[a-zäöü] [a-zäöüA-ZÄÖÜ]/.test(t))continue;
 if(/[–—]| - /.test(t))fehler.push(`Gedankenstrich in ${zeile(d,i)}: ${t.slice(0,90)}`);
 if(/\.\.\./.test(t))fehler.push(`Drei Punkte statt … in ${zeile(d,i)}: ${t.slice(0,90)}`);
 if(/"/.test(t)&&!/[<=]/.test(t))fehler.push(`Gerade Anführungszeichen in ${zeile(d,i)}: ${t.slice(0,90)}`);
 if((t.match(/„/g)||[]).length!==(t.match(/“/g)||[]).length)fehler.push(`Anführungszeichen nicht geschlossen in ${zeile(d,i)}: ${t.slice(0,90)}`);
 if(/ {2,}\S/.test(t)&&!/·/.test(t))fehler.push(`Doppeltes Leerzeichen in ${zeile(d,i)}: ${t.slice(0,90)}`)
}
/* Wörter, die es im März 1941 nicht gab oder die etwas nennen, das erst nach dem
   10. April begann (DESIGN.md, Abschnitt 2). Und Zeilen, die nicht in den Sprechkasten
   passen: Gemessen reichen 225 Zeichen in allen drei Fenstergrößen. */
const gesperrt=/Judenstern|gelbe[rnms]? (?:Stern|Zeichen|Band|Binde|Fleck)|Rasse(?:n)?gesetz|Rassenverordnung|[Dd]eport|Holocaust|Shoah?|Schoah?|Genozid|Völkermord|Vernichtungslager|Endlösung|Partisan|Unabhängige[rnms]? Staat|\bNDH\b|Ustaša-Staat|Zweite[rnms]? Weltkrieg|\bNazis?\b|Arisier/;
for(const d of dateien)for(const [t,i] of texte(d)){
 const w=gesperrt.exec(t);if(w)fehler.push(`Gesperrtes Wort „${w[0]}“ in ${zeile(d,i)}: ${t.slice(0,90)}`);
 if(/^[a-z0]\|/.test(t)&&t.length>227)fehler.push(`Zu lang für den Sprechkasten (${t.length-2} Zeichen) in ${zeile(d,i)}: ${t.slice(0,90)}`)
}
/* 2. Gegenstände: Was genommen, abgelegt, geprüft oder auf ein Ziel gelegt wird, steht im Verzeichnis. */
const gegenstaende=new Set();
for(const d of dateien)for(const m of quelle[d].matchAll(/(?:Object\.assign\(inventory,|const inventory=)\{([\s\S]*?)\]\s*\}\)?;/g))for(const k of m[1].matchAll(/^\s*([A-Za-z]\w*):\[/gm))gegenstaende.add(k[1]);
for(const d of dateien){
 for(const m of quelle[d].matchAll(/\b(?:take|drop|got)\(([^()]*)\)/g))for(const k of m[1].matchAll(/'(\w+)'/g))if(!gegenstaende.has(k[1]))fehler.push(`Unbekannter Gegenstand ${k[1]} in ${zeile(d,m.index)}`);
 for(const m of quelle[d].matchAll(/,'([a-z][A-Za-z]*(?: [a-z][A-Za-z]*)*)'\);?\n/g)){const w=m[1].split(' ');if(w.some(k=>gegenstaende.has(k)))for(const k of w)if(!gegenstaende.has(k))fehler.push(`Unbekannter Gegenstand ${k} an einem Ziel in ${zeile(d,m.index)}`)}
}
const benutzt=k=>new RegExp(`take\\([^)]*'${k}'|'${k}'\\]`).test(alles);
for(const k of gegenstaende)if(!benutzt(k)&&!new RegExp(`take\\([^)]*\\?[^)]*'${k}'`).test(alles))fehler.push(`Gegenstand ${k} wird nirgends genommen`);
/* 3. Entscheidungen: Was in einem späteren Kapitel gelesen wird, steht in decisions. */
const kapitel={auftakt:0,museum:1,grabung:1,basar:2,nacht:3,mostar:4,'mostar-orte':4,split:5,'split-orte':5,roskopolje:6,hoefe:7,keller:7,see:8,gavan:8,rettung:8,schluss:8},gesetzt={},gelesen={};
for(const [n,k] of Object.entries(kapitel))for(const m of quelle[`js/kapitel/${n}.js`].matchAll(/\bf\.([A-Za-z]\w*)(\s*=(?!=))?/g))((m[2]?gesetzt:gelesen)[m[1]]??=new Set()).add(k);
for(const m of alles.matchAll(/\bf\.(\w+)=f\.(\w+)=/g)){for(const k of gesetzt[m[1]]||[])(gesetzt[m[2]]??=new Set()).add(k)}
const liste=Object.fromEntries([...(/const decisions=\{([^}]*)\}/.exec(quelle['js/kern.js'])[1]).matchAll(/(\w+):(\d)/g)].map(m=>[m[1],+m[2]]));
for(const [k,wo] of Object.entries(gelesen)){
 const frueh=Math.min(...(gesetzt[k]||[9]));if(frueh===9){if(!/contentWindow/.test(k))fehler.push(`f.${k} wird gelesen, aber nie gesetzt`);continue}
 if([...wo].some(n=>n>frueh&&!gesetzt[k].has(n))&&!(liste[k]===frueh))fehler.push(`f.${k} aus Kapitel ${frueh} wird später gelesen, fehlt aber in decisions`)
}
for(const [k,ch] of Object.entries(liste)){if(!gesetzt[k]?.has(ch))fehler.push(`decisions nennt ${k} für Kapitel ${ch}, dort wird es nicht gesetzt`);if(![...(gelesen[k]||[])].some(n=>n>ch))fehler.push(`decisions nennt ${k}, aber kein späteres Kapitel liest es`)}
/* 4. Bilder: Jeder Schlüssel, der gemalt wird, liegt als Datei vor oder hat einen Vertreter
   in ersatz.js, oder gibt('…') fragt vorher nach. Was fehlt, steht mit einem Auftrag in ASSETS_TODO.md. */
const bilder=new Set(fs.readdirSync(path.join(src,'assets')).map(f=>f.replace(/\.webp$/,'')));
const block=(d,name)=>new RegExp(`const ${name}=\\{([\\s\\S]*?)\\n?\\};`).exec(quelle[d])[1],vertreten=new Set([...block('js/ersatz.js','ersatz').matchAll(/^ '?([\w-]+)'?:\{/gm)].map(m=>m[1])),fehlt=new Set();
for(const m of quelle['js/neuland.js'].matchAll(/^neu\('([\w-]+)'|ersatz(?:\.|\[')([\w-]+)(?:'\])?=\{/gm))vertreten.add(m[1]||m[2]);
for(const d of dateien)for(const m of quelle[d].matchAll(/\b(?:art|clip|still|scenePic|kulisse)\('([\w-]+)'/g)){const k=m[1];if(bilder.has(k))continue;if(vertreten.has(k)||quelle[d].includes(`gibt('${k}')`))fehlt.add(k);else fehler.push(`Kein Bild ${k} (${zeile(d,m.index)})`)}
for(const d of dateien)for(const m of quelle[d].matchAll(/\bauflage\('([\w-]+)'/g))if(!bilder.has(m[1]))fehlt.add(m[1]);
for(const m of block('js/ersatz.js','stimmen').matchAll(/(\w):'(\w+)'/g))if(new RegExp(`'${m[1]}\\|`).test(alles)&&m[2]!=='vermittlung'&&!bilder.has('kopf-'+m[2]))fehlt.add('kopf-'+m[2]);
for(const m of dateien.filter(d=>!d.endsWith('neuland.js')).map(d=>quelle[d]).join('\n').matchAll(/:\[\['([\w-]{2,})',\d+[,\]]/g))if(!bilder.has('ding-'+m[1]))fehlt.add('ding-'+m[1]);
for(const m of quelle['js/neuland.js'].matchAll(/^neu\('([\w-]+)'/gm))if(!bilder.has(m[1]))fehlt.add(m[1]);
const auftrag=fs.readFileSync(path.join(src,'../ASSETS_TODO.md'),'utf8');for(const k of fehlt)if(!auftrag.includes('`'+k+'`'))fehler.push(`Bild ${k} fehlt und hat keinen Auftrag in ASSETS_TODO.md`);
const summe=+auftrag.match(/Zusammen sind das (\d+) Dateien/)?.[1];if(summe!==auftraege().size)fehler.push(`ASSETS_TODO.md zählt ${summe} Dateien, die Tabelle nennt ${auftraege().size}`);

// Bewegung und Effekte kommen ohne Canvas und ohne fremde Bibliotheken aus.
for(const f of fs.readdirSync(src,{recursive:true}).filter(f=>/\.(js|css|html)$/.test(f)&&!f.endsWith('bilder.js')))if(/<canvas|createElement\('canvas'\)|getContext\(|OffscreenCanvas|<script[^>]+src=/.test(fs.readFileSync(path.join(src,f),'utf8')))fehler.push(`Canvas oder fremdes Skript in ${f}`);

// 5. Die Spielerin im Test kennt jedes Ziel beim Namen. Heißt es im Spiel anders, fällt das hier auf und nicht erst nach Minuten.
{const js=Object.keys(quelle).filter(d=>d.endsWith('.js')).map(d=>quelle[d]).join('\n'),wege=fs.readFileSync(path.join(src,'../tests/wege.mjs'),'utf8');
 for(const m of wege.matchAll(/\bziel:'([^']+)'/g))if(!js.includes(`'${m[1]}'`))fehler.push(`tests/wege.mjs sucht „${m[1]}“, im Spiel heißt nichts so`)}
/* archive.webp gibt es schon, der Auftrag ersetzt es. Ob das geschehen ist, sieht die Prüfung nicht. */
const da=(auftrag.match(/^Schon im Spiel: (.+)\.$/m)?.[1].match(/[a-z0-9-]+/g)||[]).sort().join(),liegt=[...auftraege().keys()].filter(k=>k!=='archive'&&bilder.has(k)).sort().join();if(da!==liegt)fehler.push(`ASSETS_TODO.md nennt als fertig ${da||'nichts'}, in src/assets liegt ${liegt||'nichts'}`);
for(const t of new Set(fehler))console.log('! '+t);
console.log(fehler.length?`${new Set(fehler).size} Befunde`:`Quellen in Ordnung: ${dateien.length} Dateien, ${gegenstaende.size} Gegenstände, ${bilder.size} Bilder, ${Object.keys(liste).length} Entscheidungen`);
const offen=[...auftraege().keys()].filter(k=>k==='archive'||!fs.existsSync(path.join(src,'assets',k+'.webp')));
if(offen.length)console.log(`Noch zu malen (${offen.length}): ${offen.sort().join(', ')}`);
process.exit(fehler.length?1:0);
