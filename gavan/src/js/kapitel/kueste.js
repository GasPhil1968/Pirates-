'use strict';
// In Mostar and Split the same evidence has a public face and a private cost.
// Physical objects stay in the regular bag. No separate investigation screen.
Object.assign(inventory,{
 bill:[8,'Frachtbrief','Wagen 17. „Leer nach Imotski, 2.860 kg.“ Quer durch Nikos Unterschrift laufen ganz feine Rillen.'],
 weight:[12,'Doppelbeleg','Nikos Unterschrift und die Rillen des Wiegescheins. 2.860 gegen 3.260 Kilo.'],
 yHook:[13,'Wiegehaken','Einer von Ibros Reservehaken. Seine Spitze ist stumpf, das Auge am Schaft fast kreisrund.'],
 yRope:[15,'Rest einer Leine','Ein Stück dünne Hanfleine. Sie riecht nach der Neretva und einem ziemlich toten Fisch.'],
 yFishing:[15,'Haken an Leine','Ein Mastwurf, zwei halbe Schläge. Dafür bekam ich mit zwölf die Erlaubnis, allein ans Ufer zu gehen.'],
 tickets:[10,'Sechs Fahrkarten','Nach Split, alle sechs ohne Loch. Ein ordentlicher Packen steifer Pappe.'],
 tag:[28,'Namensschild','Am Gepäckzettel hängt ein ablösbares Schildchen. Auf cremefarbenem Papier steht in grüner Tinte „D. Winter, Jadran 4“.'],
 wash:[25,'Wäschebon','Unterschrift der Wäscherin. Für die Zimmer 2, 4 und 5 gingen alle sechs Garnituren ungebraucht zurück.'],
 log:[17,'Meldeabschrift','Dora Winter mit fünf Begleitern. Sechs Unterschriften in identischer Handschrift. Auf jeder Zeile ein verwischtes Datum.'],
 yFalse:[12,'Zwei Listen','Am 23. März rechnet die Pension sechs Betten ab. Die Wäscherin bekam alle sechs Laken unbenutzt zurück.'],
 yBlank:[11,'Hauskuvert','Ein leeres Kuvert der Pension Jadran mit dem winzigen goldenen Bett auf der Lasche.'],
 yFilled:[8,'Dickes Kuvert','Das Kuvert sieht gut gefüllt aus. Auf der glatten Vorderseite fehlt jede Spur von Tinte.'],
 yNamed:[27,'Doras Name','Das Namensschild klebt sauber auf dem Hauskuvert. Der Umschlag ist so dünn, dass er in der Zugluft raschelt.'],
 yDecoy:[8,'Doppelgänger','Doras Name, das goldene Bett und sechs Fahrkarten. Aus zwei Schritten Entfernung sehe ich selbst keinen Unterschied.'],
 mail:[11,'Doras Brief','„Ester, wenn der Kleine wieder da ist, sag ihm, seine Mutter weiß noch, was bei Gavan stehen blieb.“'],
 copy:[12,'Durchschlag','Zwei Zahlungseingänge für jeden Laster. Veits Kürzel in Blau, dahinter der Stempel eines Kontors in Zadar.']
});

async function coastStart(c){
 if(c===2){
  s.bag=['hand','photo'];
  for(const key of ['weighed','fender','yTrust','yDriver','ySon','ySlit','yPhoto'])delete f[key];
  sound('truck');
  note('27. März, Mostar. In Belgrad hat das Militär die Regierung gestürzt. Hier am Fluss schließt Niko den Hof. Ibro hat noch den Schlüssel.');
  if(f.warned)await say('p|Wenn ein gewisser Herr aus Paris kommt, soll ich mich taub stellen.','Wie viel zahlt mein Bruder dafür?','p|Wie bitte?','e|Ich dachte, er erwartet uns beim Tabakladen.','Mein Bruder lässt sich ungern überraschen.','e|Das habt ihr gemeinsam.');
  else await say('p|Dein Bruder hat einen Boten am Bahnhof stehen. Der sucht seit zwei Stunden einen großen Herrn in einem französischen Anzug.','e|Da hat sich der Umweg durch die Gärten ja gelohnt.','Der Anzug ist aus Travnik.','p|Dann hatte der Mann sowieso keine Aussicht auf Erfolg.');
  await say('p|Die Armee hat gerade sämtliche Wagen beschlagnahmt. An der Brücke wartet ein Deutscher, der behauptet, die Wagen gehören ihm.','Und Niko?','p|Lässt mich nachsehen, ob wir genug Benzin für beide haben.','Ester hat am Samstag einen unserer Wagen am Roten See gesehen. Wir vermissen sechs Menschen.','p|Seit einundzwanzig Jahren bin ich hier der Mann für die Pakete. Bis Feierabend wäre ich das gern noch.');
 }else{
  s.bag=['hand','photo','tickets'];
  for(const key of ['clean','mirror','offer','route','yBell'])delete f[key];
  note('29. März, Split. Laut Telegramm wohnen Dora und die anderen seit Sonntag in der Pension Jadran. Ihre Fahrkarten sind bei mir.');
  await say('e|Der Mann am Kai hat sich in Mostar mit einem Bootsmann unterhalten.','Hauptmann Radović. Ihm verdanke ich eine Grabungsgenehmigung und drei sehr unangenehme Nachmittage.','e|Er hatte gestern noch einen Schnurrbart.','Zum Glück hat seine Uhr immer noch den Sprung im Glas. Männer gibt es in Split ja einige.','e|Auf dem Dampfer dort war David als kleiner Junge. Er hat die ganze Fahrt unter einem Tisch verbracht.','Seekrank?','e|Blinder Passagier. Er wollte seiner Mutter in Dubrovnik zum Namenstag gratulieren.');
 }
}

