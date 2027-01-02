/* Mostar. Derselbe Beleg hat eine öffentliche Seite und einen privaten Preis. */
'use strict';
Object.assign(inventory,{
 bill:[8,'Frachtbrief','Wagen 17. „Leer nach Imotski, 2.860 kg.“ Quer durch Nikos Unterschrift laufen ganz feine Rillen.'],
 weight:[12,'Doppelbeleg','Nikos Unterschrift und die Rillen des Wiegescheins. 2.860 gegen 3.260 Kilo.'],
 yHook:[13,'Wiegehaken','Einer von Ibros Reservehaken. Seine Spitze ist stumpf, das Auge am Schaft fast kreisrund.'],
 yRope:[15,'Rest einer Leine','Ein Stück dünne Hanfleine. Sie riecht nach der Neretva und einem ziemlich toten Fisch.'],
 yFishing:[15,'Haken an Leine','Ein Mastwurf, zwei halbe Schläge. Dafür bekam ich mit zwölf die Erlaubnis, allein ans Ufer zu gehen.'],
 tickets:[10,'Sechs Fahrkarten','Autobus nach Split, alle sechs ohne Loch. Ein ordentlicher Packen steifer Pappe.']
});

async function mostarStart(){
 sound('truck');
 await say('0|Von der Brücke her wird gesungen.');
 note('27. März, Mostar. In Belgrad hat das Militär die Regierung gestürzt. Hier am Fluss schließt Niko den Hof. Ibro hat noch den Schlüssel.');
 if(f.warned)await say('p|Wenn ein gewisser Herr aus Paris kommt, soll ich mich taub stellen.','Wie viel zahlt mein Bruder dafür?','p|Wie bitte?',...je(['e|Ich dachte, er erwartet uns beim Tabakladen.','Mein Bruder lässt sich ungern überraschen.','e|Das habt ihr gemeinsam.'],['Er wartet beim Tabakladen auf mich.','p|Dann lass ihn warten. Er hat es sich verdient.']));
 else await say('p|Dein Bruder hat einen Boten am Bahnhof stehen. Der sucht seit zwei Stunden einen großen Herrn in einem französischen Anzug.',beide('Da hat sich der Umweg durch die Gärten ja gelohnt.'),'Der Anzug ist aus Travnik.','p|Dann hatte der Mann sowieso keine Aussicht auf Erfolg.');
 await say('p|Seit heute früh heißt es, die Armee holt sich alle Wagen. An der Brücke wartet ein Deutscher, der behauptet, sie gehören ihm.','Und Niko?','p|Lässt mich nachsehen, ob wir genug Benzin für beide haben.',...je([],['p|Und wo ist Ester?','Im Zug. Sie fährt weiter bis Metković und von dort mit dem Schiff.','p|Das ist der längere Weg.','Ja. Nach dem fragt keiner.']),'Ester hat am Samstag einen unserer Wagen am Roten See gesehen. Wir vermissen sechs Menschen.','p|Seit einundzwanzig Jahren bin ich hier der Mann für die Pakete. Bis Feierabend wäre ich das gern noch.');
}

/* Drei Minuten mit Sarajevo. Privat verbindet heute niemand. Also braucht es eine Sendung
   aus dem Frachtblock oder eine Störung in der Leitung, die Anka beobachtet. */
