/* Der Epilog. Bis Tagesanbruch sitzt Vuk an Katas Tisch, dann verstummt das Radio.
   f.gerettet: wie es an der Schwelle ausging. f.epi: 1 am Morgen, 2 nach der Abfahrt.
   Ab f.epi ist wieder ein Raum da, in dem gespeichert wird. */
const stell=(...wer)=>{for(const [k,x,y,g=1,r=1] of wer){roomActors[k]?.remove();delete roomActors[k];if(x)dress(k,x,y,g,r)}};
async function ending(save){
 saveGame('schwelle');
 sound(save?'clasp':'bolt');cleanUI();
 /* Zum Greifen braucht Jakov beide Hände. Die Bronze fällt immer, das Buch nur, wenn oben
    niemand das Führungsseil hält. */
 if(save){
  f.versenkt=!f.traded&&!seadDa();
  if(f.traded)await say('Niko. Hier.','0|Ich mache die Hand auf. Die Bronze schlägt einmal an den Sims. Danach höre ich nichts mehr von ihr.');
  else if(f.versenkt)await say('Niko. Hier.','0|Ich mache beide Hände auf. Die Bronze schlägt einmal an den Sims, das rote Buch gar nicht.','0|Unten ist es so weit bis zum Wasser, dass man nichts hört.');
  else await say('Niko. Hier.','0|Das Führungsseil schlägt neben mir an den Fels und bleibt straff.','g|Ich halte!','0|Ich hake den Arm ein, das Buch klemmt dazwischen. Nur die Bronze fällt. Sie schlägt einmal an den Sims.');
  await say('n|Wenn du die loslässt, fällst du mit.','Dora?','d|Ihr Jackett ist bei mir. Ob Sie drinbleiben, liegt ganz bei Ihrem Schneider.','Das ist einer aus Travnik.');sound('rope');
 }else{
  await say('0|Ich lege die Bronze in die Mulde. Sie sitzt. Von innen bekommt sie keiner mehr heraus.','Den Riegel hat ein Schmied vor fünf Jahrhunderten mit kleinen Blättern verziert.','n|Kleiner …');sound('lock');await wait(670);await say('Ich habe jedes einzelne davon unter der Hand gespürt.');
 }
 await montage([clip('ruin','rope','Die letzte Fahrt',save?`Dora steigt als Sechste aus. Der Korb fährt noch einmal. Oben zählt Ester zwei Männer, ${f.traded||f.versenkt?'vier':'drei'} leere Hände und einen Ärmel, der nur noch am Futter hängt.`:'Dora steigt als Sechste aus. Jakov kommt allein nach. Die Männer lassen den Korb noch zweimal hinunter.',4800),clip('kitchen','door','Roško Polje   ·   Vor Tagesanbruch',(f.route==='post'?'Im Siebzehner dauert der Weg vier Stunden. Radović war vor ihnen da und hat den Tisch':'In Radovićs Wagen dauert der Weg drei Stunden. Er hat den Tisch')+' in Katas Gaststube beschlagnahmt. Für den Kaffee hat er den vollen Preis bezahlt.',4100)]);
 place('kitchen',46,1);fit(roomActors.j,476,424);stell(['d',590,408,.94,-1],['u',533,298,1.02,1],...(save?[['n',767,353,1.02,-1]]:[]));
 if(save)await say('n|Hast du ihm schon erzählt, wer dir damals das Studium bezahlt hat?',f.cow?'u|Das hat Ihre Mutter zu Protokoll gegeben. Bis auf den Namen der Kuh.':'u|Das hat Ihre Mutter zu Protokoll gegeben. Sie hatte sogar noch die Postkarten.','Mein Bruder hat das Seil mit seinem Messer durchgeschnitten. Frau Winter war dabei.','n|Und dafür hast du mich da herausgeholt?',f.frage===2?'Du hast gesagt, da ist nicht mehr viel zu tragen. Es ging.':'Damit du deinen Teil selbst erzählst.',...(f.notiert?['u|Dazu kommen wir. Vorher noch etwas. Ein Korporal sucht in ganz Imotski ein Pferd namens Soldo.','Es ist untauglich.']:[]));
 else await say('0|Meine Mutter steht am Herd. Ich gehe zuerst zu ihr.','Niko war draußen. Ich habe die Tür zugemacht.','0|Sie stellt die Kanne ab und dreht den Henkel nach rechts.','m|Hat er noch etwas gesagt?','Kleiner.','0|Sie nickt. Dann gießt sie dem Hauptmann ein.','u|Meine Männer suchen am unteren Ufer. Was war das Letzte, das Sie von ihm gesehen haben?','Die Hand. An der Schwelle.','u|Und dann haben Sie die Tür zugemacht.','Ich habe sie auch verriegelt. Das fehlt auf Ihrem Blatt.','m|Lass ihn schreiben, Jakove.');
 if(f.route==='vuk')await say('u|Der Mann aus der Pension hat meinen Kollegen bis zum Geldgeber in Zadar geführt. Zum ersten Mal haben wir seinen richtigen Namen.','Was ist mit der Seite, die wir Ihnen gegeben haben?','u|Der Bote hat sie über einer Kerze verbrannt. Mein Kollege hat ihm sogar Feuer gegeben.');
 else await say('u|Der Bote ist uns entwischt. In der Spedition fehlen sogar die Kohlen im Ofen.','e|Ibro hat vorhin angerufen. Seine Frau musste ein Stück Kofferfutter ausbessern.','u|Wie lange hatte er das Gespräch bestellt?','e|Drei Minuten. Den Rest hat er über seinen Sohn gesprochen.');
 if(f.traded||f.versenkt)await say(f.traded?'Das Original habe ich Veit gegeben.':'Das Original liegt im See.','d|Hauptmann, wie viele Seiten haben Sie noch in diesem Heft?','u|Elf.','d|Das reicht für November. Ich fange mit den Kennzeichen an.',...(f.seite?['e|Den Dritten können Sie auslassen. Den habe ich.']:[]));
 else await say('Hier ist Doras Original. Bitte quittieren Sie ihr den Empfang.','d|Mit Datum, Herr Hauptmann. Auch wenn Sie im Augenblick noch nicht wissen, welcher Tag heute ist.');
 if(f.stiftdrin)await say('Ihr Knopf, Frau Winter. Er wurde nicht gebraucht.','d|Behalten Sie ihn. Dann haben Sie wieder etwas, das Sie mir schulden.');
 wipe();scenePic('kitchen');s.x=45;dress('j',432,372,1,1);dress('e',550,368,.94,-1);
 await say('0|Nebenan schlafen sie noch.',f.apology==='ester'?'e|Deine Berichtigung habe ich noch. Ich habe sie ein wenig gekürzt.':f.apology==='press'?'e|Die Redaktion bekommt morgen noch einen Brief von mir.':'e|Für die nächste Ausgabe der Zeitschrift habe ich schon einen Titel.','Wie viel von mir ist übrig?','e|„Der Mann am Roten See.“','Und wer hat das Bild gemacht?','e|Das steht diesmal direkt darunter.');
 await say('e|Und die Bronze?',...(save?['Im See.','e|Ich habe sie auf vier Platten. Von allen Seiten.']:['Steckt in der Tür. Sie hält sie zu.','0|Sie fragt nicht weiter.']));
 await say('e|Übrigens, damals in dieser Küche hat Dora gefragt, ob du immer so tust, als würdest du schlafen.','Und was hast du geantwortet?','e|„Nur, wenn er bleiben möchte.“');
 f.epi=1;f.gerettet=save;drop('ledger','hook','hand','fixedHand','button','veitstift','kante','line');
 place('kitchen',57,1);stell(['k']);S.scene('morgen');
 await say('0|Gegen sieben. Auf der Fensterbank spielt das Radio.');
 sound('ansage');await wait(1240);S.stop();S.scene('morgen-still');
 await say('0|Eine Stimme setzt zu einer Ansage an. Dann kommt nichts mehr. Es rauscht nicht einmal.','m|Jetzt ist er kaputt.','u|Das ist keine Störung.','0|Kata hat für alle gedeckt. Keiner setzt sich.');
 wipe();sound('telefon');
 await say('0|Kurz vor acht läutet das Telefon. Vuk hebt ab.','a|Sarajevo für Roško Polje. Die Leitung ist für Gespräche gesperrt. Ich halte sie, solange es geht.','a|Aufgeschrieben wird das nicht.','u|Für Sie, gnädige Frau.');
 stell(['m',418,318,.88,1],['e',498,256,.94,-1],['u',668,330,1.02,-1]);
 await say('r|Ester? Habt ihr ihn?','e|Alle sechs. David sucht gerade seinen Schuh.','r|Gut. Hier hat es in Rajlovac gekracht. Seitdem fahren Lastwagen, und keiner weiß, wohin.','e|Mach zu, Rahela. Geh nach Hause.','r|Ich habe aufgemacht wie immer. Nachher kommt einer wegen Fach neun.',
  'r|Deine Mutter war am Donnerstag hier. Sie hat sich zwei Stühle geliehen.','r|Soll ich ihr etwas sagen?','e|Sag ihr … Nein. Das sage ich ihr selbst.','r|Dann beeil dich. Fach elf ist noch frei.','e|Dann nehme ich es.');
 sound('auflegen');stell(['k',576,262,.98,-1]);
 await say('0|Sie legt auf. In der Tür steht David, einen Schuh in der Hand.','k|Was ist mit Belgrad?','u|Bomben.','k|Und Sarajevo?','0|Niemand antwortet ihm.');
 place('kitchen',57,1);
 await say(save?'u|Ich muss nach Mostar. In zehn Minuten. Neben Ihrem Bruder ist ein Platz.':'u|Ich muss nach Mostar. In zehn Minuten. Im Wagen ist ein Platz.','d|In Split ist ein Zimmer bezahlt.','m|Die Kammer ist gemacht.','0|Ester legt die graue Passhülle auf den Tisch. Sie ist leer.');
 note('6. April. Seit sieben ist das Radio still. In Belgrad fallen Bomben, und in Rajlovac hat es auch gekracht. Drei Leute haben Ester einen Platz angeboten.')
}
function morning(){
 if(f.epi>1){
  hot('tuer','Offene Tür',0,0,0,0,0,'Schließen',async()=>{await say('m|Lass sie offen, Jakove.');await finale()},'Auf dem Hof zwei Reifenspuren. Es ist längst hell.');
  npc('m',()=>say('0|Sie sieht an mir vorbei zur Tür.'),'Sie hat die Hände in der Schürze. Der Tisch ist noch gedeckt.');return
 }
 npc('e',()=>talk('e','epilog.e','',()=>[
  ['kammer','Bleib hier bei meiner Mutter.',()=>say('e|Dann lügt deine Mutter jeden Tag. Und jeder, der hier Milch holt. Wenn sich einer verspricht, holen sie deine Mutter mit.','m|Das ist mein Haus.','e|Ja.')],
  ['split','Komm mit uns nach Split.',()=>say('e|Und am Freitag sitzt sie vor neun Stühlen.','Wir holen sie nach.','e|Wer?')],
  ['brauchst','Was brauchst du?',farewell]
 ],{gehen:'Ich weiß nicht, was ich sagen soll.'}),'Sie sieht keinen an. Eine Hand liegt neben der Hülle, nicht darauf.');
 hot('huelle','Graue Passhülle',0,0,0,0,0,'Anfassen',()=>say('Ich lasse sie liegen. Sie gehört ihr.'),'Grauer Stoff, grünes Garn. Die siebte von sechs.');
 npc('u',()=>say('u|Zehn Minuten, Herr Soldo. Danach fahre ich, ohne nachzusehen, wer hinten sitzt.'),'Den Mantel hat er schon an. Die Uhr mit dem Sprung geht noch.');
 npc('d',()=>say('d|Bezahlt bis Ende April. Mehr kann ich ihr nicht anbieten.'),'Sie sitzt so gerade wie hinter ihrem Pult. Unter den Fingernägeln hat sie noch Erde.');
 npc('m',()=>say('m|Frisch bezogen. Ich habe die gute Decke genommen.'),'Sie hat für alle gedeckt. Auch für die, die nicht bleiben.');
 npc('k',()=>say('k|Er war unter der Bank. Hinein komme ich noch nicht.'),'Der Knöchel ist blau. Den Schuh hält er fest, als würde er gleich gebraucht.');
 if(f.gerettet)npc('n',()=>say('n|Ich kann rutschen.'),'Auf dem Handrücken hat er noch Kalk vom Felsen.')
}
async function farewell(){
 await say('e|Jemanden, der die sechs nach Split bringt. Der ihre Namen richtig schreibt. Und der am Hafen wartet, auch wenn keiner kommt.','Und du?','e|Ich fahre nach Hause. Am Freitag stehen da neun Stühle, und meine Mutter glaubt, das reicht.','Kommt sie mit?','e|Das weiß ich nicht.','Ich möchte, dass du mitkommst.','e|Ich weiß. Das war nicht die Frage.');
 await say('k|Ich komme mit.','e|Nein.','k|Sie ist auch meine Tante.','e|Du hast fünf Leute nach Split zu bringen. Das war abgemacht.','k|Das war vor dem Radio.','e|Ja.','k|Ich habe auf sie aufgepasst. Nicht umgekehrt.','e|Ich weiß. Deshalb.');
 take('huelle');take('platte');applyChanges();
 await say('0|Sie steckt eine Glasplatte in schwarzem Papier in die Passhülle und hält sie mir hin.','e|Nummer drei. Entwickle sie erst, wenn ich dabei bin.','Und wenn du nicht kommst?','e|Dann ist sie noch da.','e|Schreib an Rahela. Fach elf.',...(f.october===1?['e|Und Jakov. Nicht überlegen. Schreiben.']:[]),'e|Kedate en buena ora.');
 note('Die sechs nach Split bringen. Ihre Namen richtig schreiben. Am Hafen warten, auch wenn keiner kommt. An Rahela schreiben, Fach elf.');
 f.epi=2;sound('truck');place('kitchen',57,1);
 await say('0|Der Wagen fährt ab. Kalte Luft zieht herein.');
 return ENDE
}
/* Schlusstafeln. Sie blättern nur auf Antippen und haben keine Musik.
   Bild: ein Raum oder Blatt hinter dem Text, ohne Bild bleibt es dunkel. */
