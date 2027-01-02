/* Die gemalten Bewegungen von Jakov und Ester: Tafeln jakov-<name> und ester-<name>, je zwei
   Reihen mit vier Feldern von 384 × 512, zugeschnitten mit tools/bewegung.py. Eine Bewegung
   ist [Tafel, Reihe, Mitte]. Beide haben eigene, auch unter gleichem Namen.
     zeigt(a,name,i)          setzt ein einzelnes Bild
     await tut(name,folge,a)  spielt [[Bild, Sekunden], …] und stellt die Figur wieder ruhig hin
     await geht(a,[x,y],{…})  Ester geht auf eigenen Füßen an eine andere Stelle
   Eine Haltung, die jemand behält (_halt), darf auch [Name, Bild] sein.
   Für Jakov mit dem Verband am See fehlen die Tafeln noch, Ester von 1937 hat ihre eigene.
   Dort, und wenn die Animationen aus sind, bleibt es bei den alten Haltungen. */
const bewegungen={
 nacken:['ruhe-1',0],riemen:['ruhe-1',1],notiert:['ruhe-2',0],verschraenkt:['ruhe-2',1],halstuch:['ruhe-3',0],friert:['ruhe-3',1],
 umsehen:['ruhe-4',0,192],gruebelt:['ruhe-4',1,192],
 hebtAuf:['greift',0],greiftHoch:['greift',1],zieht:['zieht',0],schiebt:['zieht',1,240],gibt:['gibt',0],liest:['gibt',1],
 rennt:['rennt',0,187],deckung:['schleicht',0],schleicht:['schleicht',1],stuerzt:['stuerzt',0],stehtAuf:['stuerzt',1]};
const bewegungenE={
 ansicht:['ansichten',0],haengt:['ansichten',1],geht:['geht-seite',0],kommt:['kommt-und-geht',0],weg:['kommt-und-geht',1],schraegVor:['geht-schraeg',0],schraegWeg:['geht-schraeg',1],
 straehne:['ruhe-1',0],putzt:['ruhe-1',1],licht:['ruhe-2',0],zweifelt:['ruhe-2',1],sucht:['sucht-und-wechselt',0],platte:['sucht-und-wechselt',1],
 gibt:['greift',0],hebtAuf:['greift',1],zieht:['zieht-und-schiebt',0],schiebt:['zieht-und-schiebt',1,240],rennt:['rennt',0],deckung:['schleicht',0],schleicht:['schleicht',1]};
const verbunden=()=>s?.room==='lake'||!!f?.anchor;
const kannJakov=name=>!verbunden()&&gibt('jakov-'+bewegungen[name][0]);
const kannEster=name=>s?.room!=='grabung'&&gibt('ester-'+bewegungenE[name][0]);
const kann=(a,name)=>a?.dataset.person==='j'?kannJakov(name):a?.dataset.person==='e'&&kannEster(name);
function zeigt(a,name,i){
 const e=a.dataset.person==='e',[tafel,reihe,mitte=e?188:185]=(e?bewegungenE:bewegungen)[name],x=i%4*384,y=(reihe+(i>>2))*512;
 framed(a,(e?'ester-':'jakov-')+tafel,[1536,1024,x,y,x+384,y+512],x+mitte,y+(e?488:490),e?452:442)
}
async function tut(name,folge,a=roomActors.j){
 if(!a||!settings.motion||!kann(a,name))return false;
 for(const [i,sek] of folge){if(!a.isConnected)return true;zeigt(a,name,i);await wait(sek*(settings.fast?600:1000))}
 pose(a);return true
}
/* Womit Jakov hinlangt. Schweres steht hier mit Namen, sonst entscheidet die Höhe des Ziels:
   Was an den Füßen liegt, hebt er auf, was über dem Kopf hängt, holt er herunter. */
