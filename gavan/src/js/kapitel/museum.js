'use strict';
Object.assign(inventory,{
 record:[17,'Fundmappe 17','Imotski, 14. August 1937. „Fotografie J. Soldo.“ Daneben ein heller Fleck, wo das Siegel saß.'],
 stopPin:[42,'Eisenstift','Verrostet, der Kopf breit wie mein Daumen. Auf der glatten Hälfte sitzt ein Rest Goldbronze.'],
 disc:[18,'Messingbruch','Drei flache Scherben. Auf der Unterseite tiefe Rillen, das fehlende Stück ist kaum größer als ein Zahn.'],
 key:[2,'Archivschlüssel','Schrank C. Die Öse ist vom jahrelangen Drehen auf einer Seite fast durchgewetzt.'],
 proof:[16,'Druckfahne','„Fotografie und Erstdeutung E. Altarac.“ Quer darüber mein kräftiger roter Strich.']
});
async function opening(){
 await say('e|Wie viele Menschen waren am Samstag hier im Saal?','Achtzig. Bei der letzten Frage noch fünf.','e|Und wer stand da oben und hat geredet?','Der einzige Mensch, der auch bei der letzten Frage noch stand. Grüß dich, Ester.');
 let a=await ask('e','Sag mir, Jakov. Wie lange braucht man für die Fahrt von hier zum Roten See?',
 'Länger als eine Frage. Warum?','Du warst wieder am See?','Vier Jahre und du fängst mit dem Fahrplan an?');
 f.greeting=a;
 if(a===1)await say('e|Ich konnte mich an jeden einzelnen Stein erinnern. An das Gesicht deines Bruders nicht mehr.');
 if(a===2)await say('e|Ich habe den anderen Anfang auf der Treppe ausprobiert. Da bin ich nur bis zu deinem Namen gekommen.');
 await say('e|Dora Winter hätte am Samstag mit fünf anderen an der alten Mauer auf mich warten sollen. Ich hatte Zimmer für sie in Split.','Dora aus der Pension in Wien? Sie hat uns drei Monate Miete vorgestreckt.','e|Die Pension führt seit drei Jahren ein anderer. Man hat ihr eine Woche Zeit gelassen. Zuletzt hat sie deinem Bruder in Mostar die Bücher gemacht.','Davon hat Niko mir nie geschrieben.','e|Es sind fünf jüdische Flüchtlinge, Jakov. Dora ist eine davon. Der Sechste ist David, mein Vetter. Er sollte sie zur Küste bringen.','Und am See?','e|Ein leerer Lastwagen. Ich habe zweimal die Mauer fotografiert. Die erste Aufnahme siehst du da an der Wand.','Die zweite?','e|Auf der stehst du.',
  'Um wie viel Uhr?','e|Fünf nach sechs.','Um fünf nach sechs habe ich hier den See umgedreht. Achtzig Leute haben zugesehen.','e|Auf meiner Platte ist von denen keiner.','Dann stand dort einer an meiner Stelle.');
 note('25. März 1941, sechs Uhr früh. Vor den Fenstern zur Stadt hängt noch das Gewitter, im Garten ist schon Morgen. Dora Winter und fünf weitere Menschen sind am Roten See verschwunden.');
 note('Ester sagt, ich war am See. Am Samstag, fünf nach sechs. Da stand ich hier im Saal. Stimmt ihre Platte, dann war dort einer an meiner Stelle. Und in meiner Bronze fehlt seit demselben Abend ein Stift.');
}
/* Zählt, wie oft Jakov sich für den Aufsatz entschuldigt hat. Jede Stelle gilt je
   Kapitel einmal. Ester zählt mit, siehe die Nacht auf der Bank. */
function bereut(stelle){const a=s.asked??={};if(!a['leid.'+stelle]){a['leid.'+stelle]=1;f.sorry=(f.sorry||0)+1}}
/* Davids Schule. Wer im Saal nicht danach fragt, hört es beim Abschied. */
async function school(){
 await say('e|Er war im September neu auf der Technischen Schule. Erste Klasse, Maschinenbau. Das Reißbrett hatte er schon.','Und dann?',
  'e|Im Oktober kam die Verordnung. Von zweihundert Neuen darf einer jüdisch sein.','Wie viele nimmt die Schule auf?','e|Vierzig.',
  'e|Wer schon länger drin saß, durfte bleiben. David stand noch in der Tür.','Ich habe davon gelesen.','e|Ja. Es stand in der Zeitung.','Und die Gemeinde?',
  'e|Hat für die Kleinen eine eigene Klasse aufgemacht. David hat ihnen die Klingel montiert. Dann hat er seinen Koffer gepackt.','Und in Split nehmen sie ihn?',
  'e|In Split liegt sein Brief seit November auf einem Tisch. Er sagt, das ist besser als hier. Hier haben sie geantwortet.','Was macht er den ganzen Tag?',
  'e|Er klebt im Kino die Filme zusammen, wenn sie reißen. Und er zeichnet. Ohne Klasse.',
  'e|Seit er acht war, hat er bei uns gewohnt. Zu Purim war er wieder da. Ich habe gesagt, nimm fünf Leute mit, wenn du sowieso fährst.');
 note('Von zweihundert Neuen darf einer jüdisch sein. Für David war an der Technischen Schule kein Platz. Ich hatte davon gelesen.')
}
/* Sieben Stühle zu Pessach. Ester erzählt es oben oder unten, aber nur einmal. */
async function chairs(){
 s.asked['museum.e.haggada']=s.asked['lab.e.haggada']=1;
 await say('e|Meine Großmutter hat gesagt, das ist wie ein Foto von einem Abendessen.','Kannst du das lesen?',
  'e|Den Anfang kann jedes Kind. „Wer hungrig ist, komme und esse.“ Meine Großmutter hat dazu die Tür aufgemacht.','Und wer kommt?',
  'e|Meistens David. Er ist immer hungrig.','Wann ist es dieses Jahr?','e|Freitag in zwei Wochen. Meine Mutter zählt schon die Stühle.','Wie viele?',
  'e|Sieben. Sie zählt jedes Jahr nach.');
 note('„Wer hungrig ist, komme und esse.“ So beginnt Esters Geschichte. Unsere beginnt damit, dass einer hungrig war und keiner aufgemacht hat.')
}
/* Der Weg zur Platte von 1937. Entweder Jakov besorgt Lejla ihr Siegel, oder er sagt
   Ester, wer ihren Namen gestrichen hat. Dann genügt ihre Unterschrift. */
