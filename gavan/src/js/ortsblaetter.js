/* Die Blätter ab Kapitel IV. Jakov zeichnet sie selbst, auf dem Papier, das er noch hat, und legt
   sie auf die Landkarte. Ein roter Ring zeigt, wo die Gegend darauf liegt.

   Mostar, Split   Skizzen der Stadt. Wer auf einen Ort tippt, geht hin, wie in Sarajevo.
   Wanderskizze    Roško Polje, die drei Höfe, der See. Gezeichnet ist nur, wo er schon war.
                   Zurück geht es nicht, deshalb ist hier nichts auszuwählen.
   Gavans Höfe     entsteht drinnen, Raum für Raum

   Maßstab haben die Skizzen keinen, und einen Nordpfeil auch nicht: Jakov war unterwegs. Türen
   und Schlösser gelten wie im Raum selbst (mostar.js, split.js). Alle Maße auf 1000 × 678. */
'use strict';
const punkte=p=>p.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L');
/* Was über Linien und Kästen hinausgeht: Dächer von oben, Ufer, Berge, Palmen. */
function stadtfeder(zahl){
 const fe=feder(zahl),{zufall,z,strich}=fe;
 const dach=(x,y,b,h,grad=0)=>{
  const c=Math.cos(grad/57.3),n=Math.sin(grad/57.3),pt=(u,v)=>[x+u*c-v*n+zufall(.7),y+u*n+v*c+zufall(.7)],e=(b>h?[[-b/2,0],[b/2,0]]:[[0,-h/2],[0,h/2]]).map(p=>pt(...p));
  return `M${punkte([pt(-b/2,-h/2),pt(b/2,-h/2),pt(b/2,h/2),pt(-b/2,h/2)])}ZM${punkte(e)}`
 };
 /* Häuser entlang einer Gasse. frei: Rechtecke, in denen Namen, Zeichen und Wege stehen. */
 const haeuser=(zeilen,frei)=>zeilen.map(([x,y,u,v,n,g=25])=>{
  const grad=Math.atan2(v-y,u-x)*57.3,bauch=zufall(9);let d='';
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,a=x+(u-x)*t+zufall(4),b=y+(v-y)*t+bauch*Math.sin(t*3.14)+zufall(5),br=g*(1.02+zufall(.3)),ho=g*(.74+zufall(.2)),dreh=grad+bauch*Math.cos(t*3.14)+zufall(9),luecke=zufall(1)>.84,quer=zufall(1)>.5;
   if(luecke||frei.some(([l,o,r,m])=>a>l-g*.5&&a<r+g*.5&&b>o-g*.4&&b<m+g*.4))continue;
   d+=dach(a,b,br,ho,dreh)+(quer?dach(a+br*.2,b+ho*.72,g*.46,g*.7,dreh):'')
  }
  return d}).join('');
 /* Kurze Striche quer zu einer Linie: eine Böschung oder ein Felsrand. */
 const boeschung=(p,lang,seite=1,dicht=9)=>{let d='';for(let i=1;i<p.length;i++){const [[a,b],[c,e]]=[p[i-1],p[i]],l=Math.hypot(c-a,e-b),n=Math.max(1,Math.round(l/dicht));
  for(let j=0;j<n;j++){const t=(j+.5)/n,x=a+(c-a)*t,y=b+(e-b)*t,w=lang*(1+zufall(.35));d+=`M${z(x)} ${z(y)}l${z(-(e-b)/l*w*seite+zufall(1.5))} ${z((c-a)/l*w*seite+zufall(1.5))}`}}return d};
 const berg=(x,y,g)=>{let d=`M${z(x-g)} ${z(y)}Q${z(x-g*.5)} ${z(y-g*.3)} ${z(x-g*.14)} ${z(y-g*.84)}L${z(x+zufall(3))} ${z(y-g*.96)}L${z(x+g*.3)} ${z(y-g*.52)}Q${z(x+g*.66)} ${z(y-g*.2)} ${z(x+g)} ${z(y)}`;
  for(let i=0;i<6;i++)d+=strich(x+g*(.03+i*.13),y-g*(.86-i*.145),x+g*(.15+i*.13),y-g*(.56-i*.1),1.4);return d+strich(x-g*.1,y-g*.66,x-g*.3,y-g*.3,1.4)};
 const palme=(x,y,h=26)=>{let d=`M${z(x)} ${z(y)}q2 ${z(-h*.5)} ${z(zufall(3))} ${z(-h)}`;for(const [u,v] of [[-12,-3],[-9,6],[0,-9],[9,6],[12,-3]])d+=`M${z(x)} ${z(y-h)}q${z(u*.5)} ${z(v-6)} ${u} ${v+2}`;return d};
 const wellen=liste=>liste.map(([x,y,n=3])=>`M${x} ${y}`+'q7-6 14 0'.repeat(n)).join('');
 return {...fe,dach,haeuser,boeschung,berg,palme,wellen}
}
/* Ein Band zwischen zwei Ufern. */
const band=(links,rechts)=>geschwungen(links)+geschwungen([...rechts].reverse()).replace('M','L')+'Z';