function coastObjective(){
 if(s.ch===2){
  const who='Welcher Wagen war am See?',cargo='Was hat Niko überhaupt abgerechnet?',son='Wessen Zukunft hängt an diesen vierhundert Kilo?',load='Was ist in Wagen 17 zurückgeblieben?';
  if(!f.fender)return [who,'Benutze Esters Foto am hellen Kotflügel des Lastwagens.','Ein schlechtes Stück Handarbeit erkennt der Urheber selbst nach Jahren.'];
  if(!got('bill')&&!f.weighed)return [cargo,'Nimm im Waaghaus den Frachtbrief vom Tisch.','Ibro muss auch für leere Fahrten Buch führen.'];
  if(!f.weighed)return [cargo,'Halte den Frachtbrief an die brennende Lampe oder zeige ihn Ester.','Manche Schrift besteht aus winzigen Schatten.'];
  if(!f.yTrust)return [son,'Zeige Ibro den Doppelbeleg. Entscheide, wie Jakov mit dem Namen des Lehrlings umgeht.','Welchen Grund hätte Ibro, eine Zahl auf einem Blatt zu fürchten?'];
  if(got('tickets'))return ['Warum ist niemand zugestiegen?','Zeige Ibro die sechs Fahrkarten.','Einer auf dem Hof kennt die Fahrgäste inzwischen beim Namen.'];
  if(!f.ySlit)return [load,'Untersuche die Plane des Wagens.','Das Siegel ist heil. Der Stoff hat weniger Glück gehabt.'];
  if(!got('yFishing')&&!got('yHook'))return [load,'Nimm den Reservehaken an der Paketwaage.','An einem Sack Getreide hat immer etwas Halt gefunden.'];
  if(!got('yFishing')&&!got('yRope'))return [load,'Nimm den Leinenrest am Poller im Vordergrund.','Die Männer am Fluss werfen kaum je einen Rest Tauwerk fort.'];
  if(!got('yFishing'))return [load,'Kombiniere Wiegehaken und Leinenrest in der Tasche.','Ein Fischer käme an die Schlaufe heran.'];
  return [load,'Benutze den Haken an der Leine mit der Plane des Lastwagens.','Eine Schlaufe aus Papier hält weniger aus als ein Sack Getreide.'];
 }
 const guest='Haben die sechs hier geschlafen?',spy='Wer beobachtet die Rezeption?',cover='Wie bleibt der Schein gewahrt?',fate='Wem traue ich mit Doras Beweisen?';
 if(!f.clean){
  if(!got('log'))return [guest,'Betritt die Pension unter dem Bettschild und lies das Gästebuch.','Die Pension verdient an jeder belegten Nacht.'];
  if(!got('wash'))return [guest,'In der Pension liegt ein rosa Bon auf der Kommode. Nimm ihn.','Die Hausarbeit hinterlässt ihre eigene Buchhaltung.'];
  return [guest,'Kombiniere die Meldeabschrift mit dem Wäschebon.','Die Wirtin und die Wäscherin haben denselben Sonntag sehr verschieden erlebt.'];
 }
 if(!f.yBell)return [spy,'Betätige die kleine goldene Glocke neben dem Gästebuch.','Selbst bei verlassener Rezeption hört irgendjemand den Ruf der Kundschaft.'];
 if(!f.mirror)return [spy,'Beobachte den Gang im großen Spiegel in der Pension.','Ein Mann kann sich hinter einer Ecke verstecken. Sein Spiegelbild manchmal nicht.'];
 if(!f.offer)return [spy,'Zeige Vuk an der Riva die beiden Listen oder sprich ihn auf die falschen Gäste an.','Die Uhr kenne ich aus Sarajevo. Die sechs Namen kennt er von hier.'];
 if(!got('mail')){
  if(!got('tag')&&!got('yNamed')&&!got('yDecoy'))return [cover,'Nimm das Namensschild an den Koffern draußen an der Riva.','Reisende schreiben ihren Namen auf vieles, das zusammen mit ihnen ankommen soll.'];
  if(!got('yDecoy'))return [cover,got('yNamed')?'Kombiniere das beschriftete Kuvert mit den Fahrkarten.':got('yFilled')?'Bringe das Namensschild am dicken Kuvert an.':'Kombiniere das Hauskuvert in der Tasche mit dem Namensschild und den sechs Fahrkarten.','Aus der Ferne erkennt man die grüne Schrift und die Dicke des Briefes. Den Inhalt sieht niemand.'];
  return [cover,'Benutze den Doppelgänger am Postfach der Pension.','Der Flur ist kurz. Ein Griff genügt.'];
 }
 if(!f.route)return [fate,'Gib Vuk den Durchschlag oder stecke ihn an der Riva in den Briefkasten. Jakov bestätigt die Entscheidung vor der Übergabe.','Ein Blatt kann auch dann nützlich sein, wenn es nie wieder jemand zu Gesicht bekommt.'];
 return ['Wo ist Dora jetzt?','Sprich draußen an der Riva mit Ester.','„Der Kleine“ ist ein Name, mit dem ich in Split noch nie angesprochen wurde.'];
}

function coastCombine(a,b){
 const both=(x,y)=>(a===x&&b===y)||(a===y&&b===x);
 if(s.ch===2){
  if(both('yHook','yRope')){
   drop(a,b);take('yFishing');sound('rope');
   return say('Vor meinem ersten Angelwettbewerb habe ich diesen Knoten im Schlaf geübt.','e|Wie hast du abgeschnitten?','Mein Bruder hat mich am Kragen aus dem Fluss gezogen. Ich hatte einen Schwan am anderen Ende.');
  }
  if(both('bill','photo')||both('weight','photo'))return say('Auf dem Bild verschwimmt die Nummer. Der Rand des Kotflügels ist gestochen scharf.');
  if(both('yHook','hand'))return say('So müsste ich den Fund als frühen Versuch eines Kleiderständers veröffentlichen. Mit einer falschen Deutung komme ich aus.');
  if(both('tickets','photo'))return say('Auf der Aufnahme erkenne ich mich selbst besser als die Leute, die an dem Abend wirklich dort waren.');
 }else{
  if(both('log','wash'))return coastLaundry();
  if(both('tickets','yBlank')||both('tickets','yNamed')){
   const named=got('yNamed');drop(a,b);take(named?'yDecoy':'yFilled');sound('paper');
   return say('Die Fahrkarten rutschen bis in die Ecken.','e|Stell dir den Schaffner vor, wenn zum ersten Mal sechs Fahrgäste zusammen in einem Umschlag reisen.');
  }
  if(both('tag','yBlank')||both('tag','yFilled')){
   const filled=got('yFilled');drop(a,b);take(filled?'yDecoy':'yNamed');sound('tear');
   return say('Selbst die grüne Vier ist heil geblieben.','e|Als Dora mich das erste Mal abrechnete, war ich zwei Monate überzeugt, es wäre eine Neun.');
  }
  if(both('tickets','tag'))return say('Sechs Fahrscheine aus Mostar, ein Koffer mit einer Marke aus Zadar. Sogar das Gepäck war schon öfter im Ausland als mein Vater.');
  if(both('copy','mail'))return say('Dora hat früher jede unbezahlte Rechnung genau so gefaltet. Die schlimmsten hat sie mir persönlich unter der Tür durchgeschoben.');
 }
}

