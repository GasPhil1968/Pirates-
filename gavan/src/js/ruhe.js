/* Ruhebewegungen. Wer steht und schweigt, tut alle acht bis fünfzehn Sekunden eine
   Kleinigkeit, und nie tun es zwei zugleich. Wer angesprochen wird oder losgeht, hört
   sofort damit auf. Alles kommt aus den gemalten Tafeln: Ein Arm ist ein Ausschnitt, der
   sich am Ellbogen dreht, wie der Kopf in mimik.js am Hals. Die Bewegung selbst steht als
   idle-… in ruhe.css. Abschalten: „Atmosphäre und Animationen“.

   Eine Geste gilt für ein Feld einer Tafel. Alle Punkte sind Pixel der Tafel.
   t      Dauer in Sekunden           selten  kommt nur jedes vierte Mal dran
   kopf   Bewegung des Kopfes         leib    Bewegung der ganzen Figur über den Sohlen
   um     Drehpunkt für den Kopf, wenn er mit dem Oberkörper geht
   ohne   Umrisse, die der Leib so lange nicht zeigt
   teile  [Bewegung, Umriss, Drehpunkt, {auf: wohin der Drehpunkt kommt, vorn, flicken: Weg
          zu der Farbe, die eine Lücke füllt, haelt: Gegenstand, der mitgeht}]
   folge  gemalte Einzelbilder einer Bewegung, siehe bewegung.js
   bild   zeigt so lange ein anderes Feld derselben Figur (Haltung wie in pose)
   blick  wendet Jakov in eine andere Richtung und zurück
   wenn   Bedingung */
