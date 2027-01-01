'use strict';
const $=i=>document.getElementById(i), one=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)], wait=n=>new Promise(r=>setTimeout(r,n)), el=(container,content='')=>$(container).innerHTML=content;
const stage=$('stage'), lim=(v,l,h)=>Math.max(l,Math.min(v,h)), copy=x=>JSON.parse(JSON.stringify(x));
const storeName='gavan41-v5-',format=3,temp={};
let noDisk=false;
/* Womit jedes Kapitel beginnt: Raum, Standort, Blick, Tasche. */
const beginnings=[
 ['saal',62,-1,[]],
 ['museum',43,1,[]],
 ['cafe',47,1,['hand','photo']],
 ['print',59,-1,['hand','photo','mhLetter']],
 ['truck',58,-1,['hand','photo']],
 ['quay',54,-1,['hand','photo','tickets']],
 ['kitchen',46,1,['hand','photo','mail']],
 ['tischhof',50,1,['hand','photo','hook','parcel','ledger','wehrpass']],
 ['ruin',47,1,['hand','photo','hook','parcel','ledger']]
];
/* Was über das Kapitel hinaus zählt, in dem es entschieden wurde. Alles andere
   beginnt mit jedem Kapitel neu. */
const decisions={stift:0,bleistift:0,vonWem:0,apology:1,stone:1,toldEarly:1,setter:1,sorry:1,october:3,pencils:3,warned:3,allein:3,ySon:4,route:5,cow:6,pfloecke:7,notiert:7,kerze:7,luegen:4};
/* Alle Kapitel stehen offen. Wer eines aufschlägt, das er noch nicht erspielt hat, kommt auf dem
   geraden Weg dorthin: Was die Geschichte verlangt, ist entschieden, was man übersehen kann, fehlt. */
const geraderWeg={vonWem:1,apology:'ester',stone:true,sorry:3,october:0,ySon:0,luegen:[],route:'post',kerze:1};
const kapitelAnfang=n=>read('start'+n)||{v:format,ch:n,room:beginnings[n][0],x:beginnings[n][1],dir:1,flags:copy(geraderWeg),notes:[],asked:{},bag:[],stamp:Date.now()};
function carried(flags,ch){return Object.fromEntries(Object.entries(flags||{}).filter(([k])=>decisions[k]<ch))}
/* Ein älterer Stand beginnt noch einmal am Anfang seines Abschnitts, mit allem, was bis
   dahin entschieden war. */
function vonVorn(a,ch){const [room,x,dir,bag]=beginnings[ch];return {v:format,ch,room,x,dir,flags:carried(a.flags,ch),notes:[],asked:{},bag:[...bag],...(a.sage?{sage:a.sage}:{}),sarajevoSec:a.sarajevoSec||0,stamp:a.stamp||Date.now(),imported:true}}
/* Format 2 kannte die drei Höfe noch nicht: Der See war Kapitel VII und ist jetzt VIII. */
const bekannt=a=>a&&a.flags&&Array.isArray(a.bag);
function umgezaehlt(k){
 for(const q of k==='start8'?['start7']:[k]){
  const a=JSON.parse(localStorage.getItem(storeName+q)||'null');
  if(bekannt(a)&&a.v===2&&a.ch>=0&&a.ch<=7){const start=/^start(.)$/.exec(k);return vonVorn(a,start?+start[1]:a.ch===7?8:a.ch)}
 }
 return null
}
/* Stände aus V1 bis V4. Sie bleiben unverändert liegen und führen an den Anfang des
   Abschnitts, der erreicht war. Bis V4 war Sarajevo ein Kapitel mit drei Teilen. */
function earlier(k,d){
 const start=/^start([1-8])$/.exec(k),from=start?'start'+[,1,2,2,2,3,4,5,5][start[1]]:k;
 const text=['v4','v2','v1'].map(v=>localStorage.getItem(`gavan41-${v}-${from}`)).find(Boolean);
 if(!text)return d;
 const a=JSON.parse(text);
 if(k==='prefs'||k.startsWith('end'))return a;
 if(!bekannt(a)||!(a.ch>=1&&a.ch<=5))return d;
 return vonVorn(a,start?+start[1]:a.ch===1?lim(a.flags.phase||1,1,3):a.ch===5?8:a.ch+2)
}
function read(k,d=null){try{if(k in temp)return copy(temp[k]);const v=JSON.parse(localStorage.getItem(storeName+k)||'null');return v&&v.v!==2?v:umgezaehlt(k)||earlier(k,d)}catch{return temp[k]??d}}