async function coastLight(viaCamera){
 if(f.weighed)return say('Die Kerben sind tief genug. Wer da geschrieben hat, hat die Feder beinahe durchs Holz gedrückt.');
 if(viaCamera){
  await say('Ester, du hast in Wien doch mal einen Brief lesbar gemacht, den dein Vermieter ausradiert hatte.','e|Du meinst die Mieterhöhung. Ich habe sie ihm fein säuberlich abfotografiert. Vor dem Radieren.','Diesmal bin ich dafür wohl zu spät.','e|Einen Augenblick. Die Sonne streift gerade noch den Rand meines Spiegels.');
  sound('shutter');wipe('flash');
 }else{
  sound('paper');await say('So dicht am Lampenglas riecht das Papier nach verbranntem Haar.','p|Das ist dein Ärmel, Herr Doktor.');
 }
 f.weighed=true;drop('bill');take('weight');sound('reveal');
 note('Der Frachtbrief für Wagen 17 war die Schreibunterlage für den Wiegeschein. Zwischen Meldung und Ausfahrt liegen vierhundert Kilo Unterschied. Als Fahrer ist Sead Hadžić eingetragen.');
 await say('In den Rillen auf der Rückseite steht „Wagen 17, Ausfahrt am 22. März, 3.260 Kilo“. Darunter steht ein Fahrer.','e|Vierhundert Kilo Luft. Die haben in Mostar wohl einen besonders schweren Frühling.','S. Hadžić. Das ist Ibros Junge. Der kann doch noch gar nicht fahren.');
}

async function coastIbro(k){
 if(k==='tickets'){
  const a=await ask('p','Ach, du meine Güte. Dora hat mir die sechs Karten vor der Abfahrt zum Aufheben gegeben. Ich hab sie in die Tüte mit den Kifle gesteckt.','Erzähl mir von der Fahrt.','Wie geriet dein Junge da hinein?','Wer hat den Wagen bezahlt?');
  if(a===1)await say('p|Er saß zu Hause über seinen Vokabeln. Niko hat eine ganze Lage Blankoscheine von ihm unterschreiben lassen. Einer für jeden Tag seiner Lehre.','Wie lange geht die noch?','p|Gestern hätte ich gesagt, noch zwei Jahre.');
  if(a===2)await say('p|Dora hat mich bezahlt. Und ehe ich den Lohn in die Tasche stecken konnte, hatte sie mir schon die diesjährige Steuer abgezogen.','e|Dann hat sie dich gern. Bei mir rechnet sie bis ins nächste Jahr.');
  await say('p|Ich saß am Steuer. Dora und die fünf anderen hinten. Kurz vor dem See stand ein Wagen quer. Dora hat die Männer deines Bruders erkannt.','Und die sechs?','p|Alle runter. Da war ein Weg in den Büschen. Ich bin zum See weiter, damit seine Männer mir folgen.','e|Wie lange warst du weg? Als ich ankam, stand dort bloß der Wagen.','p|Eine Viertelstunde. Ich lag hinter der Mauer und hab meiner Frau im Geist schon alles gebeichtet, sogar die Sache mit dem Kegelabend.','Was hatten die Männer gegen Dora?','p|Sie hat entdeckt, dass für jeden Laster zweimal Geld kommt. Von diesem deutschen Erzankäufer Veit und von einem Büro in Zadar.','e|Seit Samstag fehlt von allen sechs jede Nachricht.','p|Heute früh kam ein Telegramm aus Split. Pension Jadran. Dora und ihre Begleiter hätten dort am Sonntag die Zimmer bezogen.','Ich hätte den Fall für meinen Vortrag in Sarajevo gebrauchen können.','e|Welchen Teil?','Über den Wert einer schriftlichen Quelle, sobald ein zweiter Zeuge auftaucht.');
  f.yDriver=true;
  await startChapter(3);return
 }
 if(k==='weight'){
  if(f.yTrust)return say('p|Den Rest meines Lebens kann ich auch ohne diese Zahlen auswendig.');
  if(!f.fender)return say('p|Wagen 17. Die Nummernschilder lagen zur Inspektion alle in einem Eimer. Deine Frage ist, ob der Siebzehner am Samstag wirklich am See war.');
  await say('Ibro. Hier steht Seads Name.','p|Niko hat ihm versprochen, dass er mit achtzehn den ersten Laster bekommt. Er ist sechzehn. Und jetzt fährt er auf dem Papier schon Menschen über die Berge.','e|Der Schein ist eine Fälschung?','p|Wenn dein Bruder erfährt, dass ich das gesagt habe, geht der Junge heute zu Fuß nach Hause. Wenn er Glück hat.');
  const a=await ask('p','Und wenn morgen jemand wegen der vierhundert Kilo fragt?','Auf meiner Abschrift gibt es keinen Lehrling.','Ich stehe deinem Jungen als Zeuge bei.','Dein Sohn soll selbst über das Blatt entscheiden.');
  f.yTrust=true;f.ySon=a;
  if(a===0)await say('Ich habe hier die Zahlen und das Datum. Der Rest war wohl unleserlich.','p|Für einen Mann, der vom Lesen lebt, bist du erstaunlich kurzsichtig.');
  if(a===1)await say('Ich kenne seine Schrift. Er hat im Abendkurs als Einziger auf der zweiten Seite noch leserlich geschrieben.','p|Er sagt, du hast ihn einmal gelobt. Ich hab ihm nie geglaubt.');
  if(a===2)await say('p|Dann komme ich heute mit einem Auftrag für ihn nach Hause. Er wollte immer mal was Wichtiges machen.','Der Wunsch vergeht.');
  drop('weight');note('Sead wird als Fahrer geführt, obwohl er erst sechzehn ist. Ibro fürchtet um seinen Sohn.');
  await say('p|Mein Junge hat den Laster heute früh von vorne bis hinten mit Schmierseife geschrubbt. Auf der Sitzbank liegt schon wieder Mohn.','e|Mein Beileid.','p|Die Backstube am Bahnhof. Die schaffen es, dass man ihren Mohn bis ins Schlafzimmer trägt. Für jedes geplatzte Bleisiegel streicht Niko übrigens einen Wochenlohn.');
  return
 }
 if(k==='photo'){
  f.yPhoto=true;
  return say('p|Die Beule hat Niko schon mal auf Papier gesehen.','e|Also war da schon jemand mit einer Kamera?','p|Ein Mann von der Versicherung mit einem Bleistift. Dein Bruder musste ihm erklären, wie das Auto beim Parken mit einem Baum zusammenstößt.');
 }
 if(k==='bill')return say('p|Seine Unterschrift ist echt. Sie ist an der Stelle extra fett, wo das Papier schon eingedrückt war.');
 if(k==='yHook'||k==='yFishing')return say('p|Meine erste Forelle hab ich mit einem Nagel gefangen. Mein Vater hat den ganzen Abend versucht, den Fensterladen zu richten.');
 const a=await ask('p','Wie lange bleibst du diesmal, Jakove?',f.pencils||f.yDriver?'Was hat Niko mit Veit zu tun?':'Was will der Deutsche an der Brücke?','Wie geht es deiner Familie?','Bis mir wieder einer Arbeit anbietet.');
 if(a===0)return say('p|'+(f.pencils||f.yDriver?'':'Veit? ')+'Wenn dein Bruder von Veit redet, sagt er „mein Geologe“. Wenn Veit von deinem Bruder spricht, sagt er „mein Fahrer“.','e|Die beiden müssten sich mal unterhalten.','p|Das tun sie dauernd. Ich habe den Eindruck, jeder hört bloß seinen eigenen Satz.');
 if(a===1)return say('p|Sead lernt jetzt bei deinem Bruder. Am Sonntag hat er sich extra die Hände eingeschmiert, damit ihn die Mädchen für einen Schlosser halten.','Und?','p|Seine Mutter hat ihn für einen Schweinehund gehalten. Den Anzug schrubbt sie immer noch.');
 return say('p|Wir hätten Arbeit. Nachts fährt einer von hier leere Kisten zum Bahnhof.','Ich habe einen Doktortitel.','p|Deshalb sage ich ja nachts.');
}

