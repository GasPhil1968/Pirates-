async function ending(save){
 sound(save?'clasp':'bolt');cleanUI();
 if(save){
  await say('Niko. Hier.','n|Wenn du die loslässt, fällst du mit.','Dora?','d|Ihr Jackett ist bei mir. Ob Sie drinbleiben, liegt ganz bei Ihrem Schneider.','Das ist einer aus Travnik.');sound('rope');
 }else{
  await say('Den Riegel hat ein Schmied vor fünf Jahrhunderten mit kleinen Blättern verziert.','n|Kleiner …');sound('lock');await wait(670);await say('Ich habe jedes einzelne davon unter der Hand gespürt.');
 }
 await montage([clip('ruin','rope','Die letzte Fahrt',save?'Dora steigt als Sechste aus. Der Korb fährt noch einmal. Oben zählt Ester zwei Männer und einen Ärmel, der nur noch am Futter hängt.':'Dora steigt als Sechste aus. Jakov kommt allein nach. Die Männer lassen den Korb noch zweimal hinunter.',4800),clip('kitchen','door','Roško Polje   ·   Vor Tagesanbruch','In Radovićs Wagen dauert der Weg drei Stunden. Er hat den Tisch in Katas Gaststube beschlagnahmt. Für den Kaffee hat er den vollen Preis bezahlt.',4100)]);
 place('kitchen',46,1);fit(roomActors.j,476,424);dress('d',590,408,.94,-1);dress('u',533,298,1.02,1);if(save)dress('n',767,353,1.02,-1);
 if(save)await say('n|Hast du ihm schon erzählt, wer dir damals das Studium bezahlt hat?',f.cow?'u|Das hat Ihre Mutter zu Protokoll gegeben. Bis auf den Namen der Kuh.':'u|Das hat Ihre Mutter zu Protokoll gegeben. Sie hatte sogar noch die Postkarten.','Mein Bruder hat das Seil mit seinem Messer durchgeschnitten. Frau Winter war dabei.','n|Und dafür hast du mich da herausgeholt?','Damit du deinen Teil selbst erzählst.');
 else await say('u|Meine Männer suchen am unteren Ufer. Was war das Letzte, das Sie von ihm gesehen haben?','Die Hand. An der Schwelle.','u|Und dann haben Sie die Tür zugemacht.','Ich habe sie auch verriegelt. Das fehlt auf Ihrem Blatt.','m|Lass ihn schreiben, Jakove.');
 if(f.route==='vuk')await say('u|Der Mann aus der Pension hat meinen Kollegen bis zum Geldgeber in Zadar geführt. Zum ersten Mal haben wir seinen richtigen Namen.','Was ist mit der Seite, die wir Ihnen gegeben haben?','u|Der Bote hat sie über einer Kerze verbrannt. Mein Kollege hat ihm sogar Feuer gegeben.');
 else await say('u|Der Bote ist uns entwischt. In der Spedition fehlen sogar die Kohlen im Ofen.','e|Ibro hat vorhin angerufen. Seine Frau musste ein Stück Kofferfutter ausbessern.','u|Wie lange hatte er das Gespräch bestellt?','e|Drei Minuten. Den Rest hat er über seinen Sohn gesprochen.');
 if(f.traded)await say('Das Original habe ich Veit gegeben.','d|Hauptmann, wie viele Seiten haben Sie noch in diesem Heft?','u|Elf.','d|Das reicht für November. Ich fange mit den Kennzeichen an.');
 else await say('Hier ist Doras Original. Bitte quittieren Sie ihr den Empfang.','d|Mit Datum, Herr Hauptmann. Auch wenn Sie im Augenblick noch nicht wissen, welcher Tag heute ist.');
 await montage([clip('kitchen','radio','6. April 1941','Im Radio ist von deutschen Bomben auf Belgrad die Rede. Niemand rührt sich, bis aus dem Nebenzimmer David nach einem zweiten Schuh fragt.',5600)]);
 scenePic('kitchen');s.x=45;dress('j',432,372,1,1);dress('e',550,368,.94,-1);
 await say(f.apology==='ester'?'e|Deine Berichtigung habe ich noch. Ich habe sie ein wenig gekürzt.':f.apology==='press'?'e|Die Redaktion bekommt morgen noch einen Brief von mir.':'e|Für die nächste Ausgabe der Zeitschrift habe ich schon einen Titel.','Wie viel von mir ist übrig?','e|„Der Mann am Roten See.“','Und wer hat das Bild gemacht?','e|Das steht diesmal direkt darunter.');
 await say('e|Übrigens, damals in dieser Küche hat Dora gefragt, ob du immer so tust, als würdest du schlafen.','Und was hast du geantwortet?','e|„Nur, wenn er bleiben möchte.“');
 sound('end');mode='end';cleanUI();scenePic('kitchen');S.scene('kitchen');
 let title=save?'Ein Platz am Tisch':'Die zweite Hälfte';
 let detail=save?'Unter Bewachung isst Niko seine erste Scheibe Brot. Die zweite schiebt er seinem Bruder hin.':'Kata legt die Brotkante neben Nikos Teller. Beim Abräumen lässt sie den Teller stehen.';
 let keep=!f.traded&&f.route==='post'?'Doras Fahrtenbuch liegt beim Hauptmann. Eine Seite davon reist in Ibros Koffer weiter.':!f.traded?'Radović hat das Fahrtenbuch und den Namen des Geldgebers aus Zadar.':f.route==='post'?'Veit fährt mit dem Buch davon. In Mostar trennt Ibro die Naht um den letzten Durchschlag auf.':'Radović kennt den Mann in Zadar. Für die Fahrten bleibt ihm nur noch Doras Gedächtnis.';
 write('end'+Number(save),true);el('movie',`<section class="finish"><div class="eyebrow">Gavans letzter Gast &nbsp; · &nbsp; Ende</div><h2>${title}</h2><p>${detail}</p><p>${keep}</p><div class="actions">${opt('homeAgain','Hauptmenü')}${opt('returnDoor','Zurück zur Schwelle')}</div><p class="endcredit">FG ARKADA &nbsp; · &nbsp; Ein Abenteuer mit Jakov Soldo</p></section>`);
 $on('homeAgain',menu);$on('returnDoor',()=>{loadGame(read('auto'));$('eye').click()})
}