const schwer={court:{water:()=>f.disc||f.flow?null:'rad'},grabung:{winde:()=>'zieht'},print:{pull:()=>'zieht'},ruin:{winch:()=>'zieht'}};
const aufDemTisch={saal:'stuhl',truck:'bill'};   // liegt im Bild tief, aber nicht am Boden
const griffe={
 hebtAuf:[[0,.11],[1,.13],[2,.2],[3,.13]],greiftHoch:[[0,.12],[1,.14],[2,.18],[3,.14]],gibt:[[0,.16],[1,.13],[2,.3],[3,.14]],
 zieht:[[0,.14],[1,.18],[2,.32]],rad:[[0,.14],[1,.18],[2,.3],[3,.34]]};
function griffart(z,hand){
 if(z.verb==='Ansprechen')return hand?'gibt':null;
 const wie=schwer[s.room]?.[z.id]?.();if(wie)return wie==='rad'&&hand==='stopPin'?'zieht':wie;
 if(/sehen|gehen|hören|horchen|warten|treten|setzen|stellen|rufen|nicken|brechen|lesen|schlagen|zeigen|benutzen|telefonieren|steigen|klingeln/i.test(z.verb))return null;
 if(aufDemTisch[s.room]===z.id)return null;
 const fuss=pxY(s.y),hoch=(fuss-pxY(z.y))/heightAt(fuss);
 return hoch>-.25&&hoch<.26?'hebtAuf':hoch>1.02&&hoch<1.45?'greiftHoch':null
}
async function handgriff(z,hand){
 const a=roomActors.j,wie=griffart(z,hand);
 if(wie==='gibt'&&a&&Math.abs(z.x-s.x)>2){s.dir=z.x<s.x?-1:1;s.heading=s.dir<0?'W':'E';face(a,s.dir);pose(a)}   // erst hinsehen, dann hinhalten
 if(wie&&await tut(wie==='rad'?'zieht':wie,griffe[wie]))return;
 if(z.verb==='Ansprechen')return;
 pose(a,z.y>61?3:2);await wait(settings.fast?145:330);pose(a)
}
/* Der Schlag vom See holt ihn in die Knie. */
async function inDieKnie(){if(await tut('stuerzt',[[0,.16],[2,.9]]))await tut('stehtAuf',[[1,.5],[2,.9],[3,.6]])}
/* Ester überreicht etwas. Sie sieht dabei Jakov an. */
function esterGibt(){const a=roomActors.e;if(a)face(a,s.x-parseFloat(a.style.left)||1);return tut('gibt',[[0,.28],[1,.2],[2,.8],[3,.25]],a)}
/* Ester geht. Derselbe Weg, den Jakov nehmen würde, um ihn und die anderen herum. Bis sie da
   ist, darf ihr niemand eine andere Haltung geben. Reden kann sie dabei. */
