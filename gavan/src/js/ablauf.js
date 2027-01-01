function castForRoom(){return world[s.room]?.cast()||[]}
async function startChapter(c){
 const [room,x,dir,bag]=beginnings[c];
 delete s.imported;s.ch=c;s.asked={};s.bag=[...bag];f=s.flags=carried(s.flags,c);
 await chapterMovie(c);place(room,x,dir);
 await [saalStart,opening,mahaStart,nightStart,mostarStart,splitStart,homeStart,hoefeStart,hillStart][c]();
 write('start'+c,s);badge()
}
async function resumeOld(){
 await startChapter(s.ch);
 idle();badge();notice('Älterer Stand · Einstieg am Anfang dieses Kapitels',4200)
}
function objective(){return [saalQuestion,museumQuestion,mahaObjective,pressObjective,mostarQuestion,splitQuestion,homeQuestion,hoefeQuestion,hillQuestion][s.ch]()}
function refusal(held,z){
 if(f.epi)return 'Nicht jetzt.';
 if(z.verb==='Gehen')return 'Auf Reisen bleibe ich gern in der Nähe meines Gepäcks.';
 if(z.verb==='Ansprechen')return ({
  e:'Ich kenne den Blick. Der nächste Satz kostet mich den Rest meiner Würde.',
  l:'Lejla hat mir einmal für den Versuch eine Rechnung geschrieben. Bisher kam keine Mahnung.',
  m:'Mutter sieht mich über den Brillenrand an. Sie trägt gar keine Brille.',
  p:'Ibro hat die Hände schon in den Taschen. Das ist bei ihm eine rechtsgültige Ablehnung.',
  v:'Den Herrn Doktor interessieren heute nur Dinge, die er hinterher leugnen kann.',
  r:'Bei Rahela zahlt man in Dinar. Oder man kennt ihre Mutter.',
  h:'Hamdija prüft den Klang mit dem Fingernagel. Sein Gesicht sagt alles.',
  a:'Der Schalter ist gerade um eine Handbreit schmaler geworden.',
  b:'Ich fürchte, er würde mir dafür sogar noch Gepäckgebühr berechnen.',
  u:'Radović könnte daraus drei Seiten Protokoll machen. Beide Seiten eng beschrieben.',
  t:'Vito sieht schon wieder einen Anlass für eine Gegendarstellung.'
 })[z.id]||'Dafür ist jetzt ein denkbar schlechter Zeitpunkt.';
 const fragile=['glass','old','pair','photo','mhProof'];
 if(fragile.includes(held))return 'Ein Kratzer im falschen Augenblick, und ich bin wieder der einzige Zeuge.';
 if(held==='hand')return ['Bronze gegen Eisen. Am Ende haftet wieder der Unterzeichner.','Noch so eine Schramme und die Restaurierung beantragt meine Einlieferung.','Die Finger haben fünf Jahrhunderte überstanden. Und jetzt kommen sie an mich.'][z.id.length%3];
 if(held==='ledger')return 'Auf dem Einband klebt noch Apfelmus. Das wäre schon die zweite Spur, die ich verwischen würde.';
 if(held==='parcel')return 'Bei dem Gedanken höre ich drei Generationen Soldo gleichzeitig schimpfen.';
 return ['Ein Versuch. Kein besonders denkwürdiger.','Das wäre ein interessanter Eintrag für die Schadensmeldung.','Das lasse ich lieber, bevor jemand fragt, was ich da tue.','Meine erste Idee war besser. Ich wünschte, ich wüsste sie noch.','Kein Halt. Das rutscht mir sofort wieder aus der Hand.'][(held.length*2+z.id.charCodeAt(0))%5]
}
async function combine(a,b){
 if(f.epi)return say('Das bleibt, wie es ist.');
 const test=[null,museumCombine,mahaCombine,pressCombine,mostarCombine,splitCombine,homeCombine,hoefeCombine,hillCombine][s.ch];
 const reply=test?.(a,b);if(reply)return reply;
 const keys=[a,b];
 if(keys.includes('hand')&&keys.includes('photo'))return say('Dasselbe Loch am Handgelenk. Auf dem Foto liegt mein Daumen genau darüber.');
 if(keys.includes('hook')&&(keys.includes('photo')||keys.includes('sketch')))return say('Der letzte Kratzer auf einem ihrer Bilder hat mich vier Jahre gekostet.');
 if(keys.includes('ledger'))return say('Zwischen diesen Seiten hat mein Bruder schon genug Dinge zusammengebracht, die sich gegenseitig ausschließen.');
 if(keys.includes('glass')||keys.includes('old'))return say('Der Rand kratzt schon. Die Emulsion ist empfindlicher als mein Ruf.');
 fuegtNicht();
 return say(['Das Ergebnis wäre ein ziemlich teures Lesezeichen.','Die passen so gut zusammen wie mein Bruder und eine Steuererklärung.','Zwei Dinge, die ich in genau diesem Zustand wiederhaben möchte.','So hält das keine drei Sekunden.'][(a.length+b.length)%4])
}


