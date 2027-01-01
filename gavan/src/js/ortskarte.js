/* Ortskarte für das ganze Spiel. Jakovs Karte liegt unter der Lampe, und er arbeitet darauf mit
   Rotstift. Welches Blatt aufliegt, sagt kartenblatt():

   Kapitel I        Lageplan des Landesmuseums auf dem Stadtplan. Man tippt in den Raum.
   Kapitel II, III  der Stadtplan selbst, die Orte stehen als Zeichen in den Gassen
   Kapitel IV, V    Jakovs Skizzen von Mostar und Split         ┐
   Kapitel VI–VIII  die Wanderskizze, die mit jeder Nacht wächst ├ ortsblaetter.js
   Gavans Höfe      der Plan, den er drinnen zeichnet           ┘

   Zeigt man auf einen Ort, wandert das Licht dorthin, und ein roter Strich wächst von „Hier
   bist du“ bis zur Tür. Gemalt sind die Landkarte (karte), der Stadtplan (karte-sarajevo) und das
   Papier (plan-blatt). Tintenstriche, Zeichen und Rotstift sind SVG, damit sie zum Spielstand
   passen. Kein Canvas. Gibt es zu einem Blatt ein gemaltes Bild (plan-museum, plan-mostar,
   plan-split), ersetzt es die Striche, die Schrift bleibt.

   travel() öffnet die Karte. routeSet, coordinates, lockedPlace und travelLabel für Sarajevo
   stehen wie bisher in kapitel/sarajevo.js. Das Aussehen steht in css/ortskarte.css. */

/* ── Der Stadtplan, Maße auf dem Gemälde von 960 × 540 ─────────────────────────────────────
   strasse: die lange Gasse über dem Fluss, auf ihr laufen alle Wege zusammen.
   at: Zeichen · weg: von der Tür bis auf die Gasse, der letzte Punkt liegt auf ihr
   wort: wo der Name steht · bild: Tintenzeichnung in einem Feld von 24 × 24 */
const stadtplan={
 strasse:[[100,357],[160,352],[200,342],[250,329],[300,314],[350,297],[400,284],[420,276],[460,269],[500,263],[523,260],[580,254],[620,249],[665,245],[700,243],[740,241],[780,244]],
 orte:{
  cafe:{at:[590,337],weg:[[590,337],[587,305],[581,278],[578,254]],wort:'unten',bild:'M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.4 2.4 0 0 1 0 5h-2M3 21h14M8 6c-1-1 1-2 0-3M12 6c-1-1 1-2 0-3'},
  bazaar:{at:[702,222],weg:[[702,222],[701,243]],wort:'oben',bild:'M5 8h9l4-2v7l-4-2H5zM9 11l-2 10h4l1-10'},
  studio:{at:[517,196],weg:[[517,196],[519,228],[523,260]],wort:'oben',bild:'M3 8h4l2-3h6l2 3h4v11H3zM12 10a3.6 3.6 0 1 0 .01 0M18 10.5h1'},
  print:{at:[440,226],weg:[[440,226],[441,252],[444,272]],wort:'oben',bild:'M5 20V4h14v16M3 20h18M12 4v6M7 10h10v3H7zM6 16h12'},
  post:{at:[506,297],weg:[[506,297],[515,288],[519,261]],wort:'unten',bild:'M3 6h18v13H3zM3 7l9 7 9-7M3 19l6.5-7M21 19l-6.5-7'},
  station:{at:[157,334],weg:[[157,334],[161,352]],wort:'oben innen',bild:'M4 15V9h9V5h6v10zM7 9V6M4 15h15M7 18.5a1.8 1.8 0 1 0 .01 0M15 18.5a1.8 1.8 0 1 0 .01 0M2 22h20'}
 }
};
/* ── Der Lageplan, Maße auf dem Blatt von 1000 × 678 ─────────────────────────────────────── */
const lageplan={
 orte:{   // raum: Tippfläche · weg: von Jakovs Platz im Raum bis in den Garten
  museum:{raum:[250,105,500,140],weg:[[500,224],[499,282]]},
  archive:{raum:[48,275,252,245],weg:[[270,336],[352,339]]},
  court:{raum:[330,275,340,245],weg:[[500,345]]},
  lab:{raum:[700,275,252,245],weg:[[730,336],[648,339]]}
 }
};
const kopfzeile={
 1:['25. März 1941','Über der Stadt noch Gewitter, im Garten schon Sonne'],
 2:['25. März 1941, am Nachmittag','Baščaršija'],
 3:['In der Nacht zum 26. März 1941','Von der Abendpost bis zum ersten Zug']
};
const ortsname=k=>k==='museum'?'Vortragssaal':k==='archive'?'Fotoarchiv':rooms[k][1];