function write(k,v){temp[k]=copy(v);try{localStorage.setItem(storeName+k,JSON.stringify(v))}catch{noDisk=true}}
let settings=read('prefs',{mute:false,motion:!matchMedia('(prefers-reduced-motion:reduce)').matches,fast:false});
const names={j:'Jakov Soldo',e:'Ester Altarac',p:'Ibro Hadžić',v:'Dr. Konrad Veit',u:'Vuk Radović',m:'Mama · Kata Soldo',d:'Dora Winter',n:'Niko Soldo',k:'David Altarac',s:'Selma Blumau',i:'Irma Blumau',w:'Emil Lichtenau',x:'Else Lichtenau',z:'Vermittlung',g:'Sead Hadžić',c:'Bote',y:'Vuks Mann',q:'Junge',o:'Korporal',f:'Bergleute',Q:'Eine Stimme',G:'Gendarm'};
const roles='pvumdn';
const chapterNames=['Achtzig Stühle','Der Mann auf dem Glas','Die Stunden am Basar','Der Bogen ohne Namen','Vierhundert Kilo Luft','Unberührte Betten','Das Brot der Fremden','Drei leere Höfe','Gavans letzter Gast'];
const roman=['Auftakt','I','II','III','IV','V','VI','VII','VIII'];
const kapitelwort=n=>n?'Kapitel '+roman[n]:roman[0];
const inSarajevo=()=>s.ch>=1&&s.ch<=3&&s.room!=='grabung';
/* Wen der Spieler gerade führt. Fast immer Jakov, im Raum steht es sonst an achter Stelle. */
const ich=()=>s&&rooms[s.room]?.[7]||'j';
/* Stimmen ohne Gesicht haben einen Großbuchstaben als Kürzel, 0 ist niemand. */
const ohneGesicht=id=>/[0A-Z]/.test(id);
// locality, detail, minimum & maximum walk x, floor at both ends, relative size of a standing person
const rooms={
 saal:['Sarajevo','Landesmuseum · Vortragssaal',13,91,88,89,31.8],
 prologue:['Crveno jezero','Am Rand des Sees',0,100,0,0,0,'e'],
 museum:['Sarajevo','Landesmuseum · Vortragssaal',13,91,88,89,31.8],
 archive:['Sarajevo','Fotografisches Archiv',12,92,87,86,33],
 truck:['Mostar','Frachthof an der Neretva',24,88,83,85,27.2],
 quay:['Split','An der Riva',15,79,87,87,30.5],
 inn:['Split','Pension Jadran',12,92,86,85,33],
 kitchen:['Roško Polje','Im Wirtshaus der Soldos',24,91,88,83,33],
 ruin:['Imotski','Zwischen den Seen',12,84,86,73,28.5],
 lake:['Crveno jezero','Am Felsentor',19,83,85.5,77.7,27.3],
 threshold:['Crveno jezero','Die Schwelle',0,100,0,0,0]};
const inventory={
 hand:[3,'Bronzehand','Fund 17. Alle Finger sind abgenutzt. Im Handgelenk klafft ein kleines rundes Loch. Eine erstaunlich schwere Begrüßung.'],
 glass:[4,'Esters Platte','Glasnegativ, 22. März. Der dunkle Fleck am Rand sieht aus wie ein Stück vom Himmel.'],
 old:[5,'Platte von 1937','An der Schmalseite kleben mehrere Lagen Papier. Die älteste trägt blaue Tinte.'],
 pair:[7,'Plattenpaar','Zwei Tage aus meinem Leben, getrennt durch einen halben Millimeter Luft.'],
 photo:[5,'Esters Foto','Die verbundene Hand. Die helle Kotflügelkante. Das Licht auf der Schwelle.'],
 mail:[11,'Doras Brief','Die Tinte ist verlaufen. Die Unterschrift würde ich unter hundert anderen erkennen.'],
 hook:[13,'Ofenhaken','Langer Eisenschaft, flache Spitze. Vater hat das obere Ende selbst zur Öse gebogen.'],
 ledger:[14,'Fahrtenbuch','Trübrote Leinwand, ein Fettfleck am Einband. Mein Bruder hat hier jeden Liter Benzin abgerechnet.'],
 line:[15,'Sicherungsseil','Eine schwere Trosse mit einer gespleißten Schlaufe.']};
let s,f,mode='boot',selected='',markers=false,active=[],roomActors={},walkSerial=0,autoHide,msgTimer,skipMovie,nextFrame,stamp=0,advancer=null,panelClose=null,owner='',cachedHints={};
function prefs(){stage.dataset.reduced=String(!settings.motion);S.level(settings.volume??.83);S.mute(settings.mute);write('prefs',settings)}
function sound(n,o){S.fx(n,o)}
function notice(t,d=2100){clearTimeout(msgTimer);$('msg').textContent=t;msgTimer=setTimeout(()=>el('msg'),d)}
function wipe(k='change'){let a=$('fade');a.className='';void a.offsetWidth;a.className=k}
/* Eine Zahl meint ein Feld der drei Tafeln, ein Name eine eigene Datei ding-<name>.
   Fehlt die, vertritt sie das Feld, das der Eintrag als zweites nennt, umgefärbt mit
   dem dritten: ['huelle',17,'grayscale(1)']. */
function itemPic(i){
 let ton='';
 if(Array.isArray(i)){const k='ding-'+i[0];if(gibt(k))return `<span class="prop" style="background-image:url('${art(k)}');background-size:100% 100%"></span>`;ton=i[2]?`;filter:${i[2]}`:'';i=i[1]}
 const file=i>=32?'props':i>=16?'caseitems':'items';i%=16;return `<span class="prop" style="background-image:url('${art(file)}');background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%${ton}"></span>`}
