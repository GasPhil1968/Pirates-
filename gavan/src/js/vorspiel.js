/* Das Vorspiel: eine einzige Kamerafahrt durch das Titelbild, ohne Schnitt. Sie beginnt im
   Dunkeln am Türspalt und endet genau dort, wo das Hauptmenü steht.
   Hier steht, was zu hören und zu lesen ist und wie lange. Wohin die Kamera in welchem Akt
   schaut und welches Licht dabei brennt, steht in vorspiel.css unter [data-akt].

     dauer   Standzeit in Millisekunden, in Ruhe zu lesen
     ton     welcher Klang nach wie vielen Millisekunden
     text    ein bis zwei Zeilen, jede mit der Sekunde, in der sie hell wird              */
const akte=[
 {dauer:6400,ton:{knock:1300},text:[['Am Abend klopfte ein Fremder',2.3],['an Gavans Tür.',2.7]]},
 {dauer:6600,ton:{},text:[['Der reiche Mann zählte gerade',.5],['die Laibe in seiner Kammer.',.9]]},
 {dauer:4200,ton:{door:250},text:[['Die Tür blieb zu.',1.1]]},
 {dauer:8000,ton:{collapse:200,splash:1900},text:[['In derselben Nacht versank der Hof.',1.2],['Wo er stand, liegen heute zwei Seen.',3.1]]},
 {dauer:8400,ton:{knock:1700},text:[['April 1941. Es klopft wieder.',1.9],['Diesmal von innen.',3.9]]}
];
const vorspielDauer=()=>akte.reduce((n,a)=>n+a.dauer,0);
async function intro(){
 mode='film';cleanUI();owner='';stage.classList.remove('film');titelszene(['nacht','zu']);S.scene('vorspiel');
 stage.classList.add('vorspiel');stage.dataset.akt=0;void $('set').offsetWidth;   // Ausgangslage der Kamera, noch ohne Bewegung
 el('movie',`<i class="v-vorhang"></i><div class="v-text" aria-live="polite"></div><div class="v-knoepfe">${soundUnlocked||settings.mute?'':'<button id="introSound">Ton einschalten</button>'}<button id="skip">Überspringen</button></div>`);
 await new Promise(fertig=>{
  let n=-1,uhren=[];
  const halt=()=>{uhren.forEach(clearTimeout);uhren=[]};
  const ende=()=>{halt();skipMovie=nextFrame=$('movie').onclick=null;fertig()};
  const weiter=()=>{
   halt();const akt=akte[++n];if(!akt)return ende();
   stage.dataset.akt=n+1;
   one('.v-text').innerHTML=akt.text.map(([zeile,ab])=>`<p style="--ab:${ab}s;--bis:${akt.dauer/1000-.7}s">${zeile}</p>`).join('');
   uhren=[...Object.entries(akt.ton).map(([klang,ab])=>setTimeout(()=>sound(klang),ab)),setTimeout(weiter,akt.dauer)]
  };
  // Ein Doppeltipp soll nicht zwei Akte auf einmal überblättern.
  let zuletzt=performance.now();
  nextFrame=()=>{if(performance.now()-zuletzt<350)return;zuletzt=performance.now();weiter()};
  skipMovie=ende;
  $('movie').onclick=e=>{if(!e.target.closest('button'))nextFrame()};
  $('skip').onclick=e=>{e.stopPropagation();sound('cut');ende()};if($('introSound'))$('introSound').onclick=unlock;
  weiter()
 });
 if(!settings.vorspiel){settings.vorspiel=true;write('prefs',settings)}
 menu()
}
/* Das Menü übernimmt die stehende Szene. Kamera und Licht gleiten von dort, wo sie gerade
   sind, in die Ruhelage. Danach braucht es die Nacht nicht mehr. */
function vorspielEnde(){
 stage.classList.remove('vorspiel');delete stage.dataset.akt;
 const nacht=all('.t-nacht,.t-zu');setTimeout(()=>nacht.forEach(e=>e.remove()),1600)
}
