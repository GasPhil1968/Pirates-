/* Sarajevo, vom Abendsatz bis zum ersten Zug. */
Object.assign(inventory,{
 foil:[25,'Kohlepapier','Die Schicht ist fast unberührt. Nur in den Furchen der Handschrift fehlt das Violett.'],
 imprint:[16,'Fehldruck','„Jakov Soldo, Dorktor der Philosophie“. Die Rückseite ist makellos.'],
 satz:[12,'Doppelbogen','Die beschichtete Seite liegt auf dem weißen Papier. Der violette Rand färbt ab.'],
 docket:[8,'Negativabzug','Helle Schrift auf Violett. Hauptpost Sarajevo, 22. März. Nr. 46, D. Winter an Ester Altarac.'],
 tape:[26,'Telegramm','Die Zeile mit der neuen Anschrift ist mit gelblichem Wachs befestigt. Darunter verläuft die alte Schrift.'],
 cleanTape:[11,'Originalmeldung','„Nur Gepäck auf Reise. Wir nicht. Rückschein folgt. Dora.“ Die Anschrift lautet auf Esters Atelier.'],
 green:[27,'Grüner Umschlag','Rückschein für das Mustergepäck aus Mostar. Ester hat mit ihrem vollen Namen unterschrieben.'],
 tagB:[28,'Halber Anhänger','Ein rotes Stück Karton. Die Risskante gleicht der Küste von Pelješac.'],
 nWhistle:[31,'Stumme Pfeife','Aus dem Mundstück ragt ein Zipfel dünnes Papier. Der Rand liegt tief im Messing.'],
 nTongs:[13,'Setzerpinzette','Schlank, lang, schmale gebogene Spitze. Vito hat mit ihr einst einen Staatsanwalt um ein Haar gebracht.'],
 nStub:[9,'Frachtabschnitt','Sechs Stück Reisegut, Wagen C, Zug 29. Unter dem Stempel steht in Bleistift ein einzelnes Wort. „Soldo“.'],
 passB:[30,'Zwei Fahrkarten','Zweite Klasse nach Mostar. Platzkarten für ein Abteil mit einem Fenster.']
});
async function nightStart(){
 note('25. März, abends. Auf Hamdijas Abschrift stehen der Name unserer Spedition und die Auftragsnummer 43/B. Ein zweiter Bogen für Ester.');
 await say('Im Hof riecht es nach Fliederseife und heißem Blei.','t|Der Herr Doktor. Hat deine Mutter das Buch inzwischen gelesen?','Sie hat es in ein Deckchen eingewickelt und ins gute Zimmer gestellt.','t|Gott sei Dank.','Vito, ich komme wegen einer Arbeit für meinen Bruder. Vierundvierzig … nein. Dreiundvierzig B.','t|Ach. Dafür war heute schon jemand da. Er hat die ganze Auflage gekauft. Sogar das Papier im Abfall.','Dann hat er dich schlecht gekannt.','t|Er hat mich sehr gut gekannt, Jakove. Meiner Frau hat er die Blumen mitgebracht.');
}
function pressObjective(){
 const folio='Was steckt hinter dem zweiten Bogen?',wire='Was ist aus Doras Nachricht geworden?',slip='Wo ist der Rückschein geblieben?',caseB='Was kam aus Mostar zurück?',last='Wohin sind die sechs verschwunden?';
 if(!f.nTrust)return [folio,'Zeige Vito in der Druckerei Hamdijas Abschrift aus der Tasche.','Die drei Zeilen aus dem Kaffeehaus sind mehr als eine Adresse.'];
 if(!f.carbon){
  if(!got('foil')&&!got('satz'))return [folio,'Hol am Bogen unter Vitos Lampe ein Blatt Kohlepapier.','Dora zählte auch das Papier mit, auf dem eigentlich niemand liest.'];
  if(!got('imprint')&&!got('satz'))return [folio,'Am Setzkasten der Druckerei findest du einen alten Fehldruck mit weißer Rückseite.','Was auf einer Seite wertlos ist, kann auf der anderen noch tadellos sein.'];
  if(!got('satz'))return [folio,'Kombiniere Kohlepapier und Fehldruck in der Tasche.','Die Stellen ohne Farbe sind genauso aufschlussreich wie die mit Farbe.'];
  return [folio,'Benutze den Doppelbogen an der Druckerpresse. Alternativ kombiniere ihn mit der Bronzehand.','Ein gleichmäßiger Druck macht Leerstellen sichtbar.']
 }
 if(!f.anka)return [wire,'Zeig der Beamtin in der Hauptpost den Negativabzug.','Ein Name allein ist bei der Post selten eindeutig.'];
 if(!f.tape)return [wire,'Fass in der Hauptpost den Streifen am Telegrafen an.','Eine Zustellung kann verschwinden und beim Absender trotzdem Spuren hinterlassen.'];
 if(!f.nPeeled)return [wire,'Benutze das Telegramm an der heißen Schreibtischlampe der Druckerei. Oder zeig es Ester in der Post.','Die gelben Stellen erinnern an die Reste einer heruntergebrannten Kerze.'];
 if(!f.nProof)return [slip,'Zeig Anka die Originalmeldung aus der Tasche.','Die alte Adresse widerspricht dem Nachtrag. Wer hat dafür unterschrieben?'];
 if(!f.wires)return [slip,'Lass dich am Telefon der Hauptpost mit der Gepäckabfertigung verbinden.','Der Nachtdienst der Bahn kennt zurückgesandte Ware.'];
 if(!f.green)return [slip,'Öffne in der Hauptpost die Postfächer und nimm den grünen Umschlag.','Es gibt in dieser Geschichte noch eine andere Sendung an Ester.'];
 if(!f.branko)return [caseB,'Gib Branko am Bahnhof den grünen Umschlag.','Die Post hat für die Bahn etwas beglaubigt.'];
 if(!f.nTrunk)return [caseB,'Benutze den halben Anhänger am Gepäck auf dem Bahnsteig.','Wenn die Tinte verläuft, bleibt noch die Form des Papiers.'];
 if(!f.luggage)return [caseB,'Setze die Bronzehand am Gepäck ein oder zeig Ester den halben Anhänger.','Zwei weit entfernte Verschlüsse an einem einzigen Koffer. Wie viele Hände sind gerade zur Stelle?'];
 if(!f.nStub)return ['Was hat David in der Pfeife versteckt?','Zeig Ester die stumme Pfeife. Alternativ holst du am Setzkasten die Pinzette und kombinierst sie mit der Pfeife.','Jemand hat die Luftsäule in der Pfeife ungewöhnlich sorgfältig verstopft.'];
 if(!f.trains)return [last,'Halte den Frachtabschnitt an den Fahrplan oder zeig ihn Branko.','Ein Wagen kann auch dann den Zug wechseln, wenn seine Besitzer sitzen bleiben.'];
 if(!f.verified)return ['Wie viel weiß mein Bruder?','Sprich mit Ester am Bahnhof über Niko.','Was ihr von hier aus unternehmt, betrifft euch beide.'];
 return ['Was erwartet uns in Mostar?','Wähle die Lokomotive am Bahnhof zum Einsteigen.','Die Nacht ist vorbei.']
}
function pressCombine(a,b){
 const both=(x,y)=>(a===x&&b===y)||(a===y&&b===x);
 if(both('foil','imprint')){
  drop('foil','imprint');take('satz');sound('paper');
  return say('Meine Dissertation und ein Stück Kohlepapier. Zum ersten Mal seit meiner Promotion sind die beiden wieder beisammen.')
 }
 if(both('satz','hand'))return nightCopy(true);
 if(both('nWhistle','nTongs'))return nightWhistle(false);
 if(both('nTongs','tape'))return say('Das Papier fasert, das Wachs hält. Kalt gibt es nicht nach. Ich höre lieber auf, bevor ich zwei Hälften eines Telegramms besitze.');
 if(both('photo','foil'))return say('Ihr Foto habe ich schon einmal versaut. Damals mit Druckerschwärze.');
 if(both('mhLetter','foil'))return say('Hamdija hat sogar die Ränder vollgeschrieben. Die Rückseite ist eine Rechnung über elf Kaffeelöffel.');
 if(both('hand','foil'))return say('Ein violetter Handabdruck. Ich könnte ihn der Kriminalpolizei zum Namenstag schenken.');
 if(both('docket','tape'))return say('Sechsundvierzig steht auf beiden. Auf einem fehlt die Unterschrift unter dem Nachtrag.');
 if(both('docket','cleanTape'))return say('Zweimal dieselbe Anschrift, bis hin zum Klecks über dem i. Der Nachtrag ist von jemand anderem.');
 if(both('hand','tagB'))return say('Die Finger der Bronze halten das halbe Stück Karton. Sogar abgerissene Dinge sehen in dieser Hand feierlich aus.');
 if(both('nWhistle','hand'))return say('Eine Hand, die pfeift. Selbst meine Mutter hat das nur mit zwei Fingern geschafft.')
}
async function nightCopy(manual){
 f.carbon=true;weg('druck',manual?'hand':'presse');drop('satz','mhLetter');take('docket');sound(manual?'metal':'press');
 await say(manual?'Die Handfläche ist glatt wie ein Löffelrücken. Einmal fest übers Papier gestrichen …':'Die Walze färbt das ganze Blatt violett. Bis auf ein paar weiße Kratzer.','Ein Negativ. „Hauptpost Sarajevo. Einlieferung 46. Winter an Ester Altarac. 22. März.“');
 note('Nummer 46 ging am Samstag an Ester. Die Vertiefungen im Kohlepapier stammen von einem Einlieferungsschein der Hauptpost.');
 if(s.room==='print')await say('t|Den Schein habe ich hier ausgefüllt. Dora hatte mir ein paar Zeilen aus Mostar durchgegeben. Sie wusste, dass ich mit meiner Frau jeden Tag zur Hauptpost gehe.','Ester war am Samstag selbst unterwegs.','t|Dora wollte, dass die Meldung hier auf sie wartet. Bei dem Wort „Split“ hat sie plötzlich geflüstert. Als ob noch jemand im Zimmer wäre.')
}
async function nightPrinter(h){
 if(h==='mhLetter'&&!f.nTrust){
  f.nTrust=true;
  await say('t|Die Schrift gehört dem Kupferschmied. Er macht sogar beim großen B einen kleinen Schnörkel wie am Henkel.','Dora hat ihm den Wortlaut anvertraut.','t|Dann hat sie sich also getraut. Für Ester liegt noch ein Bogen hier. Der Herr mit den Blumen hat sich die Finger daran schmutzig gemacht.','Und trotzdem ließ er ihn hier?','t|Er fand ein gebrauchtes Kohlepapier keinen zweiten Griff wert.');
  note('Vito hat die Auflage an einen Fremden verkauft. Doras zweiter Bogen ist übrig geblieben.');return
 }
 if(h==='docket'||h==='cleanTape'||h==='tape')return say('t|Das war das letzte Mal, dass ich mit Dora sprach. In der Leitung hat etwas gepfiffen. Sie sagte, das sei der Kessel.','Glaubst du ihr?','t|Ich wollte ihr glauben. Sie hatte mir eine Tasse versprochen.');
 if(h==='photo')return say('t|Ist das dein Bruder?','Ich bin das.','t|Ich dachte immer, er sei der mit den Ohren.','Wir haben beide welche, Vito.');
 if(h==='nWhistle')return say('t|Bei uns im Haus durfte man nach neun Uhr nicht pfeifen. Bis mein Vater sich einen Kanarienvogel kaufte.');
 if(h==='foil'||h==='satz')return say('t|Ich habe mir einmal auf der Rechnung für einen Sarg die Adresse meiner Braut notiert. Jetzt kriegt sie jedes Jahr zu Allerseelen einen Brief vom Tischler.');
 return talk('t','print.t','Ich kann beim Reden weiterarbeiten. Du auch?',()=>[
  ['mann','Was hatte der Mann für ein Gesicht?',()=>{
   f.pencils=true;note('Ein Kunde mit österreichischem Akzent kaufte sämtliche Formulare. Die beiden Bleistifte erinnern mich an Veit. Eine Vermutung.');
   return say('t|Ich sehe die Leute immer nur bis zur Brusttasche. Zwei frisch gespitzte Stifte. Roter Staub unter den Nägeln. Deutsch, aus der Gegend von Graz.','Das macht nur einer. Konrad Veit hat vor jeder Vorlesung zwei Stifte gespitzt. Heute Nachmittag stand er noch in der Kazandžiluk.','t|Meiner hieß Herr Doktor. Genau wie du und die halbe Stadt.')
  }],
  ['oktober','Das Fach mit den Paragrafen ist leer.',()=>say('t|Seit Oktober. Da kam die Verordnung zu mir. Einer wollte sie als Aushang.','Die über die Schulen.','t|Die über die Schulen.','0|Er wischt eine Stelle am Pult sauber, die schon sauber ist.','t|Sonst hebe ich einen Satz auf. Für die zweite Auflage.','Und den?','t|Den habe ich eingeschmolzen. Gedruckt war er da schon.')],
  ['buch','Was schuldete dir Niko für mein Buch?',()=>say('t|Für deine Arbeit? Drei Monatslöhne. Die zweite Auflage ging auf mich.','Es gab eine zweite?','t|Auf dem ersten Titelblatt war ein R zu viel. Deine Mutter hat seinerzeit darauf bestanden, dass sie das erste Exemplar behält.','Sie hat es ihrem Bruder in Livno gezeigt. Der ist Lehrer.','t|Dann weiß ich jetzt, warum er seine Weihnachtskarten in Split drucken lässt.')],
  f.nTrust?['risiko','Warum hast du das Risiko auf dich genommen?',()=>say('t|Dora hat meiner Frau 1935 auf dem Weg zur Entbindung den Wagen bezahlt. Vor dem Krankenhaus hat sie den Fahrer noch um vier Dinar heruntergehandelt.','Wie viel schuldest du ihr heute?','t|Zwei Töchter. Die vier Dinar habe ich ihr zurückgegeben.')]
  :['ester','Du weißt, dass ich für Ester hier bin.',()=>say('t|Heut Mittag war der Herr hier für Niko. Dann kam einer für die Polizei. Ihr drei habt zusammen genau ein ehrliches Gesicht.','Ich habe eine Chance von eins zu drei?','t|Das Gesicht gehört deiner Mutter. Von dir hätte ich gern etwas Schriftliches.')]
 ])
}
function nightShop(){
 npc('t',nightPrinter,'Er riecht nach Flieder. Der schwarze Rand unter seinen Nägeln hat die Seife überlebt.','mhLetter photo foil satz docket tape cleanTape nWhistle');
 const empty=f.carbon||got('foil')||got('satz');
 hot('foil',empty?'Lampe am Pult':'Violetter Bogen',59,52,13,9,66,empty?'Anfassen':'Nehmen',async h=>{
  if(h==='tape')return nightPeel(false);
  if(!f.nTrust){await say('t|Die Sache ist für eine bestimmte Person hinterlegt.','Hast du neuerdings ein Postamt?','t|Dein Bruder hat mich einmal dafür bezahlt, dass ich schweige. Ich schulde ihm noch sieben Minuten.','t|Zeig mir, dass Dora dich schickt. Dann zähle ich sie nicht nach.');return}
  if(f.carbon||got('foil')||got('satz'))return say('Eine Glühbirne mit hundert Watt. Der Lack an ihrem Schirm ist schon weich.');
  take('foil');await say('Manche Buchstaben sind nur noch durchsichtige Furchen. Vom Blatt selbst bleibt mir das Violett am Daumen.')
 },()=>empty?'Ein Tropfen Wachs an der Tischkante schmilzt in der Hitze der Birne.':'An einer Ecke ist der Bogen umgeschlagen. Dora markierte so die Wochenenden in ihrem Kalender.','tape');
 hot('type','Setzkasten',88,49,21,24,76,'Durchsuchen',async()=>{
  sound('drawer');
  if(!f.nSheet&&!f.carbon){f.nSheet=true;take('imprint');return say('„Jakov Soldo, Dorktor der Philosophie.“','t|Das R habe ich ausgetauscht. Es hatte einen Sprung.','Und das zweite R?','t|Das fiel mir erst auf, als ich dir die Rechnung schrieb.')}
  if(!got('nTongs')&&!f.nStub){take('nTongs');return say('Die Setzerpinzette hat noch einen Klecks grauer Farbe an der Spitze.','t|Vom Staatsanwalt. Der wollte wissen, ob ich aus seiner Antrittsrede ein Haar entfernen kann.','Aus der Druckform?','t|Von seinem Revers. War viel zu lang für seine Frau.')}
  return say('Zwischen zwei Schimpfwörtern hat Vito sein Vaterunser liegen. Die Schrift ist dieselbe.')
 },'Ein Stapel einseitig bedruckter Bogen, eine Pinzette und ein ganzes Fach voll Fragezeichen.');
 hot('pull','Presse',17,52,28,40,31,'Bedienen',async h=>{
  if(h==='satz')return nightCopy(false);
  if(h==='foil')return say('Die Walze ist mit Filz bezogen. Vito würde mir den Fleck in Rechnung stellen.','Ein leerer Bogen dazwischen, und die Farbe hätte ein besseres Ziel.');
  if(h==='hand')return say('Einmal hin und zurück. Die erste Briefmarke aus Imotski. Ich glaube, ich lasse es.');
  sound('press');return say('Der Filz streift gleichmäßig über das Bett. Am Ende hat der Mann mit den Blumen einen violetten Daumen hinterlassen.')
 },'Kein Satz eingespannt. Die Walze macht beim Zurücklaufen das Geräusch von Vaters altem Knie.','satz foil hand imprint')
}