/* ── Mostar: links die Neretva, auf unserem Ufer alles, was Niko gehört ─────────────────── */
const zeichneMostar=tusche('mostar',()=>{
 const {z,strich,kasten,dach,haeuser,boeschung,wellen}=stadtfeder(27);
 const mitte=[[322,28],[300,120],[264,236],[280,360],[246,500],[262,650]],l=mitte.map(([x,y],i)=>[x-44-i%2*6,y]),r=mitte.map(([x,y],i)=>[x+44+i%3*4,y]);
 // Hier bleibt Platz für Namen, Zeichen, Wege und den Hof.
 const frei=[[376,150,606,300],[545,52,768,190],[500,290,940,650],[30,566,210,650],[150,170,392,300],[690,300,940,400]];
 const gassen=haeuser([[392,64,512,50,5],[388,108,500,98,4],[748,74,950,52,8],[744,118,946,98,8],[632,214,946,168,12],[640,262,950,222,11],[660,300,950,268,10],[384,372,486,362,4],[372,420,486,414,4],[366,472,490,470,5],[358,528,484,530,4],
  [60,60,250,46,7],[56,96,246,84,7],[52,148,222,136,6],[50,352,210,360,6],[52,392,214,402,6],[50,448,190,456,5],[54,488,186,498,5],[56,534,182,540,5]],frei);
 // Zwei Minarette am anderen Ufer. Von dort hört man es singen.
 const minarett=(x,y)=>`M${x-4} ${y}V${y-58}h8V${y}M${x-7} ${y-58}h14M${x-4} ${y-58}L${x} ${y-80}L${x+4} ${y-58}M${x+12} ${y}v-20q16-20 32 0v20z`;
 const turm=(x,y)=>`M${x} ${y}V${y-58}h34V${y}ZM${x-5} ${y-58}L${x+17} ${y-80}L${x+39} ${y-58}ZM${x+13} ${y-38}v-9h7v9z`;
 let treppe='';for(let i=0;i<9;i++)treppe+=strich(500+i*6,322+i*9,520+i*6,313+i*9,.6);
 // Der Hof: Mauer, Dach auf Pfosten, drei Wagen, Kisten, der Kahn am Poller.
 const wagen=x=>kasten(x,520,30,58)+kasten(x+3,580,24,17)+strich(x+3,586,x+27,586,.5)+[533,548,563].map(y=>strich(x,y,x+30,y,.6)).join('');
 const pfosten=[700,742,784,826,868].map(x=>`M${x} 462a4 4 0 1 0 .1 0`).join('');
 return `<g class="tinte"><path class="band" d="${band(l,r)}"/><path class="ufer" d="${geschwungen(l)}${geschwungen(r)}"/><path class="welle" d="${wellen([[300,90],[276,172],[262,330,2],[240,420],[262,466,2],[226,552],[250,606]])}"/>
  <path class="duenn" d="${boeschung(l,13,1)}${boeschung(r,13,-1)}"/><path class="dach" d="${gassen}"/><path class="duenn" d="${minarett(92,300)}${minarett(60,232)}"/>
  <path class="stein" d="M192 246Q264 190 342 246V266H326Q264 208 208 266H192Z${turm(160,268)}${turm(340,268)}"/>
  <path class="duenn" d="${treppe}${strich(496,312,554,402)}${strich(516,302,574,390)}"/>
  <path class="mauer fein" d="${strich(566,404,690,404)}${strich(918,404,918,634)}${strich(918,634,520,634)}${strich(520,634,520,430)}"/><path class="dach" d="${dach(804,432,226,52)}"/>
  <path class="duenn" d="${pfosten}${[700,740,780,820,860,900].map(x=>strich(x,408,x-4,456,.8)).join('')}${wagen(776)}${wagen(820)}${wagen(864)}${kasten(534,446,26,22)}${kasten(563,450,20,18)}${kasten(540,424,22,20)}"/>
  <path class="mittel" d="M283 596Q262 562 290 524Q312 560 297 594ZM284 578h16M281 556h18M290 524Q308 512 325 520M329 513a7 7 0 1 0 .1 0"/></g>
  <g class="tinte"><text class="schrift" transform="translate(270 440) rotate(-82)">Neretva</text><text class="blattname" x="58" y="626">Mostar</text></g>`
});
const mostarblatt={
 name:{truck:'Frachthof',bruecke:'Alte Brücke',kontor:'Nikos Kontor',tabak:'Tabakladen'},
 orte:{   // Alle Wege treffen sich oben an der Treppe.
  bruecke:{at:[484,260],weg:[[484,260],[508,302]],wort:'oben',bild:'M2 16v-3Q12 3 22 13v3M5.5 16Q12 8 18.5 16M2 16h3.5M18.5 16H22M4 11V6M20 11V6M3 20q2-1.6 4.5 0t4.5 0 4.5 0 4.5 0'},
  tabak:{at:[654,154],weg:[[654,154],[616,212],[548,262],[508,302]],wort:'oben',bild:'M4 10h7v5a3.5 3.5 0 0 1-7 0zM11 15q4 0 6-4l4-4M6 7q-1.5-1.5 0-3M9.5 7q-1.5-1.5 0-3'},
  truck:{at:[640,480],weg:[[640,480],[606,440],[564,396],[536,348],[508,302]],wort:'unten',bild:'M4 16H2V7h11v9H9M13 10h4.5l3.5 3.5V16h-2M14 16h-1M6.5 14.3a2 2 0 1 0 .01 0M16.5 14.3a2 2 0 1 0 .01 0'},
  kontor:{at:[806,404],weg:[[806,404],[772,452],[690,470],[616,452],[564,396],[536,348],[508,302]],wort:'oben',bild:'M5 20h14M7 20v-3h10v3M9 17l1-5h4l1 5M4.5 8.5Q12 3 19.5 8.5L18.5 12 15 11V8.8Q12 8 9 8.8V11l-3.5 1z'}
 },
 zu:k=>k==='kontor'&&!(f.kontorAuf||got('kontorkey'))?f.yDriver?'Abgeschlossen':'Eintritt nach Anruf':k==='tabak'?f.tabak?'Geschlossen':f.yDriver?'':'Niko wartet schon':'',
 zeile:k=>({truck:'Ibro'+(f.fender?' · Wagen 17':''),bruecke:s.asked['bruecke.g']?'Sead'+(f.veitDa&&!f.blatt?' · Veit':''):'Dort wird gesungen',kontor:'Unter dem Dach',tabak:'Niko wartet'})[k],
 geh(k){
  if(s.room==='bruecke')f.sonne=false;
  if(k==='kontor'&&got('kontorkey')){f.kontorAuf=true;drop('kontorkey');sound('lock')}
  return go(k,...{truck:[40,1],bruecke:s.room==='tabak'?[50,1]:[88,-1],kontor:[64,-1],tabak:[60,-1]}[k])
 }
};

