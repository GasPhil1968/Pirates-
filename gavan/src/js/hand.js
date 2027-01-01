/* Die Bronzehand aus der Nähe. Fünf Finger, gestreckt oder krumm, dazu das Gelenk.
     const r=await stelleHand({titel,text,stand:[0,0,0,1,0],gelenk:2,ein:'Einsetzen',grund:'stein',pruefe});
   Bedient wird die Hand selbst: Man tippt einen Finger an. Der Name steht daneben im Stein, eine
   Ranke führt vom Namen zur Fingerspitze und knickt ab, wenn der Finger krumm ist.
   grund ist, worauf die Hand liegt, siehe hand.css:
     stein · andersherum · metall   eine Mulde, in die sie passen soll
     glatt · strahl · sonne         ein Stein ohne Mulde, der Strahl des Projektors, Mittagslicht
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
/* Wo die Namen stehen, und die drei Punkte ihrer Ranke: am Namen, an der gestreckten und an der
   krummen Fingerspitze. Prozent des Handbildes, die Namen dürfen darüber hinausragen. */
const ranken=[
 {name:[3.5,24],ab:[8,29.5],offen:[20,38.8],zu:[28.6,40.6]},
 {name:[17.5,2.6],ab:[25.5,6.4],offen:[34.6,11.4],zu:[38.6,29.8]},
 {name:[51.5,-8],ab:[51.5,-3.2],offen:[51.5,3.6],zu:[51.2,27.6]},
 {name:[84,-.6],ab:[78,3.8],offen:[68.2,11.6],zu:[62.6,31.4]},
 {name:[97,15.4],ab:[90.5,19.8],offen:[79.8,25.6],zu:[71.8,39.4]}
];
/* Von sich weg gedreht ist die Hand seitenverkehrt, quer ist sie nur halb so breit. */
const dreheX=(x,dreh)=>dreh===0?100-x:dreh===1?50+(x-50)/2:x;
function ranke(i,krumm,dreh){
 const r=ranken[i],seite=dreh===0?-1:1,[ax,ay]=[dreh===0?100-r.ab[0]:r.ab[0],r.ab[1]],[ox,oy]=[dreheX(r.offen[0],dreh),r.offen[1]],z=n=>n.toFixed(1);
 if(!krumm)return `M${z(ax)} ${z(ay)}Q${z((ax+ox)/2)} ${z(ay+(oy-ay)*.18)} ${z(ox)} ${z(oy)}`;
 // krumm: an der leeren Rinne entlang, dann wie ein Finger abgeknickt bis zum Knöchel
 const kx=dreheX(r.zu[0],dreh),ky=r.zu[1];
 return `M${z(ax)} ${z(ay)}Q${z(ox+(kx-ox)*.1)} ${z(ay+(oy-ay)*.2)} ${z(ox+(kx-ox)*.25)} ${z(oy+(ky-oy)*.42)}T${z(kx)} ${z(ky)}`
}
const zahlwort=['Kein','Ein','Zwei','Drei','Vier','Fünf'];
/* Die übliche Auskunft bei einem Fehlschlag: wie viele, nicht welche. */
const haltlos=(soll,finger)=>{const n=soll.filter((k,i)=>!!k!==!!finger[i]).length;return n?`${zahlwort[n]} Finger ${n>1?'finden':'findet'} keinen Halt.`:''};
function stelleHand({titel,text='',relief=null,haut=false,grund='glatt',stand=[0,0,0,0,0],gelenk=null,ein='Einsetzen',pruefe}){
 const finger=[...stand],zeichen='relief-'+relief;let dreh=gelenk;
 cleanHand();mode='hand';sound('metal');
 const [ob,zb]=haut?['hand-jakov','hand-jakov-zu']:['hand-offen','hand-zu'],bild=k=>`background-image:url('${art(k)}')`;
 const stein=['strahl','sonne'].includes(grund)?'':`--stein:url('${art('mulde')}')`;
 el('panel',`<div class="deck"><section class="raetsel handtisch ${grund}${relief?' mitZeichen':''}${dreh===null?'':' mitGelenk'}" style="${stein}" role="dialog" aria-label="${titel}"><i class="wand"></i>
  <div class="handfeld"><i class="lichtung"></i>${relief?`<div class="steinfeld"><i style="background-image:url('${art(zeichen)}')"></i></div>`:''}
   <div class="bronze"><i class="ballen" style="${bild(ob)};clip-path:polygon(${handbild.ballen})"></i>${handbild.finger.map((f,i)=>`<i class="finger" data-i="${i}" style="transform-origin:${f.fuss}"></i>`).join('')}</div>
   <svg class="ranken" viewBox="0 0 100 100" aria-hidden="true"><marker id="knospe" viewBox="-2 -2 4 4" markerWidth="4" markerHeight="4"><circle r="1.5"/></marker>${ranken.map(()=>'<path pathLength="1" marker-end="url(#knospe)"/>').join('')}</svg>
   <div role="group" aria-label="Finger">${fingerName.map((n,i)=>`<button data-finger="${i}"><b>${n}</b><small></small></button>`).join('')}</div>
   ${dreh===null?'':`<div class="gelenkreihe" role="radiogroup" aria-label="Handgelenk"><i></i>${gelenkName.map((n,i)=>`<button data-gelenk="${i}" role="radio">${n}</button>`).join('')}</div>`}</div>
  <div class="handwerk"><div class="eyebrow">${haut?'Zwei Stunden Sonne':'Fund siebzehn'}</div><h2>${titel}</h2><p class="lage" role="status">${text}</p>
   <div class="actions">${opt('handEin',ein)}${opt('handWeg','Zurück')}</div></div><button class="x" aria-label="Schließen">×</button></section></div>`);
 const zeige=()=>{
  all('.finger').forEach((e,i)=>{e.classList.toggle('krumm',!!finger[i]);e.style.backgroundImage=`url("${art(finger[i]?zb:ob)}")`;e.style.clipPath=`polygon(${handbild.finger[i][finger[i]?'zu':'offen']})`});
  all('[data-finger]').forEach((b,i)=>{
   const [x,y]=ranken[i].name;b.style.left=(dreh===0?100-x:x)+'%';b.style.top=y+'%';
   b.classList.toggle('krumm',!!finger[i]);b.setAttribute('aria-pressed',String(!!finger[i]));b.lastElementChild.textContent=finger[i]?'krumm':'gestreckt'
  });
  all('.ranken path').forEach((e,i)=>{
   const d=ranke(i,finger[i],dreh);if(e.getAttribute('d')===d)return;
   e.setAttribute('d',d);e.classList.toggle('krumm',!!finger[i]);e.classList.remove('zieht');void e.getBoundingClientRect();e.classList.add('zieht')
  });
  all('[data-gelenk]').forEach((b,i)=>{b.classList.toggle('active',i===dreh);b.setAttribute('aria-checked',String(i===dreh))});
  if(dreh!==null){one('.bronze').dataset.dreh=dreh;one('.gelenkreihe').dataset.dreh=dreh}
 };
 zeige();
 return new Promise(fertig=>{
  const beuge=i=>{if(mode!=='hand')return;finger[i]=finger[i]?0:1;sound('turn');zeige()},stelle=i=>{if(mode!=='hand'||dreh===null||i<0||i>2||i===dreh)return;dreh=i;sound('weight');zeige()};
  const ende=r=>{if(mode!=='hand')return;document.removeEventListener('keydown',taste);cleanHand();mode='busy';panelClose=null;fertig(r)};
  const wieder=(e,k)=>{e.classList.remove(k);void e.offsetWidth;e.classList.add(k)};
  const versuch=()=>{
   if(mode!=='hand')return;
   const nein=pruefe(finger,dreh);
   if(nein){sound('reject');one('.lage').textContent=nein;wieder(one('.lage'),'neu');return wieder(one('.handfeld'),'nein')}
   // Sie passt: Die Hand sinkt ein, dann geht die Szene weiter. Bis dahin nimmt nichts mehr einen Tipp an.
   sound('fit');document.removeEventListener('keydown',taste);panelClose=null;mode='busy';
   const tisch=one('.handtisch');tisch.inert=true;tisch.classList.add('passt');
   setTimeout(()=>{if(tisch.isConnected)cleanHand();fertig({finger,gelenk:dreh})},stage.dataset.reduced==='true'?0:620)
  };
  const taste=e=>{
   if(mode!=='hand'||e.ctrlKey||e.metaKey||e.altKey)return;
   if(/^[1-5]$/.test(e.key))beuge(+e.key-1);else if(e.key==='ArrowLeft')stelle(dreh-1);else if(e.key==='ArrowRight')stelle(dreh+1);
   else if(e.key==='Enter'&&!document.activeElement?.closest('.handtisch button'))versuch()
  };
  document.addEventListener('keydown',taste);panelClose=()=>{sound('put');ende(null)};
  // Name und Finger gehören zusammen: Wer auf das eine zeigt, sieht auch das andere.
  for(const reihe of [all('[data-finger]'),all('.finger')])reihe.forEach((e,i)=>{
   e.onclick=()=>beuge(i);
   const nah=an=>{for(const k of [all('[data-finger]')[i],all('.finger')[i],all('.ranken path')[i]])k?.classList.toggle('nah',an)};
   e.onpointerenter=p=>p.pointerType==='mouse'&&nah(true);e.onpointerleave=()=>nah(false)
  });
  all('[data-gelenk]').forEach((b,i)=>b.onclick=()=>stelle(i));
  $('handEin').onclick=versuch;$('handWeg').onclick=one('.handtisch .x').onclick=()=>panelClose()
 })
}
function cleanHand(){el('panel')}
