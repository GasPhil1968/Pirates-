/* Jakovs gemalte Bewegungen: zehn Tafeln jakov-<name>, je zwei Reihen mit vier Feldern von
   384 × 512, zugeschnitten mit tools/bewegung.py. Eine Bewegung ist [Tafel, Reihe, Mitte].
     zeigt(a,name,i)        setzt ein einzelnes Bild
     await tut(name,folge)  spielt [[Bild, Sekunden], …] und stellt Jakov wieder ruhig hin
   Mit dem Verband am See fehlen die Tafeln noch. Dort, und wenn die Animationen aus sind,
   bleibt es bei den alten Haltungen. */
const bewegungen={
 nacken:['ruhe-1',0],riemen:['ruhe-1',1],notiert:['ruhe-2',0],verschraenkt:['ruhe-2',1],halstuch:['ruhe-3',0],friert:['ruhe-3',1],
 umsehen:['ruhe-4',0,192],gruebelt:['ruhe-4',1,192],
 hebtAuf:['greift',0],greiftHoch:['greift',1],zieht:['zieht',0],schiebt:['zieht',1,240],gibt:['gibt',0],liest:['gibt',1],
 rennt:['rennt',0,187],deckung:['schleicht',0],schleicht:['schleicht',1],stuerzt:['stuerzt',0],stehtAuf:['stuerzt',1]};
const verbunden=()=>s?.room==='lake'||!!f?.anchor;
const kannJakov=name=>!verbunden()&&gibt('jakov-'+bewegungen[name][0]);
function zeigt(a,name,i){
 const [tafel,reihe,mitte=185]=bewegungen[name],x=i%4*384,y=(reihe+(i>>2))*512;
 framed(a,'jakov-'+tafel,[1536,1024,x,y,x+384,y+512],x+mitte,y+490,442)
}
async function tut(name,folge){
 const a=roomActors.j;if(!a||!settings.motion||!kannJakov(name))return false;
 for(const [i,sek] of folge){if(!a.isConnected)return true;zeigt(a,name,i);await wait(sek*(settings.fast?600:1000))}
 pose(a);return true
}
/* Womit Jakov hinlangt. Schweres steht hier mit Namen, sonst entscheidet die Höhe des Ziels:
   Was an den Füßen liegt, hebt er auf, was über dem Kopf hängt, holt er herunter. */
const schwer={court:{water:()=>f.disc||f.flow?null:'rad'},grabung:{winde:()=>'zieht'},print:{pull:()=>'zieht'},ruin:{winch:()=>'zieht'}};
const griffe={
 hebtAuf:[[0,.11],[1,.13],[2,.2],[3,.13]],greiftHoch:[[0,.12],[1,.14],[2,.18],[3,.14]],gibt:[[0,.16],[1,.13],[2,.3],[3,.14]],
 zieht:[[0,.14],[1,.18],[2,.32]],rad:[[0,.14],[1,.18],[2,.3],[3,.34]]};
function griffart(z,hand){
 if(z.verb==='Ansprechen')return hand?'gibt':null;
 const wie=schwer[s.room]?.[z.id]?.();if(wie)return wie==='rad'&&hand==='stopPin'?'zieht':wie;
 if(/sehen|gehen|hören|horchen|warten|treten|setzen|stellen|rufen|nicken|brechen|lesen|schlagen|zeigen|benutzen|telefonieren|steigen|klingeln/i.test(z.verb))return null;
 const fuss=pxY(s.y),hoch=(fuss-pxY(z.y))/heightAt(fuss);
 return hoch>-.25&&hoch<.26?'hebtAuf':hoch>1.02&&hoch<1.45?'greiftHoch':null
}
async function handgriff(z,hand){
 const a=roomActors.j,wie=griffart(z,hand);
 if(wie&&await tut(wie==='rad'?'zieht':wie,griffe[wie]))return;
 if(z.verb==='Ansprechen')return;
 pose(a,z.y>61?3:2);await wait(settings.fast?145:330);pose(a)
}
/* Der Schlag vom See holt ihn in die Knie. */
async function inDieKnie(){if(await tut('stuerzt',[[0,.16],[2,.9]]))await tut('stehtAuf',[[1,.5],[2,.9],[3,.6]])}
/* Gemalte Ruhebewegungen: hin, kurz bleiben, denselben Weg zurück. */
{
 const frei=()=>!verbunden(),kalt=()=>['court','prologue','station','truck','ruin','grenzhof'].includes(s?.room),papier=()=>['archive','lab','print','post','kontor'].includes(s?.room);
 const g=(name,folge,wenn=()=>true,mehr)=>({folge,name,t:folge.reduce((n,e)=>n+e[1],0),wenn:()=>frei()&&gibt('jakov-'+bewegungen[name][0])&&wenn(),...mehr});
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
  g('gruebelt',[[1,.4],[2,1.9],[1,.35],[3,.9]]))
}
/* Mit schnellem Schritt rennt er. Nur genau auf uns zu oder von uns weg bleibt es beim Gehen. */
{const alt=jCel;jCel=function(a,richtung,bild,verband){
 if(a&&bild>=0&&settings.fast&&!verband&&richtung!=='N'&&richtung!=='S'&&gibt('jakov-rennt'))return zeigt(a,'rennt',bild&7);
 alt(a,richtung,bild,verband)
}}
