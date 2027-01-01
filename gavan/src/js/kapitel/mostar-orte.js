/* Mostar, zweiter Teil: Nikos Kontor, die Brücke, der Tabakladen und der Hof bei Nacht.
   Ibro sagt, dass für Samstag schon wieder Wagen zum See bestellt sind. Wer sie bestellt
   hat, steht im Kontor und auf einem Blatt in Veits Hand. */
'use strict';
Object.assign(inventory,{
 kontorkey:[2,'Kontorschlüssel','Am Ring hängt ein Stück Blech. Jemand hat eine Siebzehn hineingestanzt und sie wieder durchgestrichen.'],
 kopie:[['kopierblatt',12,'hue-rotate(40deg) saturate(1.3)'],'Kopierblatt','Seidenpapier, noch wellig von der Presse. Die violette Schrift läuft von rechts nach links.']
});
ersatz['kontor-leer']={...ersatz.kontor,hell:.78};
const schluesselBeiSead=()=>f.ySon!==2;
const mostarFertig=()=>f.yDriver&&f.mCall&&f.kontor&&f.blatt&&(!f.warned||f.tabak);

/* Was Ibro zuletzt sagt, öffnet den zweiten Teil. */
async function bestellung(){
 await say('p|Und noch etwas. Für Samstag hat schon wieder jemand bestellt. Zwei Wagen. Zum See.','Wer?','p|Das steht im Kontor. Und das Kontor ist zu.','Wer hat den Schlüssel?',schluesselBeiSead()?'p|Der Lehrling schließt morgens auf. Der sitzt an der Brücke und hört beim Singen zu.':'p|Heute ich. Aber ich bin ein ehrlicher Mann. Du musst schon fragen.');
 note('Für Samstag, den 5. April, sind wieder zwei Wagen zum Roten See bestellt. Wer sie bestellt hat, steht in Nikos Kontor.')
}

/* Das Kontor. Nach dem Anruf ist es ausgeräumt und im Kopierbuch hängt noch ein Blatt.
   Ohne Anruf ist Niko eben erst gegangen, und sein Telefon klingelt. */