const schrittbild={E:['geht',0],SE:['schraegVor',1],S:['kommt',1],NE:['schraegWeg',1],N:['weg',1]};
let imSchritt=false;
const wo=a=>[pxX(parseFloat(a.style.left)),pxY(100-parseFloat(a.style.bottom))];
{const p=pose,d=face;
 pose=function(a,n=a?._halt||0,walk=false){
  if(a?._gang&&!imSchritt)return;
  if(Array.isArray(n)&&kann(a,n[0]))return zeigt(a,...n);
  if((!n||n===2)&&!walk&&a?.dataset.person==='e'&&imAusgabebuch()&&kannEster('sucht'))return zeigt(a,'sucht',n?3:1);   // beim Reden sieht sie vom Buch auf
  p(a,Array.isArray(n)?2:n,walk)
 };
 face=function(a,dir){if(!a?._gang||imSchritt)d(a,dir)}
}
function geht(a,ziel,{von=wo(a),blick=a._blick??a._sign}={}){
 a._gang?.ende();
 const plan=world[s.room],mass=pxY(a._size)*a._depth/heightAt(wo(a)[1]),setze=fn=>{imSchritt=true;try{fn()}finally{imSchritt=false}};
 const hin=(x,y)=>alignActor(a,x,y,heightAt(y)*mass);
 if(!settings.motion||!kannEster('geht')){a._blick=blick;hin(...ziel);face(a,blick);pose(a);return Promise.resolve()}
 const frei=makeGround(plan,[...castForRoom().filter(c=>c[0]!=='e'),['j',pxX(s.x),pxY(s.y),1]]),weg=frei.route(von,ziel);
 if(!weg.length)weg.push(ziel);
 return new Promise(fertig=>{
  let [x,y]=von,phase=0,tritt=0,zuletzt=performance.now()-16,hast=1,dir='';
  const draengt=()=>{if(mode==='busy')hast=3};document.addEventListener('pointerdown',draengt,true);
  const gang=a._gang={ziel,mass,ende(){
   if(a._gang!==gang)return;a._gang=null;a.classList.remove('moving');document.removeEventListener('pointerdown',draengt,true);
   if(a.isConnected){a._blick=blick;hin(...ziel);face(a,mode==='dlg'&&roomActors.j?pxX(s.x)-ziel[0]||1:blick);pose(a);if(ground)orderScenery(pxX(s.x),pxY(s.y))}
   fertig()
  }};
  a.classList.add('moving');const rennt=r=>settings.fast&&/[EW]/.test(r)&&kannEster('rennt');
  const lauf=t=>{
   if(a._gang!==gang)return;if(!a.isConnected||!ground)return gang.ende();
   const schnell=settings.fast;let rest=lim(t-zuletzt,0,85)*.001*(schnell?2.16:1.26)*hast;zuletzt=t;
   while(rest>1e-6&&weg.length){
    const [u,v]=weg[0],dx=u-x,dy=v-y,len=Math.hypot(dx,1.52*dy);if(len<.1){weg.shift();continue}
    const h=heightAt(y),n=Math.min(len/h,rest);rest-=n;phase+=n*(rennt(dir)?5:9);x+=dx*n*h/len;y+=dy*n*h/len;dir=lookDir(dx,dy);
    if(n*h>=len-1e-5){x=u;y=v;weg.shift()}
   }
   if(!dir){if(weg.length)requestAnimationFrame(lauf);else gang.ende();return}   // noch kein Stück gegangen
   const nach=dir.replace('W','E'),[name,halb]=rennt(dir)?['rennt',0]:schrittbild[nach];
   setze(()=>{zeigt(a,name,Math.floor(phase)%8>>halb);face(a,dir.includes('W')?-1:1);hin(x,y)});
   orderScenery(pxX(s.x),pxY(s.y));
   if(Math.floor(phase/4)!==tritt){tritt=Math.floor(phase/4);if(!roomActors.j?.classList.contains('moving'))sound(schnell?'run':'step',{x:pcX(x),gain:.45})}
   if(weg.length)requestAnimationFrame(lauf);else gang.ende()
  };
  setze(()=>hin(...von));lauf(performance.now())
 })
}
/* Sie verlässt den Raum durch die Tür. Danach stehen die anderen noch genauso da. */
const ausgang={museum:()=>world.museum.entry,lab:()=>[664,176]};
async function esterAb(){
 const a=roomActors.e;
 if(!a||!settings.motion||!kannEster('geht'))return place(s.room,s.x,s.dir,true);
 const ziel=ausgang[s.room]();mode='busy';await geht(a,ziel,{blick:Math.sign(ziel[0]-wo(a)[0])||1});await a.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).finished.catch(()=>{});players()
}
/* Wo sie mit Jakov unterwegs ist, kommt sie hinter ihm herein und geht an ihren Platz. Im
   Kontor, an der Brücke, im Café und an der Ruine steht sie einen Schritt neben der Tür. */
