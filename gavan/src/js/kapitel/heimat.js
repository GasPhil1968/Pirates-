'use strict';
Object.assign(inventory,{
 loaf:[34,'Warmer Laib','Die Kruste knistert noch. Ein kleineres Stück wurde für einen Gast angeschnitten.'],
 slice:[35,'Brotkante','Die erste Scheibe ist bei uns für den Gast. Die zweite hat Niko selten abgewartet.'],
 linen:[36,'Küchentuch','Zwei rote Streifen, mit blauer Wolle ausgebessert. Das Leinen hängt schwer in der Hand.'],
 parcel:[37,'Wegzehrung','Katas Brot im gestreiften Tuch. Es duftet nach Kümmel und Buchenrauch.'],
 padded:[13,'Haken im Tuch','Das Leinen sitzt doppelt um den heißen Griff. Ich spüre gerade noch, wie es darin knackt.'],
 sketch:[5,'Kontaktbild','Auf der Rückseite des Familienbildes. Ein Lastenschacht, die Hofmauer, ein kleiner Stall. Der linke Rand ist eingerissen.'],
 plan:[12,'Skizze im Brief','An drei Seiten Linien, am Rand eine gefiederte Kralle. Die dünnen Striche enden mitten auf dem Blatt.'],
 pin:[42,'Achsstift','Roter Staub in der Kerbe. Am Rand glänzt Fett.'],
 button:[38,'Mantelknopf','Ein Anker, darunter die Buchstaben D und W. Auf der Rückseite eine hohe, sehr feste Öse.'],
 fixedHand:[39,'Hand mit Öse','Der Anker verdeckt das Loch in der Bronze. Jetzt ist die Hand am Gelenk wieder beweglich.']
});
async function homeStart(){
 s.bag=['hand','photo','mail'];
 note('1. April. In der Stube von Roško Polje ist für zwei gedeckt. Auf der Bank liegen sechs nasse Mäntel. Der kleinste hat einen leeren Ärmel.');
 await say('m|Da ist die Fußmatte.','Auch dir einen schönen guten Abend.','m|Von den Schuhen sehe ich wenigstens, wo sie gewesen sind. Du schreibst ja nie.','e|Meine sind noch sauber, Frau Soldo.','m|Ester! Du hast uns den Kleinen zurückgebracht.','Der Kleine hat inzwischen promoviert.','m|Dann geht das mit den Schuhen ja schon allein.');
 await say('Wir sind wegen Dora hier.','m|Dora hat sich immer ordentlich die Füße abgetreten.','Und David?','m|Ich habe den ganzen Tag am Herd gestanden. Ich will jetzt eine Weile sitzen.');
}
function homeQuestion(){
 if(s.ch===4){
  const guest='Warum schweigt Mama über ihre Gäste?',road='Wo ist Dora untergekommen?',book='Was vertraute Dora meiner Mutter an?';
  if(!f.hLetter)return [guest,'Zeig Kata Doras Brief aus der Pension.','In Split hat mich jemand bei meinem alten Spitznamen genannt.'];
  if(!f.hShared&&!got('slice'))return [guest,'Nimm die erste Scheibe vom Laib auf dem Küchentisch.','Bei einem Gast gelten für meine Mutter andere Regeln als für ihre Söhne.'];
  if(!f.hShared)return [guest,'Reiche Ester die Brotkante aus der Tasche.','Es ist unhöflich, selbst zu essen, solange der Gast noch nichts bekommen hat.'];
  if(!f.tale)return [guest,'Sprich mit Kata über die Nacht, in der Gavans Hof versank.','Sie hat zugehört, als wir das Brot geteilt haben.'];
  if(!got('sketch')&&!f.mapped)return [road,'Dreh das Familienbild an der Wand um.','Bei uns hat Vater für jedes Bild auch die Rückseite des Rahmens bezahlt.'];
  if(!f.mapped)return [road,'Kombiniere das Kontaktbild mit der Skizze im Brief oder zeige Ester das Kontaktbild.','Der Rand der alten Aufnahme hört mitten im Gebäude auf.'];
  if(!got('hook')&&!got('padded'))return [book,'Nimm den langen Ofenhaken am Kamin.','Das Fach unter den Äpfeln hat eine tiefe Öse.'];
  if(!got('ledger')&&got('parcel'))return [book,'Kombiniere die Wegzehrung mit dem Ofenhaken.','Was hält die Wärme im Brot?'];
  if(!got('ledger')&&!got('linen')&&!got('padded'))return [book,'Nimm das gestreifte Tuch am vorderen Ende des Tischs.','Die Wärme läuft am ganzen Eisen entlang.'];
  if(!got('ledger')&&!got('padded'))return [book,'Kombiniere das Küchentuch mit dem Ofenhaken.','Womit holt Kata heiße Bleche heraus?'];
  if(!got('ledger'))return [book,'Benutze den in Leinen gewickelten Haken mit dem Ofen.','Das Fach sitzt unterhalb der Flammen.'];
  if(!got('parcel'))return ['Was kommt mit auf den Zavelim?',got('loaf')?'Kombiniere den Laib mit dem Küchentuch in der Tasche.':'Nimm das restliche Brot vom Tisch und wickle es in das Küchentuch.','Die Menschen im Versteck haben seit zwei Tagen nichts Warmes gehabt.'];
  return ['Wie lange bleibt uns noch?','Verlasse das Wirtshaus durch die Tür.','Vor dem Morgen können wir ein gutes Stück des Weges zurücklegen.'];
 }
 if(s.room==='threshold')return ['Wem öffne ich die Tür?',null,'Hier gibt es keine richtige Antwort. Beide Entscheidungen haben Folgen.'];
 if(s.room==='ruin'){
  if(!f.dora)return ['Wer ist noch unter der Mauer?','Klopfe am verschütteten Eingang.','Die Antwort kann nur aus dem Inneren kommen.'];
  if(f.rig)return ['Wer bleibt oben?','Sprich mit Ester über den Abstieg.','Einer muss für die Menschen unten erreichbar sein.'];
  if(!f.deal)return ['Was ist Veit sein guter Name wert?','Sprich mit Veit. Du kannst sein Angebot ohne Nachteil für die Rettung ablehnen.','Seine Maschine läuft schon seit einer Stunde. Er wartet auf etwas.'];
  if(!got('pin'))return ['Was hat die alte Winde aufgehalten?','Benutze Katas Ofenhaken an der Steinsäule.','Im Loch der Säule liegt etwas mit einem eisernen Kopf.'];
  return ['Kann die alte Winde sechs Menschen tragen?','Setze den Achsstift an der Seilwinde ein.','Die Sperrklinke schwingt frei und die Achse fehlt.'];
 }
 if(!f.anchor)return ['Was hält mich über dem Abgrund?','Benutze das Sicherungsseil am Eisenring am Rand des Sees.','An diesem Ring haben die Bergleute ihr Gewicht der Wand anvertraut.'];
 if(!f.sign)return ['Hört mich noch jemand?','Rufe an der Türfuge nach Dora.','Unter dem Holz weht kalte Luft hindurch.'];
 if(!f.fed)return ['Wer wartet hinter der Tür?','Reiche die Wegzehrung durch die Fuge.','Gavans Geschichte begann mit einer Bitte um Brot.'];
 if(!got('fixedHand'))return ['Was fehlt am Gelenk?','Kombiniere Doras Mantelknopf und die Bronzehand.','Ein glatter Kopf auf der einen Seite und eine Öse auf der anderen.'];
 return ['Was sah Ester auf ihrer Platte?','Verwende die reparierte Hand am Beschlag der Tür.','Eine Hand auf jeder Seite der Schwelle.'];
}
function homeCombine(a,b){
 const both=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
 if(both('loaf','linen')){
  if(!got('ledger'))return wrapEarly();
  drop(a,b);take('parcel');sound('cloth');return say('Zwei Ecken über Kreuz, die anderen beiden verknotet. Auf dem Schulweg konnte ich das mit geschlossenen Augen.','m|Und auf dem Heimweg mit vollem Mund.');
 }
 if(both('hook','parcel')&&s.ch===4&&!got('ledger')){drop('parcel','hook');take('loaf');take('padded');sound('cloth');return say('Der Laib kann einen Augenblick ohne Decke auskommen.');}
 if(both('linen','hook')){
  if(got('ledger'))return say('Der Griff ist wieder kalt. Meine Haut übrigens auch.');
  drop(a,b);take('padded');sound('cloth');return say('Die rote Naht kommt nach außen. Der letzte schwarze Streifen in diesem Tuch hat mir eine Woche Stubenarrest eingebracht.');
 }
 if(both('sketch','plan'))return mapDiscovery(false);
 if(both('button','hand')){
  drop(a,b);take('fixedHand');sound('fit');
  return say('Die Öse ragt durch das Loch im Handgelenk. Zum ersten Mal kann ich die Finger einklappen.','d|Sie wissen, dass ich diese Knöpfe in Wien habe anfertigen lassen?','Wenn es klappt, bezahle ich Ihnen einen neuen.','d|Ich notiere das unter der Miete.');
 }
 if(both('photo','hand'))return say('Als hätte der Mann auf dem Foto die Finger um etwas geschlossen. Was immer es ist, seine Hand verdeckt es.');
 if(both('hook','pin'))return say('Das Eisen am Haken hat schon eine ordentliche Scharte. Einmal im Leben ist mir das Werkzeug lieber als der Fund.');
 if(both('parcel','hand'))return say('Die Kruste sieht noch genau aus wie zu Hause. Meine Finger hinterlassen kleine dunkle Spuren darin.');
}
async function wrapEarly(){
 drop('loaf','linen');take('parcel');sound('cloth');
 await say('Ein Päckchen wie früher. Ich muss unwillkürlich nachsehen, ob der Knoten fest sitzt.','m|Bei dir war er immer fest. Niko hat alles fallen lassen, damit der Hund auch etwas abkriegt.')
}
async function mapDiscovery(ester){
 if(f.mapped)return say('Die kleine Wand ist tatsächlich ein Hühnerstall. Wir haben einmal acht Tage daran gegraben.');
 f.mapped=true;drop('sketch','plan');
 await say(ester?'e|Das Negativ kenne ich. Beim Entwickeln ist der linke Rand abgesprungen.':'Wenn ich die Skizze bis an den Bildrand schiebe, geht der Fries auf dem Foto weiter.','Die Kralle ist eine Wetterfahne. Unser römischer Wachtturm …','e|… war der Hühnerstall.','m|Euer Professor hat jeden Morgen drei Eier von dort gegessen. Worüber hat er eigentlich sein Buch geschrieben?','Über die römische Versorgungslinie.');
 note('Das Versteck liegt unter dem alten Hühnerstall oberhalb des Roten Sees. Bei der Grabung haben wir das Gebäude für einen Wachtturm gehalten.');
 if(f.stone)await say('Am Schacht war dieselbe Hand wie auf dem Stein im Garten.','e|Diesmal sehe ich mir zuerst die andere Seite an.');
}
async function tale(){
 if(f.tale)return;
 f.tale=true;take('plan');drop('mail');sound('paper');
 await say('m|Als dein Vater zum ersten Mal hier saß, hat er mir die erste Scheibe über den Tisch geschoben. Er hatte selber seit gestern nichts gegessen.','Das hat Großmutter ihm hoch angerechnet.','m|Die hat ihn gleich den ganzen Hof umgraben lassen.');
 const a=await ask('m','Weißt du noch, was die Frau des reichen Gavan dem Bettler vor der Tür gegeben hat?','Ich weiß noch, dass du an der Stelle immer deinen Schuh ausgezogen hast.','Ester kennt die Geschichte aus deiner Küche.','Ich wollte immer wissen, wer das Brot gebacken hat.');
 if(a===0)await say('m|Weil du mit vier Jahren nur hingesehen hast, wenn ich etwas nach dir warf.');
 if(a===1)await say('e|Ich habe David die Geschichte erzählt. Er wollte wissen, ob die Hühner schwimmen konnten.','m|Der Junge hat wenigstens zugehört.');
 if(a===2)await say('m|Ein Mädchen, das den ganzen Tag vor dem Ofen stand. Von dem Mädchen weiß keiner mehr, wie es hieß.');
 await say('m|Eine Kruste. Die Gavanica legte sie auf die Schuhspitze und trat sie dem Bettler vor die Füße. Und der Bettler war Christus.','m|Der Knecht hat sich mit ihm hingesetzt und sein eigenes Brot geteilt. Als die Höfe im Wasser versanken, kam der Knecht davon.','Und zurück blieben die beiden Seen.','m|Und der Hühnerstall. Das hat mir damals kein einziger von euren feinen Herren geglaubt.');
 await say('m|Dora kam mit fünf anderen in der Nacht. David hat mir geholfen, den Herd auszukehren. Seitdem riechen meine Dörräpfel nach seiner Haarpomade.','Wo sind sie jetzt?','m|Unter dem Stall. Am Hang. Ich bringe ihnen Brot, sobald es dunkel ist.','e|Ist David verletzt?','m|Der Fuß ist dick. Lügen kann er noch ganz ausgezeichnet.');
 await say('Auf der Innenseite von Doras Brief ist eine Bleistiftskizze.','m|Dein Bruder hat mich auch schon gefragt, ob sie mir etwas dagelassen hat. Sogar den Apfelduft hat er bemerkt.','Was hast du ihm gesagt?','m|Dass ich im April gewöhnlich Äpfel dörre. Und er hat mir geglaubt.');
 note('Kata versorgt die sechs im Versteck. Dora hat im Brief den halben Hof skizziert. Niko ist auf der Suche nach etwas, das sie hierließ.');
 if(got('ledger'))await say('Er ist wegen des Fahrtenbuchs gekommen.','m|Das wollte ich lieber von dir hören.');
}
async function shareBread(){
 if(f.hShared)return say('e|Die letzte Scheibe habe ich für David eingesteckt.');
 f.hShared=true;drop('slice');sound('bread');note('Ester hat die Kante geteilt. Mama hat hingesehen, als wäre das die Antwort auf eine Frage.');
 await say('Die erste Scheibe. Für den Gast.','e|Dann bist du hier wohl der zweite Gast.','Für den ist bei uns die Hälfte vom ersten Stück.','m|So. Das habt ihr also beide behalten.');
}
async function kitchenLetter(){
 if(f.hLetter)return say('m|„Der Kleine.“ Es war immer ein Fest, wenn du in Wien versucht hast, Dora zu siezen.');
 f.hLetter=true;
 await say('Ihre Schrift. Der Stempel ist vom einundzwanzigsten März.','m|Mit der offenen Vier. Als sie zum ersten Mal bei uns war, hat sie jede Bestellung aufgeschrieben. Damit ich mich nicht verrechne.','Und?','m|Unser bestes Jahr.');
 note('Mama hat Doras Handschrift erkannt. Als sie den Brief sah, hat sie zum ersten Mal heute gelächelt.');
}
async function openStove(k){
 if(got('ledger'))return say('Ganz hinten liegt noch ein Apfelring. Den lasse ich als Entschädigung da.');
 if(k==='hook'){sound('rattle');return say('Der Griff ist heiß bis zum letzten Zentimeter. Au.','m|Genau wie bei deinem Vater. Geschrien habt ihr beide auf Französisch.');}
 if(k==='linen'||k==='parcel')return say('Die Klappe sitzt zu tief. Unter der Kante ist ein schmaler Spalt und dahinter erst die eiserne Öse.');
 if(k!=='padded')return say('Hier ist es kälter als oben auf der Platte. Unter den Apfelringen steckt eine Ecke rotes Leder. Die Öse sitzt eine Handbreit hinter der Klappe.');
 f.hBook=true;drop(k);take('hook');take('linen');take('ledger');sound('grate');
 await say('Im Dörrfach. Ein Fahrtenbuch mit Nikos Handschrift am Rand.','„Postamt. Depot. Bei Ankunft zwei Fahrer pro Wagen.“ Das Datum hat er freigelassen.','e|Dora hat die Fahrten gegengezeichnet. Hier ist sogar noch ein Apfelkern zwischen den Seiten.','m|Man kann auch mit vollem Mund Buch führen.');
 note('Doras Fahrtenbuch. Niko hat mit denselben Lastwagen zwei Geschäfte gemacht. Die Liste der Gebäude darin liest sich wie ein Plan für die Besetzung der Stadt.');
}
function kitchen(){
 npc('m',async k=>{
  if(k==='mail')return kitchenLetter();
  if(k==='slice')return say('m|Junge, ich stehe hier seit fünf Uhr früh. In meinem eigenen Haus bin ich nun wirklich kein Gast.');
  if(k==='ledger')return say('War dir klar, was er da macht?','m|Ich wusste, dass er dir das Geld für Wien geschickt hat. Ich weiß auch, wovon ich gehofft habe, dass es kommt.');
  if(k==='photo')return legend();
  if(k==='sketch')return say('m|Ach, der junge Mann mit der langen Nase.','Der bin ich.','m|Dann hatte ich wohl recht.');
  if(f.hLetter&&f.hShared&&!f.tale)return tale();
  const a=await ask('m','Und? Bist du gekommen, um zu bleiben, oder um dich wieder zu verabschieden?',
   f.tale?'Was hat dir Niko angeboten?':'Dora hat mich den Kleinen genannt.',
   'Was hat Großmutter von Gavan erzählt?',
   'Warum hast du ihm das Geld für Wien durchgehen lassen?');
  if(a===0&&!f.hLetter)return say('m|So hat sie dich in der Schule schon aufgezogen.','Wir haben uns erst in Wien kennengelernt.','m|Eben. Die halbe Welt ist dir eine Schule. Vor drei Tagen hat einer an der Haustür behauptet, er käme in ihrem Auftrag.','Wie hieß er?','m|Er hat den Namen verwechselt.');
  if(a===0&&f.tale)return say('m|Ein Haus in der Stadt, mit fließendem Wasser. Ich habe ihn gefragt, wie viel weniger es ohne ihn kostet.','Und?','m|Er hat gelacht. So kurz, dass ich mich heute noch frage, ob er geweint hat.');
  if(a===0)return say('m|Dora weiß noch, wer an diesem Tisch zuerst zu essen bekommt. Dein Vater hätte es nie gewagt, eine Kruste vor einem Gast anzurühren.');
  if(a===1)return legend();
  f.cow=true;return say('m|Für den ersten Winter habe ich deinen Vater überredet, die Kuh zu verkaufen. Die nächsten vier hat Niko bezahlt.','Du hast gesagt, die Kuh wäre ausgerissen.','m|Und du hast mir aus Wien eine Anzeige für die Zeitung geschickt. Mit einem Bild von der falschen Kuh.');
 },'Im Ärmel ihres Kleids steckt eine blanke Nadel. Sie hat heute schon einmal etwas ausgebessert.','mail photo slice ledger sketch plan');
 npc('e',async k=>{
  if(k==='slice')return shareBread();
  if(k==='sketch'&&f.tale&&!f.mapped)return mapDiscovery(true);
  if(k==='mail')return say('e|Dass sie statt „Jakov“ den Kleinen schreibt, ist gut. Selbst Vuk hat mich gefragt, wer der kleine Mann ist.');
  if(k==='photo')return legend();
  if(k==='parcel')return say('e|Ich würde auf dem Weg das ganze Brot aufessen.','Ich wusste, dass ich dir einmal etwas voraushaben würde.');
  let a=await ask('e','In dieser Küche traue ich mich kaum, die Stimme zu heben.','Du bist hier öfter gewesen, als ich dachte.','Warum hat Dora dir vertraut?','Hast du eigentlich Hunger?');
  if(!a)return say('e|Jeden Sommer nach der Grabung. Deine Mutter hat mich auf dem Rückweg hier übernachten lassen.','Und ich habe mich gewundert, woher sie alles wusste.','e|Sie wusste schon alles. Ich kam zum Schlafen.');
  if(a===1)return say('e|Weil ich ihr Geld schuldete. Klingt komisch, aber wenn du das letzte Bett für jemanden bezahlst, musst du glauben, dass aus ihm noch was wird.');
  return say(f.hShared?'e|Längst nicht mehr so schlimm. Der Kümmel hat mir gefehlt.':'e|Als ich zuletzt hier war, hat mich deine Mutter nicht vom Tisch gelassen, bevor ich die erste Scheibe gegessen hatte.');
 },'Sie hat den schmalen Stuhl am Ofen gewählt. Der zieht als Einziger im Haus nicht.','slice sketch mail photo parcel plan');
 hot('bread','Bauernbrot',0,0,0,0,0,!f.bread?'Anschneiden':'Einpacken',async k=>{
  if(!f.bread){
   f.bread=true;take('slice');sound('bread');return say('Eine Kante mit dem ganzen Kümmel drauf.','m|Vater nannte das immer das Gaststück.','Nur wenn Gäste da waren. Sonst hat er es selbst gegessen.');
  }
  if(!f.hShared)return say('Die erste Scheibe ist noch ganz. Mama hat die Hand auf dem Messer.');
  if(got('parcel'))return say('Nur noch Krümel auf dem Tisch. Als Kinder haben wir uns sogar die aufgeteilt.');
  if(got('loaf')&&k!=='linen')return say('Den Laib habe ich schon unterm Arm. Das Messer bleibt hier. Es gehört noch zur Mitgift.');
  if(!got('loaf')){take('loaf');await say('Sechs Kerben im Boden des Laibs. Früher waren es zwei.');}
  if(k==='linen')return homeCombine('loaf','linen');
 },'Unter dem Blech liegt eine einzelne Kruste. Viel Kümmel, wenig Salz.','linen');
 if(!got('linen')&&!got('parcel')&&!got('padded'))hot('linen','Gestreiftes Leinentuch',pcX(234),pcY(243),pcX(68),pcY(52),[244,357],'Aufheben',async k=>{
  take('linen');sound('cloth');await say('Mein Hemd für die Erstkommunion.','m|Die Ärmel. Der Rest war schon vorher ein Lappen.');
  if(k==='loaf'||k==='hook')return homeCombine(k,'linen');
 },'Das Tuch reicht über die Tischkante. In der Naht stecken noch zwei winzige Initialen.','loaf hook');
 hot('picture','Familienbild',0,0,0,0,0,'Umdrehen',async k=>{
  if(f.mapped||got('sketch'))return say('Vater sah sehr ernst in die Kamera. Der Fotograf hatte ihm gerade gesagt, das Bild würde ihn überleben.');
  take('sketch');await say('Ein zweites Bild im Rahmen. Unser Grabungsfoto. Der Rand ist abgerissen.','e|Das sollte er auch sein. Deine Mutter wollte das Foto für den kleineren Rahmen.','Sie hat den größeren gekauft?','e|Das ist der kleinere.');
  if(k==='plan')return mapDiscovery(false)
 },'Hinter dem Passepartout steht ein zweiter, gezackter Rand vor.','plan photo');
 if(!got('hook')&&!got('padded'))hot('hook','Ofenhaken',0,0,0,0,0,'Nehmen',async k=>{
  take('hook');sound('metal');await say('Das Ding ist noch warm.','m|Kein Kind im ganzen Dorf hat ihn so oft angefasst. Keines hat so lange gebraucht, um es zu merken.');
  if(k==='linen')return homeCombine('linen','hook')
 },'Der Griff sieht aus wie ein zusammengerollter Schlangenkopf.','linen');
 hot('stove','Dörrfach am Herd',0,0,0,0,0,'Öffnen',openStove,'Die untere Klappe ist schief. Zwischen den Apfelringen ist etwas Dunkelrotes eingeklemmt.','hook padded linen parcel');
 hot('leave','Weg über den Zavelim',0,0,0,0,0,'Aufbrechen',async()=>{
  if(!f.tale||!f.mapped)return say('Zwei Pässe, drei verlassene Höfe und nach Einbruch der Dunkelheit kein einziges Licht. Ich bin hier gut genug zu Hause, um mich zu verirren.');
  if(!got('ledger'))return say('Niko sucht die Abrechnung. Wenn er sie zuerst findet, haben wir zwei hübsche Geschichten und keinen Beweis.');
  if(!got('parcel'))return say('Zwei Tagesmärsche. Und dort oben sind sechs Menschen, die seit Tagen von Mutters Küche leben.');
  if(!f.legend)await legend();
  await say('m|Ester, wenn ihr euch an der Weggabelung streitet, er hat immer unrecht.','Meistens.','m|Und Jakove? Wenn du deinen Bruder siehst, ich habe ihm einen Platz freigelassen.','Ich weiß.');
  await startChapter(5)
 });
}
async function legend(){
 if(f.legend)return say('m|Die Geschichte vom Knecht erzählte jeder ein bisschen anders. Deine Großmutter hat sogar behauptet, sie hätte seine Schuhe zu Hause.');
 f.legend=true;
 await say('e|Auf diesem Glas ist eine Tür. Und Jakov davor. Drei Tage, bevor er von dieser Tür wusste.','m|Meine Mutter sagte, an so einer Schwelle sieht man vor dem Unglück das Gesicht dessen, der dem nächsten Gast aufmachen kann.','Und wenn er das gar nicht will?','m|Dann war wenigstens einer da, den man fragen konnte.');
 note('Großmutters Fassung der Gavan-Sage. Ein Gesicht an der Schwelle zeigt, wer einmal über einen Gast entscheiden kann. Die Geschichte sagt nicht, wie er sich entscheidet.');
}

