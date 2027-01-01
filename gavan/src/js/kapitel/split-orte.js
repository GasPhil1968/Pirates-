/* Split, zweiter Teil: das Café mit Vuks Mann, der Weg des Boten über die Riva und die
   Fahrt ohne Licht. Zu zweit ist Ester überall dabei. Allein sitzt sie als
   Straßenfotografin vor dem Café und grüßt nicht. Dann reden ihre Bilder im Schaukasten
   und Kreidestriche an den Laternen. */
'use strict';
const esterDa=()=>!f.allein||!!f.route;

/* Was gerade im Schaukasten hängt. Jedes Bild zeigt auf den nächsten Schritt. */
const schaukasten=()=>!f.clean?'Sechs Laken auf einem Ladentisch, alle noch mit Banderole. Aufgenommen durch das Fenster einer Wäscherei.'
 :!f.mirror?'Die Rezeption der Pension, von der Tür aus. Im Spiegel ein Stück Gardine. Darunter ein Paar Schuhe.'
 :!f.offer?'Ein Mann, der am Kai Zeitung liest. Man sieht ein Uhrglas mit einem Sprung. Die Zeitung steht auf dem Kopf.'
 :!f.cafe?'Zwei Herren an einem Tisch, zwei Zeitungen. Eine liegt flach. Die andere hat einen Bauch.'
 :!got('mail')&&!f.route?'Ein Koffergriff, sehr nah. Am Anhänger löst sich die obere Lage.'
 :!f.schatten?'Die Riva von oben, am frühen Morgen. An drei Laternen ein heller Strich, immer auf der Seite, die man vom Wasser nicht sieht.'
 :'Ein Herr in der Kirchentür, grauer Mantel, sehr gute Handschuhe. Auf der Mappe steht dieselbe Adresse wie auf dem Stempel aus Zadar.';