/* Das Bild gehört dazu, sobald es gemalt ist. Ohne es liegen nur die zwei Bände auf dem Tisch. */
raumbild.lab=()=>{if(gibt('lab-buecher'))$('changes').insertAdjacentHTML('beforeend',auflage('lab-buecher','',0,0,1,1))};
function sealQuestion(){
 if(f.disc)return ['Reicht das Messing noch für ein Siegel?','Bring Lejla in der Restaurierung die drei Messingstücke.','Auf dem Formtisch steht warmes Wachs. Siegeln darf in diesem Haus nur eine.'];
 if(f.flow)return ['Was hat das Gewitter zurückgelassen?','Greif im Garten in das Gitter unter dem Brunnen.','Im nassen Laub ist ein heller Reflex geblieben.'];
 if(got('stopPin'))return [f.wet?'Wie komme ich an das Messing im Gitter?':'Wozu braucht der Gärtner einen Eisenstift?','Benutze den Eisenstift am Handrad im Botanischen Garten.','Hinter der Speiche sitzt ein leeres Loch. Die Feder ist stärker als mein Arm.'];
 if(f.triedWheel)return ['Womit halte ich das Handrad fest?','Fass im Fotoarchiv die gerahmte Aufnahme an. Dahinter steckt der Eisenstift.','Am Laufzettel in der Fundkartei hat der Hausmeister unterschrieben. Der hängt Bilder auf.'];
 if(f.wet)return ['Wie komme ich an das Messing im Gitter?','Dreh am Handrad im Garten. Den fehlenden Stift findest du hinter der gerahmten Aufnahme im Fotoarchiv.','Solange das Wasser läuft, greife ich daneben.'];
 if(!f.lejla)return ['Was ist aus der Freigabe für Fund 17 geworden?','Sprich in der Restaurierung mit Lejla oder zeige ihr die Fundmappe.','Eine Restauratorin achtet auf unscheinbare Dinge. Auch auf solche, die fehlen.'];
 return ['Was ist aus dem Siegelstock geworden?','Greif im Botanischen Garten in das Gitter unter dem Brunnen.','Gestern lag er noch auf dem Brunnenrand. Dann kam das Wasser.']
}
function museumQuestion(){
 if(!f.projector)return ['Am Samstag fehlte hier ein Stift, und auf Esters Platte stehe ich am See. Wer war dort an meiner Stelle?','Bediene im Vortragssaal den Diaprojektor. Im hinteren Schacht steckt noch ein Rahmen.','Das Bild auf der Leinwand ist die erste von zwei Aufnahmen.'];
 if(!f.handTaken)return ['Was haben wir damals am See gefunden?','Nimm die Bronzehand vom roten Filz im Vortragssaal.','Das einzige Fundstück, das ich in jeden meiner Vorträge mitnehme.'];
 if(!f.file)return ['Unter welcher Nummer steht die Grabung im Archiv?','Öffne im Fotoarchiv die Fundkartei. Jakov kennt jetzt die Fundnummer.','Unsere Glasplatten laufen unter der Nummer des Fundes.'];
 if(!got('key')&&!f.unlocked){
  const [frage,loesung,anstoss]=sealQuestion();
  if(!f.eBook)return [frage,loesung,anstoss];
  return [frage,loesung+' Zweiter Weg: Zeige Ester in der Restaurierung die Fundmappe und sag ihr, wer ihren Namen gestrichen hat.',anstoss+(f.entry?' Im Ausgabebuch steht, wer die Platte eingestellt hat.':' Und Ester liest in Lejlas Ausgabebüchern.')]
 }
 if(!f.unlocked)return ['Was bewahrt das Museum von der Grabung auf?','Benutze den Archivschlüssel am Plattenschrank im Fotoarchiv.','Schrank C trägt einen Rest des gleichen Musters.'];
 if(!f.layers)return ['Wer hat die erste Aufnahme gemacht?','Benutze die Platte von 1937 an der Streiflichtlampe in der Restaurierung.','Schräges Licht macht selbst Druckstellen im Papier lesbar.'];
 if(!f.corrected)return ['Wer hat Esters Namen verschwinden lassen?','Benutze die Druckfahne an der Fundkartei im Fotoarchiv. Entscheide, wer die Korrektur zuerst bekommt.','Mein Vermerk liegt noch im Archiv. Über eine gedruckte Lüge kann ich schlecht mit Tinte schweigen.'];
 if(!got('pair'))return ['Wie sah der Fels vor vier Jahren aus?','Kombiniere die beiden Glasplatten in der Tasche.','Die Ecken sind an derselben Stelle abgeschrägt.'];
 if(!f.exposed)return ['Was hat sich am See verändert?','Lege das Plattenpaar auf den Leuchttisch im Vortragssaal.','Der Fels bleibt derselbe. Licht von unten macht die Unterschiede sichtbar.'];
 return ['Wen habe ich auf dem Bild erkannt?','Sprich mit Ester im Vortragssaal über den Lastwagen.','Die Spur führt in die eigene Familie.'];
}
/* Zurück aus dem Sommer 1937, wieder am Leuchttisch. */
async function nieten(){
 note('Das helle Stück Blech hat sechs Nieten. Die letzte sitzt schief. Ich war dabei, als Niko den Kotflügel repariert hat.');
 await say('Als wir die letzte Niete einschlugen, hielt Niko den Dorn. Ich hatte den Hammer.','e|Sein kleiner Finger?','Seitdem kann er beim Trinken unheimlich vornehm aussehen.','e|Jakov. Wessen Wagen ist das?')
}
function museumCombine(a,b){
 const both=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
 if(both('disc','record'))return say('Der helle Fleck auf der Mappe ist genau so groß wie die drei Stücke zusammen. Ein Siegel wird erst bei Lejla daraus.');
 if(both('glass','old')){
  if(!f.layers)return say('Die aufgeklebten Zettel sind dicker als das Glas. Der unterste trägt blaue Tinte.');
  drop(a,b);take('pair');sound('glass');return say('Dieselbe Scharte in beiden Ecken. Ester hat ihre alte Kamera noch.');
 }
 if(both('hand','disc'))return say('Messing und Bronze. Das eine ist dreißig Jahre alt, das andere hat einen ganzen Friedhof überlebt.');
 if(both('hand','record'))return say('Meine Maße stimmen. Das ist immerhin mehr, als ich von der Bildunterschrift sagen kann.');
}
function museum(){
 if(!f.projector)hot('projector','Diaprojektor',0,0,0,0,0,'Bedienen',async()=>{
  sound('projector');f.projector=true;take('glass');wipe('flash');applyChanges();
  await say('Die rechte Hand ist weiß. Als hätte man einen Streifen Leinen darumgewickelt.','e|Ich habe mir auf dem Weg hierher eingeredet, ich hätte einen Fehler gemacht.','Du hast doch nie einen Fehler gemacht.','e|Einen ziemlich großen. Im Sommer siebenunddreißig.');
  note('Auf der zweiten Platte steht ein Mann mit verbundener Hand. An der gleichen Stelle lag 1937 unser Grabungsschnitt.');
 },'Der Projektor hat zwei Schächte. Im hinteren steht ein Rahmen schief.');
 hot('screen','Die Felswand',0,0,0,0,0,'Nähertreten',async()=>{
  if(!f.projector)return say('Die Mauer von Imotski. Links davon haben wir vier Wochen in der Sonne gehockt. Und eine Nacht im Regen.');
  await still('vision','22. März 1941','Glasplatte Nr. 2   ·   Ester Altarac');
  if(!roomActors.e)return say('Allein sieht mir der Mann noch ähnlicher.');
  if(!f.sawScreen){f.sawScreen=true;await say('Das weiße Stück Stoff am Ärmel, die Tasche mit der verkehrten Schnalle. Sogar der schiefe Kragen stimmt.','e|Den Kragen habe ich als Erstes erkannt.')}
 },'Esters Bilder sind immer ein wenig heller als die Erinnerung.','glass pair');
 if(!f.handTaken)hot('token','Bronzehand',0,0,0,0,0,'Nehmen',async()=>{
  take('hand');f.handTaken=true;applyChanges();note('Fund 17. Eine offene Hand, innen blank gerieben. Ester nannte sie damals „die Gastgeberin“.');
  await say('e|Wie viele Rinder hast du inzwischen mit deiner berühmten Viehmarke gebrandmarkt?','Das war eine vorläufige Deutung.','e|Sie steht jetzt auf sechs Ansichtskarten.','Nummer siebzehn. Auf dem Rücken ist noch deine Schrift.','e|Nur auf dem Rücken?');
  await say('Am Samstag war im Gelenk noch ein Stift.',...(f.stift?[]:['e|Und das hast du gleich gemerkt?','Beim Einpacken.']),'e|Und wer hatte sie in der Hand?','Mein alter Dozent. Einen Augenblick lang.','e|Für manche Leute ist das lang genug.');
 },'Vier Jahre später sind die Fingerspitzen immer noch heller als die Handfläche.');
 hot('table','Leuchttisch',0,0,0,0,0,'Benutzen',async k=>{
  if(f.exposed)return say('Fünf Nieten in einer Reihe. Die sechste habe ich geschlagen. Das sieht man selbst auf Glas.');
  if(k!=='pair'){
   if(k==='glass'||k==='old')return say('Eine Hälfte der Führung bleibt leer. Die Lupe hängt genau über der Naht.');
   return say('Mein Vorgänger hat das Gestell für zwei Gläser bauen lassen. Bezahlt hat er für eins.');
  }
  if(!f.corrected)return say('Ester hält den Finger auf meinen Namen.','e|Die Zeitschrift hat mich nach einem Beleg gefragt. Ich konnte ihnen nur die gedruckte Fassung schicken. Mit deinem Namen.','Die Freigabe von damals trägt meine Unterschrift. Die gilt noch.');
  sound('magic');wipe('flash');
  await still('vision','Zwei Aufnahmen  ·  Vier Jahre','Im unteren Bildrand decken sich die Felsen. Eine helle Kante ragt über die alte Mauer.');
  await damals()
 },'Zwei Führungen, eine Gelenklupe. Im Glas spiegelt sich ein sehr müder Mann.','pair glass old');
 hot('archive','Ins Fotoarchiv',0,0,0,0,0,'Gehen',()=>go('archive',87,-1),'Die Tür zum Fotoarchiv. Dahinter riecht es nach Staub und Fixierbad.');
 if(roomActors.e)npc('e',async k=>{
  if(f.exposed)return leaveMuseum();
  if(k==='proof')return say('e|Weißt du noch, was du gesagt hast? Der Setzer sei schuld.','Ich weiß.','e|Der Mann hat sich bei mir entschuldigt, Jakov.');
  if(k==='hand')return say('e|Ich habe sie einmal in die Hand genommen. Die Finger zeigen zum eigenen Körper.','Wer etwas abwehrt, dreht die Hand andersherum.','e|Genau das stand in meinem ersten Entwurf.');
  if(k==='glass'||k==='pair')return say('e|Du trägst die Tasche auf der falschen Schulter.','Nur wenn ich auf dem Heimweg bin.','e|Ich weiß.');
  return talk('e','museum.e','Du ziehst schon wieder an der Naht deiner Tasche.',()=>[
   ['david','Wie geht es David?',()=>say('e|Er ist siebzehn. Seit dem Herbst hat er ein Zimmer in Split. Direkt über einem Kino.','Und trotzdem saß er am Samstag auf dem Wagen?','e|Ich habe ihn darum gebeten. Er kennt jeden Schaffner bis hinunter zum Hafen. Die fünf kennen hier niemanden.','Was läuft in dem Kino?','e|Er hört es nur durch den Fußboden. Für eine Karte hat es noch nie gereicht.')],
   s.asked['museum.e.david']&&['schule','Warum wohnt er in Split?',school],
   f.folio&&['haggada','Im Archiv liegt die gedruckte Haggada.',chairs],
   f.vonWem&&['frage','Am Samstag hat einer gefragt, von wem die Aufnahme ist.',()=>say('e|Und?',...[['Ich habe gesagt, vom Institut.','e|Das Institut hat eine sehr ruhige Hand.'],['Ich habe gesagt, von der Grabung.','e|Die Grabung hat vier Stunden auf das Licht gewartet.'],['Ich habe gesagt, das steht nicht dabei.','e|Das stimmt sogar.']][f.vonWem-1],'Es waren noch zwölf Leute da.','e|Dann wissen es jetzt zwölf Leute falsch.')],
   ['danach','Was ist nach der Grabung passiert?',()=>{bereut('anruf');return say('e|Dein Aufsatz kam in einer schönen blauen Mappe. Meine Bilder darin sahen großartig aus.','Ich wollte dich damals anrufen.','e|Das Telefon hätte ich schlechter abbestellen können als die Zeitschrift.')}],
   ['ich','Warum ausgerechnet ich, Ester?',()=>say('e|Mit einem Bild von dir kann ich schlecht zur Polizei gehen. Und du warst der Einzige, der in dem Sommer die andere Seite der Mauer gesehen hat.','Zweiunddreißig Platten von einem Haufen Steine.','e|Dreiunddreißig. Eine von dir, schlafend.')]
  ])
 },'Sie hat den rechten Handschuh ausgezogen. So wartet sie auf gutes Licht.','hand glass old pair proof record')
}

