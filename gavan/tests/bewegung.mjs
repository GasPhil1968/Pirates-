#!/usr/bin/env node
/* Prüft Jakovs und Esters gemalte Bewegungen (bewegung.js): Jede Tafel ist da, die Sohlen stehen auf dem
   Boden, der richtige Handgriff gehört zum richtigen Ziel, mit schnellem Schritt rennt er,
   im Hof schleicht er, und danach steht er wieder ruhig da. Mit Verband und ohne
   Animationen bleibt alles beim Alten. Ester geht auf eigenen Füßen herein und hinaus,
   kommt genau an ihrem Platz an und lässt sich auch unterwegs ansprechen.

     node tests/bewegung.mjs [--seite <html>]                                            */
import {chromium,seiteVon,Spieler} from './spieler.mjs';
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const befunde=[];let geprueft=0;const gilt=(ok,was)=>{geprueft++;if(!ok)befunde.push(was)};
const browser=await chromium.launch({args:['--mute-audio']});
async function sitzung(mehr={}){
 const sp=await Spieler.starte(browser,{url:seiteVon(arg('--seite')),faktor:1,speicher:{'gavan41-v5-prefs':JSON.stringify({mute:true,motion:true,fast:false,gelernt:true,...mehr})}}),p=sp.page;
 await p.waitForFunction(()=>mode==='film'||mode==='home');if(await p.evaluate(()=>mode)==='film')await sp.treffe('#skip');await p.waitForFunction(()=>mode==='home');
 // Jedes Feld mitschreiben, das Jakov zeigt
 await p.evaluate(()=>{gestenTakt=[9e6,9e6];window.gezeigt=[];const alt=framed;framed=function(a,src,r,...m){if(a.dataset.person==='j')gezeigt.push(src+' '+(r[3]/512|0)+(r[2]/384|0));alt(a,src,r,...m)}});
 return Object.assign(sp,{async raum(ch,room,x=50,flags={},bag=[]){await p.evaluate(d=>loadGame(d),{v:3,ch,room,x,dir:1,flags,notes:[],asked:{},bag,stamp:Date.now()});await p.waitForFunction(()=>mode==='room');await p.evaluate(()=>{gezeigt.length=0})},
  felder:()=>p.evaluate(()=>gezeigt.filter((e,i)=>e!==gezeigt[i-1]&&e.startsWith('jakov-'))),
  async tue(id,hand=''){await p.evaluate(([id,hand])=>{selected=hand;window._t=act(active.find(z=>z.id===id))},[id,hand]);await p.waitForFunction(()=>mode==='dlg'||mode==='hand'||mode==='panel',null,{timeout:15000})},
  ruhig:()=>p.evaluate(()=>!gezeigt.at(-1).startsWith('jakov-'))})
}
async function handgriffe(){
 const sp=await sitzung(),p=sp.page;
 // Sohlen: unterster deckender Punkt jeder stehenden Haltung, dazu sind alle Felder besetzt
 const tafeln=await p.evaluate(async()=>{const aus=[];for(const n of new Set(Object.values(bewegungen).map(b=>b[0]))){const i=new Image();i.src=art('jakov-'+n);await i.decode();aus.push([n,i.naturalWidth,i.naturalHeight])}return aus});
 gilt(tafeln.length===10&&tafeln.every(t=>t[1]===1536&&t[2]===1024),'Tafeln: '+tafeln.join(' | '));
 const erwartet=[['court','grate','jakov-greift 00,jakov-greift 01,jakov-greift 02,jakov-greift 03',{}],['court','water','jakov-zieht 00,jakov-zieht 01,jakov-zieht 02,jakov-zieht 03',{}],['archive','pin','jakov-greift 10,jakov-greift 11,jakov-greift 12,jakov-greift 13',{file:1}],['lab','lamp','',{}]];
 for(const [raum,ziel,soll,flags] of erwartet){await sp.raum(1,raum,50,{greeting:1,...flags});await sp.tue(ziel);const ist=(await sp.felder()).join();gilt(ist===soll,`${raum}/${ziel}: ${ist||'keine Bewegung'}`);gilt(await sp.ruhig(),`${raum}/${ziel}: Jakov steht danach nicht ruhig`)}
 await sp.raum(1,'court',50,{greeting:1,triedWheel:1},['stopPin']);await sp.tue('water','stopPin');gilt((await sp.felder()).join()==='jakov-zieht 00,jakov-zieht 01,jakov-zieht 02','Mit dem Stift springt das Rad trotzdem zurück');
 // Einem Menschen etwas geben
 await sp.raum(1,'lab',50,{greeting:1,lejla:1,file:1},['disc']);const nimmt=await p.evaluate(()=>{const z=active.find(z=>z.verb==='Ansprechen'&&z.item.split(' ').includes('disc'));return z?.id});gilt(!!nimmt,'Lejla nimmt das Messing nicht an');
 if(nimmt){await sp.tue(nimmt,'disc');gilt((await sp.felder()).join()==='jakov-gibt 00,jakov-gibt 01,jakov-gibt 02,jakov-gibt 03','Geben: '+(await sp.felder()).join())}
 // Er sieht den an, dem er etwas hinhält, auch wenn er vorher abgewandt am Pult stand
 await sp.raum(1,'lab',20,{greeting:1,lejla:1,file:1},['disc']);const blick=await p.evaluate(async()=>{const z=active.find(z=>z.verb==='Ansprechen'&&z.item.split(' ').includes('disc')),a=roomActors.j,weg=z.x<s.x?1:-1;s.dir=weg;face(a,weg);await handgriff(z,'disc');return [a._sign,-weg]});gilt(blick[0]===blick[1],'Geben: Er hält es von ihr weg '+blick);
 // Was auf einem Tisch liegt, hebt er nicht vom Boden auf
 const tisch=await p.evaluate(()=>[['saal','stuhl'],['truck','bill']].map(([r,id])=>{const w=world[r],alt=[s.room,s.y];s.room=r;s.y=pcY(w.mark[id][1]);const z={verb:'Nehmen',y:pcY(w.hot[id][1])},wie=[griffart({...z,id}),griffart({...z,id:'x'})];[s.room,s.y]=alt;return wie.join()}));gilt(tisch.join()===',hebtAuf,,hebtAuf','Vom Tisch: '+tisch);
 // Der Schlag vom See
 await sp.raum(7,'grenzhof',50,{rinne:1});await p.evaluate(()=>{window._k=inDieKnie()});await p.evaluate(()=>window._k);gilt((await sp.felder()).join()==='jakov-stuerzt 00,jakov-stuerzt 02,jakov-stuerzt 11,jakov-stuerzt 12,jakov-stuerzt 13'&&await sp.ruhig(),'In die Knie: '+(await sp.felder()).join());
 // Ruhebewegungen von Anfang bis Ende, verkürzt
 for(const [feld,richtung,n] of [['couple 0 0','E',7],['jakovDepth 0 0','S',2]]){
  await sp.raum(1,'court',50,{greeting:1});
  const r=await p.evaluate(async([feld,richtung])=>{const a=roomActors.j,aus=[];s.heading=richtung;pose(a);const ruhe=a._feld.join();
   for(const g of gesten[feld].filter(g=>g.folge)){const vorher=[a.style.left,a.style.bottom].join();gezeigt.length=0;geste(a,{...g,folge:g.folge.map(([i])=>[i,.03]),t:.03*g.folge.length});await new Promise(r=>setTimeout(r,800));
    const soll=new Set(g.folge.map(e=>e[0])).size,ist=new Set(gezeigt.filter(e=>e.startsWith('jakov-'))).size;
    if(soll!==ist||a._geste||a._feld.join()!==ruhe||a.querySelector('.alt')||[a.style.left,a.style.bottom].join()!==vorher)aus.push(g.name+` ${ist}/${soll}`);else aus.push('')}
   return aus},[feld,richtung]);
  gilt(r.length===n&&r.every(x=>!x),`${feld}: ${r}`)
 }
 gilt(!sp.fehler.length,sp.fehler.join(' | '));await sp.context.close()
}
async function wege(){
 let sp=await sitzung({fast:true}),p=sp.page;
 const gang=async ziel=>{await p.evaluate(z=>{gezeigt.length=0;window._w=walkTo(z).then(()=>{mode='room'})},ziel);await p.evaluate(()=>window._w);return sp.felder()};
 await sp.raum(1,'court',20,{greeting:1});let g=await gang([620,440]);gilt(new Set(g).size>5&&g.every(x=>x.startsWith('jakov-rennt')),'Schnell: er rennt nicht rund, '+new Set(g).size+' Bilder');gilt(await sp.ruhig(),'Schnell: bleibt im Laufen stehen');
 // Der Hof bei Nacht: geduckt von Deckung zu Deckung, am Ende aufrecht
 await sp.raum(4,'truck',18,{});await p.evaluate(()=>{settings.ruhig=true;gezeigt.length=0;window._h=hofBeiNacht([['Waagtisch',172,474],['Kisten',268,362],['Siebzehner',640,392]],()=>'Da war doch was.')});
 gilt(await p.evaluate(()=>gezeigt.at(-1)==='jakov-schleicht 02'),'Hof: Er hockt nicht hinter der Deckung');
 for(let i=0;i<2;i++){await p.waitForFunction(()=>eile.frei,null,{timeout:20000});await p.keyboard.press(' ');await p.waitForTimeout(1100)}
 await p.waitForFunction(()=>mode!=='eile');g=await sp.felder();gilt(new Set(g.filter(x=>x.startsWith('jakov-schleicht 1'))).size>2,'Hof: '+g.join());gilt(await sp.ruhig(),'Hof: bleibt danach geduckt');
 // Mit dem Verband gibt es die Tafeln noch nicht
 await sp.raum(8,'lake',50,{});await gang([500,430]);gilt(!(await sp.felder()).length&&await p.evaluate(()=>!kannJakov('gibt')&&gesten['couple 0 0'].filter(g=>g.folge).every(g=>!g.wenn())),'Am See verschwindet der Verband');
 gilt(!sp.fehler.length,sp.fehler.join(' | '));await sp.context.close();
 sp=await sitzung({motion:false});p=sp.page;await sp.raum(1,'court',50,{greeting:1});await sp.tue('grate');gilt(!(await sp.felder()).length,'Animationen sind aus, und er kniet trotzdem');await sp.context.close()
}
async function ester(){
 let sp=await sitzung(),p=sp.page;
 // Dieselbe Aufzeichnung für Ester
 const merke=()=>p.evaluate(()=>{window.hers=[];window.ortung=[];const alt=framed;framed=function(a,src,r,...m){if(a.dataset.person==='e'){hers.push(src+' '+(r[3]/512|0)+(r[2]/384|0));ortung.push([a.style.left,a._sign])}alt(a,src,r,...m)}});
 await merke();
 const sie=()=>p.evaluate(()=>hers.filter((e,i)=>e!==hers[i-1])),steht=()=>p.evaluate(()=>{const a=roomActors.e;return !a._gang&&!a.classList.contains('moving')&&a._feld.slice(0,1)+' '+a._feld[1].slice(2,4)}),leer=()=>p.evaluate(()=>{hers.length=0;ortung.length=0});
 const tafeln=await p.evaluate(async()=>{const aus=[];for(const n of new Set(Object.values(bewegungenE).map(b=>b[0]))){const i=new Image();i.src=art('ester-'+n);await i.decode();aus.push([n,i.naturalWidth,i.naturalHeight])}return aus});
 gilt(tafeln.length===11&&tafeln.every(t=>t[1]===1536&&t[2]===1024),'Ester, Tafeln: '+tafeln.join(' | '));
 // Hereinkommen: in jedem Raum, in dem sie mit Jakov unterwegs ist, endet der Gang auf ihrem Platz
 const ziele=await p.evaluate(()=>Object.entries(mitgehen).flatMap(([ch,r])=>r.map(x=>[+ch,x])));
 for(const [ch,raum] of ziele){
  await sp.raum(ch,raum);await leer();
  const r=await p.evaluate(async raum=>{const soll=castForRoom().find(c=>c[0]==='e');s.room=raum==='quay'?'cafesplit':'';place(raum,50,1);idle();const a=roomActors.e,z=active.find(z=>z.id==='e'),los=!!a._gang,start=wo(a),zone=[z.x,z.y,z.h];for(let n=0;a._gang&&n<400;n++)await new Promise(r=>setTimeout(r,30));idle();const y=active.find(z=>z.id==='e');
   return {los,weit:Math.hypot(start[0]-soll[1],start[1]-soll[2]),rest:Math.hypot(wo(a)[0]-soll[1],wo(a)[1]-soll[2]),hoch:pxY(a._size)*a._depth-heightAt(soll[2])*soll[3],sinn:a._sign===soll[4],zone:Math.max(...zone.map((v,i)=>Math.abs(v-[y.x,y.y,y.h][i])))}},raum);
  gilt(r.los&&r.weit>20,`${raum}: Ester kommt nicht herein (${r.weit|0})`);gilt(r.rest<.5&&Math.abs(r.hoch)<.5&&r.sinn,`${raum}: falscher Platz ${JSON.stringify(r)}`);gilt(r.zone<.2,`${raum}: unterwegs nicht dort ansprechbar, wo sie ankommt (${r.zone})`);
  gilt(new Set((await sie()).filter(x=>/geht-|kommt-/.test(x))).size>2,`${raum}: Sie gleitet, ${(await sie()).join()}`);gilt(/^couple /.test(await steht()),`${raum}: steht danach nicht ruhig`)
 }
 // Alle acht Richtungen: die richtige Tafel, nach links gespiegelt
 await sp.raum(4,'truck',60);
 const richtung=await p.evaluate(async()=>{const a=roomActors.e,aus=[];for(const [x,y,soll,sinn] of [[90,0,'geht-seite ',1],[-90,0,'geht-seite ',-1],[0,60,'kommt-und-geht 0',0],[0,-60,'kommt-und-geht 1',0],[60,40,'geht-schraeg 0',1],[-60,40,'geht-schraeg 0',-1],[60,-40,'geht-schraeg 1',1],[-60,-40,'geht-schraeg 1',-1]]){hers.length=ortung.length=0;const m=[520,330];await geht(a,[m[0]+x/2,m[1]+y/2],{von:[m[0]-x/2,m[1]-y/2]});const g=hers.slice(1,-2),o=ortung.slice(1,-2);aus.push(g.length&&g.every(e=>e.startsWith('ester-'+soll))&&(!sinn||o.at(-1)[1]===sinn)?'':[x,y,g[0],o.at(-1)].join('/'))}return aus.filter(Boolean)});
 gilt(!richtung.length,'Ester, Richtungen: '+richtung.join(' | '));
 // Aus dem Saal in die Restaurierung: Sie geht hinaus, und danach ist der Platz frei
 await sp.raum(1,'museum',50,{greeting:1,file:1,projector:1});await p.evaluate(()=>{f.eBook=true;mode='busy';hers.length=0;window._e=esterAb()});await p.waitForTimeout(500);
 gilt(await p.evaluate(()=>!!roomActors.e?._gang&&!roomActors.e.style.opacity),'Saal: Sie verschwindet, statt zu gehen');await p.evaluate(()=>window._e);gilt(await p.evaluate(()=>!roomActors.e&&!!roomActors.j)&&(await sie()).some(x=>x.startsWith('ester-')),'Saal: Sie ist noch da');
 // Durch die Archivtür kommt Jakov dorthin, wo sie hinausgeht: Erst tritt er in den Raum, dann geht sie, und keiner durch den anderen
 await sp.raum(1,'archive',50,{greeting:1,file:1,projector:1});await p.evaluate(()=>{window._n=1e9;const alt=alignActor;alignActor=function(a,x,y,h){alt(a,x,y,h);if(a.dataset.person==='e'&&a._gang&&roomActors.j)_n=Math.min(_n,Math.hypot(pxX(s.x)-x,1.52*(pxY(s.y)-y))/h)};window._m=go('museum',16,1)});
 for(let i=0;i<200&&await p.evaluate(()=>!!roomActors.e);i++){await p.evaluate(()=>advancer?.());await p.waitForTimeout(60)}
 await p.evaluate(()=>window._m);const abstand=await p.evaluate(()=>_n);gilt(abstand>.2&&abstand<9,'Saal: Sie geht durch Jakov hindurch, Abstand '+abstand.toFixed(2));
 // Am Kai kommt sie nur aus der Pension, wenn beide dort waren
 const kai=await p.evaluate(()=>['inn','cafesplit','riva1','truck'].map(r=>{s.ch=5;f={};s.flags=f;s.room=r;place('quay',50,1);return roomActors.e?._gang?Math.round(wo(roomActors.e)[0]/100):0}));gilt(kai.join()==='2,3,8,0','Kai: '+kai);
 // Restaurierung: Sie liest im Ausgabebuch, blättert, und gibt später die Platte her
 await sp.raum(1,'lab',50,{greeting:1,file:1,eBook:1});gilt(await steht()==='ester-sucht-und-wechselt 384,0','Restaurierung: Sie liest nicht, sondern '+await steht());
 await leer();gilt(await p.evaluate(async()=>{const a=roomActors.e,g=gestenVon(a);geste(a,{...g[0],folge:g[0].folge.map(([i])=>[i,.03])});await new Promise(r=>setTimeout(r,500));return g.length===3&&!a._geste&&a._feld[1].slice(2,4).join()==='384,0'}),'Restaurierung: Blättern endet nicht im Buch');
 await p.evaluate(()=>{window._t=say('e|Zwölfter September.')});gilt((await steht()).startsWith('ester-sucht-und-wechselt 1152'),'Restaurierung: Beim Reden ist das Buch weg');await p.evaluate(()=>{advancer();return window._t});
 await sp.raum(1,'lab',50,{greeting:1,file:1,eBook:1,toldEarly:1,unlocked:1});gilt((await steht()).startsWith('couple'),'Restaurierung: Nach dem Geständnis liest sie weiter');await leer();await p.evaluate(()=>esterGibt());gilt((await sie()).join()==='ester-greift 00,ester-greift 01,ester-greift 02,ester-greift 03,couple 10','Geben: '+(await sie()).join());
 // Ruhebewegungen von Anfang bis Ende, verkürzt
 await sp.raum(4,'truck',60);
 const ruhe=await p.evaluate(async()=>{const a=roomActors.e,aus=[];pose(a,0);const feld=a._feld.join();for(const g of gesten['couple 0 543'].filter(g=>g.folge)){if(!g.wenn())aus.push(g.name+' gesperrt');hers.length=0;geste(a,{...g,folge:g.folge.map(([i])=>[i,.03])});await new Promise(r=>setTimeout(r,500));const soll=new Set(g.folge.map(e=>e[0])).size,ist=new Set(hers.filter(e=>e.startsWith('ester-'))).size;aus.push(soll===ist&&!a._geste&&a._feld.join()===feld?'':g.name+` ${ist}/${soll}`)}return aus});
 gilt(ruhe.length===7&&ruhe.every(x=>!x),'Ester, Ruhe: '+ruhe);
 // Wer sie anspricht, während sie noch geht, unterbricht den Gang nicht. Ein neuer Raum schon.
 await p.evaluate(()=>{s.room='';place('truck',50,1);idle();window._g=roomActors.e._gang;window._t=say('e|Da bist du ja.')});gilt(await p.evaluate(()=>!!roomActors.e._gang&&roomActors.e._feld[0].startsWith('ester-')),'Reden hält sie an');
 await p.waitForFunction(()=>!roomActors.e._gang,null,{timeout:12000});gilt(await p.evaluate(()=>mode==='dlg'&&Math.sign(s.x-parseFloat(roomActors.e.style.left))===roomActors.e._sign),'Nach dem Gang sieht sie Jakov nicht an');
 await p.evaluate(()=>{advancer();s.room='';place('truck',50,1);const a=roomActors.e;window._r=geht(a,[700,420]).then(()=>'fertig');place('kontor',50,1)});gilt(await p.evaluate(()=>Promise.race([window._r,new Promise(r=>setTimeout(()=>r('hängt'),3000))]))==='fertig','Ein Raumwechsel lässt den Gang hängen');
 gilt(!sp.fehler.length,sp.fehler.join(' | '));await sp.context.close();
 // Mit schnellem Schritt rennt sie, im Hof schleicht sie mit, 1937 bleibt sie jung, ohne Animationen steht sie sofort da
 sp=await sitzung({fast:true});p=sp.page;await merke();await sp.raum(4,'truck',60);await leer();await p.evaluate(()=>geht(roomActors.e,[640,400],{von:[300,400]}));gilt(new Set((await p.evaluate(()=>hers)).filter(x=>x.startsWith('ester-rennt'))).size>5,'Schnell: Ester rennt nicht');
 await p.evaluate(()=>{settings.ruhig=true;hers.length=0;window._h=hofBeiNacht([['Waagtisch',172,474],['Kisten',268,362],['Siebzehner',640,392]],()=>'Da war doch was.')});gilt(await p.evaluate(()=>hers.at(-1)==='ester-schleicht 02'),'Hof: Ester hockt nicht');
 for(let i=0;i<2;i++){await p.waitForFunction(()=>eile.frei,null,{timeout:20000});await p.keyboard.press(' ');await p.waitForTimeout(1100)}
 await p.waitForFunction(()=>mode!=='eile');gilt(new Set((await sie()).filter(x=>x.startsWith('ester-schleicht 1'))).size>2&&(await steht()).startsWith('couple'),'Hof, Ester: '+(await sie()).join());
 await sp.raum(6,'grabung',50,{});gilt(await p.evaluate(()=>!kannEster('geht')&&!roomActors.e._feld[0].startsWith('ester-')),'1937 trägt sie die Jacke von 1941');
 gilt(!sp.fehler.length,sp.fehler.join(' | '));await sp.context.close();
 sp=await sitzung({motion:false});p=sp.page;await merke();await sp.raum(5,'quay',50,{});await p.evaluate(()=>{s.room='';place('inn',16,1)});gilt(await p.evaluate(()=>!roomActors.e._gang&&!hers.some(x=>x.startsWith('ester-'))),'Animationen sind aus, und sie geht trotzdem');await sp.context.close()
}
await Promise.all([handgriffe(),wege(),ester()]);await browser.close();
console.log(befunde.length?befunde.map(x=>'✗ '+x).join('\n'):`Alle ${geprueft} Prüfungen bestanden.`);process.exit(befunde.length?1:0);