function icon(name){const d={eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',menu:'M5 6H19M5 12H19M5 18H19',off:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',on:'M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6M19 6q6 6 0 12',full:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15'};return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d[name]}"/></svg>`}
function cleanUI(){closeConversation();$('home').inert=false;for(const id of ['panel','speaking','badge','hud','tools','zones','hover','home','movie','msg','lehre'])el(id);regungWeg();clearTimeout(autoHide);panelClose=null;selected='';advancer=null;markers=false;walkSerial++}
function scenePic(id){delete stage.dataset.dunkel;ground=null;scenery=[];kulisse(id);atmosphere(id);el('changes');el('people');roomActors={}}
function saveGame(k='auto'){if(!s)return;s.stamp=Date.now();write(k,s)}
function got(k){return s.bag.includes(k)}
function take(k){if(!got(k)){s.bag.push(k);s.newBag=true;regt('rein',k);sound(({hand:'metal',glass:'glass',old:'glass',key:'key',mhTray:'metal',line:'rope',bill:'paper',weight:'paper',copy:'paper',satz:'metal',foil:'paper',lastkey:'key',tape:'telegraph',tag:'paper'})[k]||'take')}}
function drop(...ids){for(const k of ids)if(got(k))regt('raus',k);s.bag=s.bag.filter(k=>!ids.includes(k))}
function note(t){if(!s.notes.some(n=>n.t===t)){s.notes.push({n:s.ch,t});s.newNote=true}}
function framed(a,src,rect,center,bottom,h){
 const [w,H,x,y,x2,y2]=rect;let c=a.firstElementChild.firstElementChild;
 c.style.backgroundImage='url("'+art(src)+'")';c.style.backgroundSize=`${w/(x2-x)*100}% ${H/(y2-y)*100}%`;
 c.style.backgroundPosition=`${x/(w-(x2-x)||1)*100}% ${y/(H-(y2-y)||1)*100}%`;
 let unit=a._size/h;c.style.width=unit*(x2-x)+'cqh';c.style.height=unit*(y2-y)+'cqh';c.style.bottom=unit*(bottom-y2)+'cqh';c.style.left=unit*(x-center)+'cqh';
}
function reflect(){
 const crop=document.createElement('div');crop.className='reflected';
 const watcher=actor('u',70.5,34.4,18,1);
 delete roomActors.u;crop.appendChild(watcher);$('changes').appendChild(crop);
 pose(watcher,1);setTimeout(()=>{if(watcher.isConnected)pose(watcher,0)},1300);
}
function pose(a,n=a?._halt||0,walk=false){
 if(!a)return;let id=a.dataset.person,isW=id==='j'&&(s?.room==='lake'||f?.anchor)&&!$('home').hasChildNodes();
 if(id==='j'&&ground&&(walk||!n||(s.heading?.length>1||s.heading==='N'||s.heading==='S')&&mode!=='dlg'&&mode!=='busy')){
   jCel(a,s.heading||(s.dir===-1?'W':'E'),walk?n:-1,isW);return
 }
 if(id==='e'&&s?.room==='grabung'&&gibt(frueher))return framed(a,frueher,[768,512,n%2*384,0,n%2*384+384,512],n%2*384+192,500,490);
 if(id==='j'||id==='e'){
  let r=(id==='e'||walk)?1:0;let x=r&&isW?[0,411,700,1090,1448]:[0,354,703,1075,1448];
  n=n%4;
  framed(a,isW?'wrapped':'couple',[1448,1086,x[n],r*543,x[n+1],r*543+543],(r?(isW?[217,521,884,1231]:[209,532,867,1210]):[212,532,852,1184])[n],r?1057:528,r?494:506);return}
 if(stimmen[id])return fremdPose(a,id,n);if(townIDs.includes(id))return townPose(a,id,n);let k=roles.indexOf(id),x=n?[0,288,505,764,1024,1244,1536]:[0,277,513,752,1023,1244,1536];
 framed(a,'npcs',[1536,1024,x[k],n*512,x[k+1],(n+1)*512],(n?[136,374,629,868,1113,1362]:[151,398,630,884,1136,1364])[k],n?1001:488,id==='m'?437:466)
}
function face(a,dir){
 if(!a)return;
 a._sign=dir<0?-1:1;
 const factor=a._depth||1;
 a.style.transform='scale('+(a._sign*factor)+','+factor+')';a.style.setProperty('--sinn',a._sign)
}
function stand(a,x,y){a.style.left=x+'%';a.style.bottom=(100-y)+'%';a.style.zIndex=Math.round(pxY(y)*2)}

function actor(id,x,y,h,dir=1){
 const a=document.createElement('div');a.className='actor '+(id==='j'?'lead':'npc');a.dataset.person=id;a._size=h;a.style.height=h+'cqh';a.innerHTML='<div class="anim"><div class="cel"></div></div>';a.firstElementChild.style.animationDelay=-x/12+'s';stand(a,x,y);face(a,dir);pose(a);$('people').appendChild(a);roomActors[id]=a;return a
}