const needs=()=>{f.mAsk=true;return say('e|Du hast dir das gemerkt.','Ich höre mir die ganze Antwort an.','e|Drei Minuten mit Sarajevo. Und dass du in der Zeit nichts sagst.')};
async function yardPhone(){
 if(f.mCall)return say('Der Hörer hängt wieder am Haken. Ester hat ihn sehr leise eingehängt.');
 if(f.allein)return metkovic();
 if(!f.mAsk)return say('Ich halte den Hörer in der Hand und weiß nicht, wen ich anrufen soll.','e|Ich schon.');
 if(!f.mPhone){f.mPhone=true;await say('p|Privat verbinden die heute keinen, Jakove. Dienst und Fracht, sonst nichts.')}
 Musik.still();sound('kurbel');await wait(settings.fast?500:1300);
 const a=await ask('z','Mostar. Dienst oder Fracht?','Privat. Nach Sarajevo.',f.mBale?'Fracht. Ein Ballen Baumwolle nach Sarajevo.':'Fracht. Nach Sarajevo.','Dienst. Hauptpost Sarajevo, Anka Marić.','Ich rufe später noch einmal an.');
 if(a===3)return sound('auflegen');
 if(a===0){await say('z|Privat ist heute nichts frei.');return sound('auflegen')}
 if(a===1&&!f.mBale){await say('z|Welche Sendung?','Das suche ich noch heraus.','z|Dann melden Sie sich, wenn Sie es wissen.');return sound('auflegen')}
 if(a===1)await say('z|Was ist damit?','Die Empfängerin muss selbst an den Apparat.','z|Drei Minuten.');
 else await say('a|Marić. Sie sind kein Dienst, Herr Doktor.','Es ist für Frau Altarac.','a|Dann hat die Leitung nach Mostar jetzt eine Störung. Sie dauert drei Minuten. Ich beobachte sie.');
 if(settings.motion&&roomActors.e){await Promise.all([walkTo([274,396]),geht(roomActors.e,[208,378],{blick:-1})]);mode='busy';s.dir=-1;s.heading='W'}
 else{wipe();roomActors.e?.remove();dress('e',208,378,.95,-1)}
 fit(roomActors.j,274,396);face(roomActors.j,-1);pose(roomActors.j);
 f.mCut=await zuhoeren([
  '0|Ester hält die Hand über die Muschel.','e|Unser Telefon steht im Atelier. Im Haus hat nur die Apotheke eins.',
  'e|Hier Ester Altarac. Können Sie meine Mutter holen? Zweiter Stock.','p|Eine Minute ist herum.','e|Sie muss zwei Treppen herunter.',
  ['e|Mama? … Ja, ich esse. … David? Der ist unterwegs. Ja, mit Mantel.','#bus'],'#bus',
  ['e|Mama, am Samstag fährt hier ein Autobus ans Meer. Ich will, dass du … Nein. Nicht zu Besuch.','#wann'],'#wann',
  ['e|Ich weiß, wann Pessach ist.','#satz'],'#satz',
  ['e|… „Trokar kazal, trokar mazal.“ Das hast du selbst immer gesagt. … So hast du es nicht gemeint.','#stuehle'],'#stuehle',
  'e|Dann stell zwei Stühle mehr hin. … Ich weiß noch nicht, für wen.','p|Drei Minuten.','e|Kedate en buena ora, Mama.','0|Sie hängt den Hörer ein.'
 ],['Ester, wenn …','e|Nein, Mama. Das war niemand.']);
 sound('auflegen');f.mCall=true;
 note('Ihre Mutter verreist nicht vor Pessach. Ester hat ihr nicht gesagt, dass David verschwunden ist.');
 await say('e|Sie hat aufgelegt, damit es nicht teurer wird.','e|Vor Pessach verreist man nicht. Das war die Auskunft.');
 await talk('e','truck.e','',afterCall,{gehen:'Nicht weiter fragen.'});
 place(s.room,s.x,s.dir,true);await hofAbend()
}
/* Allein: Ester ruft aus Metković an und erzählt, was ihre Mutter gesagt hat. */
async function metkovic(){
 if(!f.yDriver)return say('Ester hat gesagt, sie ruft an. Noch hat sie keinen Apparat unter den Füßen, nur Schienen.');
 Musik.still();
 await say('Frachthof Soldo.','e|Hier Metković. Ich habe eine Sendung für Sie.','Welche?','e|Drei Minuten mit Sarajevo.');
 f.mCut=await zuhoeren([
  'e|Unser Telefon steht im Atelier. Im Haus hat nur die Apotheke eins. Ich habe sie holen lassen, zwei Treppen.','p|Eine Minute ist herum.',
  ['e|Sie hat gefragt, ob ich esse. Ich habe gesagt, ja. Sie hat gefragt, wo David ist. Ich habe gesagt, unterwegs. Mit Mantel.','#bus'],'#bus',
  ['e|Dann habe ich gesagt, am Samstag fährt ein Autobus ans Meer. Ich will, dass du … Und sie hat gesagt, zu Besuch? Vor Pessach?','#satz'],'#satz',
  ['e|„Trokar kazal, trokar mazal.“ Das habe ich ihr gesagt. Sie hat es selbst immer gesagt. … Sie hat es nicht so gemeint.','#stuehle'],'#stuehle',
  'e|Ich habe gesagt, sie soll zwei Stühle mehr hinstellen. Sie wollte wissen, für wen. Das weiß ich noch nicht.','p|Drei Minuten.','e|Kedate en buena ora, Mama. Das war das Letzte.'
 ],['Ester, wenn …','e|Nein, Jakov. Du wolltest die ganze Antwort hören.']);
 f.mCall=true;note('Ihre Mutter verreist nicht vor Pessach. Ester hat ihr nicht gesagt, dass David verschwunden ist.');
 await say('e|Sie hat aufgelegt, damit es nicht teurer wird.');
 await talk('e','truck.e','',afterCall,{gehen:'Nicht weiter fragen.'});
 await say('e|Mein Schiff geht in einer Stunde. Wenn du mich am Hafen siehst, kennst du mich nicht.','Woran erkenne ich dich?','e|Du sollst mich ja nicht erkennen.');sound('auflegen');
 place(s.room,s.x,s.dir,true);await hofAbend()
}
const afterCall=()=>[
 ['satz','Und der Satz dazwischen?',()=>say('e|Wer den Ort wechselt, wechselt das Glück. Dora hat sie einmal gefragt, ob das ein Rat ist.','Und?','e|Sie hat gesagt, es ist eine Warnung.')],
 s.asked['truck.e.satz']&&['schluss','Und was hast du am Schluss gesagt?',()=>say('e|Bleib in guter Stunde. Das sagt, wer geht.')],
 s.asked['truck.e.schluss']&&['ganz','War das die ganze Antwort?',async()=>{
  if(f.mCut)await say('e|Mehr Minuten waren es nicht.');
  else await say('e|Nein. Ich habe ihr nicht gesagt, dass David weg ist.','e|Für sechs kenne ich die Strecke. Für zwei Frauen aus Sarajevo habe ich sie nie ausgerechnet.');
  return ENDE
 }]
];

