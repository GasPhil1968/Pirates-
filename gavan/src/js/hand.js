/* Die Bronzehand aus der Nähe. Fünf Finger, gestreckt oder krumm, dazu das Gelenk.
     const r=await stelleHand({titel,text,stand:[0,0,0,1,0],gelenk:2,ein:'Einsetzen',pruefe});
   pruefe(finger,gelenk) liefert nichts, wenn alles passt, sonst den Satz, der dann dasteht.
   r ist {finger,gelenk} oder null, wenn der Spieler die Hand wieder wegsteckt.
   Alles, was am Bild hängt, steht in handbild. Die Felder sind Prozent des Handbildes. */
const fingerName=['Daumen','Zeigefinger','Mittelfinger','Ringfinger','Kleiner Finger'],gelenkName=['Von mir weg','Quer','Zu mir'];
/* Bis hand-offen und hand-zu gemalt sind, ist es die Hand aus der Gegenstandstafel. Jeder
   Finger ist ein Ausschnitt daraus. Ist er krumm, wird derselbe Ausschnitt entlang seiner
   Achse verkürzt. feld: Umriss · fuss: Drehpunkt · dreh: Neigung der Achse in Grad. */
const handbild={
 ballen:'18% 54%,30% 56%,35% 54%,36% 41%,50% 45%,60% 51%,66% 57%,71% 64%,56% 90%,48% 99%,14% 92%,17% 62%',
 finger:[
  {feld:'18.5% 34%,33.5% 34%,35.5% 55%,30% 57.5%,18.5% 56.5%',fuss:[26,56],dreh:-1},
  {feld:'46% 11%,60% 11%,60.5% 21%,49.7% 47.5%,36% 43%',fuss:[43,44.5],dreh:20.9},
  {feld:'60.2% 11.5%,73% 11.5%,73% 22%,60% 52.5%,49.3% 47%',fuss:[54.5,49],dreh:19.7},
  {feld:'70% 22.5%,81% 22.5%,81% 33%,66% 58.5%,57.5% 52.5%',fuss:[62,54],dreh:25},
  {feld:'75% 38.5%,87.5% 38.5%,87.5% 49%,70% 65%,64.7% 58%',fuss:[67.5,60.5],dreh:38}]
};
const zahlwort=['Kein','Ein','Zwei','Drei','Vier','Fünf'];
/* Die übliche Auskunft bei einem Fehlschlag: wie viele, nicht welche. */
const haltlos=(soll,finger)=>{const n=soll.filter((k,i)=>!!k!==!!finger[i]).length;return n?`${zahlwort[n]} Finger ${n>1?'finden':'findet'} keinen Halt.`:''};
function stelleHand({titel,text='',relief=null,haut=false,stand=[0,0,0,0,0],gelenk=null,ein='Einsetzen',pruefe}){
 const finger=[...stand],zeichen='relief-'+relief;let dreh=gelenk;
 cleanHand();mode='hand';sound('metal');
 const [ob,zb]=haut?['hand-jakov','hand-jakov-zu']:['hand-offen','hand-zu'],offen=gibt(ob),zu=gibt(zb),bild=k=>`background-image:url('${art(k)}');background-size:100% 100%`,blatt=offen?bild(ob):`background-image:url('${art('items')}');background-size:400% 400%;background-position:100% 0`;
 el('panel',`<div class="deck"><section class="handtisch" role="dialog" aria-label="${titel}"><button class="x" aria-label="Schließen">×</button>
  <div class="handfeld"${gibt('mulde')?` style="background:url('${art('mulde')}') 50%/cover"`:''}><div class="bronze${haut&&!offen?' haut':''}"><i class="ballen" style="${blatt};clip-path:polygon(${handbild.ballen})"></i>${handbild.finger.map((f,i)=>`<i class="finger" data-i="${i}" style="${blatt};clip-path:polygon(${f.feld});transform-origin:${f.fuss[0]}% ${f.fuss[1]}%;--dreh:${f.dreh}deg"></i>`).join('')}</div>${offen?'':'<span class="fehltbild">Platzhalter · Bild „${ob}“ fehlt noch</span>'}</div>
  <div class="handwerk"><div class="eyebrow">${haut?'Zwei Stunden Sonne':'Fund siebzehn'}</div><h2>${titel}</h2>${relief?`<div class="zeichen">${gibt(zeichen)?`<i style="background-image:url('${art(zeichen)}')"></i>`:`<i>Bild „${zeichen}“ fehlt noch</i>`}</div>`:''}<p class="lage" role="status">${text}</p>
  <div class="fingerreihe">${fingerName.map((n,i)=>`<button data-finger="${i}"><b>${n}</b><small></small></button>`).join('')}</div>
  ${dreh===null?'':`<div class="gelenkreihe" role="radiogroup" aria-label="Handgelenk">${gelenkName.map((n,i)=>`<button data-gelenk="${i}" role="radio">${n}</button>`).join('')}</div>`}
  <div class="actions">${opt('handEin',ein)}${opt('handWeg','Zurück')}</div></div></section></div>`);
 const zeige=()=>{
  all('.finger').forEach((e,i)=>{e.classList.toggle('krumm',!!finger[i]);if(zu)e.style.backgroundImage=`url("${art(finger[i]?zb:ob)}")`});
  all('[data-finger]').forEach((b,i)=>{b.classList.toggle('krumm',!!finger[i]);b.setAttribute('aria-pressed',String(!!finger[i]));b.lastElementChild.textContent=finger[i]?'krumm':'gestreckt'});
  all('[data-gelenk]').forEach((b,i)=>{b.classList.toggle('active',i===dreh);b.setAttribute('aria-checked',String(i===dreh))});
  if(dreh!==null)one('.bronze').dataset.dreh=dreh
 };
 zeige();
 return new Promise(fertig=>{
  const beuge=i=>{if(mode!=='hand')return;finger[i]=finger[i]?0:1;sound('turn');zeige()},stelle=i=>{if(mode!=='hand'||dreh===null||i<0||i>2||i===dreh)return;dreh=i;sound('weight');zeige()};
  const ende=r=>{if(mode!=='hand')return;document.removeEventListener('keydown',taste);cleanHand();mode='busy';panelClose=null;fertig(r)};
  const versuch=()=>{
   const nein=pruefe(finger,dreh);if(!nein){sound('fit');return ende({finger,gelenk:dreh})}
   sound('reject');one('.lage').textContent=nein;const e=one('.handfeld');e.classList.remove('nein');void e.offsetWidth;e.classList.add('nein')
  };
  const taste=e=>{
   if(mode!=='hand'||e.ctrlKey||e.metaKey||e.altKey)return;
   if(/^[1-5]$/.test(e.key))beuge(+e.key-1);else if(e.key==='ArrowLeft')stelle(dreh-1);else if(e.key==='ArrowRight')stelle(dreh+1);
   else if(e.key==='Enter'&&!document.activeElement?.closest('.handtisch button'))versuch()
  };
  document.addEventListener('keydown',taste);panelClose=()=>{sound('put');ende(null)};
  all('[data-finger]').forEach((b,i)=>b.onclick=()=>beuge(i));all('.finger').forEach((e,i)=>e.onclick=()=>beuge(i));
  all('[data-gelenk]').forEach((b,i)=>b.onclick=()=>stelle(i));
  $('handEin').onclick=versuch;$('handWeg').onclick=one('.handtisch .x').onclick=()=>panelClose()
 })
}
function cleanHand(){el('panel')}
