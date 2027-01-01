#!/usr/bin/env node
/* Automatischer Durchlauf: spielt alle Kapitel über die Oberfläche, auf allen
   Lösungswegen und zu allen Enden, und meldet jeden Konsolenfehler.

     node tests/durchlauf.mjs                 alles
     node tests/durchlauf.mjs --nur 1         nur die erste Reise
     node tests/durchlauf.mjs --seite <html>  andere Datei prüfen
     node tests/durchlauf.mjs --laut          jeden Schritt ausgeben                */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,seiteVon,Spieler} from './spieler.mjs';
import {abschnitt,spieleAbschnitt} from './wege.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]},laut=process.argv.includes('--laut');
const url=seiteVon(arg('--seite')),nur=arg('--nur'),ergebnis=path.join(path.dirname(fileURLToPath(import.meta.url)),'ergebnis');

/* Vier Reisen decken zusammen jeden Lösungsweg und jede Antwort mit Folgen ab.
   An der Schwelle spielt jede Reise beide Enden. */
const reisen=[
 {name:'Post, ohne Handel',touch:false,fragen:true,bank:0,
  hand:'strahl',saal:[0,0,0,0,0],stift:true,bleistift:true,
  freigabe:'siegel',siegel:'lejla',berichtigung:0,abschied:0,relief:true,lejla:1,
  pulver:'buch',zeichen:'buch',zeuge:0,post:'faecher',spiegel:'tablett',korn:'leine',gestaendnis:0,karteK:0,gewicht:'hand',kameraProbe:true,
  druck:'presse',wer:0,wachs:'lampe',telefon:0,koffer:'hand',pfeife:'ester',plan:'aushang',anruf:0,
  leitung:'fracht',leitungZuerst:true,wand:'laken',licht:'laterne',sead:0,fahrt:0,waesche:'tasche',vorwurf:'listen',angebot:0,kuvert:'voll',durchschlag:'post',
  kontor:'fenster',blatt:'sonne',bruecke:true,tisch:1,danebenstehen:true,
  gavan:0,karte:'tasche',haken:'tuch',veit:'nein',pruefung:'umweg',falscheHand:true,
  kurbel:true,hof1:'kerze',streife:true,irrweg:true,hof2:'vortrag',ohneTuch:true,hof3:'sage',pfloecke:true,kerze:0,gang:'still'},
 {name:'Vuk, Handel mit Veit',touch:true,einwerfen:true,bank:1,
  hand:'lejla',saal:[1,1,1,1,1],bleistift:true,
  freigabe:'ester',ausrede:true,mappe:true,berichtigung:1,abschied:1,
  pulver:'tablett',zeichen:'teller',zeuge:1,post:'rahela',spiegel:'teller',korn:'ester',gestaendnis:1,karteK:1,gewicht:'hammer',hammerZurueck:true,bildZuerst:true,porträts:true,anrede:0,zeilen:true,
  druck:'hand',wer:1,stifte:true,wachs:'ester',telefon:1,holunder:true,koffer:'ester',pfeife:'pinzette',plan:'branko',anruf:1,
  leitung:'dienst',wand:'vuk',licht:'ester',sead:1,fahrt:1,angelZuerst:true,waesche:'bon',angebot:1,kuvert:'name',durchschlag:'vuk',
  allein:true,kontor:'ester',blatt:'plinius',veitFragt:true,niko:[1,1,0,1],tisch:2,eilig:'ruhig',sperre:1,
  gavan:1,kuh:true,karte:'ester',haken:'wegzehrung',veit:'handel',preis:'zweiter',patzer:{kaffee:[1,1],zeitung:[0,2],korporal:[1]},brotZuerst:true,
  hof1:'abend',hof2:'wehrpass',hof3:'sage',kerze:1,gang:'laut'},
 {name:'Post, Handel mit Veit',touch:false,bank:2,
  hand:'strahl',saal:[2,2,2,2,0],
  freigabe:'siegel',siegel:'thema',ausrede:true,berichtigung:0,abschied:0,lejla:3,
  pulver:'buch',zeichen:'',zeuge:2,post:'faecher',spiegel:'amboss',korn:'tasche',gestaendnis:2,karteK:2,gewicht:'hammer',gewichtBei:'ester',porträts:true,anrede:1,
  druck:'presse',wer:0,wachs:'lampe',telefon:2,koffer:'thema',pfeife:'ester',plan:'aushang',anruf:2,
  leitung:'fracht',wand:'vuk',licht:'laterne',sead:2,fahrt:2,waesche:'buch',angebot:2,kuvert:'voll',durchschlag:'post',
  kontor:'ester',blatt:'sonne',blattMit:true,blattZuerst:true,niko:[2,2,2,2],eilig:'patzer',
  gavan:2,karte:'bild',haken:'griff',packen:'tuch',veit:'handel',preis:'schlecht',patzer:{kaffee:[2]},
  kurbel:true,hof1:'kerze',hof2:'hergeben',irrweg:true,hof3:'papier',pfloecke:true,kerze:1,gang:'lauscher'},
 {name:'Vuk, ohne Handel',touch:true,ruhig:true,fragen:true,bank:2,
  hand:'lejla',saal:[0,1,2,2,1],stift:true,
  freigabe:'ester',berichtigung:0,abschied:0,relief:true,
  pulver:'tablett',zeichen:'buch',zeuge:0,post:'rahela',spiegel:'ester',korn:'leine',gestaendnis:0,karteK:0,gewicht:'hand',gewichtBei:'ester',bildZuerst:true,porträts:true,anrede:2,
  druck:'hand',wer:1,stifte:true,wachs:'ester',telefon:0,holunder:true,koffer:'hand',pfeife:'pinzette',plan:'branko',anruf:1,
  leitung:'dienst',wand:'laken',licht:'ester',sead:0,fahrt:0,waesche:'tasche',angebot:0,kuvert:'name',durchschlag:'vuk',
  allein:true,plane:'sead',bruecke:true,kontor:'apparat',blatt:'sonne',danebenstehen:true,sperre:2,
  gavan:0,kuh:true,karte:'tasche',haken:'tuch',veit:'ohne',pruefung:'hebel',patzer:{zeitung:[1],korporal:[0,2]},
  hof1:'abend',hof2:'vortrag',hof3:'papier',kerze:0}
];
const enden=new Set();

