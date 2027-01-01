/* Split. Die Pension Jadran und das Postfach, das niemand leeren soll. */
'use strict';
Object.assign(inventory,{
 tag:[28,'Namensschild','Am Gepäckzettel hängt ein ablösbares Schildchen. Auf cremefarbenem Papier steht in grüner Tinte „D. Winter, Jadran 4“.'],
 wash:[25,'Wäschebon','Unterschrift der Wäscherin. Für die Zimmer 2, 4 und 5 gingen alle sechs Garnituren ungebraucht zurück.'],
 log:[17,'Meldeabschrift','Dora Winter mit fünf Begleitern. Sechs Unterschriften in identischer Handschrift. Auf jeder Zeile ein verwischtes Datum.'],
 yFalse:[12,'Zwei Listen','Am 23. März rechnet die Pension sechs Betten ab. Die Wäscherin bekam alle sechs Laken unbenutzt zurück.'],
 yBlank:[11,'Hauskuvert','Ein leeres Kuvert der Pension Jadran mit dem winzigen goldenen Bett auf der Lasche.'],
 yFilled:[8,'Dickes Kuvert','Das Kuvert sieht gut gefüllt aus. Auf der glatten Vorderseite fehlt jede Spur von Tinte.'],
 yNamed:[27,'Doras Name','Das Namensschild klebt sauber auf dem Hauskuvert. Der Umschlag ist so dünn, dass er in der Zugluft raschelt.'],
 yDecoy:[8,'Doppelgänger','Doras Name, das goldene Bett und sechs Fahrkarten. Aus zwei Schritten Entfernung sehe ich selbst keinen Unterschied.'],
 quittung:[9,'Quittung','Zimmer 7, ein Bett. Der Stempel sitzt gerade. Also hat Dora ihn selbst gesetzt.'],
 laken:[36,'Laken','Pension Jadran, vierfach gefaltet. Man sieht noch jeden Knick.'],
 mail:[11,'Doras Brief','„Ester, wenn es am Samstag nichts wird, frag den Kleinen. Seine Mutter weiß noch, was bei Gavan stehen blieb.“'],
 copy:[12,'Durchschlag','Zwei Zahlungseingänge für jeden Laster. Veits Kürzel in Blau, dahinter der Stempel eines Kontors in Zadar.']
});

async function splitStart(){
 note('29. März, Split. Laut Telegramm wohnen Dora und die anderen seit Sonntag in der Pension Jadran. Ihre Fahrkarten sind bei mir.');
 if(f.allein)return say('Hauptmann Radović steht am Kai. Ihm verdanke ich eine Grabungsgenehmigung und drei sehr unangenehme Nachmittage.','In Mostar hatte er gestern noch einen Schnurrbart. Zum Glück hat seine Uhr immer noch den Sprung im Glas.','0|An der Laterne neben den Koffern ist ein Kreidestrich, so hoch wie Esters Schulter.','Sie ist da. Und sie hat gesagt, ich soll sie nicht kennen.');
 await say('e|Der Mann am Kai hat sich in Mostar mit einem Bootsmann unterhalten.','Hauptmann Radović. Ihm verdanke ich eine Grabungsgenehmigung und drei sehr unangenehme Nachmittage.','e|Er hatte gestern noch einen Schnurrbart.','Zum Glück hat seine Uhr immer noch den Sprung im Glas. Männer gibt es in Split ja einige.','e|Auf dem Dampfer dort war David als kleiner Junge. Er hat die ganze Fahrt unter einem Tisch verbracht.','Seekrank?','e|Blinder Passagier. Er wollte das Meer sehen. Gesehen hat er vier Stunden lang ein Tischbein.');
}

function splitQuestion(){
 const guest='Haben die sechs hier geschlafen?',spy='Wer beobachtet die Rezeption?',cover='Wie bleibt der Schein gewahrt?',fate='Wem traue ich mit Doras Beweisen?';
 if(!f.clean){
  if(!got('log'))return [guest,'Betritt die Pension unter dem Bettschild und lies das Gästebuch.','Die Pension verdient an jeder belegten Nacht.'];
  if(!got('wash'))return [guest,'In der Pension liegt ein rosa Bon auf der Kommode. Nimm ihn.','Die Hausarbeit hinterlässt ihre eigene Buchhaltung.'];
  return [guest,'Kombiniere die Meldeabschrift mit dem Wäschebon.','Die Wirtin und die Wäscherin haben denselben Sonntag sehr verschieden erlebt.'];
 }
 if(!f.yBell)return [spy,'Betätige die kleine goldene Glocke neben dem Gästebuch.','Selbst bei verlassener Rezeption hört irgendjemand den Ruf der Kundschaft.'];
 if(!f.mirror)return [spy,'Warte in der Pension vor dem großen Spiegel ab, wer sich im Gang bewegt.','Ein Mann kann sich hinter einer Ecke verstecken. Sein Spiegelbild manchmal nicht.'];
 if(!f.offer)return ['Was will der Hauptmann mit sechs falschen Gästen?','Zeige Vuk an der Riva die beiden Listen oder sprich ihn auf die falschen Gäste an.','Die Uhr kenne ich aus Sarajevo. Die sechs Namen kennt er von hier.'];
 if(!f.cafe)return ['Wen bezahlt der Bote?',f.zusehen?'Setz dich im Café noch einmal an den freien Tisch. Liegen bleibt die Zeitung, die schwer ist. Also hat der Bote Vuks Mann etwas gegeben.':'Setz dich im Café an den freien Tisch und sieh zu, was mit den beiden Zeitungen geschieht.','Vuk sagt, sein Mann sitzt im Café. Dort sitzt noch einer.'];
 if(!got('mail')){
  if(!got('tag')&&!got('yNamed')&&!got('yDecoy'))return [cover,'Nimm das Namensschild an den Koffern draußen an der Riva.','Reisende schreiben ihren Namen auf vieles, das zusammen mit ihnen ankommen soll.'];
  if(!got('yDecoy'))return [cover,got('yNamed')?'Kombiniere das beschriftete Kuvert mit den Fahrkarten.':got('yFilled')?'Bringe das Namensschild am dicken Kuvert an.':'Kombiniere das Hauskuvert in der Tasche mit dem Namensschild und den sechs Fahrkarten.','Aus der Ferne erkennt man die grüne Schrift und die Dicke des Briefes. Den Inhalt sieht niemand.'];
  return [cover,'Benutze den Doppelgänger am Postfach der Pension.','Der Flur ist kurz. Ein Griff genügt.'];
 }
 if(!f.schatten)return ['Wem bringt der Bote den falschen Brief?',['Folge dem Boten vom Kai aus. Stell dich hinter den Zeitungsstand, solange er ins Schaufenster sieht.','Geh an der Anlegestelle mit den Leuten mit, die aussteigen.','Geh an der Bank des Schuhputzers vorbei, ohne stehen zu bleiben.',f.allein?'Stell dich an die Anschlagsäule, dort wo der Kreidestrich ist.':'Sprich mit Ester. Sie geht in die Kirche, nicht du.'][spur()],['Im Glas sieht er alles, was gerade hinter ihm steht.','Er sucht einen, der stehen bleibt.','Wer hinter ihm wartet, fällt auf. Und wer vor ihm ist?',f.allein?'Ester war schon hier. Sie hat mir einen Platz freigehalten.':'Mich erkennt er inzwischen. Wen würde er hier nicht ansehen?'][spur()]];
 if(!f.route)return [fate,'Stecke den Durchschlag an der Riva in den Briefkasten, dann bekommt ihn Ibro. Oder zeige ihn Vuk: Antworte ihm immer mit einem Satz, der mit „Wenn jemand“ anfängt, und verlange nichts.',anlaeufe('zeitung')?'Er darf nichts annehmen. Finden darf er etwas.':'Ein Blatt kann auch dann nützlich sein, wenn es nie wieder jemand zu Gesicht bekommt.'];
 if(f.light&&!f.pass)return ['Wo ist hier eine leere Wand?',got('laken')?'Hänge das Laken in der Pension über das Schlüsselbrett. Oder bitte Vuk an der Riva, von der hellen Mauer wegzugehen.':'Nimm in der Pension ein Laken aus dem Wäschekorb und hänge es über das Schlüsselbrett. Oder bitte Vuk an der Riva, von der hellen Mauer wegzugehen.','Auf einem Passbild ist nur das Gesicht. Dahinter darf nichts sein.'];
 return ['Wo ist Dora jetzt?','Sprich draußen an der Riva mit Ester.','„Der Kleine“ ist ein Name, mit dem ich in Split noch nie angesprochen wurde.'];
}