/* ── Split: die Riva zwischen den alten Mauern und dem Wasser ───────────────────────────── */
const zeichneSplit=tusche('split',()=>{
 const {z,strich,kasten,dach,haeuser,palme,wellen}=stadtfeder(63);
 const ufer=[[22,498],[150,488],[380,478],[640,478],[860,488],[980,478]],unten=[[968,560],[974,640],[820,654],[620,646],[420,656],[200,648],[34,654],[26,570]];
 const frei=[[28,40,190,112],[40,290,300,480],[310,336,520,470],[690,320,980,470],[290,50,710,324],[846,150,946,320]];
 const gassen=haeuser([[200,60,290,56,3],[196,102,288,98,3],[46,148,286,138,9],[44,192,286,184,9],[42,236,286,232,9],[46,276,286,272,9],[716,60,956,72,9],[716,106,958,116,9],[716,152,842,160,5],[718,198,840,204,5],[720,244,842,250,5],[722,290,842,294,5]],frei);
 // Die Mauern des alten Palasts. Drinnen wohnt man seit langem kreuz und quer.
 const innen=haeuser([[342,120,478,120,5,21],[342,152,478,152,5,21],[342,214,476,214,5,21],[342,246,476,246,5,21],[342,284,476,284,5,21],[534,120,664,120,5,21],[534,152,664,152,5,21],[626,214,664,214,2,21],[534,288,664,288,5,21],[626,252,664,252,2,21]],[]);
 const turm=(x,y)=>kasten(x-17,y-17,34,34,.6),tor=(x,y,w)=>w?strich(x,y-16,x,y+16,.4):strich(x-16,y,x+16,y,.4);
 const achteck=Array.from({length:8},(_,i)=>{const w=(i+.5)/8*6.283;return [570+25*Math.cos(w),238+25*Math.sin(w)]});
 let palmen='';for(const x of [56,104,246,300,342,462,664,712,756,904,950])palmen+=palme(x,476-Math.abs(500-x)*.008);
 let pflaster='';for(let x=40;x<970;x+=31)pflaster+=strich(x,486,x+9,478,.8);
 return `<g class="tinte"><path class="band" d="${geschwungen([...ufer,...unten],true)}"/><path class="ufer" d="${geschwungen(ufer)}"/><path class="welle" d="${wellen([[70,546,4],[180,600,3],[330,540,3],[300,626,4],[440,590,2],[850,560,3],[930,606,2],[900,640,3],[790,632,2],[92,636,3]])}"/>
  <path class="duenn" d="${pflaster}"/><path class="dach" d="${gassen}"/><g transform="translate(10 -26)"><path class="dach" d="${innen}"/><path class="duenn" d="${strich(496,98,496,318)}${strich(514,98,514,318)}${strich(318,176,682,176)}${strich(318,192,682,192)}"/>
  <path class="mauer fein" d="${kasten(310,92,380,230,1)}"/><path class="stein" d="M${punkte(achteck)}ZM562 213v-16h16v16"/><path class="mittel" d="${[[310,92],[690,92],[310,322],[690,322]].map(p=>turm(...p)).join('')}"/>
  <path class="duenn" d="${tor(505,92)}${tor(505,322)}${tor(310,184,1)}${tor(690,184,1)}"/></g><path class="duenn" d="${palmen}"/>
  <path class="stein" d="M600 480L604 606H646L640 480Z"/><path class="duenn" d="${[508,534,560,586].map(y=>strich(603,y,643,y,.6)).join('')}"/>
  <path class="stein" d="M662 566H806L786 592H678ZM690 566V548H762V566M712 548V520H730V548M744 548V530"/><path class="duenn" d="M721 514q10-12 30-9t34-9M676 576h112M698 557h6M712 557h6M726 557h6M740 557h6"/>
  <path class="stein" d="M862 306V236L890 204L918 236V306ZM918 306V178L929 158L940 178V306Z"/><path class="duenn" d="M890 198v-16M884 187h12M882 306v-22q8-12 16 0v22M929 152v-12M925 145h8M926 196h6v12h-6z"/></g>
  <g class="tinte"><text class="schrift" x="196" y="572">Adria</text><text class="blattname" x="58" y="92">Split</text></g>`
});
const splitblatt={
 name:{inn:'Pension Jadran',cafesplit:'Café',quay:'Am Kai',riva1:'Dem Boten nach'},
 strasse:[[60,462],[170,459],[300,456],[420,455],[575,455],[700,456],[830,459],[950,458]],
 orte:{
  inn:{at:[166,418],weg:[[166,418],[168,459]],wort:'oben',bild:'M3 19V6M3 15.5h18M21 19v-5q0-3.5-4-3.5H9.5v5M4.5 10.5h3.5v3.5H4.5'},
  cafesplit:{at:[404,422],weg:[[404,422],[405,455]],wort:'oben',bild:stadtplan.orte.cafe.bild},
  quay:{at:[498,494],weg:[[498,494],[500,455]],wort:'unten',bild:'M12 7a2 2 0 1 0-.01 0V21M8 10.5h8M4 13.5Q5 20 12 21q7-1 8-7.5M4 13.5l-1.8 2.3M4 13.5l2.6 1.5M20 13.5l1.8 2.3M20 13.5l-2.6 1.5'},
  riva1:{at:[838,420],weg:[[838,420],[839,459]],wort:'oben',bild:'M2 16q10 4.5 20 0M5.5 16.8Q5.2 12 6.5 8.5q1.5-3.5 5.5-2 4-1.5 5.5 2 1.3 3.5 1 8.3M6 13q6 2.2 12 0'}
 },
 zu:()=>'',
 zeile:k=>({inn:'Das goldene Bett',cafesplit:s.asked['cafe.e']&&f.allein&&!f.route?'Ester · Schaukasten':'An der Riva',quay:'Vuk · Briefkasten',riva1:['Schaufenster','Anlegestelle','Schuhputzer','Kirchentür'][spur()]})[k],
 geh:k=>k==='riva1'?folgen():go(k,...{inn:[16,1],cafesplit:[78,-1],quay:[s.room==='inn'?22:40,s.room==='inn'?1:-1]}[k])
};