const gesten={};
{
 const steht={t:7.5,leib:'standbein'},neigt={t:4.8,kopf:'neigen'},nickt={t:4.6,kopf:'senken'};
 /* Lejla: Kopf zur Seite, eine Zeile mit dem Finger, Schultern. */
 gesten['townSprites 0 0']=[neigt,steht,
  {t:8.5,kopf:'lesen',ohne:[[[186,160],[192,182],[197,222],[203,250],[203,296],[186,296],[185,258],[181,232],[180,204],[180,172]]],
   teile:[['lejla-zeile',[[162,690],[172,680],[186,664],[198,646],[201,636],[207,626],[222,617],[258,622],[256,640],[228,658],[213,663],[209,678],[190,693],[172,707],[159,703]],[170,694],{auf:[180,184]}]]},
  {t:4.4,kopf:'heben',teile:[['schultern',[[60,76],[200,76],[204,296],[184,296],[180,189],[114,189],[114,302],[60,302]],[130,189],{vorn:1}]]}];
 /* Nur einmal im Spiel steht sie mit der Bronzehand da, nach der Runde durch die Reihen. */
 gesten.bronze={t:5.2,bild:0,kopf:'senken',leib:'standbein',ohne:gesten['townSprites 0 0'][2].ohne,
  teile:[['lejla-traegt',[[163,664],[180,662],[197,648],[200,636],[207,626],[222,617],[258,622],[256,640],[228,658],[213,663],[209,678],[190,693],[172,707],[159,703]],[170,694],{auf:[180,184],haelt:['hand',[228,617],58,-8]}]]};
 /* Ester: an der Kamera nesteln, Nase, vorbeugen, selten ein Foto. */
 /* Für die Nase gibt es kein eigenes Bild. Der Arm stammt aus der Haltung mit erhobener
    Kamera, der Kopf und die Kamera vor dem Bauch aus der ruhigen. */
 const nase=[['still',[[196,640],[244,655],[252,700],[252,716],[200,716]],[204,642],{auf:[1204,642]}],
  ['still',[[206,724],[232,724],[232,746],[206,746]],[206,724],{auf:[1206,747],vorn:1}],
  ['still',[[205,711],[249,711],[256,729],[266,736],[272,748],[271,771],[252,775],[234,769],[234,750],[205,750]],[204,642],{auf:[1204,642],vorn:1}],
  ['nase-kopf',[[154,560],[262,560],[262,636],[224,642],[219,652],[196,648],[186,640],[154,640]],[203,646],{auf:[1203,646],vorn:1}],
  ['nase-arm',[[1226,722],[1225,694],[1231,668],[1237,658],[1240,648],[1240,630],[1244,627],[1248,624],[1254,618],[1259,615],[1263,615],[1263,618],[1258,621],[1254,625],[1260,622],[1264,624],[1264,629],[1266,632],[1265,638],[1261,641],[1257,647],[1252,653],[1251,662],[1258,676],[1253,696],[1246,710],[1238,722]],[1236,716],{vorn:1}]];
 gesten['couple 0 543']=[neigt,steht,
  {t:4.6,bild:3,ohne:[[[1155,546],[1320,546],[1320,750],[1256,750],[1250,716],[1228,722],[1226,690],[1240,662],[1222,655],[1186,640],[1155,642]]],teile:nase},
  {t:5,bild:1,kopf:'blick-hinunter',teile:[['ester-gurt',[[512,730],[552,724],[570,736],[570,760],[548,764],[514,752]],[514,742],{vorn:1}]]},
  {t:5.2,kopf:'mitbeugen',um:[212,771],ohne:[[[125,560],[290,560],[290,768],[125,768]]],teile:[['ester-beugt',[[125,640],[290,640],[290,772],[262,775],[186,775],[176,778],[125,772]],[212,771],{vorn:1}]]},
  {t:1.6,bild:3,klang:'camera',selten:1}];
 /* Jakov: Hände in die Hosentaschen, Standbein, ein Blick durch den Raum, müde Schultern. */
 const muede=()=>['archive','museum','lab','saal'].includes(s?.room),frei=()=>s?.room!=='lake'&&!f?.anchor;   // mit Verband bleibt die Hand draußen
 const taschen=(...arme)=>({t:9,wenn:frei,ohne:arme.map(a=>a[1]),teile:arme});
 gesten['couple 0 0']=[steht,{t:5.4,blick:'SE',wenn:()=>!!ground},
  taschen(['tasche-v',[[256,216],[268,216],[279,300],[274,326],[257,326],[257,262]],[263,216]]),
  {t:4.6,wenn:muede,kopf:'heben',teile:[['schultern',[[158,86],[275,86],[278,326],[258,326],[258,226],[224,232],[224,326],[158,326]],[212,226],{vorn:1}]]}];
 gesten['jakovDepth 0 0']=[steht,neigt,{t:6.4,blick:'SE',dann:'SW'},
  taschen(['tasche-h',[[57,142],[88,142],[90,226],[57,226]],[74,142]],['tasche-v',[[166,142],[200,142],[200,226],[172,226],[169,198]],[184,142]]),
  {t:4.6,wenn:muede,kopf:'heben',teile:[['schultern',[[57,50],[200,50],[200,226],[172,226],[166,158],[92,158],[86,226],[57,226]],[128,158],{vorn:1}]]}];
 gesten['jakovDepth 0 378']=[steht,neigt,{t:5.4,blick:'NE'}];
 gesten['jakovDepth 0 756']=[steht,neigt,{t:5.4,blick:'S'},
  taschen(['tasche-h',[[62,896],[94,896],[96,978],[62,978]],[78,896]],['tasche-v',[[160,898],[184,898],[195,970],[170,972],[166,930]],[173,898]])];
 gesten['jakovDepth 0 1134']=[steht,neigt,{t:5.4,blick:'N'}];
 /* Veit: der Kopf selten, am Blatt der Daumen, wo er eines hat. */
 gesten['npcs 277 0']=[steht,{...nickt,selten:1},{t:6.5,wenn:()=>s?.room==='bruecke',kopf:'senken',blatt:1}];
 /* Rahela streicht die Hände am Kleid ab. Eine Schürze hat sie nicht an. */
 gesten['townSprites 533 0']=[neigt,steht,
  {t:5.6,kopf:'senken',ohne:[[[578,203],[601,202],[606,246],[614,262],[613,298],[586,298],[584,250]],[[692,203],[702,204],[715,262],[714,294],[700,294],[697,250]]],
   teile:[['rahela-flicken',[[599,203],[606,240],[616,258],[616,304],[583,304],[589,262],[594,226]],[590,202],{flicken:[32,0]}],
    ['rahela-wischt',[[577,200],[602,200],[607,245],[615,261],[614,300],[585,300],[583,250]],[590,202],{vorn:1}],
    ['rahela-hinten',[[691,201],[703,202],[716,262],[715,296],[699,296],[696,250]],[697,203]]]}];
 /* Dora ist die Einzige, die im Mantel gemalt ist. Sie schiebt die Hände tiefer in die Taschen. */
 gesten['npcs 1023 0']=[neigt,steht,
  {t:5,teile:[['tiefer',[[1066,150],[1100,136],[1108,196],[1124,214],[1120,238],[1106,250],[1064,206]],[1090,150],{vorn:1}]]}];
 /* Alle anderen mit beweglichem Kopf */
 gesten.sonst=[neigt,steht,nickt]
}
/* Was eine Figur gerade zeigt, merkt sich framed. Jedes neue Feld beendet die Geste,
   es sei denn, die Geste selbst hat es gewechselt. */