function cafe(){
 hot('kai','Zurück zum Kai',0,0,0,0,0,'Gehen',()=>go('quay',40,-1),'Der Dampfer hat Verspätung. Darüber reden hier alle, auch die, die nirgends hinwollen.');
 hot('staender','Zeitungsständer',0,0,0,0,0,'Anfassen',()=>say('„Der Pakt gilt.“ „Der Pakt gilt nicht.“ Die beiden Zeitungen hängen nebeneinander.',...je(['e|Welche ist von heute?','Beide.'],['Beide sind von heute.'])),'Jede Zeitung klemmt hinter einer Leiste, damit sie niemand mitnimmt. Die beiden Herren haben ihre eigenen dabei.');
 hot('kasten','Schaukasten',0,0,0,0,0,'Ansehen',()=>f.allein?say(schaukasten(),'In der Ecke ein kleiner Kreidestrich. So unterschreibt sie sonst nie.'):say('Matrosen, ein Brautpaar und ein Hund mit Hut.','e|Der Hund hat als Einziger stillgehalten.'),()=>f.allein?'„Straßenphotographie. Heute geknipst, morgen gerahmt.“ Oben hängt ein Abzug, der noch feucht ist.':'„Straßenphotographie. Heute geknipst, morgen gerahmt.“');
 if(!f.cafe)hot('platz','Freier Tisch',0,0,0,0,0,'Hinsetzen',()=>f.offer?zweiZeitungen():say('Ich weiß noch nicht, auf wen ich hier warten würde.'),'Ein Stuhl mit dem Rücken zum Wasser. Von dort sieht man jeden Tisch.');
 npc('y',()=>say(...f.cafe?['y|Die Kleinanzeigen sind heute sehr schwer.','Haben Sie etwas gefunden?','y|Ich lese nur. Gekauft wird woanders.']:f.offer?['y|Hier ist besetzt.','Der Stuhl ist leer.','y|Der Stuhl schon.']:['y|Hier ist besetzt. Da drüben auch. Ich warte auf niemanden.']),()=>f.offer?'Vor ihm steht der dritte Kaffee. Den ersten beiden ist die Untertasse ausgegangen.':'Ein Mann mit einer Zeitung. Er blättert nie um.');
 if(roomActors.c)npc('c',()=>say('c|Man kennt sich?','Ich glaube nicht.','c|Dann hat man sich gewiss verwechselt.'),'Gebügelte Hose, ein Hut, der eine Nummer zu schön ist. Die Zeitung vor ihm ist dicker als die Nachrichten.');
 if(roomActors.e)npc('e',async()=>{
  if(!f.allein)return say(f.offer&&!f.cafe?'e|Setz dich. Und schau nicht hin. Schau auf das, was sie in der Hand haben.':'e|Ein Kaffee kostet hier so viel wie in Wien. Nur sitzt man näher am Dampfer.');
  return say(...[['e|Ein Bild, der Herr? Zwölf Dinar. Morgen ist es fertig.','Ich lächle nicht auf Bildern.','e|Das macht nichts. Ich knipse auch Möbel.','e|Die fertigen hängen drüben im Kasten. Es lohnt sich, hinzusehen.'],['e|Der Herr kommt wieder. Dann hat er sich die Bilder angesehen.']][s.asked['cafe.e']?1:0]),s.asked['cafe.e']=true
 },()=>f.allein?'Ester. Sie hat eine Kamera, feste Preise und keinen Blick für mich übrig.':'Ester bestellt nichts. Sie sieht den Kellner an, als müsste er sich erst bewerben.')
}
/* Der Bote bezahlt Vuks Mann, damit der ihm Doras Brief aus dem Fach holt. */
async function zweiZeitungen(){
 Musik.still();
 const erst=!f.zusehen;f.zusehen=true;
 if(erst)await say('0|Am Nebentisch sitzen zwei Herren. Sie kennen sich nicht, und das sehr sorgfältig.','y|Ist hier noch frei?','c|Man sitzt ja schon.');
 await say('0|Der mit dem schönen Hut legt seine Zeitung ab. Der Tisch wackelt.','0|Der andere legt seine daneben. Der Tisch wackelt nicht.','c|Man liest ja überall dasselbe.','y|Am Samstag steht wenigstens das Wetter drin.','0|Der Bote steht auf, nimmt eine Zeitung und klemmt sie unter den Arm. Sie knickt sofort ab.');
 const a=await ask(f.allein?'0':'e',f.allein?'Zwei Zeitungen, und jeder hat jetzt die vom anderen.':'Was hast du gesehen?','Sie haben nur ihre Zeitungen verwechselt.','Vuks Mann hat dem Boten etwas gegeben.','Der Bote hat Vuks Mann etwas gegeben.');
 if(a<2){
  await say(...a?je(['e|Dann wäre seine jetzt die schwere.'],['Dann wäre seine jetzt die schwere. Sie ist aber abgeknickt.']):je(['e|Beide im selben Augenblick? So höflich ist man hier nicht.'],['Beide im selben Augenblick? So höflich ist man hier nicht.']),'0|Der Bote kommt zurück. Er hat seinen Schirm vergessen. Die Zeitungen liegen wieder nebeneinander.','y|Man verwechselt das so leicht.');
  return
 }
 f.cafe=true;sound('found');
 note('Der Bote hat Vuks Mann bezahlt, in einer Zeitung. Dafür soll der ihm Doras Brief aus dem vierten Fach holen. Wer bezahlt hat, kommt auch abholen.');
 await say('Die schwere Zeitung ist liegen geblieben. Gegangen ist er mit der leichten.',...je(['e|Wofür bezahlt man einen Mann, der drei Kaffee trinkt?'],['Wofür bezahlt man einen Mann, der drei Kaffee trinkt?']),'0|Vuks Mann faltet die Zeitung auf. Er zählt mit dem Daumen.','y|Für ein Fach in einer Pension. Nummer vier. Das wäre viel Geld für einen Kellner.','y|Ich melde das. Abzüglich Kaffee.');
 wipe();roomActors.c?.remove();delete roomActors.c;place(s.room,s.x,s.dir,true)
}