/* ── Die Wanderskizze. Jede Nacht kommt ein Stück dazu. An der Schwelle hat er keine Hand frei. ─────────────────────────────────── */
const wanderung=['polje','hof1','hof2','hof3','see'],wanderort={kitchen:'polje',tischhof:'hof1',pferdehof:'hof2',grenzhof:'hof3',ruin:'see',lake:'see'};
const wanderblatt={
 name:{polje:'Roško Polje',hof1:'Erster Hof',hof2:'Zweiter Hof',hof3:'Dritter Hof',see:'Roter See'},
 zeile:{polje:'1. April · Kata',hof1:'2. April · Vier Teller',hof2:'3. April · Ein Pferd',hof3:'4. April · Kein Dach',see:'5. April'},
 kopf:{polje:['1. April 1941','Auf der Bank liegen sechs Decken'],hof1:['2. April 1941','Tagsüber liegen wir, nachts gehen wir'],hof2:['3. April 1941','Unten im Tal holt die Armee Pferde'],hof3:['4. April 1941','Bis zum See noch eine Nacht'],see:['5. April 1941','Vom Hühnerstall ist nichts übrig']},
 orte:{
  polje:{at:[176,150],wort:'unten',bild:'M3 12 12 4l9 8M5.5 10.5V20h13v-9.5M10 20v-5h4v5M16 6.5V3h2.2v5.5'},
  hof1:{at:[424,214],wort:'oben',bild:'M2 11.5h20M4.5 11.5V20M19.5 11.5V20M5.5 8.5q2.7 2.2 5.4 0M13 8.5q2.7 2.2 5.4 0'},
  hof2:{at:[690,318],wort:'oben',bild:'M7 20.5 5 19Q2.7 14 4.2 9 6 3.5 12 3.5T19.8 9Q21.3 14 19 19L17 20.5 14.8 18.7Q17 14 16 10.7 15 7.5 12 7.5T8 10.7Q7 14 9.2 18.7z'},
  hof3:{at:[628,478],wort:'unten',bild:'M6 20V8.5Q6 3 12 3t6 5.5V20M3 20h18M9 13.5V11M11 13.5V9M13 13.5V9M15 13.5V11M9 13.5q0 3.5 3 3.5t3-3.5'},
  see:{at:[364,534],wort:'unten',bild:'M3 10Q3 5 12 5t9 5q0 9-9 9T3 10zM6.5 9.8Q12 12 17.5 9.8M7.5 13q4.5 1.8 9 0M9.5 16q2.5 1 5 0'}
 },
 wege:{polje:[[30,70],[84,96],[140,128],[176,150]],hof1:[[176,150],[262,140],[340,186],[424,214]],hof2:[[424,214],[508,232],[596,300],[690,318]],hof3:[[690,318],[706,384],[664,424],[628,478]],see:[[628,478],[548,452],[460,498],[364,534]]}
};
for(const o of Object.values(wanderblatt.orte))o.weg=[o.at];
function zeichneWanderung(){
 const {z,zufall,strich,dach,haeuser,boeschung,berg,wellen}=stadtfeder(88),war=wanderung.slice(0,wanderung.indexOf(wanderort[s.room])+1),da=k=>war.includes(k);
 const felder=[[60,276,90],[168,300,110],[70,322,120],[206,346,96]].map(([x,y,b])=>[0,1,2,3].map(i=>strich(x+i*3,y+i*7,x+b+i*3,y+i*7-4,.9)).join('')).join('');
 const berge=[[560,116,54],[650,104,74],[770,130,86],[884,176,78],[930,290,62],[318,90,44],[254,66,36]],mehr=[[852,402,64],[930,470,54],[856,520,48]];
 const hof=(x,y)=>dach(x,y,40,24,8)+dach(x+34,y+22,20,26,8);
 let blatt=`<path class="berg" d="${berge.map(b=>berg(...b)).join('')}${da('hof2')?mehr.map(b=>berg(...b)).join(''):''}"/><path class="duenn" d="${felder}"/>
  <path class="dach" d="${haeuser([[74,104,150,92,3],[210,106,290,118,3],[62,158,128,166,2],[232,168,300,178,3],[96,206,120,210,1]],[])}${da('hof1')?hof(470,254):''}${da('hof2')?hof(752,352):''}"/>`;
 // Der dritte Hof hat kein Dach: nur vier Mauern, und daneben ein Stein.
 if(da('hof3'))blatt+=`<path class="mittel" d="${strich(726,446,772,450)}${strich(774,458,770,490)}${strich(758,494,722,490)}${strich(720,480,723,456)}M694 500v-20q7-11 14 0v20z"/>`;
 if(da('see')){
  const rand=Array.from({length:19},(_,i)=>{const w=i/18*6.283;return [228+(96+zufall(7))*Math.cos(w),530+(64+zufall(5))*Math.sin(w)]});
  blatt+=`<path class="duenn" d="${boeschung(rand,30,1,8)}"/><path class="mittel" d="${geschwungen(rand.slice(0,-1),true)}"/><path class="band" d="M178 536Q186 508 230 510T282 538Q270 562 226 562T178 536Z"/><path class="ufer" d="M178 536Q186 508 230 510T282 538Q270 562 226 562T178 536Z"/><path class="welle" d="${wellen([[200,532,2],[226,546,2]])}"/>`
 }
 const irr=(s.sage?.irr||[]).length?`<path class="mittel" d="M566 196l8-12 9 12zM574 184l7-10 9 10zM583 196l8-12 9 12z"/>`:'';
 return `<g class="tinte">${blatt}${irr}</g><g class="tinte"><text class="schrift braun" x="868" y="208">Zavelim</text>${irr?'<text class="schrift braun klein" x="584" y="218">Vranbaba</text>':''}</g>`
}

