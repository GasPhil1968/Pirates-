#!/usr/bin/env node
/* Rechnet die Rettung und die Sage vollständig durch, ohne sie zu spielen.
   Rettung: aus jedem Stand, den erlaubte Fahrten erreichen, gibt es eine Lösung, jede
   verbotene Fahrt bekommt einen Satz, und die Zahl der Reihenfolgen stimmt mit DESIGN 4.7.
   Sage: für jede Verteilung der drei Fassungen und jedes Zeichen lässt sich jede Tür öffnen.

     node tests/rettung.mjs [--seite <html>]                                              */
import {chromium,seiteVon,Spieler} from './spieler.mjs';
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const browser=await chromium.launch({args:['--mute-audio','--blink-settings=imagesEnabled=false']}),sp=await Spieler.starte(browser,{url:seiteVon(arg('--seite'))});await sp.weiter();
const {zeilen,fehler}=await sp.page.evaluate(()=>{
 const zeilen=[],fehler=[],wahlen=(l,n)=>n?l.flatMap((p,i)=>wahlen(l.slice(i+1),n-1).map(r=>[p,...r])):[[]];
 const neu=flags=>{s={v:3,ch:8,room:'lake',x:30,dir:1,flags:{dora:true,tor:true,draussen:true,...flags},notes:[],asked:{},bag:[]};f=s.flags};
 for(const [name,flags,soll] of [['Alte Winde, 140 Kilo',{apology:'ester'},1],['Mit den Bergleuten, 150 Kilo',{apology:'press'},6],['Veits Motor, 205 Kilo',{traded:true},2]]){
  let ganz=0,verboten=0;const ordnungen=[];
  const geh=fahrten=>{
   f.fahrten=fahrten;f.leicht=true;const da=unten();
   if(!da.length){ganz++;ordnungen.push(fahrten.map(x=>x.join('')).join(' '));return}
   if(!loesung())fehler.push(`${name}: Sackgasse nach ${JSON.stringify(fahrten)}`);
   for(let n=1;n<plaetze();n++)for(const w of wahlen(da,n))if(!einspruch(w))fehler.push(`${name}: ${w} fährt, obwohl noch Platz ist`);
   for(const w of wahlen(da,plaetze())){
    f.fahrten=fahrten;f.leicht=true;const nein=einspruch(w);f.leicht=false;const schwer=einspruch(w);f.leicht=true;
    for(const t of [nein,schwer])if(t&&(!t.length||t.some(z=>!z||/undefined|NaN/.test(z))))fehler.push(`${name}: Einspruch ohne Satz gegen ${w}`);
    if(!nein&&schwer&&!w.includes('w'))fehler.push(`${name}: Emils Werkzeug stört in einer Fahrt ohne Emil`);
    if(nein){verboten++;continue}geh([...fahrten,w])
   }
  };
  neu(flags);geh([]);
  zeilen.push(`${name}: ${ganz} Reihenfolge${ganz===1?'':'n'}, ${verboten} verbotene Fahrten, jede mit Begründung (${ordnungen.join(' · ')})`);
  if(ganz!==soll)fehler.push(`${name}: ${ganz} Reihenfolgen statt ${soll}`)
 }
 /* Sage: alle Verteilungen, alle Zeichen. */
 const alle=l=>l.length<2?[l]:l.flatMap((x,i)=>alle([...l.slice(0,i),...l.slice(i+1)]).map(r=>[x,...r])),wer=Object.keys(fassungen),drei=l=>wahlen(l,3).flatMap(alle);let faelle=0;
 let stellen=0;const plaetzeAm=new Set(),finger=new Set();
 for(const k of drei(sagenwerte.klopf))for(const g of drei(sagenwerte.finger))for(const h of drei(sagenwerte.hof))for(const r of wer){
  neu({});const o=l=>Object.fromEntries(wer.map((n,i)=>[n,l[i]]));s.sage={werte:{klopf:o(k),finger:o(g),hof:o(h)},relief:{hof1:r,hof2:r,hof3:r,tuer:r,vorhof:r,winterhof:r,back:r},da:[],gesehen:[]};faelle++;
  const was=JSON.stringify(s.sage.werte)+' '+r;
  if(![2,3,4].includes(angabe('klopf',relief('vorhof'))))fehler.push('Klopfzahl fehlt: '+was);
  const z=siebte();plaetzeAm.add(z);if(!(z>=0&&z<7))fehler.push('Siebte Mulde fehlt: '+was);
  let n=0;while((f.wasser||0)<3&&n++<5){const zug=hofsoll();f.wasser=zug==='beide'?3:(f.wasser||0)+1}if((f.wasser||0)!==3||n>3)fehler.push('Winterhof geht nicht auf: '+was);
  const hand=krumm('back'),i=hand.indexOf(1),wort=['erste','zweite','dritte','vierte'][4-i];finger.add(wort);
  /* Das Feldbuch muss an jeder Station genau die Lösung nennen, die dort gilt. */
  s.sage.gesehen=[['vorhof',r],['winterhof',r],['back',r]];const zahl={2:'zweimal',3:'dreimal',4:'viermal'}[o(k)[r]],kerbe={2:'zwei',3:'drei',4:'vier'}[o(k)[r]],fing=['','Zeigefinger','Mittelfinger','Ringfinger','kleinen Finger'][o(g)[r]],seite={winter:['Winterhang','Erst der Schieber'],sommer:['Sommerhang','Erst das Rad'],beide:['Grat','„Auf drei“']}[o(h)[r]];
  for(const [ch,room,flags,worte] of [[7,'tischhof',{hof1:true},[zahl,kerbe+' Kerben']],[7,'pferdehof',{korporal:true,pferdweg:true,hof2:true},[seite[0]]],[7,'grenzhof',{},[fing]],[8,'vorhof',{dora:true,tor:true},[zahl]],[8,'winterhof',{dora:true,tor:true},[seite[1]]],[8,'winterhof',{dora:true,tor:true,winter:true},[fing,'Von mir weg']],[8,'lake',{anchor:true,sign:true,fed:true,dora:true},[fing,'Zu mir'],['fixedHand']]].map(z=>[...z])){
   const alt=s;s={...s,ch,room,flags,bag:room==='lake'?['fixedHand']:[]};f=s.flags;const loesung=(ch===7?hoefeQuestion():hillQuestion())[1];stellen++;
   for(const w of worte)if(!loesung.includes(w))fehler.push(`Feldbuch in ${room} nennt „${w}“ nicht: ${loesung}`);s=alt;f=s.flags
  }
  if(hand.filter(Boolean).length!==1||vonLinks()!==wort)fehler.push(`Davids Blick stimmt nicht: ${vonLinks()} statt ${wort}, ${was}`)
 }
 zeilen.push(`Sage: ${faelle} Fälle, siebter Platz an ${plaetzeAm.size} Stellen, David nennt ${[...finger].join(', ')}`,`Feldbuch: ${stellen} Lösungen verglichen`);
 return {zeilen,fehler:fehler.slice(0,20)}
});
for(const z of zeilen)console.log('ok     '+z);for(const e of [...fehler,...sp.fehler])console.log('! '+e);
await browser.close();const n=fehler.length+sp.fehler.length;console.log(n?n+' Fehler':'Rettung und Sage gehen auf');process.exit(n?1:0);
