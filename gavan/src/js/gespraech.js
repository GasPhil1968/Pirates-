/* Gespräche, die man verlieren kann. Jede Runde hat zwei Fassungen mit anderen Sätzen.
   Wer danebengreift, fliegt aus dem Gespräch. Der nächste Anlauf beginnt in derselben
   Runde, mit der anderen Fassung. So bleibt nichts verloren, und Durchprobieren
   dauert länger als Zuhören.
     runden: [[Fassung, Fassung], …], Fassung: [Frage, [Antwort, richtig, …Zeilen], …]
     f.anlauf[k]: {r: Runde, n: Fehlversuche}
   Liefert true, wenn alle Runden bestanden sind. */
async function ueberzeuge(k,wer,runden){
 f.anlauf=f.anlauf||{};const stand=f.anlauf[k]??={r:0,n:0};
 while(stand.r<runden.length){
  const fassungen=runden[stand.r],[frage,...antworten]=fassungen[stand.n%fassungen.length];
  const [,richtig,...zeilen]=antworten[await ask(wer,frage,...antworten.map(a=>a[0]))];
  if(zeilen.length)await say(...zeilen);
  if(!richtig){stand.n++;return false}
  stand.r++
 }
 return true
}
/* Zu zweit oder allein (f.allein, entschieden am Bahnhof von Sarajevo). je() wählt zwischen
   zwei Listen von Zeilen. beide() lässt Ester reden, und wenn sie nicht da ist, Jakov. */
const je=(zuZweit,allein)=>f.allein?allein:zuZweit,beide=t=>f.allein?t:'e|'+t;
const anlaeufe=k=>f.anlauf?.[k]?.n||0;