/* Weg von a nach b als Liste von Punkten. In der Stadt geht es über die Gasse, im Museum durch
   den Garten. Wer von Haus zu Haus quer hindurchgeht, macht einen Bogen um den Brunnen. */
function gassenweg(blatt,a,b){
 const [p,q]=[a,b].map(k=>blatt.orte[k].weg),[x,y]=[p.at(-1)[0],q.at(-1)[0]];
 const dazwischen=blatt.strasse.filter(([m])=>m>Math.min(x,y)+6&&m<Math.max(x,y)-6);
 return [...p,...(x<y?dazwischen:dazwischen.reverse()),...[...q].reverse()]
}
function gartenweg(a,b){
 const [p,q]=[a,b].map(k=>lageplan.orte[k].weg),quer=![a,b].includes('museum')&&![a,b].includes('court');
 return [...p,...(quer?[[500,300]]:[]),...[...q].reverse()]
}
/* Welche Karte gehört hierher? Nichts im Auftakt, in der Rückblende, bei David und im Epilog.
   orte: alles, was auf dem Blatt stehen kann · zeigt: was heute darauf steht · hier: wo Jakov ist
   zeile, zu: Unterzeile und Sperre eines Orts · weg: Punkte von a nach b · geh: wie man hinkommt
   blatt: das Papier obenauf, grund: was darunterliegt · ring: wo die Gegend darauf liegt */
function kartenblatt(){
 if(!s||f.epi||ich()!=='j')return null;
 if(!inSarajevo())return ortsblatt();
 const haus=s.ch===1,plan=haus?lageplan:stadtplan;
 return {ort:'Sarajevo',kopf:kopfzeile[s.ch],licht:['','mittag','nachmittag','nacht'][s.ch],orte:plan.orte,zeigt:routeSet[s.ch],hier:s.room,
  name:ortsname,zeile:travelLabel,zu:lockedPlace,weg:haus?gartenweg:(a,b)=>gassenweg(stadtplan,a,b),geh:k=>go(k,...coordinates[k]),
  ...(haus?{blatt:{bild:'plan-museum',zeichne:zeichneLageplan,sonne:true},wolken:true,ring:[187,340,32,19]}:{
   // Der Weg aus den Kapiteln davor liegt noch als Punktlinie auf dem Blatt (reise.js).
   frueher:[[],['kai'],['kai','gasse']][s.ch-1].flatMap(w=>wege[w].map(t=>geschwungen(t.map(p=>blaetter.stadt.ort(typeof p==='string'?stationen[p].slice(1):p)))))})}
}

/* Der Lageplan in Tinte. Jeder Strich ist ein wenig schief, aber immer gleich: Der Würfel hat
   eine feste Zahl, sonst zitterte der Plan bei jedem Öffnen anders. */
function feder(n){
 const zufall=m=>((n=n*16807%2147483647)/2147483647-.5)*2*m,z=v=>v.toFixed(1);
 const strich=(x,y,u,v,w=1)=>`M${z(x+zufall(w))} ${z(y+zufall(w))}Q${z((x+u)/2+zufall(w*1.6))} ${z((y+v)/2+zufall(w*1.6))} ${z(u+zufall(w))} ${z(v+zufall(w))}`;
 const kasten=(x,y,b,h,w=.8)=>strich(x,y,x+b,y,w)+strich(x+b,y,x+b,y+h,w)+strich(x+b,y+h,x,y+h,w)+strich(x,y+h,x,y,w);
 /* Mauern: ein Haus mit einer Lücke, wo die Tür ist. tuer: [Seite, von, bis] */
 const haus=(x,y,b,h,tuer=[])=>[['o',x,y,x+b,y],['r',x+b,y,x+b,y+h],['u',x,y+h,x+b,y+h],['l',x,y,x,y+h]].map(([seite,a,c,d,e])=>{
  const [wo,von,bis]=tuer;if(seite!==wo)return strich(a-2,c,d+2,e);
  return 'ou'.includes(seite)?strich(a-2,c,von,c)+strich(bis,c,d+2,c):strich(a,c-2,a,von)+strich(a,bis,a,e+2)}).join('');
 const baum=(x,y,r)=>{let d='';for(let i=0;i<9;i++){const w=i/9*6.283,v=(i+1)/9*6.283;d+=`${i?'':`M${z(x+r*Math.cos(w))} ${z(y+r*Math.sin(w))}`}A${z(r*.42)} ${z(r*.42)} 0 0 1 ${z(x+r*Math.cos(v)+zufall(1))} ${z(y+r*Math.sin(v)+zufall(1))}`}return d+`M${x-2} ${y}l4 0`};
 return {zufall,z,strich,kasten,haus,baum}
}
/* Jedes Blatt wird einmal gezeichnet und dann behalten. Die letzte Gruppe ist die Schrift, sie
   bleibt auch dann stehen, wenn das Blatt einmal gemalt ist. */