function splitCombine(a,b){
 const both=(x,y)=>(a===x&&b===y)||(a===y&&b===x);
 if(both('log','wash'))return coastLaundry();
 if(both('tickets','yBlank')||both('tickets','yNamed')){
  const named=got('yNamed');drop(a,b);take(named?'yDecoy':'yFilled');sound('paper');
  return say('Die Fahrkarten rutschen bis in die Ecken.',...je(['e|Stell dir den Schaffner vor, wenn zum ersten Mal sechs Fahrgäste zusammen in einem Umschlag reisen.'],['Zum ersten Mal reisen alle sechs in einem Umschlag.']));
 }
 if(both('tag','yBlank')||both('tag','yFilled')){
  const filled=got('yFilled');drop(a,b);take(filled?'yDecoy':'yNamed');sound('tear');
  return say('Selbst die grüne Vier ist heil geblieben.',...je(['e|Als Dora mich das erste Mal abrechnete, war ich zwei Monate überzeugt, es wäre eine Neun.'],['In Wien habe ich sie zwei Monate lang für eine Neun gehalten. Dora hat danach abgerechnet.']));
 }
 if(both('tickets','tag'))return say('Sechs Fahrscheine aus Mostar, ein Koffer mit einer Marke aus Zadar. Sogar das Gepäck war schon öfter im Ausland als mein Vater.');
 if(both('copy','mail'))return say('Dora hat früher jede unbezahlte Rechnung genau so gefaltet. Die schlimmsten hat sie mir persönlich unter der Tür durchgeschoben.');
}

async function coastLaundry(wo='tasche'){
 if(f.clean)return say('Sechs belegte Betten und sechs saubere Laken. Ein kleines Wunder der dalmatinischen Hotellerie.');
 drop('log','wash');take('yFalse');f.clean=true;weg('waesche',wo);
 note('Am Sonntag waren laut Meldeschein alle sechs im Jadran. Ihre Wäsche ging mit unversehrten Banderolen zurück. An den Daten kleckst dieselbe Feder.');
 await say('Zwei, vier und fünf. Die gleichen Zimmer. Sechs Betten für eine Nacht, und die Wäsche geht noch verschnürt zurück.',...je(['e|David lässt in jedem Bett ein Stück Papier liegen. „Gute Nacht dem Nächsten.“ Einmal hat eine alte Dame zurückgeschrieben.','Du hast doch nie die Antwort weggeschmissen.','e|Sie steckt in seinem Koffer. Wenn der Koffer je wieder auftaucht.'],['David lässt in jedem Bett ein Stück Papier liegen. „Gute Nacht dem Nächsten.“ Hier lag keines. Ich habe nachgesehen.']));
 if(f.mirror)await say('Und an allen sechs Daten verwischt die Tinte nach rechts.',beide('Wie bei jemandem, der mit links schreibt.'));
}

async function coastVisitor(){
 if(!f.yBell)return say('Vom Empfang aus sieht man den Gang durch den Spiegel. Ein Stück weiter hinten hängt eine Gardine. Gelegentlich atmet sie.','Solange hier vorn alles still ist, kommt dahinter niemand hervor.');
 if(f.mirror)return say('Der Hauptmann hat seinen Platz wieder verlassen. Eine halb gerauchte Drina liegt auf dem Fenstersims.');
 f.mirror=true;reflect();sound('shutter');await wait(300);
 note('Der Mann von der Riva hört die Empfangsglocke bis in den Gang. Im Spiegel sah ich das gesprungene Uhrglas rechts, den Federhalter links. Hauptmann Vuk Radović.');
 await say(...je(['Ester, reg dich nicht. Ich sehe ihn gerade sehr gut.','e|Und ich sehe dich dreimal. Mit dem Rücken zu ihm.'],['Stillhalten. Ich sehe ihn gerade sehr gut, und er glaubt, ich sehe mich selbst an.']),'Das gesprungene Uhrglas am rechten Arm. Er trägt den Füller in der Linken.',...je(['e|Ein Patron des Hauses?'],[]),'Hauptmann Radović, militärischer Nachrichtendienst. Er verschwindet durch den Seitenausgang.');
 if(f.clean)await say('Wenn er seine Linke durch die frische Tinte zieht, verschmiert das Datum.',beide('Auf jedem der sechs Meldescheine.'));
}