function tafeln(seiten){
 mode='film';cleanUI();S.stop();stage.classList.add('film');
 return new Promise(fertig=>{
  let nr=-1,zuletzt=-1e9;
  const weiter=()=>{
   if(performance.now()-zuletzt<350)return;zuletzt=performance.now();
   const t=seiten[++nr];
   if(!t){skipMovie=nextFrame=$('movie').onclick=null;stage.classList.remove('film');mode='busy';return fertig()}
   sound('page');scenePic(t.bild||'huelle');if(!t.bild)el('fehlt');if(t.linien)el('changes',landkarte(t.linien,t.orte));
   el('movie',`<section class="tafel ${t.art||'dunkel'}">${t.text}</section><button id="skip" class="skip">Weiter &nbsp; ›</button>`);
   $('skip').onclick=e=>{e.stopPropagation();weiter()};wipe()
  };
  nextFrame=skipMovie=$('movie').onclick=weiter;weiter()
 })
}
async function finale(){
 const save=f.gerettet,p=(...t)=>t.map(x=>`<p>${x}</p>`).join('');
 const detail=save?'Unter Bewachung isst Niko seine erste Scheibe Brot. Die zweite schiebt er seinem Bruder hin.':'Kata legt die Brotkante neben Nikos Teller. Beim Abräumen lässt sie den Teller stehen.';
 const keep=f.versenkt?f.route==='post'?'Doras Fahrtenbuch liegt im See. In Mostar trennt Ibro die Naht um den letzten Durchschlag auf.':'Doras Fahrtenbuch liegt im See. Was noch davon übrig ist, hat sie Radović in sein Heft diktiert.':!f.traded&&f.route==='post'?'Doras Fahrtenbuch liegt beim Hauptmann. Eine Seite davon reist in Ibros Koffer weiter.':!f.traded?'Radović hat das Fahrtenbuch und den Namen des Geldgebers aus Zadar.':f.route==='post'?'Veit fährt mit dem Buch davon. In Mostar trennt Ibro die Naht um den letzten Durchschlag auf.':'Radović kennt den Mann in Zadar. Für die Fahrten bleibt ihm nur noch Doras Gedächtnis'+(f.seite?' und eine Fotografie vom dritten November.':'.');
 write('end'+Number(save),true);
 await tafeln([
  {bild:'kitchen-offen',art:'links',text:`<h2>${save?'Ein Platz am Tisch':'Die zweite Hälfte'}</h2>${p(detail,keep)}`},
  {bild:'karte',art:'unten',linien:[['polje-split'],['polje-mostar']],orte:['polje','split','mostar'],text:p('Die eine führt nach Split. Die andere hört in Mostar auf. Weiter hat Jakov sie nicht einzeichnen können.')},
  {text:p(`Nacht zum 7. April 1941. ${f.route==='post'?'Ibro fährt Wagen 17':'Ein Fahrer Radovićs bringt sie'} ohne Licht nach Split.`,'Im Frachtbrief stehen sechs Namen. Jakov hat sie zweimal nachgelesen.')},
  {text:p('Zimmer sieben blieb bezahlt. Der Schlüssel hing am Brett.')},
  {text:p('Freitag, 11. April 1941. Jakov schreibt den ersten Brief an Fach elf.','Ob die Post noch fährt, weiß der Beamte nicht. Er nimmt den Brief trotzdem.')},
  {text:p('Am 12. und 13. April 1941 fielen Bomben auf Sarajevo. Es waren die ersten beiden Tage von Pessach. Am 15. April kamen die deutschen Truppen.','In der Stadt lebten rund zehntausend Jüdinnen und Juden. Die meisten wurden ermordet.')},
  {text:p('Split wurde im selben Monat italienisch besetzt. Bis zum Sommer suchten dort rund achttausend Menschen Zuflucht, viele von ihnen jüdisch. Die italienischen Befehlshaber weigerten sich, sie auszuliefern.','Im September 1943 kamen deutsche Truppen auch nach Split.')},
  {text:p('Die Haggada von Sarajevo überstand den Krieg. Ihre Rettung wird dem Direktor Jozo Petrović und dem Kustos Derviš Korkut zugeschrieben. Erzählt wird sie in mehreren Fassungen.','Von den Figuren dieses Spiels war keine dabei.')},
  {text:p('Jakov schrieb noch viele Briefe an Fach elf. Keiner kam zurück.')}
 ]);
 mode='end';write('auto',read('schwelle'));scenePic('huelle');
 // Die Aufschrift steht auf dem gemalten Etikett. Fehlt das Bild, hat sie ihr eigenes Papier.
 const aufschrift='<p>Glasplatte Nr. 3<br>Ester Altarac<br>Aufnahme J. Soldo<br>Nicht entwickelt</p>',gemalt=gibt('huelle');
 el('movie',`<section class="tafel etikett${gemalt?' gemalt':''}">${gemalt?'':aufschrift}</section>`);if(gemalt)el('changes',`<div class="aufschrift">${aufschrift}</div>`);wipe();
 const hier=$('movie').firstElementChild;
 setTimeout(()=>{if(hier.isConnected)sound('pfiffe')},1700);
 setTimeout(()=>{
  if(!hier.isConnected)return;
  hier.insertAdjacentHTML('beforeend',`<div class="actions">${opt('homeAgain','Hauptmenü')}${opt('returnDoor','Zurück zur Schwelle')}</div><p class="endcredit">FG ARKADA &nbsp; · &nbsp; Ein Abenteuer mit Jakov Soldo</p>`);
  $on('homeAgain',menu);$on('returnDoor',()=>{loadGame(read('schwelle'));$('eye').click()})
 },5600)
}
