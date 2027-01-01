/* Andere Wege. Viele Rätsel haben mehr als eine Lösung. Gezählt wird über alle
   Spielstände hinweg, darum liegt die Liste unter einem eigenen Schlüssel.
   Kennung:[Kapitel, Satz im Feldbuch, so viele verschiedene Lösungen gehören dazu].
   Eine 1 heißt: Der gewöhnliche Weg zählt nicht, nur der versteckte.
   In den Kapiteln steht weg('<Kennung>','<Lösung>') dort, wo etwas gelingt. */
const andereWege={
 reihen:[0,'Achtzig Hände, und sie kam warm zurück.',1],
 stift:[0,'Der Gelenkstift fehlte, bevor das Licht ausging.',1],
 stein:[1,'Die Bronze passt in die Hand am Stećak.',1],
 freigabe:[1,'Platte 1937: Lejlas Siegel oder Esters Name.',2],
 pulver:[2,'Mokkapulver: Tablett oder Lieferbuch.',2],
 zeichen:[2,'Die Tulpe: im Lieferbuch, auf dem Teller.',2],
 post:[2,'Fach elf: zugreifen oder Platz nehmen.',2],
 spiegel:[2,'Spiegelschrift: in Kupfer oder bei Ester.',2],
 korn:[2,'Das Korn: Leine, Tasche oder Ester.',2],
 gewicht:[2,'Zug an der Kamera: Bronze oder Hammer.',2],
 druck:[3,'Der Abzug: Presse oder Handfläche.',2],
 wachs:[3,'Das Wachs: Lampe oder Esters Geduld.',2],
 koffer:[3,'Der rote Koffer: Bronzehand oder Ester.',2],
 pfeife:[3,'Davids Pfeife: Pinzette oder Ester.',2],
 plan:[3,'Der Fahrplan: Aushang oder Branko.',2],
 licht:[4,'Die Durchschrift: Laterne oder Ester.',2],
 plane:[4,'Sechs Fahrkarten: eine Angel oder ein Lehrling.',2],
 kontor:[4,'Zwei Wagen: das Blatt von hinten oder ein Mann ohne Fragen.',2],
 blatt:[4,'Veits Blatt: kleine Schrift oder ein falsches Jahr.',2],
 waesche:[5,'Zwei Listen: in der Tasche, am Tresen.',2],
 karte:[6,'Die halbe Karte: Tasche oder Ester.',2],
 haken:[6,'Heißes Eisen: Tuch oder ganzes Brot.',2],
 tisch:[7,'Über dem Herd: Kerze oder Abendsonne.',2],
 pferd:[7,'Der Korporal: drei Bände oder ein Wehrpass.',2],
 mulde:[7,'Die Hand im Grenzstein: Sage oder Papier.',2],
 zug:[7,'Der Luftzug im Keller: Flamme oder Feder.',2],
 pfloecke:[7,'Drei Pflöcke, die keiner mehr findet.',1],
 achse:[8,'Der Achsstift: Prüfung oder Motor.',2],
 gelenk:[8,'Das Gelenk: Doras Knopf oder Veits Stift.',2],
 vorhof:[8,'Die Rückwand: Licht oder eine Stimme.',2],
 siebte:[8,'Der siebte Platz: Sonne oder Fingerspitzen.',2],
 kalk:[8,'Unter dem Kalk: Katas Haken oder eine Stimme.',2],
 letzte:[8,'Die letzte Tür: Davids Hand oder Emils Daumen.',2],
 korb:[8,'Der Korb: drei Fahrten oder zwei.',2]
};
function weg(k,wie){
 const alle=read('wege',{})||{},alt=alle[k]||[];if(alt.includes(wie))return;
 alle[k]=[...alt,wie];write('wege',alle);
 if(alle[k].length===andereWege[k][2])s.newNote=true
}
const gefunden=()=>{const alle=read('wege',{})||{};return Object.keys(andereWege).filter(k=>(alle[k]||[]).length>=andereWege[k][2])};
function wegeBlatt(){
 const da=new Set(gefunden()),n=Object.keys(andereWege).length,kap=[...new Set(Object.values(andereWege).map(w=>w[0]))];
 const offen=c=>{const z=Object.entries(andereWege).filter(([k,w])=>w[0]===c&&!da.has(k)).length;return z?`${da.size&&Object.entries(andereWege).some(([k,w])=>w[0]===c&&da.has(k))?'<br>':''}<i>noch ${z} offen</i>`:''};
 return `<div class="eyebrow">Über alle Spielstände</div><h2>Andere Wege: ${da.size} von ${n}</h2><div class="wegeliste">${kap.map(c=>`<p><b>${roman[c]}</b><span>${Object.entries(andereWege).filter(([,w])=>w[0]===c).filter(([k])=>da.has(k)).map(([,w])=>w[1]).join('<br>')}${offen(c)}</span></p>`).join('')}</div>`
}