async function coastOffer(){
 if(f.offer)return;
 await say('Was kostet hier eigentlich die Nacht, Hauptmann?','u|Die Aussicht ist hervorragend. Den Aufpreis fürs Warmwasser können Sie sich sparen.','Sie lassen sich sechs Betten auf einmal geben und bringen Ihren eigenen Füller mit.','u|Das Mädchen an der Rezeption musste ins Krankenhaus. Ich habe ausgeholfen.',beide('Wo ist sie verletzt?'),'u|Nirgends. Heute Mittag ist sie zum ersten Mal Tante geworden.');
 const a=await ask('u','Sie haben Ihre Belege, Herr Doktor. Was wollen Sie mir damit nachweisen?','Dass Sie die Namen der sechs missbrauchen.','Dass Sie Niko eine Falle stellen.','Dass man für den Staat billig übernachtet.');
 if(a===0)await say('u|An der Grenze liegen Listen mit diesen Namen. Wenn ich sechs Personen in Split anmelde, spricht sich das noch vor dem Frühstück herum.',beide('Das wissen wir. Zwei davon haben in Wien schon einmal auf solchen Listen gestanden.'));
 if(a===1)await say('u|Ihr Bruder käme nie persönlich. Er kennt seinen Steckbrief in Italien besser als die Leute, die ihn abgeschrieben haben.','Wer kommt dann?','u|Ein Mann, der gebügelte Hosen und einen viel zu schönen Hut trägt. Für ihn ist das Ganze eine Geschäftsreise.');
 if(a===2)await say('u|Ich schulde der Wirtin für jeden Gast sechs Dinar Kurtaxe. Davon zahlt mir der Staat keinen.',beide('Da haben wir ja das erste Opfer Ihrer Operation.'));
 await say('u|Ich habe die sechs eingetragen. Ihr Bruder soll glauben, Dora hätte hier Quartier bezogen.','u|Ein Bote ist bereits unterwegs. Sein Auftraggeber finanziert die Ustaša von Zadar aus.','Und Sie wollen den Hintermann.','u|Mein Kollege sitzt im Café. Vorm Eingang wartet ein zweiter Mann. Von dem weiß ich nicht einmal, für welche Seite er arbeitet.','Was interessiert den an der Pension?','u|Doras Postfach. Der Mann hält seit gestern sogar beim Rasieren die Augen offen.',beide('Sie können den Mann ganze Nächte beschatten. Dora hat diese Zeit vielleicht nicht.'),'u|Wenn das Fach leer ist, verschwinden mir beide. Wenn ich Pech habe, fährt noch heute Nacht einer davon zu Ihrem Bruder.');
 f.offer=true;
 note('Vuk hat die sechs angemeldet, um Nikos Geldboten anzulocken. Ein Unbekannter beobachtet Doras Fach.');
}

/* Veits Stimme. Der Apparat der Pension klingelt, sobald Vuk alles erklärt hat. */
Object.assign(names,{T:'Am Apparat'});
async function splitArrival(){
 if(s.room!=='inn'||!f.offer||f.anruf)return;
 f.anruf=true;Musik.still();sound('telefon');
 await say('0|Hinter dem Tresen klingelt der Apparat. '+(f.allein?'Außer mir':'Außer uns')+' ist niemand da.',...je(['e|Geh ran. Du siehst aus wie ein Hotel.'],[]),'Pension Jadran.','T|Guten Tag. Ich erkundige mich nach einer Reisegesellschaft, die am Sonntag bei Ihnen eingetroffen sein müsste.');
 const a=await ask('T','Es handelt sich um eine Dame aus Wien mit Begleitung.','Für wie viele Personen?','Unter welchem Namen?','Wir haben mehrere Damen aus Wien.');
 await say(...[['T|Sechs Betten, soweit ich unterrichtet bin.'],['T|Der Name wird Ihnen nichts nützen, denn sie trägt selten denselben. Es sind sechs Betten.'],['T|Aber gewiss nur eine, die gleich sechs Betten nimmt.']][a],
  'Sechs. Das steht nur im Gästebuch.',beide('Und das liegt hier.'),'T|Sehen Sie, dann stimmt es ja.','0|Man hört, wie ein Bleistift hingelegt wird. Dann ein zweiter.','T|Und da Sie nun schon selbst am Apparat sind, Herr Soldo: Sie haben noch meinen Patsch. „Die Herzegowina einst und jetzt“, mit dem Exlibris.','0|Es knackt. Dann das Freizeichen.');
 await say(...je(['e|Wer war das?','Er hat sich nicht vorgestellt.','e|Er hat ein Buch zurückverlangt.','Dann hat er sich vorgestellt.'],['Er hat sich nicht vorgestellt. Aber er hat ein Buch zurückverlangt. Das ist dasselbe.']));
 note('Dr. Veit hat in der Pension nach sechs Betten gefragt, bevor ihm jemand die Zahl gesagt hat. Wer immer sie ihm gegeben hat, zählt Leute.')
}
/* Vuks Prüfung. Er darf nichts erbitten, nichts versprechen und nichts annehmen.
   Durch kommt nur, was mit „Wenn jemand“ anfängt. */
