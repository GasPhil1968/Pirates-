/* Nur in der Demo (node tools/build.mjs --demo <n>). Nach dem letzten enthaltenen
   Kapitel kommt eine Schlusstafel. Stände aus dem ganzen Spiel bleiben außen vor. */
'use strict';
{
 const bis=1,kapitel=startChapter,liste=chapters;   // trägt der Build ein
 earlier=(k,d)=>d;
 startChapter=async c=>{if(c<=bis)await kapitel(c);else demoEnde(c)};
 chapters=()=>{liste();for(const b of all('[data-ch]'))if(+b.dataset.ch>bis)b.remove()};
 const ausblick=[,,
  ['Vor Rahelas Kaffeehaus lag etwas von David. Am Telefon wollte sie es nicht beschreiben.','Am Nachmittag des 25. März geht die Suche in der Baščaršija weiter.'],
  ['Der zweite Bogen für Ester liegt noch in der Druckerei.','Am Abend des 25. März geht die Suche bei Vito Barišić weiter.'],
  ['Der Zug nach Mostar fährt um fünf Uhr früh.','Am 27. März geht die Suche an der Neretva weiter.']];
 function demoEnde(c){
  sound('end');mode='end';cleanUI();scenePic('sarajevo');S.scene('court');
  el('movie',`<section class="finish"><div class="eyebrow">Ende der Demo &nbsp; · &nbsp; Kapitel ${roman[c]} folgt</div><h2>${chapterNames[c]}</h2>${ausblick[c].map(t=>`<p>${t}</p>`).join('')}<div class="actions">${opt('demoNeu','Noch einmal spielen')}${opt('demoMenue','Hauptmenü')}</div><p class="endcredit">FG ARKADA &nbsp; · &nbsp; Ein Abenteuer mit Jakov Soldo</p></section>`);
  $on('demoNeu',()=>fresh());$on('demoMenue',menu)
 }
}