async function nightPeel(byEster){
 f.nPeeled=true;weg('wachs',byEster?'ester':'lampe');drop('tape');take('cleanTape');sound('paper');
 if(byEster)await say('e|Das gelbe Zeug kenne ich vom Retuschieren. Ein Einsatz für meine Taschenwärmer.','Deine was?','e|Zwei heiße Kartoffeln. Rahela hat sie mir in Zeitung gewickelt. Die kann ich im Dunkeln wenigstens von einem Objektiv unterscheiden.','Vor ein paar Jahren hättest du sie gegessen.','e|Eine davon ist schon weg.');
 else await say('Das Wachs zieht sich im Schein der Birne zu kleinen Perlen zusammen. Die falsche Zeile schwimmt jetzt obenauf.','t|So nah am Schirm war das letzte Mal meine Krawatte.','Du trägst doch nie eine Krawatte.','t|Seitdem.');
 await say('„An Ester Altarac, Fotoatelier. Nur Gepäck auf Reise. Wir nicht. Rückschein folgt. Dora.“',byEster?'e|Sie hat jedes Wort bezahlt. Und zwei davon dafür ausgegeben, dass wir uns keine falschen Hoffnungen machen.':'Das „wir“ ist doppelt unterstrichen.');
 note('Der Nachtrag überdeckt Esters Adresse. Dora schrieb am 22. März „Nur Gepäck auf Reise. Wir nicht.“ Danach kündigte sie einen Rückschein an.')
}
/* Die Nacht auf der Bank, zwischen Hauptpost und erstem Zug. Kein Feldbuch, keine
   Musik. Wer Ester ins Wort fällt, erfährt nicht, wo der Brief der Schule liegt. */