const zeitung=[
 [['Sie halten da etwas in der Hand, Herr Soldo. Ich sehe es nicht. Was wollten Sie sagen?',
   ['Ich brauche Ihre Hilfe.',0,'u|Hilfe muss ich beantragen. In dreifacher Ausfertigung.'],
   ['Das ist eine Seite aus dem Fahrtenbuch meines Bruders.',0,'u|Dann müsste ich fragen, woher Sie sie haben.'],
   ['Wenn jemand so eine Seite fände, was täte er damit?',1,'u|Er wäre vorsichtig, wem er davon erzählt. Reden Sie ruhig weiter. Ich lese Zeitung.']],
  ['Guten Tag, Herr Doktor. Kennen wir uns?',
   ['Seit zehn Minuten. Ich wollte Ihnen etwas geben.',0,'u|Geschenke muss ich melden.'],
   ['Wenn uns jemand vorgestellt hätte, wüsste ich es noch.',1,'u|Eine vernünftige Antwort. Bleiben wir bei diesem Jemand.'],
   ['Sie sind Hauptmann Radović vom Nachrichtendienst.',0,'u|Etwas lauter, bitte. Am Ende der Mole hat Sie einer nicht verstanden.']]],
 [['Angenommen, so etwas käme irgendwo an. Was müsste man dafür tun?',
   ['Sechs Leute sicher über die Grenze lassen.',0,'u|Das klingt nach einer Bedingung. Bedingungen haben ein Aktenzeichen.'],
   ['Nichts. Wenn jemand es hat, dann hat er es eben.',1,'u|Nichts ist eine Summe, die ich verantworten kann.'],
   ['Mir Ihr Wort geben.',0,'u|Mein Wort gehört dem Ministerium. Ich darf es nur benutzen.']],
  ['Und dieser Jemand will etwas dafür. Das wollen sie alle.',
   ['Er will, dass Sie es versprechen.',0,'u|Versprechen laufen bei uns unter Geschenke.'],
   ['Er will, dass Sie seinen Bruder in Ruhe lassen.',0,'u|Jetzt hat der Jemand einen Bruder. Schade.'],
   ['Wenn jemand etwas wollte, hätte er gefragt.',1,'u|Und er hat nicht gefragt. Das fällt mir auf.']]],
 [['Und wie käme so ein Blatt zu einem, der es nie angenommen hat?',
   ['Wenn jemand seine Zeitung liegen ließe, höbe sie einer auf.',1,'u|Am Kai liegt viel herum. Man müsste einmal aufräumen.'],
   ['Ich stecke es Ihnen in die Manteltasche.',0,'u|Dann hätte ich es angenommen. Und Sie hätten in meine Tasche gegriffen.'],
   ['Mit der Post. An Ihr Amt.',0,'u|Dort lesen es vier Leute, bevor es bei mir ist. Zwei davon mag ich nicht.']],
  ['Ich stehe noch bis zum Abenddampfer hier. Und dann?',
   ['Dann geben Sie mir eine Quittung.',0,'u|Darauf stünde, dass es das Blatt gibt.'],
   ['Wenn jemand seine Zeitung vergisst, trägt sie ihm keiner nach.',1,'u|In dieser Stadt nicht. Hier liest man sie erst.'],
   ['Nehmen Sie es jetzt. Es schaut gerade keiner her.',0,'u|Frau Altarac schaut immer her. Das ist ihr Beruf.']]]
];
async function liegenLassen(){
 if(await ueberzeuge('zeitung','u',zeitung)){
  sound('paper');
  await say('0|Auf dem Poller liegt eine Zeitung von gestern. Das Blatt passt genau zwischen die Kleinanzeigen.','u|Eine Unordnung ist das hier.','0|Er klemmt sich die Zeitung unter den linken Arm.');return true
 }
 await say('u|Das habe ich jetzt gehört. In einer Stunde habe ich es vergessen. So lange dauert es dienstlich.');
 if(anlaeufe('zeitung')===1){
  await say('Wie gibt man so einem etwas?',beide('Gar nicht. Man vergisst es bei ihm.'));
  note('Vuk darf nichts annehmen, nichts versprechen und um nichts gebeten werden. Er hört erst zu, wenn ein Satz mit „Wenn jemand“ anfängt.')
 }else await say('0|Der Dampfer tutet. Er sieht auf die gesprungene Uhr und dann zu mir, als wäre ich gerade erst gekommen.');
 return false
}

async function coastCopy(route){
 if(!got('copy')||f.route)return;
 if(!f.schatten)return say('Erst will ich wissen, wem der Bote den falschen Brief bringt. Danach weiß ich, wer den echten bekommt.');
 let post=route==='post';
 const a=await ask(f.allein?'0':'e',f.allein?post?'Ibro hat schon einmal für mich gelogen. Jetzt auch noch das hier.':'Wenn Vuks Mann den Boten damit lockt, ist die Kopie womöglich weg.':post?'Ibro hat schon einmal für uns gelogen. Willst du ihm auch noch das hier zumuten?':'Wenn Vuks Mann den Boten damit lockt, ist die Kopie womöglich weg. Ist dir der Name so viel wert?',post?'Ich vertraue Ibro. Der Brief geht nach Mostar.':'Ja. Der Hauptmann bekommt die Kopie.','Ich behalte sie vorerst.');
 if(a||!post&&!await liegenLassen())return;
 f.route=route;drop('copy');sound(post?'paper':'cloth');
 note(post?'Die Abschrift geht an Ibro. Vuk bleibt die Spur des Boten, aber kein Beleg für die Begegnung.':'Vuk hat den Durchschlag. Sein Mann wird ihn dem Boten als Kostprobe von Doras Aufzeichnungen zeigen.');
 if(post)await say('An Ibro Hadžić, zu eigenen Händen. Meine letzte Marke.',...je(['e|„Gruß an Sead.“ Das hättest du noch unterbringen können.','Steht auf der Rückseite.','e|Wozu hast du es so klein geschrieben?'],['Auf die Rückseite passt noch ein Gruß an Sead. Sehr klein.']),f.ySon===1?'Sead hat mich mal für meine winzige Handschrift gelobt. Ich glaube, er wollte sich rächen.':f.ySon===2?'Er soll sich anstrengen. Immerhin ist er jetzt der Chef im Haus.':'Ich habe Ibro versprochen, dass der Name seines Jungen nicht weit herumkommt.');
 else await say('Ich hätte das Blatt auch Ibro schicken können. Er ist der Einzige in Mostar, dem mein Bruder nicht in den Koffer schaut.','u|Vor zehn Minuten hätte ich Ihnen noch eine Quittung ausgestellt. Inzwischen scheint Ihnen meine Schrift ja geläufig.','Was ist, wenn Ihr Mann morgen nicht wiederkommt?','u|Dann fahre ich selbst. Seinem Jungen habe ich versprochen, dass er an Ostern zu Hause ist.');
 if(f.allein)await say('0|Jemand klappt neben mir einen Stuhl zusammen.');
 place(s.room,s.x,s.dir,true)
}
/* Das Passbild. Gesucht ist ein heller Platz, an dem hinter Ester nichts zu sehen ist.
   Entweder hängt ein Laken über dem Schlüsselbrett, oder Vuk geht von der hellen Mauer weg. */