function mostarQuestion(){
 const who='Welcher Wagen war am See?',cargo='Was hat Niko überhaupt abgerechnet?',son='Wessen Zukunft hängt an diesen vierhundert Kilo?',load='Was ist in Wagen 17 zurückgeblieben?';
 if(f.mAsk&&!f.mCall)return ['Wie erreicht Ester ihre Mutter?','Blättere im Frachtblock weiter und melde am Wandapparat den Ballen Baumwolle an. Oder verlange Anka in der Hauptpost.','Dienst und Fracht gehen durch. Nach der Leerfahrt steht im Frachtblock eine ganz gewöhnliche Sendung.'];
 if(f.yDriver&&f.allein&&!f.mCall)return ['Wer ruft auf dem Hof an?','Geh im Hof an den Wandapparat.','Ester wollte sich melden. Sie verlangt Fracht.'];
 if(f.yDriver&&f.mCall)return bestellFrage();
 if(f.yDriver)return ['Was braucht Ester?','Sprich Ester im Hof an und frage sie, was sie braucht.','Auf der Bank in Sarajevo hat sie mir gesagt, welche Frage sie hören will.'];
 if(!f.fender)return [who,'Benutze Esters Foto am hellen Kotflügel des Lastwagens.','Ein schlechtes Stück Handarbeit erkennt der Urheber selbst nach Jahren.'];
 if(!got('bill')&&!f.weighed)return [cargo,'Nimm im Waaghaus den Frachtbrief vom Tisch.','Ibro muss auch für leere Fahrten Buch führen.'];
 if(!f.weighed)return [cargo,'Halte den Frachtbrief an die brennende Lampe'+(f.allein?'.':' oder zeige ihn Ester.'),'Manche Schrift besteht aus winzigen Schatten.'];
 if(!f.yTrust)return [son,'Zeige Ibro den Doppelbeleg. Entscheide, wie Jakov mit dem Namen des Lehrlings umgeht.','Auf dem Wiegeschein steht der Name eines Sechzehnjährigen. Ibro kennt ihn.'];
 if(got('tickets'))return ['Warum ist niemand zugestiegen?','Zeige Ibro die sechs Fahrkarten.','Einer auf dem Hof kennt die Fahrgäste inzwischen beim Namen.'];
 if(!f.ySlit)return [load,'Heb die Plane des Wagens an.','Das Siegel ist heil. Der Stoff hat weniger Glück gehabt.'];
 if(f.allein&&!got('yFishing'))return [load,'Bitte Sead an der Brücke, unter dem Wagen an die Bank zu kriechen. Oder binde den Haken von der Paketwaage an den Leinenrest vom Poller.','Der Lehrling liegt sowieso dauernd unter diesem Wagen.'];
 if(!got('yFishing')&&!got('yHook'))return [load,'Nimm den Reservehaken an der Paketwaage.','An einem Sack Getreide hat immer etwas Halt gefunden.'];
 if(!got('yFishing')&&!got('yRope'))return [load,'Nimm den Leinenrest am Poller im Vordergrund.','Die Männer am Fluss werfen kaum je einen Rest Tauwerk fort.'];
 if(!got('yFishing'))return [load,'Kombiniere Wiegehaken und Leinenrest in der Tasche.','Ein Fischer käme an die Schlaufe heran.'];
 return [load,'Benutze den Haken an der Leine mit der Plane des Lastwagens.','Eine Schlaufe aus Papier hält weniger aus als ein Sack Getreide.'];
}