/* Der Weg des Boten. f.spur zählt die Stationen: 0 Schaufenster, 1 Anlegestelle,
   2 Schuhputzer, 3 Kirchentür. Wer falsch steht, sieht den Boten auf einer Bank sitzen
   und darf dieselbe Ecke noch einmal versuchen. */
const spur=()=>f.spur||0;
const hinweis=()=>[
 je('e|Er sieht in die Scheibe. Nicht auf die Hüte.','Er sieht in die Scheibe. Nicht auf die Hüte. Im Glas sieht man alles, was hinter einem steht.'),
 je('e|Er zählt die Leute, die vom Steg kommen. Er sucht einen, der nicht weitergeht.','Er zählt die Leute, die vom Steg kommen. Er sucht einen, der nicht weitergeht.'),
 je('e|Er sitzt. Wer jetzt auch stehen bleibt, hat es auf ihn abgesehen.','Er sitzt. Wer jetzt auch stehen bleibt, hat es auf ihn abgesehen.'),
 je('e|Dich erkennt er inzwischen. Eine Frau mit Kopftuch hält hier keiner auf.','Er hält die Tür auf und wartet, wer nach ihm hineinwill. An der Säule ist ein frischer Kreidestrich.')
][spur()];
async function erwischt(...zeilen){
 f.fehltritte=(f.fehltritte||0)+1;
 await say(...zeilen,'0|Der Bote geht zur nächsten Bank. Er setzt sich und legt die Hände auf die Knie.','c|Man hat ja Zeit.',hinweis(),'0|Nach einer Weile steht er auf und geht noch einmal an dieselbe Stelle.')
}
async function weiterAuf(n,raum,x,...zeilen){
 f.spur=n;sound('cloth');await say(...zeilen);
 if(raum)return go(raum,x,1);
 place(s.room,s.x,s.dir,true)
}
async function folgen(){
 if(spur()>1)return go('riva2',50,1);
 if(!f.spurAuf){f.spurAuf=true;await say('0|Vuks Mann kommt aus der Pension und gibt dem Boten einen dicken Umschlag. Der Bote wiegt ihn in der Hand, schiebt ihn in den Mantel und geht los. Nicht schnell.','Jetzt will ich wissen, wem er ihn bringt.',...je(['e|Dann bleib hinter ihm. Aber nicht dort, wo man hinter jemandem bleibt.'],['Hinter ihm bleiben. Aber nicht dort, wo man hinter jemandem bleibt.']));note('Der Bote trägt den falschen Brief über die Riva. Wir müssen wissen, wem er ihn gibt, und er darf uns nicht sehen.')}
 return go('riva1',58,-1)
}
function riva(){
 const eins=s.room==='riva1',n=spur();
 hot('zurueck','Zurück zur Pension',0,0,0,0,0,'Gehen',()=>go('quay',40,-1),'Dort hinten hängt das goldene Bett.');
 if(eins){
  hot('stand','Zeitungsstand',0,0,0,0,0,'Dahinterstellen',()=>n?erwischt('Hier war ich eben schon. Er auch.'):weiterAuf(1,'',0,'Von hier sehe ich ihn schräg von der Seite. Im Glas steht nur der Stand.','0|Der Bote rückt seinen Hut zurecht. Dann geht er zur Anlegestelle.',...je(['e|Den Hut hat ihm ein anderer bezahlt.'],[])),'Ein Kiosk mit Zeitungen bis zum Dach. Er steht schräg hinter dem Schaufenster.');
  hot('laterne','Laterne',0,0,0,0,0,'Dahinterstellen',()=>{
   if(f.allein&&!s.asked['kreide'+n]){s.asked['kreide'+n]=true;return say(n?'Ein Kreidestrich. Darunter viele kleine Striche nebeneinander, die alle in dieselbe Richtung laufen.':'Ein Kreidestrich. Darunter ein Viereck mit Zeilen darin. Wie eine Zeitung.')}
   return erwischt('Die Laterne ist schmaler als ich.')
  },()=>f.allein?'Gusseisen. Auf der Seite, die man vom Wasser nicht sieht, ist etwas mit Kreide gezeichnet.':'Gusseisen, eine Handbreit dick.');
  hot('palme','Palme',0,0,0,0,0,'Dahinterstellen',()=>erwischt('Hinter einer Palme steht in jedem Film einer. Das weiß er auch.'),'Ein dicker Stamm mit einem Steinrand. Dahinter passt höchstens ein halber Mann.');
  if(n)hot('leute','Aussteigende',0,0,0,0,0,'Mitgehen',()=>weiterAuf(2,'riva2',58,'0|Zwanzig Leute mit Körben und einem Huhn. Ich gehe in der Mitte und trage einen Korb, der mir nicht gehört.',...je(['e|Das Huhn mag dich.'],['Die Frau neben mir bedankt sich für das Tragen.'])),'Das Boot von den Inseln. Alle wollen gleichzeitig herunter.');
  else hot('leute','Anlegestelle',0,0,0,0,0,'Gehen',()=>erwischt('Ich gehe an ihm vorbei. Im Schaufenster gehe ich ein zweites Mal an ihm vorbei.'),'Das Boot von den Inseln legt gerade an.')
 }else{
  hot('bank','Bank',0,0,0,0,0,'Hinsetzen',()=>erwischt('Die Bank steht genau gegenüber. Wir sitzen uns gegenüber wie im Zug.'),'Frisch gestrichen. Man riecht es, bevor man es sieht.');
  hot('saeule','Anschlagsäule',0,0,0,0,0,'Hinstellen',()=>{
   if(n<3)return erwischt('Ich lese ein Plakat. Dann lese ich es noch einmal. So lange liest keiner ein Plakat.');
   if(!f.allein)return erwischt('Er wartet, bis ich mit dem Plakat fertig bin. Es ist ein kurzes Plakat.');
   return inDerKirche()
  },()=>f.allein&&n>2?'Unten ein Kreidestrich, noch ganz frisch. Daneben zwei Fußspitzen, mit Kreide umrandet. Meine Größe.':'„Großes Osterkonzert.“ Darüber klebt schräg ein Aufruf zur Ruhe.');
  if(n<3)hot('weiter','An ihm vorbei',0,0,0,0,0,'Weitergehen',()=>weiterAuf(3,'',0,'0|Der Schuhputzer kommt mit frischem Wasser vom Brunnen. Bis er bei ihm ist, bin ich vorbei.','c|Beide Schuhe. Man will ja nicht auffallen.','Wer vor ihm ist, verfolgt ihn nicht.','0|Zehn Minuten später kommt er mit zwei glänzenden Schuhen an mir vorbei. Zur Kirche.'),'Der Kai geht hinter dem Schuhputzer einfach weiter.');
  hot('tuer','Kirchentür',0,0,0,0,0,'Hineingehen',()=>n<3?erwischt('Um diese Zeit will nur einer in die Kirche. Und der lässt sich gerade die Schuhe putzen.'):erwischt('0|Er hält mir die Tür auf.','c|Man geht doch hinein?','Ich … habe den Hut vergessen.','c|Den nimmt man ab.'),()=>n<3?'Ein Seiteneingang mit zwei Stufen. Die Tür steht einen Spalt offen.':'Der Bote steht auf der Stufe und hält die Tür auf. Er hat Zeit.')
 }
 npc('c',()=>erwischt('c|Man verwechselt mich oft.'),()=>['Er betrachtet seinen Hut im Schaufenster. Sehr lange, auch für so einen Hut.','Er steht am Steg und zählt mit den Lippen mit.','Er sitzt auf dem Stuhl des Schuhputzers und sieht die Riva hinauf. Der Umschlag beult ihm den Mantel aus.','Er hält die Tür auf und sieht jedem ins Gesicht.'][n]);
 if(roomActors.e)npc('e',()=>n>2?inDerKirche():say(hinweis()),'Sie hat die Kamera unter dem Mantel. Man sieht nur, dass sie friert.')
}
async function inDerKirche(){
 Musik.still();
 if(f.allein)await say('Hier steht man genau richtig. Von der Stufe aus sieht er nur die Säule.','0|Eine Frau mit Kopftuch geht hinein. Der Bote hält ihr die Tür auf und sieht weg.','0|Vier Minuten. Ich zähle sie an der Glocke.','0|Sie kommt wieder heraus und geht an mir vorbei, ohne den Schritt zu ändern. An der Säule ist jetzt ein zweiter Strich.','Sie hat ihn.');
 else await say('0|Ester zieht das Tuch aus der Tasche und bindet es unter dem Kinn fest.','Was machst du da drinnen?','e|Ich zünde eine Kerze an.','Für wen?','e|Für die Belichtung.','0|Der Bote hält ihr die Tür auf. Vier Minuten. Ich zähle sie an der Glocke.','e|Er hat den Umschlag neben das Weihwasser gelegt. Ein Herr hat ihn genommen. Grauer Mantel, sehr gute Handschuhe.','Kennst du ihn?','e|Seine Mappe kenne ich. Da steht die Adresse drauf, die in Zadar auf jedem Stempel steht.','Und der Umschlag?','e|Er hat ihn aufgemacht. Sechs Fahrkarten und ein goldenes Bett. Dann hat er sehr leise geflucht. Auf Italienisch.');
 f.schatten=true;sound('found');
 note('Der Bote hat den falschen Brief in der Kirche übergeben, an den Herrn mit dem Kontor in Zadar. Ester hat ihn auf einer Platte. Er weiß jetzt, dass der Umschlag falsch war.');
 await say(...je(['Dann weiß er jetzt, dass es ein falscher war.','e|Ja. Und er will den richtigen.'],['Im Umschlag waren sechs Fahrkarten. Das hat er inzwischen gemerkt. Jetzt will er den richtigen.']));
 await say(`0|Der Bote steht noch auf der Stufe. ${f.allein?'Ein':'Der'} Herr im grauen Mantel geht an ihm vorbei, ohne zu bezahlen.`,'c|Man hat zwei Kinder zu Hause.','0|Er sagt es zur Tür.');
 return go('quay',50,-1)
}

