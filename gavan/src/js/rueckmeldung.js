/* Rückmeldung der Tasche. Jedes Mal, wenn etwas hineinwandert, herauskommt oder sich zu
   etwas Neuem fügt, zeigt ein kleines Schild über den Knöpfen links unten, was geschehen
   ist, und ein leiser Ton bestätigt es. Das geht auch im Gespräch und bei geschlossener
   Tasche. take() und drop() in kern.js melden sich hier, bag() in buehne.js kombiniert
   über fuege(). Abschalten: Einstellungen, „Taschen-Hinweise“ (settings.hinweise). */
const regung={sammeln:90,stehen:2600,zusammen:460};
let stapel=null,fuegung=null,regungUhr;const neueStuecke=new Set();
const regungAn=()=>settings.hinweise!==false&&s&&!['film','home','end'].includes(mode)&&!f?.epi;

/* art: rein oder raus. Was im selben Augenblick geschieht, kommt auf ein Schild. */
function regt(art,k){
 if(art==='rein')neueStuecke.add(k);else neueStuecke.delete(k);
 if(!regungAn())return;
 if(!stapel){stapel={rein:[],raus:[]};setTimeout(()=>{const d=stapel;stapel=null;if(regungAn())zeigeRegung(d)},regung.sammeln)}
 stapel[art].push(k)
}
function zeigeRegung({rein,raus}){
 const bild=k=>`<i class="ding">${itemPic(inventory[k][0])}</i>`,name=l=>l.map(k=>inventory[k][1]).join(', ');
 const zeile=(art,l,titel)=>l.length?`<div class="${art}"><i class="beutel">${itemPic(0)}</i>${l.slice(0,3).map(bild).join('')}<span><small>${titel}</small>${name(l)}</span></div>`:'';
 if(fuegung&&rein.length){
  schildchen(`<div class="fuegt">${fuegung.paar.map(bild).join('')}<i class="ding neu">${itemPic(inventory[rein[0]][0])}</i><span><small>Zusammengefügt</small>${name(rein)}</span></div>`);
  fuegung=null;return leise('fuegt')
 }
 schildchen(zeile('raus',raus,'Aus der Hand')+zeile('rein',rein,'In der Tasche'));
 leise(rein.length?'eingesteckt':'abgegeben')
}
// Der Ton des Gegenstands kommt zuerst, die Bestätigung kurz danach.
function leise(ton){setTimeout(()=>{if(regungAn())sound(ton)},170)}
function schildchen(html,stehen=regung.stehen){
 clearTimeout(regungUhr);el('tasche',`<div class="regung">${html}</div>`);stage.classList.add('regt');
 regungUhr=setTimeout(regungWeg,stehen)
}
function regungWeg(){clearTimeout(regungUhr);el('tasche');stage.classList.remove('regt')}

/* Zwei Stücke zusammenlegen: Die Bilder rücken aufeinander zu. Kommt etwas Neues dabei
   heraus, wird daraus das neue Bild. Wenn nicht, gehen sie wieder auseinander. */
async function fuege(a,b){
 const bilder=()=>[a,b].map(k=>`<i class="ding">${itemPic(inventory[k][0])}</i>`).join(''),stand=()=>JSON.stringify([s.bag,s.flags]);
 const zuvor=stand(),lauf=fuegung=regungAn()?{paar:[a,b]}:null;
 const nicht=()=>{if(fuegung!==lauf||!lauf)return;fuegung=null;if(stand()!==zuvor)return regungWeg();schildchen(`<div class="nicht">${bilder()}<span><small>Bleibt, wie es ist</small></span></div>`,1500)};
 if(lauf){lauf.nicht=nicht;schildchen(`<div class="paar">${bilder()}</div>`,9000)}
 sound('combine');
 try{return await combine(a,b)}finally{nicht()}
}
/* combine() in ablauf.js ruft das, wenn zwei Stücke gar nichts miteinander zu tun haben. */
function fuegtNicht(){sound('reject');setTimeout(()=>fuegung?.nicht(),regung.zusammen)}