async function kontorArrival(){
 if(f.imKontor)return;
 f.imKontor=true;
 if(f.warned){
  await say('0|Die Schubladen stehen offen. Im Ofen liegt Papier, das einmal Ordner war.',...je(['e|Du hast ihm zehn Minuten angekündigt.','Er hat sie genutzt.'],['Zehn Minuten habe ich ihm angekündigt. Er hat sie genutzt.']));
  note('Niko hat nach meinem Anruf sein Kontor ausgeräumt. Die Ordner sind im Ofen, die Kopierpresse war ihm zu schwer.')
 }else{
  await say('0|Der Kaffee dampft noch. Hinter dem Schreibtisch dreht sich der Stuhl aus.',...je(['e|Wie lange ist er weg?','So lange, wie ein Stuhl braucht, bis er stillsteht.'],['So lange, wie ein Stuhl braucht, bis er stillsteht. Länger ist er nicht weg.']));
  sound('telefon');await say('0|Auf dem Schreibtisch klingelt das Telefon.');
  note('Niko ist eben erst gegangen. Auf seinem Schreibtisch klingelt das Telefon, und der Anrufer gibt nicht auf.')
 }
}
/* Der Anrufer redet nur mit Ibro. Ibro fragt nie, er wiederholt. */
const anrufer=[
 [['Soldo?',['Hadžić.',1,'Q|Ibro. Gut. Dann schreib mit.'],['Wer spricht denn da?',0,'Q|Wer das fragt, ist falsch verbunden.'],['Er ist gerade hinausgegangen.',0,'Q|Dann gehe ich auch.']],
  ['Ich noch mal. Wer ist da?',['Der Bruder.',0,'Q|Der hat keinen Bruder. Sagt er.'],['Hadžić.',1,'Q|Warum nicht gleich. Schreib mit.'],['Wen möchten Sie sprechen?',0,'Q|Einen, der nicht fragt.']]],
 [['Der Siebzehner und der Einundzwanziger.',['Wohin?',0,'Q|Seit wann fragst du das?'],['Der Siebzehner und der Einundzwanziger.',1,'Q|Vollgetankt. Beide.'],['Gleich zwei?',0,'Q|Du redest heute viel.']],
  ['Siebzehn und einundzwanzig. Hast du das?',['Siebzehn und einundzwanzig.',1,'Q|Vollgetankt. Beide.'],['Ja. Und wer fährt?',0,'Q|Du. Oder etwa nicht?'],['Und was wird geladen?',0,'Q|Das hast du noch nie gefragt.']]],
 [['Samstag um sechs. Am Roten See.',['Samstag um sechs.',1,'Q|Der eine ist für den Herrn Geologen. Der andere wird in Lire bezahlt. Die beiden müssen sich nicht begegnen.'],['Wer bezahlt das?',0,'Q|Zwei Leute. Und keiner davon bist du.'],['Was ist am Samstag?',0,'Q|Der fünfte April. Schau in den Kalender.']],
  ['Um sechs. Samstag. Du weißt, wo.',['Am See?',0,'Q|Am Apparat sagt man das nicht.'],['Ich weiß nicht, wo.',0,'Q|Dann bist du nicht Ibro.'],['Um sechs. Samstag.',1,'Q|Der eine ist für den Herrn Geologen. Der andere wird in Lire bezahlt. Die beiden müssen sich nicht begegnen.']]]
];
async function kontorTelefon(){
 if(f.kontor)return say('Es klingelt nicht mehr. Wer etwas wollte, hat es jemandem gesagt.');
 if(f.warned)return say('Die Schnur ist durchgeschnitten. Sehr gerade. Er hat eine gute Schere.');
 if(!anlaeufe('kontor'))await say(...je(['e|Wenn er deine Stimme kennt, legt er auf.','Dann bin ich Ibro.','e|Ibro stellt keine Fragen.'],['Ibro hätte abgenommen. Und er hätte nichts gefragt.']));
 Musik.still();
 if(await ueberzeuge('kontor','Q',anrufer)){sound('auflegen');weg('kontor','apparat');return zweiWagen()}
 sound('auflegen');
 await say('0|Ein Klicken.',...je([anlaeufe('kontor')>1?'e|Du hast wieder etwas gefragt.':'e|Du hast etwas gefragt.'],['Das war eine Frage. Ibro stellt keine.']));
 sound('telefon');await say('0|Es klingelt wieder. Er hat es eilig.')
}
async function zweiWagen(){
 f.kontor=true;sound('found');
 note('Wagen 17 und 21 fahren am Samstag, dem 5. April, zum Roten See. Bestellt haben sie zwei Auftraggeber, die nichts voneinander wissen sollen: Veit und jemand, der in Lire zahlt.');
 await say('Zwei Wagen, zwei Besteller. Und mein Bruder kassiert zweimal.',...je(['e|Weiß der eine vom anderen?','Wenn ja, wäre es nur ein Wagen.'],['Wenn der eine vom anderen wüsste, wäre es nur ein Wagen.']))
}
async function leseKopie(wie){
 weg('kontor',wie);drop('kopie');
 await say(...({
  fenster:['Von vorn ist es Arabisch. Von hinten ist es Niko.','„Wagen 17 und 21. Sonnabend, 5. April, sechs Uhr. Crveno jezero. Rechnung eins an Herrn Dr. V. Rechnung zwei in Lire.“'],
  ester:['e|Halt es hoch. Nein, andersherum. Ich nehme die Rückseite.','0|Sie fotografiert durch das Papier hindurch.','e|„Wagen 17 und 21. Sonnabend, 5. April, sechs Uhr. Crveno jezero. Rechnung eins an Herrn Dr. V. Rechnung zwei in Lire.“'],
  sead:['g|Das liest man von hinten. Weiß ich. Ich drehe die Presse jeden Abend zu.','g|„Wagen 17 und 21. Sonnabend, 5. April, sechs Uhr. Crveno jezero. Rechnung eins an Herrn Dr. V. Rechnung zwei in Lire.“','g|Die Zwei macht er immer so. Wie einen Schwan.']
 })[wie]);
 return zweiWagen()
}
/* Der Kreis um den fünften April. */
raumbild.kontor=()=>$('changes').insertAdjacentHTML('beforeend',`<i class="kringel" style="left:${pcX(574)}%;top:${pcY(176)}%"></i>`);
function kontor(){
 hot('exit','Zum Hof',0,0,0,0,0,'Gehen',()=>go('truck',40,1),'Draußen ist Ibro sehr laut mit einer Ölkanne beschäftigt.');
 hot('ofen','Eiserner Ofen',0,0,0,0,0,'Öffnen',()=>say(...f.warned?['Auf einem Rest steht noch „Radnabe“. Mehr hat er mir nicht gelassen.',...je(['e|Er hat das Jahr 1940 verheizt. Und die Radnaben zuletzt.'],[])]:['Drei Scheite, sauber gestapelt. Der unterste hat gerade erst angefangen.']),()=>f.warned?'Der Ofen ist noch warm. So viel Papier brennt schnell, aber es wärmt nicht lange.':'Es brennt noch. Wer so einheizt, will heute wiederkommen.');
 hot('fenster','Fenster zum Hof',0,0,0,0,0,'Hinaussehen',k=>k==='kopie'?leseKopie('fenster'):say('Von hier sieht er jeden, der in den Hof kommt. Und jeden, der darin telefoniert.'),'Die Abendsonne steht genau davor. Der Schreibtisch liegt im Schatten.','kopie');
 hot('presse','Kopierpresse',0,0,0,0,0,'Aufdrehen',async()=>{
  sound('press');
  if(!f.warned)return say('Das Kopierbuch ist leer bis auf Dienstag. Da hat er einen Brief über Radnaben geschrieben.');
  if(f.kontor||got('kopie'))return say('Fünfhundert Blatt. Eines weniger.');
  take('kopie');
  await say('Man legt den frischen Brief auf feuchtes Seidenpapier und dreht zu. Danach gibt es ihn zweimal. Nur steht der zweite verkehrt herum.',...je(['e|Und das hat er vergessen?'],['Und das hat er vergessen.']),'Die Presse wiegt dreißig Kilo. Die vergisst man nicht. Die lässt man stehen.')
 },'Schwarzes Eisen mit einem Handrad. In jedem Kontor steht so eine, und jeder vergisst, dass sie sich alles merkt.');
 hot('regal','Regal mit Ordnern',0,0,0,0,0,'Anfassen',()=>say(...f.warned?['Im Staub sieht man noch, wie breit die Ordner waren. Der für 1941 war der schmalste.']:['Nach Jahren geordnet. Der für 1937 steht auf dem Kopf.',...je(['e|Hat er dich in dem Jahr bezahlt?','Er sagt, er hat mich in jedem Jahr bezahlt.'],['Das war mein letztes Jahr in Wien. Ich will gar nicht wissen, was es gekostet hat.'])]),()=>f.warned?'Leer. Sogar die Schildchen hat er mitgenommen.':'Sehr gerade Rücken. Das hat er von Vater.');
 hot('telefon','Nikos Telefon',0,0,0,0,0,'Abheben',kontorTelefon,()=>f.warned?'Das Kabel hört nach einer Handbreit auf.':f.kontor?'Es schweigt.':'Es klingelt. Wer so lange klingeln lässt, weiß, dass jemand da sein müsste.');
 hot('tasse',f.warned?'Schreibtisch':'Kaffeetasse',0,0,0,0,0,'Anfassen',()=>say(...f.warned?['Das aufgeschlagene Buch hat er liegen lassen. Dann steht nichts darin.']:['Noch warm. Zwei Stück Zucker, nicht umgerührt. Er ist schnell gegangen, aber nicht gerannt.']),()=>f.warned?'Ein Kaffeering auf dem Holz. Die Tasse hat er mitgenommen.':'Ein dünner Faden Dampf.');
 hot('kalender','Wandkalender',0,0,0,0,0,'Ansehen',()=>say('Der fünfte April ist eingekreist. Sonst kein einziger Tag.',...je(['e|Auch nicht Ostern?','Ostern bringt nichts ein.'],['Nicht einmal Ostern. Das bringt auch nichts ein.'])),'Ein Werbekalender für Reifen. Der März ist schon abgerissen.');
 if(roomActors.e)npc('e',async k=>{
  if(k==='kopie')return leseKopie('ester');
  return say(f.warned?'e|Er hat sogar die Nägel aus der Wand gezogen. Als hätten da Bilder gehangen, die jemand kennt.':'e|Ein Mann, der seinen Kaffee stehen lässt, kommt wieder. Oder er hat noch einen zweiten irgendwo.')
 },'Sie steht so, dass man sie vom Hof aus nicht sieht. Das hat ihr niemand gesagt.','kopie')
}