async function reise(browser,w,nr){
 const t0=Date.now(),sp=await Spieler.starte(browser,{url,touch:w.touch,ruhig:w.ruhig,einwerfen:w.einwerfen,eilig:w.eilig,laut,name:`[${nr}]`});
 const stationen=[],bericht={nr,name:w.name,stationen,fehler:sp.fehler,protokoll:sp.protokoll};
 try{
  await sp.weiter();                                             // Vorspann bis zum Hauptmenü
  await sp.treffe('#new','Neues Spiel');let z=await sp.weiter();
  while(z.mode!=='end'){
   const wo=abschnitt(z);stationen.push(wo);
   z=await spieleAbschnitt(sp,{...w,ende:'hand'},{feldbuch:nr===1});
  }
  /* Zehn Tafeln: neun zum Blättern, zuletzt das Etikett mit den Knöpfen. */
  const titel=async()=>{
   await sp.page.waitForSelector('#returnDoor');const t=sp.tafeln.splice(0);
   if(t.length!==10)sp.fehler.push(`${t.length} Schlusstafeln statt 10: ${t.join(' ¦ ')}`);
   bericht.tafeln=t;return [t[0],t[2]].join(' ¦ ')
  };
  bericht.enden=[await titel()];enden.add(bericht.enden[0]);
  await sp.treffe('#returnDoor','Zurück zur Schwelle');z=await sp.weiter();
  if(z.room!=='threshold')throw Error('Rückkehr zur Schwelle führt nach '+z.room);
  z=await spieleAbschnitt(sp,{...w,ende:'riegel'});
  bericht.enden.push(await titel());enden.add(bericht.enden[1]);
  await sp.treffe('#homeAgain','Hauptmenü');z=await sp.weiter();if(z.mode!=='home')throw Error('Das Hauptmenü fehlt nach dem Ende');
  bericht.speicher=await sp.speicher();
 }catch(e){sp.fehler.push(e.message);await sp.page.screenshot({path:path.join(ergebnis,`abbruch-${nr}.png`)}).catch(()=>{});if(laut)console.error(e)}
 Object.assign(bericht,{schritte:sp.schritte,zeilen:sp.zeilen,feldbuch:Object.fromEntries(sp.feldbuch),verdeckt:Object.fromEntries(sp.verdeckt),sekunden:Math.round((Date.now()-t0)/1000)});
 await sp.ende();return bericht
}

fs.mkdirSync(ergebnis,{recursive:true});
const browser=await chromium.launch({args:['--mute-audio','--autoplay-policy=no-user-gesture-required']});
const auswahl=reisen.map((w,i)=>[w,i+1]).filter(([,n])=>!nur||nur.split(',').includes(String(n)));
const berichte=await Promise.all(auswahl.map(([w,n])=>reise(browser,w,n)));
await browser.close();
for(const b of berichte){
 console.log(`${b.fehler.length?'FEHLER':'ok    '} Reise ${b.nr} „${b.name}“: ${b.stationen.join(' → ')} · ${b.schritte} Schritte, ${b.zeilen} Zeilen, ${b.sekunden} s`);
 for(const e of b.enden||[])console.log('         Ende: '+e);
 for(const [k,v] of Object.entries(b.verdeckt))console.log(`         Schwer zu treffen: ${k} (${v} % frei)`);
 for(const e of b.fehler)console.log('         ! '+e);
}
fs.writeFileSync(path.join(ergebnis,'durchlauf.json'),JSON.stringify(berichte,null,1));
const speicher=berichte.find(b=>b.speicher)?.speicher;if(speicher)fs.writeFileSync(path.join(ergebnis,'speicher.json'),JSON.stringify(speicher));
const n=berichte.reduce((a,b)=>a+b.fehler.length,0);
if(!nur&&enden.size!==8)console.log(`FEHLER ${enden.size} verschiedene Schlusstafeln statt 8`);
console.log(n?`${n} Fehler`:`Durchlauf bestanden, ${enden.size} Schlusstafeln`);
process.exit(n||!nur&&enden.size!==8?1:0);