const gezeichnet={},tusche=(name,bau)=>nurSchrift=>{const d=gezeichnet[name]??=bau();return nurSchrift?d.slice(d.lastIndexOf('<g class="tinte">')):d};
const zeichneLageplan=tusche('museum',()=>{
 const {zufall,z,strich,kasten,haus,baum}=feder(41);
 // Achtzig Klappstühle, zehn in der Reihe. Vorn steht die Leinwand.
 let stuehle='';for(let r=0;r<8;r++)for(let p=0;p<10;p++)stuehle+=`M${z(306+p*14.4+zufall(.9))} ${z(126+r*14+zufall(.9))}v7.6h-5.4`;
 // Karteischränke mit Buchstaben, links im Archiv.
 let schraenke='',buchstaben='';for(let i=0;i<5;i++){schraenke+=kasten(64+i*38,288,33,22);buchstaben+=`<text x="${80.5+i*38}" y="304">${'ABCDE'[i]}</text>`}
 for(let i=0;i<5;i++)schraenke+=kasten(64+i*45,484,40,21)+strich(84+i*45,484,84+i*45,505,.5);
 // Werkstatt: Regal, Werkbank mit Schraubstock, Schalen.
 let werkbank=kasten(748,288,190,18)+kasten(714,478,224,28);for(let i=0;i<8;i++)werkbank+=strich(769+i*21,288,769+i*21,306,.5);
 for(const [x,y,r] of [[738,492,9],[762,491,5.5],[786,493,8]])werkbank+=`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
 werkbank+=kasten(838,484,30,16)+strich(853,478,853,506,.5)+kasten(884,483,40,17);
 // Garten: Wege, Beete, Brunnen in der Mitte.
 const wege=strich(318,328,456,333)+strich(318,348,456,354)+strich(544,333,682,328)+strich(544,354,682,348)+strich(489,275,489,300)+strich(511,275,511,300)+strich(489,505,489,520)+strich(511,505,511,520);
 let beete='';for(const [x,y] of [[404,300],[430,294],[570,294],[596,300],[424,510],[452,514],[548,514],[576,510]])beete+=`M${x} ${y}q3-7 0-11m0 11q7-4 10-9m-10 9q-7-4-10-9`;
 // Terrassen verbinden die Häuser an den vier Ecken.
 const terrassen=[[250,150,164,150,164,275],[250,172,186,172,186,275],[750,150,836,150,836,275],[750,172,814,172,814,275],[222,520,222,606,290,606],[244,520,244,584,290,584],[778,520,778,606,710,606],[756,520,756,584,710,584]].map(([a,b,c,d,e,f])=>strich(a,b,c,d)+strich(c,d,e,f)).join('');
 // Schraffur: Dieses Haus bleibt heute zu.
 let zu='';for(let i=0;i<25;i++)zu+=strich(300+i*16,622,314+i*16,560,.8);
 const strasse=strich(40,48,962,44)+strich(40,70,440,68)+strich(560,67,962,66)+strich(452,69,452,104)+strich(548,68,548,104)+[0,1,2].map(i=>strich(460,80+i*8,540,80+i*8,.5)).join('');
 return `<g class="tinte"><path class="duenn" d="${strasse+terrassen+wege+beete+zu}"/><path class="duenn" d="${stuehle+schraenke+werkbank}"/>
  <path class="mittel" d="${strich(272,122,272,230)}${[[358,302,18],[642,302,17],[351,496,16],[649,496,16]].map(b=>baum(...b)).join('')}"/>
  <path class="mauer" d="${haus(250,105,500,140,['u',482,518])}${haus(48,275,252,245,['r',318,354])}${haus(700,275,252,245,['l',318,354])}${haus(290,552,420,78)}"/>
  <path class="wasser" d="M526 362C556 388 584 372 612 388S650 398 676 392"/><g class="brunnen"><circle cx="500" cy="345" r="33"/><circle cx="500" cy="345" r="24"/><circle cx="500" cy="345" r="6"/></g></g>
  <g class="tinte"><path class="duenn" d="${kasten(770,617,26,17)}${[0,1,2].map(i=>strich(772+i*8,633,779+i*8,618,.6)).join('')}"/><g class="buchstaben">${buchstaben}</g><text class="legende" x="806" y="631">geschlossen</text>
  <text class="blattname" x="62" y="592">Landes-</text><text class="blattname" x="62" y="627">museum</text></g>`
});

/* Jakovs Kreis um einen Ort: zweimal herum und nicht ganz rund. */
const kringel=(x,y,a,b)=>`M${x-a} ${y+b*.2}C${x-a*1.06} ${y-b*.9} ${x-a*.3} ${y-b*1.12} ${x+a*.3} ${y-b}S${x+a*1.1} ${y-b*.2} ${x+a*.96} ${y+b*.3}S${x+a*.1} ${y+b*1.1} ${x-a*.5} ${y+b*.92}S${x-a*1.14} ${y+b*.1} ${x-a*.86} ${y-b*.5}S${x+a*.1} ${y-b*1.16} ${x+a*.72} ${y-b*.74}`;

function travel(){
 const auf=kartenblatt();if(!auf)return;
 const {orte:plan,hier,blatt:bogen}=auf,still=!settings.motion,gemalt=bogen&&gibt(bogen.bild),land=auf.grund&&blaetter.land;
 lock();mode='panel';panelClose=idle;sound('map');selected='';
 const masse=bogen?[1000,678]:[960,540],pz=(v,i)=>(v/masse[i]*100).toFixed(2)+'%';
 const knopf=k=>{
  const zu=auf.zu(k),da=k===hier,o=plan[k],r=o.raum;
  const stelle=r?`left:${pz(r[0],0)};top:${pz(r[1],1)};width:${pz(r[2],0)};height:${pz(r[3],1)}`:`left:${pz(o.at[0],0)};top:${pz(o.at[1],1)}`;
  return `<button data-to="${k}" class="ort ${r?'raum':'zeichen '+o.wort}${da?' hier':''}${!da&&auf.war?.(k)?' war':''}" style="${stelle}"${zu&&!da?' disabled':''}${da?' aria-current="location"':''}>${r?'':`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${o.bild}"/></svg>`}<span><b>${auf.name(k)}</b><small>${da?'Hier bist du':(zu||auf.zeile(k)).replace(' ·','\u00a0·')}</small></span></button>`
 };
 /* Rotstift: der Weg zum gewählten Ort und der Punkt, an dem Jakov steht. */
 const stand=plan[hier]?.weg[0],raeume=!!plan[hier]?.raum,rot=`<g class="rotstift"><g class="gang"></g>${stand?`<circle cx="${stand[0]}" cy="${stand[1]}" r="${raeume?8:5}"/><path d="${kringel(stand[0],stand[1],...(raeume?[20,15]:bogen?[41,32]:[27,21]))}"/>`:''}</g>`;
 const frueher=(auf.frueher||[]).map(d=>`<path class="frueher" d="${d}"/>`).join(''),[rx,ry,ra,rb]=auf.ring||[];
 const knoten=auf.zeigt.map(knopf).join('');
 el('panel',`<section class="ortskarte ${auf.licht}" tabindex="-1" role="dialog" aria-label="Orte: ${auf.ort}">
  <div class="stadtblatt">${land?'<i class="landkarte"></i>':'<i class="haelfte links"></i><i class="haelfte rechts"></i>'}
   <svg viewBox="0 0 960 540" aria-hidden="true">${bogen?'':frueher+rot}</svg>${auf.wolken?'<i class="wolken"></i>':''}</div>
  <i class="lampe"></i>${rx?`<div class="stadtblatt"><svg viewBox="0 0 960 540" aria-hidden="true"><g class="rotstift"><path d="${kringel(rx,ry,ra,rb)}"/><path d="M${rx+ra} ${ry-rb*.55}C${rx+75} ${ry-24} ${rx+153} ${ry-26} 470 ${ry-14}"/></g></svg></div>`:''}
  ${bogen?`<div class="lageplan"><i class="papier"></i><svg viewBox="0 0 1000 678" aria-hidden="true">${bogen.sonne?'<defs><radialGradient id="gartensonne"><stop offset="0" stop-color="#ffd978" stop-opacity=".62"/><stop offset="1" stop-color="#ffd978" stop-opacity="0"/></radialGradient></defs><ellipse cx="500" cy="396" rx="250" ry="150" fill="url(#gartensonne)"/>':''}${bogen.zeichne(gemalt)}${frueher}${rot}</svg>${knoten}</div>`:`<div class="stadtblatt orte">${knoten}</div>`}
  <header><p>${auf.ort} · Kapitel ${roman[s.ch]}</p><h2>${chapterNames[s.ch]}</h2></header>
  <footer><b>${auf.kopf[0]}</b><span>${auf.kopf[1]}</span></footer>
  <button class="x" aria-label="Schließen">×</button></section>`);
 const karte=one('.ortskarte'),lampe=one('.lampe'),gang=one('.gang'),knoepfe=all('.ort');
 for(const h of all('.haelfte'))h.style.backgroundImage=`url("${art('karte-sarajevo')}")`;
 if(land){
  // Die Landkarte liegt so, dass der Ort genau im roten Ring steht.
  const [mx,my]=land.ort(auf.grund.mitte),k=auf.grund.zoom,l=one('.landkarte').style,lage=(m,r,voll)=>lim((m-r/k)/(voll*(1-1/k))*100,0,100).toFixed(2)+'%';
  l.backgroundImage=`url("${art('karte')}")`;l.backgroundSize=k*100+'% '+k*100+'%';l.backgroundPosition=`${lage(mx,rx,960)} ${lage(my,ry,540)}`
 }
 if(bogen)one('.lageplan .papier').style.backgroundImage=`url("${art(gemalt?bogen.bild:'plan-blatt')}")`;

 /* Die Lampe ist ein einziger großer Verlauf. Verschoben wird nur er, nicht neu gezeichnet. */
 const leuchte=k=>{const b=knoepfe.find(b=>b.dataset.to===k)||knoepfe[0],r=b.getBoundingClientRect(),g=karte.getBoundingClientRect();
  lampe.style.transform=`translate(${((r.left+r.width/2-g.left)/g.width*50-25).toFixed(2)}%,${((r.top+r.height/2-g.top)/g.height*50-25).toFixed(2)}%)`};
 let ziel='';
 const zeige=k=>{
  if(ziel===k||karte.classList.contains('geht'))return;ziel=k;leuchte(k||hier);
  knoepfe.forEach(b=>b.classList.toggle('nah',b.dataset.to===k));
  // Ein Strich, der vorn und hinten ausläuft, und einer darunter, der ihm etwas Breite gibt.
  const d=k&&k!==hier&&plan[hier]?geschwungen(auf.weg(hier,k)):'';
  gang.innerHTML=d&&`<path class="breit" pathLength="1" d="${d}"/><path pathLength="1" d="${d}"/>`
 };
 knoepfe.forEach(b=>{
  const k=b.dataset.to;if(b.disabled)return;
  b.onpointerenter=e=>e.pointerType==='mouse'&&zeige(k);b.onpointerleave=e=>e.pointerType==='mouse'&&zeige('');
  b.onfocus=()=>b.matches(':focus-visible')&&zeige(k);b.onblur=()=>zeige('');
  b.onclick=async()=>{
   if(mode!=='panel')return;if(k===hier)return idle();
   /* Mit dem Finger gibt es kein Zeigen: Der Strich wächst erst beim Tippen, dann geht Jakov los. */
   const schon=ziel===k;zeige(k);mode='busy';panelClose=null;karte.classList.add('geht');b.classList.add('gewaehlt');
   await new Promise(r=>setTimeout(r,still?0:schon?260:560));
   lock();await auf.geh(k);idle()
  }
 });
 one('.ortskarte .x').onclick=()=>panelClose?.();
 /* Pfeile gehen von Ort zu Ort, M faltet die Karte wieder zusammen. Escape regelt menue.js. */
 karte.onkeydown=e=>{
  if(mode!=='panel'||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key.toLowerCase()==='m'){e.stopPropagation();return idle()}
  const r={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!r)return;e.preventDefault();
  const frei=knoepfe.filter(b=>!b.disabled),i=frei.indexOf(document.activeElement);frei[i<0?(r>0?0:frei.length-1):(i+r+frei.length)%frei.length].focus()
 };
 leuchte(hier);lampe.getBoundingClientRect();karte.classList.add('offen');karte.focus({preventScroll:true})
}
