/* Reisekarte zwischen den Kapiteln. Der bisherige Weg liegt schon auf dem Blatt, der neue
   wächst als rote Linie von Ort zu Ort. Tippen führt die Linie zu Ende, noch einmal
   Tippen beginnt das Kapitel. Kein Canvas: ein SVG, dessen Striche per CSS wachsen.
   Abschalten der Bewegung: Einstellungen, „Reisekarte · Still“ (settings.reise).

   Alle Punkte stehen als Länge und Breite da. land legt sie auf dieselbe Fläche wie die
   Schlusstafeln (karte.js), stadt zeigt Sarajevo in größerem Maßstab. Solange das gemalte
   Blatt fehlt, stehen Küste, Flüsse und Berge als einfache Striche auf Papier. */
const blaetter={
 land:{bild:'karte',ort:([l,b])=>[146+(l-16.44)*331,325-(b-43.34)*457],
  see:[[15.6,43.75],[15.92,43.6],[15.97,43.53],[16,43.49],[16.11,43.51],[16.25,43.515],[16.35,43.55],[16.44,43.548],[16.48,43.533],[16.43,43.522],[16.385,43.51],[16.44,43.5],[16.53,43.5],[16.69,43.443],[16.92,43.37],[17.02,43.293],[17.08,43.24],[17.25,43.155],[17.34,43.105],[17.43,43.055],[17.46,43.02],[17.55,42.945],[17.64,42.9],[17.72,42.83]],
  inseln:[[[16.38,43.33],[16.55,43.385],[16.73,43.36],[16.87,43.33],[16.87,43.285],[16.65,43.262],[16.45,43.285]],[[16.38,43.19],[16.6,43.195],[16.72,43.165],[17.19,43.125],[16.9,43.113],[16.6,43.135],[16.44,43.168]],[[16.2,43.4],[16.3,43.402],[16.38,43.37],[16.33,43.35],[16.22,43.375]],[[16.64,42.96],[16.85,42.975],[17.14,42.965],[17.1,42.91],[16.8,42.9]],[[16.05,43.055],[16.18,43.08],[16.26,43.04],[16.1,43.015]],[[17.03,43.035],[17.27,43.012],[17.5,42.925],[17.69,42.84],[17.4,42.89],[17.18,42.972]]],
  fluesse:[[[18.36,43.52],[18.2,43.6],[17.96,43.655],[17.76,43.66],[17.715,43.58],[17.71,43.53],[17.8,43.42],[17.81,43.34],[17.75,43.2],[17.7,43.115],[17.65,43.05],[17.56,43.018],[17.45,43.02]],[[16.43,43.97],[16.55,43.85],[16.7,43.72],[16.73,43.62],[16.84,43.5],[16.9,43.43],[16.8,43.43],[16.69,43.443]],[[18.27,43.82],[18.18,43.95],[18.1,44.08]]],
  berge:[[16.55,43.98],[16.62,43.93],[16.85,43.74],[16.94,43.69],[17.24,43.6],[17.29,43.55],[17,43.37],[17.07,43.32],[17.12,43.27],[17.5,43.64],[17.58,43.6],[17.86,43.56],[17.95,43.52],[17.97,43.35],[18.14,43.74],[18.25,43.72],[18.55,43.75],[18.45,43.55],[18.3,43.4],[17.4,43.8],[17.62,43.85]],
  worte:[['Adria',[16.512,43.237]],['Neretva',[18.185,43.528]],['Zavelim',[17.345,43.575],2]]},
 stadt:{bild:'karte-sarajevo',ort:([l,b])=>[(l-18.392)*17800,(43.8695-b)*24650],
  fluesse:[[[18.46,43.8575],[18.445,43.8583],[18.435,43.8587],[18.4312,43.8577],[18.4289,43.8574],[18.425,43.8571],[18.4212,43.8564],[18.418,43.8561],[18.414,43.8562],[18.41,43.8554],[18.406,43.8541],[18.4,43.8533],[18.393,43.8528],[18.38,43.852]]],
  gassen:[[[18.4335,43.8597],[18.4295,43.8595],[18.4225,43.859],[18.418,43.8585],[18.413,43.8578],[18.406,43.856],[18.399,43.8551],[18.385,43.8545]],[[18.413,43.8578],[18.4125,43.8625],[18.411,43.868]],[[18.4295,43.8595],[18.429,43.8635],[18.43,43.868]],[[18.4215,43.859],[18.4205,43.8635]]],
  bruecken:[[18.406,43.8541],[18.414,43.8562],[18.4212,43.8564],[18.425,43.8571],[18.4289,43.8574],[18.4312,43.8577],[18.435,43.8587]],
  worte:[['Miljacka',[18.4041,43.8518]]]}
};
const stationen={
 museum:['Landesmuseum',18.4025,43.8557],basar:['Baščaršija',18.4312,43.8602],fenjer:['Druckerei Fenjer',18.4168,43.8606],
 sarajevo:['Sarajevo',18.41,43.86],konjic:['Konjic',17.96,43.655],mostar:['Mostar',17.81,43.34],split:['Split',16.44,43.51],sinj:['Sinj',16.64,43.7],hof1:['Erster Hof',17.222,43.562],hof2:['Zweiter Hof',17.256,43.528],hof3:['Dritter Hof',17.24,43.487],pass:['Vranbaba',17.289,43.606],polje:['Roško Polje',17.165,43.583],see:['Roter See',17.2,43.455]
};
/* Abschnitte eines Wegs. Zwischen zweien steht der Stift einen Augenblick still. */
const wege={
 kai:[['museum',[18.4058,43.8549],[18.41,43.8561],[18.414,43.8569],[18.418,43.8568],[18.4212,43.8571],[18.425,43.8578],[18.4289,43.8581],[18.4302,43.859],'basar']],
 gasse:[['basar',[18.4302,43.859],[18.4289,43.8581],[18.425,43.8578],[18.4213,43.8572],[18.4209,43.8587],[18.4176,43.8586],'fenjer']],
 neretva:[['sarajevo',[18.27,43.82],[18.18,43.81],[18.1,43.79],[18.04,43.75],'konjic'],['konjic',[17.86,43.645],[17.76,43.655],[17.722,43.58],[17.718,43.53],[17.8,43.42],'mostar']],
 bus:[['mostar',[17.7,43.37],[17.59,43.385],[17.4,43.41],[17.22,43.45],[17,43.46],[16.82,43.51],[16.6,43.52],'split']],
 dampfer:[['mostar',[17.75,43.2],[17.7,43.115],[17.65,43.05],[17.45,43.02],[17.365,43.04],[17.265,43.121],[17.087,43.187],[16.954,43.296],[16.778,43.392],[16.603,43.443],[16.48,43.475],'split']],
 cetina:[['split',[16.49,43.56],[16.53,43.63],'sinj'],['sinj',[16.78,43.68],[16.95,43.65],[17.06,43.6],'polje']],
 nacht1:[['polje',[17.18,43.586],[17.205,43.577],'hof1']],
 nacht2:[['hof1',[17.24,43.556],[17.25,43.544],'hof2']],
 nacht3:[['hof2',[17.26,43.514],[17.254,43.5],'hof3']],
 nacht4:[['hof3',[17.226,43.478],[17.212,43.468],'see']],
 irr1:[['hof1',[17.245,43.572],[17.27,43.59],'pass'],['pass',[17.278,43.585],[17.25,43.563],'hof1']],
 irr2:[['hof2',[17.274,43.545],[17.285,43.575],'pass'],['pass',[17.298,43.58],[17.283,43.545],'hof2']]
};
/* zoom und mitte: welcher Teil des Blatts zu sehen ist. Auf dem iPad fällt links und rechts
   etwas weg, Orte gehören deshalb zwischen x 130 und 830. da: Orte, die schon beschriftet
   sind. Der Name steht rechts vom Punkt, mit „<“ links, „v“ darunter, „^“ darüber,
   „v>“ und „^>“ rücken ihn dabei nach rechts.
   titel steht statt Kapitel und Überschrift, wenn die Reise mitten im Kapitel liegt. */