/* Nach Ibros Geständnis: Wer hat die Wagen für Samstag bestellt? */
function bestellFrage(){
 const wer='Wer hat zwei Wagen zum See bestellt?';
 if(!f.kontor){
  if(!f.kontorAuf&&!got('kontorkey'))return [wer,schluesselBeiSead()?'Geh über die Treppe zur Brücke und frage Sead nach dem Kontor.':'Sag Ibro im Hof, dass du ins Kontor musst.','Nikos Kontor ist abgeschlossen. Einer von den Hadžićs macht dort morgens auf.'];
  if(!f.imKontor)return [wer,'Öffne im Hof die Tür zum Kontor, hinten unter dem Dach.','Ich habe einen Schlüssel, der mir nicht gehört.'];
  if(!f.warned)return [wer,'Heb im Kontor das Telefon ab. Melde dich mit „Hadžić“ und wiederhole danach nur, was der Mann sagt.'+(schluesselBeiSead()?' Oder frage Sead an der Brücke nach den Wagen.':''),anlaeufe('kontor')?'Jede Frage ist eine zu viel. Ibro würde nur wiederholen, was er hört.':'Der Anrufer will Ibro. Wie redet Ibro am Telefon?'];
  if(!got('kopie'))return [wer,'Dreh im Kontor die Kopierpresse auf.','Die Ordner sind verbrannt. Aber in einem Kontor wird jeder Brief zweimal geschrieben.'];
  return [wer,`Halte das Kopierblatt im Kontor ans Fenster. Oder gib es ${f.allein?'Sead an der Brücke':'Ester'}.`,'Die Schrift steht verkehrt herum. Das Papier ist so dünn, dass es keine Rückseite hat.']
 }
 if(!f.blatt)return ['Was hat Veit bestellt?','Stell dich an der Brücke auf die helle Seite und bitte Veit, dir etwas Kleines vorzulesen. Oder sprich mit ihm über den Plinius und nenne ihm das Jahr achtzig.','Sein Blatt steht im Schatten. Was müsste geschehen, damit er selbst ins Licht tritt?'];
 if(f.warned&&!f.tabak)return ['Was will Niko von mir?','Geh von der Brücke in den Tabakladen.','Am Telefon hat er gesagt, wo er auf mich wartet.'];
 return ['Wie kommen wir nach Split?','Geh über die Treppe zurück in den Hof.','Ibro passt auf, wer kommt. Er sollte wissen, dass wir fahren.'];
}

function mostarCombine(a,b){
 const both=(x,y)=>(a===x&&b===y)||(a===y&&b===x);
 if(both('yHook','yRope')){
  drop(a,b);take('yFishing');sound('rope');
  return say('Vor meinem ersten Angelwettbewerb habe ich diesen Knoten im Schlaf geübt.',(f.allein?'p|':'e|')+'Wie hast du abgeschnitten?','Mein Bruder hat mich am Kragen aus dem Fluss gezogen. Ich hatte einen Schwan am anderen Ende.');
 }
 if(both('bill','photo')||both('weight','photo'))return say('Auf dem Bild verschwimmt die Nummer. Der Rand des Kotflügels ist gestochen scharf.');
 if(both('yHook','hand'))return say('So müsste ich den Fund als frühen Versuch eines Kleiderständers veröffentlichen. Mit einer falschen Deutung komme ich aus.');
 if(both('tickets','photo'))return say('Auf der Aufnahme erkenne ich mich selbst besser als die Leute, die an dem Abend wirklich dort waren.');
}

async function coastLight(viaCamera){
 if(f.weighed)return say('Die Kerben sind tief genug. Wer da geschrieben hat, hat die Feder beinahe durchs Holz gedrückt.');
 if(viaCamera){
  await say('Ester, du hast in Wien doch mal einen Brief lesbar gemacht, den dein Vermieter ausradiert hatte.','e|Du meinst die Mieterhöhung. Ich habe sie ihm fein säuberlich abfotografiert. Vor dem Radieren.','Diesmal bin ich dafür wohl zu spät.','e|Einen Augenblick. Die Sonne streift gerade noch den Rand meines Spiegels.');
  sound('shutter');wipe('flash');
 }else{
  sound('paper');await say('So dicht am Lampenglas riecht das Papier nach verbranntem Haar.','p|Das ist dein Ärmel, Herr Doktor.');
 }
 f.weighed=true;weg('licht',viaCamera?'ester':'laterne');drop('bill');take('weight');sound('reveal');
 note('Der Frachtbrief für Wagen 17 war die Schreibunterlage für den Wiegeschein. Zwischen Meldung und Ausfahrt liegen vierhundert Kilo Unterschied. Als Fahrer ist Sead Hadžić eingetragen.');
 await say('In den Rillen auf der Rückseite steht „Wagen 17, Ausfahrt am 22. März, 3.260 Kilo“. Darunter steht ein Fahrer.',beide('Vierhundert Kilo Luft. Die haben in Mostar wohl einen besonders schweren Frühling.'),'S. Hadžić. Das ist Ibros Junge. Der kann doch noch gar nicht fahren.');
}