function yard(){
 hot('fender','Heller Kotflügel',74,68,11,12,65,'Prüfen',async k=>{
  if(f.fender)return say('Papas Hammer hatte eine Kerbe in der Bahn. Hier hat er sich gleich sechsmal verewigt.');
  if(k!=='photo'&&!f.yPhoto)return say('Sämtliche Wagen im Hof tragen solche Flicken. Die Firma ist sehr stolz auf ihre einheitliche Erscheinung.','e|Die Nummernschilder fehlen.');
  f.fender=true;note('Unter der letzten Niete am Wagen vom See sitzt die schiefe Kerbe von Vaters Hammer. Hier auf dem Hof steht derselbe Lastwagen. Innen im Blech steht die 17.');
  await say('Der Flicken stimmt bis auf die schiefe Kerbe unter der letzten Niete. Innen ist die Siebzehn ins Blech geschlagen.','p|Dein Bruder ist damals einen ganzen Tag lang ohne Haube herumgefahren. „Schau, was mir der Kleine gemacht hat.“','Er hat mich nie auch nur in die Nähe der Werkstatt gelassen.','p|Er hat die Werkstatt gern. Dich hat er lieber gehabt.');
 },'Im hellen Blech sieht man jede Delle. Die Nummer am Kühler fehlt.','photo');
 hot('bill','Frachtblock',13,79,14,11,24,f.weighed||got('bill')?'Lesen':'Blatt lösen',async()=>{
  if(f.weighed||got('bill'))return say('Auf der nächsten Seite steht „ein Ballen Baumwolle“. Manchmal gibt es hier auch einen ganz gewöhnlichen Dienstag.');
  take('bill');sound('paper');await say('„Wagen 17. Leerfahrt nach Imotski. 2.860 Kilo.“ Niko hat am Samstag selbst unterschrieben.','e|Ist da ein Schnitt quer durch seinen Namen?','Nur eine Rille. Da ist jemand mit einer sehr harten Feder drübergefahren.');
 },'Die obere Seite wellt sich unter der Unterschrift.');
 hot('yLamp','Stalllaterne',pcX(85),pcY(169),pcX(66),pcY(85),[227,360],'Abschirmen',async k=>{
  if(k==='bill')return coastLight(false);
  if(k==='weight')return say('Der zweite Schriftzug hebt sich selbst im schwachen Licht vom Papier ab.');
  if(k==='photo')return say('Das Licht macht meinen Anzug braun. Für die Ermittlung eine kleine, für die Mode eine große Katastrophe.');
  return say('Die Kratzer im Tisch werfen im flachen Schein der Laterne Schatten wie Eisenbahnschienen.');
 },'Die Flamme flackert über dem Waagtisch.','bill weight photo');
 if(!got('yHook')&&!got('yFishing')&&!got('tickets'))
 hot('scale','Paketwaage',10,58,17,22,25,'Haken lösen',async k=>{
  if(k==='hand')return say('p|Ein Pfund und ein bisschen.','Der erste Mensch seit fünfhundert Jahren, der die Hand eines Gastes gewogen hat.','p|Und wie war ich?');
  take('yHook');sound('chain');await say('Am Fuß der Waage hängt ein zweiter Haken.','p|Der hat jahrelang den Postbeutel gehalten. Jetzt darf nur noch der Herr Direktor an die Post.','Und wohin mit dem Herrn Direktor?','p|Der ist für die Waage zu schwer.');
 },'Am Fuß liegt ein zweiter Haken, blank bis auf einen Faden Sackleinen.','hand');
 if(!got('yRope')&&!got('yFishing')&&!got('tickets'))
 hot('yBollard','Poller mit Leine',pcX(863),pcY(457),pcX(127),pcY(77),[776,432],'Losmachen',async()=>{
  sound('rope');take('yRope');await say('Ein ganzer Meter Restleine. Der Kahn bleibt, wo er ist.','e|In deiner Familie erwähnt man das vorsichtshalber?','Niko hat hier einmal ein Boot losgemacht. Vater hat es in Čapljina abgeholt. Mit einem sehr strengen Herrn von der Polizei.');
 },'Ein loses Ende ist zwischen die schweren Windungen gestopft.');
 hot('tarp','Versiegelte Plane',91,53,15,28,82,'Anheben',async k=>{
  if(got('tickets'))return say('Das Siegel ist noch dran. Hinter der Bank liegt ein einzelnes Mohnkorn.');
  f.ySlit=true;
  if(k==='yHook')return say('Mit dem ausgestreckten Arm reicht der Haken gerade bis zum Sitzbrett. Dahinter ist noch eine Handbreit Luft.');
  if(k==='yRope')return say('Das Seil gleitet über die Papierschlaufe hinweg.');
  if(k!=='yFishing')return say('Das Siegel sitzt fest. Durch einen schmalen Riss sehe ich unter der Bank eine Tüte mit einer Papierschlaufe.','e|Ich sehe nur deinen Hintern.','Der Riss ist wirklich sehr schmal.');
  if(!f.yTrust)return say('p|Jakove, um Himmels willen. Wenn etwas fehlt und sie den Namen des Fahrers lesen, ist mein Junge erledigt.','Hat er etwas damit zu tun?','p|Ich weiß nicht, was du schwarz auf weiß gegen ihn hast.');
  sound('rope');await wait(250);sound('paper');drop(k);take('tickets');
  note('Eine Bäckertüte hinter der Bank enthält sechs Fahrscheine nach Split. Keiner wurde entwertet. Das Bleisiegel ist noch ganz.');
  await say('Da ist die Schlaufe. Langsam …','e|Sechs Fahrkarten nach Split. Und ein paar Krümel.','p|Der Mohn ist von meinem Frühstück.','Du hast doch heute gesagt, du bist der Mann für die Pakete.','p|In meinem Vertrag steht nirgends, wie groß die Pakete sein müssen.');
 },'Die Plombe ist frisch. Weiter unten hat das Segeltuch einen Riss.','yHook yRope yFishing tickets');
 npc('p',coastIbro,'Ibro hat sich für heute den besten Rock angezogen. Am Ellbogen steckt noch eine Stecknadel.','tickets photo bill weight yFishing yHook');
 npc('e',async k=>{
  if(k==='bill')return coastLight(true);
  if(k==='tickets')return say('e|David sammelt Fahrscheine. Nach jeder Reise schickt er mir einen. Inzwischen kann ich an der Form des Lochs erkennen, welcher Schaffner Dienst hatte.');
  if(k==='weight')return say('e|Man kann sechs Menschen so schwer machen, dass in einem ganzen Land kein Platz mehr für sie ist. Dann schreibt einer „leer“ auf einen Zettel.');
  const a=await ask('e','Ganz schön kalt hier, sobald die Sonne hinter den Dächern ist.','Was war am See, bevor du den Wagen gefunden hast?','Erinnerst du dich an unseren letzten Abend hier?','Wem vertraust du auf diesem Hof?');
  if(a===0)return say('e|Ein Wagen ohne Licht ist an mir vorbeigefahren. Ich habe so viel Staub geschluckt, dass ich erst wieder atmen konnte, als ich am Wasser war.','Hast du jemanden erkannt?','e|Ich habe gehofft, dass David hinten sitzt und mir die Zunge herausstreckt. Es war niemand zu sehen.');
  if(a===1)return say('e|Du hast mit einem Jungen gewettet, dass du von der Brücke springst.','Ich hatte den Anzug schon ausgezogen.','e|Du hast ihm dann fünf Dinar dafür gegeben, dass er es niemandem erzählt.','Vier.','e|Er wollte mir die Geschichte für drei verkaufen.');
  return say('e|Ibro. Er hatte David zum Bajram versprochen, ihm einen Drachen zu bauen.','Hat er sein Wort gehalten?','e|Er hat ein Telegramm nach Wien geschickt. „Fenster auf.“ Zwei Minuten später war das Ding da. Mit dem Postboten.');
 },'Ester hat den Deckel auf dem Objektiv. Das ist ihre Art, Ibro in Ruhe zu lassen.','photo weight tickets bill');
}

