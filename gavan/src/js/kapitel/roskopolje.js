/* Roško Polje. Bei Kata bekommt der Gast die erste Scheibe. */
'use strict';
Object.assign(inventory,{
 loaf:[34,'Warmer Laib','Die Kruste knistert noch. Ein kleineres Stück wurde für einen Gast angeschnitten.'],
 slice:[35,'Brotkante','Die erste Scheibe ist bei uns für den Gast. Die zweite hat Niko selten abgewartet.'],
 linen:[36,'Küchentuch','Zwei rote Streifen, mit blauer Wolle ausgebessert. Das Leinen hängt schwer in der Hand.'],
 parcel:[37,'Wegzehrung','Katas Brot im gestreiften Tuch. Es duftet nach Kümmel und Buchenrauch.'],
 padded:[13,'Haken im Tuch','Das Leinen sitzt doppelt um den heißen Griff. Ich spüre gerade noch, wie es darin knackt.'],
 sketch:[5,'Kontaktbild','Auf der Rückseite des Familienbildes. Ein Lastenschacht, die Hofmauer, ein kleiner Stall. Der linke Rand ist eingerissen.'],
 plan:[12,'Skizze im Brief','An drei Seiten Linien, am Rand eine gefiederte Kralle. Die dünnen Striche enden mitten auf dem Blatt.']
});
async function homeStart(){
 note('1. April. In der Stube von Roško Polje ist für zwei gedeckt. Auf der Bank liegen sechs frisch gewaschene Decken. Das Haus hat vier Betten.');
 await say('m|Da ist die Fußmatte.','Auch dir einen schönen guten Abend.','m|Von den Schuhen sehe ich wenigstens, wo sie gewesen sind. Du schreibst ja nie.',...je(['e|Meine sind noch sauber, Frau Soldo.'],['0|Ester sitzt am Tisch und schält Äpfel. Vor ihr steht ein Teller, der nicht zum ersten Mal voll ist.','e|Ich habe gesagt, du kommst nach. Seit gestern stehen zwei Gedecke da.']),f.allein?'m|Ester hat uns den Kleinen zurückgebracht. Einen Tag vor ihm selbst.':'m|Ester! Du hast uns den Kleinen zurückgebracht.','Der Kleine hat inzwischen promoviert.','m|Dann geht das mit den Schuhen ja schon allein.');
 await say('Wir sind wegen Dora hier.','m|Dora hat sich immer ordentlich die Füße abgetreten.','Und David?','m|Ich habe den ganzen Tag am Herd gestanden. Ich will jetzt eine Weile sitzen.');
}
function homeQuestion(){
 const guest='Warum schweigt Mama über ihre Gäste?',road='Wo stand bei Gavan ein Hühnerstall?',book='Was vertraute Dora meiner Mutter an?';
 if(!f.hLetter)return [guest,'Zeig Kata Doras Brief aus der Pension.','In Split hat mich jemand bei meinem alten Spitznamen genannt.'];
 if(!f.hShared&&!got('slice'))return [guest,'Nimm die erste Scheibe vom Laib auf dem Küchentisch.','Bei einem Gast gelten für meine Mutter andere Regeln als für ihre Söhne.'];
 if(!f.hShared)return [guest,'Reiche Ester die Brotkante aus der Tasche.','Es ist unhöflich, selbst zu essen, solange der Gast noch nichts bekommen hat.'];
 if(!f.tale)return [guest,'Sprich mit Kata über die Nacht, in der Gavans Hof versank.','Sie hat zugehört, als wir das Brot geteilt haben.'];
 if(!got('sketch')&&!f.mapped)return [road,'Fass das Familienbild an der Wand an. Hinter dem Passepartout steckt ein zweites.','Bei uns hat Vater für jedes Bild auch die Rückseite des Rahmens bezahlt.'];
 if(!f.mapped)return [road,'Kombiniere das Kontaktbild mit der Skizze im Brief oder zeige Ester das Kontaktbild.','Der Rand der alten Aufnahme hört mitten im Gebäude auf.'];
 if(!got('hook')&&!got('padded'))return [book,'Nimm den langen Ofenhaken am Kamin.','Das Fach unter den Äpfeln hat eine tiefe Öse.'];
 if(!got('ledger')&&got('parcel'))return [book,'Kombiniere die Wegzehrung mit dem Ofenhaken.','Was hält die Wärme im Brot?'];
 if(!got('ledger')&&!got('linen')&&!got('padded'))return [book,'Nimm das gestreifte Tuch am vorderen Ende des Tischs.','Die Wärme läuft am ganzen Eisen entlang.'];
 if(!got('ledger')&&!got('padded'))return [book,'Kombiniere das Küchentuch mit dem Ofenhaken.','Womit holt Kata heiße Bleche heraus?'];
 if(!got('ledger'))return [book,'Benutze den in Leinen gewickelten Haken mit dem Ofen.','Das Fach sitzt unterhalb der Flammen.'];
 if(!got('parcel'))return ['Was kommt mit auf den Zavelim?',got('loaf')?'Kombiniere den Laib mit dem Küchentuch in der Tasche.':'Nimm das restliche Brot vom Tisch und wickle es in das Küchentuch.','Seit Donnerstag bringt niemand mehr Brot über den Berg.'];
 return ['Wie lange bleibt uns noch?','Verlasse das Wirtshaus durch die Tür.','Vor dem Morgen können wir ein gutes Stück des Weges zurücklegen.'];
}
function homeCombine(a,b){
 const both=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
 if(both('loaf','linen')){
  if(!got('ledger'))return wrapEarly();
  drop(a,b);take('parcel');sound('cloth');
  return say('Zwei Ecken über Kreuz, die anderen beiden verknotet. Auf dem Schulweg konnte ich das mit geschlossenen Augen.','m|Und auf dem Heimweg mit vollem Mund.').then(chamber)
 }
 if(both('hook','parcel')&&!got('ledger')){drop('parcel','hook');take('loaf');take('padded');weg('haken','brot');sound('cloth');return say('Der Laib kann einen Augenblick ohne Decke auskommen.');}
 if(both('linen','hook')){
  if(got('ledger'))return say('Der Griff ist wieder kalt. Meine Haut übrigens auch.');
  drop(a,b);take('padded');weg('haken','tuch');sound('cloth');return say('Die rote Naht kommt nach außen. Der letzte schwarze Streifen in diesem Tuch hat mir eine Woche Stubenarrest eingebracht.');
 }
 if(both('sketch','plan'))return mapDiscovery(false);
 return hillCombine(a,b)
}
async function wrapEarly(){
 drop('loaf','linen');take('parcel');sound('cloth');
 await say('Ein Päckchen wie früher. Ich muss unwillkürlich nachsehen, ob der Knoten fest sitzt.','m|Bei dir war er immer fest. Niko hat alles fallen lassen, damit der Hund auch etwas abkriegt.');
 if(f.tale)await chamber()
}
/* Die Kammer. Kata bietet Ester an der Tür an zu bleiben. Jakov hört vom Herd aus zu.
   Wer sich einmischt, wird nach Holz geschickt und hört nur noch die letzten zwei Worte. */