async function coastIbro(k){
 if(k==='tickets'){
  if(f.yDriver)return say('p|Mehr weiß ich nicht. Und das war schon zu viel.');
  const a=await ask('p','Gefunden ist etwas anderes als gegeben. Das kann ich jetzt sogar deinem Bruder schwören.','Erzähl mir von der Fahrt.','Wie geriet dein Junge da hinein?','Wer hat den Wagen bezahlt?');
  if(a===1)await say('p|Er saß zu Hause über seinen Vokabeln. Niko hat eine ganze Lage Blankoscheine von ihm unterschreiben lassen. Einer für jeden Tag seiner Lehre.','Wie lange geht die noch?','p|Gestern hätte ich gesagt, noch zwei Jahre.');
  if(a===2)await say('p|Dora hat mich bezahlt. Und ehe ich den Lohn in die Tasche stecken konnte, hatte sie mir schon die diesjährige Steuer abgezogen.',...je(['e|Dann hat sie dich gern. Bei mir rechnet sie bis ins nächste Jahr.'],['Dann hat sie dich gern. Bei mir hat sie die vom nächsten Jahr gleich mit abgezogen.']));
  await say('p|Dora hat mir die sechs Karten vor der Abfahrt zugesteckt. Wer einen Laster anhält, sucht zuerst in den Taschen. Unter meinem Frühstück sucht keiner.',
   beide('Wozu Fahrkarten, wenn sie bei dir hinten sitzen?'),
   'p|Für die Gendarmen. Der Autobus nach Split bleibt jede zweite Woche liegen. Da sammelt man eben Fahrgäste ein.',
   'Und da liegen die Karten seit Samstag.',
   'p|Am Sonntag hing schon das Blei dran. Mit Seads Namen. Und mir schauen sie auf die Finger, sobald ich bloß die Plane abwische.');
  await say('Niko schreibt mit eigener Hand „leer“. Und dann lässt er den Wagen unterwegs anhalten?',
   'p|Weil er es selbst geglaubt hat. Der Siebzehner fährt jeden Samstag leer nach Imotski und voll zurück. Mit Kisten, nach denen ich nicht frage. Den Schein dafür lässt er keinen anderen unterschreiben.',
   beide('Und wo der Chef unterschreibt, hebt kein Gendarm die Plane.'),
   'p|Deshalb wollte Dora den Siebzehner und keinen sonst. Bloß die Waage war nicht eingeweiht. Um eins lag ihr Schein auf seinem Tisch. Vierhundert Kilo zu viel.',
   'Da wart ihr längst unterwegs.',
   'p|Hinter Široki Brijeg. Er brauchte nur in Imotski anzurufen. Da stehen seine Leute samstags sowieso und warten auf die Kisten.');
  await say('p|Ich saß am Steuer. Dora und die fünf anderen hinten. Kurz vor dem See stand ein Wagen quer. Dora hat die Männer deines Bruders erkannt.','Und die sechs?','p|Alle runter. Da war ein Weg in den Büschen. Ich bin zum See weiter, damit seine Männer mir folgen.',f.allein?'Wie lange warst du weg? Als Ester ankam, stand dort bloß der Wagen.':'e|Wie lange warst du weg? Als ich ankam, stand dort bloß der Wagen.','p|Eine Viertelstunde. Ich lag hinter der Mauer und hab meiner Frau im Geist schon alles gebeichtet, sogar die Sache mit dem Kegelabend.','Was hatten die Männer gegen Dora?','p|Sie macht ihm seit dem Herbst die Bücher. Dabei hat sie entdeckt, dass für jeden Laster zweimal Geld kommt. Von diesem deutschen Erzankäufer Veit und von einem Büro in Zadar.',beide('Seit Samstag fehlt von allen sechs jede Nachricht.'),'p|Heute früh kam ein Telegramm aus Split. Pension Jadran. Dora und ihre Begleiter hätten dort am Sonntag die Zimmer bezogen.','Ich hätte den Fall für meinen Vortrag in Sarajevo gebrauchen können.',(f.allein?'p|':'e|')+'Welchen Teil?','Über den Wert einer schriftlichen Quelle, sobald ein zweiter Zeuge auftaucht.');
  f.yDriver=true;await bestellung();
  if(f.allein){sound('telefon');return say('0|Am Wandapparat klingelt es.','p|Das ist nicht für mich. Ich bin taub.')}
  if(f.mCall)return;
  return say('e|Eines noch, bevor wir weitersuchen.','Ja?','e|Auf der Bank habe ich dir gesagt, was du mich fragen sollst.')
 }
 if(k==='weight'){
  if(f.yTrust)return say('p|Den Rest meines Lebens kann ich auch ohne diese Zahlen auswendig.');
  if(!f.fender)return say('p|Wagen 17. Die Nummernschilder lagen zur Inspektion alle in einem Eimer. Deine Frage ist, ob der Siebzehner am Samstag wirklich am See war.');
  await say('Ibro. Hier steht Seads Name.','p|Niko hat ihm versprochen, dass er mit achtzehn den ersten Laster bekommt. Er ist sechzehn. Und jetzt fährt er auf dem Papier schon Menschen über die Berge.',beide('Der Schein ist eine Fälschung?'),'p|Die Unterschrift ist echt. Der Rest nicht. Niko meint, solange ich den Mund halte, fragt niemand nach dem Unterschied.','Und wer saß am Steuer?','p|Ich habe gerade gesagt, dass ich den Mund halte.');
  const a=await ask('p','Und wenn morgen jemand wegen der vierhundert Kilo fragt?','Auf meiner Abschrift gibt es keinen Lehrling.','Ich stehe deinem Jungen als Zeuge bei.','Dein Sohn soll selbst über das Blatt entscheiden.');
  f.yTrust=true;f.ySon=a;
  if(a===0)await say('Ich habe hier die Zahlen und das Datum. Der Rest war wohl unleserlich.','p|Für einen Mann, der vom Lesen lebt, bist du erstaunlich kurzsichtig.');
  if(a===1)await say('Ich kenne seine Schrift. Er hat im Abendkurs als Einziger auf der zweiten Seite noch leserlich geschrieben.','p|Er sagt, du hast ihn einmal gelobt. Ich hab ihm nie geglaubt.');
  if(a===2)await say('p|Dann komme ich heute mit einem Auftrag für ihn nach Hause. Er wollte immer mal was Wichtiges machen.','Der Wunsch vergeht.');
  drop('weight');note('Sead wird als Fahrer geführt, obwohl er erst sechzehn ist. Mit diesem Namen hält Niko Ibro den Mund zu.');
  await say('p|Seit Sonntag hängt auch noch Blei an der Plane. Im Plombenbuch steht S. Hadžić. Geht es auf, war es mein Junge.','Was ist denn noch im Wagen?','p|Das hat Niko mich dreimal gefragt. Ich hab dreimal gesagt, nichts.',f.allein?'Dann frage ich lieber nicht.':'e|Dann fragen wir lieber nicht.',
   'p|Auf der Sitzbank liegt Mohn. Das darf ein Mann ja wohl noch sehen. Und der Riss in der Plane steht in keinem Buch.');
  note('Das Siegel am Wagen hängt an Seads Namen und muss heil bleiben. Ibro darf mir nichts geben. Von einem Riss in der Plane hat er trotzdem gesprochen.');
  return
 }
 if(k==='photo'){
  f.yPhoto=true;
  return say('p|Die Beule hat Niko schon mal auf Papier gesehen.',beide('Also war da schon jemand mit einer Kamera?'),'p|Ein Mann von der Versicherung mit einem Bleistift. Dein Bruder musste ihm erklären, wie das Auto beim Parken mit einem Baum zusammenstößt.');
 }
 if(k==='bill')return say('p|Seine Unterschrift ist echt. Sie ist an der Stelle extra fett, wo das Papier schon eingedrückt war.');
 if(k==='yHook'||k==='yFishing')return say('p|Meine erste Forelle hab ich mit einem Nagel gefangen. Mein Vater hat den ganzen Abend versucht, den Fensterladen zu richten.');
 return talk('p','truck.p','Wie lange bleibst du diesmal, Jakove?',()=>[
  f.yDriver&&!schluesselBeiSead()&&!got('kontorkey')&&!f.kontorAuf&&['schluessel','Ich müsste ins Kontor.',()=>{take('kontorkey');return say('p|Mein Rock hängt da. In der linken Tasche ist ein Loch, in der rechten nicht.','Und der Schlüssel?','p|Ich bin draußen beim Öl. Ich habe nichts gehört.')}],
  ['veit',f.pencils?'Was hat Niko mit Veit zu tun?':'Was will der Deutsche an der Brücke?',()=>say('p|'+(f.pencils?'':'Veit? ')+'Wenn dein Bruder von Veit redet, sagt er „mein Geologe“. Wenn Veit von deinem Bruder spricht, sagt er „mein Fahrer“.',beide('Die beiden müssten sich mal unterhalten.'),'p|Das tun sie dauernd. Ich habe den Eindruck, jeder hört bloß seinen eigenen Satz.')],
  ['familie','Wie geht es deiner Familie?',()=>say('p|Sead lernt jetzt bei deinem Bruder. Am Sonntag hat er sich extra die Hände eingeschmiert, damit ihn die Mädchen für einen Schlosser halten.','Und?','p|Seine Mutter hat ihn für einen Schweinehund gehalten. Den Anzug schrubbt sie immer noch.')],
  ['arbeit','Habt ihr hier Arbeit für mich?',()=>say('p|Hätten wir. Nachts fährt einer von hier leere Kisten zum Bahnhof.','Ich habe einen Doktortitel.','p|Deshalb sage ich ja nachts.')]
 ])
}