async function photoLight(){
 f.light=true;
 if(f.allein)await say('Ich kenne dich nicht.','e|Jetzt schon. Der Bote ist mit dem Dampfer weg, und der Hauptmann weiß sowieso alles.','Wo hast du geschlafen?','e|Beim Hilfskomitee der Gemeinde. Drei Frauen und ein Kassenbuch. Sie schreiben jede Suppe auf.','Und wenn die Kasse leer ist?','e|Dann schreiben sie weiter auf. Nur die Suppe wird dünner.');
 await say('e|Bevor wir fahren, brauche ich noch zehn Minuten Licht.','Wofür?','e|Erst den Platz. Hell muss er sein, und hinter mir darf nichts zu sehen sein.');
 place(s.room,s.x,s.dir,true)
}
const mirrorNo=()=>{f.passTalk=true;return say('e|Da bist du mit drauf. Dich will keiner in meinem Pass.')},seaNo=()=>say('e|Hinter mir das Meer. Dann denken sie, ich mache Ferien.');
const photoPlaces=()=>talk('e','quay.platz','Und? Hast du einen Platz?',()=>s.room==='inn'?[
  ['spiegel','Vor dem Spiegel?',mirrorNo],['bogen','Unter dem Bogen?',seaNo],['tresen','Hinter dem Tresen?',()=>say('e|Das Licht stimmt. Die Schlüssel nicht.')]
 ]:[['meer','Hier, vor dem Wasser?',seaNo],['mauer','An der hellen Mauer neben dem Briefkasten?',()=>say('e|Da steht der Hauptmann. Mit Zeitung.')]]);