/* Die Brücke. Sead sitzt auf der Mauer. Veit wartet im Schatten des Turms. */
async function brueckeArrival(){
 if(f.yTrust&&schluesselBeiSead()&&!f.mauer){
  /* Ibro setzt sich zu seinem Sohn. Eine Szene ohne Pointe. */
  f.mauer=true;roomActors.g&&dress('p',214,368,.92,-1);Musik.still();
  await zuhoeren(['0|Ibro ist vor uns da. Er geht zur Mauer.','p|Rutsch.','0|Sie sitzen nebeneinander. Am anderen Ufer wird gesungen.','p|Wie viele Blätter waren es?','g|Zwanzig. Eins war verschmiert. Da musste ich noch eins.','p|Hat er gesagt, wofür?','g|Übung. Er hat gesagt, dann sitzt die Unterschrift.','0|Ibro nimmt die Hand seines Sohnes und dreht sie um.','p|Das Öl geht mit Sand ab.','g|Weiß ich.','0|Er lässt die Hand noch eine Weile liegen. Dann geht er zurück in den Hof.'],[]);
  wipe();roomActors.p?.remove();delete roomActors.p;
  note('Ibro hat seinem Sohn gesagt, dass er es weiß. Gesagt hat er es nicht.')
 }
 if(f.yDriver&&!f.veitDa){
  f.veitDa=true;
  await say('0|Im Schatten des Turms steht Veit. In der linken Hand hält er ein gefaltetes Blatt.','v|Herr Soldo. Man hat mir diesen Ort als ruhig empfohlen. Hätte ich gewusst, dass hier gesungen wird, so hätte ich mich für ein Zimmer nach hinten entschieden.',
   ...je(['e|Guten Abend, Herr Doktor.','v|Sie sind allein unterwegs, Herr Soldo?','0|Er hat sie nicht übersehen. Er hat um sie herumgesehen.'],['v|Sie sind allein unterwegs?','Im Augenblick.','v|Das ist vernünftig. In Gesellschaft wird man so leicht genau beobachtet.']));
  note('Veit wartet an der Brücke auf zwei Wagen. In der Hand hat er ein Blatt, das er nicht zeigen will. Er steht so weit im Schatten, dass man nichts darauf erkennt.')
 }
}
const seadsGruss=()=>f.allein?'Sie sind der aus Paris. Ich hab Sie mir größer vorgestellt.':'Sie sind der aus Paris. Und Sie sind die mit dem Drachen.';
async function sead(k){
 if(k==='kopie')return leseKopie('sead');
 if(k==='weight')return say('g|Die Unterschrift ist von mir. Die Zahlen nicht. Meine Dreien sind schöner.');
 if(k==='hand')return say('g|Der fehlt was am Gelenk.','Das hast du gleich gesehen?','g|Ich schraube den ganzen Tag. Da sieht man, wo eine Schraube war.');
 return talk('g','bruecke.g',seadsGruss(),()=>[
  ['laut','Was ist da vorn los?',()=>say('g|Die singen seit heute Mittag. Erst das Lied, dann das Lied noch mal.','Und du?','g|Ich kann nur die erste Strophe.')],
  ['oel','Das Öl an deinen Händen ist von heute.',()=>say('g|Vom Einundzwanziger.','Es sitzt nur oben drauf.','g|Da sieht man es besser.')],
  f.weighed&&!f.yTrust&&['schein','Auf einem Wiegeschein steht dein Name.',()=>say('g|Weiß ich.','Bist du gefahren?','g|Bis zur Ecke. Rückwärts.','Und die Unterschrift?','g|Herr Soldo hat gesagt, das ist Übung.','0|Er reibt sich den Handrücken.','g|Weiß mein Vater das?','Von mir noch nicht.')],
  f.yTrust&&!schluesselBeiSead()&&['vater','Dein Vater will heute Abend mit dir reden.',()=>say('g|Worüber?','Über einen Schein mit deinem Namen.','g|Und dann?','Dann sollst du entscheiden, was damit wird.','g|Ich?','0|Er zieht sich die Mütze tiefer ins Gesicht. Sie war vorher schon zu groß.')],
  f.yDriver&&!f.kontor&&!got('kontorkey')&&!f.kontorAuf&&['schluessel','Du schließt morgens das Kontor auf.',async()=>{
   if(!schluesselBeiSead())return say('g|Heute nicht mehr. Den Schlüssel hat mein Vater. Fragen Sie den.');
   take('kontorkey');
   return say('g|Um sechs. Da ist noch keiner da, der es sieht.','Und abends?','g|Abends hänge ich ihn zurück. Heute geht meine Uhr nach.')
  }],
  f.allein&&f.yTrust&&f.ySlit&&!got('tickets')&&!f.yDriver&&['plane','Käme jemand an die Sitzbank im Siebzehner, ohne das Blei anzufassen?',async()=>{
   await say('g|Von unten. Zwischen dem zweiten und dem dritten Brett.','Und wenn dich einer sieht?','g|Ich liege sowieso dauernd unter dem Wagen.');
   wipe();sound('cloth');await wait(settings.fast?500:1200);
   drop('yFishing','yHook','yRope');take('tickets');weg('plane','sead');
   note('Sead ist unter dem Wagen durch die Bretter gekrochen. Sechs Fahrscheine nach Split, keiner entwertet. Das Bleisiegel ist noch ganz.');
   await say('g|Sechs Karten und eine Tüte. In der Tüte war Mohn.','War?','g|Ich hatte heute noch nichts.');return ENDE
  }],
  f.imKontor&&!f.kontor&&!f.warned&&schluesselBeiSead()&&['wagen','Welche Wagen fahren am Samstag?',async()=>{
   await say('g|Der Siebzehner und der Einundzwanziger. Weiß ich. Ich habe sie betankt.','Wohin?','g|Zum Roten See. Einer für den Deutschen da. Der andere für einen, der in Lire zahlt. Herr Soldo hat gesagt, ich soll die Zettel nicht in dieselbe Schublade legen.');
   weg('kontor','sead');await zweiWagen();return ENDE
  }],
  f.blatt&&f.allein&&['lesen','Du hast sein Blatt verkehrt herum gelesen.',()=>say('g|Lehrlinge lesen alles verkehrt herum. Der Meister steht ja immer auf der anderen Seite.')],
  ['spaeter','Was machst du, wenn du achtzehn bist?',()=>say('g|Den Siebzehner fahren.','Nach Imotski?','g|Ans Meer. Mit Licht.')]
 ],{gehen:'Ich lasse dich weiter zuhören.'})
}
/* Veits Blatt. Im Schatten kann es niemand lesen. Entweder steht Jakov in der Sonne und
   lässt sich etwas Kleines entziffern, oder Veit muss sich etwas notieren. */