/* ── Gavans Höfe: vier Räume im Fels, draußen der Sims, darunter der See ────────────────── */
const hofraeume=['vorhof','sommerhof','winterhof','backstube'];
const hofblatt={
 name:{vorhof:'Vorhof',sommerhof:'Sommerhof',winterhof:'Winterhof',backstube:'Backstube'},
 zeile:{vorhof:'Der Klopfstein',sommerhof:'Sieben Plätze',winterhof:'Rinne und Rad',backstube:'Der alte Ofen'},
 orte:Object.fromEntries(hofraeume.map((k,i)=>[k,{raum:[56+i*225,196,213,214],weg:[[162+i*225,366]]}]))
};
function zeichneHoefe(){
 const {z,strich,kasten,boeschung,wellen}=stadtfeder(19),bis=hofraeume.indexOf(s.room),o=196,u=410;
 /* Mauern mit Türen zu beiden Seiten und einem Lichtschlitz nach draußen. */
 const raum=(x,i)=>strich(x-3,o,x+216,o)+strich(x,u,x+150,u)+(i<3?strich(x+164,u,x+213,u):strich(x+150,u,x+213,u))+(i?strich(x,o,x,288)+strich(x,330,x,u):strich(x,o,x,u))+(i<bis||i===3?strich(x+213,o,x+213,288)+strich(x+213,330,x+213,u):strich(x+213,o,x+213,u));
 const innen=[
  x=>`M${x+28} 250v-22q12-13 24 0v22zM${x+34} 228q6 5 12 0`,
  x=>kasten(x+36,226,142,26)+Array.from({length:7},(_,i)=>`M${x+48+i*19.6} 234a5 5 0 1 0 .1 0`).join(''),
  x=>strich(x+30,238,x+186,230)+strich(x+30,246,x+186,238)+`M${x+182} 366a12 12 0 1 0 .1 0M${x+182} 366v24M${x+170} 378h24`,
  x=>`M${x+34} 262v-16q0-26 34-26t34 26v16zM${x+56} 262v-10q12-12 24 0v10M${x+130} 250h48M${x+136} 250v12M${x+172} 250v12`];
 const sims=[[56,470],[300,462],[560,470],[780,462],[950,470]];
 let fels='';for(let i=0;i<46;i++){const x=40+(i*197)%910,y=124+(i*53)%54;if(x>350||y>152)fels+=strich(x,y,x+9+i%4*4,y+4-i%3*4,1)}
 const x=56+bis*225,wer=s.room==='backstube'?'':`<circle class="draussen" cx="${x+157}" cy="446" r="6"/><text class="schrift rot" x="${x+172}" y="453">${f.traded?'Dora':'Ester'}</text>`;
 return `<g class="tinte"><path class="duenn" d="${fels}${boeschung(sims,42,1,10)}"/><path class="mittel" d="${geschwungen(sims)}"/><path class="band" d="M40 582Q260 562 500 574T962 568V650H40Z"/><path class="welle" d="${wellen([[90,606,4],[300,630,3],[470,600,4],[700,622,3],[850,598,4]])}"/>
  <path class="mauer" d="${hofraeume.slice(0,bis+1).map((_,i)=>raum(56+i*225,i)).join('')}"/><path class="mittel" d="${innen.slice(0,bis+1).map((m,i)=>m(56+i*225)).join('')}"/></g>
  <g class="tinte"><text class="blattname" x="58" y="104">Gavans Höfe</text>${bis?'<text class="schrift braun klein links" x="60" y="136">Man geht nur in eine Richtung.</text>':''}<text class="schrift" x="500" y="640">Roter See</text>${wer}</g>`
}