async function passPhoto(){
 const drin=s.room==='inn';
 wipe();for(const k of ['e','u'])roomActors[k]?.remove();
 if(drin){dress('e',350,230,.94,1);fit(roomActors.j,440,344)}
 else{dress('u',640,306,1.02,-1);dress('e',203,346,.94,1);fit(roomActors.j,316,372)}
 face(roomActors.j,-1);
 await say('e|Halt mal.','Deine Kamera?','e|Du drückst da, wo der Finger hinfällt. Mehr musst du nicht können.',...(f.passTalk?[]:['Was wird das?','e|Ein Passbild.']),
  'e|Ich mache seit fünf Jahren Bilder von allen anderen.','Soll ich etwas sagen, damit du lachst?','e|Auf Passbildern lacht man nicht. Das ist Vorschrift.');
 while(await ask('0','Ester sieht in die Linse.','Auslösen.','Noch einen Moment.'))await say('e|Ich halte still. Du auch, bitte.');
 sound('shutter');wipe('flash');f.pass=true;
 await say('e|„Nr. 3. E. Altarac. Aufnahme J. Soldo.“','So stand es schon einmal da.','e|Diesmal stimmt es.','Für welchen Pass?','e|Ich habe noch eine Hülle übrig.','Heißt das, du kommst mit?','e|Das heißt, dass ich ein Bild habe.');
 note('Platte Nr. 3. Zum ersten Mal steht mein Name zu Recht unter einem Bild von ihr.');
 if(drin)dress('u',590,236,1.02,-1);
 await say('u|Haben Sie Familie in Sarajevo, gnädige Frau?','e|Eine Mutter.','u|Verreist sie gern?','e|Nein.','u|Schade.','u|Ich würde damit nicht bis Ostern warten. Das habe ich nicht gesagt.');
 drop('laken');place(s.room,s.x,s.dir,true)
}
async function coastVuk(k){
 if(f.light&&!f.pass)return talk('u','quay.u3',f.route==='post'?'Mein Mann sitzt vor dem dritten Kaffee. Der arme Kerl verträgt nicht einmal Tee.':'Mein Kollege ist schon im Café. Ab jetzt kenne ich Sie nur noch aus der Zeitung.',()=>[
  ['licht','Herr Hauptmann, Sie stehen im Licht.',async()=>{await say('u|Das höre ich selten.');await passPhoto();return ENDE}]
 ],{gehen:'Ich wollte nicht stören.'});
 if(f.route)return say(f.route==='post'?'u|Mein Mann sitzt vor dem dritten Kaffee. Der arme Kerl verträgt nicht einmal Tee.':'u|Mein Kollege ist schon im Café. Ab jetzt kenne ich Sie nur noch aus der Zeitung.');
 if(got('mail')){
  if(k==='copy')return coastCopy('vuk');
  if(k==='mail')return say('Die erste Seite ist privat.','u|Im Allgemeinen bin ich für die zweite zuständig.');
  return talk('u','quay.u2','Inzwischen hat man dem Herrn vor der Pension sogar einen Stuhl hingestellt. Haben Sie mit ihm gesprochen?',()=>[
   ['brief','Ihr Kollege scheint sich sehr für den Inhalt des Briefes zu interessieren.',()=>say('u|Der Bote weiß, wie Doras Abrechnung aussieht. Mit einer echten Seite käme mein Mann an ihn heran.',beide('Einen Käufer dafür findet er auch.'),'u|Sie und ich sind beide auf das Urteil anderer Leute angewiesen. Das ist das Berufsrisiko.')],
   ['bruder','Wie lange kennen Sie meinen Bruder?',()=>say('u|Seit drei Jahren. Im ersten Bericht über ihn ging es um fünfzig Liter Benzin. Im zweiten um zwei Fahrer aus einem Lager in Italien.','Und im dritten?','u|Da ging es um eine Ortschaft, in der meine Mutter wohnt.')]
  ],{gehen:'Ich habe jetzt einen Zug zu erreichen.',abschied:['u|Man kann auch langsam verreisen. In diesem Land besonders bequem.']});
 }
 if(f.offer)return say('u|Er sieht von seinem Platz aus jedes Fach. Den zweiten Eingang haben meine Leute erst heute entdeckt.','Sie müssen bessere Leute einstellen.','u|Sie sind der dritte Mann, der mir das sagt. Die ersten beiden arbeiten für mich.');
 if(f.clean&&f.mirror)return coastOffer();
 if(k==='yFalse')return say('u|Ich wünsche Ihnen viel Erfolg bei Ihrer Klage gegen die Wäscherei.','Es geht um sechs Unterschriften in derselben Handschrift.','u|In der Schule habe ich fünfunddreißig Kinder mit derselben Handschrift gekannt.');
 if(k==='tag'||k==='yNamed'||k==='yDecoy')return say('u|Ein schöner Schriftzug. Der lange Strich in der Vier ist fast schon eine Unterschrift.','Wo haben Sie ihn schon mal gesehen?','u|Sie haben ihn mir vor zehn Sekunden gezeigt.');
 if(f.mirror)return say('Die Gardine steht Ihnen übrigens ausgezeichnet.','u|Ein Geschenk meiner Tante. Alle Zimmer sind damit ausgestattet.',beide('Sie haben also ein Zimmer in der Pension?'),'u|Der Satz war im Plural'+(f.allein?'.':', gnädige Frau.'));
 return talk('u','quay.u','Herr Soldo. Vergraben Sie diesmal etwas, oder holen Sie wieder etwas heraus?',()=>[
  ['koffer','Wem gehört das Gepäck?',()=>say('u|Die Koffer stehen dort seit heute früh. Zweimal hat schon jemand versucht, sie gegen ein Entgelt ins Hotel zu tragen. Sehr anständige Stadt.','Und wer hat abgelehnt?','u|Ich.')],
  ['mostar','Sie waren in Mostar.',()=>say('u|Seit wann ist es für einen Herrn aus Mostar eine Überraschung, wenn jemand nach Mostar fährt?','Ich komme aus Roško Polje.','u|Das weiß ich. Wollte nur hören, ob Sie es noch sagen.')],
  ['minister','Wie geht es Ihrem Minister?',()=>say('u|Heute müsste ich erst einmal fragen, wer das ist. Seit Donnerstag ist man mit Dienstwegen sehr vorsichtig geworden.')]
 ])
}
async function coastEster(k){
 if(f.route&&!f.pass)return f.light?photoPlaces():photoLight();
 if(f.route){
  await say('„Der Kleine.“ Genau so nennt mich Dora seit meinem ersten Semester.','e|Ich erinnere mich an den Abend in Katas Wirtshaus, als sie erfahren hat, dass du älter bist als sie.','Dora meint Roško Polje. Die Geschichte von Gavan hat meine Mutter uns in der Küche erzählt.','e|Du bist an meiner Schulter eingeschlafen. Danach war mein Arm bis zum Frühstück taub.','Ich war wach.','e|Die ganze Zeit?','Ja.','e|Dann weißt du ja auch, was ich ihr geantwortet habe.');
  await say('Wart ihr damals einer Meinung?','e|In dem einen Punkt schon.','Welchem?','e|Dass vier Jahre furchtbar lang sein können.',...f.allein?['Ich lasse dem Hauptmann die Adresse vom Wirtshaus da. Diesmal fahre ich mit dir.','e|Nein. Zwei Fremde mit Gepäck sind eine Reisegesellschaft. Ich nehme morgen den Postautobus. Vorn, bei den Hühnern.','Und ich?','e|Du kommst am Montag nach. Nachts. Deine Mutter wird mir bis dahin alles über dich erzählt haben.']:['Ich lasse dem Hauptmann die Adresse vom Wirtshaus da. Diesmal fahre ich mit dir.',f.route==='post'?'e|Ibro hat auf deine Karte geantwortet. „Montag. Spät. Hinter der Fischhalle.“ Mehr passte nicht drauf.':'e|Der Hauptmann sagt, sein Mann fährt uns am Montag. Er schläft ohnehin nicht mehr.']);
  await nachtfahrt();return;
 }
 if(k==='copy'||k==='mail')return say('e|Dora hat Ibro damals jedes Original persönlich mitgegeben. Der hat die Sachen immer ins Kofferfutter eingenäht.','Wir haben ihn damals ausgelacht.','e|Ich nicht. Ich musste es jedes Mal wieder zunähen.');
 if(k==='yDecoy')return say('e|Die Vier stimmt. Und wenn sich der Mann draußen jetzt noch die Brille abnimmt, glaube ich sogar selbst daran.');
 if(k==='tickets')return say('e|Ich mag diese alten Pappkarten. Wenn man eine unter ein Tischbein schiebt, steht der Tisch das ganze Abendessen lang still.');
 if(k==='yFalse')return say('e|Die Wäscherin hätte sechs Laken mehr berechnen können. Stattdessen ist sie hier die Einzige, die die Wahrheit aufschreibt.');
 if(k==='log'||k==='wash')return say('e|Meine Mutter führt so Buch über unser Haus. Jeder zum Essen, jeder zur Nacht. Für David nimmt sie immer noch eine halbe Portion an.');
 return talk('e','quay.e','Ich würde gern eine Stunde hier sitzen, bis einer von den sechs um die Ecke kommt.',()=>[
  ['komitee','Wer hat hier auf sie gewartet?',()=>say('e|Ein Hilfskomitee der Gemeinde. Drei Frauen und ein Kassenbuch. Sie schreiben jede Suppe auf.','Und wenn die Kasse leer ist?','e|Dann schreiben sie weiter auf. Nur die Suppe wird dünner.')],
  ['david','Was glaubst du, was David zuerst sagen würde?',()=>say('e|„Ich kann das erklären.“ Das sagt er auch, wenn er gerade hereingekommen ist und noch gar nichts angestellt hat.','Er plant voraus.','e|Ja. Für den Teil danach.')],
  ['dora','Wie lange kennst du Dora?',()=>say('e|Sie hat mir in Wien ihre erste Kamera verkauft. Und mich am nächsten Morgen zum Arbeiten abgeholt.','Sie hat dich eingestellt?','e|Sie hat mich zu einem Mann gebracht, der sonst niemanden bezahlen konnte.','Ich habe dich bezahlt.','e|Im November. Für März.')],
  ['vuk','Was glaubst du, wem Vuk Bericht erstattet?',()=>say('e|Wenn ich jeden Tag mit meinem Leben für einen Namen geradestehen müsste, würde ich ihn gelegentlich ändern.','Meinst du seinen Minister?','e|Seinen eigenen.')]
 ])
}
function quay(){
 hot('inn','Pension Jadran',18,54,13,39,20,'Gehen',()=>go('inn',16,1),'Ein Schild mit einem goldenen Bett. Die Farbe ist frischer als die Fassade.');
 hot('post','Briefkasten',30,70,8,21,35,'Benutzen',async k=>{
  if(k==='copy')return coastCopy('post');
  if(k==='mail')return say('Dora hat lange genug auf diesen Brief gewartet.');
  if(k==='yDecoy'||k==='yFilled'||k==='yNamed')return say('Das Hotel ist genau hinter mir. Selbst die Post in Split wird darauf bestehen, den Brief zu Fuß zuzustellen.');
  return say(f.route==='post'?'Der Brief an Ibro steckt fest zwischen zwei Urlaubskarten.':'„Abendzug nach Mostar. Letzte Leerung um acht.“ Der Schlitz wird von der salzigen Luft schon grün.');
 },'Die Abendpost nach Mostar geht noch heute ab.','copy mail yDecoy yFilled yNamed');
 if(!got('tag')&&!got('yNamed')&&!got('yDecoy')&&!got('mail'))hot('tag','Gepäck am Kai',87,77,16,16,78,'Anfassen',async()=>{
  sound('luggage');take('tag');note('Ein Koffer aus Zadar trägt Doras Namen auf einem abziehbaren Schildchen. Die grüne Vier schreibt sie seit den Wiener Zeiten genauso.');
  await say('„Zara.“ Ein Koffer aus Zadar mit einem Namensschild für Zimmer vier im Jadran.',...je(['e|Die grüne Vier ist von Dora. Die hat sie sogar in die Innenseiten ihrer Schuhe geschrieben.','Und auf dem Koffer schreibt sie ihren Namen?','e|Sie schreibt ihn auf alles, was sie dem Reisebüro in die Hand drückt. Die kleinen Etiketten kleben sogar auf nassem Leder.'],['Die grüne Vier ist von Dora. Sie schreibt ihren Namen auf alles, was sie einem Reisebüro in die Hand drückt. Die Etiketten kleben sogar auf nassem Leder.']),'Dieses hier hat gerade den Besitzer gewechselt.');
 },'Der Zettel am Griff hat zwei Lagen. Die obere löst sich im Wind.','tickets photo');
 hot('cafe','Café an der Riva',0,0,0,0,0,'Gehen',()=>go('cafesplit',78,-1),'Zwei Tische unter einer Markise. Von dort sieht man jeden, der in die Pension geht.');
 if(got('mail')&&!f.schatten)hot('folgen','Dem Boten nach',0,0,0,0,0,'Gehen',folgen,'Ein schöner Hut, eine Beule im Mantel und ein Gang, als hätte er bezahlt dafür.');
 npc('u',coastVuk,'Vuk hat die gesprungene Uhr noch immer am rechten Handgelenk. Seine linke Hand steckt in der Manteltasche.','copy mail tag yNamed tickets yFalse log yDecoy');
 if(roomActors.e)npc('e',coastEster,'Mit dem Finger zeichnet sie eine kleine Vier auf die beschlagene Vorderlinse.','mail copy tag tickets yDecoy log wash yFalse');
}

