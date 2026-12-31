/* Roter See. Der Schacht, die Tür, die Schwelle. */
'use strict';
Object.assign(inventory,{
 pin:[42,'Achsstift','Roter Staub in der Kerbe. Am Rand glänzt Fett.'],
 button:[38,'Mantelknopf','Ein Anker, darunter die Buchstaben D und W. Auf der Rückseite eine hohe, sehr feste Öse.'],
 fixedHand:[39,'Hand mit Öse','Der Anker verdeckt das Loch in der Bronze. Jetzt ist die Hand am Gelenk wieder beweglich.']
});
async function hillStart(){
 s.bag=['hand','photo','hook','parcel','ledger'];
 note('5. April. Vom Hühnerstall ist nichts übrig. Vor dem Schacht steht Dr. Konrad Veit, mein alter Dozent aus Wien. Er trägt noch denselben Anzug.');
 sound('knock');
 await say('v|Herr Soldo. Ist das meine Ausgabe von Mommsen unter Ihrem Arm?','Brot. Die Ausgabe haben Sie mir nie geliehen.','v|Sie hatten meine Ausgabe von Plinius noch zwei Jahre nach dem Examen.','e|Da hat es geklopft.','v|Hier klopft es seit gestern Abend.','Und Sie stehen seit gestern hier?','v|Ich stehe hier, weil ich auf Sie warte.');
}
function hillQuestion(){
 if(s.room==='threshold')return ['Wem öffne ich die Tür?',null,'Hier gibt es keine richtige Antwort. Beide Entscheidungen haben Folgen.'];
 if(s.room==='ruin'){
  if(!f.dora)return ['Wer ist noch unter der Mauer?','Horche am verschütteten Eingang.','Die Antwort kann nur aus dem Inneren kommen.'];
  if(f.rig)return ['Wer bleibt oben?','Sprich mit Ester über den Abstieg.','Einer muss für die Menschen unten erreichbar sein.'];
  if(got('pin'))return ['Kann die alte Winde sechs Menschen tragen?','Setze den Achsstift an der Seilwinde ein.','Die Sperrklinke schwingt frei und die Achse fehlt.'];
  if(!f.deal&&!f.triedWinch)return ['Was ist Veit sein guter Name wert?','Sprich mit Veit. Du kannst sein Angebot ohne Nachteil für die Rettung ablehnen.','Seine Maschine läuft schon seit einer Stunde. Er wartet auf etwas.'];
  return ['Was hat die alte Winde aufgehalten?','Benutze Katas Ofenhaken an der Steinsäule.',f.triedWinch?'Wer den Stift herausgezogen hat, wollte ihn nicht weit tragen.':'Im Loch der Säule liegt etwas mit einem eisernen Kopf.'];
 }
 if(!f.anchor)return ['Was hält mich über dem Abgrund?','Benutze das Sicherungsseil am Eisenring am Rand des Sees.','An diesem Ring haben die Bergleute ihr Gewicht der Wand anvertraut.'];
 if(!f.sign)return ['Hört mich noch jemand?','Horche am Spalt unter der Tür.','Unter dem Holz weht kalte Luft hindurch.'];
 if(!f.fed)return ['Wer wartet hinter der Tür?','Reiche die Wegzehrung durch die Fuge.','Gavans Geschichte begann mit einer Bitte um Brot.'];
 if(!got('fixedHand'))return ['Was fehlt am Gelenk?','Kombiniere Doras Mantelknopf und die Bronzehand.','Ein glatter Kopf auf der einen Seite und eine Öse auf der anderen.'];
 return ['Was sah Ester auf ihrer Platte?','Verwende die reparierte Hand am Beschlag der Tür.','Eine Hand auf jeder Seite der Schwelle.'];
}
function hillCombine(a,b){
 const both=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
 if(both('button','hand')){
  drop(a,b);take('fixedHand');sound('fit');
  return say('Die Öse ragt durch das Loch im Handgelenk. Zum ersten Mal kann ich die Finger einklappen.','d|Sie wissen, dass ich diese Knöpfe in Wien habe anfertigen lassen?','Wenn es klappt, bezahle ich Ihnen einen neuen.','d|Ich notiere das unter der Miete.');
 }
 if(both('photo','hand'))return say('Als hätte der Mann auf dem Foto die Finger um etwas geschlossen. Was immer es ist, seine Hand verdeckt es.');
 if(both('hook','pin'))return say('Das Eisen am Haken hat schon eine ordentliche Scharte. Einmal im Leben ist mir das Werkzeug lieber als der Fund.');
 if(both('parcel','hand'))return say('Die Kruste sieht noch genau aus wie zu Hause. Meine Finger hinterlassen kleine dunkle Spuren darin.');
}
async function signalDora(){
 if(!f.dora)await say('Da. Dreimal kurz, direkt unter mir. Ich klopfe zurück.');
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
 return talk('v',f.deal?'ruin.v2':'ruin.v',f.deal?'Bei meiner Offerte bleibt es.':'Was ist Ihnen eine Stunde Vorsprung wert?',()=>[
  !f.deal&&['nein','Wenn Sie es lesen wollen, besuche ich Sie im Gefängnis.',()=>answerVeit(false)],
  ['handel','Das Buch für den Aufzug. Abgemacht.',()=>answerVeit(true)],
  ['niko','Warum haben Sie Niko überhaupt eingestellt?',()=>say('v|Er hat mich in Wien aufgesucht. Glauben Sie, er fragte nach dem Lohn?','Er hat nach mir gefragt.','v|Ob Sie gut genug wären. Ich sagte, für ein Stipendium würde es knapp. Im nächsten Monat hat er mir die erste Rechnung geschickt.','Und ich habe ihm vier Jahre lang Postkarten vom Stephansdom geschrieben.')]
 ],f.deal?{gehen:'Das Buch bleibt bei mir.',abschied:['v|Dann haben wir einander wenigstens in diesem Punkt genau verstanden.']}:{gehen:'Das muss ich mir überlegen.'})
}
async function answerVeit(deal){
 if(deal){
  drop('ledger');if(got('pin'))drop('pin');readyRig(true);
  await say('Er blättert bis zum Eintrag vom dritten November. Den erkennt er sogar im Gehen.','e|Für den Preis hätte er uns bis nach Wien fahren können.','Er hat es in die Innentasche gesteckt. Direkt über der Stelle, wo man ein Gewissen vermuten würde.');
  return ENDE
 }
 f.deal=true;f.traded=false;
 note('Ich habe Veits Angebot ausgeschlagen. Für den Augenblick wartet er noch am Schacht.');
 await say('v|Der Wunsch, ausgerechnet heute ein ehrlicher Mann zu sein, kommt uns beiden ungelegen.','Einem von uns immerhin zum ersten Mal.');
 return ENDE
}
async function oldWinch(k){
 if(f.rig)return say('Der Korb hängt still. Bei jedem Windstoß reibt die Aufhängung am Rand.');
 if(k!=='pin'){f.triedWinch=true;sound('rattle');return say('Eine halbe Umdrehung. Sobald Gewicht daran hängt, schlägt mir die Kurbel entgegen. Die Sperrklinke wackelt lose in der Gabel.','Zwei leere Löcher, und das Fett am Rand ist frisch. Den Stift hat erst gestern jemand herausgezogen. Weit kann er nicht sein.');}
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
 hot('hole','Verschütteter Eingang',0,0,0,0,0,'Horchen',signalDora,'Im Staub sind die Abdrücke von zwei Knien. Darunter ein Stück abgebrannte Zündschnur.');
 hot('pillar','Säule am Schacht',0,0,0,0,0,'Abtasten',async k=>{
  if(f.pillar||f.rig)return say('Aus der Bohrung rieselt noch feiner Staub. Den hatte Veit bis unter die Fingernägel.');
  if(k!=='hook')return say('Tief im Loch steckt ein runder Eisenkopf. Ich komme gerade mit der Fingerkuppe daran. Die ist jetzt voller Schmierfett.','Mit etwas Langem, Flachem käme ich dahinter.');
  f.pillar=true;take('pin');sound('metal');await say('Ein Dreh mit dem Haken und das Ding kullert mir direkt in die Hand. Ein Achsstift.','e|Wie alt?','Gestern hat ihn noch jemand geschmiert.');
 },'In einer alten Bohrung blinkt Metall. Eine schmale Rille läuft von dort den Stein hinunter.','hook');
 hot('winch',f.traded?'Motorwinde':'Alte Seilwinde',0,0,0,0,0,'Drehen',oldWinch,()=>f.rig?'Die Zähne greifen sauber ineinander.':'Zwei leere Löcher an der Gabel. Fett am Rand, frisch und schwarz.','pin hook');
 if(!f.rig)npc('v',bargain,'Zwei Bleistifte, gleich lang, im Knopfloch das Parteiabzeichen. In Wien steckte dort immer eine Nelke.','ledger photo');
 npc('e',descend,'Sie hat die Kamera abgelegt. Das Halstuch trägt sie um das Handgelenk.','photo ledger');
}
async function doorVoice(k){
 if(!f.anchor)return say('Unter meinem Absatz löst sich der Kies. Ich höre ihn noch springen, als ich schon wieder mit dem Rücken an der Wand stehe.','Ohne Seil gehe ich hier keinen Schritt weiter.');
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
 if(!f.anchor)return say('Vor der Tür wird der Sims schmaler als mein Schuh. In der Tiefe spiegelt sich ein sehr kleiner Mann mit einer sehr großen Angst.','Zuerst muss ich irgendwo festgebunden sein.');
 if(k==='hand'){sound('rattle');return say('Die Finger passen in jede einzelne Mulde. Beim Drehen rutscht der Dorn durch das leere Loch am Gelenk.');}
 if(k==='button')return say('Das Ding verschwindet beinahe in der großen Aussparung. Gerade noch an der Öse erwischt.');
 if(k==='hook')return say('Ganz glatt. Keine Stelle, an der der Haken greift.');
 if(k!=='fixedHand')return say('Ich lege meine Hand hinein. Der Daumen liegt richtig, alle übrigen Finger sind zu lang. Unten piekst mich ein kleiner Dorn ins Gelenk.');
 await rescue();
}
function lake(){
 hot('anchor','Eisenring',0,0,0,0,0,'Anfassen',async k=>{
  if(f.anchor)return say('Die Schlinge trägt. In meinem Rücken höre ich den Ring leise singen.');
  if(k!=='line')return say('Bis zum Anschlag im Fels. In die Mauer hat jemand „Jure, 98 Kilo“ geritzt. Darunter, in derselben Schrift, „Zurück, 97“.','Jure. Mamas Milchmann hat also hier gearbeitet. Daher kannte er den Weg unter den Stall.');
  f.anchor=true;drop(k);sound('rope');note('Der Ring im Fels trägt mein Gewicht. Die andere Seite des Seils ist um meine Hüfte geschlungen.');
  return say('Der erste Knoten hätte meinem Vater gefallen. Der zweite ist für mich.');
 },()=>f.anchor?'Das Seil steht stramm.':'Blank gescheuertes Eisen. Einzelne Hanffasern haben sich im Rost verfangen.','line hook');
 hot('gap','Spalt unter der Tür',0,0,0,0,0,'Horchen',doorVoice,'Ein schmaler Spalt zwischen Fels und Holz. Durch den Staub streicht ein Luftzug.','parcel hook');
 hot('lock','Bronzebeschlag',0,0,0,0,0,'Drücken',stoneDoor,'Die Vertiefung hat fünf Finger. Nur am Handgelenk ist die Bronze heller.','hand fixedHand button hook');
}
async function rescue(){
 drop('fixedHand');sound('lock');wipe('flash');
 await say('Das Gelenk gibt nach. Und jetzt macht jemand von der anderen Seite mit.','d|Da sind Sie ja.','Das war die längste Sperrstunde seit Wien.','d|Ach, Gott sei Dank. David hat mir die ganze Zeit Angst gemacht, Sie wären inzwischen erwachsen.');
 await montage([clip('ruin',f.traded?'motor':'winch','Die erste Fahrt','Als David aus dem Korb steigt, bekommt Ester zuerst seinen Schuh in die Arme. Dann ihren Vetter.',4300),clip('lake','rope','Die zweite Fahrt','Die beiden Schwestern singen auf dem Weg nach oben. Der Mann, der noch bei seiner Frau und Dora wartet, summt die zweite Stimme mit.',4500),clip('ruin','rope','Die dritte Fahrt','Das Ehepaar kommt oben an. Hinter den Männern an der Winde taucht Niko auf. Er springt in den leeren Korb.',4100)]);
 place('lake',29,1);dress('d',449,337,.95,-1);dress('n',615,302,1.03,-1);
 await say('n|Wenn du wüsstest, wie viel leichter du als Kind zu finden warst.','Wie hast du die sechs gefunden?','n|Jures Milchwagen steht seit Donnerstag bei mir im Hof. Zwischen den Kannen lag Mamas Kümmelbrot.','Du hast die Treppe gesprengt, Niko.','n|Ich habe gesagt, sie sollen warten, bis alle draußen sind.','d|Das haben Sie. Und gleich darauf haben Sie gesagt, dass der Wagen nicht mehr lange warten kann.');
 await say('n|Das rote Buch, Jakove. Wir haben noch Zeit.',f.traded?'Das Buch ist bei Veit. Seit einer Stunde schon.':'Du wirst dich diesmal an die Zahlen erinnern müssen.','n|Weißt du, was ein Semester in Wien kostet?',f.cow?'Eine Kuh. Ich weiß es seit Dienstag.':'Du hast jede Quittung aufgehoben, nicht wahr?');
 sound('rope');await say('d|Ihre Hand, Herr Soldo!','Niko, das ist mein Seil!','n|Dann bleib, wo du bist.');
 await montage([clip('lake','collapse','Am Felsentor','Die Klinge trennt das Seil. Jakov taumelt durch die Tür. Unter Nikos Schuh bricht der Sims ab. Dora bekommt Jakovs Jacke zu fassen.',4200),clip('vision','camera','Glasplatte Nr. 2','Jenseits der Schwelle eine Hand. Jetzt erkennt Jakov auch den schiefen kleinen Finger.',4000)]);
 place('threshold',50,1);note('Fünf sind oben. Dora hält mich an der Jacke fest. Mein Bruder hängt am Rand der Schwelle.');await say('n|Kleiner?','Zum letzten Mal hat er mich so genannt, als er mich auf den Zug nach Wien gesetzt hat.','n|Ich kann dich nicht sehen.');markers=true;
}