async function nightBench(raum){
 if(raum!=='station'||f.october!==undefined)return;
 scenePic('bank');wipe();S.scene('bank');
 await say('e|Schläfst du?','Nein.',
  `e|Du hast seit gestern früh ${['dreimal','viermal','fünfmal','sechsmal','siebenmal','achtmal'][lim(f.sorry||0,3,8)-3]} gesagt, dass es dir leidtut.`,
  'Ich habe nicht mitgezählt.','e|Ich schon. Es ging jedes Mal um den Aufsatz.',
  f.apology==='press'?'e|Einmal davon gedruckt.':'e|Einmal davon schriftlich.',...(f.setter?['e|Zweimal war es der Setzer.']:[]),
  'e|Weißt du, was im Oktober in der Zeitung stand?','Die Verordnungen.');
 const a=await ask('e','Und was hast du gemacht, als du damit fertig warst?','Ich habe umgeblättert.','Ich habe überlegt, ob ich dir schreibe.','Nichts sagen.');
 if(a===1)await say('e|Und?','Ich habe überlegt.');
 if(a===2)await say('e|Ja. Das habe ich auch gehört.');
 await zuhoeren([
  ['e|Zwei Wochen später kam David mittags mit seinen Zeichnungen nach Hause.','#telefon'],
  ['e|Meine Mutter hat den Brief von der Schule zu den Rechnungen gelegt. Damit er irgendwo liegt.','#telefon'],
  '#telefon',
  ['e|Ich saß am Telefon und habe gewartet, ob jemand anruft. Nicht du. Irgendwer.','#vorwurf'],'Wer hat angerufen?','e|Rahela.',
  '#vorwurf',()=>kulisse('bank-ester'),
  ['e|Du hast vier Jahre lang über deinen Ruf nachgedacht, Jakov. Jeden Tag, das glaube ich dir. Über meine Lage nicht einen.','#nein'],
  '#nein','Nein.'
 ],['Ester, ich …','e|Jetzt du?']);
 sound('rangieren');await wait(settings.fast?1300:3200);
 await say('Was soll ich tun?','e|Jetzt nichts. Morgen fragst du mich, was ich brauche. Und dann hörst du dir die ganze Antwort an.','Ja.');
 kulisse('bank');
 await say('e|Nučada buena.','Gute Nacht.');
 f.october=a
}
async function nightAnka(h){
 if(!f.anka&&h==='docket'){
  f.anka=true;players();
  await say('a|Merkwürdig. Zum dritten Mal heute diese Nummer. Sollte ich Ihre Stimme kennen?','So viel Zeit haben wir heute noch gar nicht miteinander verbracht.','a|Einer mit Ihrer Stimme hat vorhin den Empfang einer Nachricht für Frau Altarac bestätigt.','e|Ich bin Ester Altarac. Ich habe gestern so lange am Fenster gesessen, bis ich unseren Briefträger mit seinem eigenen Bruder verwechselt habe.','a|Ihr Ausweis stimmt. Und hier ist Ihre Empfangsbestätigung.','e|Ich unterschreibe seit zwölf Jahren mit vollem Namen. Der Mensch hier schreibt „Frau Fotograf“.');
  const a=await ask('a','Gehört der Herr zu Ihnen, Frau Altarac?','Ich bin …','Ich warte draußen, wenn dir das lieber ist.');
  f.listened=a!==0;
  if(a===0)await say('e|… sehr schnell mit einer Antwort. Wir arbeiten zusammen.');
  else await say('e|Er gehört zur Sache. Auch wenn er selbst das noch nicht ganz glaubt.');
  await say('a|Auf der Empfangsbestätigung steht mein Kürzel. Als mir das mit der Unterschrift auffiel, habe ich das Original zurückbehalten.','e|Bekommen wir das zur Prüfung?','a|Sie sind die Einzige, die ein Recht darauf hat. Ich lasse das Empfangsbuch so lange offen.');
  note('Jemand hat Esters Telegramm quittiert. Die angebliche Unterschrift lautet „Frau Fotograf“. Die Beamtin Anka Marić hat die Meldung aufbewahrt.');return
 }
 if(!f.nProof&&h==='cleanTape'){
  f.nProof=true;sound('stamp');
  await say('a|Woher haben Sie den Streifen, der eben noch darunter … Ach du meine Güte.','e|Rückschein. Haben Sie so etwas auch für mich?','a|Ein grüner Brief von der Gepäckstelle. Ich habe die Ausgabe gesperrt. Die Verantwortung für eine falsche Zustellung reicht für zwei Monatsgehälter.','Sie haben die erste noch rechtzeitig bemerkt.','a|Erst als es zu spät war. Mein Vater würde jetzt schon schlafen, wenn er nicht den Gepäckdienst hätte.','e|Ihr Vater?','a|Branko Perić, Gepäckmeister. Er verbringt jede Nachtschicht mit zwei gekochten Eiern und einer Zeitung von gestern.');
  note('Branko Perić, Ankas Vater, hat einen Brief für Ester aufgegeben. Anka sperrte die Zustellung nach dem Betrug.');return
 }
 
 if(!f.anka){
  return talk('a','post.a','Geht es um die Anschlüsse nach Wien?',()=>[
   ['wien','Was ist dort los?',()=>say('a|Seit dem Mittag legen sie dort alle auf, bevor ich meine Ansage beende. Jetzt weiß ich, was die Leute von meiner Stimme halten.','Sie haben eine Stimme, mit der man sich im Dunkeln zurechtfindet.','a|So eine hatte ich schon als Kind. Meine Mutter nannte es vorlaut.')],
   ['dora','Ich suche eine Nachricht von Dora Winter.',()=>say('a|Die letzte Frau Winter wollte ihr Telegramm nach dem dritten Wort zurück. Ihre Tochter hatte am Telefon „verlobt“ gesagt. Es war „verlobt gewesen“.','Meine Bekannte hat aus Mostar geschrieben.','a|Meine vorige Schicht hatte über dreihundert Eingänge. Alle mit einer eigenen Nummer.')],
   ['dienst','Wie lange haben Sie heute Dienst?',()=>say('a|Bis der Kollege mich ablöst oder bis ich ihn ablöse. Je nachdem, wer zuerst wieder aufwacht.')]
  ])
 }
 if(h==='tape')return say('a|„Zustellung an Lager III.“ Jedes Mal, wenn ich darüberstreiche, bleibt mir etwas Gelbes am Finger kleben.');
 if(h==='green')return say('a|Das Siegel ist trocken. Ich habe einmal zu früh zugegriffen. Meine Daumenkuppe hatte danach den Rang eines Abteilungsleiters.');
 return talk('a','post.a2','Im Amt bin ich für die Nacht zuständig. Für den Morgen ist hier niemand zuständig.',()=>[
  ['anruf','Wer hat für Ester angerufen?',()=>say('a|Ein Mann mit einem Sprachfehler. Er setzte jedes Mal ab, bevor er „Lager“ sagte.','Vielleicht, weil das Wort nicht auf seinem Zettel stand.','a|Oder weil die Frau neben ihm ihren Finger auf der Zeile hatte. Ich konnte sie atmen hören.')],
  f.nProof?['vater','Sie und Ihr Vater haben dieselbe Nachtschicht?',nightElder]
  :['leute','Wie viele Leute arbeiten nachts hier?',()=>say('a|Ich, der Nachtwächter und der Spatz über dem mittleren Fenster. Der Spatz ist der Einzige mit Aussicht auf eine feste Stelle.')],
  ['morgen','Ihr Nachtdienst dauert bis morgen früh?',()=>say('a|Ja. Mein Kollege heiratet morgen.','Und Sie haben ihn deshalb nach Hause geschickt?','a|Er fängt nur immer wieder von der Hochzeit an. Mir kam das Amt auf einmal so klein vor.')]
 ])
}
async function nightElder(){
  if(f.delivered)return say('a|Dann wartet er wieder auf mich. Wenn man ihm die Wahrheit sagt, ist es genauso.');
  if(f.letterHome)return say('a|Der Holunder hat bei uns noch jeden Winter überstanden. Beim Vater bin ich mir von Jahr zu Jahr weniger sicher.');
  f.letterHome=true;note('Anka und ihr Vater haben einen alten Familienspruch. „Der Holunder blüht“ bedeutet, sie kommt allein nach Hause.');
  return say('a|Nach dem Tod meiner Mutter hat er mich im Morgengrauen abgeholt. „Der Holunder blüht“ heißt, er kann ohne mich heimgehen.','Es ist März.','a|Angefangen haben wir im Mai. Damals stimmte es.','Wir treffen ihn morgen früh am Bahnhof.','a|Für den alten Mann wäre das gerade früh genug.')
}
async function nightEsterPost(h){
 if(h==='tape')return nightPeel(true);
 if(h==='green')return say('e|Mein Name, meine Adresse, meine Unterschrift. Im Moment gefällt mir der Anblick besser als jedes Foto von mir.');
 return talk('e','post.e','In dieser Halle hört man jedes Wort zweimal.',()=>[
  ['name','Hast du eine Ahnung, wer deinen Namen benutzt?',()=>say('e|Mein Vetter und ich standen mal zwei Stunden vor dem Büro eines Mannes, der behauptete, er sei ich. Er stritt es ab.','Dass er du sei?','e|Dass ich es sei. Er hatte Papiere. Ich hatte einen steinernen Blumentopf.','Wer hat nachgegeben?','e|Der Topf.')],
  ['david','David. Wie lange kennst du ihn schon?',()=>say('e|Sein erster Schrei war gleichzeitig mein erster Schultag. Niemand aus der Familie hat auf mein neues Kleid geachtet.','Und seither trägst du Schwarz?','e|Seither bin ich diejenige, die die Bilder macht.')],
  ['dora','Was ist mit Dora und dir passiert?',()=>say('e|Sie wollte die Fahrt ohne mich machen. Ich habe ihr vorgeworfen, sich immer zu überschätzen.','Und sie?','e|Sie hat mir recht gegeben. Und mich am Morgen vor einem leeren Bett stehen lassen.')],
  f.letterHome&&['spruch','Bei euch gab es auch solche Sprüche?',()=>say('e|„Der Kaffee wird kalt.“ Das sagte bei uns die Tante, wenn sie einen Gast loswerden wollte.','Deine Tante hat bei meinem letzten Besuch dreimal frischen gebracht.','e|Meine Mutter hat jedes Mal heimlich den Ofen angeheizt.')]
 ])
}
function nightPost(){
 npc('a',nightAnka,'An ihrem Finger ist ein heller Streifen, wo sie vor der Schicht den Ring abgezogen hat.','docket tape cleanTape green');
 if(f.anka)npc('e',nightEsterPost,'Sie hat die Hände in den Manteltaschen. Aus einer riecht es nach Zeitung und heißer Erde.','docket tape cleanTape green');
 if(!f.tape)hot('tape','Telegraf mit Papierrolle',9,50,16,24,21,'Anfassen',async()=>{
  if(!f.anka)return say('Über der Klammer hängt ein kleines Schild. „Für die Aushändigung haftet die diensthabende Beamtin.“');
  f.tape=true;sound('telegraph');take('tape');
  await say('Die Klammer hat sich durch zwei Schichten Papier gedrückt. Der Nachtrag ist mit gelbem Wachs befestigt.','e|„Geänderte Zustellung. Lager III.“ Und darunter schimmert mein Name durch.','Im Wachs steckt ein einzelnes schwarzes Haar. An der ersten Adresse klebt noch ein Tropfen.');
  note('Unsere Ausfertigung trägt eine zusätzliche Zeile mit der Adresse „Lager III“. Wer hat sie aufgeklebt?')
 },'Unter dem blanken Messingbügel steckt ein einzelner Empfangsstreifen. Ein Zipfel steht ab.','docket');
 hot('wires','Diensttelefon',81,47,14,24,71,'Telefonieren',async h=>{
  if(!f.nProof)return say('Auf einer kleinen Tafel stehen die Anschlüsse der Bahn. Im Hörer spricht ein Mädchen mit seiner Großmutter über den Preis von Hühnern.');
  if(f.wires)return say('b|Die Gepäckstelle. Wenn das wieder der Mann mit den Hühnern ist, die zählen als Reisende.','Es ist schon gut, Herr Perić.','b|Und das habe ich ihm auch gesagt.');
  Musik.still();sound('bell');
  const a=await ask('b','Gepäckstelle. Die Auskunft hat geschlossen, der Gepäckmeister überlegt es sich noch.','Es geht um einen Brief, den Sie aufgegeben haben.','Meine Bekannte hat ihre Unterschrift verloren.','Sie sprechen mit der Auskunft. Ich bin auch noch da.');
  if(!a)await say('b|Dann ist er bereits zweimal so weit gekommen wie ich.');
  if(a===1)await say('b|Ist das die junge Frau, die neuerdings mit „Frau Fotograf“ unterschreibt?','Sie haben davon gehört?','b|Der Mann mit ihrer Vollmacht hat seinen Hut hier vergessen.');
  if(a===2)await say('b|Schön. Um wie viel Uhr hat gestern mein Kollege Dienstschluss gemacht? Laut seiner Frau war er um Mitternacht noch hier.');
  f.wires=true;
  await say('e|Ester Altarac. Dora Winter erwartet eine Bestätigung über eine Rücksendung.','b|Sie sind die dritte Person mit dem Namen und die erste, die nach Dora fragt. Einen Moment.','b|Anka? Der grüne Brief ist für die Dame am Apparat. Das nehme ich auf meine Kappe.','a|Auf deiner Kappe schläft jetzt sicher der Kater.','b|Dann auf den Kater. Um fünf bin ich wieder da.');
  note('Branko bestätigte den Rückschein für Ester. Auch bei ihm ist jemand unter ihrem Namen aufgetreten.')
 },'Im Verzeichnis sind die Anschlüsse des Bahnhofs mit roten Bleistiftstrichen übersät.','docket tape cleanTape green');
 if(!f.green)hot('mailbag','Postfächer',94.5,43,9,28,86,'Öffnen',async()=>{
  if(!f.nProof)return say('Jeder Brief hier hat seine eigene kleine Uniform.');
  if(!f.wires)return say('Das grüne Kuvert trägt einen amtlichen Sperrvermerk. Anka hat ihren Namen dreimal quer darübergeschrieben.','a|Aufheben kann ihn nur die Stelle, die den Brief aufgegeben hat. Um diese Zeit geht dort höchstens noch das Telefon.');
  f.green=true;drop('docket','cleanTape');take('green');sound('stamp');
  await say('e|Vier Unterschriften auf einem Brief. Wenn ich eine berühmte Frau werde, verkaufe ich den für ein Vermögen.','a|Dann ziehen Sie bitte die Portoerhöhung für nächstes Jahr ab. Es wäre schade, wenn Sie deswegen Ihren Beruf aufgeben.','Wie lange haben wir bis fünf?','e|Eine halbe Nacht auf einer harten Bank. Du hast den besseren Mantel.','Wir können tauschen.','e|Ich hatte an Teilen gedacht.');
  note('Der Rückschein gilt für einen Musterkoffer aus Mostar. Die Gepäckstelle öffnet erst am Morgen.')
 },'Zwischen den braunen Umschlägen steckt ein einziger grüner. Derselbe Name dreimal in blauer Tinte.','cleanTape docket')
}