function inn(){
 hot('exit','Zur Riva',11,52,12,38,16,'Gehen',()=>go('quay',22,1),'Draußen riecht es nach Salz und Teer. Hier drinnen nur nach Wäschestärke.');
 if(!got('log')&&!f.clean)hot('log','Gästebuch',34,56,13,13,35,'Lesen',async k=>{
  sound('write');take('log');take('yBlank');
  await say('„Winter, Dora. Mit fünf Begleitern.“ Ankunft am Sonntag, 23. März. Die Zimmer zwei, vier und fünf.',...je(['e|Alle sechs haben auf die gleiche Weise Kleckse ins Datum gesetzt. Meine Tante wäre an so einer Klasse verzweifelt.','Dieses Haus ist sogar auf den Kuverts für die Gäste verewigt. Ein goldenes Bett.','e|Und du schreibst die Namen ab, bevor du ein Zimmer bestellst. Der Herr Doktor kommt zur Sache.'],['Alle sechs haben auf die gleiche Weise ins Datum gekleckst. Sechs Leute, eine Tinte und eine sehr einheitliche Erziehung.','Dieses Haus ist sogar auf den Kuverts für die Gäste verewigt. Ein goldenes Bett.']));
  if(k==='wash')await coastLaundry('buch');
 },'Zwischen den Seiten stecken Kuverts mit dem goldenen Bett der Pension.','wash tag tickets');
 if(!got('wash')&&!f.clean)hot('wash','Bon der Wäscherei',80,54,13,16,74,'Nehmen',async k=>{
  take('wash');sound('cloth');
  await say('„Zwei, vier und fünf. Sechs Mal Bettzeug zurück. Banderolen intakt. Sonntag, 23. März.“',...je(['e|Das ist die feine Wäscherei hinter dem Markt. Die Chefin lässt ihre Kunden sogar für die rosa Zettel bezahlen.'],['Eine Wäscherei, die aufschreibt, was sie nicht gewaschen hat. Der sollte man ein Museum anvertrauen.']));
  if(k==='log')await coastLaundry('bon');
 },'Die Banderole der Wäscherei klemmt noch um die gestärkten Laken.','log');
 hot('keys','Schlüsselbrett',0,0,0,0,0,'Anfassen',async k=>{
  if(k==='laken'){
   f.sheet=true;drop('laken');sound('cloth');applyChanges();
   await say('Pension Jadran, vierfach gefaltet.','e|Weißer wird es heute nicht.');return passPhoto()
  }
  if(f.sheet)return say('Man sieht noch jeden Knick. Und sieben Schlüssel, die sich durchdrücken.');
  if(f.light&&!f.pass)return say('Hier, hinter dem Tresen?','e|Das Licht stimmt. Die Schlüssel nicht.');
  if(got('quittung'))return say('Die Sieben hängt noch.',esterDa()?'e|Lass sie hängen.':'Ich lasse sie hängen.');
  return say('Zwei, vier und fünf hängen da wie alle anderen.')
 },'Zwölf Haken, zwölf Schlüssel. Entweder schlafen hier alle bei offener Tür, oder es schläft hier keiner.','laken quittung');
 if(got('wash')||f.clean)hot('basket','Wäschekorb',0,0,0,0,0,'Nehmen',async()=>{
  if(got('laken'))return say('Eines reicht. Ester ist schmaler als ein Bett.');
  if(!f.light||f.pass)return say('Ich habe hier kein Zimmer. Also brauche ich auch kein Laken.');
  take('laken');sound('cloth');return say('Eines leihe ich mir. Die Banderole lasse ich hier.')
 },'Laken, vierfach gefaltet und noch nie benutzt. Wenigstens die Wäsche hat Ruhe.');
 hot('yBell','Tischglocke',pcX(396),pcY(176),pcX(54),pcY(58),[402,299],'Klingeln',async()=>{
  sound('bell');
  if(f.mirror)return say(...je(['e|Wenn ich dein Hausmädchen wäre, hätte ich jetzt Lohn für zwei Wochen gut.','Wieso zwei?','e|Kündigungsgeld.'],['Niemand. Jetzt ist auch der letzte Gast gegangen, der keiner war.']));
  if(f.yBell)return say('Das Kratzen der Feder im Gang hört wieder auf.',beide('Der Gast dahinten hat sehr gute Ohren.'));
  f.yBell=true;await say('Ich glaube, hier ist doch jemand.',(f.allein?'':'e|')+'Hinter der Gardine hat sich jemand einen Stuhl herangezogen. Von der Tür aus sieht man gerade noch ein Bein davon.');
 },'Am Fuß der Glocke ist ein winziger Hinweis eingraviert. „Nachts dreimal. Tagsüber genügt einmal.“');
 hot('mirror','Wandspiegel',59,41,14,32,55,'Abwarten',()=>f.light&&!f.pass?mirrorNo():coastVisitor(),'Im Spiegel geht der Gang ein gutes Stück weiter, als es von hier aus den Anschein hat.');
 if(!got('mail'))hot('mail','Brieffächer',94.5,44,8.5,17,89,'Hineingreifen',async k=>{
  if(!f.offer){
   if(f.mirror)return say('Vuk hat die Fächer im Blick. Ein einziger Griff und ich verrate ihm, wer zu Dora gehört.');
   return say('Ein Kuvert der Pension. Es wölbt sich nach außen. Auf dem Schild steht in grüner Tinte Dora Winter.',(f.allein?'Als ich':'e|Als du')+' die Hand ausgestreckt '+(f.allein?'habe':'hast')+', hat sich im Gang jemand geräuspert.');
  }
  if(!f.cafe)return say('Noch nicht. Erst will ich wissen, wer hier wen bezahlt. Vuks Mann sitzt im Café, und er sitzt dort nicht allein.');
  if(k==='yFilled'||k==='tickets')return say('Doras Name leuchtet so grün, ich könnte ihn vom Hafen aus lesen.');
  if(k==='yNamed'||k==='tag')return say('Das Briefpapier wirft hinter der Klappe einen dicken Schatten. Dagegen ist das hier ein Lufthauch.');
  if(k!=='yDecoy')return say('Die Mütze des Mannes am Eingang spiegelt sich im Glas. Er starrt auf die grüne Schrift. Das Kuvert wölbt sich vor lauter Papier.');
  drop(k,'yFalse');sound('slide');take('mail');take('copy');take('quittung');applyChanges();
  note('Doras Brief war schon vor ihrer Abreise unterwegs. In der Beilage stehen doppelte Zahlungen für dieselben Kennzeichen. Im Brief ist von Mutter und von Gavan die Rede.');
  await say('Einen Moment lang sieht er zwei Briefe … und jetzt wieder einen.',beide('Der Mann sitzt noch. Die Mütze ist auf die andere Seite gerutscht.'),'Poststempel Mostar, 21. März. Dora hat den Brief schon am Tag vor der Fahrt abgeschickt, an sich selbst in der Pension.',beide('„Ester, wenn es am Samstag nichts wird, frag den Kleinen. Seine Mutter weiß noch, was bei Gavan stehen blieb.“'),'Eine Quittung der Pension liegt auch dabei. „Zimmer 7, ein Bett, bezahlt bis 30. April. D. W.“',...je(['e|Ich habe drei Zimmer bestellt. Für sechs Leute.','Dora verrechnet sich nie.','e|Nein.'],['Ester hat drei Zimmer bestellt. Für sechs Leute. Hier ist ein siebtes bezahlt. Dora verrechnet sich nie.']),'Und direkt dahinter ein Durchschlag aus Nikos Fahrtenbuch. Veit und die Leute in Zadar bezahlen für dieselben Wagen.',...je(['e|Was ist das für ein Geräusch?'],[]),'Ein Löffel auf einer Untertasse. Der Hauptmann hat sich eben angeschlichen.');
  await say('u|Für eine Seite daraus würde der Bote seinen Namen riskieren.','Und der Durchschlag?','u|Wer das Blatt mitnimmt, entscheidet sich am Tisch. Ich werde jetzt an der Riva ein bisschen die Aussicht genießen.',...je(['e|Das Blatt hat mehr Feinde als wir.','Es reist auch billiger.'],['u|Und gehen Sie ein wenig spazieren. Der Bote tut das auch gleich.']));
 },'Ein pralles Kuvert mit goldenem Bett und grünem Namenszug im vierten Fach.','yDecoy yBlank yFilled yNamed tag tickets');
 if(roomActors.e)npc('e',async k=>{
  if(f.route&&(!f.light||f.pass))return say('e|Die Wirtin wird staunen, wenn sie von ihrer Nichte zurückkommt. Ein Gast hat die Nacht tatsächlich auf einem Stuhl vor der Tür verbracht.');
  if(k==='mail')return say('e|„Der Kleine.“ Du kannst jeden Titel der Welt tragen. Im Wirtshaus deiner Mutter bleibt es dabei.');
  return coastEster(k);
 },'Ester bewegt den Kopf immer nur um ein winziges Stück. Die Augen bleiben auf dem Gang.','mail tag log wash yFalse yDecoy copy tickets');
}
