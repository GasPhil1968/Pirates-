/* Die Bronzehand aus der Nähe. Fünf Finger, gestreckt oder krumm, dazu das Gelenk.
     const r=await stelleHand({titel,text,stand:[0,0,0,1,0],gelenk:2,ein:'Einsetzen',pruefe});
   pruefe(finger,gelenk) liefert nichts, wenn alles passt, sonst den Satz, der dann dasteht.
   r ist {finger,gelenk} oder null, wenn der Spieler die Hand wieder wegsteckt.
   Alles, was am Bild hängt, steht in handbild. Die Felder sind Prozent des Handbildes. */
const fingerName=['Daumen','Zeigefinger','Mittelfinger','Ringfinger','Kleiner Finger'],gelenkName=['Von mir weg','Quer','Zu mir'];
/* In hand-offen sind alle Finger gestreckt, in hand-zu alle krumm, Ballen und Manschette decken
   sich. Jeder Finger ist ein Ausschnitt aus dem einen oder dem anderen Bild. hand-jakov und
   hand-jakov-zu haben dieselben Umrisse. fuss ist der Punkt, um den er sich beim Beugen staucht. */
const handbild={
 ballen:'23.3% 63.7%,25.9% 62.7%,28.9% 61.6%,31% 59.5%,33.1% 57.2%,33.4% 56.4%,34% 51.8%,34.4% 46.6%,35.4% 45.4%,37.3% 46.1%,43.6% 45.5%,44.4% 43.6%,45.4% 42.2%,46.6% 45%,53.8% 45%,55.3% 43%,55.9% 43%,57% 46.1%,62.8% 48.4%,64.3% 47%,65.3% 49.8%,70.4% 53.3%,72.5% 54.1%,73.2% 54.9%,72.5% 82.8%,69.6% 100%,29% 100%,23.3% 69.4%',
 finger:[
  {offen:'17.1% 37.3%,33.6% 38%,34.6% 44%,34.6% 46.6%,34.3% 51.8%,33.7% 56.7%,33.5% 57.7%,31.2% 59.9%,29.1% 62%,25.9% 63%,24.2% 64.1%,20.4% 56.9%,16.8% 46.6%',
   zu:'28% 38%,33.9% 38%,34.7% 41.4%,34.7% 47.6%,33.9% 51.8%,33.9% 56.7%,33.5% 57.7%,31.2% 59.9%,29.1% 62%,25.9% 63%,24.2% 64.1%,20.7% 56.9%,20.7% 46.6%',fuss:'29.5% 62.9%'},
  {offen:'33.1% 8.5%,42.2% 8.5%,42.2% 20.7%,43.5% 31.1%,45.4% 42.5%,44.6% 44.1%,43.8% 46.6%,37.3% 47.2%,35.4% 46.1%,34.3% 38.3%,33.9% 31.1%,33.1% 20.7%',
   zu:'33.9% 28%,45.5% 28%,45.7% 40.4%,45.6% 51.8%,44.6% 52.5%,41.4% 52.8%,38.3% 52.5%,36.2% 53.3%,34.6% 53.3%,34.6% 44%,34.3% 36.2%',fuss:'39.9% 51.8%'},
  {offen:'46.8% 4.1%,56.2% 4.1%,56.2% 17.1%,55.7% 31.1%,55.6% 43.1%,54.2% 45.8%,46.6% 45.8%,45.3% 42.7%,45.4% 31.1%,46.6% 17.1%',
   zu:'45.6% 26.1%,56.7% 26.1%,56.6% 35.2%,55.4% 41.4%,54.7% 44.5%,53.9% 48.1%,53.2% 51.8%,53% 54.5%,49.7% 54.9%,46.6% 53.5%,45.6% 51.5%',fuss:'50.5% 52.3%'},
  {offen:'61.6% 9.7%,69.1% 9.7%,68.8% 23.3%,66.7% 33.6%,64.8% 45.5%,64% 47.6%,62.9% 49.2%,56.9% 46.9%,55.5% 44.1%,55.8% 42.4%,57.9% 31.1%,59.5% 21.7%,60.5% 12.9%',
   zu:'56.5% 30.1%,67.3% 30.1%,67.4% 38%,65.9% 41.4%,63.4% 45%,62.8% 47.4%,60.8% 51.8%,59.9% 55.4%,58.5% 56.5%,54.9% 56.5%,53% 54.9%,53.1% 51.8%,53.8% 48.1%,54.6% 44.5%,55.3% 41.4%,56.6% 35.2%',fuss:'58.5% 53.8%'},
  {offen:'72.2% 22.3%,79.7% 22.3%,79.7% 29%,76.3% 43.5%,73.8% 51.8%,72.4% 54.7%,70.4% 54.1%,65.1% 50.5%,64.4% 47.9%,66.7% 43%,69.1% 35.2%,71.2% 29%',
   zu:'67.3% 38%,74.8% 38%,74.8% 46.6%,73.2% 52.3%,72.5% 55%,68.8% 55.1%,65.2% 58%,61.6% 58%,59.7% 56.2%,59.9% 54.9%,60.7% 51.8%,62.8% 47.2%,63.3% 45%,65.9% 41.4%',fuss:'66.8% 54.9%'}]
};
const zahlwort=['Kein','Ein','Zwei','Drei','Vier','Fünf'];
/* Die übliche Auskunft bei einem Fehlschlag: wie viele, nicht welche. */
const haltlos=(soll,finger)=>{const n=soll.filter((k,i)=>!!k!==!!finger[i]).length;return n?`${zahlwort[n]} Finger ${n>1?'finden':'findet'} keinen Halt.`:''};
function stelleHand({titel,text='',relief=null,haut=false,mulde='',stand=[0,0,0,0,0],gelenk=null,ein='Einsetzen',pruefe}){
 const finger=[...stand],zeichen='relief-'+relief;let dreh=gelenk;
 cleanHand();mode='hand';sound('metal');
 const [ob,zb]=haut?['hand-jakov','hand-jakov-zu']:['hand-offen','hand-zu'],bild=k=>`background-image:url('${art(k)}')`;
 el('panel',`<div class="deck"><section class="handtisch" role="dialog" aria-label="${titel}"><button class="x" aria-label="Schließen">×</button>
  <div class="handfeld">${mulde?`<div class="steinmulde ${mulde}" style="background-image:url('${art('mulde')}')"></div>`:''}<div class="bronze"><i class="ballen" style="${bild(ob)};clip-path:polygon(${handbild.ballen})"></i>${handbild.finger.map((f,i)=>`<i class="finger" data-i="${i}" style="transform-origin:${f.fuss}"></i>`).join('')}</div></div>
  <div class="handwerk"><div class="eyebrow">${haut?'Zwei Stunden Sonne':'Fund siebzehn'}</div><h2>${titel}</h2>${relief?`<div class="zeichen"><i style="background-image:url('${art(zeichen)}')"></i></div>`:''}<p class="lage" role="status">${text}</p>
  <div class="fingerreihe">${fingerName.map((n,i)=>`<button data-finger="${i}"><b>${n}</b><small></small></button>`).join('')}</div>
  ${dreh===null?'':`<div class="gelenkreihe" role="radiogroup" aria-label="Handgelenk">${gelenkName.map((n,i)=>`<button data-gelenk="${i}" role="radio">${n}</button>`).join('')}</div>`}
  <div class="actions">${opt('handEin',ein)}${opt('handWeg','Zurück')}</div></div></section></div>`);
 const zeige=()=>{
  all('.finger').forEach((e,i)=>{e.classList.toggle('krumm',!!finger[i]);e.style.backgroundImage=`url("${art(finger[i]?zb:ob)}")`;e.style.clipPath=`polygon(${handbild.finger[i][finger[i]?'zu':'offen']})`});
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
