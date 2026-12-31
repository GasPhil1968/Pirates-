#!/usr/bin/env node
/* Prüft die Musik: Alle drei Stücke lassen sich ausrechnen, übersteuern nicht und treffen
   ihre Töne. Der Schalter wirkt unabhängig von den Geräuschen, und an den stillen Stellen
   des Spiels ist wirklich nichts zu hören.

     node tests/musik.mjs [--seite <html>] [--wav <ordner>]                              */
import fs from 'node:fs';
import {chromium,seiteVon,Spieler} from './spieler.mjs';

const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const url=seiteVon(arg('--seite')),wav=arg('--wav');if(wav)fs.mkdirSync(wav,{recursive:true});
const befunde=[];let geprueft=0;const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(was)};
const browser=await chromium.launch({args:['--mute-audio','--autoplay-policy=no-user-gesture-required']});
const starte=async prefs=>{
 const sp=await Spieler.starte(browser,{url,faktor:1,name:'musik',speicher:{'gavan41-v5-prefs':JSON.stringify({motion:true,fast:true,gelernt:true,...prefs})}}),p=sp.page;
 await p.waitForFunction(()=>mode==='film'||mode==='home');await p.evaluate(()=>skipMovie?.());await p.waitForFunction(()=>mode==='home');return {sp,p}
};
const {sp,p}=await starte({mute:true});
/* Klang */
for(const k of ['thema','unterwegs','see']){
 const z=await p.evaluate(async({k,wav})=>{
  const t0=performance.now(),b=await Musik.rechne(k);if(!b)return null;
  const a=b.getChannelData(0),st=Musik.stuecke[k];let spitze=0,summe=0,krumm=0;for(const v of a){if(!Number.isFinite(v))krumm++;spitze=Math.max(spitze,Math.abs(v));summe+=v*v}
  /* Grundton des längsten Tons der ersten Stimme, über Goertzel an drei Stellen gemessen. */
  const [t,d,h]=[...st.k].sort((x,y)=>y[1]-x[1])[0],f=293.66*2**(h/12),von=Math.floor((t+d*.35)*st.schlag*44100),n=8192;
  const staerke=f=>{const w=2*Math.PI*f/44100;let s1=0,s2=0;for(let i=0;i<n;i++){const s=a[von+i]+2*Math.cos(w)*s1-s2;s2=s1;s1=s}return s1*s1+s2*s2-2*Math.cos(w)*s1*s2};
  let ende=a.length;while(ende&&Math.abs(a[ende-1])<.002)ende--;
  return {ms:Math.round(performance.now()-t0),dauer:b.duration,klingt:ende/44100,spitze,rms:Math.sqrt(summe/a.length),krumm,trifft:staerke(f)/Math.max(staerke(f*1.0595),staerke(f/1.0595)),pcm:wav?Array.from({length:Math.ceil(a.length/2)},(_,i)=>Math.round(Math.max(-1,Math.min(1,a[i*2]))*32767)):null}
 },{k,wav:!!wav});
 gilt(z,k+': Es lässt sich nicht rechnen');if(!z)continue;
 console.log(`       ${k}: ${z.dauer.toFixed(1)} s, klingt bis ${z.klingt.toFixed(1)} s, Spitze ${z.spitze.toFixed(2)}, Mittel ${z.rms.toFixed(3)}, gerechnet in ${z.ms} ms, Ton sitzt ${z.trifft.toFixed(0)}:1`);
 gilt(!z.krumm,k+': kaputte Werte');gilt(z.spitze>.12&&z.spitze<.95,`${k}: Spitze ${z.spitze}`);gilt(z.trifft>6,`${k}: Der längste Ton sitzt nicht (${z.trifft.toFixed(1)}:1)`);gilt(z.dauer>15&&z.dauer<45,`${k}: ${z.dauer} s lang`);gilt(z.klingt<z.dauer-.1,k+': Der Schluss ist abgeschnitten');
 if(wav){const d=z.pcm,b=Buffer.alloc(44+d.length*2);b.write('RIFF',0);b.writeUInt32LE(36+d.length*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(22050,24);b.writeUInt32LE(44100,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(d.length*2,40);d.forEach((v,i)=>b.writeInt16LE(v,44+i*2));fs.writeFileSync(`${wav}/${k}.wav`,b)}
}
/* Schalter und Orte. Geräusche sind hier aus, die Musik ist an. */
const jetzt=()=>p.evaluate(()=>Musik.jetzt),bis=async(k,was)=>{const da=await p.waitForFunction(k=>Musik.jetzt===k,k,{timeout:3000}).then(()=>true,()=>false);gilt(da,`${was}: „${await jetzt()}“ statt „${k}“`)};
await p.mouse.click(5,5);await bis('see','Hauptmenü');
await sp.treffe('#config');await sp.treffe('#musik');await bis('','Musik aus');gilt(await p.evaluate(()=>settings.musik===false&&settings.mute===true),'Der Schalter Musik ändert auch die Geräusche');
await sp.treffe('#musik');await bis('see','Musik wieder an');await p.keyboard.press('Escape');await p.evaluate(()=>menu());
await sp.treffe('#sound');gilt(await p.evaluate(()=>!settings.mute&&settings.musik),'Der Knopf im Titelbild schaltet nicht alles an');
await sp.treffe('#sound');await bis('','Titelbild stumm');await sp.treffe('#sound');gilt(await p.evaluate(()=>settings.musik),'Der Knopf im Titelbild vergisst die Musik');
const in_=(ch,r)=>p.evaluate(([ch,r])=>{s={v:format,ch,flags:f={},bag:[],notes:[],asked:{},room:r,x:50,dir:1};place(r,50,1)},[ch,r]);
await in_(1,'museum');await bis('thema','Museum');await in_(1,'archive');await bis('thema','Archiv');
await in_(3,'post');await bis('','Hauptpost');await in_(3,'print');await p.waitForTimeout(400);gilt(await jetzt()==='','Das Thema beginnt nach zwei Räumen schon wieder von vorn');
await p.evaluate(()=>S.scene('intro'));await bis('unterwegs','Karte');await p.evaluate(()=>S.scene('bank'));await bis('','Bank');
await in_(4,'truck');await p.evaluate(()=>{Musik.still()});await bis('','Telefonat');await in_(4,'truck');await p.waitForTimeout(400);gilt(await jetzt()==='','Nach dem Telefonat spielt sofort wieder Musik');
for(const r of ['saal','threshold','cafe-radio','morgen','morgen-still']){await p.evaluate(r=>S.scene(r),r);await p.waitForTimeout(150);gilt(await jetzt()==='',`${r}: „${await jetzt()}“ statt Stille`)}
await p.evaluate(()=>S.scene('lake'));await p.waitForTimeout(200);await p.evaluate(()=>S.stop());await bis('','Schlusstafeln');
befunde.push(...sp.fehler);await sp.ende();await browser.close();
for(const b of befunde)console.log('FEHLER '+b);
console.log(befunde.length?`${befunde.length} Fehler`:`Musik in Ordnung · ${geprueft} Prüfungen`);process.exit(befunde.length?1:0);