const reisen=[,,
 {blatt:'stadt',zoom:.9,mitte:[18.4165,43.858],alt:[],neu:'kai',da:['museum'],klang:'bell',ort:'Baščaršija · 25. März 1941, am Nachmittag',seite:{museum:'^>',basar:'^'},
  satz:()=>f.apology==='ester'?'Unterwegs liest Ester das Blatt. An der vierten Brücke ist der halbe Rand vollgeschrieben.':'Unterwegs probiert Ester drei Anreden für ihren eigenen Brief aus. Keine davon taugt für die Post.'},
 {blatt:'stadt',zoom:.9,mitte:[18.4165,43.858],alt:['kai'],neu:'gasse',da:['museum','basar'],klang:'bell',ort:'Druckerei Fenjer · 25. März 1941, am Abend',seite:{museum:'^>',basar:'^',fenjer:'^'},
  satz:()=>'Zwei Studenten teilen sich ein Extrablatt. In Wien hat die Regierung den Dreimächtepakt unterzeichnet. Als der eine das Blatt zerknüllt, liest der andere noch.'},
 {blatt:'land',zoom:1.14,mitte:[18.02,43.545],alt:[],neu:'neretva',da:['sarajevo'],klang:'train',ort:'Mostar · 27. März 1941',seite:{sarajevo:'<',konjic:'v'},
  satz:()=>'Hinter Konjic steht der Zug eine ganze Nacht auf dem Nebengleis. Im Schlaf sagt Ester einen Namen. David.'},
 {blatt:'land',zoom:1.13,mitte:[17.2,43.39],alt:['neretva'],neu:'bus',zweite:()=>f.allein&&'dampfer',da:['mostar'],klang:'motor',ort:'Split · 29. März 1941',seite:{split:'v>'},
  satz:()=>f.allein?'Am Kai stehen sechs Koffer. Die Passagiere sind längst von Bord. An der Laterne daneben ist ein Kreidestrich, so hoch wie Esters Schulter.':'Am Kai zählt Ester sechs Koffer. Die Passagiere sind längst von Bord. Keiner kommt zurück, um sie abzuholen.'},
 {blatt:'land',zoom:1.9,mitte:[16.92,43.59],alt:['neretva','bus'],neu:'cetina',da:['split'],klang:'motor',ort:'Roško Polje · 1. April 1941',seite:{split:'v'},
  satz:()=>'Hinter Aržano geht der Motor aus. Das letzte Stück rollt der Wagen bergab, und im Dorf schlägt kein Hund an.'},
 {blatt:'land',zoom:3.6,mitte:[17.22,43.535],alt:['cetina'],neu:'nacht1',da:['polje'],klang:'stone',ort:'Am Zavelim · 2. April 1941',seite:{polje:'<'},
  satz:()=>'Ein Dorfhund begleitet uns bis zum letzten Zaun. Danach ist es so dunkel, dass Ester meine Jacke festhält und nicht mich.'},
 {blatt:'land',zoom:3.6,mitte:[17.22,43.515],alt:['cetina','nacht1','nacht2','nacht3'],neu:'nacht4',da:['hof1','hof2','hof3'],klang:'stone',ort:'Imotski · 5. April 1941',seite:{see:'<'},
  satz:()=>f.pfloecke?'Die letzte Nacht zu Fuß. Gegen Morgen suchen unten im Tal zwei Lastwagen ohne Licht nach einer Straße. Sie suchen lange.':'Die letzte Nacht zu Fuß. Gegen Morgen rollt unten im Tal ein Lastwagen ohne Licht vorbei, als kenne er den Weg.'}
];
Object.assign(reisen,{
 hof2:{blatt:'land',zoom:3.6,mitte:[17.22,43.535],alt:['cetina','nacht1'],neu:'nacht2',da:['polje','hof1'],klang:'stone',titel:['Die zweite Nacht','Zum zweiten Hof'],ort:'Am Zavelim · 3. April 1941',seite:{polje:'<',hof1:'<'},
  satz:()=>'Ester zählt Schritte. Bei zehntausend fängt sie wieder von vorn an, damit die Zahl klein bleibt.'},
 hof3:{blatt:'land',zoom:3.6,mitte:[17.22,43.525],alt:['cetina','nacht1','nacht2'],neu:'nacht3',da:['hof1','hof2'],klang:'stone',titel:['Die dritte Nacht','Zum dritten Hof'],ort:'Über Imotski · 4. April 1941',seite:{hof1:'<'},
  satz:()=>'Der Mond ist halb voll und steht im Weg. Wir gehen dort, wo der Berg seinen eigenen Schatten hat.'},
 irr1:{blatt:'land',zoom:3.6,mitte:[17.24,43.57],alt:['cetina','nacht1'],neu:'irr1',da:['polje','hof1'],klang:'stone',titel:['Nach Mitternacht','Pass Vranbaba'],ort:'Der falsche Weg',seite:{polje:'<',hof1:'v'},
  satz:()=>'Ein Pass, ein Steinhaufen und eine ganz andere Sage. Hier war es eine Hirtin, die nichts hergeben wollte. Wir kehren um.'},
 irr2:{blatt:'land',zoom:3.6,mitte:[17.24,43.56],alt:['nacht1','nacht2'],neu:'irr2',da:['hof1','hof2'],klang:'stone',titel:['Nach Mitternacht','Pass Vranbaba'],ort:'Der falsche Weg',seite:{hof1:'<',hof2:'v'},
  satz:()=>'Ein Steinhaufen, und jeder, der vorbeikommt, legt einen dazu. Hier erzählt man von einer Hirtin. Von Gavan weiß der Pass nichts.'}
});
const tempo={vor:500,strich:2700,halt:900,titel:3200,zeichen:62};   // Millisekunden