function yard(){
 hot('fender','Heller Kotflügel',74,68,11,12,65,'Abtasten',async k=>{
  if(f.fender)return say('Papas Hammer hatte eine Kerbe in der Bahn. Hier hat er sich gleich sechsmal verewigt.');
  if(k!=='photo'&&!f.yPhoto)return say('Sämtliche Wagen im Hof tragen solche Flicken. Die Firma ist sehr stolz auf ihre einheitliche Erscheinung.',f.allein?'Und die Nummernschilder fehlen. Auf Esters Abzug sieht man wenigstens jede Niete.':'e|Und die Nummernschilder fehlen. Auf meinem Abzug sieht man wenigstens jede Niete.');
  f.fender=true;note('Unter der letzten Niete am Wagen vom See sitzt die schiefe Kerbe von Vaters Hammer. Hier auf dem Hof steht derselbe Lastwagen. Innen im Blech steht die 17.');
  await say('Der Flicken stimmt bis auf die schiefe Kerbe unter der letzten Niete. Innen ist die Siebzehn ins Blech geschlagen.','p|Dein Bruder ist damals einen ganzen Tag lang ohne Haube herumgefahren. „Schau, was mir der Kleine gemacht hat.“','Er hat mich nie auch nur in die Nähe der Werkstatt gelassen.','p|Er hat die Werkstatt gern. Dich hat er lieber gehabt.');
 },'Im hellen Blech sieht man jede Delle. Die Nummer am Kühler fehlt.','photo');
 hot('bill','Frachtblock',13,79,14,11,24,f.weighed||got('bill')?'Blättern':'Nehmen',async()=>{
  if(f.weighed||got('bill')){f.mBale=true;return say('Auf der nächsten Seite steht „ein Ballen Baumwolle“. Manchmal gibt es hier auch einen ganz gewöhnlichen Dienstag.')}
  take('bill');sound('paper');await say('„Wagen 17. Leerfahrt nach Imotski. 2.860 Kilo.“ Niko hat am Samstag selbst unterschrieben.',...je(['e|Der Chef persönlich? Für einen leeren Wagen?','Er unterschreibt sonst nur, was Geld bringt.','e|Und quer durch seinen Namen läuft ein Schnitt.','Nur eine Rille. Da ist jemand mit einer sehr harten Feder drübergefahren.'],['Der Chef persönlich, für einen leeren Wagen. Er unterschreibt sonst nur, was Geld bringt.','Quer durch seinen Namen läuft eine Rille. Da ist jemand mit einer sehr harten Feder drübergefahren.']));
 },'Die obere Seite wellt sich unter der Unterschrift.');
 hot('apparat','Wandapparat',0,0,0,0,0,'Telefonieren',yardPhone,'Ein Apparat für den ganzen Hof. Der Hörer riecht nach Öl, die Muschel nach Tabak.');
 hot('yLamp','Stalllaterne',pcX(85),pcY(169),pcX(66),pcY(85),[227,360],'Anfassen',async k=>{
  if(k==='bill')return coastLight(false);
  if(k==='weight')return say('Der zweite Schriftzug hebt sich selbst im schwachen Licht vom Papier ab.');
  if(k==='photo')return say('Das Licht macht meinen Anzug braun. Für die Ermittlung eine kleine, für die Mode eine große Katastrophe.');
  return say('Halte ich sie tiefer, werfen die Kratzer im Tisch Schatten wie Eisenbahnschienen. Auf Papier müsste das auch gehen.');
 },'Die Flamme flackert über dem Waagtisch.','bill weight photo');
 if(!got('yHook')&&!got('yFishing')&&!got('tickets'))
 hot('scale','Paketwaage',10,58,17,22,25,'Anfassen',async k=>{
  if(k==='hand')return say('p|Ein Pfund und ein bisschen.','Der erste Mensch seit fünfhundert Jahren, der die Hand eines Gastes gewogen hat.','p|Und wie war ich?');
  take('yHook');sound('chain');await say('Am Fuß der Waage hängt ein zweiter Haken.','p|Der hat jahrelang den Postbeutel gehalten. Jetzt darf nur noch der Herr Direktor an die Post.','Und wohin mit dem Herrn Direktor?','p|Der ist für die Waage zu schwer.');
 },'Am Fuß liegt ein zweiter Haken, blank bis auf einen Faden Sackleinen.','hand');
 if(!got('yRope')&&!got('yFishing')&&!got('tickets'))
 hot('yBollard','Poller mit Leine',pcX(863),pcY(457),pcX(127),pcY(77),[776,432],'Anfassen',async()=>{
  sound('rope');take('yRope');await say('Ein ganzer Meter Restleine. Der Kahn bleibt, wo er ist.',(f.allein?'p|':'e|')+(f.allein?'Bei euch sagt man das besser dazu.':'In deiner Familie erwähnt man das vorsichtshalber?'),'Niko hat hier einmal ein Boot losgemacht. Vater hat es in Čapljina abgeholt. Mit einem sehr strengen Herrn von der Polizei.');
 },'Ein loses Ende ist zwischen die schweren Windungen gestopft.');
 hot('tarp','Versiegelte Plane',91,53,15,28,82,'Anheben',async k=>{
  if(got('tickets')||f.yDriver)return say('Das Siegel ist noch dran. Hinter der Bank liegt ein einzelnes Mohnkorn.');
  f.ySlit=true;
  if(k==='yHook')return say('Mit dem ausgestreckten Arm reicht der Haken gerade bis zum Sitzbrett. Dahinter ist noch eine Handbreit Luft.');
  if(k==='yRope')return say('Das Seil gleitet über die Papierschlaufe hinweg.');
  if(k!=='yFishing')return say('Das Siegel sitzt fest. Durch einen schmalen Riss sehe ich unter der Bank eine Tüte mit einer Papierschlaufe.',(f.allein?'p|Von hier sieht man nur deinen Hintern.':'e|Ich sehe nur deinen Hintern.'),'Der Riss ist wirklich sehr schmal.');
  if(!f.yTrust)return say('p|Jakove, lass die Hände davon. An dem Blei hängt ein Name, und es ist nicht deiner.','Wessen dann?','p|Frag das Papier. Von mir hast du nichts.');
  sound('rope');await wait(250);sound('paper');drop(k);take('tickets');weg('plane','angel');
  note('Eine Bäckertüte hinter der Bank enthält sechs Fahrscheine nach Split. Keiner wurde entwertet. Das Bleisiegel ist noch ganz.');
  await say('Da ist die Schlaufe. Langsam …',beide('Sechs Fahrkarten nach Split. Und ein paar Krümel.'),'p|Der Mohn ist von meinem Frühstück.','Du hast doch heute gesagt, du bist der Mann für die Pakete.','p|In meinem Vertrag steht nirgends, wie groß die Pakete sein müssen.');
 },'Die Plombe ist frisch. Weiter unten hat das Segeltuch einen Riss.','yHook yRope yFishing tickets');
 hot('bruecke','Treppe zur Brücke',0,0,0,0,0,'Gehen',()=>go('bruecke',88,-1),'Oben an der Alten Brücke wird gesungen. Die Treppe ist die Abkürzung.');
 if(f.yDriver)hot('kontor','Tür zum Kontor',0,0,0,0,0,'Öffnen',async k=>{
  if(k==='kontorkey'||got('kontorkey')&&!k){f.kontorAuf=true;drop('kontorkey');sound('lock')}
  if(!f.kontorAuf)return say('Abgeschlossen. Hier schließt sonst nur der Lehrling auf.');
  return go('kontor',64,-1)
 },'Unter dem Dach, hinter den letzten Pfosten. „Spedition Soldo. Eintritt nach Anruf.“','kontorkey');
 npc('p',coastIbro,'Ibro hat sich für heute den besten Rock angezogen. Am Ellbogen steckt noch eine Stecknadel.','tickets photo bill weight yFishing yHook');
 if(roomActors.e)npc('e',async k=>{
  if(k==='bill')return coastLight(true);
  if(k==='tickets')return say('e|David sammelt Fahrscheine. Nach jeder Reise schickt er mir einen. Inzwischen kann ich an der Form des Lochs erkennen, welcher Schaffner Dienst hatte.');
  if(k==='weight')return say('e|Man kann sechs Menschen so schwer machen, dass in einem ganzen Land kein Platz mehr für sie ist. Dann schreibt einer „leer“ auf einen Zettel.');
  return talk('e','truck.e','Ganz schön kalt hier, sobald die Sonne hinter den Dächern ist.',()=>[
   !f.mAsk&&['brauchst','Was brauchst du?',needs],
   ...(f.mCall?afterCall():[]),
   ['freude','Freust du dich nicht?',()=>say('e|Doch. Die da drüben riskieren einen Krieg, und ich finde es richtig.','e|Und ich rechne aus, wie weit es von hier bis zum Meer ist.')],
   ['see','Was war am See, bevor du den Wagen gefunden hast?',()=>say('e|Ein Wagen ohne Licht ist an mir vorbeigefahren. Ich habe so viel Staub geschluckt, dass ich erst wieder atmen konnte, als ich am Wasser war.','Hast du jemanden erkannt?','e|Ich habe gehofft, dass David hinten sitzt und mir die Zunge herausstreckt. Es war niemand zu sehen.')],
   ['abend','Erinnerst du dich an unseren letzten Abend hier?',()=>say('e|Du hast mit einem Jungen gewettet, dass du von der Brücke springst.','Ich hatte den Anzug schon ausgezogen.','e|Du hast ihm dann fünf Dinar dafür gegeben, dass er es niemandem erzählt.','Vier.','e|Er wollte mir die Geschichte für drei verkaufen.')],
   ['vertrauen','Wem vertraust du auf diesem Hof?',()=>say('e|Ibro. Er hatte David zum Bajram versprochen, ihm einen Drachen zu bauen.','Hat er sein Wort gehalten?','e|Er hat ein Telegramm nach Wien geschickt. „Fenster auf.“ Zwei Minuten später war das Ding da. Mit dem Postboten.')]
  ])
 },'Ester hat den Deckel auf dem Objektiv. Das ist ihre Art, Ibro in Ruhe zu lassen.','photo weight tickets bill');
}