let malt=false;
{const alt=framed;framed=function(a,src,rect,...rest){
 if(!malt){gesteAus(a);a.querySelector('.alt')?.remove()}
 alt(a,src,rect,...rest);a._feld=[src,rect];if(a.dataset.person==='v')veitsBlatt(a)
}}
const gestenVon=a=>{const [src,r]=a._feld||[];return gesten[`${({wrapped:'couple',jakovWrap:'jakovDepth'})[src]||src} ${r?.[2]} ${r?.[3]}`]||(a.querySelector('.kopf')?gesten.sonst:null)};
function gesteAus(a){
 const g=a._geste;if(!g)return;a._geste=null;g.uhren.forEach(clearTimeout);
 a.querySelectorAll('.teil:not(.alt)').forEach(e=>e.remove());
 for(const p of ['--geste-kopf','--geste-leib','--geste-blatt'])a.style.removeProperty(p);
 a.firstElementChild.firstElementChild.style.clipPath=g.leib;
 // Mitten in einer anderen Haltung unterbrochen: zurück in die, in der die Figur wirklich steht.
 if(g.haltung){face(a,a._sign);pose(a)}
}
/* Ein Gegenstand in der Hand einer Figur: Mitte und Breite in Pixeln der Tafel, Neigung in Grad. */
function ding(a,bild,[u,v],breit,grad){
 const [,[,,x,y,x2,y2]]=a._feld,e=document.createElement('i');e.className='inhand';e.innerHTML=itemPic(bild);
 e.style.cssText=`left:${(u-x)/(x2-x)*100}%;top:${(v-y)/(y2-y)*100}%;width:${breit/(x2-x)*100}%;--grad:${grad}deg`;return e
}
/* An der Brücke hält Veit ein gefaltetes Blatt in der linken Hand, die Schrift nach innen. */
function veitsBlatt(a){
 const leib=a.firstElementChild.firstElementChild,[,[,,,y]]=a._feld;a.querySelector('.blatt')?.remove();
 if(s?.room!=='bruecke'||!gibt('ding-kopierblatt'))return;
 const halter=document.createElement('div');halter.className='blatt';
 for(const p of ['width','height','bottom','left'])halter.style[p]=leib.style[p];
 halter.append(ding(a,['kopierblatt'],y?[466,640]:[466,290],34,y?-14:12));a.firstElementChild.append(halter)
}
/* Ein Ausschnitt der Tafel als eigene Ebene über oder hinter dem Leib. */
function teil(a,[regel,form,um,{auf=um,vorn,haelt,flicken:[fx,fy]=[0,0]}={}],t){
 const [,[w,H,x,y,x2,y2]]=a._feld,b=x2-x,h=y2-y,leib=a.firstElementChild.firstElementChild,e=document.createElement('div'),st=e.style;
 const dx=auf[0]-um[0],dy=auf[1]-um[1];
 e.className='cel teil'+(vorn?' vorn':'');
 for(const p of ['backgroundImage','backgroundSize','width','height','bottom','left'])st[p]=leib.style[p];
 st.backgroundPosition=`${(x-dx+fx)/(w-b||1)*100}% ${(y-dy+fy)/(H-h||1)*100}%`;
 st.clipPath=`polygon(${form.map(([u,v])=>`${((u+dx-x)/b*100).toFixed(2)}% ${((v+dy-y)/h*100).toFixed(2)}%`)})`;
 st.transformOrigin=`${(auf[0]-x)/b*100}% ${(auf[1]-y)/h*100}%`;st.animation=`idle-${regel} ${t}s ease-in-out both`;
 if(!haelt){a.firstElementChild.append(e);return}
 // Was die Hand hält, geht im selben Kasten mit und wird nicht mit beschnitten.
 const kasten=e.cloneNode();for(const p of ['clipPath','backgroundImage'])kasten.style[p]='';
 e.className='cel';e.style.animation='';e.style.cssText+=';left:0;bottom:0;width:100%;height:100%';const [was,[u,v],...lage]=haelt;
 kasten.append(e,ding(a,inventory[was][0],[u+dx,v+dy],...lage));a.firstElementChild.append(kasten)
}
/* Wechselt das gemalte Feld weich: Das alte liegt obenauf und verblasst. */
function ueberblende(a,fn,ende,ms=420){
 const anim=a.firstElementChild,alt=document.createElement('div');alt.className='teil alt';alt.style.animationDuration=ms+'ms';a.querySelector('.alt')?.remove();
 for(const e of anim.querySelectorAll(':scope>:is(.cel:not(.teil),.kopf)'))alt.append(e.cloneNode());
 if(ende)gesteAus(a);
 malt=true;fn();malt=false;anim.append(alt);setTimeout(()=>alt.remove(),ms+40)
}
function geste(a,g){
 gesteAus(a);
 const leib=a.firstElementChild.firstElementChild,uhren=[],nach=(sek,fn)=>uhren.push(setTimeout(()=>{if(a._geste===lauf&&a.isConnected)fn()},sek*1000));
 const lauf=a._geste={uhren,leib:leib.style.clipPath,haltung:g.bild!==undefined||!!g.blick||!!g.folge};
 const setze=()=>{
  lauf.leib=leib.style.clipPath;const [,[,,x,y,x2,y2]]=a._feld,b=x2-x,h=y2-y,px=parseFloat(leib.style.height)/h,hals=koepfe[a._feld[0]]?.[x+' '+y];
  a.style.setProperty('--px',px+'cqh');
  if(g.um&&hals){a.style.setProperty('--hx',(g.um[0]-hals[3])*px+'cqh');a.style.setProperty('--hy',(g.um[1]-hals[2])*px+'cqh')}
  if(g.kopf)a.style.setProperty('--geste-kopf',`idle-${g.kopf} ${g.t}s ease-in-out both`);
  if(g.leib)a.style.setProperty('--geste-leib',`idle-${g.leib} ${g.t}s ease-in-out both`);
  const pz=([u,v])=>`${((u-x)/b*100).toFixed(2)}% ${((v-y)/h*100).toFixed(2)}%`;
  if(g.ohne){
   const rand=lauf.leib.match(/^polygon\((?:evenodd, ?)?(.*)\)$/)?.[1]||'0 0,100% 0,100% 100%,0 100%';
   leib.style.clipPath=`polygon(evenodd,${rand},${g.ohne.map(o=>[...o,o[0]].map(pz)+',0 100%')})`
  }
  for(const e of g.teile||[])teil(a,e,g.t);
  if(g.blatt)a.style.setProperty('--geste-blatt',`idle-veit-blatt ${g.t}s ease-in-out both`)
 };
 if(g.folge){
  // Gemalte Einzelbilder aus bewegung.js, jedes geht kurz ins nächste über.
  let t=0;for(const [i,sek] of g.folge){const zeig=()=>ueberblende(a,()=>zeigt(a,g.name,i),false,130);if(t)nach(t,zeig);else zeig();t+=sek}
  nach(t,()=>ueberblende(a,()=>pose(a),true,130))
 }else if(g.bild!==undefined){
  ueberblende(a,()=>pose(a,g.bild));if(g.klang&&mode==='room')sound(g.klang);setze();
  nach(g.t,()=>ueberblende(a,()=>pose(a),true))
 }else if(g.blick){
  // _sign bleibt, wie es ist: Gespiegelt wird nur das Bild, die Figur steht weiter in ihrer Richtung.
  const hin=(w,um)=>ueberblende(a,()=>{jCel(a,w,-1,s?.room==='lake'||f?.anchor);if(um){const wahr=a._sign;face(a,-wahr);a._sign=wahr}});
  hin(g.blick);
  if(g.dann){nach(g.t*.36,()=>ueberblende(a,()=>pose(a)));nach(g.t*.5,()=>hin(g.dann,true))}
  nach(g.t,()=>ueberblende(a,()=>pose(a),true))
 }else{setze();nach(g.t,()=>gesteAus(a))}
}
/* Die Uhr. Nach jedem Schritt und jedem Satz wartet sie von vorn. */
const ruht=(id,a)=>!a.classList.contains('moving')&&!a.classList.contains('spricht')&&owner!==id&&!(a._halt&&stimmen[id])&&
 (id==='j'?mode==='room'||mode==='home':mode!=='dlg'||!a._sprach);
let gestenTakt=[8000,15000];
setInterval(()=>{
 if(!settings.motion)return Object.values(roomActors).forEach(gesteAus);
 if(document.hidden||!['room','home','dlg','walk'].includes(mode))return;
 const jetzt=performance.now(),zeit=([a,b])=>jetzt+a+Math.random()*(b-a),alle=Object.entries(roomActors);
 if(alle.some(([,a])=>a._geste))return;
 for(const [id,a] of alle){
  if(!ruht(id,a)){a._dran=0;continue}
  if(!a._dran){a._dran=zeit([gestenTakt[0]*.35,gestenTakt[1]*.6]);continue}
  if(jetzt<a._dran)continue;
  const wahl=(gestenVon(a)||[]).filter(g=>g!==a._zuletzt&&(!g.wenn||g.wenn())&&(!g.selten||Math.random()<.25));
  if(!wahl.length){a._dran=zeit(gestenTakt);continue}
  const g=a._zuletzt=wahl[Math.random()*wahl.length|0];
  geste(a,g);a._dran=Math.max(zeit(gestenTakt),jetzt+g.t*1000+3000);return
 }
},500);
