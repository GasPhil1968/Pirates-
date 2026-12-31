#!/usr/bin/env node
/* Sucht Sackgassen: In jedem Abschnitt wird erst wahllos gespielt, mit falschen
   Gegenständen, beliebigen Antworten und unnötigen Wegen. Danach muss der
   Wegweiser das Kapitel aus genau diesem Stand noch lösen können.

     node tests/sackgassen.mjs [--saat 1,2,3] [--zuege 40] [--seite <html>]        */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium,seiteVon,Spieler} from './spieler.mjs';
import {abschnitt,spieleAbschnitt} from './wege.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const url=seiteVon(arg('--seite')),saaten=(arg('--saat')||'1,2,3,4').split(',').map(Number),zuege=+(arg('--zuege')||40);
const ergebnis=path.join(path.dirname(fileURLToPath(import.meta.url)),'ergebnis');fs.mkdirSync(ergebnis,{recursive:true});
const zufall=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

async function lauf(browser,saat){
 const r=zufall(saat*7919),eins=a=>a[Math.floor(r()*a.length)],t0=Date.now();
 const wahl=(...a)=>eins(a),w={relief:r()<.5,mappe:r()<.5,siegel:wahl('tasche','tisch'),berichtigung:wahl(0,1),abschied:wahl(0,1),
  pulver:wahl('buch','tablett'),zeichen:wahl('buch','teller',''),zeuge:wahl(0,1,2),post:wahl('faecher','rahela'),spiegel:wahl('tablett','teller','amboss','ester'),korn:wahl('leine','ester','tasche'),gewicht:wahl('hand','hammer'),bildZuerst:r()<.5,
  druck:wahl('presse','hand'),wachs:wahl('lampe','ester'),koffer:wahl('hand','ester','thema'),pfeife:wahl('ester','pinzette'),plan:wahl('aushang','branko'),anruf:wahl(0,1,2),
  licht:wahl('laterne','ester'),sead:wahl(0,1,2),fahrt:wahl(0,1,2),waesche:wahl('tasche','bon','buch'),angebot:wahl(0,1,2),kuvert:wahl('voll','name'),durchschlag:wahl('post','vuk'),
  gavan:wahl(0,1,2),karte:wahl('tasche','ester','bild'),haken:wahl('tuch','griff','wegzehrung'),veit:wahl('nein','handel','ohne'),ende:wahl('hand','riegel')};
 const sp=await Spieler.starte(browser,{url,name:`[${saat}]`,touch:saat%2===0});
 const antwort=a=>Math.floor(r()*a.length),wege=[];let zahl=0,z;
 try{
  await sp.weiter();await sp.treffe('#new','Neues Spiel');z=await sp.weiter(antwort);
  while(z.mode!=='end'){
   const wo=abschnitt(z);wege.push(wo);
   for(let n=0;n<zuege&&z.mode==='room'&&z.room!=='threshold'&&abschnitt(z)===wo;n++){
    zahl++;const x=r();
    if(x<.16&&z.bag.length>1){const a=eins(z.bag),b=eins(z.bag.filter(k=>k!==a));z=await sp.kombiniere(a,b,antwort);continue}
    if(x<.3&&z.ch===1){const orte=await sp.page.evaluate(()=>routeSet[f.phase].filter(k=>!lockedPlace(k)));z=await sp.reise(eins(orte));continue}
    const ziele=await sp.page.evaluate(()=>active.map(a=>[a.title,!!a.look])),[name,hatText]=eins(ziele);
    const mit=x>.72&&z.bag.length?eins(z.bag):null;
    z=await sp.ziel(name,{mit,ansehen:hatText&&!mit&&r()<.35,ant:antwort})
   }
   if(z.mode==='end')break;
   if(abschnitt(z)===wo&&z.mode==='room')z=await spieleAbschnitt(sp,w)
  }
 }catch(e){
  sp.fehler.push(e.message);fs.writeFileSync(path.join(ergebnis,`sackgasse-${saat}.json`),JSON.stringify({w,stand:await sp.stand().catch(()=>null),letzte:sp.protokoll.slice(-60)},null,1));
  await sp.page.screenshot({path:path.join(ergebnis,`sackgasse-${saat}.png`)}).catch(()=>{})
 }
 await sp.ende();
 return {saat,wege,zahl,schritte:sp.schritte,fehler:sp.fehler,verdeckt:Object.fromEntries(sp.verdeckt),sekunden:Math.round((Date.now()-t0)/1000)}
}
const browser=await chromium.launch({args:['--mute-audio']});
const offen=[...saaten],berichte=[];
await Promise.all(Array.from({length:Math.min(4,offen.length)},async()=>{while(offen.length)berichte.push(await lauf(browser,offen.shift()))}));
await browser.close();berichte.sort((a,b)=>a.saat-b.saat);
for(const b of berichte){console.log(`${b.fehler.length?'FEHLER':'ok    '} Saat ${b.saat}: ${b.wege.join(' → ')} · ${b.zahl} wahllose Züge, ${b.schritte} Schritte, ${b.sekunden} s`);for(const e of b.fehler)console.log('         ! '+e);for(const [k,v] of Object.entries(b.verdeckt))console.log(`         Schwer zu treffen: ${k} (${v} % frei)`)}
const n=berichte.reduce((a,b)=>a+b.fehler.length,0);console.log(n?n+' Fehler':'Keine Sackgasse gefunden');process.exit(n?1:0);