async function chamber(){
 if(f.chamber)return;
 f.chamber=true;wipe();
 for(const k of ['m','e'])roomActors[k]?.remove();
 dress('m',540,296,.88,1);dress('e',604,306,.94,-1);fit(roomActors.j,800,336);face(roomActors.j,-1);
 const weg='#holz',cut=await zuhoeren([
  ['m|Oben ist die kleine Kammer. Die geht nach hinten raus.',weg],['e|Für wen?',weg],
  ['m|Für dich. Ich sage, du bist die Nichte meiner Schwägerin. Die hat neun Geschwister. Das rechnet keiner nach.',weg],['e|Und wenn doch einer fragt?',weg],
  ['m|Dann lüge ich. Das kann ich beichten.',weg],['e|Sie einmal. Ich jeden Tag.',weg],['m|Sonntags müsstest du mit in die Messe.',weg],['e|Und wo stehe ich da?',weg],['m|Neben mir.',weg],
  ['e|Ich habe eine Mutter, Frau Soldo.',weg],['m|Die nehme ich auch.',weg],weg,'e|Ich weiß.'
 ],async()=>{await say('Mama, vielleicht …','m|Das Holz holt sich nicht von allein, Jakove.');sound('door');wipe();await wait(settings.fast?500:1100)});
 if(!cut){sound('door');roomActors.m.remove();await say('0|Kata geht Holz holen.','Ich habe zugehört.','e|Ich weiß. Du hast die Luft angehalten.')}
 place(s.room,s.x,s.dir,true)
}
async function mapDiscovery(ester){
 if(f.mapped)return say('Die kleine Wand ist tatsächlich ein Hühnerstall. Wir haben einmal acht Tage daran gegraben.');
 f.mapped=true;weg('karte',ester?'ester':'tasche');drop('sketch','plan');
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
 await say('m|Eine Kruste. Die Gavanica legte sie auf die Schuhspitze und trat sie dem Bettler vor die Füße. Und der Bettler war Christus.',
  `m|${oft[angabe('klopf','kata')]} hat er geklopft. Mit dem ${mitFinger[angabe('finger','kata')]}, so, ganz krumm vor Kälte.`,
  'e|Bei uns sagt man am Anfang, wer hungrig ist, soll hereinkommen. Dann erst kommt die Geschichte.','m|Bei uns kommt erst die Geschichte und dann der Hunger.','m|Der Knecht hat sich mit ihm hingesetzt und sein eigenes Brot geteilt. Als die Höfe im Wasser versanken, kam der Knecht davon.',{winter:'m|Zuerst ging der Winterhof unter. Der Sommerhof hat noch zugesehen.',sommer:'m|Zuerst ging der Sommerhof unter. Im Winterhof haben sie noch die Läden zugemacht.',beide:'m|Beide Höfe auf einmal. Einen Schlag, und fort waren sie.'}[angabe('hof','kata')],'Und zurück blieben die beiden Seen.','m|Und der Hühnerstall. Das hat mir damals kein einziger von euren feinen Herren geglaubt.');
 erzaehlt('kata');
 await say('e|„Was bei Gavan stehen blieb.“ Jakov, das war kein Gruß. Das ist eine Adresse.',
  'm|Dora kam in der Nacht zum Sonntag, mit fünf anderen. Jure hatte sie auf der Straße aufgelesen, zwischen seinen Milchkannen.',
  'm|David hat mir geholfen, den Herd auszukehren. Seitdem riechen meine Dörräpfel nach seiner Haarpomade.',
  'Warum sind sie nicht geblieben?',
  'm|Weil Niko auch mein Sohn ist. Wenn der jemanden sucht, fängt er bei meinem Herd an. Dora wollte keine zweite Nacht.',
  'Also zurück an den See. Dorthin, wo seine Männer standen.',
  'm|Die haben am Samstag jeden Stein umgedreht. Zweimal sucht da keiner, hat Dora gesagt. Und der Stall wäre mit Ester so abgemacht.',
  'e|Abgemacht steht in dem Brief. Und der Brief hat in Split auf uns gewartet.',
  'Welcher Stall, Mama?',
  'm|Ich habe nicht gefragt. Was ich nicht weiß, kann Niko mir nicht ansehen. Aber ihr habt da oben vier Wochen lang jeden Stein gezählt.',
  'Da oben war kein Stall.',
  'm|Wenn du meinst.');
 await say('Und wovon leben sie dort?',
  'm|Von meinem Brot. Jure hat es alle zwei Tage mitgenommen, mit der Milch. Am Donnerstag hat ihn die Armee geholt. Der Wagen steht in Mostar.',
  'e|Das sind fünf Tage.',
  'm|Zwieback haben sie noch. Am Samstag ist auch der zu Ende.',
  'e|Ist David verletzt?','m|Der Fuß ist dick. Lügen kann er noch ganz ausgezeichnet.');
 await say('Auf der Innenseite von Doras Brief ist eine Bleistiftskizze.','m|Dein Bruder hat mich auch schon gefragt, ob sie mir etwas dagelassen hat. Sogar den Apfelduft hat er bemerkt.','Was hast du ihm gesagt?','m|Dass ich im April gewöhnlich Äpfel dörre. Und er hat mir geglaubt.');
 note('Das Brot für die sechs fuhr mit Jures Milchwagen über den Berg, bis die Armee Jure holte. Der Zwieback reicht bis Samstag. Und Niko sucht etwas, das Dora hierließ.');
 note('Dora war mit den anderen eine Nacht bei Mama. Dann gingen sie zurück an den See, in einen Hühnerstall. Ich habe dort vier Wochen gegraben und keinen gesehen. Im Brief hat Dora den halben Hof skizziert.');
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
  return talk('m','kitchen.m','Und? Bist du gekommen, um zu bleiben, oder um dich wieder zu verabschieden?',()=>[
   f.tale?['niko','Was hat dir Niko angeboten?',()=>say('m|Ein Haus in der Stadt, mit fließendem Wasser. Ich habe ihn gefragt, wie viel weniger es ohne ihn kostet.','Und?','m|Er hat gelacht. So kurz, dass ich mich heute noch frage, ob er geweint hat.')]
   :['kleiner'+Number(!!f.hLetter),'Dora hat mich den Kleinen genannt.',()=>f.hLetter?say('m|Dora weiß noch, wer an diesem Tisch zuerst zu essen bekommt. Dein Vater hätte es nie gewagt, eine Kruste vor einem Gast anzurühren.')
    :say('m|So hat sie dich in der Schule schon aufgezogen.','Wir haben uns erst in Wien kennengelernt.','m|Eben. Die halbe Welt ist dir eine Schule. Vor drei Tagen hat einer an der Haustür behauptet, er käme in ihrem Auftrag.','Wie hieß er?','m|Er hat den Namen verwechselt.','Das passiert.','m|Er hat die Kruste liegen lassen.')],
   ['gavan','Was hat Großmutter von Gavan erzählt?',legend],
   ['wien','Warum hast du ihm das Geld für Wien durchgehen lassen?',()=>{f.cow=true;return say('m|Für den ersten Winter habe ich deinen Vater überredet, die Kuh zu verkaufen. Die nächsten vier hat Niko bezahlt.','Du hast gesagt, die Kuh wäre ausgerissen.','m|Und du hast mir aus Wien eine Anzeige für die Zeitung geschickt. Mit einem Bild von der falschen Kuh.')}]
  ])
 },'Im Ärmel ihres Kleids steckt eine blanke Nadel. Sie hat heute schon einmal etwas ausgebessert.','mail photo slice ledger sketch plan');
 npc('e',async k=>{
  if(k==='slice')return shareBread();
  if(k==='sketch'&&f.tale&&!f.mapped)return mapDiscovery(true);
  if(k==='mail')return say('e|Dass sie statt „Jakov“ den Kleinen schreibt, ist gut. Selbst Vuk hat mich gefragt, wer der kleine Mann ist.');
  if(k==='photo')return legend();
  if(k==='parcel')return say('e|Ich würde auf dem Weg das ganze Brot aufessen.','Ich wusste, dass ich dir einmal etwas voraushaben würde.');
  return talk('e','kitchen.e','In dieser Küche traue ich mich kaum, die Stimme zu heben.',()=>[
   f.tale&&['sage','Du hast die Geschichte einmal aufgeschrieben.',esterSage],
   ['oft','Du bist hier öfter gewesen, als ich dachte.',()=>say('e|Jeden Sommer nach der Grabung. Deine Mutter hat mich auf dem Rückweg hier übernachten lassen.','Und ich habe mich gewundert, woher sie alles wusste.','e|Sie wusste schon alles. Ich kam zum Schlafen.')],
   ['dora','Warum hat Dora dir vertraut?',()=>say('e|Weil ich ihr Geld schuldete. Klingt komisch, aber wenn du das letzte Bett für jemanden bezahlst, musst du glauben, dass aus ihm noch was wird.')],
   ['hunger'+Number(!!f.hShared),'Hast du eigentlich Hunger?',()=>say(f.hShared?'e|Längst nicht mehr so schlimm. Der Kümmel hat mir gefehlt.':'e|Als ich zuletzt hier war, hat mich deine Mutter nicht vom Tisch gelassen, bevor ich die erste Scheibe gegessen hatte.')]
  ])
 },'Sie hat den schmalen Stuhl am Ofen gewählt. Der zieht als Einziger im Haus nicht.','slice sketch mail photo parcel plan');
 hot('bread','Bauernbrot',0,0,0,0,0,'Nehmen',async k=>{
  if(!f.bread){
   f.bread=true;take('slice');sound('bread');return say('Eine Kante mit dem ganzen Kümmel drauf.','m|Vater nannte das immer das Gaststück.','Nur wenn Gäste da waren. Sonst hat er es selbst gegessen.');
  }
  if(!f.hShared)return say('Die erste Scheibe ist noch ganz. Mama hat die Hand auf dem Messer.');
  if(got('parcel'))return say('Nur noch Krümel auf dem Tisch. Als Kinder haben wir uns sogar die aufgeteilt.');
  if(got('loaf')&&k!=='linen')return say('Den Laib habe ich schon unterm Arm. Das Messer bleibt hier. Es gehört noch zur Mitgift.');
  if(!got('loaf')){take('loaf');await say('Sechs Kerben im Boden des Laibs. Früher waren es zwei.');}
  if(k==='linen')return homeCombine('loaf','linen');
 },'Unter dem Blech liegt eine einzelne Kruste. Viel Kümmel, wenig Salz.','linen');
 if(!got('linen')&&!got('parcel')&&!got('padded'))hot('linen','Gestreiftes Leinentuch',pcX(234),pcY(243),pcX(68),pcY(52),[244,357],'Nehmen',async k=>{
  take('linen');sound('cloth');await say('Mein Hemd für die Erstkommunion.','m|Die Ärmel. Der Rest war schon vorher ein Lappen.');
  if(k==='loaf'||k==='hook')return homeCombine(k,'linen');
 },'Das Tuch reicht über die Tischkante. In der Naht stecken noch zwei winzige Initialen.','loaf hook');
 hot('picture','Familienbild',0,0,0,0,0,'Anfassen',async k=>{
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
  if(!f.tale||!f.mapped)return say('Zwei Pässe, drei verlassene Höfe und nach Einbruch der Dunkelheit kein einziges Licht. Ich müsste wenigstens wissen, wohin.');
  if(!got('ledger'))return say('Niko sucht die Abrechnung. Wenn er sie zuerst findet, haben wir zwei hübsche Geschichten und keinen Beweis.');
  if(!got('parcel'))return say('Ohne Brot brauche ich dort gar nicht erst anzuklopfen. Der Zwieback reicht bis Samstag.');
  await chamber();
  if(!f.legend)await legend();
  if(!sage().da.includes('ester'))await esterSage();
  await say('m|Geht nur bei Nacht. Auf der Straße fragt euch jeder Gendarm, für wen so viel Brot ist.','Drei Höfe stehen leer. Einer für jeden Tag.','m|Dann seid ihr am Samstag früh dort.',
   'm|Ester, wenn ihr euch an der Weggabelung streitet, er hat immer unrecht.','Meistens.','m|Und Jakove? Wenn du deinen Bruder siehst, ich habe ihm einen Platz freigelassen.','Ich weiß.');
  await startChapter(7)
 },'Hinter dieser Tür geht es bergauf. Das ist hier hinter jeder Tür so.').sicher=f.tale&&f.mapped&&got('ledger')&&got('parcel')&&'cloth';
}
/* Esters Fassung stammt von einem Hirten am See. Sie steht hinten in ihrem Belichtungsbuch. */
async function esterSage(){
 await say('e|Hinten in meinem Belichtungsbuch. Ein Hirte hat sie mir erzählt, während wir auf Licht gewartet haben.','Und wer klopft bei ihm?',
  `e|Ein Kind. ${oft[angabe('klopf','ester')]}, mit dem ${mitFinger[angabe('finger','ester')]}. Es bekommt nichts.`,'e|„Was soll mir dein Gott, solange ich meinen Gavan habe.“ Das sagt die Frau an der Tür.','Und keiner teilt?',
  'e|Zwei von siebenundsiebzig Hirten.','Das ist wenig.','e|Er fand, es sei viel.',
  {winter:'e|Zuerst versinkt der Winterhof. So steht es hier, zweimal unterstrichen.',sommer:'e|Zuerst versinkt der Sommerhof. So steht es hier, zweimal unterstrichen.',beide:'e|Die Höfe versinken zugleich. So steht es hier, zweimal unterstrichen.'}[angabe('hof','ester')],'e|Übrig bleibt ein Hafersack am Balken. Da war der Lohn der beiden drin.');
 erzaehlt('ester');
 note('Kata, Großmutter und Esters Hirte erzählen dieselbe Nacht. Sie sind sich in nichts einig außer darin, dass geklopft wurde.')
}
async function legend(){
 if(f.legend)return say('m|Die Geschichte vom Knecht erzählte jeder ein bisschen anders. Deine Großmutter hat sogar behauptet, sie hätte seine Schuhe zu Hause.');
 f.legend=true;
 await say('e|Auf diesem Glas ist eine Tür. Und Jakov davor. Drei Tage, bevor er von dieser Tür wusste.','m|Meine Mutter sagte, an so einer Schwelle sieht man vor dem Unglück das Gesicht dessen, der dem nächsten Gast aufmachen kann.','Und wenn er das gar nicht will?','m|Dann war wenigstens einer da, den man fragen konnte.',
  'Bei Großmutter war es auch kein Bettler.','m|Eine alte Frau. Und gekriegt hat sie einen Kohlstrunk. Geteilt hat das Mädchen vom Ofen.',
  `m|${oft[angabe('klopf','gross')]} hat sie geklopft, mit dem ${mitFinger[angabe('finger','gross')]}. Großmutter hat es uns auf dem Tisch vorgemacht, bis Vater aufgestanden ist und nachgesehen hat.`,
  {winter:'Und der Winterhof ging zuerst unter.',sommer:'Und der Sommerhof ging zuerst unter.',beide:'Und beide Höfe gingen zugleich unter.'}[angabe('hof','gross')],'m|Stehen geblieben ist bei ihr nur die Schwelle.');
 erzaehlt('gross');
 note('Großmutters Fassung der Gavan-Sage. Ein Gesicht an der Schwelle zeigt, wer einmal über einen Gast entscheiden kann. Die Geschichte sagt nicht, wie er sich entscheidet.');
}