const sonnig=()=>f.sonne&&pxX(s.x)>430;
async function veitBruecke(k){
 if(k==='hand'||k==='photo')return sonnig()?insLicht():say('v|Bei diesem Licht, Herr Soldo, lese ich nicht einmal die eigene Handschrift, und die kenne ich seit vierzig Jahren.','0|Er sieht zur hellen Seite hinüber und bleibt stehen.');
 const erst=!s.asked['bruecke.v'];
 if(!erst)await say('0|Das Blatt ist wieder in seiner Hand.');
 return talk('v','bruecke.v','Sie werden gewiss weitermüssen, wie ja überhaupt alle heute weitermüssen.',()=>[
  ['wagen','Worauf warten Sie?',()=>say('v|Auf zwei Wagen, die ich bezahlt habe und die sich, wie man mir sagt, in der Obhut der Armee befinden. Ich nehme an, man meint damit, dass niemand weiß, wo sie sind.')],
  ['zettel','Was ist das für ein Blatt?',async()=>{await say('v|Eine Liste. Nichts, was Sie berühren müsste, denn es kommt kein einziges Relief darin vor.','0|Er steckt das Blatt hinter die beiden Bleistifte in die Brusttasche.',...je(['e|Jetzt ist es ganz dunkel.'],['So geht es nicht. Ich frage ihn nach etwas anderem, dann holt er es wieder heraus.']));return ENDE}],
  ['buch','Ich schulde Ihnen noch einen Plinius.',()=>say('v|Seit zwei Jahren und vier Monaten. Ich habe das nicht vergessen. Ich habe es vermerkt.','Sie vermerken sich alles.','v|Nur Fehler, Herr Soldo. Der Rest ergibt sich.')],
  s.asked['bruecke.v.buch']&&['vesuv','Er ist beim Vesuv gestorben. Im Jahr achtzig.',async()=>{await vermerk();return ENDE}],
  sonnig()&&['klein','Können Sie das hier lesen? Es ist sehr klein.',async()=>{await insLicht();return ENDE}]
 ],{gehen:'Dann warten Sie gut, Herr Doktor.'})
}
async function vermerk(){
 await say('v|Neunundsiebzig, Herr Soldo. Das hat Sie schon im Kolleg eine halbe Note gekostet.','0|Er zieht einen der Bleistifte. Im Schatten kann man nicht schreiben. Also tritt er zwei Schritte vor.');
 return blattGelesen('plinius','0|Auf die Rückseite schreibt er meinen Fehler. Die Vorderseite hält er in die Sonne.')
}
async function insLicht(){
 const ding=got('hand');
 await say(ding?'Am Handgelenk ist etwas eingeritzt. Ich bringe es nicht heraus.':'Am Rand des Abzugs steht etwas. Ich bringe es nicht heraus.','v|Zeigen Sie. Nein, kommen Sie nicht her, ich komme zu Ihnen. Sie stehen ja schon im Licht.','0|Er nimmt es in die Rechte. In der Linken hängt das Blatt, offen und in der Sonne.');
 return blattGelesen('sonne',ding?'v|Ein Kratzer, Herr Soldo. Es freut mich, dass Sie wenigstens noch danach suchen.':'v|Ein Fingerabdruck. Vermutlich Ihrer.')
}
async function blattGelesen(wie,zeile){
 f.blatt=true;f.sonne=false;weg('blatt',wie);
 await say(zeile);
 if(f.allein)await say('0|Sead geht hinter ihm vorbei. Er trägt einen leeren Eimer.','v|Dieser Junge hat mir schon dreimal denselben Eimer gezeigt.');
 else{sound('camera');await say('0|Hinter ihm macht es klick.','v|Was war das?','Die Uhr am Turm.','0|Am Turm ist keine Uhr.')}
 await say('v|Man wird ungeduldig in dieser Stadt. Guten Abend.','0|Er faltet das Blatt zweimal und geht.');
 wipe();roomActors.v?.remove();delete roomActors.v;
 await say(f.allein?'g|„Motorwinde, Zuglast zweihundertfünf Kilo. Crveno jezero, 5. April.“ Und darunter zwei Wagen. Unsere.':'e|„Motorwinde, Zuglast zweihundertfünf Kilo. Crveno jezero, 5. April.“ Darunter zwei Wagen. Eure.','Er will etwas heraufholen.',f.allein?'g|Oder jemanden runterlassen.':'e|Oder jemanden hinunterlassen.');
 note('Veits Blatt ist eine Bestellung: eine Motorwinde mit 205 Kilo Zuglast für den Roten See, zum 5. April, dazu zwei Wagen der Spedition Soldo.')
}
function bruecke(){
 hot('hof','Zum Frachthof',0,0,0,0,0,'Gehen',()=>{f.sonne=false;return go('truck',40,1)},'Hinter mir führt die Treppe hinunter zu den Wagen.');
 if(f.warned)hot('laden','Zum Tabakladen',0,0,0,0,0,'Gehen',()=>{f.sonne=false;return f.yDriver?go('tabak',60,-1):say('Dort steht er und wartet auf mich. Erst will ich wissen, worüber ich mit ihm rede.')},'Gleich hinter dem Turm. Im Schaufenster brennt Licht, und das Schild „Geschlossen“ hängt gerade.');
 if(f.yDriver&&!f.blatt)hot('licht','Helle Seite',0,0,0,0,0,'Hinstellen',()=>{f.sonne=true;return say('Hier könnte man sogar den Kleindruck auf einer Fahrkarte lesen.',...je(['e|Ich auch. Wenn man ihn mir hinhält.'],['0|Hinter mir stellt jemand einen Eimer ab. Sead hat es nicht weit.']))},'Die Kante des Schattens läuft quer über den Platz. Auf dieser Seite ist noch Tag.');
 hot('turm','Brückenturm',0,0,0,0,0,'Anfassen',()=>say('Kalter Stein. Die Sonne kommt hier seit Mittag nicht mehr hin.'),'Der Turm steht seit Jahrhunderten im Weg. Die Straße hat nachgegeben.');
 hot('fluss','Neretva',0,0,0,0,0,'Hinuntersehen',()=>say('Grün und sehr weit unten.',...je(['e|Springst du?','Ich habe den Anzug noch an.'],['Ich bin hier nie gesprungen. Ich habe nur gewettet.'])),'Von hier oben sieht das Wasser aus wie Glas, in das jemand gehaucht hat.');
 npc('g',sead,'Seads Mütze gehört einem größeren Kopf. Auf den Wangen hat er Öl, schön gleichmäßig auf beiden Seiten.','kopie weight hand');
 if(roomActors.v){const z=npc('v',veitBruecke,'Er steht genau dort, wo der Schatten am dunkelsten ist. Das Blatt hält er mit der Schrift nach innen.','hand photo');if(sonnig())z.near=null}
 if(roomActors.e)npc('e',()=>say(f.yDriver&&!f.blatt?sonnig()?'e|Steh still. Und lass ihn kommen. Er kann nie widerstehen, wenn jemand etwas nicht lesen kann.':'e|Ich brauche das Blatt in der Sonne. Er steht im Dunkeln, und er weiß, warum.':'e|Hier hat David seinen Drachen verloren. Er hängt immer noch unter dem Bogen, hat er geschrieben.'),'Sie tut, als fotografiere sie den Bogen. Der Bogen ist links von ihr.')
}

