/* Reisekarte. Gemalt ist nur das Blatt (assets/karte.webp), Orte und Linien zeichnet
   dieser Teil, damit sie zum Spielstand passen. Maße auf der Bühne von 960 × 540. */
const orte={sarajevo:[798,87,'Sarajevo'],mostar:[599,325,'Mostar'],metkovic:[546,458,'Metković'],split:[146,247,'Split',26],polje:[386,214,'Roško Polje'],see:[397,272,'Roter See']};
const strecken={
 bahn:[[798,87],[752,132],[706,150],[690,204],[652,240],[640,290],[599,325]],
 'polje-mostar':[[386,214],[436,236],[484,262],[528,300],[599,325]],
 'polje-split':[[386,214],[330,210],[276,232],[214,226],[146,247]]
};
/* linien: [Strecke oder Punkte, Farbe]; namen: welche Orte beschriftet sind. Jede
   Linie wächst nach der vorigen. */
function landkarte(linien,namen){
 const weg=l=>typeof l==='string'?strecken[l]:l;
 return `<svg class="landkarte" viewBox="0 0 960 540" aria-hidden="true">${linien.map(([l,farbe='#b52a1e'],i)=>`<path pathLength="1" style="stroke:${farbe};animation-delay:${i*1.5}s" d="M${weg(l).map(p=>p.join(' ')).join('L')}"/>`).join('')}${namen.map(k=>{const [x,y,name,ab=-11]=orte[k],links=x>700;return `<circle cx="${x}" cy="${y}" r="6"/><text x="${links?x-13:x+13}" y="${y+ab}"${links?' text-anchor="end"':''}>${name}</text>`}).join('')}</svg>`
}
