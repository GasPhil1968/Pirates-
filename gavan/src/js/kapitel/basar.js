/* 25. März · Zwei Spuren in der Baščaršija. Alle Handlungen bleiben im Raum. */
(function(){
'use strict';
Object.assign(inventory,{
 mhStub:[16,'Fettiger Bon','Zwei Schnitte am Rand. Im Gegenlicht glänzt ein feines Muster. Auf der sauberen Seite steht „Alle sechs“.'],
 mhDust:[25,'Tütchen Mokka','Zwischen den Fingern fast so fein wie der Ruß aus der Grabungsküche.'],
 mhOrder:[9,'Bon mit Tulpe','Das dunkle Pulver haftet an einer Tulpe mit einem abgebrochenen Blatt. Auf der Rückseite steht „Alle sechs“.'],
 mhSlip:[11,'Brief für Ester','An einer Ecke schimmert blaues Papier durch die Hülle. Der Kleister hat beide Seiten erfasst.'],
 mhBlot:[12,'Löschblatt','Eine Zeile in blauer Spiegelschrift. Die Tinte hat das dicke Papier kaum durchdrungen.'],
 mhLetter:[16,'Doras Zeilen','„Fenjer · Soldo 43/B · zweiter Bogen für Ester · Dora“. Hamdija hat sogar die Punkte mit abgeschrieben.'],
 mhWire:[13,'Haken mit Öse','Ein doppelt gebogener Draht mit einer kurzen Lederschlaufe. Er wiegt kaum etwas.'],
 mhGrip:[3,'Hand an der Schlaufe','Die Schlinge liegt locker ums Handgelenk. Am freien Ende baumelt ein Haken.'],
 mhHammer:[22,'Kleiner Hammer','Hamdijas alter Ziselierhammer. Ein ordentliches Gewicht für seine Größe.'],
 mhRig:[22,'Hammer am Haken','Der Haken sitzt fest. Am anderen Ende der Schlaufe hängt der Hammer.'],
 mhSleeve:[8,'Lichtdichte Hülle','Schwarzes Papier unter der hellen Hülle. Das Stück Fotopapier darin ist schon belichtet.'],
 mhProof:[7,'Vergrößerung','Eine Hand im Verband, daneben ein Stück der Tür. Bis zum Rand ist jedes Korn gestochen scharf.'],
 mhStrip:[23,'Hamdijas Porträts','Drei kleine Bilder für eine Geburtstagskarte. Auf zweien sieht er ernst aus. Auf dem dritten hat er vergessen, es zu versuchen.']
});

window.mahaStart=async function(){
 sound('pour');
 await say('r|Der Herr Doktor. Mit Zucker oder auf Kredit?',
  'Wie viel Zucker bekomme ich auf Kredit?',
  'r|Seit du den Schnurrbart ab hast, keinen mehr. So stehst du nicht in meinem Buch.',
  'Ester und ich sind wegen David hier.',
  'r|Ich weiß. Sie kam eben durch die Küche und ließ die Tür zum Atelier offen. Sie tut das immer noch, wenn sie auf ihn wartet.');
 const x=await ask('r','Was hat sie dir von seinem letzten Abend hier erzählt?',
  'Nichts. Was hat er bestellt?',
  'Rahela, ich weiß nicht einmal, ob er noch lebt.',
  'Die Sache mit ihrem Kamerakoffer ließ mir keine Ruhe.');
 f.mhTrust=x;
 if(x===0)await say('r|Heißes Wasser. Er hatte das Geld für den Kaffee, aber nicht mehr für das Trinkgeld.',
  'Und du hast ihm Wasser gebracht?',
  'r|Es kam ziemlich dunkel aus der Leitung.');
 if(x===1)await say('r|Seit Sonntag fragen mich hier drei Herren nach seiner Adresse. Keinen von ihnen hat das interessiert.');
 if(x===2)await say('r|Ah. Wegen des Bindfadens. Der hat eine Rille in den Koffer geschnitten. Ich habe ihn selbst lockerer geknüpft.',
  'War die Kassette draußen?',
  'r|Ich kenne den Unterschied zwischen einem Knoten und einem Schloss.');
 await say('r|Bei seinem letzten Besuch haben wir etwas verabredet. Falls er unterwegs einen von meinen Kunden trifft, schickt er mir einen Vogel.',
  'Einen Vogel?',
  'r|Die Amsel auf meinem Kupfer. Zwei Kerben neben dem Schnabel. So weiß ich, dass der Mann, der das Geschirr zurückgibt, David gesehen hat.',
  'Und heute?',
  'r|Heute früh lag die Amsel vor der Tür. Der Mann war schon weg.');
 note('Jemand hat Rahela das Zeichen gebracht, das sie mit David vereinbart hatte. Eine Amsel mit zwei frischen Kerben.');
};

async function tray(k){
 if(k==='mhSlip')return steam();
 if(k==='mhBlot')return mirror('tray');
 if(k==='mhStub')return say('Das Papier wellt sich schon im Dampf. Der Glanz bleibt.','An Fett perlt das Wasser ab. Staub würde daran hängen bleiben.');
 if(!f.mhLid){
  f.mhLid=true;sound('cup');take('mhStub');
  await say('Zwei Kerben. Und der Bon klebt unter der Untertasse.',
    'r|Was steht drauf?',
    '„Alle sechs.“ Da ist noch etwas. Jemand hat mit einem öligen Stempel auf das Papier gedrückt.',
    'r|Ich dachte, die Brüder aus der Werkstatt machen das mit Absicht. Einer hat mir mal eine halbe Moschee auf die Tischdecke gedruckt.');
  note('Auf dem zurückgekommenen Bon steht „Alle sechs“. Die zweite Seite trägt einen fast unsichtbaren Fettabdruck.');
  return
 }
 if(f.mhMessage)return say('Die Kerben sind trocken. Rahela hat einen Faden darumgebunden, damit niemand sie herauspoliert.');
 if(!got('mhDust')&&!f.mhTab){
  take('mhDust');weg('pulver','tablett');sound('paper');
  return say('Sogar in der Falz des Tabletts ist feines Kaffeemehl. Mehr als ein Tütchen voll.','r|Ich lasse keinen Handwerker mehr meine Mühle reinigen.')
 }
 sound('steam');return say('Die Džezva dampft. Sogar die Unterseite des Tabletts ist blank. Ich sehe mich darin bis zum Hemdkragen.')
}
async function dust(){
 if(f.mhTab)return;
 f.mhTab=true;drop('mhDust','mhStub');take('mhOrder');sound('cloth');
 await say('Einmal darübergepustet. Was am Fett hängen bleibt, ist die Zeichnung. Eine Tulpe. Dem linken Blatt fehlt die Spitze.');
 if(s.room==='cafe')await say('r|Jahrelang übe ich, keine Flecken auf Papier zu machen. Was hast du eigentlich in Wien studiert?','Unter anderem Flecken auf Papier.');
 note('Der Fettabdruck ist sichtbar. Eine Tulpe mit einem kurzen linken Blatt. Das Zeichen eines Handwerkers.')
}
async function book(k){
 if(k==='mhStub')return say('Die Ziffern im Buch bezeichnen nur die Tage. Die Kunden haben ein Bild als Unterschrift. Hier glänzt bloß ein Fleck.');
 if(k==='mhOrder')return identify('book');
 if(!got('mhDust')&&!f.mhTab){
  sound('paper');take('mhDust');weg('pulver','buch');
  return say('Zwischen zwei Seiten steckt ein Tütchen frisch gemahlener Kaffee.','r|Das war mein Lesezeichen.','Die Seite riecht sogar stärker als der Kaffee von gestern.','r|Der Kaffee von gestern hat sich als Lesezeichen nicht bewährt.')
 }
 if(f.mhMark)return say('Hamdija schuldet Rahela seit drei Jahren einen Fildžan. Sie hat ihm jedes Jahr Zinsen in Zucker berechnet.');
 return say('Nur Kürzel. Jeder Handwerker hat hier ein eigenes Zeichen. Schere, Hammer, ein paar Blumen.','r|Für die Polizei ist das mein Herbarium.')
}
async function identify(where){
 if(f.mhMark)return say('Hamdijas Tulpe. Selbst der winzige Riss neben dem Stiel ist da.');
 f.mhMark=true;weg('zeichen',where);sound('paper');
 if(where==='book')await say('„H. K.“ und eine Tulpe mit einem abgebrochenen Blatt. Das gleiche Zeichen wie auf dem Bon.',
  'r|Hamdija Kovač, aus der Kazandžiluk. Dabei hat er geschworen, nie wieder mit der Nachtbahn aus Mostar zu kommen.',
  'Wegen der harten Bänke?',
  'r|Er hat im Schlaf einem Offizier die Mütze geklaut. Er dachte, es wäre sein Kopfkissen.');
 else await say('Der Tulpe auf dem Wandteller fehlt das gleiche Stück. Daneben die Initialen H. K.','h|Das Blatt war beim ersten Mal ein Versehen. Heute kann ich es mit geschlossenen Augen falsch machen.');
 note('Der Bon trägt das Zeichen von Hamdija Kovač. Jemand aus seiner Werkstatt hat in der Nacht das Tablett zurückgebracht.')
}
async function witness(){
 if(f.mhWitness)return say('h|Ja, das ist mein Zeichen. Mir wäre lieber, du würdest es jetzt umdrehen.');
 if(!f.mhMark){
  f.mhMark=true;
  await say('Hast du schon einmal mit diesem Stempel gearbeitet?','h|Der gehört zu meiner Werkstatt. Links fehlt ein Blatt. Jedes Jahr mache ich den Stempel neu. Das Blatt lasse ich weg.');
 }
 await say('Auf der anderen Seite steht „Alle sechs“.',
  'h|Langsam, Herr Doktor. Vorhin wollte ein Herr mit einem schönen Hut meine Lieferungen sehen. Genau das Stück Papier hat ihm gefehlt.',
  ...(f.gasse?['Der mit den zwei Bleistiften?','h|Der hatte keinen Hut.','Dann sind es zwei.','h|Heute schon. Zähl morgen noch einmal.']:[]),
  'Ich habe es bei Rahela unter einer Tasse gefunden. Zwei Schnitte am Vogel.',
  'h|Die zwei Kerben hat der Junge mir auf die Hand gemalt. Sicher ist sicher, hat er gesagt.');
 const a=await ask('h','Für wen schreibst du das auf?',
  'Für die Frau, die dem Jungen nachts die Tür offen lässt.',
  'Der Fuhrunternehmer Niko Soldo ist mein Bruder. Ich will, dass du das weißt.',
  'Für niemanden. Der Bleistift kommt weg.');
 f.mhAnswer=a;
 if(a===0)await say('h|Ester. Sie hat meine Tochter fotografiert, als die noch klein war. Sie hat damals zwei Bilder gemacht. Eines für mich, eines für später.');
 if(a===1)await say('h|Dann weißt du, wie groß das Fenster von der Waage bei euch im Hof ist. Von draußen erkennt man nicht, wer hinter dem Glas steht.');
 if(a===2)await say('h|Du bist der Erste heute, der den Stift vor mir wegsteckt. Das gefällt mir.');
 await say('h|Samstag, der Zweiundzwanzigste. Kurz nach Mittag. Ich hatte einen Kessel für den Fuhrhof Soldo in Mostar dabei.',
  'h|Bei der Waage standen zwei Schwestern und ein Ehepaar. David saß mit einer Frau auf meinem Kessel. Sechs Leute, alle zusammen.',
  'Wie hieß die Frau?',
  'h|Dora Winter. Sie hatte dem Jungen die Stelle mit der Delle überlassen. Da saß man bequemer.',
  'Hast du den Fahrer erkannt?',
  'h|Ein grauer Ärmel. Mehr habe ich nicht gesehen. Alles Weitere wäre aus der Zeitung.',
  'h|Frau Winter gab mir einen Zettel für Ester. Der Regen hat ihn erwischt. Ich habe ihn im Zug abgeschrieben, ehe die Tinte ganz davonlief.',
  'Eine Zeile für Ester? Per Post?',
  'h|Ich hab ihn bis Sarajevo in der Tasche getragen. Die Abschrift ist in einem blauen Umschlag bei Rahela.');
 f.mhWitness=true;drop('mhOrder');
 note('Hamdija hat alle sechs am 22. März gegen Mittag im Fuhrhof Soldo in Mostar gesehen. Vom Fahrer sah er einen Ärmel. Dora gab ihm eine Nachricht für Ester.');
}
async function post(k){
 if(f.mhWet)return say('Die anderen Briefe gehen mich so wenig an wie meine im Allgemeinen die Post.');
 if(!f.mhWitness)return say('r|Die Fächer sind für Leute, die zu Hause keine Post bekommen dürfen. Die Namen auf den Briefen bleiben hier.');
 if(!await platzNehmen(k==='rahela'))return ENDE;
 sound('paper');
 await say('Der blaue Brief von Hamdija. Er ist für Ester.',
  'r|Der mit dem Vogel?',
  'Der mit der Delle im Kessel.',
  'r|Sag das noch einmal.',
  'David saß auf Hamdijas Kessel. Die Delle hat er sich mit einer Frau aus Wien geteilt.',
  'r|Da hat er als Kind schon drin gesessen. Damals konnte man den Deckel noch drüberlegen.');
 if(f.mhTrust===1)await say('r|Heute früh hätte ich dir für diesen einen Satz mein Kaffeehaus gegeben. Nun bin ich froh, dass wir uns erst nachmittags begegnet sind.');
 f.mhWet=true;take('mhSlip');weg('post',k==='rahela'?'platz':'griff');
 await say('Das Papier ist steif wie ein Brett. Die ganze Hülle klebt am Inhalt.','r|Sein erster selbst geklebter Umschlag. Der Mann hat genug Leim für eine Kommode genommen.');
 await say('r|Fach elf ist frei. Sag das Ester.','Für wen?','r|Das weiß sie.');
 note('Hamdijas blauer Brief ist an den Rändern so fest verklebt, dass das Papier beim Öffnen reißt.')
}
/* Rahelas Prüfung. Hinter Jakov hört einer zu. Sie will wissen, ob er Namen sagt.
   Richtig ist jede Antwort, aus der ein Fremder nichts erfährt. */
const kaffee=[
 [['Was suchst du, Herr Doktor?',
   ['Hamdijas blauen Brief. Er ist für Ester.',0,'r|Das sind zwei Namen für einen Brief.'],
   ['Nichts. Ist der Kaffee noch heiß?',1,'r|Er war es. Setz dich.'],
   ['Etwas, das dir ein Vogel gebracht hat.',0,'r|Vögel bringen mir nichts. Sie machen nur Dreck.']],
  ['Schon wieder durstig?',
   ['Man hat mir gesagt, hier liegt Post.',0,'r|Man. Den kenne ich. Er hat noch nie bezahlt.'],
   ['Ich komme gerade vom Kupferschmied.',0,'r|Und jetzt weiß jeder hier drin, wohin er als Nächstes geht.'],
   ['Sehr. Mit zu viel Zucker, bitte.',1,'r|Zucker gibt es gegen Bargeld.']]],
 [['Auf wen wartest du?',
   ['Auf niemanden. Ich trinke.',1,'r|Das ist heute der erste Satz, den ich dir glaube.'],
   ['Auf Ester.',0,'r|Dann wartet jetzt noch einer auf sie.'],
   ['Das kann ich hier nicht sagen.',0,'r|Dann hast du es gerade gesagt.']],
  ['Eine Tasse oder zwei?',
   ['Zwei. Sie kommt gleich durch die Küche.',0,'r|Jetzt weiß man auch, durch welche Tür.'],
   ['Sechs.',0,'r|Die Zahl sagst du nicht noch einmal. Nicht hier.'],
   ['Eine. Ich bezahle sie auch.',1,'r|Schreib mir das auf. Sonst glaubt es keiner.']]],
 [['Vorhin hat einer nach einem blauen Umschlag gefragt. Was sage ich dem?',
   ['Dass er nicht für ihn ist.',0,'r|Dann gibt es ihn also.'],
   ['Dass ich ihn schon habe.',0,'r|Dann geht er dir nach statt mir.'],
   ['Dass der Kaffee gut ist.',1,'r|Das sage ich ihm seit Sonntag. Er bestellt trotzdem Tee.']],
  ['Ein Gast möchte wissen, was ich da hinten in die Fächer lege. Was meinst du?',
   ['Zucker. Damit ihn keiner anschreibt.',1,'r|Zucker. Das merke ich mir.'],
   ['Briefe für Leute, die keine mehr bekommen dürfen.',0,'r|So schön hat es noch keiner verraten.'],
   ['Das geht ihn nichts an.',0,'r|Ab da geht es ihn etwas an.']]]
];
async function platzNehmen(gebeten){
 if(!f.anlauf?.kaffee)await say(gebeten?'r|Da ist noch Platz. Der Stuhl wackelt.':'0|Rahelas Hand liegt auf Fach elf, bevor meine dort ist.','0|Hinter mir raschelt eine Zeitung. Umgeblättert wird sie nicht.');
 if(await ueberzeuge('kaffee','r',kaffee)){
  sound('door');await say('0|Hinter mir faltet einer seine Zeitung zusammen und zahlt. Die Tür geht. Dann ist es still.','r|Er hat den Tee stehen lassen.');return true
 }
 sound('shutter');await say('0|Sie dreht das Schild an der Tür um. Geschlossen.','r|Komm wieder, wenn du Durst hast.');
 place('bazaar',42,1);badge();
 if(anlaeufe('kaffee')===1){await say('h|Sie hat das Schild umgedreht.','Mitten im Satz.','h|Sie fragt nicht, was du weißt. Sie fragt, was du weglässt.');note('Solange jemand zuhört, will Rahela von mir keinen Namen, keine Zahl und keine Frage hören. Nur eine Bestellung.')}
 else await say('h|Schon wieder?','Ich habe geantwortet.','h|Dann trink. Wer trinkt, sagt nichts.');
 return false
}
/* Veit in der Gasse, beim ersten Besuch. Er steht wirklich da und ist danach weg. */
async function gasse(){
 f.gasse=true;wipe();dress('v',548,318,1.02,-1);face(roomActors.j,1);
 await say('v|Herr Soldo. Zweimal in einer Woche, das ist öfter, als ich Sie in meinem letzten Seminar gesehen habe.','Das lag am Seminar.');
 const a=await ask('v','Und wie geht es Ihrer Assistentin? Der Name ist mir entfallen.','Sie hat einen.','Ich habe keine Assistentin. Ich habe eine Fotografin.','Fragen Sie sie selbst.');
 await say(['v|Sehen Sie, und genau dafür gibt es Titelblätter, damit man so etwas nachschlagen kann.','v|Eine Unterscheidung, die in Wien niemand macht, seit die Etats gekürzt wurden.','v|Das hieße, dass ich mir ihre Antwort anhören müsste, und dafür fehlt mir heute die Zeit.'][a]);
 await say('v|Wenn Sie ohnehin ins Institut gehen, legen Sie mir doch meinen Asbóth heraus. „Bosnien und die Herzegowina“, der ganze Band.','Am Samstag war es noch der Hoernes.','v|Den auch.');
 wipe();roomActors.v?.remove();delete roomActors.v;
 await say('h|Ein Bekannter?','Mein Lehrer.','h|Er hat sich meine Teller von hinten angesehen. Das machen sonst nur Händler.');
 note('Dr. Veit ist noch in Sarajevo. Er hat nach Ester gefragt, ohne ihren Namen zu sagen, und will jetzt auch noch seinen Asbóth zurück.');
 place(s.room,s.x,s.dir,true)
}
/* Das Radio gegenüber. Beginnt von selbst, sobald Jakov nach Hamdijas Aussage wieder
   im Kaffeehaus steht. */
window.mahaArrival=async function(){
 if(s.room==='bazaar'&&!f.gasse)return gasse();
 if(s.room!=='cafe'||!f.mhWitness||f.mhRadio)return;
 f.mhRadio=true;S.scene('cafe-radio');
 await say('0|Aus dem Fenster gegenüber liest eine Männerstimme.','Warum sagt drüben keiner etwas?','r|Weil einer vorliest. Sie haben in Wien unterschrieben.','r|Mach die Tür zu, Jakov.');
 sound('door');
 await say('r|Ich sage dir das einmal. Ich habe Angst. Nicht vor dem Krieg. Vor dem, was danach im Amt sitzt.','Vielleicht bleibt es bei der Unterschrift.',
  'r|In Wien hat es mit Unterschriften angefangen. Eine Frau von dort hat es mir aufgezählt, hier am Tisch.',
  'r|Erst der Laden. Dann die Wohnung. Dann ein Schreiben, man soll sich melden, mit einem Koffer.','Und dann?',
  'r|Im Februar sind Züge nach Polen gefahren, sagt sie. Mit alten Leuten. In Orte, die sie auf keiner Karte gefunden hat.','Und die Fächer?',
  'r|Wer wegläuft, verliert zuerst die Adresse. Dann kann ihm keiner mehr schreiben. Also haben sie meine.',
  s.asked['cafe.r.post']?'Du hast gesagt, es ist wegen der Stelle.':'Ich dachte, es ist wegen der Stelle.',
  'r|Das sage ich allen. Für zwei stimmt es auch.','r|Wenn einer seinen Brief abholt, weiß ich, dass er noch da ist.','Und wenn keiner kommt?','r|Dann hebe ich ihn auf.');
 S.stop();S.scene('cafe');Musik.still();sound('shutter');
 await say('0|Das Radio bricht mitten im Satz ab. Drüben schließt jemand das Fenster.','r|Mach die Tür wieder auf. Es kommt noch einer wegen Fach neun.');
 note('Rahelas Fächer sind Adressen für Leute, die keine mehr haben.')
};
async function steam(){
 f.mhOpen=true;drop('mhSlip');take('mhBlot');sound('steam');
 await say('Der Leim gibt nach. Vom Papier löst sich die oberste Schicht. Auf dem Löschblatt steht noch eine ganze Zeile. Verkehrt herum.',
  'r|Ein ganzes Löschblatt für eine Zeile. Ich bin stolz auf ihn.',
  'Das ist eine ungewohnte Reaktion auf einen ruinierten Brief.',
  'r|Vor einem Jahr hat seine Tochter noch jeden Brief für ihn geschrieben. Sogar die an sich selbst.');
 note('Ein blauer Abdruck auf dem Löschblatt. Die Buchstaben stehen spiegelverkehrt.')
}
async function mirror(where){
 if(f.mhMessage)return;
 if(where==='tray')await say('Die Unterseite ist blank. Wenn ich den Rand ein wenig hebe, steht die ganze Zeile im Kupfer.');
 else if(where==='plates')await say('In der Rückseite des großen Tellers spiegelt sich die Schrift. Der Name unten ist jetzt deutlich.');
 else if(where==='bench')await say('Glatt wie Glas. Dein poliertes Kupfer ist besser als mein Rasierspiegel.','h|So siehst du auch aus.');
 else await say('In Esters kleinem Schminkspiegel wird aus dem letzten Wort ein Name.');
 sound('reveal');drop('mhBlot');take('mhLetter');f.mhMessage=true;weg('spiegel',where==='studio'?'ester':'kupfer');
 await say('„Fenjer · Soldo 43/B · zweiter Bogen für Ester · Dora.“','Der Rest des B steht sogar noch auf Hamdijas Abschrift. Eine halbe Quittung über elf Kaffeelöffel.');
 if(where==='tray')await say('r|Fenjer druckt die Fahrtenbücher für die Spedition deines Bruders.','Wieso weißt du das?','r|Weil bei mir beim Frühstück jeder vergisst, dass ich Ohren habe.');
 if(where==='plates'||where==='bench')await say('h|Ich war mir bei dem B nicht sicher. Deshalb habe ich sogar den kleinen Tintenfleck oben abgezeichnet.');
 note('Doras Worte im Spiegel. „Fenjer · Soldo 43/B · zweiter Bogen für Ester · Dora.“')
}

async function drawer(k){
 if(f.mhBellows||f.mhDrawer)return say('Zwischen den Drähten liegt ein zu einem Knoten gebogenes Stück Kupfer.','h|Meine Enkelin nennt das meine Unterschrift.');
 f.mhDrawer=true;sound('drawer');
 await say('Ist der kleine Haken da zu haben?',
  'h|Mit oder ohne Schublade?',
  'Kannst du mir die Schublade anschreiben?',
  'h|Die Haken mit den Lederschlaufen sind Ausschuss. Der Händler wollte welche für Kaffeekannen. Diese hier sind zu klein.');
 take('mhWire');
 if(!f.mhPrivacy){
  const a=await ask('h','Der Zettel darunter ist von mir. Sieht aus, als hätte eine Fliege mit dem Hintern geschrieben.',
   'Drei Reihen mit demselben Namen?',
   'Man kann ihn lesen. Das ist bei mir schon eine Beförderung wert.',
   'Ich habe außer dem Haken nichts gesehen.');
  f.mhPrivacy=a+1;
  if(a===0)await say('h|Meine Enkelin hat Geburtstag. Sie würde sofort merken, wenn ihre Mutter auf die Karte schreibt, dass der Großvater sie lieb hat.');
  if(a===1)await say('h|Rahela hat mir für das K einen halben Punkt gegeben. Die obere Hälfte ist gut, meint sie.','Die bessere Hälfte, finde ich.');
  if(a===2)await say('h|Der Haken ist wenigstens leserlich.');
 }
}
async function bench(k){
 if(k==='mhBlot')return mirror('bench');
 if(k==='hand'||k==='mhGrip')return say('Meine letzte Dienstreise hat schon Fragen aufgeworfen. Nach einer frisch gehämmerten Antiquität wäre es wohl die letzte gewesen.');
 if(f.mhBellows||f.mhHammer)return say('Beim Amboss ist der Tisch an einer Ecke tiefer als an den anderen drei. Das Holz gibt vor dem Meister nach.');
 f.mhHammer=true;sound('metal');take('mhHammer');
 await say('Leihst du mir den kleinen Hammer?',
  'h|Von einem Mann, der sein Geld mit Scherben verdient, ist das eine ausgesprochen beunruhigende Frage.',
  'Ich bringe ihn dir in einem Stück zurück.',
  'h|Er hat zwei. Den Kopf und den Stiel. Ich zähle nach.');
}
async function plates(k){
 if(k==='mhOrder')return identify('plates');
 if(k==='mhBlot')return mirror('plates');
 if(k==='mhStub')return say('Vier Schlagstempel, vier Abdrücke. Auf dem Papier ist nur ein Schimmer zu sehen.');
 if(k==='hand'||k==='mhGrip')return say('h|Von der Hand würde ich dir eine ganze Gasse voll machen.','Schon eine davon macht mir schlaflose Nächte.');
 return say('Auf dem größten Teller eine Tulpe mit einem halben Blatt. Die Rückseite ist so blank, dass ich den Mann hinter mir sehen müsste.','h|Er ist gerade zur Tür raus.');
}
async function rig(weight){
 if(f.mhBellows||!got(weight)||!got('mhWire'))return say('Der Verschluss hat für heute genug gelitten.');
 let bronze=weight==='hand';
 drop('mhWire',weight);take(bronze?'mhGrip':'mhRig');sound('clasp');
 return say(bronze?'Das Leder schmiegt sich sauber um die Bronze. Keine Kratzer. Und ein recht eigenwilliges Armband.':'Mit dem Lederriemen um den Kopf hängt der Hammer genau senkrecht. Ungefähr das Einzige, was er tut, ohne Krach zu machen.');
}
async function camera(k){
 if(f.mhBellows)return say('Die Feder ist wieder oben. Auf dem schwarzen Tuch liegt ein einzelnes graues Haar. Meins, fürchte ich.');
 const rigged=k==='mhGrip'||k==='mhRig';
 if(!f.mhLabSeen){
  f.mhLabSeen=true;
  await say('Du vergrößerst mit der alten Plattenkamera?',
   'e|Ich stelle eine Lampe hinter das Negativ. So habe ich vor vier Jahren auch die kleinen Inschriften aus Imotski auf die Wand gebracht.',
   'Damals konntest du damit sogar den Fehler im Namen des Direktors lesen.',
   'e|Der steht jetzt in der zweiten Auflage. Der Fehler ist geblieben.');
  sound('shutter');
  await say('Der Verschluss fällt sofort wieder zu.',
   'e|Der kleine Feststeller ist abgebrochen. Beim letzten Versuch habe ich das Papier mit dem Knie festgehalten und den Hebel mit dem Kinn.',
   'Ergebnis?',
   'e|Ein sehr scharfes Bild von einem Knopf an meinem Kleid.');
  note('Ester hat die Kamera zum Vergrößern umgebaut. Bei der Belichtung springt der kleine Hebel mit der Öse von selbst nach oben.');
 }
 if(!rigged){
  if(k==='mhWire')return say('Die Öse nimmt den Haken auf. Die Feder hebt ihn mühelos mit an.');
  if(k==='hand'||k==='mhHammer')return say('Das Gewicht reicht. Aber an der winzigen Öse haben meine Finger kaum Halt.');
  if(k==='photo')return say('e|Der kleine Abzug ist bis in die Ecken scharf. Bei der Hand stehen auf einem einzigen Korn zwei ganze Finger.');
  return say('Ester hält die Lampe und den Rahmen. Ich halte die Ecken des Papiers. Sobald ich loslasse, fällt der Verschluss wieder zu.');
 }
 f.mhBellows=true;
 const bronze=k==='mhGrip';
 f.mhHand=bronze;weg('gewicht',bronze?'bronze':'hammer');drop(k);if(bronze)take('hand');else take('mhHammer');
 sound('fit');
 if(bronze)await say('Das Ding hängt an der Öse. Nun bleibt der Verschluss offen.',
  'e|Ist das unsere Bronze?',
  'Du hattest von Anfang an recht. Sie hat nur darauf gewartet, jemandem zur Hand zu gehen.',
  'e|Den Satz streichen wir aus dem Bericht.'),bereut('deutung');
 else await say('Der Haken sitzt, der Hammer zieht den Hebel nach unten.',
  'e|Der Hammer kommt mir bekannt vor.',
  'Hamdija hat ihn mir geliehen.',
  'e|Schade. Ich habe mich schon darauf gefreut, dich beim Festhalten mit dem Kinn zu fotografieren.');
 sound('switch');
 await say('e|Das Licht ist aus. Du kannst mich wieder ansehen.',
  'Ich sehe gar nichts.',
  'e|Deine Augen gewöhnen sich noch daran. Das Papier ist schon in der schwarzen Hülle.');
 take('mhSleeve');
 note(bronze?'Vier Hände waren für die Vergrößerung eine zu wenig. Die fünfte stammt aus einer Felsspalte bei Imotski.':'Hamdijas Hammer war mir als Gegengewicht nützlich. Die Vergrößerung ist belichtet.');
}
async function bath(k){
 if(k==='mhSlip')return say('Das Wasser würde den Leim lösen. Die Tinte wahrscheinlich auch. Hinten in der Hülle ist sie schon blau angelaufen.');
 if(k==='mhBlot')return say('Im Wasser schwimmt das Spiegelbild mit jeder kleinen Bewegung auseinander.');
 if(k==='photo'||k==='mhProof')return say('Schon fixiert. Davon wird mein Gesicht höchstens sauberer.');
 if(k!=='mhSleeve'){
  if(f.mhPrint)return say('Im Wasser treibt ein Faden. Ich habe ihn beim letzten Mal für einen Riss im Fels gehalten.');
  return say('Ester beschriftet jede Schale mit dem Namen einer Tante.','e|Tante Lea, Tante Matilda und Tante Rena.','Warum ausgerechnet Rena?','e|Bei ihr musste ich mir immer die Hände waschen.');
 }
 f.mhPrint=true;drop('mhSleeve');sound('develop');
 await say('Zuerst die Tür. Unter dem Beschlag kommt etwas Helles …',
  'e|Der Verband. Den Knoten kenne ich.',
  'Meine Mutter hat das so gemacht. Immer zwei Schlaufen, damit sie ihn mit einer Hand aufbekam.',
  'e|Bei mir hat sie das auch gemacht. In dem Sommer, als ich ins Glas gegriffen habe.',
  'Du hast mir nie erzählt, dass du bei ihr warst.',
  'e|Ich hatte vier Jahre Zeit, dir vieles zu erzählen. Du warst ein schwieriges Publikum.');
 sound('water');take('mhProof');note('Die Schlaufen auf der Vergrößerung erinnern uns beide an Mama. Sie hat auch Ester schon so einen Verband angelegt.');
}
async function inspect(wo){
 if(f.mhGrain)return say('Die Konturen laufen sauber in den Schatten aus. Die Hand war auf dem Glas.');
 if(!got('mhProof'))return say('Auf dem kleinen Abzug verliert sich die ganze Hand in einem blassen Fleck.');
 f.mhGrain=true;drop('mhProof');weg('korn',wo);sound('glass');
 if(!f.mhStrip)await say('e|Die beiden Beispiele für die Schüler stammen von mir. Der Bräutigam ist hineingeklebt. Die Tauben habe ich wegretuschiert.');
 await say('Beim Bild mit dem Brautpaar ist das Muster an der Schulter unterbrochen. Der Schnitt liegt genau im dunklen Stoff.',
  'e|Und dort, wo ich die Tauben weggemalt habe?',
  'Ein Pinselhaar. Kurz unter dem Dach. An meiner Hand geht das Korn durch. Auch an der Felstür. Kein Schnitt, keine Farbe.',
  'e|Die Bandage war also schon auf der Platte.',
  'Das ist alles, was ich einem Kollegen in Wien schreiben würde.');
 const a=await ask('e','Und was würdest du mir schreiben?',
   'Ich fürchte, du hast mich ein paar Tage zu früh fotografiert.',
   'Ich glaube dir. Schon seit dem Museum.',
   'Ich weiß jetzt, warum du die Platte behalten hast.');
 f.mhAdmission=a;
 if(a===0)await say('e|Dann müsste ich wissen, ob ich morgen Abend noch einen freien Termin habe.','Ester.','e|Du glaubst doch nicht, dass ich das zum ersten Mal denke.');
 if(a===1)await say('e|Das freut mich. Aber ich wollte selber sicher sein. Ein Bild kann mir auch gefallen, weil ich es mir gewünscht habe.');
 if(a===2)await say('e|Erzähl.','Ich strecke die Hand aus. Für wen?','e|Ich habe gehofft, im Schatten noch Davids Finger zu finden.');
 note('Das Korn an Hand und Tür ist durchgehend. An Esters Übungsbildern sind Schnitt und Retusche erkennbar, an der Vergrößerung vom See nicht.');
}
async function line(k){
 if(k==='mhProof')return inspect('leine');
 if(k==='mhBlot')return say('Im Glanz des Papiers sehe ich mich höchstens als dunklen Fleck.');
 if(k==='photo')return say('Das Bild vom See ist kleiner als die Proben. Der Verband darauf passt unter meinen Fingernagel.');
 if(f.mhStrip)return say('Ein Bräutigam, der gar nicht da war, und ein Dach ohne Tauben. Zwei Bilder aus Esters Kurs über Retuschen.');
 f.mhStrip=true;
 await say('Dem Bräutigam fehlt ein Stück vom Revers.',
  'e|Der war am Hochzeitstag in Amerika. Die Tante wollte wenigstens ein Foto mit ihm.',
  'Und bei der Brücke?',
  'e|Alle Tauben weggemalt. Das sind die beiden Muster für meinen Kurs. Ich habe bei beiden einen kleinen Fehler stehen lassen.');
 note('Ester hat an zwei Kursbildern absichtlich Spuren hinterlassen. In der Jacke des Bräutigams sitzt ein Schnitt, auf dem Dach war ein Pinsel am Werk.');
 if(f.mhCard)return;
 await say('Hamdija im Sonntagsanzug?',
  'e|Die drei Abzüge gehören ihm. Er hat mich mit einer Kaffeekanne bezahlt, die auf dem Tisch spazieren geht.',
  'Ich übernehme die Zustellung.');
 take('mhStrip');
}

async function rahela(k){
 if(k==='mhOrder')return identify('book');
 if(k==='mhSlip')return say('r|Als Kind habe ich heimlich die Briefe meiner Schwester gelesen. Den Geruch von heißem Leim habe ich nie mehr aus dem Kleid bekommen.');
 if(k==='mhBlot')return mirror('tray');
 if(k==='mhStub'){
  if(!got('mhDust'))return book();
  return say('r|Zwei saubere Daumen hätte ich dir eher zugetraut als einen sauberen Bon.');
 }
 if(k==='photo')return say('r|Das da ist deine Tasche. Wer hat sie eigentlich so hässlich geflickt?','Ich.','r|Entschuldige. Ich dachte, du hättest dafür bezahlt.');
 if(k==='mhLetter')return say('r|Ich weiß, woher die Nummer kommt. Mein ganzes Brennmaterial für Oktober waren alte Vordrucke aus der Druckerei Fenjer.');
 return talk('r','cafe.r','Machst du mir die Freude und setzt dich für einen Augenblick?',()=>[
  f.mhWitness&&!f.mhWet&&['brief','Ich würde mich gern noch einen Augenblick setzen.',()=>post('rahela')],
  ['amsel','Wie kam David ausgerechnet auf die Amsel?',blackbird],
  ['koffer',f.mhTrust===2?'Wer saß hier, als du den Koffer neu verschnürt hast?':'Was ist mit Esters Kamerakoffer geschehen?',async()=>{
   if(f.mhTrust!==2)await say('r|Ich habe den Bindfaden vom Griff gelöst und neu zugebunden. Er scheuerte das Leder durch.');
   return say('r|Zwei Studenten, ein Postbote und ein Geiger. Ich kenne noch alle ihre Witze. Wo ihre Hände waren, weiß ich nicht.')
  }],
  ['post','Warum dürfen die Leute hier Post empfangen?',()=>say('r|Wenn bei dir zu Hause jemand erfährt, dass du woanders Arbeit suchst, kostet dich das womöglich deine Stelle.',
   'Und bei dir fällt es nicht auf?',
   'r|Bei mir fällt vor allem auf, wenn einer nicht kommt.')],
  f.mhRadio&&['zeit','Wie viel Zeit bleibt?',()=>say('r|„Purim, Purim lanu. Pesah a la manu.“ Das hat meine Großmutter gesagt, wenn einer dachte, er hat noch Zeit.','Und was heißt es?',
   'r|Purim ist da, und Pessach steht schon vor der Tür. Gemeint ist, fang an.')],
  f.mhMessage&&['schreiben','Wann hat Hamdija bei dir schreiben gelernt?',()=>say('r|Letzten Herbst. Er wollte seiner Enkelin schreiben können, ohne dass seine Tochter ihm die Sätze glättet.',
   'Ist das so schlimm?',
   'r|Schon. Ein Mann, der beim Fluchen dreimal Luft holt, unterschreibt auf einmal mit „Hochachtungsvoll“.')]
 ])
}
async function blackbird(){
  await say('r|Wegen des Vogels, den er als kleiner Junge immer gefüttert hat. Den hat er uns mit ins Haus gebracht.',
   'In einem Käfig?',
   'r|Im Ärmel. Ich vermisse seine Überraschungen. Wenn sein Mantel sich bewegte, hat man erst einmal die Katze ausgesperrt.');
  const b=await ask('r','Welches Tier hat er dir angeschleppt?',
   'Ich kannte von all den Geschichten nur die mit dem Esel.',
   'Ich kenne ihn vor allem von einer Aufnahme in einem zu großen Anzug.',
   'So gut kenne ich ihn gar nicht.');
  if(b===0)return say('r|Dann hat Ester dir auch erzählt, wer die Rechnung für den Teppich bezahlt hat.','Nein.','r|Die ist noch offen.');
  if(b===1)return say('r|Das ist der Anzug seines Vaters. Das halbe Foto fehlt. Sonst hätte man die Kiste gesehen, auf der er stand.');
  return say('r|Eine Stunde genügt. Nach einer Stunde kennt man seine ganze Verwandtschaft. Und die vom Fußballverein gleich mit.');
}
async function card(){
 if(f.mhCard)return say('h|Der Umschlag ist zu. Wenn ich ihn noch einmal aufmache, muss ich den Satz neu schreiben.');
 f.mhCard=true;drop('mhStrip');sound('paper');
 await say('Deine Abzüge. Ester hat dir das dritte Bild dazugeschenkt.',
  'h|Beide Ohren sind drauf. Auf dem letzten Passfoto hat sie mir eins abgeschnitten. Ich hatte für zwei bezahlt.',
  'Für wen ist die Karte?',
  'h|Für meine Enkelin. Sie wird sieben. Ich habe schon vier Briefe angefangen. Sie klingen alle, als wollte ich ihr einen Kessel verkaufen.');
 let x=await ask('h','Wie fängt man so einen Brief an?',
  'Was sagst du zu ihr, wenn sie hereinkommt?',
  'Was hast du gemacht, als du sieben warst?',
  'Du könntest sie um etwas bitten.');
 f.mhGreeting=x;
 if(x===0)await say('h|„Na, hast du endlich das leise Ende vom Hammer gefunden?“','Und?','h|Mit drei hat sie mich zum ersten Mal an der Hand genommen und vor die Tür geführt.');
 if(x===1)await say('h|Mit sieben habe ich das erste Mal meinen Namen auf ein Tablett geschlagen. Der Meister hat einen Baum daraus gemacht.','War er so schlecht?','h|Damals dachte ich, mein Name sei ein Kreuz.');
 if(x===2)await say('h|„Liebe Hana, ab heute gehen wir beide zur Schule. Kann ich in der Pause neben dir sitzen?“','Den Satz hätte ich selber gern geschrieben.');
 sound('write');await say('h|Sag mir mal, auf welchem Bild ich dem Großvater von einem gescheiten Mädchen ähnlich sehe.','Auf dem, wo du lachst.','h|Dann kommt das obenauf.');
 note('Hana bekommt zum siebten Geburtstag den ersten Brief, den ihr Großvater ganz allein geschrieben hat.');
}
async function hamdija(k){
 if(k==='mhOrder')return witness();
 if(k==='mhHammer'&&f.mhBellows){f.mhReturned=true;drop('mhHammer');return say('Wie versprochen.','h|Kopf und Stiel. Von Archäologen hatte ich immer eine schlechtere Meinung.');}
 if(k==='mhStub')return say('h|Die Rückseite glänzt. Die Vorderseite geht mich nichts an, solange ich mein Zeichen nicht darauf sehe.');
 if(k==='mhStrip')return card();
 if(k==='mhBlot')return mirror('plates');
 if(k==='mhLetter')return say('h|Den Querstrich auf der Vier habe ich dreimal geübt. Wie viel an einer kleinen Linie hängen kann.');
 if(k==='mhWire')return say('h|Mit einer ordentlichen Schlaufe hält der Haken jahrelang. Meine erste war aus einem Schnürsenkel. Der Kessel fiel mitten in die Suppe.');
 if(k==='mhHammer')return say('h|Hat er den Kopf noch?','Ja.','h|Wenigstens einer von uns.');
 if(k==='photo')return say('h|Mit dem Bild könntest du beim Zoll eine ganze Ladung anmelden. Aber was drin war, kann ich dir nicht sagen.');
 if(k==='hand'||k==='mhGrip')return say('h|Die Finger liegen gut in der Hand. Weißt du, wie selten das ist?','Seither achte ich bei jedem Händedruck darauf.');
 return talk('h','bazaar.h','Sollen wir vor dem Reden einen Preis vereinbaren?',()=>[
  f.mhWitness&&['david','Wie hat David auf dich gewirkt?',()=>say('h|Er hat eine Taschenuhr ans Ohr gehalten. Fünf Minuten bevor der Wagen kam, hat er sie der Frau aus Wien in die Hand gedrückt.','Ein Geschenk?','h|Sie hat sie aufgezogen und ihm wiedergegeben. Er wollte wohl, dass sie für eine Minute die Hände aus den Taschen nimmt.')],
  f.mhWitness&&['buch','Was hast du dem Herrn mit dem Hut gezeigt?',()=>say('h|Nichts. Und als er fort war, ist mein Auftragsbuch in den Zinnofen gegangen.','0|An seiner Schürze klebt noch Asche. Papier, keine Kohle.','h|Hinter jedem Kessel stand ein Name. Und wo der Mann wohnt. Oder die Frau.','Wie viele waren es?','h|Ich habe nicht gezählt. Ich habe sie vorher noch einmal gelesen. Alle.')],
  ['zeichen','Die Lieferungen an Frau Levi. Wie rechnet ihr das ab?',()=>say('h|Jeder in der Werkstatt hat sein Zeichen. Als ich meines machen durfte, hatte ich schon zwei Kinder.','Ein alter Brauch?','h|Ein geiziger Schwiegervater.')],
  f.mhCard?['hana','Was bekommt Hana noch außer dem Brief?',()=>say('h|Ein kleines Tablett. Es ist an einer Seite ein bisschen schief.','Absicht?','h|Die Seite hat sie schon selber gemacht. Ich lasse sie, wie sie ist.')]
  :['hemd',f.mhStrip?'Hast du dir für den Fototermin ein Hemd gekauft?':'Worauf achtest du, wenn du dich fotografieren lässt?',()=>say('h|Ich habe ein einziges weißes Hemd. Die Ärmel sind zu lang. Fotografen hören aber bei den Schultern auf.',
   'Da hast du Glück.',
   'h|Bloß auf dem Bild. Beim Suppeessen schmecke ich, wo ich den Ärmel hatte.')],
  ['teller','Was ist so besonders an diesen Tellern?',()=>say('h|Du hörst gleich, ob einer sauber gearbeitet hat. Ein guter Teller hat nur einen Ton.',
   'Das unterscheidet ihn schon mal von einem guten Professor.',
   'h|Sag das deiner Mutter. Sie hat hier mal einen ganzen Nachmittag lang von deinem ersten Vortrag erzählt.')]
 ])
}
async function ester(k){
 if(f.mhWet&&!f.mhEleven){
  f.mhEleven=true;
  await say('Rahela sagt, Fach elf ist frei.','e|Ich habe eine Adresse, Jakov.','Die Frau aus Wien hatte auch eine.','e|Hat Rahela das gesagt oder du?','Rahela.','e|Das dachte ich mir.')
 }
 if(k==='mhSlip')return say('e|Der Brief ist für mich? Er fühlt sich an wie ein Ziegelstein.','Der Umschlag hält das Papier zusammen.','e|Dann darfst du in meinem Namen den Umschlag ruinieren.');
 if(k==='mhBlot')return mirror('studio');
 if(k==='mhProof')return inspect('ester');
 if(k==='mhSleeve')return say('e|Darin ist noch kein Bild zu sehen. Bloß eine Schicht, die sich an das Licht erinnert.');
 if(['mhRig','mhGrip','mhWire','mhHammer'].includes(k))return camera(k);
 if(k==='mhStrip')return say('e|Auf dem dritten Bild hat Hamdija gelacht, weil er dachte, ich wäre schon fertig. Das war ich auch. Dann habe ich eben noch eins gemacht.');
 if(f.mhGrain&&f.mhMessage){
  if(k!=='mhLetter')return talk('e','studio.e2','Wie viel Zeit bleibt uns noch, bevor die Läden schließen?',()=>[
   ['nachricht','Genug für Doras Nachricht.',async()=>{await ester('mhLetter');return ENDE}],
   ['sommer','Noch einen Moment. Ich möchte dir etwas Persönliches sagen.',oldPhoto]
  ],{gehen:'Ich bin noch verabredet. Wir sehen uns gleich.',abschied:['e|Ich lasse die Tür offen.']});
  if(!f.mhTold)await say('Hamdija hat alle sechs in Mostar gesehen. Bei der Waage von Nikos Fuhrhof. Samstag, kurz nach zwölf.',
   'e|Alle sechs? David auch?',
   'Er hat mit Dora auf einem Kessel gesessen.');
  if(f.mhAnswer===1)await say('Ich habe Hamdija gleich gesagt, wer mein Bruder ist.','e|Und was hat er gesagt?','Dass er den Fahrer nicht erkannt hat. Ich weiß nicht, ob ich froh darüber bin.');
  await say('David hat Hamdija noch das Zeichen mit der Amsel erklärt.',
   'e|Für Rahela. Gut. Wenigstens an sie hat er gedacht.',
   'Dora hat eine Zeile für dich mitgegeben. „Fenjer · Soldo 43/B · zweiter Bogen für Ester · Dora.“',
   'e|Vito Barišić. Er druckt bei Fenjer seit drei Jahren die Quartierlisten für uns. Auf der Rückseite von allem, was sein Vater wegwerfen will.');
  if(f.mhCard)await say('Hamdija hat übrigens das dritte Bild gewählt.','e|Ich habe das erste absichtlich zu früh gemacht. Sobald er es geschafft hat, schlecht auszusehen, entspannt er sich immer.');
  if(got('mhStrip'))await say('Die kleinen Bilder für Hamdija sind noch bei mir.','e|Dann gehen sie mit der Abendpost raus. Ich packe sie extra ein.');
  if(f.mhAdmission===0)await say('e|Ich will, dass du mir etwas versprichst. Falls wir an diese Tür kommen, tust du mir den Gefallen und wartest auf mich.','Wie lange?','e|Diesmal weniger als vier Jahre.');
  if(f.mhHammer&&!f.mhReturned){drop('mhHammer');await say('Ich lege Hamdijas Hammer ins Fach für deinen Boten.','e|Er kriegt ihn vor Ladenschluss. Zur Sicherheit zähle ich die Teile.');}
  f.mhDone=true;
  s.bag=s.bag.filter(id=>['hand','photo','mhLetter'].includes(id));
  await startChapter(3);return;
 }
 if(k==='mhLetter')return say('e|Bei Fenjer arbeitet Vito Barišić. Und die Nummer sieht aus wie eine aus den Büchern deines Bruders.','Das dachte ich auch.','e|Ich will meinem Vetter nicht erklären müssen, dass ich mit einem falschen Bild den einzigen Zeugen verjagt habe.');
 if(k==='photo')return camera(k);
 if(k==='hand')return say('e|Ich hatte einen Moment lang Angst, der Rest des Körpers läge auch noch unter der Erde.','Darum hast du meine Hand gehalten?','e|Das habe ich dich glauben lassen.');
 return talk('e','studio.e','Was hast du auf dem Herzen, Jakov?',()=>[
  f.mhWitness&&['gesehen','Hamdija hat David am Samstag gesehen.',()=>{f.mhTold=true;return say('e|Wo?','Im Hof meines Bruders in Mostar. Er saß neben Dora.','e|Danke. So weiß ich jetzt wenigstens, dass sie ihn gefunden hat.')}],
  f.mhWitness&&!f.mhWet&&['kaffee','Wie bekommt man bei Rahela einen Brief?',()=>say('e|Gar nicht. Man trinkt.','Und dann?','e|Trinkt man noch einen. Und sagt keinen Namen, der nicht auf der Karte steht.')],
  ['treffpunkt','Hatte David am Samstag einen Treffpunkt mit dir verabredet?',()=>say('e|Am See. Wenn er vor mir dort ist, pfeift er zweimal. Er hat das früher jeden Abend unter meinem Fenster gemacht.',
   'Auch im Winter?',
   'e|Einmal kam er im Schlafanzug aus dem Haus, weil bei mir der Wasserkessel gepfiffen hat.')],
  ['sommer','Ich denke an den Sommer von damals.',oldPhoto],
  ['kamera','Was ist aus der Kamera deines Vaters geworden?',()=>f.mhBellows?say('e|Die Kamera ist noch immer die von meinem Vater. Die Lampe, das Objektiv, die Rückwand und das Stativ habe ich ersetzt.','Was ist von ihm?','e|Die Fingerabdrücke auf dem Schild.'):camera()]
 ])
}
async function oldPhoto(){
 if(f.mhOld)return say('e|Bei schönem Wetter ist das Gasthaus bestimmt gar nicht so schön.','Ich habe es bei schönem Wetter noch nie gesehen.','e|Ich auch nicht.');
 f.mhOld=true;
 await say('Weißt du noch, dass du die Ecke von unserem Bild abgerissen hast?',
  'e|Ich wollte die Telefonnummer vom Gasthaus. Da, wo du im Regen die ganze Nacht den Wagen angeschoben hast.',
  'Wir hatten am nächsten Morgen die Fähre verpasst.',
  'e|Das wusste ich schon, als du zu schieben anfingst.');
 const b=await ask('e','Du hast doch nicht etwa die andere Hälfte aufgehoben?',
  'Sie steckt in der Naht meiner Tasche.',
  'Ich habe ernsthaft überlegt, dir meine zu schicken.',
  'Eine halbe Nacht auf einer Fähre wäre auch schön gewesen.');
 if(b===0)return say('e|Deswegen fummelst du bei jedem Gespräch daran herum.','Manchmal ist es auch einfach nur ein Loch.');
 if(b===1)return say('e|Hast du schon eine Briefmarke?','Ich hatte sogar einen Brief bis auf den ersten Satz fertig.');
 return say('e|Dann fehlt uns ein Grund, die nächste zu verpassen.','Bei einem Wagen von meinem Bruder fällt uns etwas ein.');
}

window.mahaRoom=function(room){
 if(room==='cafe'){
  hot('mhTray','Tablett und Džezva',26.7,46.1,13.8,15,36,'Anfassen',tray,'Eine Amsel neben der dampfenden Kanne. Die Unterseite des Tabletts ist auf Hochglanz poliert.','mhSlip mhBlot mhStub');
  hot('mhBook','Lieferbuch',90.3,50.6,16.5,11.7,65,'Blättern',book,()=>got('mhDust')||f.mhTab?'Anstelle der Kundennamen kleine Zeichnungen.':'Zwischen den Seiten steckt ein Tütchen. Es riecht stärker als die Mühle daneben.','mhStub mhOrder');
  hot('mhPost','Brieffächer',92.1,25,11,26,63,'Hineingreifen',post,'Keine Briefmarken. Alles hier ist von Hand zu Hand gegangen.');
  npc('r',rahela,'Rahela hat eine Art, abzuräumen, bei der ein Gespräch von selbst zu Ende geht.','mhStub mhOrder mhSlip mhBlot mhLetter photo');
 }else if(room==='bazaar'){
  hot('mhBench','Amboss und Werkzeug',15.3,52.6,14.6,15,29,'Anfassen',bench,'Auf dem Holzblock liegt ein kleiner Hammer. In der polierten Kupferplatte erkenne ich die Ladentür.','mhBlot hand mhGrip');
  hot('mhPlates','Kupferteller',82.4,27.8,29,45,61,'Anfassen',plates,'Die Tulpe mit dem kurzen linken Blatt kehrt auf der Rückseite als Schlagstempel wieder.','mhOrder mhStub mhBlot hand mhGrip');
  hot('mhDrawers','Offene Schublade',82.6,61.3,9.5,11,76,'Hineingreifen',drawer,'Ein paar kleine Haken mit Lederschlaufen. Ganz unten ein Stück Papier mit lauter großen K.');
  npc('h',hamdija,'In einer Hand hält er das Werkzeug. Mit der freien Hand macht er die Bewegung noch einmal, ohne hinzusehen.','mhOrder mhStub mhStrip mhWire mhBlot mhLetter mhHammer hand mhGrip photo');
 }else if(room==='studio'){
  hot('mhCamera','Balgenkamera',27,41,13,22,36,'Benutzen',camera,'Ein Lampengehäuse unter dem Tuch. Der Hebel mit dem kleinen Ring steht schräg nach oben.','photo mhGrip mhRig mhWire hand mhHammer');
  hot('mhBath','Entwicklerschalen',84,48,17,14,70,'Benutzen',bath,'Entwickler, Fixierbad und klares Wasser. Die Fingerabdrücke am Rand sind von Ester.','mhSlip mhBlot mhSleeve photo mhProof');
  hot('mhLine','Fotoleine',86.6,30,20.5,15,67,'Anfassen',line,'Zwei der Aufnahmen sind mit roter Tinte als Beispiele für nachträgliche Änderungen gekennzeichnet.','photo mhProof mhBlot');
  npc('e',ester,'Sie hat einen Fleck vom Entwickler an der Nase. Früher durfte ich ihn wegwischen.','mhProof mhSleeve mhLetter photo mhSlip mhBlot mhRig mhGrip mhWire mhHammer hand mhStrip');
 }else return false;
 return true;
};
window.mahaCombine=function(a,b){
 const both=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
 if(both('mhDust','mhStub'))return dust();
 if(both('mhWire','hand'))return rig('hand');
 if(both('mhWire','mhHammer'))return rig('mhHammer');
 if(both('mhProof','photo')){
  if(s.room==='studio')return inspect('tasche');
  return say('Der Verband liegt auf beiden Abzügen an derselben Stelle. Ob jemand nachgeholfen hat, sehe ich mit bloßem Auge nicht.');
 }
 if(both('photo','mhLetter'))return say('Der Kotflügel auf dem Foto, der Firmenname auf Doras Nachricht. Beides gehört meinem Bruder.');
 if(both('hand','mhHammer'))return say('Zerschlage ich ein seltenes Einzelstück, besitze ich zwei seltene Einzelstücke. So fing ein Kollege in Wien an.');
 if(both('mhDust','mhSlip')||both('mhDust','photo'))return say('Kaffee auf weißem Papier ist eine Spezialität, die ich mir selten gönne.');
 if(both('mhStrip','photo'))return say('Hamdija sieht aus, als könnte er für uns zwei mitlachen.');
 return false;
};
window.mahaObjective=function(){
 const bird='Wer hat Davids Zeichen überbracht?', letter='Was hat Dora Hamdija anvertraut?', image='Wie verlässlich ist das Bild vom See?';
 if(!f.mhGrain&&(s.room==='studio'||f.mhMessage||f.mhBellows||got('mhGrip')||got('mhRig'))){
  if(got('mhProof'))return [image,'Verwende die Vergrößerung an der Fotoleine in Esters Atelier. Du kannst sie auch Ester zeigen.','Wie sähe eine gefälschte Aufnahme unter denselben Bedingungen aus?'];
  if(got('mhSleeve'))return [image,'Benutze die lichtdichte Hülle mit den Entwicklerschalen im Atelier.','Das Bild ist schon belichtet. Es braucht keinen zweiten Versuch.'];
  if(got('mhGrip')||got('mhRig'))return [image,'Hänge das Gewicht aus deiner Tasche an die Balgenkamera im Atelier.','Der Hebel am Verschluss will immer nach oben.'];
  if(!f.mhLabSeen&&!got('mhWire'))return [image,'Probiere die Balgenkamera in Esters Atelier aus. Der Hebel hält den Verschluss nur unter Zug offen.','Aus einem winzigen Bildausschnitt lässt sich mehr herausholen.'];
  if(!got('mhWire'))return [image,'Nimm bei Hamdija aus der offenen Schublade einen Haken. Kombiniere ihn mit der Bronzehand oder dem Hammer vom Amboss.','Zwei Leute haben vier Hände. Der Kamera würde eine fünfte gefallen.'];
  return [image,'Kombiniere in der Tasche den Haken mit der Bronzehand oder mit Hamdijas Hammer. Benutze das Gewicht an der Balgenkamera.','Ein Haken in der Öse allein wäre zu leicht.'];
 }
 if(!f.mhLid)return [bird,'Fass im Kaffeehaus das Tablett mit der Džezva und den kleinen Tassen an.','Rahelas Amsel hat den Schnabel dicht am Kupfer.'];
 if(!f.mhTab&&!got('mhDust'))return [bird,'Blättere im Lieferbuch im Kaffeehaus. Das Tütchen Mokka darin ist auch für etwas anderes gut.','Fettspuren sieht man oft erst, wenn etwas daran haftet.'];
 if(!f.mhTab)return [bird,'Kombiniere in Jakovs Tasche das Tütchen Mokka und den fettigen Bon.','Ein staubfeines Pulver bleibt am Fett kleben.'];
 if(!f.mhWitness)return f.mhMark?['Was weiß Hamdija über David?','Zeige Hamdija in der Kupferschmiede den Bon mit der Tulpe.','Was sagt der Besitzer des Zeichens zur Rückseite?']:[bird,'Zeige Hamdija in der Kupferschmiede den Bon mit der Tulpe. Im Lieferbuch kannst du vorher das Zeichen zuordnen.','Rahela führt Buch darüber, wer bei ihr anschreiben lässt.'];
 if(!f.mhWet)return [letter,'Greif im Kaffeehaus in die Brieffächer oder setz dich zu Rahela. Nenne ihr keinen Namen und keine Zahl, frage nach keinem Brief und rede nur über Kaffee und Zucker.',anlaeufe('kaffee')?'Es hört einer zu. Welche Antwort könnte er ruhig mitschreiben?':'In Rahelas Haus kommen auch Briefe ohne Marken an. Aber heute sitzt dort einer, der seine Zeitung nicht umblättert.'];
 if(!f.mhOpen)return [letter,'Halte im Kaffeehaus den Brief für Ester über die dampfende Džezva auf dem Tablett.','Nasse Tinte verläuft. Aber für den Leim reicht vielleicht schon feuchte Luft.'];
 if(!f.mhMessage)return [letter,'Benutze das Löschblatt mit dem Tablett im Kaffeehaus, mit Hamdijas blanken Kupfertellern oder mit Ester im Atelier.','Wo sieht Jakov sein Gesicht verkehrt herum?'];
 return ['Was hat Dora bei Fenjer hinterlassen?','Sprich im Atelier mit Ester über Doras Nachricht oder zeige ihr die Zeilen direkt.','Auf dem Zettel ist eine Empfängerin genannt.'];
};
})();