/* Der Tabakladen. Niko will wissen, ob das Buch gefunden ist. Jede Lüge merkt er sich. */
async function tabakArrival(){
 if(f.tabak)return;
 Musik.still();sound('bell');const luegen=[];
 await say('0|Eine Glocke über der Tür. Niko steht hinter dem Tresen, halb im Schatten.','n|Du bist dünn geworden, Kleiner.','Du bist Tabakhändler geworden.','n|Nur donnerstags.');
 const a=await ask('n','Ich habe gesagt, lass Ester da raus. Wo ist sie?','Draußen vor der Tür.','Nicht mehr in Mostar.','Das fragst du zum zweiten Mal.');
 if(a===(f.allein?0:1))luegen.push('ester');
 await say([f.allein?'n|Da steht keiner, Kleiner. Ich sehe von hier die ganze Straße.':'n|Dann hat sie es nicht weit zum Bahnhof.',f.allein?'n|Gut. Das hat mir einer schon anders erzählt.':'n|Dann steht da draußen eine, die ihr ähnlich sieht.','n|Beim ersten Mal war es umsonst.'][a]);
 const b=await ask('n','Hast du das Buch?','Nein.','Welches Buch?','Ja. Es liegt gut.');
 if(b)luegen.push('buch');
 await say(...[['n|Aber du weißt, dass es eins gibt.','Seit einer Stunde.','n|Dann bist du eine Stunde zu lange hier.'],['n|Das, nach dem du gerade nicht gefragt hast.'],['n|Wo?','Wenn ich dir das sage, liegt es schlecht.']][b]);
 const c=await ask('n','Und Ibro? Was hat er dir erzählt?','Nichts.','Genug.','Dass er der Mann für die Pakete ist.');
 if(!c)luegen.push('ibro');
 await say(['n|Dann hat er also geredet. Wenn er nichts erzählt, sagst du „guten Tag“.','n|Er hat einen Jungen. Der soll mal einen Wagen kriegen. Das bezahle ich.','n|Ist er auch. Ich bezahle ihn pro Stück.'][c]);
 f.luegen=luegen;sound('paper');
 await say('0|Er schiebt einen Umschlag über den Tresen.','n|Ein halbes Jahr Paris. Oben ist ein Bett. Morgen früh geht der erste Zug zurück.','Für zwei?','n|Für dich.');
 const d=await ask('n','Zähl nicht nach. Es stimmt.','Behalt es.','Wofür bezahlst du mich?','Hast du Dora auch einen Umschlag hingelegt?');
 await say(...[['n|Ich hebe es auf. Geld wird nicht schlecht.'],['n|Dafür, dass du morgen im Zug sitzt.','Und wenn nicht?','n|Dann habe ich es wenigstens bezahlt.'],['n|Der hätte ich das Doppelte gegeben.','Und?','n|Sie hat es ausgerechnet und mir gesagt, was noch fehlt.']][d]);
 await say('n|Vater hätte dich an den Ohren in den Zug gesetzt.','Vater hätte mich gefragt, wohin ich will.','0|Er macht die Lampe auf dem Tresen aus. Im Dunkeln hört man, wie er den Umschlag zurücknimmt.','n|Ab jetzt kostet es, Kleiner.');
 f.tabak=true;
 note('Niko wollte mich mit einem halben Jahr Paris nach Hause schicken. Nur mich. Gefragt hat er nach Ester, nach dem Buch und nach Ibro, in dieser Reihenfolge.'+(luegen.length?' Ich habe ihn angelogen. Er hat es gemerkt.':''));
 sound('bell');place('bruecke',50,1);await brueckeArrival();
 if(!f.allein)await say('e|Was wollte er?','Dass ich allein fahre.','e|Wie viel war es ihm wert?','Ein halbes Jahr.','e|Das ist mehr, als du mir je im Voraus bezahlt hast.')
}
/* Der Laden ist ein Auftritt, kein Ort zum Bleiben. Wer trotzdem darin steht, kann gehen. */
function tabak(){hot('exit','Zur Brücke',0,0,0,0,0,'Gehen',()=>go('bruecke',50,1),'Hinter der Scheibe wird immer noch gesungen.');npc('n',()=>say('n|Der Laden ist zu, Kleiner.'),'Er hält die Hände auf dem Holz, damit man sie sieht.')}

