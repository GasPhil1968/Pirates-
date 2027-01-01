#!/usr/bin/env node
/* Sucht Sackgassen: In jedem Kapitel wird erst wahllos gespielt, mit falschen
   Gegenständen, beliebigen Antworten und unnötigen Wegen. Danach muss der
   Wegweiser das Kapitel aus genau diesem Stand noch lösen können.
   Jedes Kapitel beginnt aus dem Kapitelmenü, mit gewürfelten früheren
   Entscheidungen. So hängt kein Lauf an einem anderen.

     node tests/sackgassen.mjs [--kapitel 1,2,3] [--saat 1,2,3,4] [--zuege 40] [--seite <html>] */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,seiteVon,Spieler} from './spieler.mjs';
import {abschnitt,spieleAbschnitt} from './wege.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]},zahlen=t=>t.split(',').map(Number);
const url=seiteVon(arg('--seite')),kapitel=zahlen(arg('--kapitel')||'0,1,2,3,4,5,6,7,8'),saaten=zahlen(arg('--saat')||'1,2,3,4'),zuege=+(arg('--zuege')||40);
const ergebnis=path.join(path.dirname(fileURLToPath(import.meta.url)),'ergebnis');fs.mkdirSync(ergebnis,{recursive:true});
const zufall=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

async function lauf(browser,ch,saat){
 const r=zufall(saat*7919+ch*104729),eins=a=>a[Math.floor(r()*a.length)],t0=Date.now();
 const wahl=(...a)=>eins(a),w={hand:wahl('strahl','lejla'),stift:r()<.5,bleistift:r()<.5,relief:r()<.5,freigabe:wahl('siegel','ester'),ausrede:r()<.4,mappe:r()<.5,siegel:wahl('lejla','tisch','thema'),berichtigung:wahl(0,1),abschied:wahl(0,1),
  pulver:wahl('buch','tablett'),zeichen:wahl('buch','teller',''),zeuge:wahl(0,1,2),post:wahl('faecher','rahela'),spiegel:wahl('tablett','teller','amboss','ester'),korn:wahl('leine','ester','tasche'),gewicht:wahl('hand','hammer'),bildZuerst:r()<.5,
  druck:wahl('presse','hand'),wachs:wahl('lampe','ester'),koffer:wahl('hand','ester','thema'),pfeife:wahl('ester','pinzette'),plan:wahl('aushang','branko'),anruf:wahl(0,1,2),
  leitung:wahl('fracht','dienst'),leitungZuerst:r()<.5,wand:wahl('laken','vuk'),licht:wahl('laterne','ester'),sead:wahl(0,1,2),fahrt:wahl(0,1,2),waesche:wahl('tasche','bon','buch'),angebot:wahl(0,1,2),kuvert:wahl('voll','name'),durchschlag:wahl('post','vuk'),
  fragen:r()<.5,bank:wahl(0,1,2),gavan:wahl(0,1,2),karte:wahl('tasche','ester','bild'),haken:wahl('tuch','griff','wegzehrung'),veit:wahl('nein','handel','ohne'),pruefung:wahl('glatt','umweg','abbruch','hebel','dochhebel'),ende:wahl('hand','riegel'),preis:wahl('gut','zweiter','schlecht'),gelenk:wahl('stift','knopf'),patzer:{kaffee:wahl([],[0],[1,2]),zeitung:wahl([],[2],[0,1]),korporal:wahl([],[0],[1,2]),kontor:wahl([],[1])},
  allein:r()<.5,kontor:wahl('apparat','sead','fenster','ester'),blatt:wahl('sonne','plinius'),blattMit:r()<.5,blattZuerst:r()<.5,veitFragt:r()<.5,plane:wahl('angel','sead'),bruecke:r()<.5,niko:wahl([0,0,1,0],[1,1,0,1],[2,2,2,2]),tisch:wahl(0,1,2),danebenstehen:r()<.5,sperre:wahl(0,1,2),
  kurbel:r()<.5,hof1:wahl('kerze','abend'),streife:r()<.4,irrweg:r()<.5,hof2:wahl('vortrag','wehrpass','zeigen','hergeben'),ohneTuch:r()<.4,hof3:wahl('sage','papier'),pfloecke:r()<.5,kerze:wahl(0,1),gang:wahl('','still','laut','lauscher'),
  vorhof:wahl('licht','ruf'),verklopfen:r()<.5,siebte:wahl('licht','finger'),brotMit:r()<.5,kalk:wahl('haken','ruf'),rueckwaerts:r()<.5,letzte:wahl('hand','emil'),falscheHand:r()<.5,verladen:r()<.5,niko8:wahl(0,1,2)};
 /* Was vor diesem Kapitel entschieden sein kann. Das Spiel übernimmt davon nur, was früher liegt. */
 const flags=Object.fromEntries(Object.entries({stift:r()<.5,bleistift:r()<.5,vonWem:wahl(1,2,3),apology:wahl('press','ester'),stone:r()<.5,toldEarly:r()<.5,setter:r()<.5,sorry:wahl(2,3,5,9),october:wahl(0,1,2),pencils:r()<.5,warned:r()<.5,allein:r()<.5,ySon:wahl(0,1,2),route:wahl('post','vuk'),cow:r()<.5,pfloecke:r()<.5,notiert:r()<.5,luegen:wahl([],['ester'],['buch','ibro'],['ibro']),kerze:wahl(1,2)}).filter(([,v])=>v!==false));
 const speicher={['gavan41-v5-start'+ch]:JSON.stringify({v:3,ch,room:'museum',x:50,dir:1,flags,notes:[],asked:{},bag:[],stamp:Date.now()})};
 const sp=await Spieler.starte(browser,{url,laut:process.argv.includes('--laut'),name:`[${ch}/${saat}]`,touch:saat%2===0,eilig:wahl('','ruhig','patzer'),einwerfen:()=>r()<.4,speicher});
 const antwort=a=>Math.floor(r()*a.length);let zahl=0,z,wo='';
 try{
  await sp.weiter();await sp.treffe('#chapters','Kapitel');await sp.treffe(`[data-ch="${ch}"]`,'Kapitel '+ch);
  z=await sp.weiter(antwort);wo=abschnitt(z);if(z.ch!==ch)throw Error('Falsches Kapitel: '+z.ch);
  const wahllos=async(zuege,weiter=()=>true)=>{for(let n=0;n<zuege&&z.mode==='room'&&!['threshold','prologue'].includes(z.room)&&abschnitt(z)===wo&&weiter();n++){
   zahl++;const x=r();
   if(x<.16&&z.bag.length>1){const a=eins(z.bag),b=eins(z.bag.filter(k=>k!==a));z=await sp.kombiniere(a,b,antwort);continue}
   if(x<.3){const orte=await sp.page.evaluate(()=>{const k=kartenblatt();return k?k.zeigt.filter(o=>!k.zu(o)):[]});if(orte.length){z=await sp.reise(eins(orte),antwort);continue}}
   const ziele=await sp.page.evaluate(()=>active.map(a=>[a.title,!!a.look])),[name,hatText]=eins(ziele);
   const mit=x>.72&&z.bag.length?eins(z.bag):null;
   z=await sp.ziel(name,{mit,ansehen:hatText&&!mit&&r()<.35,ant:antwort})
  }};
  await wahllos(zuege);
  if(ch===8){z=await spieleAbschnitt(sp,w,{bis:z=>z.f.epi});await wahllos(10)}   // auch am Morgen des 6. April
  if(z.mode==='room'&&abschnitt(z)===wo)z=await spieleAbschnitt(sp,w);
  if(ch===8?z.mode!=='end':z.ch!==ch+1)throw Error(`Kapitel ${ch} endet in ${z.mode}, Kapitel ${z.ch}`)
 }catch(e){
  sp.fehler.push(e.message);fs.writeFileSync(path.join(ergebnis,`sackgasse-${ch}-${saat}.json`),JSON.stringify({w,flags,stand:await sp.stand().catch(()=>null),letzte:sp.protokoll.slice(-60)},null,1));
  await sp.page.screenshot({path:path.join(ergebnis,`sackgasse-${ch}-${saat}.png`)}).catch(()=>{})
 }
 await sp.ende();
 return {ch,saat,wo,zahl,schritte:sp.schritte,fehler:sp.fehler,verdeckt:Object.fromEntries(sp.verdeckt),sekunden:Math.round((Date.now()-t0)/1000)}
}
const offen=saaten.flatMap(s=>kapitel.map(k=>[k,s])),berichte=[],t0=Date.now();
await Promise.all(Array.from({length:Math.min(+(arg('--fenster')||4),offen.length)},async()=>{
 // Bilder spielen hier keine Rolle, ohne sie geht es schneller. Jedes Fenster ist ein eigener Browser.
 const browser=await chromium.launch({args:['--mute-audio','--blink-settings=imagesEnabled=false']});
 while(offen.length)berichte.push(await lauf(browser,...offen.shift()));await browser.close()
}));
for(const k of kapitel){
 const b=berichte.filter(b=>b.ch===k),f=b.flatMap(b=>b.fehler.map(e=>`Saat ${b.saat}: ${e}`)),summe=n=>b.reduce((a,b)=>a+b[n],0);
 console.log(`${f.length?'FEHLER':'ok    '} Kapitel ${k} (${b[0].wo}): ${b.length} Läufe, ${summe('zahl')} wahllose Züge, ${summe('schritte')} Schritte`);
 for(const e of f)console.log('         ! '+e);
 for(const [n,v] of Object.entries(Object.assign({},...b.map(b=>b.verdeckt))))console.log(`         Schwer zu treffen: ${n} (${v} % frei)`)
}
const n=berichte.reduce((a,b)=>a+b.fehler.length,0);console.log(`${n?n+' Fehler':'Keine Sackgasse gefunden'} · ${Math.round((Date.now()-t0)/1000)} s`);process.exit(n?1:0);