async function hillStart(){
 s.bag=['hand','photo','hook','parcel','ledger'];
 note('5. April. Vom Hühnerstall ist nichts übrig. Vor dem Schacht steht Dr. Konrad Veit, mein alter Dozent aus Wien. Er trägt noch denselben Anzug.');
 sound('knock');
 await say('v|Herr Soldo. Ist das meine Ausgabe von Mommsen unter Ihrem Arm?','Brot. Die Ausgabe haben Sie mir nie geliehen.','v|Sie hatten meine Ausgabe von Plinius noch zwei Jahre nach dem Examen.','e|Da hat es geklopft.','v|Hier klopft es seit gestern Abend.','Und Sie stehen seit gestern hier?','v|Ich stehe hier, weil ich auf Sie warte.');
}
async function signalDora(){
 sound('knock');
 if(f.dora)return say('d|Grüßen Sie Ester von ihrem Vetter. Er sagt, wenn ihm einer auf den gesunden Fuß tritt, spürt er den anderen kaum noch.','e|Sag ihm, ich tue ihm mit dem größten Vergnügen den Gefallen.');
 f.dora=true;
 await say('Hier oben ist Jakov Soldo!','d|Das ist jetzt aber ein weiter Weg, um die Miete vorbeizubringen.','Frau Winter. Wie viele können Sie hören?','d|Fünf schnarchen. Ich führe Buch.','e|David?','d|Macht am meisten Krach. Sein Fuß hat die Farbe einer Pflaume.');
 await say('d|Ich habe Ihren Bruder an der Stimme erkannt. Er schrie, der Eingang sei frei. Dann kam uns die halbe Treppe entgegen.','Und wo sitzen Sie genau?','d|Unter dem Stall. Durch die Türritze sehe ich den See. Es ist eine sehr schöne Aussicht. Ich teile sie mit einem toten Huhn.');
 note('Dora, David, das Ehepaar und die beiden Schwestern leben. Bei der Sprengung war Niko am Eingang. Ihre Tür liegt über dem See.');
}
function readyRig(deal){
 f.deal=true;f.traded=deal;f.rig=true;take('line');players();sound(deal?'motor':'winch');
 note(deal?'Für den Aufzug bekam Veit Doras Fahrtenbuch. Noch ehe sein Fahrer den Motor anließ, war Veit schon auf dem Weg nach unten ins Tal.':'Die alte Winde hält. Veit zog mit leeren Händen ab. Seine beiden Arbeiter blieben bei Ester.');
}
async function bargain(k){
 if(k==='photo')return say('v|Eine Doppelbelichtung, Frau Altarac.','e|An welche von beiden Erinnerungen soll ich mich denn halten?','v|Als Wissenschaftler bevorzuge ich die angenehmere.');
 if(!f.dora)return say('v|Herr Soldo, im Bericht wird stehen, der Hang sei von selbst abgerutscht. Das ist bei diesem Gestein fast schon eine Gewissheit.','Sie haben Ihre Berichte immer gern vor der Grabung geschrieben.');
 if(!f.heard){
  f.heard=true;
  await say('v|Ich habe den Motor, den Korb und zwei ausgeruhte Männer. Frau Winter hat Ihrer Mutter ein rotes Buch anvertraut.','Im Buch stehen Ihre Zahlungen. Für Erz haben Sie einen recht hohen Benzinverbrauch.','v|Die Abwehr will bei unserer Ankunft volle Tanks. Ihr Bruder hat der Ustaša dieselben Wagen für denselben Morgen versprochen.','Hat Berlin schon vom zweiten Geschäft erfahren?','v|Ich schätze sehr an Ihnen, dass man eine Frage selten zu Ende stellen muss.');
  note('Veit hat für die deutsche Abwehr Treibstoff und Lastwagen gekauft. Für dieselben Wagen ließ Niko die Ustaša bezahlen. Veit fürchtet den eigenen Bericht nach Berlin.');
 }
 const a=await ask('v',f.deal?'Bei meiner Offerte bleibt es.':'Was ist Ihnen eine Stunde Vorsprung wert?',f.deal?'Das Buch bleibt bei mir.':'Wenn Sie es lesen wollen, besuche ich Sie im Gefängnis.','Das Buch für den Aufzug. Abgemacht.','Warum haben Sie Niko überhaupt eingestellt?');
 if(a===2)return say('v|Er hat mich in Wien aufgesucht. Glauben Sie, er fragte nach dem Lohn?','Er hat nach mir gefragt.','v|Ob Sie gut genug wären. Ich sagte, für ein Stipendium würde es knapp. Im nächsten Monat hat er mir die erste Rechnung geschickt.','Und ich habe ihm vier Jahre lang Postkarten vom Stephansdom geschrieben.');
 if(a===1){
  drop('ledger');if(got('pin'))drop('pin');readyRig(true);
  return say('Er blättert bis zum Eintrag vom dritten November. Den erkennt er sogar im Gehen.','e|Für den Preis hätte er uns bis nach Wien fahren können.','Er hat es in die Innentasche gesteckt. Direkt über der Stelle, wo man ein Gewissen vermuten würde.');
 }
 if(f.deal)return say('v|Dann haben wir einander wenigstens in diesem Punkt genau verstanden.');
 f.deal=true;f.traded=false;
 note('Ich habe Veits Angebot ausgeschlagen. Für den Augenblick wartet er noch am Schacht.');
 return say('v|Der Wunsch, ausgerechnet heute ein ehrlicher Mann zu sein, kommt uns beiden ungelegen.','Einem von uns immerhin zum ersten Mal.');
}
async function oldWinch(k){
 if(f.rig)return say('Der Korb hängt still. Bei jedem Windstoß reibt die Aufhängung am Rand.');
 if(k!=='pin'){sound('rattle');return say('Eine halbe Umdrehung. Sobald Gewicht daran hängt, schlägt mir die Kurbel entgegen. Die Sperrklinke wackelt lose in der Gabel.');}
 if(!f.dora)return say('Ein Klopfen, dicht unter meinen Sohlen. Wenn ich jetzt Gewicht auf den Schacht gebe, kommt vielleicht noch ein Stück Mauer herunter.');
 drop('pin');sound('fit');
 await say('Der Stift rastet ein. Zum ersten Mal seit vier Jahren hat wieder jemand diese Kurbel in der Hand.','v|Ich nehme an, Sie brauchen mich jetzt nicht mehr.','Sie haben immerhin die beiden Männer mitgebracht.','v|Sie sind entlassen. Beide.','e|Die beiden möchten wissen, ob wir sie brauchen.');
 if(!f.heard){
  await say('Die Ustaša hat für jeden Ihrer Wagen noch einmal bezahlt. Wie erklären Sie das Berlin?','v|Glauben Sie mir, wenn Sie für die Abwehr arbeiteten, hätten Sie inzwischen auch gelernt, Berichte zu schreiben.');
  note('Niko hat der Ustaša die Lastwagen versprochen, die Veit für die deutsche Abwehr bezahlt hat.');
 }
 readyRig(false);
}
async function descend(k){
 if(k==='photo')return say('e|Vom Hang aus war das alles viel weiter weg. Im Sucher hast du bequem unter meinen Fingernagel gepasst.','Ich weiß, wo du darauf hinauswillst.','e|Zumindest damals warst du ganz leicht im Zaum zu halten.');
 if(k==='ledger')return say('e|Die Zeile für den dritten November ist zweimal unterstrichen. Am dritten hast du damals deine erste Vorlesung gehalten.','Es waren acht Leute da. Einer musste den Saal abschließen.');
 if(!f.rig)return say(f.dora?'e|David hat mit zwölf den Kirschbaum im Hof angezündet. Als er herunterfiel, hat er laut gelacht. Gerade habe ich ihn wieder lachen hören.':'e|Als ich das letzte Mal hier stand, hörte man bis oben, wenn im Korb einer ein Streichholz anriss. Jetzt hört man jeden Stein einzeln fallen.');
 await say('e|Ich wiege weniger.','Und wer von uns hat den Korb schon einmal wieder heraufgeholt?','e|Das war ein Huhn, Jakov.','Du hast es unversehrt hochgebracht.','e|Das war die Abmachung mit dem Huhn. Die gilt auch für dich.');
 await montage([clip('ruin','climb','Unter dem Schachtrand','Das Seil springt aus der Führung. Jakov greift zu. Als der Korb wieder stillhängt, klebt seine rechte Hand am Hanf.',4700),clip('lake','breath','Am Roten See','Ester wirft ihr Halstuch hinterher. Unten bindet er es genau so um die Hand, wie sie es vor vierzehn Tagen fotografiert hat.',4900)]);
 place('lake',29,1);note('Das Halstuch um meine Hand. Jetzt sehe ich aus wie der Mann auf Esters Foto. Über mir ist der Korb schon wieder unterwegs.');badge();
}
function ruin(){
 hot('hole','Verschütteter Eingang',0,0,0,0,0,'Klopfen',signalDora,'Im Staub sind die Abdrücke von zwei Knien. Darunter ein Stück abgebrannte Zündschnur.');
 hot('pillar','Säule am Schacht',0,0,0,0,0,'Abtasten',async k=>{
  if(f.pillar||f.rig)return say('Aus der Bohrung rieselt noch feiner Staub. Den hatte Veit bis unter die Fingernägel.');
  if(k!=='hook')return say('Tief im Loch steckt ein runder Eisenkopf. Ich komme gerade mit der Fingerkuppe daran. Die ist jetzt voller Schmierfett.');
  f.pillar=true;take('pin');sound('metal');await say('Ein Dreh mit dem Haken und das Ding kullert mir direkt in die Hand. Ein Achsstift.','e|Wie alt?','Gestern hat ihn noch jemand geschmiert.');
 },'In einer alten Bohrung blinkt Metall. Eine schmale Rille läuft von dort den Stein hinunter.','hook');
 hot('winch',f.traded?'Motorwinde':'Alte Seilwinde',0,0,0,0,0,'Kurbeln',oldWinch,()=>f.rig?'Die Zähne greifen sauber ineinander.':'Zwei leere Löcher an der Gabel. Fett am Rand, frisch und schwarz.','pin hook');
 if(!f.rig)npc('v',bargain,'Zwei Bleistifte, gleich lang, im Knopfloch das Parteiabzeichen. In Wien steckte dort immer eine Nelke.','ledger photo');
 npc('e',descend,'Sie hat die Kamera abgelegt. Das Halstuch trägt sie um das Handgelenk.','photo ledger');
}
async function doorVoice(k){
 if(!f.anchor)return say('Unter meinem Absatz löst sich der Kies. Ich höre ihn noch springen, als ich schon wieder mit dem Rücken an der Wand stehe.');
 if(!f.sign){
  f.sign=true;sound('knock');
  await say('Frau Winter?','d|Sie klingen ja noch heiserer als bei Ihrer ersten Prüfung.','Das ist die Tür.','d|Damals haben Sie gesagt, es wären die Mandeln.','Was macht David?','d|Er hat gerade zum dritten Mal gefragt, ob ich es auch rieche. Kümmel. Er hält es für ein schlechtes Zeichen, wenn man schon anfängt, von Brot zu träumen.');
  note('Dora sitzt direkt hinter der Tür. Durch den Spalt passt eine flache Hand. David glaubt, er träumt von Katas Küche.');
  if(!k)return;
 }
 if(k==='parcel'&&!f.fed){
  f.fed=true;drop('parcel');take('button');sound('bread');
  await say('Zuerst die Kante. Vorsicht, es krümelt.','d|Das ist meine Hand, Herr Doktor. Au.','Etwas hängt fest.','d|Mein Mantel. Einen Augenblick.');sound('metal');
  await say('Ein Messingknopf. Der ist bis an meine Stiefel gerollt.','d|Den ziehe ich Ihnen von der Kaution ab.','Ich habe nie eine bezahlt.','d|Stimmt. Was meinen Sie, wie oft ich an Sie gedacht habe?');
  note('Als Dora das Brot durch die Fuge zog, sprang ihr ein Knopf vom Ärmel. Ein kleiner Anker, darunter ihre Initialen.');
  return;
 }
 if(k==='hook')return say('d|Ach, der Schlangenkopf. Ihre Mutter hat mich damit einmal sehr bestimmt auf einen Fleck auf dem Tischtuch hingewiesen.');
 if(f.fed)return say('d|Ich habe jedem seinen Anteil gegeben. Ein Stück ist übrig.','Meine Mutter hat doch nur sechs Kerben geschnitten.','d|Ja. Ich kann teilen.');
 return say('Ich höre sie da drinnen verhandeln, ob ein eingebildeter Laib für sechs reicht.');
}
async function stoneDoor(k){
 if(!f.anchor)return say('Vor der Tür wird der Sims schmaler als mein Schuh. In der Tiefe spiegelt sich ein sehr kleiner Mann mit einer sehr großen Angst.');
 if(k==='hand'){sound('rattle');return say('Die Finger passen in jede einzelne Mulde. Beim Drehen rutscht der Dorn durch das leere Loch am Gelenk.');}
 if(k==='button')return say('Das Ding verschwindet beinahe in der großen Aussparung. Gerade noch an der Öse erwischt.');
 if(k==='hook')return say('Ganz glatt. Keine Stelle, an der der Haken greift.');
 if(k!=='fixedHand')return say('Ich lege meine Hand hinein. Der Daumen liegt richtig, alle übrigen Finger sind zu lang. Unten piekst mich ein kleiner Dorn ins Gelenk.');
 await rescue();
}
function lake(){
 hot('anchor','Eisenring',0,0,0,0,0,'Prüfen',async k=>{
  if(f.anchor)return say('Die Schlinge trägt. In meinem Rücken höre ich den Ring leise singen.');
  if(k!=='line')return say('Bis zum Anschlag im Fels. In die Mauer hat jemand „Jure, 98 Kilo“ geritzt. Darunter, in derselben Schrift, „Zurück, 97“.');
  f.anchor=true;drop(k);sound('rope');note('Der Ring im Fels trägt mein Gewicht. Die andere Seite des Seils ist um meine Hüfte geschlungen.');
  return say('Der erste Knoten hätte meinem Vater gefallen. Der zweite ist für mich.');
 },()=>f.anchor?'Das Seil steht stramm.':'Blank gescheuertes Eisen. Einzelne Hanffasern haben sich im Rost verfangen.','line hook');
 hot('gap','Spalt unter der Tür',0,0,0,0,0,'Rufen',doorVoice,'Ein schmaler Spalt zwischen Fels und Holz. Durch den Staub streicht ein Luftzug.','parcel hook');
 hot('lock','Bronzebeschlag',0,0,0,0,0,'Drücken',stoneDoor,'Die Vertiefung hat fünf Finger. Nur am Handgelenk ist die Bronze heller.','hand fixedHand button hook');
}
async function rescue(){
 drop('fixedHand');sound('lock');wipe('flash');
 await say('Das Gelenk gibt nach. Und jetzt macht jemand von der anderen Seite mit.','d|Da sind Sie ja.','Das war die längste Sperrstunde seit Wien.','d|Ach, Gott sei Dank. David hat mir die ganze Zeit Angst gemacht, Sie wären inzwischen erwachsen.');
 await montage([clip('ruin',f.traded?'motor':'winch','Die erste Fahrt','Als David aus dem Korb steigt, bekommt Ester zuerst seinen Schuh in die Arme. Dann ihren Vetter.',4300),clip('lake','rope','Die zweite Fahrt','Die beiden Schwestern singen auf dem Weg nach oben. Der Mann, der noch bei seiner Frau und Dora wartet, summt die zweite Stimme mit.',4500),clip('ruin','rope','Die dritte Fahrt','Das Ehepaar kommt oben an. Hinter den Männern an der Winde taucht Niko auf. Er springt in den leeren Korb.',4100)]);
 place('lake',29,1);dress('d',449,337,.95,-1);dress('n',615,302,1.03,-1);
 await say('n|Wenn du wüsstest, wie viel leichter du als Kind zu finden warst.','Du hast die Treppe gesprengt, Niko.','n|Ich habe gesagt, sie sollen warten, bis alle draußen sind.','d|Das haben Sie. Und gleich darauf haben Sie gesagt, dass der Wagen nicht mehr lange warten kann.');
 await say('n|Das rote Buch, Jakove. Wir haben noch Zeit.',f.traded?'Das Buch ist bei Veit. Seit einer Stunde schon.':'Du wirst dich diesmal an die Zahlen erinnern müssen.','n|Weißt du, was ein Semester in Wien kostet?',f.cow?'Eine Kuh. Ich weiß es seit Dienstag.':'Du hast jede Quittung aufgehoben, nicht wahr?');
 sound('rope');await say('d|Ihre Hand, Herr Soldo!','Niko, das ist mein Seil!','n|Dann bleib, wo du bist.');
 await montage([clip('lake','collapse','Am Felsentor','Die Klinge trennt das Seil. Jakov taumelt durch die Tür. Unter Nikos Schuh bricht der Sims ab. Dora bekommt Jakovs Jacke zu fassen.',4200),clip('vision','camera','Glasplatte Nr. 2','Jenseits der Schwelle eine Hand. Jetzt erkennt Jakov auch den schiefen kleinen Finger.',4000)]);
 place('threshold',50,1);note('Fünf sind oben. Dora hält mich an der Jacke fest. Mein Bruder hängt am Rand der Schwelle.');await say('n|Kleiner?','Zum letzten Mal hat er mich so genannt, als er mich auf den Zug nach Wien gesetzt hat.','n|Ich kann dich nicht sehen.');markers=true;
}