const mitgehen={4:['truck'],5:['quay','inn','riva1','riva2'],7:['tischhof','pferdehof','grenzhof']};
const herkunft={cafesplit:'cafe',riva1:'folgen',riva2:'folgen'},tuer={riva1:'zurueck',riva2:'zurueck',tischhof:'tuer',pferdehof:'tuer'};
function kommtMit(woher){
 const a=roomActors.e,plan=world[s.room];if(!a||!settings.motion||!mitgehen[s.ch]?.includes(s.room))return;
 const ziel=wo(a),j=[pxX(s.x),pxY(s.y)],h=heightAt(j[1]),fern=(p,q)=>Math.hypot(p[0]-q[0],1.52*(p[1]-q[1]))/h;
 let von=plan.mark[herkunft[woher]||woher]||plan.mark[tuer[s.room]]||(s.room==='quay'?null:plan.entry);   // die Tür am Kai gehört zur Pension
 if(!von||fern(von,j)<.5)von=ground.snap(j[0]+Math.sign(ziel[0]-j[0]||1)*h*.44,j[1]-4);
 if(fern(von,ziel)>.6)geht(a,ziel,{von})
}
/* Gemalte Ruhebewegungen: hin, kurz bleiben, denselben Weg zurück. */
{
 const kalt=()=>['court','prologue','station','truck','ruin','grenzhof'].includes(s?.room),papier=()=>['archive','lab','print','post','kontor'].includes(s?.room);
 const geste=(kann,name,folge,wenn=()=>true,mehr)=>({folge,name,t:folge.reduce((n,e)=>n+e[1],0),wenn:()=>kann(name)&&wenn(),...mehr}),g=(...x)=>geste(kannJakov,...x),e=(...x)=>geste(kannEster,...x);
 gesten['couple 0 0'].push(
  g('nacken',[[1,.22],[2,1.1],[3,1.5],[2,.5],[1,.22]]),
  g('riemen',[[1,.5],[2,.6],[1,.3],[3,1.1]]),
  g('notiert',[[0,.7],[1,.5],[2,1.3],[3,1.3],[2,1],[1,.4],[0,.5]]),
  g('verschraenkt',[[1,.24],[2,2.4],[3,2.2],[2,.5],[1,.24]]),
  g('halstuch',[[1,.5],[2,.9],[1,.4],[3,.9]]),
  g('friert',[[0,.4],[1,.35],[2,1.5],[3,.45],[0,.25],[3,.45],[0,.5]],kalt),
  g('liest',[[0,1.6],[1,1.2],[2,1.3],[0,.8],[3,.8]],papier));
 gesten['jakovDepth 0 0'].push(
  g('umsehen',[[1,.2],[2,1.5],[1,.25],[3,1.5],[1,.25]]),
  g('gruebelt',[[1,.4],[2,1.9],[1,.35],[3,.9]]));
 /* Ester. Auf der Riva trägt sie die Kamera verdeckt, und ab den Höfen sind die Platten gezählt. */
 const offen=()=>!/^riva/.test(s?.room),hell=()=>['truck','bruecke','quay','cafesplit','studio','ruin'].includes(s?.room)||s?.room==='tischhof'&&!!f?.abend;
 gesten['couple 0 543'].push(
  e('straehne',[[1,.3],[2,.9],[1,.3],[3,.7]]),
  e('putzt',[[0,.6],[1,1],[2,1.1],[1,.5],[2,.8],[3,1]],offen),
  e('licht',[[0,1.1],[1,1.1],[2,1.7],[3,.8]],()=>offen()&&hell()),
  e('zweifelt',[[1,1.8],[2,.8],[3,1],[1,.7]]),
  e('platte',[[0,.6],[1,.9],[2,1],[3,.9]],()=>offen()&&!(s?.ch>6)),
  e('ansicht',[[1,.22],[0,1.9],[1,.22]]),
  e('haengt',[[0,3.2]]));
 gesten['ester-sucht-und-wechselt 384 0']=[
  e('sucht',[[1,.6],[2,.55],[1,2.2],[3,1.1]]),e('sucht',[[3,1.4],[1,.9]]),e('sucht',[[0,1.8],[1,1.2]])]
}
/* Mit schnellem Schritt rennt er. Nur genau auf uns zu oder von uns weg bleibt es beim Gehen. */
{const alt=jCel;jCel=function(a,richtung,bild,verband){
 if(a&&bild>=0&&settings.fast&&!verband&&richtung!=='N'&&richtung!=='S'&&gibt('jakov-rennt'))return zeigt(a,'rennt',bild&7);
 alt(a,richtung,bild,verband)
}}