/* Eine weiche Linie durch alle Punkte. */
function geschwungen(p,zu=false){
 const n=p.length,q=i=>zu?p[(i+n)%n]:p[lim(i,0,n-1)],z=([x,y])=>x.toFixed(1)+' '+y.toFixed(1);let d='M'+z(p[0]);
 for(let i=0;i<(zu?n:n-1);i++){const [a,b,c,e]=[q(i-1),q(i),q(i+1),q(i+2)];d+=`C${z([b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6])} ${z([c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6])} ${z(c)}`}
 return d+(zu?'Z':'')
}
function reisekarte(r,still){
 const b=blaetter[r.blatt],gemalt=gibt(b.bild),k=gemalt?Math.max(1,r.zoom):r.zoom;let [mx,my]=b.ort(r.mitte);
 // Ein gemaltes Blatt hat einen Rand. Der Ausschnitt bleibt deshalb ganz darauf.
 if(gemalt){mx=lim(mx,480/k,960-480/k);my=lim(my,270/k,540-270/k)}
 const leg=p=>{const [x,y]=b.ort(typeof p==='string'?stationen[p].slice(1):p);return [480+(x-mx)*k,270+(y-my)*k]},linie=(p,zu)=>geschwungen(p.map(leg),zu);
 const strich=(d,art,mehr='')=>`<path class="${art}" d="${d}"${mehr}/>`,marke=(name,art)=>{
  const [x,y]=leg(name),s=r.seite?.[name]||'>',t=stationen[name][0];
  return `<g class="station ${art}"><circle cx="${x}" cy="${y}" r="7"/><text x="${s==='<'?x-15:s[1]?x-10:'v^'.includes(s)?x:x+15}" y="${s[0]==='v'?y+31:s[0]==='^'?y-17:y+8}" text-anchor="${s==='<'?'end':!s[1]&&'v^'.includes(s)?'middle':'start'}">${t}</text></g>`};
 let grund='';
 if(!gemalt){
  if(b.see)grund+=strich(linie(b.see)+'L-900 900L-900 -200Z','meer')+strich(linie(b.see),'kueste')+b.inseln.map(i=>strich(linie(i,true),'insel')).join('');
  grund+=(b.gassen||[]).map(g=>strich(linie(g),'gasse')).join('')+b.fluesse.map(w=>strich(linie(w),'fluss')).join('');
  grund+=(b.bruecken||[]).map(p=>{const [x,y]=leg(p);return strich(`M${x-2} ${y-11}L${x+2} ${y+11}`,'bruecke')}).join('');
  grund+=(b.berge||[]).map(p=>{const [x,y]=leg(p),g=5+k*3.4;return strich(`M${x-g} ${y+g*.7}L${x} ${y-g*.6}L${x+g} ${y+g*.7}M${x} ${y-g*.6}l${g*.12} ${g*.8}`,'berg')}).join('');
 }
 // Gewässernamen stehen nur da, wo sie auch auf dem iPad ganz zu sehen sind.
 grund+=b.worte.map(([t,p,ab=0])=>{const [x,y]=leg(p);return k<ab||x<130||x>740||y>440?'':`<text class="wort${ab?' hoch':''}" x="${x}" y="${y}">${t}</text>`}).join('');
 // Der neue Weg: Jeder Abschnitt bekommt Zeit nach seiner Länge, dazwischen ein Halt.
 const teile=wege[r.neu],lang=teile.map(t=>t.map(leg).reduce((n,p,i,a)=>i?n+Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1]):0,0)),ganz=lang.reduce((a,b)=>a+b);
 let zeit=tempo.vor,neu='',punkte='';const letzter=teile.at(-1).at(-1);
 teile.forEach((t,i)=>{
  const d=linie(t),dauer=tempo.strich*lang[i]/ganz,st=` pathLength="1" style="--ab:${Math.round(zeit)}ms;--dauer:${Math.round(dauer)}ms"`;
  neu+=strich(d,'neu',st)+strich(d,'spitze',st);zeit+=dauer;
  if(i<teile.length-1){punkte+=marke(t.at(-1),'halt').replace('<g ',`<g style="--ab:${Math.round(zeit)}ms" `);zeit+=tempo.halt}
 });
 const [zx,zy]=leg(letzter);
 return {dauer:still?0:zeit,maler:`scale(${k}) translate(${((480-mx)/9.6).toFixed(3)}%,${((270-my)/5.4).toFixed(3)}%)`,
  svg:`<svg class="reisekarte" viewBox="0 0 960 540" aria-hidden="true">${grund}${r.alt.map(w=>wege[w].map(t=>strich(linie(t),'alt')).join('')).join('')}${r.zweite?.()?wege[r.zweite()].map(t=>strich(linie(t),'zweite')).join(''):''}${neu}<circle class="ankunft" cx="${zx}" cy="${zy}" r="8"/>${r.da.map(n=>marke(n,'da')).join('')}${punkte}${r.da.includes(letzter)?marke(letzter,'ziel').replace(/<text.*<\/text>/,''):marke(letzter,'ziel')}</svg>`}
}
/* Zeigt die Karte vor Kapitel n. Vom Rest des Spiels aus gesehen ist sie ein Film: Esc und
   „Überspringen“ beenden sie, Tippen und Leertaste führen weiter. */