async function nightWhistle(ester){
 f.nStub=true;weg('pfeife',ester?'ester':'pinzette');drop('nTongs','nWhistle');take('nStub');sound('paper');
 if(ester)await say('e|David hat in dieser Pfeife immer seine Liebesbriefe geschmuggelt.','Wie lang konnte so ein Brief schon sein?','e|„Heute auch.“ Er hatte wenig Geld und war sehr ausdauernd. Einmal mit der Haarnadel unter den Rand …');
 else await say('Die Pinzette fasst gerade noch den Rand. Eine halbe Umdrehung … und da ist er. Ein hauchdünner Frachtabschnitt.');
 await say('„Sechs Stück Reisegut. Wagen C. Zug 29.“ Und am Rand steht „Soldo“. Nur der Familienname.','Das kann ich so schön lesen, weil ich ihn schon mit fünf auf jeden Stein in unserem Hof geschrieben habe.');
 note('In der Pfeife steckte der Abschnitt für sechs Gepäckstücke. Jemand hat Soldo an den Rand geschrieben. Es steht kein Vorname dabei.')
}
async function nightOpen(withEster){
 f.luggage=true;weg('koffer',withEster?'ester':'bronze');sound('clasp');drop('tagB');take('nWhistle');
 if(withEster)await say('Du siehst aus, als hättest du Erfahrung mit diesen Schnappverschlüssen.','e|Einen Winter lang habe ich fast jeden Abend einen solchen Koffer gepackt. Meistens für Leute, die das Haus durch die Küche verließen.','Deine Seite hält?','e|Schon offen.');
 else await say('Der kleine Finger aus Bronze sitzt genau unter der Feder. Jetzt habe ich beide Hände frei.','e|Was würde der Direktor sagen, wenn er das sähe?','„Fund siebzehn. Reisegebrauch. Vermutlich kultisch.“');
 sound('luggage');await say('Sechs Stoffhüllen für Pässe. Alle leer.','e|Die habe ich genäht. Das grüne Garn reicht immer nur für fünf. Die letzte hat David mit rotem Garn genäht.','Und in der roten steckt eine Pfeife.','e|Er hat sie sich zum zehnten Geburtstag gewünscht. In der Straße waren alle froh, als er sie nach ein paar Tagen schon wieder verloren hatte.','Das Mundstück ist verstopft. Im Schlitz steckt etwas Weißes.');
 note('Der zurückgesandte Musterkoffer enthielt sechs leere Passhüllen und Davids Blechpfeife. Er hat die letzte Hülle selbst genäht.')
}
async function nightFreight(clerk){
 f.trains=true;weg('plan',clerk?'branko':'aushang');sound('found');
 if(clerk)await say('b|Die Neunundzwanzig. Unser Samstagszug zur Küste. Wagen C hat eine eigene Bremse und einen eigenen Begleiter. Letzte Woche sogar einen eigenen Hund.','Wer in Mostar mit ihm ankam, musste also nicht zwangsläufig ins Personenabteil?','b|Mein Sohn, der Hund ist der Einzige, von dem ich das mit Bestimmtheit weiß.');
 else await say('Im Kleindruck steht „Durchgehender Gepäckwagen zur Küste. Fahrgäste steigen in Mostar um.“ Wagen C.','e|Dann konnte das Gepäck von allein ans Meer.','Ganz so allein nicht. Wer den Wagen aufgegeben hat, konnte in Mostar geblieben sein.');
 await say('e|Hamdija hat sechs Menschen am Hof gesehen. Wir haben den Schein für sechs Taschen. Und auf dem Papier steht dein Name.','Mein Bruder hat den Hof in Mostar übernommen, als Vater starb. Die erste Unterschrift unter dem Vertrag war meine.','e|Jakov, wie viele Verträge hast du seither unterschrieben?','Genug, dass mir auf einmal schlecht wird.');
 note('Wagen C fuhr zur Küste durch. Reisende hätten in Mostar umsteigen müssen. Der Frachtabschnitt beweist allein die Beförderung der Koffer.')
}
async function nightBranko(h){
 if(!f.branko&&h==='green'){
  f.branko=true;drop('green');take('tagB');sound('stamp');
  await say('b|Na, gut geschlafen?','Ich glaube, Ihre Regierung klebt mir noch an der Wange.','b|Das ist die Ausgabe von vorgestern. Die von heute hätte färben können.','e|Wir sind wegen der Sendung aus Mostar hier.','b|Samstag abgefertigt. Sonntag zurück. Der Anhänger ist mir beim Ausladen gerissen. Hier ist die Hälfte, die in meiner Hand blieb.','Und die Farbe?','b|Wenn ich Rot und Grün auseinanderhalten könnte, wäre ich drüben beim Fahrdienst. Ich hatte die Mütze schon bestellt.');
  note('26. März. Branko hat den Musterkoffer selbst vom Wagen gehoben. Dabei riss der Anhänger.');return
 }
 if(h==='nStub'&&!f.trains)return nightFreight(true);
 if(h==='nWhistle')return say('b|Den Lärm erkenne ich auch ohne Ton. Ein paar Tage war ich fest entschlossen, der Mutter des Jungen ein Akkordeon zu kaufen.','Weshalb das denn?','b|Ein Akkordeon trägt man ungern zum Bahnhof.');
 if(h==='tagB')return say(f.nTrunk?'b|Zwei Schlösser. Der Besitzer war offenbar schon einmal bei uns zu Gast.':'b|Einmal habe ich so eine Marke zusammen mit meiner Lohntüte abgegeben. Zum ersten Mal in sieben Jahren hatte ich abends Geld übrig.');
 if(h==='photo')return say('b|Die Straße hinter Imotski kenne ich. Unser Omnibus ist einmal an einem Ochsen gescheitert.','Er wollte nicht zur Seite?','b|Er wollte mit.');
 return talk('b','station.b','Ich kann das ganze Land an seinen Koffern erkennen. Bei den Leuten ist es schwieriger.',()=>[
  f.letterHome&&!f.delivered&&['holunder','Ich soll Sie von Anka grüßen. Bei Ihnen blüht schon der Holunder.',()=>{
   f.delivered=true;note('Ich habe Ankas Gruß ausgerichtet. Ihr Vater lachte. Seine Mütze hängt noch am Haken.');
   return say('b|Ach. Jetzt schon? Gestern war er noch voller Schnee.','Ich glaube, sie will Ihnen den Weg ersparen.','b|Seit ihrer Hochzeit habe ich acht Paar Schuhe durchgelaufen.','Sie sind stolz darauf.','b|Auf sie. Die Schuhe hatten früher bessere Sohlen.')
  }],
  ['altarac','War noch jemand wegen Frau Altarac hier?',()=>say('b|Ein Mann mit Hut. Wollte mir eine Fahrkarte abkaufen, die schon jemand benutzt hatte.','Einem Sammler sind alte Karten mehr wert als neue.','b|Ein Sammler, der sich für die Namen der Reisenden interessiert, hat bei mir Berufsverbot.')],
  ['anka','Ist Ihre Tochter schon lange beim Fernamt?',()=>say('b|Als kleines Kind hat sie uns beim Frühstück schon miteinander verbunden. Wir saßen alle drei am selben Tisch. Die Gebühr war ein halber Pfannkuchen.')],
  ['sohn','Haben Sie außer Anka noch Kinder?',()=>say('b|Einen Sohn. Ein Nachzügler. Seit Februar ist er bei den Soldaten.','Schreibt er?','b|Was es zu essen gibt. Wo er ist, darf er nicht schreiben.','0|Er sieht auf die Uhr über dem Gleis, obwohl kein Zug kommt.','b|Ich habe ihn selbst hineingesetzt. Dritter Wagen, am Fenster. Sonntags gehe ich immer bis zum dritten Wagen mit.')],
  ['strecke','Haben Sie eigentlich eine Lieblingsstrecke?',()=>say('b|Die letzten drei Meter vorm Prellbock. Da sitzt der Reisende schon mit dem ganzen Wintermantel auf dem Schoß und zählt die Knöpfe. Noch einen Moment, dann sieht er, wer gekommen ist.')]
 ])
}
async function nightEsterStation(h){
 if(h==='tagB'&&f.nTrunk&&!f.luggage)return nightOpen(true);
 if(h==='tagB'&&!f.nTrunk)return say('e|Das Stück hat fast genau den Umriss einer Nase, die ich am Sonntag für einen Pass ins Profil setzen sollte.');
 if(h==='nWhistle')return nightWhistle(true);
 if(h==='green')return say('e|Jemand hat seinen Daumen beim Siegeln in das Wachs gedrückt. Wer weiß, wie viele Familienbilder ich aufnehmen müsste, bis ich ihn wiederfinde.');
 if(!f.trains)return talk('e','station.e','Seit wir hier stehen, hat der Mann mit der Zeitung dreimal dieselbe Seite umgeschlagen.',()=>[
  f.nTrunk&&!f.luggage&&['koffer','Dieser Koffer ist für uns beide bestimmt.',async()=>{await nightOpen(true);return ENDE}],
  ['mann','Findest du, er beobachtet uns?',()=>say('e|Jetzt sieht er zu dir.','Ich winke einfach zurück.','e|Er winkt auch.','Vielleicht ist er höflich.','e|Dann ist er bestimmt nicht von der Polizei.')],
  ['schlaf','Hast du überhaupt ein Auge zugetan?',()=>say('e|Zehn Minuten. Dann hat jemand im Schlaf Deutsch gesprochen.','Ich?','e|Du hast die ganze Zeit auf Französisch widersprochen.')],
  f.luggage&&['huelle','Hast du noch mehr davon genäht?',()=>say('e|Zwei.','Für wen?','e|Eine liegt zu Hause in der Schublade. Meine Mutter hat ihre Nähnadeln hineingesteckt.','Und die andere?','e|Es war noch Stoff übrig.','0|Sie schließt die Kameratasche.')],
  ['mostar','Was glaubst du, was uns in Mostar erwartet?',()=>say('e|Vor zwei Wochen schrieb mir Dora, sie habe einen Wagen. Ich hatte sie nur um einen Platz für eine Nacht gebeten.','Das ist eigentlich typisch für sie.','e|Seit ich Dora kenne, habe ich immer eine Zahnbürste in der Kameratasche.')]
 ]);
 if(f.verified)return say(f.warned?'e|Dein Bruder hat meinen Namen gewusst. Ob er wohl auch weiß, in welchem Abteil wir sitzen?':'e|Als ich vor vier Jahren neben dir im Zug saß, hast du den ganzen Weg geschlafen. Diesmal bin ich dran.');
 const a=await ask('e','Ich habe gerade den letzten Dinar für das Telefon in der Faust warm gehalten. Wie gut kennst du deinen Bruder heute?','Ich will sein Gesicht sehen, wenn er uns erkennt.','Ich rufe ihn an. Wenn er Dora noch erreichen kann, zählt jede Stunde.','David ist dein Vetter. Die Münze gehört dir.');
 f.warned=a===1;f.partner=a===2;
 if(a===2)await say('e|Wenn Niko die sechs versteckt hat, möchte ich wissen, vor wem. Bis dahin bleibt er in dem Glauben, du seist ein sehr nachlässiger Bruder.','Das dürfte ihm leichtfallen.');
 if(a===1){
  sound('coin');
  await say('n|Spedition Soldo.','Niko? Ich bin auf dem Weg nach Mostar.','n|Wenn du Geld brauchst, bist du zu spät dran.','Ich brauche zehn Minuten. Wir könnten uns im Hof treffen.','n|Warte beim Tabakladen. Und lass Ester da raus.','Seit wann …','e|War das eben mein Name?','Ja. Ich hatte ihm nur gesagt, dass ich komme.')
 }else await say('Ich habe meinen Bruder noch nie überrascht. Er stand immer an der Tür, bevor ich die Klinke berührt hatte.','e|Damit habe ich bei David erst vor einem Jahr aufgehört.','Weil er erwachsen ist?','e|Weil er mir einmal von außen „Ich bin noch gar nicht da“ zugerufen hat.');
 if(f.apology==='ester')await say('e|Auf deinem Brief fehlten übrigens vier Wörter.','Ich dachte, die hätte ich oft genug gesagt.','e|Gesagt schon.'+(f.toldEarly?' Einmal sogar vor einer Zeugin.':'')+' Wenn es das nächste Mal um mich geht, möchte ich schon den ersten Entwurf lesen.','Abgemacht.');
 else await say('e|Ich habe ein paar Zeilen für die Redaktion geschrieben. Meine Fassung erscheint unter meinem Namen.','Das wird den Herausgeber freuen.','e|Dann muss ich noch etwas ändern.');
 sound('coin');f.verified=true;take('passB');
 await say('e|Unsere Fahrkarten. Zwei Plätze am Fenster.','Ich sehe aber nur ein Fenster.','e|Es hat zwei Seiten.');
 note(f.warned?'Niko hat am Telefon von Ester gesprochen, obwohl ich sie mit keinem Wort erwähnt hatte.':'Niko weiß von uns aus nichts über die bevorstehende Reise. Wie viel hat er schon von anderen gehört?')
}
function nightStation(){
 npc('b',nightBranko,'An den Knöpfen seiner Uniform sieht man, wie schwer es ihm fällt, beim Reden die Hände stillzuhalten.','green tagB nWhistle nStub photo');
 npc('e',nightEsterStation,'Sie hat den Kameragurt um das Handgelenk geschlungen. Das tut sie nur bei Aufnahmen, die gefährlich werden könnten.','photo hand green tagB nWhistle nStub passB');
 hot('luggage',f.nTrunk?'Roter Koffer':'Reisegepäck',15,66,18,19,25,'Öffnen',async h=>{
  if(f.luggage)return say('Sechs Streifen verblichener Samt. Der Rest des Koffers sieht aus, als hätte noch nie etwas darin gelegen.');
  if(!f.branko)return say('Die roten Siegel sind unversehrt. Das wäre auch eine schöne Inschrift auf meinem Grabstein, wenn ich hier vor Zeugen einen Koffer aufbreche.','b|Hier rührt keiner etwas an, ehe ich einen Schein gesehen habe.');
  if(!f.nTrunk){
   if(h!=='tagB')return say('Die Nummern sind im Regen verlaufen. Einem der Anhänger fehlt ein gutes Stück. Die andere Hälfte müsste genau in den Riss passen.');
   f.nTrunk=true;sound('fit');await say('Zwei abgerissene Küstenlinien. Keine Bucht zu viel. Der da oben ist unser Koffer.');
  }else if(h==='hand')return nightOpen(false);
  sound('rattle');return say('Zwei Federverschlüsse, weit auseinander. Sobald ich zum zweiten greife, schnappt der erste wieder zu.','Zum ersten Mal in meinem Leben hätte ich gern die Armspannweite meiner Tante Zora.')
 },()=>f.luggage?'Nur das Futter ist noch ganz.':f.nTrunk?'Bei jedem Verschluss genügt leichter Druck. Beide springen von allein wieder zurück.':'Das Gepäck ist trocken, die Anhänger sind noch feucht.','hand green tagB photo');
 hot('trains','Aushang der Bahn',20,42,13,21,28,'Lesen',async h=>{
  if(h==='nStub'&&!f.trains)return nightFreight(false);
  return say(f.trains?'Im Frachtteil steht in einer Fußnote, was den Unterschied macht. Durchgehender Wagen, Umstieg für Reisende.':'Vorn die Verbindungen für die Reisenden. Darunter, in einer viel kleineren Schrift, die einzelnen Gepäckwagen. Laut Aushang reisen Hunde in beiden Klassen gleich bequem.')
 },'Über den Verbindungen zur Küste hat jemand mit Kreide einen leeren Koffer gezeichnet.','nStub passB');
 hot('depart','Zug nach Mostar',55,47,21,25,48,'Einsteigen',async h=>{
  if(!f.verified)return say(f.trains?'Seit wir den Namen Soldo gelesen haben, hält Ester die Faust geschlossen. Ich kenne diesen Blick.':'Die Lok setzt noch um. Der Schaffner hält sich mit beiden Händen an seinem ersten Kaffee fest.');
  if(!f.vorschlag){f.vorschlag=true;await say('e|Die Koffer sind am Meer. Wer nach ihnen fragt, fragt am Hafen.','Dann fragen wir am Hafen.','e|Wenn wir beide fragen, sind wir ein Paar mit einer Frage.','e|Wenn ich vorfahre, bin ich eine Frau mit einer Kamera. Davon sitzen am Hafen drei.')}
  const a=await ask('e','Der Zug geht über Mostar bis Metković. Von dort fährt ein Dampfer.','Fahren wir zusammen.','Fahr vor. Ich komme nach.','Einen Moment noch.');
  if(a===2)return;
  f.allein=a===1;
  if(f.allein)await say('e|In Mostar bleibe ich sitzen. Du steigst aus, als hättest du mich nie gesehen.','Und wenn etwas ist?','e|Dann rufe ich in eurem Hof an und verlange Fracht.');
  else await say('e|Dann nimm den Fensterplatz. Du schläfst sowieso.');
  sound('whistle');
  await say(f.delivered?'b|Zwei Pfannkuchen für unterwegs. Der mit dem Holunder gehört eigentlich meiner Tochter. Sie ist ja der Meinung, ich sei schon zu Hause.':'b|Gute Fahrt. Wenn ihr auf der Rückreise wieder hier schlafen wollt, ist eure Bank vermutlich noch frei.',f.pencils?'e|Auf dem Bahnsteig steht einer mit zwei Bleistiften in der Brusttasche. Er hat mich eben nach der Uhrzeit gefragt. Erkannt hat er mich nicht.':'e|Jakov, deine Fahrkarte. Du hattest sie eben zwischen den Zähnen.');
  if(f.pencils&&f.bleistift)await say('Einer von den beiden ist neu.','e|Woher weißt du das?','Den alten habe ich.');
  await startChapter(4)
 },'Der Dampf hängt noch im Tal. Gleich hört man die Räder über die erste Weiche schlagen.','passB')
}
function pressRoom(id){
 if(id==='print')return nightShop();
 if(id==='post')return nightPost();
 return nightStation()
}