/* Welches Blatt gehört hierher? Siehe kartenblatt() in ortskarte.js. */
function ortsblatt(){
 const r=s.room,stadt=(b,ort,kopf,licht,ring,grund,zeigt,hier)=>({...b,ort,kopf,licht,ring,grund,zeigt,hier,name:k=>b.name[k]});
 if(s.ch===4&&mostarblatt.orte[r])return {...stadt(mostarblatt,'Mostar',['27. März 1941','Am anderen Ufer wird gesungen'],'nachmittag',[238,300,34,20],{zoom:2,mitte:[17.81,43.34]},['truck','bruecke','kontor',...(f.warned||r==='tabak'?['tabak']:[])],r),
  blatt:{bild:'plan-mostar',zeichne:zeichneMostar},weg:(a,b)=>astweg(mostarblatt.orte[a].weg,mostarblatt.orte[b].weg)};
 if(s.ch===5&&(splitblatt.orte[r]||r==='riva2')){const hier=r==='riva2'?'riva1':r;
  return {...stadt(splitblatt,'Split',['29. März 1941','Der Dampfer hat Verspätung'],'mittag',[190,330,32,19],{zoom:1.6,mitte:[16.44,43.51]},['inn','cafesplit','quay',...(hier==='riva1'||got('mail')&&!f.schatten?['riva1']:[])],hier),
   name:k=>k==='riva1'&&k===hier?'Auf der Riva':splitblatt.name[k],blatt:{bild:'plan-split',zeichne:zeichneSplit},weg:(a,b)=>gassenweg(splitblatt,a,b)}}
 if(s.ch<6)return null;
 const fort=()=>'fort';
 if(hofraeume.includes(r)&&!(r==='backstube'&&s.ch<8))return {...stadt(hofblatt,'Roter See',['5. April 1941','Hinter der Tür am Roten See'],'nacht',[190,330,22,15],{zoom:2,mitte:[17.2,43.455]},hofraeume.slice(0,hofraeume.indexOf(r)+1),r),zeile:k=>hofblatt.zeile[k],war:fort,zu:k=>hofblatt.zeile[k],weg:()=>[],blatt:{bild:'',zeichne:zeichneHoefe}};
 const hier=wanderort[r];if(!hier)return null;
 const zeigt=wanderung.slice(0,wanderung.indexOf(hier)+1);
 return {...stadt(wanderblatt,hier==='see'?'Imotski':hier==='polje'?'Roško Polje':'Zavelim',wanderblatt.kopf[hier],'nacht',[190,300,34,42],{zoom:2,mitte:[17.215,43.52]},zeigt,hier),zeile:k=>wanderblatt.zeile[k],war:fort,zu:k=>wanderblatt.zeile[k],weg:()=>[],
  frueher:zeigt.map(k=>geschwungen(wanderblatt.wege[k])),blatt:{bild:'',zeichne:zeichneWanderung}}
}
/* Zwei Wege, die in denselben Punkt münden. Was beide gemeinsam haben, geht niemand doppelt. */
function astweg(p,q){
 let i=p.length,j=q.length;while(i&&j&&p[i-1].join()===q[j-1].join()){i--;j--}
 return [...p.slice(0,i+1),...q.slice(0,j).reverse()]
}