async function correctCard(){
 if(f.corrected)return say('Zwei Zeilen in meiner Schrift. Für die falsche habe ich länger gebraucht.');
 const x=await ask('j','„Der Unterzeichnete berichtigt seine Angabe vom August 1937.“','Die erste Abschrift gehört Ester.','Ich schicke es gleich an die Redaktion.','Das ist eine dürftige Entschuldigung. Ich warte.');
 if(x===2)return say('Auf dem Briefbogen ist mehr Platz, als mir lieb ist.');
 f.apology=x?'press':'ester';f.corrected=true;bereut('karte');sound('write');drop('proof','record');
 note(x?'Ich habe die Berichtigung auf den Weg zur Redaktion gegeben. Hätte ich Ester fragen sollen?':'Die erste Abschrift der Berichtigung ist für Ester. Ihre Unterschrift gehört nur ihr.');
 await say('„Fotografie und Erstdeutung der Bronzehand durch Ester Altarac. Die Änderung der Druckfahne erfolgte ohne ihre Zustimmung.“','Es ist erstaunlich, wie leserlich ich schreiben kann, wenn es mir peinlich ist.')
}
function archive(){
 hot('exit','In den Vortragssaal',0,0,0,0,0,'Gehen',()=>go('museum',16,1),'Drüben fällt der Regen auf das Glasdach. Von hier klingt es wie Applaus.');
 hot('file','Fundkartei',0,0,0,0,0,'Nachschlagen',async k=>{
  if(f.corrected)return say('Unten stehen jetzt zwei Namen. Sieht aus, als wäre es immer so gedacht gewesen.');
  if(f.layers&&k==='proof')return correctCard();
  if(!f.handTaken)return say('Geordnet nach Fundnummern. Ich habe das System selbst vorgeschlagen. Das werde ich hier für mich behalten.');
  if(f.file)return say(...(f.layers?['Auf der Karte steht unter „Verantwortlich“ mein Name. Zum ersten Mal auf dieser Seite stimmt er.','Eine Berichtigung gehört genau hierher. Mit der Druckfahne daneben, sonst glaubt sie mir keiner.']:['Auf der Karte ist Platz für das Ausgabesiegel. Im Papier ist ein Abdruck wie von einer Blüte.']));
  f.file=true;take('record');sound('drawer');
  note('Aufnahme zu Fund 17. „Ausgabe durch die Restaurierung.“ In der Mappe kleben ein paar gelbe Krümel. Im Kasten lag außerdem ein Laufzettel. Dem Gartenbau fehlt der Stift vom Handrad.');
  await say('August siebenunddreißig. Drei Zelte, vierundzwanzig Dosen Sardinen und ein Fotografenhonorar von null Dinar.','„Ausgabe durch die Restaurierung.“ Der Direktor hat Papier immer mehr vertraut als den Leuten, die es ausfüllen.',
   'Dazwischen steckt ein Laufzettel. „Am Handrad fehlt der Stift. Gartenbau.“ Und in anderer Schrift darunter: „Nägel sind auch aus. Der Hausmeister.“');
 },'Im Buchrücken steckt ein alter Zettel. „Ausgabe C · Sichtvermerk L. Babić.“','hand proof record old pair');
 hot('pin','Gerahmte Aufnahme',0,0,0,0,0,'Anfassen',async k=>{
  if(!f.sorted){
   f.sorted=true;take('stopPin');sound('metal');
   note('Hinter dem Rahmen steckte ein Eisenstift mit einem Rest Goldbronze. Am Kopf steht „Gartenbau“.');
   return say('Der Rahmen hängt schief, weil hinten etwas dazwischensteckt.','„Gartenbau“. Schön, dass der Mann endlich ein Fach für seine Ersatzteile gefunden hat.')
  }
  if(k==='record')return say('Im Hintergrund hängt die erste Ausstellung. Ich sehe jetzt, wie Vater vor der Beschriftung steht. Seine Brille steckt in meiner Jackentasche.');
  return say('Die Aufnahme stand letztes Jahr auf dem Kopf im Jahresbericht. Das war die einzige Korrektur, die ich damals eingereicht habe.');
 },()=>f.sorted?'Ein grauer Umriss an der Wand. Die Sonne hat das ganze Zimmer bis auf dieses eine Rechteck ausgebleicht.':'Unter dem Rahmen steht ein eiserner Kopf hervor. Quer darüber ein Strich Goldbronze.','record stopPin');
 if(!f.unlocked)hot('cabinet','Plattenschrank',0,0,0,0,0,'Öffnen',async k=>{
  if(k!=='key'){sound('rattle');return say('Verschlossen. Neben dem C hat jemand eine kleine Blüte ins Holz geritzt.','Dieselbe Blüte wie auf Lejlas Ausgabesiegel. Ohne die Restaurierung bekomme ich hier keinen Schlüssel.');}
  sound('key');drop('key');f.unlocked=true;weg('freigabe','siegel');take('old');
  note('Die Platte von 1937 trägt zwei Etiketten übereinander. Auf dem oberen steht mein Name. Am Rand des unteren ein blauer Schnörkel.');
  await say('Vier Jahre in einem dunklen Schrank. Das Bild ist klarer als in meiner Erinnerung.','Mit Bleistift und Tusche beschriftet. Ich hatte auf der ganzen Reise nur einen roten Stift.');
 },'Drei Fächer. Zwei davon gähnen leer, am dritten hängt ein kleines Schloss.','key record disc');
 hot('folio','Zwei Folianten',0,0,0,0,0,'Aufschlagen',async()=>{
  sound('page');
  if(f.folio)return say('Die Familie sitzt noch am Tisch. Das Löschblatt lasse ich stecken.');
  f.folio=true;
  await say('„Die Haggadah von Sarajevo“. Ein Band Text, ein Band Tafeln.','Das Original liegt im Tresor der Direktion. Gesehen habe ich es ein einziges Mal, über die Schulter des Direktors.',
   'Auf einer Tafel sitzt eine Familie am gedeckten Tisch. Dazwischen steckt ein Löschblatt. „Decke Direktion. Tresor trocken. 4 Uhr.“ Lejlas Schrift.',
   'Vorn klemmt noch ein Leihzettel. „Zur Ansicht: Dr. K. Veit, Wien, 21. und 22. März.“','Am Samstag saß er in meinem Vortrag. Den Tag davor hat er also hier gesessen.')
 },'Wien 1898. Sie liegen hier vorn, weil sie in kein Regal passen.')
}
function garden(){
 hot('water',f.flow?'Festgestelltes Handrad':'Handrad am Brunnen',0,0,0,0,0,'Drehen',async k=>{
  if(f.disc)return say('Das Wasser läuft wieder. Bis der Gärtner kommt, bin ich über alle Berge.');
  if(f.flow)return say('Das Rad hält. Unter dem Gitter ist der Pegel schon fast bis auf den Boden gesunken.');
  if(k!=='stopPin'){
   const neu=!f.triedWheel&&!got('stopPin');sound('lever');f.triedWheel=true;
   if(neu)note('Das Handrad am Brunnen springt zurück. An der Nabe hängt eine leere Kette, der Stift dazu fehlt. '+(f.file?'Der Laufzettel darüber steckt im Archiv. Darunter steht, dass dem Hausmeister die Nägel ausgegangen sind.':'In diesem Haus gibt es über so etwas einen Zettel.'));
   return say(k==='hand'?'Die Finger sind zu dick für die Bohrung. Ich habe eben fünfhundert Jahre Patina aufs Spiel gesetzt.':'Nach einer halben Umdrehung liegen zwei Bohrungen genau übereinander. Sobald ich loslasse …','… springt das Rad zurück. An der Nabe baumelt eine leere Kette. Da hing einmal ein Stift.','Der Gärtner hat einen ausgesprochen kräftigen Händedruck. Jetzt weiß ich auch, warum.',...(neu?['Der zweite Stift, der mir in drei Tagen fehlt. Für den hier ist das Loch breit wie mein Daumen.']:[]))
  }
  f.flow=true;drop('stopPin');sound('water');applyChanges();
  note('Die Feder ist arretiert. Das Laub am Brunnenrand hat sich gesenkt. Etwas im Gitter fängt das Licht.');
  await say('Passt genau. Dieselbe Goldbronze unter dem Rost.','Ich schulde dem Gärtner eine Entschuldigung. Und dem Direktor einen Nagel.');
 },'Eisen unter frischer Goldbronze. Im Anstrich beschreibt der Kopf einer Speiche einen kurzen Bogen bis zu einem leeren Loch.','stopPin hand');
 if(!f.disc)hot('grate','Brunnengitter',0,0,0,0,0,'Hineingreifen',async k=>{
  if(!f.flow){
   f.wet=true;sound('water');note('Im Gitter unter dem Brunnen blinkt Messing. Solange das Wasser läuft, greife ich daneben.'+(f.lejla?' Gestern lag ein Stück darüber noch Lejlas Siegelstock.':''));
   return say('Mit jedem Schwall kommt das Messing bis an die Stäbe heran. Beim nächsten ist es schon wieder weg.','Solange das Wasser läuft, greife ich daneben. Abstellen lässt es sich wohl nur am Handrad.','Die rechte Manschette ist jetzt so sauber wie die linke. Fast.')
  }
  f.disc=true;f.flow=false;take('disc');sound('grate');applyChanges();
  note('Drei Bruchstücke aus Messing. Die Linien sind vertieft und spiegelverkehrt. Der Rand einer Rosette ist noch zu erkennen.');
  await say('Im Schlamm liegen drei Teile von ein und demselben Stück. Die Rückseite ist glatt. Vorne hat einer in Spiegelschrift gearbeitet.','Den Stift hänge ich an die Kette am Rad. Der Mann muss ja morgen wieder gießen.');
 },'Zwischen den Blättern glänzt etwas Goldenes. Um die Rinne hat sich ein Rand aus feinem gelbem Staub abgesetzt.','stopPin hand');
 hot('stecak','Relief am Stećak',0,0,0,0,0,'Abtasten',async k=>{
  if(!f.stone){
   f.stone=true;sound('stone');note('Eine offene Hand am Stećak im Garten. Auf der Innenseite ist noch ein zweiter Daumen zu erkennen.');
   return say('Das ist kein sechster Finger. Das ist der Daumen einer zweiten Hand.','Ester hat das damals schon auf acht Schritte gesehen. Ich hatte sogar ein Maßband dabei.');
  }
  if(k!=='hand')return say('Seit dem Regen sehe ich sogar die kleine Falte am Ballen.','Unter der großen Hand schauen Ring und kleiner Finger der zweiten hervor. Die beiden sind eingeschlagen.');
  if(f.steinhand)return say('Fast dieselbe Geste. Nur am Handgelenk fehlt der Bronze etwas.');
  const r=await stelleHand({titel:'Zwei Hände im Stein',text:'Von der zweiten Hand sieht man zwei eingeschlagene Finger, Ring und kleinen. Der Platz daneben ist frei.',ein:'Anlegen',pruefe:finger=>haltlos([0,0,0,1,1],finger)});
  if(!r)return say('Vielleicht doch erst ansehen und dann anfassen.');
  f.steinhand=true;weg('stein','bronze');sound('stone');
  note('Mit eingeschlagenem Ring- und kleinem Finger passt die Bronze in die Hand am Stećak. Der Stein gibt nicht die Hand. Er nimmt sie.');
  return say('Sie passt. Als hätte jemand dafür Maß genommen.','Der Stein grüßt gar nicht. Er hält eine Hand fest.')
 },()=>f.stone?'Eine offene Hand, darin der Daumen einer zweiten. Ring und kleiner Finger sind eingeschlagen.':'Die gehobene Hand sieht von vorn wie ein Gruß aus. An der Seite liegen noch zwei flachere Linien.','hand')
}
/* Ester wartet nicht. Sobald die Fundnummer feststeht, geht sie in die Restaurierung und
   sucht in Lejlas Ausgabebüchern ihre eigene Unterschrift. Sie bleibt dort, bis die Platte
   freigegeben ist: über Lejlas Siegel oder weil Jakov ihr die Wahrheit gesagt hat. */