/* Montag, 31. März, kurz vor Mitternacht. Der Weg hängt daran, wer den Durchschlag hat. */
const kurven={
 straße:[['Karren links.',1,'karren'],['Steine. Rechts.',-1,'steine'],['Links ist der Hang heruntergekommen.',1,'steine'],['Rechts fehlt ein Stück Straße.',-1,'schranke'],['Noch ein Karren. Rechts.',-1,'karren']],
 feldweg:[['Mauer rechts.',-1,'steine'],['Links ein Gatter. Es ist zu.',1,'schranke'],['Rechts steht ein Esel mit Wagen.',-1,'karren'],['Steine links.',1,'steine']]
};
async function nachtfahrt(){
 const ibro=f.route==='post',rufer=f.allein?ibro?'g':'y':'e',flucht=()=>ibro?['Ibro: „Das war die Stoßstange. Die war neu. Im Herbst.“','Ibro: „Jakove, das Lenkrad ist rund, damit man es dreht.“'][Math.floor(Math.random()*2)]:rufer==='y'?'Der Wagen steht. Vuks Mann zählt leise bis zehn.':'Der Wagen steht. Ester: „Noch einmal. Die Kurve läuft nicht weg.“';
 wipe();mode='busy';scenePic('strasse');S.scene('strasse');Musik.still();
 note('31. März, kurz vor Mitternacht. '+(ibro?'Ibro fährt uns selbst nach Roško Polje, im Siebzehner und ohne Licht.':'Vuks Mann bringt uns nach Roško Polje, bis zur Sperre mit Papieren und danach ohne Licht.'));
 if(ibro){
  await say('0|Montag, kurz vor Mitternacht. Der Siebzehner steht hinter der Fischhalle, und vorn brennt nichts.','p|Steig ein. Nein, da. Du fährst.','Ich?','p|Ich sehe nachts nur noch Preise. Und einer muss aufs Trittbrett und sagen, was kommt.',
   ...je(['e|Ich stehe schon.'],['g|Ich stehe schon. Weiß ich alles, die Strecke.','p|Woher?','g|Von dir.']));
  await strasseOhneLicht(kurven.straße,rufer,flucht);
  await say('p|Halt. Da vorn ist die Sperre. Die haben eine Laterne und Langeweile.','Und jetzt?','p|Jetzt kommt der Feldweg. Der steht auf keiner Karte. Ich habe ihn nur einmal gefahren, und da war er nass.');
  await strasseOhneLicht(kurven.feldweg,rufer,flucht)
 }else{
  await say('0|Montag, kurz vor Mitternacht. Vuks Mann hält die Hände um das Lenkrad, als wollte es weg.','y|Sieben Kaffee. Sehen Sie sich das an. Aber die Papiere sind echt.','0|Bis Aržano brennt das Licht. Dann steht eine Schranke quer über der Straße.','G|Papiere.','y|Zement und zwei Säcke Post.');
  if(f.allein){
   const a=await ask('G','Gestern kam eine Frau mit einer Kamera durch, im Postautobus. Gehört die zu Ihnen?','Ester Altarac. Fotografin.','Ich kenne keine Frau mit einer Kamera.','Sie gehört zu niemandem.');
   await say(...[['G|Mit c am Ende. Sie hat es mir zweimal buchstabiert.'],['G|Schade. Sie hat ihren Schirm vergessen.','0|Er reicht ihn mir trotzdem durch das Fenster.'],['G|Das hat sie auch gesagt. Im selben Ton.']][a])
  }else{
   await say('0|Die Laterne wandert weiter. Der Fahrer sieht geradeaus und sagt nichts.');
   const a=await ask('G','Und wer ist die Dame?','Ester Altarac. Fotografin.','Meine Frau.','Meine Assistentin.');
   await say(...[['G|Altarac. Mit c?','e|Mit c.','G|Aus Sarajevo. Ihr Atelier hat meine Schwester fotografiert. Sie sieht auf dem Bild aus, als hätte sie recht.','e|Hatte sie.'],['G|Seit wann?','e|Seit der letzten Kurve.','G|Dann fahren Sie vorsichtig. Die nächsten sind schlimmer.'],['e|Ich habe ein eigenes Atelier.','G|Und er?','e|Er hat eine Tasche.']][a])
  }
  await say('0|Die Schranke geht auf.','G|Weiter hinten steht eine Streife. Die fragt nicht erst.','y|Dann machen wir hier das Licht aus. Und Sie fahren. Ich halte keine Tasse mehr gerade.',...je(['e|Ich gehe aufs Trittbrett.','y|Das wollte ich gerade vorschlagen. Ungern.'],['y|Ich gehe aufs Trittbrett. Da kann ich wenigstens zittern, wie ich will.']));
  await strasseOhneLicht(kurven.straße,rufer,flucht);
  await say('0|Das Licht bleibt aus, auch als niemand mehr kommt.','y|Früher bin ich nachts nur zum Fischen hinausgefahren.','0|Mehr sagt er bis zum Dorf nicht.')
 }
 await say(...je(['e|Da unten ist ein Fenster hell.','Das ist die Küche.','e|Um diese Zeit?','Sie bäckt, wenn sie nicht schläft.'],['Da unten ist ein Fenster hell. Das ist die Küche.',ibro?'p|Um diese Zeit?':'y|Um diese Zeit?','Sie bäckt, wenn sie nicht schläft.']));
 return startChapter(6)
}