async function coastLaundry(){
 if(f.clean)return say('Sechs belegte Betten und sechs saubere Laken. Ein kleines Wunder der dalmatinischen Hotellerie.');
 drop('log','wash');take('yFalse');f.clean=true;
 note('Am Sonntag waren laut Meldeschein alle sechs im Jadran. Ihre Wäsche ging mit unversehrten Banderolen zurück. An den Daten kleckst dieselbe Feder.');
 await say('Zwei, vier und fünf. Die gleichen Zimmer. Sechs Betten für eine Nacht, und die Wäsche geht noch verschnürt zurück.','e|David lässt in jedem Bett ein Stück Papier liegen. „Gute Nacht dem Nächsten.“ Einmal hat eine alte Dame zurückgeschrieben.','Du hast doch nie die Antwort weggeschmissen.','e|Sie steckt in seinem Koffer. Wenn der Koffer je wieder auftaucht.');
 if(f.mirror)await say('Und an allen sechs Daten verwischt die Tinte nach rechts.','e|Wie bei jemandem, der mit links schreibt.');
}

async function coastVisitor(){
 if(!f.yBell)return say('Vom Empfang aus sieht man den Gang durch den Spiegel. Ein Stück weiter hinten hängt eine Gardine. Gelegentlich atmet sie.');
 if(f.mirror)return say('Der Hauptmann hat seinen Platz wieder verlassen. Eine halb gerauchte Drina liegt auf dem Fenstersims.');
 f.mirror=true;reflect();sound('shutter');await wait(300);
 note('Der Mann von der Riva hört die Empfangsglocke bis in den Gang. Im Spiegel sah ich das gesprungene Uhrglas rechts, den Federhalter links. Hauptmann Vuk Radović.');
 await say('Ester, reg dich nicht. Ich sehe ihn gerade sehr gut.','e|Und ich sehe dich dreimal. Mit dem Rücken zu ihm.','Das gesprungene Uhrglas am rechten Arm. Er trägt den Füller in der Linken.','e|Ein Patron des Hauses?','Hauptmann Radović, militärischer Nachrichtendienst. Er verschwindet durch den Seitenausgang.');
 if(f.clean)await say('Wenn er seine Linke durch die frische Tinte zieht, verschmiert das Datum.','e|Auf jedem der sechs Meldescheine, Jakov.');
}

