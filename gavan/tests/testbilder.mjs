/* Testbilder für alle Aufträge aus ASSETS_TODO.md. Sie werden im laufenden Spiel untergeschoben,
   als lägen die Dateien schon in src/assets. So zeigt sich, ob das Spiel jedes bestellte Bild
   auch wirklich abholt und ob danach kein Platzhalter mehr übrig bleibt. */
import fs from 'node:fs';
const feldbreite={'figur-pferd':640};
export function auftraege(){
 const zeilen=fs.readFileSync(new URL('../ASSETS_TODO.md',import.meta.url),'utf8').split('\n').filter(l=>/^\| \[?`/.test(l)&&/\| (nötig|schöner mit) \|$/.test(l)),namen=new Map();
 for(const l of zeilen){const [bild,art,,dazu]=l.split('|').slice(1).map(x=>x.trim());
  for(const [,n] of bild.matchAll(/`([a-z0-9-]+)`/g))namen.set(n,art);
  for(const [,n] of dazu.matchAll(/`([a-z0-9-]+)`/g))namen.set(n,/^(strasse-|korb|.*-(decke|schein|wasser)$)/.test(n)?'Überlagerung':'Hintergrund')}
 return namen
}
/* Wie viele Felder ein Figurenbogen hat, steht beim Auftrag und im Spiel. */
function bild(name,art,felder){
 const farbe=`hsl(${[...name].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)%360&1023} 45% ${art==='Hintergrund'?34:52}%)`;
 if(art==='Figuren'){const b=feldbreite[name]||384;return `<svg xmlns="http://www.w3.org/2000/svg" width="${b*felder}" height="512" viewBox="0 0 ${b*felder} 512">${Array.from({length:felder},(_,i)=>`<g transform="translate(${i*b})"><rect x="${b/2-70}" y="150" width="140" height="350" rx="30" fill="${farbe}"/><circle cx="${b/2}" cy="80" r="70" fill="${farbe}"/><text x="${b/2}" y="330" font-size="120" text-anchor="middle" fill="#fff">${i+1}</text></g>`).join('')}</svg>`}
 if(['Köpfe','Gegenstände','Einzelbild'].includes(art))return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><circle cx="256" cy="256" r="220" fill="${farbe}"/><text x="256" y="276" font-size="60" text-anchor="middle" fill="#fff">${name.replace(/^[a-z]+-/,'')}</text></svg>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941">${art==='Hintergrund'?`<rect width="1672" height="941" fill="${farbe}"/>`:`<rect x="700" y="420" width="270" height="110" fill="${farbe}"/>`}<text x="836" y="500" font-size="70" text-anchor="middle" fill="#fff">${name}</text></svg>`
}
export async function legeBilder(page){
 const felder=await page.evaluate(()=>Object.fromEntries(Object.entries(stimmen).map(([,n])=>['figur-'+n,haltungen[n]||2])));
 const alle=[...auftraege()].map(([n,a])=>[n,bild(n,a,felder[n]||2)]);
 await page.evaluate(alle=>{
  for(const [n,svg] of alle)if(!Object.hasOwn(files,n)||n==='archive')files[n]=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  /* Ein Bogen mit mehreren Feldern muss auch die hinteren zeigen. */
  const haupt=framed;framed=(a,...r)=>{haupt(a,...r);const c=a.firstElementChild.firstElementChild;if(!c.style.backgroundPosition)__rest.add('Kein Ausschnitt für '+r[0]+', fehlt noch')};
  window.__geholt=new Set();window.__rest=new Set();const alt=art;art=k=>{__geholt.add(k);return alt(k)};
  new MutationObserver(()=>{for(const e of document.querySelectorAll('#stage *'))if(!e.children.length&&/fehlt noch/.test(e.textContent))__rest.add((typeof s!=='undefined'&&s?s.room+': ':'')+e.textContent.trim())}).observe(document.getElementById('stage'),{subtree:true,childList:true,characterData:true})
 },alle)
}
/* Was nur in der Tasche zu sehen ist, wird hier am Ende einmal aufgeschlagen. Ein Raum mit „-aus“
   ist dasselbe Gemälde mit gelöschter Kerze (tools/flicken.py), also zählt auch das Gemälde. */
export const geholt=page=>page.evaluate(()=>{for(const [b] of Object.values(inventory))itemPic(b);return {geholt:[...__geholt].flatMap(k=>k.endsWith('-aus')?[k,k.slice(0,-4)]:[k]),rest:[...__rest]}});
