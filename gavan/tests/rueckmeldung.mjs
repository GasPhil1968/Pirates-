#!/usr/bin/env node
/* Prüft das Schild der Tasche in echter Geschwindigkeit: nehmen, weggeben, kombinieren,
   mit geschlossener Tasche, im Gespräch und mit ausgeschalteten Hinweisen.

     node tests/rueckmeldung.mjs [--seite <html>] [--bilder <ordner>]                    */
import fs from 'node:fs';
import {chromium,seiteVon,Spieler} from './spieler.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const url=seiteVon(arg('--seite')),bilder=arg('--bilder');if(bilder)fs.mkdirSync(bilder,{recursive:true});
const befunde=[];let geprueft=0;const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(was)};
const browser=await chromium.launch({args:['--mute-audio']});
async function lauf(name,groesse,extra={}){
 const sp=await Spieler.starte(browser,{url,faktor:1,touch:true,groesse,name,speicher:{'gavan41-v5-prefs':JSON.stringify({mute:true,motion:true,fast:true,gelernt:true,...extra})}}),p=sp.page,wo=t=>`${name}: ${t}`;
 await p.waitForFunction(()=>mode==='film'||mode==='home');if(await p.evaluate(()=>mode)==='film')await sp.treffe('#skip');await p.waitForFunction(()=>mode==='home');
 const raum=async(room,ch,bag,flags={})=>{await p.evaluate(d=>loadGame(d),{v:3,ch,room,x:50,dir:1,flags,notes:[],asked:{},bag,stamp:Date.now()});await p.waitForFunction(()=>mode==='room');await p.evaluate(()=>{window.toene=[];const alt=S.fx;S.fx=(n,o)=>{toene.push(n);return alt(n,o)}})};
 const schild=()=>p.evaluate(()=>{const t=document.getElementById('tasche'),r=t.getBoundingClientRect(),st=stage.getBoundingClientRect(),hud=[...document.querySelectorAll('#hud .sq')].map(b=>b.getBoundingClientRect());return {text:t.innerText.replace(/\s+/g,' ').trim(),art:t.querySelector('.regung>div')?.className||'',bilder:t.querySelectorAll('.ding').length,b:r.width,h:r.height,drin:r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight,frei:hud.every(q=>q.right<=r.left||q.left>=r.right||q.bottom<=r.top||q.top>=r.bottom),mode}});
 const bild=n=>bilder&&p.screenshot({path:`${bilder}/${name}-${n}.png`});
 const an=extra.hinweise!==false;
 // Nehmen mit geschlossener Tasche, mitten in einer Handlung.
 await raum('museum',1,[]);await p.evaluate(()=>{take('glass')});await p.waitForTimeout(420);let z=await schild();await bild('nehmen');
 if(!an){gilt(!z.text,wo('Das Schild kommt trotz ausgeschalteter Hinweise'));gilt(!await p.evaluate(()=>toene.includes('eingesteckt')),wo('Der Ton kommt trotz ausgeschalteter Hinweise'));gilt(await p.evaluate(()=>got('glass')),wo('Der Gegenstand fehlt'));await sp.ende();return}
 gilt(/In der Tasche Zweite Glasplatte|In der Tasche/.test(z.text)&&z.art==='rein'&&z.bilder===1,wo('Kein Schild beim Nehmen: '+JSON.stringify(z)));
 gilt(z.drin&&z.frei,wo('Das Schild liegt außerhalb oder auf den Knöpfen: '+JSON.stringify(z)));
 gilt(await p.evaluate(()=>toene.join()==='glass,eingesteckt'),wo('Ton beim Nehmen: '+await p.evaluate(()=>toene.join())));
 await p.waitForTimeout(2700);gilt(!(await schild()).text,wo('Das Schild bleibt stehen'));
 // Neu in der offenen Tasche, bis man es gesehen hat.
 await p.evaluate(()=>bag());gilt(await p.evaluate(()=>document.querySelectorAll('.rack .neu').length===1),wo('Das neue Stück ist in der Tasche nicht hervorgehoben'));await p.evaluate(()=>{panelClose();bag()});gilt(await p.evaluate(()=>!document.querySelector('.rack .neu')),wo('Das Stück bleibt für immer neu'));await p.evaluate(()=>panelClose());
 // Zwei Stücke zugleich, dann eines weg.
 await p.evaluate(()=>{take('photo');take('key')});await p.waitForTimeout(300);z=await schild();gilt(z.bilder===2&&/,/.test(z.text),wo('Zwei Stücke auf einmal: '+JSON.stringify(z)));await bild('zwei');
 await p.evaluate(()=>{toene.length=0;drop('photo','ledger')});await p.waitForTimeout(400);z=await schild();gilt(z.art==='raus'&&z.bilder===1&&/Aus der Hand/.test(z.text)&&await p.evaluate(()=>toene.join()==='abgegeben'),wo('Weggeben: '+JSON.stringify(z)));await bild('weg');
 // Kombinieren über die Tasche: passend und unpassend.
 await raum('studio',2,['hand','key','glass','old','photo'],{});await raum('museum',1,['glass','old','key'],{layers:true});
 await sp.waehle('glass');await sp.treffe('#bag');await sp.treffe('[data-prop="old"]');await p.waitForTimeout(230);z=await schild();await bild('fuegt1');await p.waitForTimeout(420);z=await schild();await bild('fuegt2');
 gilt(z.art==='fuegt'&&/Zusammengefügt/.test(z.text)&&z.mode==='dlg'&&await p.evaluate(()=>got('pair')&&!got('glass')&&toene.includes('fuegt')),wo('Passende Teile: '+JSON.stringify(z)));gilt(z.drin,wo('Schild außerhalb: '+JSON.stringify(z)));
 while(await p.evaluate(()=>mode!=='room')){await p.evaluate(()=>advancer?.());await p.waitForTimeout(60)}
 await p.evaluate(()=>{toene.length=0});await sp.waehle('pair');gilt(await p.evaluate(()=>!!document.querySelector('#held')),wo('Der gewählte Gegenstand steht nicht unten'));await sp.treffe('#bag');await sp.treffe('[data-prop="key"]');await p.waitForTimeout(200);z=await schild();gilt(z.art==='paar',wo('Beim Zusammenlegen fehlt das Schild: '+JSON.stringify(z)));await p.waitForTimeout(520);z=await schild();await bild('nicht');
 gilt(z.art==='nicht'&&/Bleibt, wie es ist/.test(z.text)&&await p.evaluate(()=>got('pair')&&got('key')&&toene.includes('reject')),wo('Unpassende Teile: '+JSON.stringify(z)));
 while(await p.evaluate(()=>mode!=='room')){await p.evaluate(()=>advancer?.());await p.waitForTimeout(60)}
 // Das Feldbuch blättert auf alle drei Seiten.
 await p.evaluate(()=>journal());for(const k of ['sage','wege','notizen']){await sp.treffe(`[data-leiste="${k}"]`);gilt(await p.evaluate(k=>document.querySelector('.leisten .an')?.dataset.leiste===k&&document.querySelector('.diary').textContent.length>60,k),wo('Feldbuch öffnet die Seite nicht: '+k))}await p.evaluate(()=>panelClose());
 // Zwischentafel und Hauptmenü räumen das Schild ab, am Kapitelanfang bleibt es still.
 await p.evaluate(()=>{take('photo')});await p.waitForTimeout(250);await p.evaluate(()=>menu());gilt(!(await schild()).text,wo('Das Schild steht im Hauptmenü'));
 befunde.push(...sp.fehler.map(wo));await sp.ende()
}
const t0=Date.now();
await Promise.all([lauf('tablet',{width:1180,height:820}),lauf('telefon',{width:844,height:390}),lauf('aus',{width:1024,height:768},{hinweise:false}),lauf('ruhig',{width:1280,height:720},{motion:false})]);
await browser.close();
for(const b of befunde)console.log('! '+b);
console.log(`${befunde.length?befunde.length+' Befunde':'Rückmeldung in Ordnung'} · ${geprueft} Prüfungen · ${Math.round((Date.now()-t0)/1000)} s`);process.exit(befunde.length?1:0);