/* Wer alles weiß, kommt noch einmal in den Hof zurück. */
async function hofAbend(){
 if(!mostarFertig()||s.room!=='truck')return;
 Musik.still();
 await say('0|Am Tor geht eine Laterne an.','p|Der Verwalter. Und einer mit einem sehr schönen Hut.','p|Weg hier. Hinten am Dach ist ein Durchgang. Ich weiß von nichts, und diesmal sogar wirklich.');
 wipe();roomActors.p?.remove();delete roomActors.p;
 await hofBeiNacht([['Waagtisch',172,474],['Kisten',268,362],['Siebzehner',640,392],['Durchgang',402,166]],()=>['„Ist da wer?“','„Da war doch was. Bei den Kisten.“','„Ibro? Bist du das?“'][Math.floor(Math.random()*3)]);
 await say('0|Hinter dem Dach riecht es nach Fluss. Im Hof fällt ein Eimer um, und Ibro entschuldigt sich sehr ausführlich.',...je(['e|So einen Hut habe ich am Bahnhof in Sarajevo gesehen. Sehr gerade aufgesetzt.','Vielleicht ist es ein anderer.','e|Dann gibt es zwei, die uns nachreisen.','Der Autobus nach Split geht morgen früh. Jede zweite Woche bleibt er liegen.','e|Dann hoffen wir auf die andere.'],['So ein Hut stand auch am Bahnhof in Sarajevo. Sehr gerade aufgesetzt.','Der Autobus nach Split geht morgen früh. Jede zweite Woche bleibt er liegen.','Ester ist da schon auf dem Wasser.']));
 await startChapter(5)
}
async function mostarArrival(){
 if(s.room==='kontor')return kontorArrival();
 if(s.room==='bruecke')return brueckeArrival();
 if(s.room==='tabak')return tabakArrival();
 if(s.room==='truck')return hofAbend()
}