async function coastOffer(){
 if(f.offer)return;
 await say('Was kostet hier eigentlich die Nacht, Hauptmann?','u|Die Aussicht ist hervorragend. Den Aufpreis fürs Warmwasser können Sie sich sparen.','Sie lassen sich sechs Betten auf einmal geben und bringen Ihren eigenen Füller mit.','u|Das Mädchen an der Rezeption musste ins Krankenhaus. Ich habe ausgeholfen.','e|Wo ist sie verletzt?','u|Nirgends. Heute Mittag ist sie zum ersten Mal Tante geworden.');
 const a=await ask('u','Sie haben Ihre Belege, Herr Doktor. Was wollen Sie mir damit nachweisen?','Dass Sie die Namen der sechs missbrauchen.','Dass Sie Niko eine Falle stellen.','Dass man für den Staat billig übernachtet.');
 if(a===0)await say('u|An der Grenze liegen Listen mit diesen Namen. Wenn ich sechs Personen in Split anmelde, spricht sich das noch vor dem Frühstück herum.','e|Das wissen wir. Zwei davon haben in Wien schon einmal auf solchen Listen gestanden.');
 if(a===1)await say('u|Ihr Bruder käme nie persönlich. Er kennt seinen Steckbrief in Italien besser als die Leute, die ihn abgeschrieben haben.','Wer kommt dann?','u|Ein Mann, der gebügelte Hosen und einen viel zu engen Hut trägt. Für ihn ist das Ganze eine Geschäftsreise.');
 if(a===2)await say('u|Ich schulde der Wirtin für jeden Gast sechs Dinar Kurtaxe. Davon zahlt mir der Staat keinen.','e|Da haben wir ja das erste Opfer Ihrer Operation.');
 await say('u|Ich habe die sechs eingetragen. Ihr Bruder soll glauben, Dora hätte hier Quartier bezogen.','u|Ein Bote ist bereits unterwegs. Sein Auftraggeber finanziert die Ustaša von Zadar aus.','Und Sie wollen den Hintermann.','u|Mein Kollege sitzt im Café. Vorm Eingang wartet ein zweiter Mann. Von dem weiß ich nicht einmal, für welche Seite er arbeitet.','Was interessiert den an der Pension?','u|Doras Postfach. Der Mann hält seit gestern sogar beim Rasieren die Augen offen.','e|Sie können den Mann ganze Nächte beschatten. Dora hat diese Zeit vielleicht nicht.','u|Wenn das Fach leer ist, verschwinden mir beide. Wenn ich Pech habe, fährt noch heute Nacht einer davon zu Ihrem Bruder.');
 f.offer=true;
 note('Vuk hat die sechs angemeldet, um Nikos Geldboten anzulocken. Ein Unbekannter beobachtet Doras Fach.');
}