const esterInLab=()=>!!f.file&&(f.toldEarly?!f.layers:!f.keyGiven),imAusgabebuch=()=>s?.room==='lab'&&esterInLab()&&!f.toldEarly;
async function museumArrival(){
 if(f.eBook||!esterInLab()||!roomActors.e)return;
 f.eBook=true;const hall=s.room==='museum';
 if(hall&&settings.motion&&pxX(s.x)<220){await walkTo([330,372],99);mode='busy'}   // macht ihr die Tür frei
 if(hall)await say('Ich brauche die Platte von siebenunddreißig. Damals war ich wirklich dort.','e|Und dann?','Dann sieht man, was auf deiner neuen nicht stimmt. Dazu fehlt mir nur das Siegel der Restaurierung.','e|Und ich warte hier, bis du es gefunden hast?','Hier ist es am wärmsten.');
 else await say('Ester? Ich dachte, du wartest oben.','e|Oben gibt es nur Stühle.','Ich suche die Platte von siebenunddreißig. Damals war ich wirklich dort.');
 await say('e|Lejla hat die Ausgabebücher. Als ich die Platte damals abgegeben habe, habe ich unterschrieben.','Auf der Mappe steht, wer sie aufgenommen hat.','e|Auf der Mappe steht dein Name. Du hast gesagt, das war der Setzer.',hall?'e|Ich sehe lieber im Buch nach. Ich fange bei August an.':'e|Ich sehe lieber im Buch nach. Ich bin bei Band drei.');
 note('Ester sucht in der Restaurierung nach ihrer Unterschrift. Sie hat die Platte von 1937 selbst abgegeben. Ich brauche sie auch. Es ist dieselbe Mauer, und damals war ich wirklich dort.');
 if(hall)await esterAb()
}
async function ledger(){
 if(!f.entry){
  f.entry=true;sound('page');
  note('Im Ausgabebuch steht Ester. Sie hat die Platte am 12. September 1937 eingestellt. Auf der Mappe stehe ich. Solange sich beides widerspricht, gibt Lejla nur gegen Siegel aus.');
  await say('e|Zwölfter September siebenunddreißig. „Eine Glasplatte, Imotski. Aufnahme E. Altarac.“ Und darunter ich.','Auf der Mappe steht „Fotografie J. Soldo“.','l|Das Buch sagt so, die Mappe sagt so. Für solche Fälle haben wir das Siegel. Oder jemanden, der mir sagt, was davon stimmt.',
   'Ich brauche die Platte heute, Lejla. Auf Esters neuer stehe ich am Samstag am See.','l|Am Samstag warst du hier. Ich habe hinter dir abgesperrt.','Auf dem Glas bin ich trotzdem. Erst neben der alten sieht man, was daran nicht stimmt.','l|Dann sollte auf der alten wenigstens der Name stimmen.');
  note('Ich brauche die Platte von 1937, um zu zeigen, dass ich am Samstag nicht am See war. Solange Buch und Mappe verschiedene Namen nennen, beweist sie gar nichts.')
 }else await say(f.setter?'e|Band drei liegt noch offen. Der Setzer war nicht hier.':'e|Band drei liegt noch offen.');
 const a=await ask('l','Fürs Buch, Jakov. Wie kommt dein Name auf ihre Mappe?','Ich habe ihren gestrichen und meinen hingeschrieben.',...(f.setter?[]:['Der Setzer muss sich verlesen haben.']),'Ich suche lieber das Siegel.');
 if(a===0){
  f.toldEarly=f.unlocked=true;weg('freigabe','ester');bereut('buch');
  await say('e|Das weiß ich seit dem fünften Tag.','Warum hast du nie etwas gesagt?','e|Weil ich es von dir hören wollte.','Es ist ein schlechter Zeitpunkt. Ich brauche gerade deine Unterschrift.','e|Vier Jahre lang hast du sie nicht gebraucht. Da kam auch nichts.','l|Wer eingestellt hat, darf herausnehmen. Dafür braucht es kein Siegel. Nur dieselbe Hand.');
  sound('write');await say('Ester schreibt ihren Namen unter ihren Namen. Dann geht sie mit Lejlas Schlüssel hinaus und lässt die Tür offen.');
  const a=roomActors.e,platz=wo(a),tuer=ausgang.lab();if(settings.motion){mode='busy';await geht(a,tuer)}
  wipe();sound('key');await geht(a,platz,{von:tuer});await esterGibt();take('old');
  note('Ich habe Ester gesagt, wer ihren Namen gestrichen hat. Danach genügte ihre Unterschrift. Die Platte von 1937 trägt zwei Etiketten übereinander. Auf dem oberen steht mein Name. Am Rand des unteren ein blauer Schnörkel.');
  await say('e|Schrank C klemmt immer noch. Hier. Meine Platte.','Zwei Etiketten übereinander. Das obere ist von mir. Ich hatte auf der ganzen Reise nur einen roten Stift.');
 }else if(a===1&&!f.setter){
  f.setter=true;note('Ich habe noch einmal den Setzer vorgeschoben. Ester hat das Buch nicht zugeklappt.');
  await say('e|Der Setzer.','l|Dann bleibt es beim Siegel. Einem Setzer kann ich nichts aushändigen.','e|Such dein Siegel, Jakov.')
 }else await say('e|Such es. Das Buch bleibt offen.');
 return ENDE
}
async function castSeal(){
 f.lejla=true;
 if(!f.file){await say('l|Mein Siegelstock. Was davon übrig ist. Für ein letztes Siegel würde es noch reichen.','Dann nehme ich das.','l|Ein Siegel ohne Akte hat beim Direktor denselben Wert wie mein Verlobungsring.','Seit wann bist du verlobt?','l|Siehst du.');return ENDE}
 drop('disc');sound('metal');
 if(f.unlocked){await say('l|Mein Siegelstock. Was davon übrig ist.','Für die Platte brauche ich ihn nicht mehr.','l|Aber ich. Ein neuer steht erst für 1948 im Haushalt. Bis dahin siegle ich vorsichtig.');return ENDE}
 await say('l|Mein Siegelstock. Was davon übrig ist.','Reicht es noch für ein Siegel?','l|Für eines. Gib her. Und atme nicht.');
 f.keyGiven=true;drop('record');take('key');wipe();sound('stamp');
 note('Lejla hat mit den drei Bruchstücken noch ein einziges Mal gesiegelt. Eine Rosette mit einem schiefen Blatt, in der Mitte ein C. Dafür habe ich den Schlüssel zu Schrank C. Im Ausgabebuch steht über meinem Namen der von Ester.');
 await say('Drei Stücke nacheinander in warmes Wachs. Es wird eine Rosette daraus. Ein Blütenblatt steht schief, in der Mitte ein C.','l|Schief, aber echt. Die Mappe bleibt hier, bis sie trocken ist. Schrank C. Unterschreib im Ausgabebuch.',
  'e|Die Zeile darüber ist von mir. '+(f.setter?'Der Setzer hat sie nicht geschrieben.':'Zwölfter September siebenunddreißig.'),'Ich weiß.','e|Bring erst die Platte. Dann reden wir. Ich bin oben beim Leuchttisch.');
 await esterAb();return ENDE
}
function workshop(){
 if(roomActors.e)npc('e',async k=>{
  if(k==='record'&&!f.toldEarly)return ledger();
  if(k==='disc')return say('e|Das ist Lejlas. Ich fotografiere so etwas nur.');
  if(k==='old')return say('e|Halt sie unter die Lampe. Von der Seite. Unter deinem Zettel klebt noch einer.');
  if(k==='hand')return say('e|Leg sie neben die aus Gips.','Die beiden sehen gleich aus.','e|Die eine hat nie jemand angefasst.');
  return talk('e','lab.e','Nicht anlehnen. Band vier ist noch nass.',()=>[
   !f.toldEarly&&['fund','Steht dein Name im Buch?',ledger],
   f.toldEarly&&['zettel','Was steht unter meinem Zettel?',()=>say('e|Das weißt du.','Ich will es trotzdem lesen.','e|Dann nimm die Lampe. Von der Seite.')],
   f.folio&&['haggada','Im Archiv liegt die gedruckte Haggada.',chairs],
   ['baende','Fünf Bände für vier Jahre?',()=>say('e|Drei davon sind Bleistifte. Jeder einzeln ausgegeben.','Und zurückgegeben?','e|Bisher keiner.')],
   ['nacht','Seit wann bist du hier unten?',()=>say('e|Seit Mitternacht. Lejla hat mir ihren Stuhl gegeben und mir gezeigt, wo die Eimer stehen.','Du hättest mich anrufen können.','e|Um drei Uhr früh, nach vier Jahren?','Ich war wach.','e|Ich auch. Das ist noch kein Grund zum Telefonieren.')]
  ])
 },'Sie liest mit dem Finger auf der Zeile. So hat sie früher auch meine Texte gelesen.','record disc old hand');
 npc('l',async k=>{
  if(k==='disc')return castSeal();
  if(k==='old'||k==='proof')return say('l|Die blaue Tusche habe ich für Ester angerührt. Der Fleck da unten ist von mir. Sie hat mir an dem Tag vom Antrag eines gewissen Studenten erzählt.','Auf ein Stipendium.','l|Das hat sie hinterher auch behauptet.',...(roomActors.e?['e|Ich sitze hier, Lejla.']:[]));
  if(!f.lejla){
   f.lejla=true;note('Lejla vermisst ihren Siegelstock. Gestern lag er am Rand des Hofbrunnens. Heute war dort nur noch gelber Staub. Was das Wasser mitnimmt, muss durch das Gitter. Oder es bleibt darin hängen.');
   await say('l|Wenn du zum Direktor willst, sein Büro ist jetzt im kleinen Lesesaal.','Schon wieder ein Umzug?','l|Die Decke ist auf seinen Schreibtisch gefallen. Laut Protokoll war er noch da.');
   await say('l|Und falls du mit Akten kommst, ich kann dir heute keine einzige Mappe siegeln. Gestern lag der Siegelstock noch auf dem Brunnenrand.','Und dann kam das Gewitter.','l|Heute liegt dort gelber Staub. Das Wasser nimmt mit, was durch das Gitter passt.','Und was nicht hindurchpasst?','l|Nachgesehen habe ich nicht. Um drei Uhr früh stand ich hier mit zwei Eimern. Der Direktor nennt das Dach übrigens immer noch „fast dicht“.');
  }
  if(k==='record')return say('l|Mein Name, mein Datum. Und hier fehlt die Rosette. Die mit dem kleinen abgebrochenen Blatt.','Der Direktor bemerkt so etwas?','l|Er hat den Schaden damals selbst angerichtet.');
  return talk('l','lab.l','Du siehst aus, als wolltest du etwas von mir.',()=>[
   got('disc')&&['scherben','Im Brunnen lagen drei Stücke Messing.',castSeal],
   f.folio&&['tresor','Du hast heute Nacht nach dem Tresor gesehen.',()=>say('l|Die Decke liegt auf dem Schreibtisch. Der Tresor steht daneben und tut, als ginge ihn das nichts an.','Hast du hineingesehen?',
    'l|Dafür bräuchte ich den Schlüssel. Ich habe die Hand drangelegt. Rundherum, unten auch. Trocken.','Um drei Uhr früh?','l|Um vier. Um drei habe ich noch gedacht, es ist nur das Dach.')],
   s.asked['lab.l.tresor']&&['adresse','Und wenn jemand danach fragt?',()=>say('l|In Wien haben sie ein dickes Buch darüber gedruckt. Mit Tafeln. Die wissen dort besser als wir, was hier liegt.','Das war achtzehnhundertachtundneunzig.',
    'l|Bücher laufen nicht ab.','Es liegt im Tresor, Lejla.','l|Ein Tresor ist kein Versteck. Ein Tresor ist eine Adresse.','Und wer entscheidet das?',
    'l|Nicht die Restaurierung. Ich weiß nur, wo es im Haus trocken ist. Falls mich einer fragt, der etwas entscheidet.',
    ...(roomActors.e?['e|Meine Großmutter wollte es einmal sehen. Sie hat sich in die Eingangshalle gesetzt und gesagt, sie wartet.','l|Und?','e|Um fünf wurde geschlossen.']:[]))],
   ['imotski','Ich suche die Aufnahmen von Imotski.',()=>say('l|Dein Jahrhundertfund. Es hat mich immer gewundert, dass der Herr Doktor so gut fotografiert.','Den Herrn Doktor auch.',...(roomActors.e?['e|Mich nicht.']:[]))],
   roomActors.e?['band','Wie weit ist Ester?',()=>say('l|Fünfte Tasse Kaffee, dritter Band. Sie hat mir unterwegs zwei Rechenfehler gezeigt.','Schlimme?','l|Einer war vom Direktor. Den lassen wir.')]
    :['ester','Hat Ester dich schon besucht?',()=>say('l|Sie hat hier auf dich gewartet. Vier Tassen Kaffee lang.','Hat sie etwas gesagt?','l|Ab der dritten Tasse ziemlich viel.')],
   f.keyGiven&&['gast','Stehe ich jetzt auch in deinem Buch?',()=>say('l|Als „auswärtiger Gast“. Das war die einzige Spalte, in der du keinen Vorgesetzten brauchst.')],
   ['siegel','Was hatte das Siegel am Brunnen zu suchen?',()=>say('l|Ich habe den roten Siegellack abgekocht. Siehst du den Fleck da? Unser einziges Waschbecken fehlt.','Eingestürzt?','l|In der Direktion. Für die neue Espressomaschine.')],
   ['schwester','Wie geht es deiner Schwester?',()=>say('l|Sie studiert jetzt in Zagreb. Hat schon dreimal geschrieben, dass sie mich vermisst.','Das freut mich.','l|Am Monatsende. Jedes Mal am Monatsende.')],
   ['haar','Du hast da etwas im Haar.',()=>say('l|Kalk. Neuerdings übernehmen wir hier auch die Restaurierung der Restauratorin.','Dazu ein Glas Regenwasser, bitte.','l|Mit oder ohne Putz?','Ohne, ich muss nachher noch lächeln.')]
  ])
 },'Am Ärmel klebt ein Stückchen Blattgold. Das ist vermutlich ihre letzte Gehaltserhöhung.','disc record old proof');
 hot('bench','Formtisch',0,0,0,0,0,'Anfassen',async k=>{
  if(k==='disc')return castSeal();
  if(k==='hand')return say('l|Der Abguss daneben ist von siebenunddreißig. Er hat seitdem keinen einzigen Aufsatz veröffentlicht.');
  sound('cloth');
  if(f.ring)return say('Das Wachs ist immer noch warm. Lejla sieht mir auf die Finger.');
  f.ring=true;return say('Unter der Gipsform liegt ein Rest Bienenwachs. Sogar der Abdruck von Lejlas Ehering ist zu erkennen.','l|Das ist eine Unterlegscheibe.','Ich werde nie wieder eine Auskunft über dich erteilen.');
 },'Eine hölzerne Gussform, eine Hand aus Gips und ein Topf warmes Bienenwachs. Damit gießt Lejla ihre Siegel.','disc hand');
 hot('lamp','Streiflichtlampe',0,0,0,0,0,'Einschalten',async k=>{
  sound('switch');
  if(f.layers)return say('Die Schrift ist wieder unsichtbar, sobald ich das Glas kippe. Meine Unterschrift darunter leider nicht.');
  if(k!=='old')return say(k==='glass'?'Unbeschriftet. Nur der kleine Kratzer vom Wechselrahmen.':'Das flache Licht macht aus jedem Strich im Papier einen Gebirgszug. Selbst hier, wo der Text längst ausradiert ist.');
  f.layers=true;take('proof');note('Unter meinem Etikett stand „Aufnahme und Deutung E. Altarac“. Auf der alten Druckfahne habe ich beide Angaben gestrichen.');
  const beide=!!roomActors.e;
  await say('Unter meinem Zettel steht noch einer. „Ester Altarac. Ein Beschlag, den zwei Hände fassen.“','l|Hier ist der Durchschlag der Druckfahne. Auf der Rückseite habe ich ein Rezept für Quittengelee.',...(beide?['e|Der Strich ist gerader, als ich dachte.','Ich habe ein Lineal genommen.','e|Ich gehe vor zum Leuchttisch. Hier unten ist mir das Licht zu genau.']:['Der rote Strich ist von mir. Ich habe behauptet, der Setzer hätte ihren Namen vergessen.','l|Ich weiß. Seitdem bewahre ich Rezepte auf.']));
  if(beide)await esterAb()
 },'Das Licht streift fast waagerecht über die Arbeitsfläche. Jede Unebenheit wirft einen langen Schatten.','old glass record proof')
}
async function leaveMuseum(){
 const a=await ask('e',f.waited?'Und? Wessen Wagen ist es?':'Niko hat dir das Studium bezahlt. Wie viel von deiner Antwort hast du ihm schon versprochen?',
 'Der Lastwagen gehört Niko. Den Kotflügel kenne ich.','Ich habe Angst, was ich über ihn erfahren werde.','Gib mir noch einen Moment.');
 if(a===2){f.waited=true;return say('e|Ich bin hier, Jakov.')}
 if(a===1)await say('e|Ich auch.','Es ist Nikos Wagen. In Mostar haben wir ihn zusammen repariert.');
 bereut('abschied');
 const papier=f.apology==='ester'?'Die Berichtigung liegt hier. Du entscheidest, ob sie so hinausgeht.':'Die Berichtigung liegt schon im Postkorb. Sie geht mit der ersten Leerung hinaus.';
 if(f.toldEarly)await say('Es gibt noch eine zweite Sache.','e|Den Strich hast du unten schon gestanden. Vor einer Zeugin.','Jetzt steht es auch auf Papier.',papier);
 else await say('Es gibt noch eine zweite Sache. Ich habe deinen Namen damals selbst gestrichen. Der Setzer hatte damit nichts zu tun.',papier,...(f.setter?['e|Vorhin war es noch der Setzer.','Vorhin war ich noch zu feige.']:[]),'e|Ich habe die Geschichte mit dem Setzer geglaubt. Vier ganze Tage lang.');
 if(f.apology==='ester')await say('e|Da fehlt noch etwas.','Sag es.','e|Mein Honorar. Ich schicke denen eine Rechnung. Vier Jahre Zinsen.');
 else await say('e|Und wer hat jetzt wieder für mich unterschrieben?','Nur ich. Für mich. Deinen Teil musst du selbst schreiben.','e|Das werde ich.');
 if(f.stone)await say('Auf dem Stein im Garten liegt ein zweiter Daumen an der Hand. Genau wie auf deiner Zeichnung.','e|Du hast damals meinen Daumen für einen Messfehler gehalten.','Es war kein besonders guter Sommer für meine Messungen.');
 if(!s.asked['museum.e.schule']){s.asked['museum.e.schule']=1;await say('e|Du hast nicht gefragt, warum er in Split wohnt.');await school()}
 await say('Hast du in Split auch ein Bett für dich bestellt?','e|Ich habe sechs bestellt.','Du wärst die Siebte.','e|Ich wohne hier, Jakov.');
 await say('e|Nach der Rückfahrt lag die Kassette eine Nacht bei Rahela. Am nächsten Tag war der Knoten anders.','Jemand könnte das Glas ausgetauscht haben.','e|Rahela hat eben angerufen. Vor ihrer Tür lag etwas von David. Am Telefon wollte sie es mir nicht beschreiben.','Und wenn das Gesicht doch mir gehört?','e|Dann hätte ich zu der Hand noch eine Frage.');
 note('Der Wagen gehört Niko. Wer ihn gefahren hat, weiß ich nicht. Die Kassette lag in Rahelas Kaffeehaus. Der Knoten war danach ein anderer.');
 await startChapter(2)
}