function reise(n){
 const r=reisen[n],still=settings.reise===false||!settings.motion,satz=r.satz();
 mode='film';cleanUI();stage.classList.add('film','unterwegs');S.scene('intro');
 scenePic(blaetter[r.blatt].bild);const k=reisekarte(r,still);if(gibt(blaetter[r.blatt].bild))$('painting').style.transform=k.maler;
 el('changes',k.svg);wipe();sound('map');
 return new Promise(fertig=>{
  const uhren=[],bis=Math.max(k.dauer+tempo.titel,satz.length*tempo.zeichen+1400);let da=false,zu=false,zuletzt=performance.now();
  const ende=()=>{if(zu)return;zu=true;uhren.forEach(clearTimeout);skipMovie=nextFrame=$('movie').onclick=null;stage.classList.remove('film','unterwegs');el('movie');$('painting').style.transform='';fertig()};
  const ankunft=()=>{
   if(da||zu)return;da=true;one('.reisekarte').classList.add('da');sound('chapter');
   one('#movie .kapitel').innerHTML=`<div class="eyebrow">${r.titel?.[0]||kapitelwort(n)}</div><h2>${r.titel?.[1]||chapterNames[n]}</h2><p>${r.ort}</p>`
  };
  el('movie',`<div class="kapitel" aria-live="polite"></div><div class="subtitle">${satz}<i class="turn">◆</i></div><div class="timeline" style="--duration:${bis}ms"></div><button id="skip" class="skip">Überspringen &nbsp; ›</button>`);
  $('skip').onclick=e=>{e.stopPropagation();sound('cut');ende()};skipMovie=ende;
  // Erster Tipp: Die Linie ist da. Zweiter Tipp: weiter. Ein Doppeltipp zählt einmal.
  nextFrame=()=>{if(performance.now()-zuletzt<350)return;zuletzt=performance.now();if(!da)return ankunft();sound('page');ende()};
  $('movie').onclick=e=>{if(!e.target.closest('button'))nextFrame()};
  if(r.klang&&!still)uhren.push(setTimeout(()=>sound(r.klang),tempo.vor));
  if(still)ankunft();else uhren.push(setTimeout(ankunft,k.dauer));
  uhren.push(setTimeout(ende,bis))
 }).then(()=>{mode='busy'})
}