async function coastCopy(route){
 if(!got('copy')||f.route)return;
 let post=route==='post';
 const a=await ask('e',post?'Ibro hat schon einmal für uns gelogen. Willst du ihm auch noch das hier zumuten?':'Wenn Vuks Mann den Boten damit lockt, ist die Kopie womöglich weg. Ist dir der Name so viel wert?',post?'Ich vertraue Ibro. Der Brief geht nach Mostar.':'Ja. Der Hauptmann bekommt die Kopie.','Ich behalte sie vorerst.');
 if(a)return;
 f.route=route;drop('copy');sound(post?'paper':'cloth');
 note(post?'Die Abschrift geht an Ibro. Vuk bleibt die Spur des Boten, aber kein Beleg für die Begegnung.':'Vuk hat den Durchschlag. Sein Mann wird ihn dem Boten als Kostprobe von Doras Aufzeichnungen zeigen.');
 if(post)await say('An Ibro Hadžić, zu eigenen Händen. Meine letzte Marke.','e|„Gruß an Sead.“ Das hättest du noch unterbringen können.','Steht auf der Rückseite.','e|Wozu hast du es so klein geschrieben?',f.ySon===1?'Sead hat mich mal für meine winzige Handschrift gelobt. Ich glaube, er wollte sich rächen.':f.ySon===2?'Er soll sich anstrengen. Immerhin ist er jetzt der Chef im Haus.':'Ich habe Ibro versprochen, dass der Name seines Jungen nicht weit herumkommt.');
 else await say('Ich hätte das Blatt auch Ibro schicken können. Er ist der Einzige in Mostar, dem mein Bruder nicht in den Koffer schaut.','u|Vor zehn Minuten hätte ich Ihnen noch eine Quittung ausgestellt. Inzwischen scheint Ihnen meine Schrift ja geläufig.','Was ist, wenn Ihr Mann morgen nicht wiederkommt?','u|Dann fahre ich selbst. Seinem Jungen habe ich versprochen, dass er an Ostern zu Hause ist.');
}
async function coastVuk(k){
 if(f.route)return say(f.route==='post'?'u|Mein Mann sitzt vor dem dritten Kaffee. Der arme Kerl verträgt nicht einmal Tee.':'u|Mein Kollege ist schon im Café. Ab jetzt kenne ich Sie nur noch aus der Zeitung.');
 if(got('mail')){
  if(k==='copy')return coastCopy('vuk');
  if(k==='mail')return say('Die erste Seite ist privat.','u|Im Allgemeinen bin ich für die zweite zuständig.');
  const a=await ask('u','Inzwischen hat man dem Herrn vor der Pension sogar einen Stuhl hingestellt. Haben Sie mit ihm gesprochen?','Ihr Kollege scheint sich sehr für den Inhalt des Briefes zu interessieren.','Wie lange kennen Sie meinen Bruder?','Ich habe jetzt einen Zug zu erreichen.');
  if(a===0)return say('u|Der Bote weiß, wie Doras Abrechnung aussieht. Mit einer echten Seite käme mein Mann an ihn heran.','e|Einen Käufer dafür findet er auch.','u|Sie und ich sind beide auf das Urteil anderer Leute angewiesen. Das ist das Berufsrisiko.');
  if(a===1)return say('u|Seit drei Jahren. Im ersten Bericht über ihn ging es um fünfzig Liter Benzin. Im zweiten um zwei Fahrer aus einem Lager in Italien.','Und im dritten?','u|Da ging es um eine Ortschaft, in der meine Mutter wohnt.');
  return say('u|Man kann auch langsam verreisen. In diesem Land besonders bequem.');
 }
 if(f.offer)return say('u|Er sieht von seinem Platz aus jedes Fach. Den zweiten Eingang haben meine Leute erst heute entdeckt.','Sie müssen bessere Leute einstellen.','u|Sie sind der dritte Mann, der mir das sagt. Die ersten beiden arbeiten für mich.');
 if(f.clean&&f.mirror)return coastOffer();
 if(k==='yFalse')return say('u|Ich wünsche Ihnen viel Erfolg bei Ihrer Klage gegen die Wäscherei.','Es geht um sechs Unterschriften in derselben Handschrift.','u|In der Schule habe ich fünfunddreißig Kinder mit derselben Handschrift gekannt.');
 if(k==='tag'||k==='yNamed'||k==='yDecoy')return say('u|Ein schöner Schriftzug. Der lange Strich in der Vier ist fast schon eine Unterschrift.','Wo haben Sie ihn schon mal gesehen?','u|Sie haben ihn mir vor zehn Sekunden gezeigt.');
 if(f.mirror)return say('Die Gardine steht Ihnen übrigens ausgezeichnet.','u|Ein Geschenk meiner Tante. Alle Zimmer sind damit ausgestattet.','e|Sie haben also ein Zimmer in der Pension?','u|Der Satz war im Plural, gnädige Frau.');
 const a=await ask('u','Herr Soldo. Vergraben Sie diesmal etwas, oder holen Sie wieder etwas heraus?','Wem gehört das Gepäck?','Sie waren in Mostar.','Wie geht es Ihrem Minister?');
 if(a===0)return say('u|Die Koffer stehen dort seit heute früh. Zweimal hat schon jemand versucht, sie gegen ein Entgelt ins Hotel zu tragen. Sehr anständige Stadt.','Und wer hat abgelehnt?','u|Ich.');
 if(a===1)return say('u|Seit wann ist es für einen Herrn aus Mostar eine Überraschung, wenn jemand nach Mostar fährt?','Ich komme aus Roško Polje.','u|Das weiß ich. Wollte nur hören, ob Sie es noch sagen.');
 return say('u|Heute müsste ich erst einmal fragen, wer das ist. Seit Donnerstag ist man mit Dienstwegen sehr vorsichtig geworden.');
}
async function coastEster(k){
 if(f.route){
  await say('„Der Kleine.“ Genau so nennt mich Dora seit meinem ersten Semester.','e|Ich erinnere mich an den Abend in Katas Wirtshaus, als sie erfahren hat, dass du älter bist als sie.','Dora meint Roško Polje. Die Geschichte von Gavan hat meine Mutter uns in der Küche erzählt.','e|Du bist an meiner Schulter eingeschlafen. Danach war mein Arm bis zum Frühstück taub.','Ich war wach.','e|Die ganze Zeit?','Ja.','e|Dann weißt du ja auch, was ich ihr geantwortet habe.');
  await say('Wart ihr damals einer Meinung?','e|In dem einen Punkt schon.','Welchem?','e|Dass vier Jahre furchtbar lang sein können.','Ich lasse dem Hauptmann die Adresse vom Wirtshaus da. Diesmal fahre ich mit dir.');
  await startChapter(4);return;
 }
 if(k==='copy'||k==='mail')return say('e|Dora hat Ibro damals jedes Original persönlich mitgegeben. Der hat die Sachen immer ins Kofferfutter eingenäht.','Wir haben ihn damals ausgelacht.','e|Ich nicht. Ich musste es jedes Mal wieder zunähen.');
 if(k==='yDecoy')return say('e|Die Vier stimmt. Und wenn sich der Mann draußen jetzt noch die Brille abnimmt, glaube ich sogar selbst daran.');
 if(k==='tickets')return say('e|Ich mag diese alten Pappkarten. Wenn man eine unter ein Tischbein schiebt, steht der Tisch das ganze Abendessen lang still.');
 if(k==='yFalse')return say('e|Die Wäscherin hätte sechs Laken mehr berechnen können. Stattdessen ist sie hier die Einzige, die die Wahrheit aufschreibt.');
 if(k==='log'||k==='wash')return say('e|Meine Mutter führt so Buch über unser Haus. Jeder zum Essen, jeder zur Nacht. Für David nimmt sie immer noch eine halbe Portion an.');
 const a=await ask('e','Ich würde gern eine Stunde hier sitzen, bis einer von den sechs um die Ecke kommt.','Was glaubst du, was David zuerst sagen würde?','Wie lange kennst du Dora?','Was glaubst du, wem Vuk Bericht erstattet?');
 if(a===0)return say('e|„Ich kann das erklären.“ Das sagt er auch, wenn er gerade hereingekommen ist und noch gar nichts angestellt hat.','Er plant voraus.','e|Ja. Für den Teil danach.');
 if(a===1)return say('e|Sie hat mir in Wien ihre erste Kamera verkauft. Und mich am nächsten Morgen zum Arbeiten abgeholt.','Sie hat dich eingestellt?','e|Sie hat mich zu einem Mann gebracht, der sonst niemanden bezahlen konnte.','Ich habe dich bezahlt.','e|Im November. Für März.');
 return say('e|Wenn ich jeden Tag mit meinem Leben für einen Namen geradestehen müsste, würde ich ihn gelegentlich ändern.','Meinst du seinen Minister?','e|Seinen eigenen.');
}
function quay(){
 hot('inn','Pension Jadran',18,54,13,39,20,'Gehen',()=>go('inn',16,1));
 hot('post','Briefkasten',30,70,8,21,35,'Einwerfen',async k=>{
  if(k==='copy')return coastCopy('post');
  if(k==='mail')return say('Dora hat lange genug auf diesen Brief gewartet.');
  if(k==='yDecoy'||k==='yFilled'||k==='yNamed')return say('Das Hotel ist genau hinter mir. Selbst die Post in Split wird darauf bestehen, den Brief zu Fuß zuzustellen.');
  return say(f.route==='post'?'Der Brief an Ibro steckt fest zwischen zwei Urlaubskarten.':'„Abendzug nach Mostar. Letzte Leerung um acht.“ Der Schlitz wird von der salzigen Luft schon grün.');
 },'Die Abendpost nach Mostar geht noch heute ab.','copy mail yDecoy yFilled yNamed');
 if(!got('tag')&&!got('yNamed')&&!got('yDecoy')&&!got('mail'))hot('tag','Gepäck am Kai',87,77,16,16,78,'Nachsehen',async()=>{
  sound('luggage');take('tag');note('Ein Koffer aus Zadar trägt Doras Namen auf einem abziehbaren Schildchen. Die grüne Vier schreibt sie seit den Wiener Zeiten genauso.');
  await say('„Zara.“ Ein Koffer aus Zadar mit einem Namensschild für Zimmer vier im Jadran.','e|Die grüne Vier ist von Dora. Die hat sie sogar in die Innenseiten ihrer Schuhe geschrieben.','Und auf dem Koffer schreibt sie ihren Namen?','e|Sie schreibt ihn auf alles, was sie dem Reisebüro in die Hand drückt. Die kleinen Etiketten kleben sogar auf nassem Leder.','Dieses hier hat gerade den Besitzer gewechselt.');
 },'Der Zettel am Griff hat zwei Lagen. Die obere löst sich im Wind.','tickets photo');
 npc('u',coastVuk,'Vuk hat die gesprungene Uhr noch immer am rechten Handgelenk. Seine linke Hand steckt in der Manteltasche.','copy mail tag yNamed tickets yFalse log yDecoy');
 npc('e',coastEster,'Mit dem Finger zeichnet sie eine kleine Vier auf die beschlagene Vorderlinse.','mail copy tag tickets yDecoy log wash yFalse');
}

