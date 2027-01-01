/* GAVANS LETZTER GAST · Tonregie 02
   Eigenständige Objekt-, Bewegungs- und Raumgeräusche. Kein Tonmaterial von Dritten.
   Die Bank rendert auf Abruf. Aus jedem Material entstehen mehrere eigene Aufführungen.
   Sämtliche Zeiten in Sekunden. Pegel in dB. */
(function buildFoley(host){
'use strict';
const fs=32000, PI2=Math.PI*2, sample=t=>Math.round(t*fs), db=n=>10**(n/20);
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const has=(a,k)=>Object.prototype.hasOwnProperty.call(a,k);
const units=Object.create(null),rooms=Object.create(null),surfaces=['stone','wood','gravel','wet','rock'];
const object=(id,title,cat,p,level,variants,seconds,trigger,character,recipe)=>{units[id]={id,title,cat,p,level,variants,seconds,trigger,character,recipe}};
// Local seeded random stream. A variant selected in the catalogue can be repeated identically.
function stream(label){
 let n=2166136261;
 for(let j=0;j<label.length;j++)n=Math.imul(n^label.charCodeAt(j),16777619)>>>0;
 return function(){n^=n<<13;n^=n>>>17;n^=n<<5;return (n>>>0)*2.3283064365386963e-10};
}
// Offline physical model. One small resonator bank per contact; each friction grain
// has a separate time, bandwidth, length and amplitude. Only tone() holds a pitch:
// for whistles, voices behind a window and what a small loudspeaker leaves of music.
function render(key,take){
 const u=units[key],loop=u.loop,T=u.seconds,N=sample(T),buf=new Float32Array(N);
 const r=stream(key+'-'+take),rand=(l,h)=>l+r()*(h-l),jitter=()=>rand(.92,1.08);
 const mod=rand(.948,1.055), stress=rand(.77,1.13);
 function span(t,d){let m=sample(t);if(loop)m=(m%N+N)%N;return [m,loop?sample(d):Math.min(sample(d),N-m)]}
 // Filtered contact noise with a separately controllable attack and tail shape.
 function noise(t,d,f,q,v,attack=.002,power=2){
   const [s,n]=span(t,d),a=Math.max(2,Math.min(n-1,sample(attack))),z=PI2*Math.min(14000,f*mod)/fs;
   const beta=Math.sin(z)/Math.max(.24,2*q), c=2*Math.cos(z)/(1+beta),b=(beta-1)/(1+beta),g=v*Math.sqrt(beta/(1+beta));
   let x1=0,x2=0,v1=0,v2=0,k=s;
   for(let i=0;i<n;i++){
     let x=r()*2-1;
     const y=g*(x-x2)+c*v1+b*v2;v2=v1;v1=y;x2=x1;x1=x;
     let e=i<a?i/a:(n-i)/(n-a);
     if(power===2)e*=e;else if(power===3)e*=e*e;
     buf[k]+=y*e;if(++k>=N)k=0;
   }
 }
 // Dispersive, exponentially damped modes. Used only on short transients.
 function mode(t,d,f,v){
   const [s,n]=span(t,d);if(n<2)return;
   const z=PI2*f*mod/fs,loss=Math.exp(-7.3/n),a=2*Math.cos(z)*loss,b=-loss*loss;
   let y=0,p=-v*Math.sin(z),k=s;
   for(let i=0;i<n;i++){const x=a*y+b*p;p=y;y=x;buf[k]+=x;if(++k>=N)k=0}
 }
 // Gehaltener Ton aus Teiltönen, mit Einschwingen und etwas Bewegung in der Höhe.
 function tone(t,d,f,v,parts=[1],attack=.03,sway=0){
   const [s,n]=span(t,d);if(n<4)return;
   const a=Math.max(2,Math.min(n>>1,sample(attack))),w=PI2*f*mod/fs,o=r()*PI2;let k=s;
   for(let i=0;i<n;i++){
     const p=w*i+sway*Math.sin(PI2*5.3*i/fs+o),e=Math.min(1,i/a,(n-i)/a);let y=0;
     for(let h=0;h<parts.length;h++)if(parts[h])y+=parts[h]*Math.sin(p*(h+1)+o*h);
     buf[k]+=y*v*e;if(++k>=N)k=0;
   }
 }
 // Eine Stimme, von der nur Höhe und Vokalfarbe übrig sind.
 function murmur(t,end,f,v){
   while(t<end-.12){
     const d=rand(.09,.21),a=rand(320,720),b=rand(950,1900),g=f*(1.05-.11*Math.max(0,1-(end-t)))*rand(.96,1.05),parts=[];
     for(let h=1;h*g<2500;h++)parts.push(.06+Math.exp(-(((h*g-a)/150)**2))+.55*Math.exp(-(((h*g-b)/230)**2)));
     tone(t,d,g,v*rand(.55,1)*.4,parts,.024,.3);
     if(r()<.5)noise(t+d*.8,rand(.03,.08),rand(1700,2900),1.6,v*.3,.01);
     t+=d+rand(.008,.06)
   }
 }
 function grains(t,d,count,f,v,len=.04,q=1){
   for(let i=0;i<count;i++){
     const x=r(),s=t+x*d;
     noise(s,len*rand(.47,1.55),f*rand(.54,1.98),q*rand(.66,1.5),v*rand(.14,1)*(.33+2.7*x*(1-x)),rand(.0007,.0048),3);
   }
 }
 function hit(t,f,v,d=.16,hard=.6){
   noise(t,.022+hard*.012,f*3,.74,v*.61,.0011,3);
   noise(t,.016,2370,.5,v*hard,.0009,3);
   const v0=v*jitter();
   mode(t,d,f,v0);mode(t,d*.72,f*1.72,v0*.49);
   mode(t,d*.56,f*2.88,v*.19*stress);mode(t,d*.32,f*4.43,v*.11);
   noise(t+.004,d*.71,f*.83,1.5,v*.32,.005,3);
 }
 function brass(t,v,pitch=1,ring=.17){
   noise(t,.029,2220*pitch,.64,v*.67,.001,3);
   const resonances=[484,834,1541,2517,4021,6514];
   for(let k=0;k<6;k++)mode(t+rand(.0001,.0013),ring*rand(.61,1.4),resonances[k]*pitch*jitter(),v*rand(.16,.42));
 }
 function rasp(t,d,f,v,rough=1){
   noise(t,d,f,.75,v,d*.35,2);noise(t+d*.12,d*.83,f*2.36,.74,v*.47,d*.29,2);
   grains(t,d*.87,Math.ceil(d*130*rough),f*1.93,v*.37,.036,2);
 }
 function crinkle(t,d,v){
   for(let i=0;i<5;i++){const a=t+i*d*.167;rasp(a,d*.31,rand(1250,3180),v*rand(.28,.65));}
   grains(t,d*.69,25,3120,v*.64,.016,1.2);
 }
 function creak(t,d,f,v){
   const steps=Math.ceil(d*68);
   for(let i=0;i<steps;i++){
     const x=i/steps,u=t+d*x,fr=f*(.95+.42*x+.13*Math.sin(x*5.8))*rand(.985,1.018),s=v*(.28+2.86*x*(1-x));
     noise(u,.061,fr,15,s,.008);noise(u,.036,fr*2.71,7,s*.36,.004);
   }
   grains(t,d,steps,310,v*.65,.05,1);
 }
 function drop(t,v){
   const f=rand(510,1510);
   noise(t,.091,f,5,v,.002,3);mode(t+.001,.036,f,v*.31);
   mode(t+.008,.026,f*1.26,v*.26);noise(t+.003,.038,2620,1.4,v*.44,.003,2);
 }
 function splash(t,d,v){
   noise(t,d*.63,265,.54,v,.019,2);noise(t+.031,d*.94,1090,.66,v*.52,d*.14,3);
   for(let i=0;i<44;i++){const x=r();drop(t+x*d*.8,v*.43*(1-x));}
 }
 function clack(t,v){
   hit(t,252,v,.077);brass(t+.007,.49*v,1.1,.075);noise(t+.024,.06,771,.84,.35*v,.004,3);
 }
 function grind(t,n,pace,v){
   for(let i=0;i<n;i++){const force=v*rand(.48,1);
     hit(t+i*pace,rand(185,323),force,.075,.29);brass(t+i*pace+.016,force*.53,rand(.65,1.24),.049);
   }
 }
 function roomTone(f,v,q=.81){
   for(let i=0;i<5;i++)noise(i*T/5,T*.4,f*jitter(),q,v*jitter(),T*.2,1);
 }
 function scatter(n,fn){for(let i=0;i<n;i++)fn(r()*T,i)}
 function crackle(t,d,n,v){
   for(let i=0;i<n;i++){
    const t1=t+r()*d;
    noise(t1,rand(.012,.065),rand(735,3960),1.2,v*rand(.15,.83),.00065,3);
    if(i%5===1)noise(t1+.003,.081,rand(237,735),.81,v*.5,.002,3);
   }
 }
 function breathe(t,d,v){
   noise(t,d,610,.68,v*.71,d*.26);noise(t+.012,d*.83,1350,1.34,v*.31,d*.36);noise(t,d*.9,3020,.7,v*.15,d*.21);
 }
 function thud(t,v){hit(t,85,v,.29,.12);noise(t,.218,138,.66,.59*v,.013,3);}
 const kit={T,take,r,rand,jitter,stress,noise,mode,tone,murmur,grains,hit,brass,rasp,crinkle,creak,drop,splash,clack,grind,roomTone,scatter,crackle,breathe,thud};
 u.recipe(kit);
 // De-emphasise subsonic content, preserve transient headroom and close tails.
 let x=0,y=0,peak=0,energy=0;
 for(let i=0;i<N;i++){
   const sig=buf[i],z=sig-x+.9925*y;x=sig;y=z;
   const out=loop?z:z*Math.min(1,i/15,(N-i)/384);
   buf[i]=out;peak=Math.max(peak,Math.abs(out));energy+=out*out;
 }
 const rms=Math.sqrt(energy/N)||1;
 const factor=Math.min(.91/Math.max(1e-8,peak),(loop?.115:.136)/rms);
 for(let i=0;i<N;i++)buf[i]*=factor;
 return buf;
}

const surfaceDefs={
 stone:['Stein','Museum, Kai und Arkaden','Trockener Absatz, matte Sohle und eine kurze harte Reflexion.',171,1080,.63],
 wood:['Holz','Archiv, Küche und Druckerei','Warmer Doppelschlag. Unter der Sohle arbeitet eine Diele.',119,482,.43],
 gravel:['Kies','Hof und Mauerreste','Locker knirschende Splitter rollen nach dem Auftritt nach.',151,1920,.36],
 wet:['Nasses Pflaster','Kupferschmiede, Bahnsteig und Laster','Ein leicht schmatzender Sohlenrand versprüht feine Tropfen.',142,1080,.51],
 rock:['Kalkfels','Sims und Schwelle','Trockener Schieferabrieb mit rauer Kante und hohlem Nachdruck.',192,1360,.47],
 grass:['Gras','Garten des Museums','Gedämpftes Einsinken, feuchte Halme streifen das Leder.',90,830,.09],
 carpet:['Teppich','Pension und Kaffeehaus','Stumpfer Ballen, kurzer Florstrich, fast kein Absatz.',94,425,.045]
};
for(const [surface,[label,location,character,f,fc,hard]] of Object.entries(surfaceDefs)){
 for(const fast of [false,true]){
   const id=(fast?'run':'step')+'_'+surface;
   object(id,(fast?'Laufen':'Gehen')+' auf '+label,1,fast?'S':'M',fast?-13:-15,fast?5:6,fast?.33:.44,location+' · '+(fast?'schneller Schritt':'normaler Schritt'),character+(fast?' Kürzer und druckvoller.':''),({hit,rasp,noise,grains,creak,drop,rand,take})=>{
     const heel=rand(.004,.012),toe=fast?rand(.057,.079):rand(.098,.147),weight=take%2?.84:1;
     const soft=surface==='grass'||surface==='carpet';
     hit(heel,f,weight,soft?.101:.146,hard);noise(heel,.132,soft?141:250,.78,.85,.009,3);
     hit(toe,f*.86,rand(.38,.72),.123,hard*.6);
     rasp(toe-.036,fast?.124:.157,fc,soft?.23:.32);
     if(surface==='gravel'||surface==='rock')grains(.007,.188,surface==='gravel'?52:19,fc,.67,.044,2.4);
     if(surface==='wet')for(let j=0;j<14;j++)drop(rand(.008,.188),rand(.12,.39));
     if(surface==='wood'&&take%3!==0)creak(.069,.14,306,.085);
     if(surface==='grass')grains(.004,.2,27,2490,.15,.092,.8);
     if(surface==='carpet')noise(.03,.176,311,.65,.41,.054);
   });
 }
}
const add=cat=>(id,t,p,l,k,d,w,c,r)=>object(id,t,cat,p,l,k,d,w,c,r);
let x=add(1);
x('take','Fundstück aufnehmen','M',-14,4,.45,'Neuer Gegenstand','Leder streift Stoff, ein kleiner Gegenstand verschwindet in der Tasche.',({rasp,hit,brass})=>{rasp(.001,.237,682,.71);hit(.173,179,.69,.117,.23);brass(.205,.14,.67,.101)});
x('put','Ablegen','S',-15,4,.42,'Gegenstand zurücklegen','Ein Rand schabt kurz und setzt gedämpft auf dem Holz auf.',({hit,rasp})=>{hit(.008,197,.71,.188,.35);rasp(.062,.211,624,.31);hit(.216,164,.36,.076,.11)});
x('reach','Nach etwas greifen','S',-21,4,.44,'Arm ausstrecken','Kurzes leises Reiben von Hemd und Ärmel.',({rasp})=>{rasp(.002,.295,1160,.66);rasp(.173,.186,610,.5)});
x('cloth','Kleidung und Trageriemen','N',-22,4,.58,'Drehung oder Hinhocken','Trockener Wollstoff unter einem knarzenden Lederriemen.',({rasp,creak})=>{rasp(.01,.47,838,.61);creak(.109,.201,336,.073)});
x('breath','Atem holen','N',-18,3,.92,'Nach der Anstrengung','Kurzer ungesungener Atemzug, dann ein zögerndes Ausatmen.',({breathe})=>{breathe(.002,.221,.61);breathe(.31,.53,.78)});
x('climb','Klettern','S',-13,4,.79,'An der Felswand','Sohle sucht Halt, Gurt spannt sich, Kies rieselt.',({grains,creak,hit,rasp})=>{rasp(.01,.226,660,.67);creak(.09,.31,360,.22);hit(.319,157,.57);grains(.33,.31,22,1260,.4)});
x('door','Holztür mit Falle','M',-12,4,1.26,'Raum betreten','Falle, gedämpftes Scharnier und das tiefe Nachgeben des Türblatts.',({brass,hit,creak,rasp,thud})=>{brass(.004,.58,.67);hit(.081,168,.62);creak(.138,.47,242,.21);rasp(.1,.69,175,.46);thud(.827,.67);brass(.891,.22,.78)});
x('lever','Hebel ziehen','M',-12,3,.69,'Schweren Mechanismus betätigen','Metall bewegt sich unter Zug, das Gelenk schlägt satt in die Kerbe.',({brass,creak,hit})=>{brass(.011,.42,.71);creak(.06,.269,387,.24);hit(.354,121,.95,.18,.41);brass(.368,.55,.72)});
x=add(2);
x('select','Gegenstand auswählen','M',-18,3,.218,'In der Tasche antippen','Leichter Fingerschlag mit trockenem Lederrand.',({hit,rasp})=>{rasp(.001,.125,1170,.48);hit(.048,320,.79,.071,.26)});
x('eingesteckt','In der Tasche','S',-21,3,.3,'Nach jedem neuen Gegenstand','Kurzes Rascheln, dann schließt die Schnalle. Die Bestätigung nach dem Ton des Gegenstands.',({rasp,hit,brass})=>{rasp(.001,.12,1420,.34);hit(.118,290,.52,.066,.22);brass(.13,.11,.52,.052)});
x('abgegeben','Aus der Hand','S',-22,3,.32,'Nach dem Weggeben eines Gegenstands','Stoff gleitet zurück, die Klappe fällt leise zu.',({rasp,hit})=>{rasp(.001,.15,860,.36);hit(.152,176,.5,.09,.2)});
x('fuegt','Passt zusammen','M',-18,3,.52,'Zwei Teile ergeben ein neues','Ein Anschlag, dann ein klarer Klang, der stehen bleibt.',({hit,brass,rasp})=>{rasp(.001,.05,940,.3);hit(.046,410,.68,.06,.24);brass(.058,.4,.86,.12)});
x('combine','Zwei Teile zusammenlegen','M',-14,3,.475,'Zweites Inventarstück wählen','Zwei unterschiedlich schwere Teile streifen und berühren sich.',({rasp,hit,brass})=>{rasp(.001,.175,692,.4);hit(.064,241,.62);hit(.202,163,.86);brass(.216,.24,.92,.091)});
x('use','Am Ziel verwenden','M',-15,3,.356,'Mit einem Hotspot benutzen','Kurzes Ansetzen und belasteter Materialkontakt.',({hit,rasp})=>{rasp(.001,.16,654,.5);hit(.113,236,.97,.136,.48);rasp(.152,.1,421,.24)});
x('paper','Dokument entfalten','M',-15,4,.74,'Brief, Beleg oder Register','Knickende Papierfasern, danach liegt das Blatt flach.',({crinkle,rasp,hit})=>{crinkle(.003,.302,.71);rasp(.171,.343,1680,.64);crinkle(.39,.196,.48);hit(.536,181,.24,.087,.17)});
x('key','Schlüsselbund','M',-17,4,.441,'Messingschlüssel berühren','Zwei kurze, unterschiedlich schwere Messingkontakte ohne langen Nachhall.',({brass,rand})=>{for(let j=0;j<5;j++)brass(.004+j*rand(.046,.068),.69-j*.088,rand(1,1.51),.097)});
x('glass','Fotoplatte','M',-15,4,.47,'Glasnegativ anheben oder einlegen','Helle Glaskante trifft die Filzführung, ein zweiter kleiner Anschlag folgt.',({mode,noise,rasp,hit})=>{rasp(.004,.193,789,.52);hit(.175,357,.52,.094,.36);for(const n of [1690,2692,4295,5840])mode(.18,.12,n,.21);noise(.226,.056,2240,.9,.42)});
x('slide','Wechselrahmen','M',-14,4,.526,'Führung oder Schieber verschieben','Leises Schleifen in einer Nut, hölzerner Anschlag am Ende.',({rasp,grains,hit})=>{rasp(.01,.324,713,.59);grains(.012,.268,19,1310,.18);hit(.301,241,.68,.118,.41)});
x('turn','Drehknopf','M',-16,3,.384,'Kleine Drehung im Rätsel','Fingerspitzen reiben am Metall, zwei feine Rastungen.',({grind,rasp})=>{rasp(.01,.216,742,.35);grind(.071,3,.065,.51)});
x('metal','Bronze berühren','S',-16,4,.51,'Gastmarke oder Beschlag','Stumpfe schwere Bronze mit rauer Patina.',({brass,rasp,hit})=>{hit(.005,168,.8,.223,.43);brass(.006,.56,.52,.254);rasp(.088,.214,438,.29)});
x('switch','Schalter','S',-17,3,.222,'Kippschalter umlegen','Kurzer Federdruck und ein weiches Bakelit-Klacken.',({hit,brass})=>{hit(.004,447,.42,.061,.32);hit(.05,286,.71,.109,.42);brass(.055,.16,1.2,.056)});
x('stamp','Stempel','S',-13,3,.517,'Postschalter und Papiere','Gummifläche trifft Papier, der Tisch antwortet dumpf.',({hit,rasp,crinkle})=>{rasp(.001,.155,495,.28);hit(.118,138,.92,.24,.23);crinkle(.119,.112,.41);rasp(.279,.13,910,.27)});
x('write','Bleistift','S',-19,4,.825,'Notiz oder Markierung','Mehrere ungleich lange Graphitstriche über raues Papier.',({rasp,rand})=>{for(let i=0;i<5;i++)rasp(.004+i*.133,rand(.078,.173),rand(1570,2890),rand(.34,.81),2)});
x('drawer','Karteischublade','S',-14,3,.97,'Kartei öffnen','Führungsleisten gleiten, Karteikarten zittern am Anschlag.',({rasp,hit,creak,crinkle})=>{hit(.007,168,.43);rasp(.043,.46,311,.61);creak(.13,.236,239,.13);hit(.516,126,.64,.19,.3);crinkle(.523,.282,.31)});
x('fit','Passstück','M',-13,4,.521,'Teil rastet ein','Kanten streifen, eine Feder spannt sich und rastet eindeutig ein.',({rasp,brass,hit})=>{rasp(.003,.19,487,.46);brass(.147,.38,.84,.105);hit(.227,172,.91,.189);brass(.231,.34,.63,.089)});
x('rattle','Spiel im Schloss','S',-16,3,.462,'Schloss oder lockere Platte prüfen','Kurzes unregelmäßiges Rütteln am Beschlag.',({brass,hit})=>{for(const t of [.003,.072,.15,.27]){brass(t,.42,.97,.113);hit(t,303,.57,.113,.44)}});
x('weight','Schiebegewicht','M',-16,3,.455,'Waage verstellen','Ein Gussgewicht gleitet schwer über die Teilstriche des Waagbalkens.',({grind,rasp,hit})=>{rasp(.006,.238,348,.74);grind(.012,4,.046,.16);hit(.207,175,.89,.158,.51)});
x('lock','Schloss drehen','M',-12,4,.69,'Plattenschrank oder Tür entriegeln','Stifte folgen dem Schlüssel, dann fällt der Riegel hörbar frei.',({brass,grind,rasp,hit})=>{brass(.003,.46);grind(.067,4,.039,.41);rasp(.159,.216,579,.47);hit(.362,157,.97,.154);brass(.369,.54,.67);brass(.425,.21,.76)});
x('tear','Reißendes Gewebe','S',-14,3,.723,'Verband oder Siegel lösen','Unter Zug reißen erst einzelne Fasern, dann der ganze Streifen.',({grains,creak,rasp})=>{creak(.005,.15,487,.11);grains(.162,.221,93,1670,.57,.024);rasp(.214,.419,916,.6)});
x('coin','Münze','S',-17,4,.757,'Kleingeld ablegen','Eine kleine Münze prellt auf der Platte, kippt und bleibt liegen.',({brass,hit})=>{let t=.008;for(let i=0;i<7;i++){brass(t,.65/(i+1),1.31,.142);hit(t,312,.47/(i+1),.093);t+=.183*.742**i;}});
x=add(3);
x('talkOpen','Gespräch aufnehmen','S',-22,3,.378,'Erster Blickkontakt','Sehr dezentes Kleidungsrascheln beim Zuwenden.',({rasp,breathe})=>{rasp(.004,.256,844,.51);breathe(.054,.26,.29)});
x('talkClose','Gespräch lösen','S',-22,3,.39,'Letzte Dialogzeile verlassen','Leise rückläufige Stoffbewegung mit einem Sohlenstrich.',({rasp,noise})=>{rasp(.004,.164,1068,.34);noise(.115,.219,458,.61,.59,.041)});
x('talkHover','Antwort fokussieren','N',-28,3,.101,'Maus über einer Antwort','Kaum hörbarer trockener Papierrand für den Zeilenwechsel.',({rasp})=>rasp(.003,.077,1760,.7));
x('choice','Antwort bestätigen','M',-19,3,.209,'Antwort antippen','Weicher, kurzer Fingertipp auf Karton.',({hit,grains})=>{hit(.004,276,.56,.095,.25);grains(.006,.056,10,1910,.27,.031)});
x('cup','Tasse abstellen','S',-18,4,.557,'Kaffeegespräch und Theke','Porzellan wackelt leicht auf der Untertasse.',({hit,mode,brass})=>{for(const [t,g] of [[.013,.84],[.099,.28],[.158,.13]]){hit(t,309,g,.12,.32);mode(t,.196,1254,.45*g);mode(t,.14,2653,.23*g);brass(t,g*.16,1.6,.19)}});
x('pour','Kaffee einschenken','S',-18,3,1.523,'Kännchen zur Tasse neigen','Dünner Strahl mit steigender Hohlraumresonanz und zwei Nachtröpfchen.',({noise,drop,rand})=>{for(let i=0;i<63;i++){const t=i*.015;drop(t,rand(.18,.53));noise(t,.063,414+i*5,4,.62,.019)}drop(1.116,.45);drop(1.299,.32)});
x('camera','Esters Kamera','M',-13,4,.726,'Auslösen der Kamera','Ein trockener Zentralverschluss, kurzer Rückschlag und der Filmtransport.',({clack,grind,rasp,hit})=>{clack(.004,.82);clack(.068,.58);rasp(.148,.315,1033,.18);grind(.208,8,.032,.21);hit(.493,277,.45,.115,.39)});
x=add(4);
x('hammer','Kupfer treiben','M',-14,4,.85,'Werkbank in der Kupferschmiede','Drei ungleich starke Schläge verformen ein dünnes Kupferblech.',({brass,hit,mode})=>{for(const [t,g] of [[.008,.71],[.194,.47],[.446,.88]]){hit(t,224,.59*g,.184);brass(t,g,.79,.146);mode(t,.256,642,.38*g)}});
x('press','Druckerpresse','M',-12,3,1.56,'Abzug in der Druckerei','Kurbeltrieb, Druckplatte und frischer Bogen in einem Arbeitsgang.',({creak,grind,rasp,hit,crinkle})=>{grind(.009,7,.068,.27);creak(.156,.316,176,.25);hit(.51,89,.94,.33,.31);hit(.645,159,.62,.22,.46);rasp(.786,.337,320,.63);crinkle(.966,.452,.45)});
x('telegraph','Telegrafentaste','S',-17,4,1.335,'Am Telegrammschalter','Mechanische Taste und Rückholfeder in kurzen unregelmäßigen Gruppen.',({clack,hit,rand})=>{let t=.01;for(let j=0;j<6;j++){clack(t,.64);hit(t+.053,410,.48,.056);t+=rand(.106,.192)+(j===2?.18:0)}});
x('develop','Entwicklerschale','M',-16,3,1.41,'Platte ins Bad tauchen','Zähes Schwenken, Glas klopft an Emaille, Tropfen am Rand.',({splash,drop,hit,mode})=>{splash(.014,.56,.52);hit(.302,336,.5);mode(.31,.15,1421,.2);splash(.496,.55,.44);drop(1.063,.6);drop(1.238,.38)});
x('water','Wasser über Stein','S',-17,3,1.23,'Gartenbrunnen oder Waschbecken','Leichter Wasserschwall verteilt sich breit auf hartem Grund.',({splash,grains})=>{splash(.02,.985,.79);grains(.012,.471,30,1130,.31,.043)});
x('steam','Dampfventil','S',-16,3,1.835,'Maschine oder Lokomotive','Kurzes Ventilklacken, dann heller, weich abfallender Überdruck.',({brass,noise,grains})=>{brass(.004,.39);noise(.044,1.63,1845,.65,.56,.133);noise(.098,1.59,4712,.9,.29,.167);grains(.14,.83,41,3028,.19)});
x('luggage','Reisekoffer','S',-14,4,.8,'Gepäck am Bahnhof oder Kai','Leder schabt, der Boden des Koffers setzt auf, Schnallen zittern.',({rasp,thud,brass})=>{rasp(.003,.367,412,.61);thud(.298,.92);brass(.33,.31);brass(.411,.22,.96)});
x('stuhl','Klappstühle','M',-16,3,1.1,'Zuhörer stehen auf','Sitzflächen schlagen nacheinander hoch, dazwischen Schritte auf Holz.',({hit,thud,rand})=>{let t=.01;for(let j=0;j<7;j++){hit(t,rand(180,290),.62,.09,.4);if(j%3===1)thud(t+.04,.3);t+=rand(.07,.19)}});
x('bell','Schalterglocke','N',-20,2,.903,'Empfang oder Postschalter','Ein einzelner kurzer, gedämpfter Schlag auf eine Messingglocke.',({brass,mode,hit})=>{hit(.007,301,.58,.128,.39);brass(.016,.44,1.16,.228);mode(.02,.615,1451,.42);mode(.02,.521,2148,.22);mode(.021,.312,3960,.13)});
x('whistle','Abfahrtspfiff','S',-19,3,1.44,'Abfahrt in Sarajevo','Breiter, ferner Dampfpfeifenstoß im Zischen des Kessels.',({noise})=>{noise(.01,1.32,893,.78,.28,.272);for(const [f,g] of [[456,.49],[471,.41],[1123,.26],[1304,.15]])noise(.09,1.12,f,48,g,.33,1);noise(.06,1.13,2610,.68,.14,.12)});
x('motor','Motor anlassen','S',-14,3,2.127,'Motor oder Motorwinde springt an','Starter stockt zweimal. Dann läuft ein rauer Vorkriegsmotor an.',({noise,thud,grind,rand})=>{grind(.02,5,.066,.18);grind(.494,6,.053,.27);noise(.081,1.81,122,1,.75,.66);for(let i=0;i<17;i++){thud(.694+i*.064,rand(.25,.68));noise(.695+i*.064,.137,307,2,.3)}});
x('truck','Erzlaster','S',-15,3,2.57,'Planenwagen am Hof','Kies knirscht unter schweren Rädern, Plane und Ladebordwand rütteln.',({noise,hit,grains,brass})=>{noise(.006,2.41,128,.66,.72,.56,1);grains(.198,1.92,243,430,.66,.111,1.44);for(const t of [.29,.66,1.09,1.72]){hit(t,97,.62,.29,.17);brass(t+.04,.29,.62)}});
x('grate','Ofenrost','S',-14,3,.942,'Ofenplatte bewegen','Schweres Eisen schabt über Asche, dann kippt die Platte in ihre Nut.',({rasp,brass,creak,hit})=>{rasp(.006,.511,441,.56,2);creak(.047,.368,583,.12);brass(.533,.4,.42);hit(.541,110,.78,.268,.42)});
x('bread','Brotkruste','M',-15,4,.75,'Laib brechen','Knusprige Kruste reißt auf. Ein paar Krümel fallen auf den Tisch.',({crackle,noise,rasp})=>{rasp(.004,.287,473,.33);crackle(.067,.236,87,.66);noise(.174,.178,329,.82,.63);crackle(.31,.28,13,.29)});
x('winch','Lastwinde','M',-13,3,1.602,'Kurbel und Lastkorb','Eine belastete Sperrklinke fasst nacheinander in acht Zähne.',({grind,creak,hit,brass})=>{grind(.01,8,.159,.59);creak(.082,1.012,214,.111);hit(1.268,116,.71);brass(1.31,.41,.69)});
x('chain','Eisenkette','S',-15,4,.924,'Kette durch die Öse ziehen','Kettenglieder stoßen unregelmäßig zusammen, zum Schluss spannt sich die Kette.',({brass,rand,hit})=>{for(let j=0;j<14;j++)brass(.013+j*.045+rand(0,.01),rand(.29,.83),rand(.51,1.3),.105);hit(.665,142,.61,.173)});
x('stone','Lose Steine','S',-14,4,.949,'Tritt am Mauerrest','Zwei trockene Kalkstücke schlagen auf und rutschen mit Geröll ab.',({hit,grains,rasp})=>{hit(.001,216,.83);hit(.169,354,.51);hit(.229,252,.31);rasp(.106,.303,770,.41);grains(.01,.691,44,1146,.33,.04,2)});
x('fire','Scheit im Herd','S',-16,3,1.519,'Küche, Schürhaken oder Übergang','Glut knistert kurz kräftiger, ein Scheit bricht im Ofen nach.',({crackle,noise,hit})=>{noise(.001,1.368,201,.59,.56,.18);crackle(.012,1.29,86,.61);hit(.394,146,.37,.11,.14)});
x('projector','Diaprojektor','M',-14,3,1.13,'Vortrag und Rahmenwechsel','Verriegelung, Schlitten und das kurze Nachlaufen der Lüftung.',({clack,rasp,grind,noise,brass})=>{clack(.003,.71);rasp(.088,.286,478,.55);grind(.099,5,.04,.16);clack(.398,.87);brass(.421,.33,.79);noise(.107,.942,172,1.6,.59,.338,1)});
x('shutter','Fensterladen','S',-16,4,1.12,'Windstoß oder Laden am Fenster','Holz bewegt sich im Scharnier, die Halterung tippt zweimal gegen den Rahmen.',({creak,hit,brass})=>{creak(.014,.334,317,.14);hit(.427,127,.77,.226,.23);brass(.45,.17,.66);hit(.739,187,.36,.175,.28)});
x('type','Schreibmaschine','S',-17,4,.209,'Büro oder Protokoll','Kleine Metalltype trifft Farbband und Walze. Der Wagen rückt nach.',({brass,hit,rasp})=>{brass(.004,.54,1.21,.059);hit(.029,286,.88,.094,.36);rasp(.081,.096,1331,.22)});
x=add(5);
x('menu','Menü aufrufen','M',-19,3,.31,'Pause und Menüseiten','Warmer Druck eines kleinen Holzknopfs mit Filzanschlag.',({hit,rasp})=>{rasp(.001,.17,921,.27);hit(.069,203,.74,.132,.21);hit(.115,368,.13,.06,.17)});
x('hover','Menüfokus','N',-29,3,.091,'Auf einen anderen Eintrag zeigen','Sehr leiser Samtstrich mit kurzem trockenem Anfang.',({noise,hit})=>{hit(.001,493,.38,.037,.13);noise(.006,.07,1458,.66,.43,.01)});
x('click','Bestätigen','M',-19,4,.135,'Schaltflächen und Aktionsfächer','Eine mechanische Taste mit ganz kurzem Nachfedern.',({hit,noise})=>{hit(.002,329,.77,.078,.38);noise(.033,.073,793,.8,.39,.002)});
x('back','Zurück oder abbrechen','M',-20,3,.21,'Abbrechen und Menü schließen','Gedämpftes Zurückgleiten mit tieferem Endanschlag.',({rasp,hit})=>{rasp(.001,.106,639,.35);hit(.069,173,.79,.098,.21)});
x('bag','Tasche öffnen','M',-16,3,.643,'Tasche aufrufen','Schnalle löst sich, eine dicke Lederklappe streicht hoch.',({brass,creak,rasp})=>{brass(.007,.44,.89,.09);creak(.065,.19,280,.13);rasp(.076,.48,566,.66)});
x('bagClose','Tasche schließen','S',-17,3,.517,'Tasche verlassen','Klappe fällt weich zurück, dann tippt der Verschluss gegen das Leder.',({hit,rasp,brass})=>{rasp(.002,.176,547,.49);hit(.183,145,.81,.192,.19);brass(.25,.39,.79,.092)});
x('book','Feldbuch aufschlagen','M',-16,3,.766,'Journal aufrufen','Fester Einband knarzt, mehrere dünne Seiten trennen sich.',({creak,crinkle,hit})=>{creak(.003,.202,350,.16);crinkle(.116,.44,.47);hit(.463,159,.57,.166,.14)});
x('page','Seite umblättern','S',-18,4,.524,'Vorige oder nächste Notiz','Ein einzelnes, weiches Blatt hebt sich und fällt flach.',({crinkle,rasp,noise})=>{crinkle(.005,.124,.27);rasp(.048,.321,1583,.43);noise(.277,.153,411,.65,.62,.016)});
x('hint','Hinweis aufdecken','S',-20,3,.409,'Tipp im Feldbuch','Ein kurzer Strich wie eine Bleistiftunterstreichung.',({rasp,hit})=>{hit(.003,322,.29,.069,.28);rasp(.033,.28,2308,.55,2)});
x('save','Spiel sichern','M',-16,3,.52,'Manueller Speicherplatz','Kurze Büroklammer und ein satter Stempel auf Karteikarton.',({brass,crinkle,hit})=>{brass(.005,.27,1.18,.082);crinkle(.028,.216,.33);hit(.248,148,.89,.192,.4)});
x('load','Spielstand öffnen','M',-16,3,.578,'Laden oder Fortsetzen','Eine feste Karte gleitet aus dem Fach, die Klammer federt zurück.',({hit,rasp,brass})=>{hit(.004,217,.81,.117,.37);rasp(.077,.346,890,.47);brass(.391,.27,.87,.083)});
x('map','Karte entfalten','S',-16,3,.923,'Reise- oder Grabungskarte','Zwei alte Papierfalze knistern nacheinander auf.',({crinkle,rasp})=>{crinkle(.006,.226,.66);crinkle(.244,.319,.54);rasp(.409,.384,729,.53)});
x('cut','Szenenblende','S',-22,3,.648,'Kurzer Ortswechsel','Leiser Projektorvorhang, ein matter Luftzug durch die Blende.',({noise,rasp})=>{noise(.017,.562,278,.81,.62,.21,1);rasp(.161,.33,1324,.13)});
x=add(6);
x('train','Dampfzug im Neretvatal','M',-12,3,3.682,'Zwischensequenz auf der Schiene','Schienenstöße paarweise, Zylinderatem und tiefer Wagenkasten ziehen vorüber.',({noise,hit,brass,grains})=>{noise(.003,3.58,118,.77,.69,1.4,1);noise(.149,3.26,633,.6,.34,1.12);grains(.21,2.96,86,1091,.17);for(let i=0;i<9;i++){const t=.07+i*.367,u=.28+.64*Math.sin(i*.39);hit(t,137,u,.201,.48);hit(t+.127,114,u*.76,.197,.47);brass(t+.02,u*.45,.68,.092);noise(t+.081,.25,1159,.58,.24*u,.064);}});
x('knock','Drei Schläge von innen','M',-12,3,1.32,'Am See oder im verschütteten Keller','Zwei hohle Schläge, eine Lücke, ein dritter etwas schwächerer Ruf.',({hit,noise})=>{for(const [t,g] of [[.01,.92],[.221,.75],[.709,.67]]){hit(t,164,g,.318,.43);noise(t+.011,.395,273,1.97,g*.55,.008,3)}});
x('thunder','Gewitter am See','M',-12,3,4.274,'Dunkle Wetterfront im Intro','Entfernter Riss, breiter Donner und gedämpfte Reflexionen am Kraterrand.',({noise,rand,grains})=>{noise(.006,.63,492,.63,.54,.016,3);grains(.018,.28,47,901,.26);noise(.026,1.43,134,.86,.75,.07);for(let i=0;i<12;i++)noise(.131+i*.21,rand(.94,1.74),rand(74,164),.97,.94-i*.057,rand(.069,.27))});
x('collapse','Felsbruch','M',-11,3,2.776,'Einsturz oder abrutschendes Gestein','Der Fels reißt tief auf. Brocken und kleiner Schutt schlagen zeitversetzt nach.',({thud,hit,noise,rand,grains})=>{thud(.017,.91);noise(.01,2.4,143,.71,.64,.19);noise(.18,1.5,776,.59,.33,.1);grains(.009,1.38,227,1280,.43,.09);for(let i=0;i<17;i++)hit(.038+i*.126+rand(0,.085),rand(118,299),.77-i*.034,rand(.15,.31),.42)});
x('splash','Sturz ins Wasser','M',-13,3,1.883,'Ein Gegenstand fällt in den See','Kurzer dumpfer Eintritt, nasser Sprühfächer und weit unten ein Echo.',({splash,thud,noise})=>{thud(.012,.68);splash(.016,.973,.89);splash(.359,1.23,.36);noise(.24,1.473,245,.87,.49,.174)});
x('rope','Hanf unter Spannung','M',-14,4,1.101,'Sicherungsseil spannen','Trockene Fasern reiben, die Litzen knarzen und der Knoten zieht fest.',({rasp,creak,hit,grains})=>{rasp(.004,.714,748,.54,2);creak(.167,.419,331,.18);grains(.24,.43,71,1720,.29);hit(.758,154,.54,.177,.17)});
x('radio','Meldung vom 6. April','M',-17,3,2.033,'Radio im Epilog','Röhrenrauschen, zwei Kontaktfehler und abreißende, unverständliche Sprachfarbe.',({noise,crackle,rand})=>{noise(.003,1.94,1251,.66,.31,.322,1);crackle(.022,1.71,52,.52);for(let i=0;i<7;i++){const t=.23+i*.191;noise(t,.192,rand(360,780),5,.43,.062);noise(t,.167,rand(1200,2310),5,.22,.044)}});
x('bolt','Schwellenriegel','M',-12,3,.86,'Die Tür verschließen','Langer, schwerer Eisenweg mit einem endgültigen doppelten Anschlag.',({hit,rasp,brass,grind})=>{hit(.008,172,.6);rasp(.071,.369,382,.66,2);grind(.133,5,.048,.14);hit(.466,104,.92,.304);brass(.498,.42,.49,.197);hit(.567,216,.28)});
x('clasp','Die Hand ergreifen','M',-14,3,.775,'Brüder an der Schwelle','Trockener Handkontakt, Stoff unter Last und ein kurzer angespannter Atemzug.',({hit,rasp,breathe})=>{hit(.004,168,.64,.141,.15);rasp(.037,.418,814,.53,2);breathe(.196,.465,.47)});
x('reveal','Etwas wird sichtbar','M',-17,3,1.293,'Bildrand oder verborgene Spur','Pulsierender Luftzug, feiner Objektivmechanismus, dann Ruhe.',({noise,clack})=>{noise(.002,.792,232,.74,.52,.57,1);noise(.197,.922,1303,1.13,.14,.397);clack(.544,.26)});
x('magic','Das unmögliche Foto','S',-18,3,2.155,'Jakov an der Felstür','Rückwärts anschwellende Silberschicht, Atem und ein plötzlich trockener Klick.',({noise,grains,breathe,clack})=>{noise(.002,1.59,175,.83,.47,1.419,1);noise(.264,1.263,2540,1.32,.19,1.17,1);breathe(.32,1.19,.47);grains(.831,.561,67,2760,.14,.067,2.6);clack(1.439,.42);noise(1.49,.602,381,1.31,.21,.03)});
x('found','Spur gesichert','M',-15,4,.672,'Ein Rätsel ist gelöst','Eine Feder löst sich, die Führung fällt bündig ein.',({grind,hit,brass,rasp})=>{rasp(.003,.235,749,.44);grind(.063,3,.069,.37);hit(.299,157,.78,.217,.3);brass(.313,.37,.72,.137)});
x('reject','Fehlversuch','M',-19,3,.391,'Unpassendes Teil oder falsche Stellung','Kurzes Gegenschaben und Zurückfedern. Ruhig, ohne Strafsignal.',({rasp,hit})=>{rasp(.008,.144,743,.66);hit(.143,207,.62,.098,.15);rasp(.177,.159,547,.39)});
x('success','Mechanismus gelöst','S',-15,3,.977,'Längerer Erfolgsmoment','Spannung im Holz lässt nach, eine Klinke fällt mit Nachdruck.',({creak,hit,brass,noise})=>{creak(.006,.34,312,.21);hit(.392,134,.83,.232);brass(.427,.34,.62,.181);noise(.456,.457,307,.74,.31,.073)});
x('chapter','Kapitelblende','S',-17,3,1.137,'Kapitelkarte erscheint','Eine Filmrolle läuft kurz an und rastet unter einem weichen Luftzug ein.',({grind,noise,clack})=>{noise(.008,1.037,216,.77,.62,.47,1);grind(.117,7,.072,.16);clack(.64,.42)});
x('end','Schlussbild','S',-17,2,1.386,'Abblende und Abspann','Langer Papierstrich. Der Buchdeckel fällt leise zu.',({crinkle,rasp,hit,noise})=>{crinkle(.009,.294,.33);rasp(.228,.454,657,.51);hit(.67,118,.76,.319,.22);noise(.693,.612,178,.76,.39,.012)});
x=add(4);
x('kurbel','Kurbel am Wandapparat','M',-15,3,1.42,'Das Fernamt rufen','Eine Handkurbel surrt, im Kasten schlägt der Wecker schwach mit an.',({grind,mode,rasp})=>{grind(.01,15,.066,.34);rasp(.01,1.02,520,.3);for(let i=0;i<9;i++){mode(.06+i*.11,.2,1610,.12);mode(.115+i*.11,.2,2040,.1)}});
x('telefon','Telefon','M',-15,2,2.35,'Ein Anruf in Katas Küche','Zwei Glockenschalen und ein Klöppel, zwei lange Zeichen.',({mode,hit})=>{for(const a of [.01,1.22])for(let i=0;i<19;i++){const t=a+i*.049;hit(t,900,.1,.02,.8);mode(t,.36,i%2?1480:1870,.34);mode(t,.22,i%2?3620:4410,.1)}});
x('auflegen','Hörer einhängen','M',-17,3,.62,'Ende eines Gesprächs','Der Haken gibt nach, die Glocke im Kasten klingt noch einen Augenblick.',({hit,brass,mode})=>{hit(.01,268,.7,.1,.5);brass(.05,.4,.8,.12);mode(.07,.42,1720,.14)});
x('rangieren','Rangierlokomotive','S',-18,2,4.1,'Nachts am Bahnhof','Fünf schwere Auspuffschläge, dann stoßen weit hinten Puffer aneinander.',({noise,brass,thud})=>{for(let i=0;i<5;i++){noise(.05+i*.47,.4,330,.6,.55-.05*i,.05);noise(.07+i*.47,.3,1250,.7,.2,.06)}for(const [t,g] of [[2.72,.9],[2.95,.55],[3.13,.38],[3.28,.24]]){thud(t,g*.7);brass(t+.01,g*.6,.52,.5)}});
x('klopf','Ein Klopfen','M',-13,3,.5,'Hinter dem Backofen','Ein einzelner Knöchelschlag auf Stein, kurz und hohl.',({hit,noise})=>{hit(.008,172,.9,.24,.44);noise(.016,.3,284,1.9,.42,.008,3)});
x('einton','Zwei Stimmen, ein Ton','M',-19,2,2.6,'Im Dunkeln','Zwei Frauen summen denselben Ton, um ein Haar verstimmt.',({tone,noise})=>{tone(.02,2.3,392,.5,[1,.42,.2,.09,.04],.22,.8);tone(.16,2.1,394.4,.38,[1,.5,.16,.1,.03],.26,1.1);noise(.02,2.2,1500,1.4,.025,.3,1)});
x('ticken','Taschenuhr','M',-19,2,2.3,'Emil sieht nach der Zeit','Ein Deckel springt auf, darunter läuft eine kleine Unruh.',({hit,brass})=>{brass(.01,.32,1.9,.07);for(let i=0;i<9;i++)hit(.26+i*.2,i%2?2350:2750,.3,.018,.9)});
x('pfiffe','Zwei Pfiffe','M',-18,2,1.5,'Davids Zeichen','Eine Blechpfeife, zweimal kurz hintereinander.',({tone,noise})=>{for(const [t,d] of [[.02,.34],[.6,.46]]){tone(t,d,1690,.6,[1,.16,.05],.03,.5);noise(t,d,1690,9,.2,.04,1);noise(t,.05,3300,1.2,.25,.004)}});
x('ansage','Anfang einer Ansage','M',-19,2,1.24,'Radio am 6. April','Eine Stimme holt aus und kommt nicht weiter.',({murmur,noise})=>{noise(0,1.2,1500,.6,.05,.02,1);murmur(.05,1.22,112,.8)});

function bed(id,title,T,character,recipe){
 object(id,title,4,'S',-17,2,T,'Raumspur',character,recipe);units[id].loop=true;
}
bed('wind','Wind über Kalk',10.87,'Tiefe, ungleichmäßige Böen. Gras und trockene Zweige ziehen im Wind nach.',({roomTone,noise,T,rand})=>{
 roomTone(163,.62);roomTone(427,.18);for(let i=0;i<5;i++){const t=i*T/5;noise(t,rand(3.13,5.77),rand(241,441),1.2,.37,1.98,1);noise(t+.61,2.77,rand(571,1072),1.44,.14,1.42,1)}
});
bed('rain','Feiner Nieselregen',8.39,'Viele kleine diffuse Einschläge auf Blättern und rauem Stein.',({roomTone,scatter,noise,rand})=>{roomTone(717,.59);roomTone(2942,.34);scatter(573,t=>noise(t,rand(.023,.126),rand(845,4770),rand(2,7),rand(.12,.67),.003,2))});
bed('roof','Tropfen auf dem Glasdach',10.61,'Einzelne helle Tropfen auf unterschiedlichen Scheiben, Regenrinne in der Ferne.',({scatter,drop,noise,roomTone,rand})=>{roomTone(343,.38);scatter(105,t=>{drop(t,rand(.23,.82));noise(t+.005,.109,rand(287,657),3,.46,.003,3)})});
bed('shore','Adria am Kai',12.23,'Drei verschieden große Wellen laufen an Stein aus. Schaum löst sich auf.',({noise,grains,drop,rand})=>{
 for(const t of [0,3.8,8.35]){noise(t,6.17,162,.64,.78,2.17,1);noise(t+.743,5.03,774,.76,.44,1.76,1);noise(t+1.347,3.076,2151,.67,.22,1.12);grains(t+1.468,2.264,121,1258,.23,.147,1.97);for(let i=0;i<32;i++)drop(t+rand(2.89,4.75),.19)}
});
bed('river','Strömung der Neretva',8.49,'Breites Flussbett, kurze Wirbel an den Steinen und wenig Brandung.',({roomTone,scatter,noise,rand})=>{roomTone(201,.47);roomTone(980,.19);scatter(58,t=>noise(t,rand(.132,.816),rand(315,1650),1.3,rand(.15,.43),.069,2))});
bed('ripples','Wasser am Fels',7.31,'Kleine Wellen und hohle Luftblasen in Felsspalten.',({scatter,noise,drop,rand,roomTone})=>{roomTone(210,.24);scatter(31,t=>{noise(t,rand(.327,.782),rand(184,470),1,.69,.096);noise(t+.054,.309,1213,1.4,.33,.06);drop(t+.16,.48)});scatter(65,t=>drop(t,rand(.17,.56)))});
bed('insects','Insekten am Abend',12.49,'Leise, versetzte Zirplaute zwischen längeren Pausen.',({noise,rand,roomTone})=>{
 for(const [f,t] of [[3420,0],[4250,.61],[3710,3.914],[3180,8.173]]){let now=t;for(let i=0;i<5;i++){for(let j=0;j<4;j++)noise(now+j*.026,.022,f+rand(-70,70),23,rand(.42,.91),.008,2);now+=rand(.27,.44)}}
 roomTone(4210,.034,1.2);
});
bed('stove','Feuer im Gusseisenofen',7.71,'Warmer Luftzug und unregelmäßige, unterschiedlich weit entfernte Holzsplitter.',({roomTone,crackle,T,scatter,noise})=>{roomTone(143,.57);roomTone(613,.21);crackle(0,T,163,.67);scatter(14,t=>noise(t,.167,413,2,.75,.004,3))});
bed('fan','Lüftung der Projektionslampe',5.81,'Weich brummendes Gebläse, leise Unwucht der Welle und Gehäuserasseln.',({roomTone,scatter,noise,rand})=>{roomTone(136,.53,5);roomTone(376,.31,1.2);roomTone(865,.15);scatter(50,t=>noise(t,rand(.057,.199),879,1.1,.13,.024))});
bed('air','Innenraum hinter dicken Wänden',6.73,'Gefilterter Straßenraum, tiefer Luftzug in den Dielen und im Mauerwerk.',({roomTone,scatter,noise})=>{roomTone(143,.74,1.12);roomTone(336,.27);roomTone(737,.12);scatter(7,t=>noise(t,1.238,281,1.43,.2,.374,1))});
bed('people','Stimmen hinter der Tür',10.57,'Diffuses, wortloses Stimmengewirr aus überlagerten Rauschformanten.',({roomTone,scatter,rand,noise})=>{
 roomTone(327,.24);scatter(52,t=>{const f=rand(354,867),d=rand(.122,.443),v=rand(.09,.34);noise(t,d,f,7,v,d*.35,1);noise(t+.006,d,rand(913,2398),5,v*.51,d*.21,1);noise(t,d,rand(103,259),8,v*.7,d*.28,1)});
});
bed('harbour','Hafenbetrieb',11.34,'Langsam tuckerndes Boot im Hintergrund, Tauwerk und ein loser Schäkel.',({noise,rand,hit,brass,creak})=>{
 for(let i=0;i<70;i++){const t=i*11.34/70+rand(0,.01);noise(t,.288,119,1.7,.67,.05);noise(t+.049,.184,233,1,.21,.036)}
 for(const t of [.6,4.13,8.38]){hit(t,174,.31,.212,.12);brass(t+.042,.171,.72);creak(t+.131,.332,351,.052)}
});
bed('drip','Becken und Wasserleitung',9.39,'Hahn tropft in eine flache Schale, die Leitung rauscht hinter der Wand.',({scatter,roomTone,rand,drop})=>{roomTone(451,.33);roomTone(1841,.141);scatter(12,t=>{drop(t,rand(.46,.79));drop(t+.081,.25)})});
bed('street','Straße durch Fensterläden',10.24,'Fernverkehr und rollendes Karrenrad, durch Holz und Glas gedämpft.',({noise,roomTone,hit,rand})=>{roomTone(229,.31);noise(.004,8.73,127,1.5,.51,3.8,1);noise(.851,6.72,561,.72,.24,2.9,1);for(let i=0;i<23;i++)hit(.6+i*.31+rand(0,.036),162,.16,.173,.15)});
bed('rails','Rad und Weiche',8.64,'Langsame Achsgruppen auf dem Nachbargleis, im Hintergrund entweicht Dampf.',({roomTone,hit,brass,noise})=>{roomTone(136,.71);noise(.3,5.53,1251,.71,.37,1.28,1);for(let i=0;i<9;i++){hit(.96*i,121,.68,.293,.37);brass(.96*i+.024,.29,.61);hit(.96*i+.191,102,.49,.286,.28)}});
bed('wheel','Transmissionsriemen',7.47,'Gummiband auf einer großen Rolle, dumpfer Takt einer entfernten Druckmaschine.',({roomTone,rasp,hit,brass})=>{roomTone(154,.57);for(let i=0;i<6;i++){const t=i*1.245;rasp(t,.72,432,.41);hit(t+.56,111,.77,.24,.31);brass(t+.678,.24,.46)}});
bed('leaves','Laub am Gartenweg',8.73,'Leichtes, ungleichmäßiges Reiben nasser Blätter in den Kronen.',({scatter,noise,grains,roomTone,rand})=>{roomTone(548,.28);scatter(21,t=>{noise(t,rand(.314,1.427),1322,.77,.32,.2,1);grains(t,.314,23,2240,.24,.116)})});
bed('porcelain','Geschirr im Nebenraum',13.79,'Entfernte Untertassen, Stoff und ein Stuhl, der kurz über den Boden scharrt.',({roomTone,hit,brass,rasp,scatter})=>{roomTone(363,.22);scatter(9,t=>{hit(t,362,.43,.115,.23);brass(t,.22,1.36,.134);hit(t+.096,297,.16,.161,.19)});rasp(4.826,.39,228,.32);rasp(10.3,.7,246,.24)});
bed('workshop','Handwerk hinter der Wand',12.22,'Kleine Serien gedämpfter Werkstattschläge, dazwischen ein Schleifstein.',({roomTone,hit,brass,rasp,rand})=>{roomTone(278,.39);for(const t of [1.32,6.84,10.43])for(let i=0;i<4;i++){const u=t+i*.249+rand(0,.054);hit(u,269,.47,.19,.37);brass(u,.25,.71,.151)}rasp(3.22,.84,928,.34)});
bed('funk','Radio hinter einem Fenster',13.1,'Eine Männerstimme liest vor. Satz für Satz, kein Wort ist zu verstehen.',({murmur,roomTone,rand})=>{
 roomTone(1250,.03,1.1);for(let t=.2;t<12;){const satz=Math.min(rand(1.5,3),12.8-t);murmur(t,t+satz,rand(103,114),.8);t+=satz+rand(.4,.85)}
});
bed('gesang','Viele singen, weit weg',19.2,'Männer und Frauen auf der Brücke. Der Wind bringt die Töne, die Worte nicht.',({tone,roomTone,noise,rand})=>{
 roomTone(520,.05);const zeile=[[0,1.5,3],[1.5,.7,5],[2.2,1.5,7],[3.8,2,5],[6,1.5,3],[7.5,.7,2],[8.3,2.7,0],[11.6,1.5,5],[13.1,.7,7],[13.8,1.4,8],[15.3,.8,7],[16.1,2.6,3]];
 for(const [t,d,n] of zeile){const g=165*2**(n/12);for(const [m,v] of [[1,.5],[1,.45],[2,.3],[2,.24],[1.5,.13]])tone(t+rand(0,.13),d*rand(.94,1.12),g*m*rand(.989,1.011),v,m<2?[.5,1,.55,.22]:[1,.4,.12],.16,.9);noise(t,d,g*3,3,.12,.2,1)}
});
bed('uhr','Bahnhofsuhr',8,'Ein Zeiger, der jede Sekunde einzeln nimmt.',({hit,brass,roomTone})=>{roomTone(180,.02);for(let i=0;i<8;i++){hit(.1+i,i%2?520:610,.5,.045,.55);brass(.108+i,.12,1.5,.05)}});
bed('tanz','Musik im kleinen Radio',14.4,'Ein Walzer, von dem der Lautsprecher nur die Mitte übrig lässt.',({tone,noise,roomTone})=>{
 roomTone(1900,.02,1);const takt=1.2,H=n=>523.25*2**(n/12);
 [[0,4,7],[0,4,7],[2,5,-1],[2,5,-1],[-3,0,4],[-3,0,5],[-5,-1,2],[-5,-1,5],[0,4,7],[0,4,-3],[-1,2,5],[0,4,7]].forEach((a,i)=>{for(const b of [1,2])for(const n of a)tone(i*takt+b*takt/3,.2,H(n)/2,.13,[.3,1,.5,.2],.02)});
 [[0,.8,7],[.8,.4,9],[1.2,1.1,7],[2.4,.8,5],[3.2,.4,7],[3.6,1.1,5],[4.8,.4,4],[5.2,.4,5],[5.6,.4,4],[6,1.1,0],[7.2,.8,2],[8,.4,4],[8.4,1.1,2],[9.6,.8,4],[10.4,.4,7],[10.8,.8,9],[11.6,.4,7],[12,.8,5],[12.8,.4,2],[13.2,1.1,0]].forEach(([t,d,n])=>tone(t,d,H(n),.3,[1,.45,.3,.12],.04,.7));
 for(let i=0;i<60;i++)noise(i*.24,.02,2600,1,.03,.002,3)
});
// Room mix = independent stems, volume relative to the nominal level, drift and pan.
function space(id,title,surface,environment,wet,...layers){
 rooms[id]={id,title,surface,environment,wet,layers};
 for(const [k] of layers){const u=units[k];u.trigger=(u.trigger==='Raumspur'?'':u.trigger+' · ')+title;}
}
space('menu','Hauptmenü','rock','Abend am See, bevor das Bild zum Leben kommt.',.09,['wind',-3,.82,-.26],['ripples',-7,.74,.34],['insects',-13,.92,.19]);
space('vorspiel','Vorspiel','rock','Nacht vor Gavans Tür. Wind im Kessel, weit unten Wasser.',.29,['wind',-4,.72,.22],['ripples',-10,.69,-.34]);
space('intro','Prolog','rock','Drohendes Wetter, Regen erreicht die Felskante.',.19,['wind',-1,.88,.25],['rain',-4,.79,-.46]);
space('museum','Vortragssaal','stone','Im Lampenschein, während Regen auf das Glasdach fällt.',.24,['rain',-4,.76,.31],['roof',-7,.93,.53],['fan',-5,.96,-.41]);
space('saal','Vortragssaal am Abend','stone','Achtzig Leute, die still sein wollen, und die Lüftung des Projektors.',.24,['fan',-4,.96,-.41],['people',-11,.9,.2]);
space('prologue','Am Roten See','rock','Abend über dem Kessel. Wasser weit unten, sonst nur Wind.',.29,['wind',-1,.82,.22],['ripples',-6,.69,-.34],['insects',-13,.92,.19]);
space('archive','Plattenarchiv','wood','Letzter Regen am Fenster, hinter dicken Wänden die ersten Fuhrwerke.',.12,['air',-4,1,-.21],['rain',-9,.74,-.52],['roof',-12,.71,.32],['street',-13,.74,.37]);
space('court','Museumsgarten','grass','Morgen nach dem Regen. Es tropft aus den Zweigen, der Brunnen läuft.',.13,['leaves',-2,.97,.49],['drip',-5,1.06,.22],['ripples',-9,1.12,-.31]);
space('lab','Restaurierung','stone','Ruhiger Arbeitsraum, Werkzeug aus dem Nebenzimmer.',.14,['air',-3,1,-.23],['workshop',-12,.77,.31],['roof',-11,.86,-.38]);
space('bazaar','Kupferschmiede','stone','Gasse am Spätnachmittag mit Stimmen und gedämpften Hämmern.',.1,['workshop',-2,.98,.46],['people',-6,.95,-.29],['street',-13,.92,-.42]);
space('cafe','Kaffeehaus','carpet','Gespräche hinter dem Tisch, Geschirr im Nebenraum.',.12,['people',-3,.87,.23],['porcelain',-4,1,-.42],['street',-8,.84,.16]);
space('studio','Dunkelkammer','wood','Wasser im Becken, eine Lüftung hinter der Tür.',.08,['drip',-3,.88,.37],['fan',-8,.81,-.29],['air',-8,.91,0]);
space('print','Druckerei','wood','Die große Maschine arbeitet hörbar hinter der Wand.',.17,['wheel',-1,1,-.31],['air',-6,.98,.18],['street',-8,.87,.48]);
space('post','Hauptpost','stone','Hohe Schalterhalle. Stimmen und Schritte verschwimmen im Raum.',.28,['people',-6,1.02,.37],['air',-4,1.15,-.29],['street',-9,.93,-.33]);
space('station','Bahnhof Sarajevo','wet','Nasser Bahnsteig im ersten Licht. Der nächste Zug rollt an.',.18,['rails',-1,.87,.4],['drip',-10,.9,-.31],['people',-8,.99,-.48]);
space('rail','Im Zug','wood','Reise bei Tagesanbruch. Räder laufen rascher über die Stöße.',.07,['rails',-1,1.23,-.33],['wind',-5,.97,.36],['air',-6,1.05,.14]);
space('truck','Frachthof Mostar','wet','Letzte Sonne am Fluss. Verkehr auf der anderen Seite der Neretva.',.1,['river',-1,.87,.22],['street',-6,1.04,-.31],['wind',-7,.94,.46],['gesang',-9,1,-.12]);
space('quay','Riva in Split','stone','Offener Kai mit Seegang, Bootsmotor und nassen Kaimauern.',.12,['shore',0,1.06,-.37],['ripples',-6,1.09,.29],['harbour',-4,.93,.47]);
space('inn','Pension Jadran','carpet','Hafengeräusche dringen durch ein geöffnetes Fenster.',.09,['shore',-9,.69,-.38],['harbour',-9,.75,.34],['porcelain',-7,.86,.43]);
space('kitchen','Roško Polje','wood','Wind in den Läden, Glut im Herd, draußen wird es dunkel.',.08,['wind',-6,.69,.31],['stove',0,1,-.32],['insects',-15,.91,.44]);
space('ruin','Ruine bei Imotski','gravel','Stille im Gras und einzelne Böen durch die Steine.',.14,['wind',-1,1.08,-.28],['insects',-8,.99,.43],['leaves',-8,.81,.21]);
space('lake','Crveno jezero','rock','Felskessel im letzten Licht. Wasser weit unten.',.29,['wind',0,.82,.22],['ripples',-6,.69,-.34],['shore',-10,.71,.11]);
space('threshold','Die Schwelle','rock','Ein engerer Raum vor der Entscheidung. Die Außenwelt tritt zurück.',.24,['air',-3,.76,-.28],['wind',-7,.67,.41],['drip',-13,.68,.13]);
space('end','Epilog','wood','Morgenstille, der Herd brennt noch.',.07,['stove',-5,.85,-.27],['wind',-10,.72,.34]);
space('cafe-radio','Kaffeehaus, Radio gegenüber','carpet','Drinnen redet keiner. Gegenüber liest jemand vor.',.12,['funk',-1,1,.46],['street',-13,.84,.16]);
space('bank','Bahnsteig in der Nacht','wet','Die Bahnhofsuhr und ein Tropfen, sonst nichts.',.2,['uhr',-3,1,.34],['drip',-12,.82,-.4]);
space('morgen','Katas Küche, Radio an','wood','Musik aus dem kleinen Radio auf der Fensterbank.',.07,['tanz',-5,1,-.5],['stove',-10,.85,.32]);
space('kontor','Nikos Kontor','wood','Hinter Glas. Der Hof klingt, als läge er unter Wasser.',.09,['air',-5,1,-.2],['river',-14,.8,.4],['gesang',-16,1,.2]);
space('tabak','Nikos Tabakladen','wood','Eine Uhr, ein Lampenschirm, draußen der Gesang.',.08,['uhr',-9,.9,-.4],['air',-7,1,.2],['gesang',-13,1,.3]);
space('bruecke','An der Alten Brücke','stone','Viele Stimmen vor dem Turm, der Fluss weit unten.',.17,['gesang',-3,1,.28],['river',-6,.8,.4],['wind',-9,.94,-.3]);
space('cafesplit','Café an der Riva','stone','Geschirr, Zeitungen, zwei Tische weiter ein Streit über das Wetter.',.11,['people',-6,1,-.3],['porcelain',-6,1,.4],['shore',-6,1.06,.2]);
space('riva1','Riva, am Steg','stone','Aussteigende, ein Bootsmotor, Möwen keine.',.12,['shore',-2,1.06,.3],['people',-9,1,-.2],['harbour',-6,.93,.47]);
space('riva2','Riva, vor der Kirche','stone','Weniger Leute. Der Kai endet hier.',.13,['shore',-4,1,.4],['people',-13,1,-.2]);
space('strasse','Im Führerhaus','wood','Nur der Motor und der Wind in der Plane.',.05,['rails',-9,.62,0],['wind',-4,.9,.3]);
space('grabung','Grabung 1937','rock','Juli. Grillen, ein Pinsel auf Stein, sonst nur Hitze.',.16,['insects',-5,1,.2],['wind',-11,.9,-.3]);
space('tischhof','Erster Hof','wood','Ein leeres Haus. Der Wind sucht die Ritzen ab.',.1,['wind',-7,.7,.35],['air',-8,.8,-.2]);
space('pferdehof','Zweiter Hof','wood','Stroh, ein schwerer Atem, draußen Fliegen.',.08,['air',-5,.8,.3],['insects',-15,.9,-.3],['wind',-13,.8,.2]);
space('grenzhof','Dritter Hof','rock','Offener Himmel, der Berg kühlt ab.',.2,['wind',-3,.82,.24],['insects',-12,.9,-.3]);
space('keller','Die alte Backstube','stone','Tief unter dem Stall. Putz rieselt, sonst nichts.',.26,['drip',-10,.84,.4],['air',-9,.7,-.2]);
space('vorhof','Gavans Vorhof','stone','Hoher Fels. Draußen Wind, drinnen nur der eigene Schritt.',.3,['air',-5,.74,-.3],['wind',-10,.7,-.45]);
space('sommerhof','Gavans Sommerhof','stone','Warmer Stein. Es ist so still, dass man den Staub hört.',.22,['air',-8,.9,.2],['insects',-17,.9,-.5]);
space('winterhof','Gavans Winterhof','stone','Kalte Halle. Wasser irgendwo im Fels.',.34,['drip',-3,.8,.35],['air',-7,.66,-.2],['ripples',-13,.7,.1]);
space('backstube','Die alte Backstube','stone','Die Tür steht offen. Zum ersten Mal bewegt sich die Luft.',.24,['air',-6,.84,.5],['wind',-13,.8,.5],['drip',-14,.84,-.4]);
space('morgen-still','Katas Küche, Radio stumm','wood','Der Herd ist fast aus. Im Radio rauscht es nicht einmal.',.07,['stove',-12,.7,.32],['wind',-13,.66,.34]);

// Runtime: bounded PCM cache, separate room and foreground buses, soft-knee output.
// The occasional early return on unsupported audio devices deliberately leaves gameplay available.
let target=null;
let ctx,master,ambi,dry,verb,cur,muted=false,ducked=false,place='menu',activated=false,volume=.83,serial=0;
const pcm=new Map(),plays=new Set(),last=new Map(),history=new Map();
let bytes=0;

// Loops are prepared off the UI thread, with a direct fallback when blob workers
// are blocked. A worker is only created on demand and released when idle.
let helper,helperDisabled=false,releaseWorker;const pending=new Map();
function shutWorker(){
 if(helper){helper.terminate();helper=null}
}
function workerFailure(){
 helperDisabled=true;shutWorker();
 for(const [,resolve] of pending)resolve(null);
 pending.clear();
}
function bake(id,index){
 const key=id+':'+index;
 if(pcm.has(key)||helperDisabled||!host.Worker||!host.Blob)return Promise.resolve(null);
 return new Promise(resolve=>{
  try{
   clearTimeout(releaseWorker);
   if(!helper){
    const code='('+buildFoley.toString()+')(self);';
    const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
    try{helper=new Worker(url)}finally{URL.revokeObjectURL(url)}
    helper.onerror=ev=>{ev.preventDefault();workerFailure()};
    helper.onmessage=ev=>{
     const {key,data}=ev.data;
     pending.get(key)?.(data);pending.delete(key);
     if(!pending.size)releaseWorker=setTimeout(shutWorker,18000);
    };
   }
   if(pending.has(key)){
    const prev=pending.get(key);pending.set(key,data=>{prev(data);resolve(data)});return;
   }
   pending.set(key,resolve);helper.postMessage({id,index,key});
  }catch{workerFailure();resolve(null)}
 });
}
function buffer(id,index,cached){
 const key=id+':'+index;
 if(pcm.has(key)){const b=pcm.get(key);pcm.delete(key);pcm.set(key,b);return b}
 const data=cached||render(id,index),b=ctx.createBuffer(1,data.length,fs);b.getChannelData(0).set(data);
 while(pcm.size>0&&bytes+data.byteLength>13421772){
   const first=pcm.keys().next().value;bytes-=pcm.get(first).length*4;pcm.delete(first);
 }
 pcm.set(key,b);bytes+=data.byteLength;return b;
}
function gain(target,v){
 const node=ctx.createGain();node.gain.value=v;node.connect(target);return node;
}
function glide(node,val,time=.046){
 if(!node||!ctx)return;
 const t=ctx.currentTime;
 node.gain.cancelScheduledValues(t);node.gain.setTargetAtTime(val,t,time);
}
function connect(){
 const clip=ctx.createDynamicsCompressor();
 for(const [k,v] of Object.entries({threshold:-10,knee:9,ratio:5,attack:.004,release:.17}))clip[k].value=v;
 clip.connect(ctx.destination);
 master=gain(clip,muted?0:volume);ambi=gain(master,ducked?.51:1);dry=gain(master,1);
 // Three short, filtered reflections. No sustained feedback or heavy convolution.
 verb=gain(master,.11);
 for(const [seconds,pan,tone,v] of [[.021,-.45,3910,.49],[.043,.56,2470,.38],[.082,-.16,1660,.25]]){
  const tap=ctx.createDelay(.14),lp=ctx.createBiquadFilter();tap.delayTime.value=seconds;lp.type='lowpass';lp.frequency.value=tone;
  tap.connect(lp);const out=gain(verb,v);
  if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=pan;lp.connect(p);p.connect(out)}else lp.connect(out);
  dry.connect(tap);
 }
}
function source(data,level,speed,pan,loop,bus,offset=0){
 const src=ctx.createBufferSource(),g=gain(bus,level);
 src.buffer=data;src.loop=loop;src.playbackRate.value=speed;
 const stereo=ctx.createStereoPanner&&pan?ctx.createStereoPanner():null;
 if(stereo){stereo.pan.value=clamp(pan,-1,1);src.connect(stereo);stereo.connect(g)}else src.connect(g);
 let gone=false;
 const token={endAt:t=>{if(!gone){gone=true;src.stop(t)}},finish:(time=.024)=>{
   if(gone)return;gone=true;
   const now=ctx.currentTime;g.gain.setTargetAtTime(0,now,Math.max(.002,time*.17));src.stop(now+time);
 }};
 src.onended=()=>{gone=true;src.disconnect();if(stereo)stereo.disconnect();g.disconnect();plays.delete(token)};
 src.start(0,offset);
 if(!loop)plays.add(token);return token;
}
function variant(k,count){
 const old=history.get(k);
 let v=Math.floor(Math.random()*count);
 if(old===v&&count>1)v=(v+1+Math.floor(Math.random()*(count-1)))%count;
 history.set(k,v);return v;
}
function fade(time=1.13){
 if(!cur)return;
 const old=cur;cur=null;
 const t=ctx.currentTime,g=old.bus.gain,base=Math.min(1,Math.max(0,(t-old.start)/old.rise));
 g.cancelScheduledValues(t);g.setValueAtTime(base,t);g.linearRampToValueAtTime(0,t+time);
 for(const node of old.nodes)node.endAt(t+time+.025);
}
function enter(){
 if(!activated||muted||target===place||!has(rooms,place))return;
 const room=rooms[place],version=++serial;
 target=place;
 async function layerAt(layer){
  if(version!==serial||muted||layer>=room.layers.length)return;
  const [id,v,speed,pan]=room.layers[layer],spec=units[id],k=history.get('bed-'+id)??variant('bed-'+id,2);
  const cached=await bake(id,k);
  if(version!==serial||muted)return;
  const a=buffer(id,k,cached),offset=Math.random()*a.duration;
  if(!layer){
    fade(.98);glide(verb,room.wet,.18);
    const bus=gain(ambi,0),t=ctx.currentTime;cur={id:place,start:t,bus,nodes:[],rise:.94};
    bus.gain.setValueAtTime(0,t);bus.gain.linearRampToValueAtTime(1,t+.94);
  }
  const input=gain(cur.bus,0);
  input.gain.setValueAtTime(0,ctx.currentTime);input.gain.linearRampToValueAtTime(1,ctx.currentTime+(layer?.39:.052));
  cur.nodes.push(source(a,db(spec.level+v),speed*(.977+Math.random()*.045),pan,true,input,offset));
  if(layer+1<room.layers.length)setTimeout(()=>layerAt(layer+1),14);
 }
 layerAt(0);
}
function init(){
 try{
  const AC=host.AudioContext||host.webkitAudioContext;if(!AC)return;
  if(!ctx){ctx=new AC();connect()}
  if(ctx.state!=='running'&&ctx.resume)ctx.resume()?.catch?.(()=>{});
  if(!activated){activated=true;enter()}
 }catch(_){activated=false;}
}
function mute(v){
 muted=!!v;if(!ctx)return;
 glide(master,muted?0:volume,.018);
 if(muted){serial++;target=null;fade(.095);for(const token of plays)token.finish(.087)}else enter()
}
function scene(id){if(has(rooms,id)){place=id;enter()}}
function duck(v){ducked=!!v;glide(ambi,ducked?.51:1,ducked?.058:.29)}
function level(v){if(Number.isFinite(v))volume=clamp(v,0,1.3);glide(master,muted?0:volume,.032)}
function fx(k,opt={}){
 if(!ctx||!activated||muted||ctx.state!=='running')return;
 opt=opt||{};
 if(k==='step'||k==='run'){
   const mat=surfaces.includes(opt.material)?opt.material:rooms[place]?.surface||'stone';k+='_'+mat;
 }
 const u=units[k];if(!u||u.loop)return;
 const gap=k==='hover'||k==='talkHover'?.12:k.startsWith('step_')||k.startsWith('run_')?.095:u.seconds>2?.68:.051;
 const t=ctx.currentTime;if((last.get(k)??-2)+gap>t)return;
 last.set(k,t);if(plays.size>=13)return;
 const choice=variant(k,u.variants),pan=Number.isFinite(opt.x)?clamp((opt.x-50)*.013,-.67,.67):0;
 const v=Number.isFinite(opt.gain)?clamp(opt.gain,0,1.5):1;
 source(buffer(k,choice),db(u.level)*(.91+Math.random()*.09)*v,.977+Math.random()*.046,pan,false,dry)
}
function stop(){
 serial++;target=null;if(!ctx)return;
 fade(.068);for(const token of plays)token.finish(.045);
}
function preview(id,take=0){
 if(!ctx){muted=true;init()}else if(ctx.state!=='running')init();if(!ctx)return false;
 stop();muteForPreview();
 if(id.startsWith('room:')||!has(units,id)&&has(rooms,id)){place=id.replace(/^room:/,'');enter();return true}
 const spec=units[id];if(!spec)return false;
 const a=buffer(id,clamp(Math.trunc(take),0,spec.variants-1));glide(verb,.139);
 if(spec.loop){
  const bus=gain(ambi,0),t=ctx.currentTime;
  cur={id:'single',start:t,bus,nodes:[source(a,db(spec.level),1,0,true,bus)],rise:.21};
  bus.gain.linearRampToValueAtTime(1,t+.21);
 }else source(a,db(spec.level),1,0,false,dry);
 return true;
}
function muteForPreview(){muted=false;duck(false);glide(master,volume,.007)}
if(typeof WorkerGlobalScope!=='undefined'&&host instanceof WorkerGlobalScope){
 host.onmessage=event=>{const {key,id,index}=event.data,data=render(id,index);host.postMessage({key,data},[data.buffer])};return;
}
host.S={init,mute,scene,fx,duck,level,stop,preview,units,rooms};
if(typeof module!=='undefined'&&module.exports)module.exports={render,units,rooms,fs};
})(typeof window==='undefined'?globalThis:window);