function inn(){
 hot('exit','Zur Riva',11,52,12,38,16,'Gehen',()=>go('quay',22,1));
 if(!got('log')&&!f.clean)hot('log','Gästebuch',34,56,13,13,35,'Lesen',async k=>{
  sound('write');take('log');take('yBlank');
  await say('„Winter, Dora. Mit fünf Begleitern.“ Ankunft am Sonntag, 23. März. Die Zimmer zwei, vier und fünf.','e|Alle sechs haben auf die gleiche Weise Kleckse ins Datum gesetzt. Meine Tante wäre an so einer Klasse verzweifelt.','Dieses Haus ist sogar auf den Kuverts für die Gäste verewigt. Ein goldenes Bett.','e|Und du schreibst die Namen ab, bevor du ein Zimmer bestellst. Der Herr Doktor kommt zur Sache.');
  if(k==='wash')await coastLaundry();
 },'Zwischen den Seiten stecken Kuverts mit dem goldenen Bett der Pension.','wash tag tickets');
 if(!got('wash')&&!f.clean)hot('wash','Bon der Wäscherei',80,54,13,16,74,'Mitnehmen',async k=>{
  take('wash');sound('cloth');
  await say('„Zwei, vier und fünf. Sechs Mal Bettzeug zurück. Banderolen intakt. Sonntag, 23. März.“','e|Das ist die feine Wäscherei hinter dem Markt. Die Chefin lässt ihre Kunden sogar für die rosa Zettel bezahlen.');
  if(k==='log')await coastLaundry();
 },'Die Banderole der Wäscherei klemmt noch um die gestärkten Laken.','log');
 hot('yBell','Tischglocke',pcX(396),pcY(176),pcX(54),pcY(58),[402,299],'Klingeln',async()=>{
  sound('bell');
  if(f.mirror)return say('e|Wenn ich dein Hausmädchen wäre, hätte ich jetzt Lohn für zwei Wochen gut.','Wieso zwei?','e|Kündigungsgeld.');
  if(f.yBell)return say('Das Kratzen der Feder im Gang hört wieder auf.','e|Unser Gast dahinten hat sehr gute Ohren.');
  f.yBell=true;await say('Ich glaube, wir haben Gäste.','e|Hinter der Gardine hat sich jemand einen Stuhl herangezogen. Von der Tür aus sieht man gerade noch ein Bein davon.');
 },'Am Fuß der Glocke ist ein winziger Hinweis eingraviert. „Nachts dreimal. Tagsüber genügt einmal.“');
 hot('mirror','Wandspiegel',59,41,14,32,55,'Beobachten',()=>coastVisitor(),'Im Spiegel geht der Gang ein gutes Stück weiter, als es von hier aus den Anschein hat.');
 if(!got('mail'))hot('mail','Brieffächer',94.5,44,8.5,17,89,'Nachsehen',async k=>{
  if(!f.offer){
   if(f.mirror)return say('Vuk hat die Fächer im Blick. Ein einziger Griff und ich verrate ihm, wer zu Dora gehört.');
   return say('Ein Kuvert der Pension. Es wölbt sich nach außen. Auf dem Schild steht in grüner Tinte Dora Winter.','e|Als du die Hand ausgestreckt hast, hat sich im Gang jemand geräuspert.');
  }
  if(k==='yFilled'||k==='tickets')return say('Doras Name leuchtet so grün, ich könnte ihn vom Hafen aus lesen.');
  if(k==='yNamed'||k==='tag')return say('Das Briefpapier wirft hinter der Klappe einen dicken Schatten. Dagegen ist das hier ein Lufthauch.');
  if(k!=='yDecoy')return say('Die Mütze des Mannes am Eingang spiegelt sich im Glas. Er starrt auf die grüne Schrift. Das Kuvert wölbt sich vor lauter Papier.');
  drop(k,'yFalse');sound('slide');take('mail');take('copy');applyChanges();
  note('Doras Brief war schon vor ihrer Abreise unterwegs. In der Beilage stehen doppelte Zahlungen für dieselben Kennzeichen. Im Brief ist von Mutter und von Gavan die Rede.');
  await say('Einen Moment lang sieht er zwei Briefe … und jetzt wieder einen.','e|Der Mann sitzt noch. Die Mütze ist auf die andere Seite gerutscht.','Poststempel Mostar, 21. März. Dora hat den Brief schon am Tag vor der Fahrt abgeschickt, an sich selbst in der Pension.','e|„Ester, wenn der Kleine wieder da ist, sag ihm, seine Mutter weiß noch, was bei Gavan stehen blieb.“','Und direkt dahinter ein Durchschlag aus Nikos Fahrtenbuch. Veit und die Leute in Zadar bezahlen für dieselben Wagen.','e|Was ist das für ein Geräusch?','Ein Löffel auf einer Untertasse. Der Hauptmann hat sich eben angeschlichen.');
  await say('u|Für eine Seite daraus würde der Bote seinen Namen riskieren.','Und der Durchschlag?','u|Wer das Blatt mitnimmt, entscheidet sich am Tisch. Ich werde jetzt an der Riva ein bisschen die Aussicht genießen.','e|Das Blatt hat mehr Feinde als wir.','Es reist auch billiger.');
 },'Ein pralles Kuvert mit goldenem Bett und grünem Namenszug im vierten Fach.','yDecoy yBlank yFilled yNamed tag tickets');
 npc('e',async k=>{
  if(f.route)return say('e|Die Wirtin wird staunen, wenn sie von ihrer Nichte zurückkommt. Ein Gast hat die Nacht tatsächlich auf einem Stuhl vor der Tür verbracht.');
  if(k==='mail')return say('e|„Der Kleine.“ Du kannst jeden Titel der Welt tragen. Im Wirtshaus deiner Mutter bleibt es dabei.');
  return coastEster(k);
 },'Ester bewegt den Kopf immer nur um ein winziges Stück. Die Augen bleiben auf dem Gang.','mail tag log wash yFalse yDecoy copy tickets');
}

