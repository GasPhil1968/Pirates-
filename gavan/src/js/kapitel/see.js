/* Roter See. Der Schacht, die Tür, die Schwelle. */
'use strict';
Object.assign(inventory,{
 veitstift:[42,'Gelenkstift','Goldbronze, kaum länger als ein Fingerglied. An einem Ende ist er warm, und das liegt nicht an mir.'],
 pin:[42,'Achsstift','Roter Staub in der Kerbe. Am Rand glänzt Fett.'],
 huelle:[['huelle',17,'grayscale(1) brightness(1.25)'],'Graue Passhülle','Grauer Stoff, grünes Garn. Die siebte von sechs.'],
 platte:[['platte',4,'brightness(.22)'],'Glasplatte Nr. 3','Vom Bild ist noch nichts zu sehen. Drauf ist sie trotzdem.'],
 button:[38,'Mantelknopf','Ein Anker, darunter die Buchstaben D und W. Auf der Rückseite eine hohe, sehr feste Öse.'],
 fixedHand:[39,'Hand mit Öse','Der Anker verdeckt das Loch in der Bronze. Jetzt ist die Hand am Gelenk wieder beweglich.']
});
/* Mit Veits Stift sieht die Hand aus wie am ersten Tag, ohne Knopf. */
{const mitKnopf=inventory.fixedHand,mitStift=[3,'Hand mit Stift','Der alte Stift sitzt wieder im Gelenk. Man muss wissen, dass er weg war.'];inventory.fixedHand=[];for(const i of [0,1,2])Object.defineProperty(inventory.fixedHand,i,{enumerable:true,get:()=>(f?.stiftdrin?mitStift:mitKnopf)[i]})}
async function hillStart(){
 for(const k of Object.keys(fassungen))erzaehlt(k);
 note('5. April. Vom Hühnerstall ist nichts übrig. Vor dem Schacht steht Dr. Konrad Veit, mein alter Dozent aus Wien. Er trägt noch denselben Anzug.');
 sound('knock');
 await say('v|Herr Soldo. Ist das meine Ausgabe von Mommsen unter Ihrem Arm?','Brot. Die Ausgabe haben Sie mir nie geliehen.','v|Sie hatten meine Ausgabe von Plinius noch zwei Jahre nach dem Examen.','e|Hat es da eben geklopft?','v|Hier klopft es seit gestern Abend, Herr Soldo.','Das war Frau Altaracs Frage.','v|Und eine sehr gute, Herr Soldo.','Und Sie stehen seit gestern hier?','v|Ich stehe hier, weil ich auf Sie warte.');
}
function hillQuestion(){
 if(f.epi>1)return ['Was bleibt zu tun?','Schließe die Tür zum Hof.','Es zieht.'];
 if(f.epi)return ['Was kann ich Ester anbieten?','Sprich mit Ester und frage sie, was sie braucht.','In Mostar habe ich sie das schon einmal gefragt.'];
 if(s.room==='threshold')return ['Wem öffne ich die Tür?',null,'Hier gibt es keine richtige Antwort. Beide Entscheidungen haben Folgen.'];
 if(s.room==='ruin'){
  if(!f.dora)return ['Wer ist noch unter der Mauer?','Horche am verschütteten Eingang.','Die Antwort kann nur aus dem Inneren kommen.'];
  if(f.rig)return ['Wer bleibt oben?','Sprich mit Ester über den Abstieg.','Einer muss für die Menschen unten erreichbar sein.'];
  if(got('pin'))return ['Kann die alte Winde sechs Menschen tragen?','Setze den Achsstift an der Seilwinde ein.','Die Sperrklinke schwingt frei und die Achse fehlt.'];
  if(!f.deal&&!f.triedWinch)return ['Was ist Veit sein guter Name wert?','Sprich mit Veit. Du kannst sein Angebot ohne Nachteil für die Rettung ablehnen. Wenn du handelst, bitte um nichts und habe es nie eilig: Er braucht das Buch dringender als du den Motor.','Seine Maschine läuft schon seit einer Stunde. Er wartet auf etwas.'];
  if(f.free)return ['Was hat die alte Winde aufgehalten?','Benutze Katas Ofenhaken an der Steinsäule.','Veit hat nur noch Augen für seinen Motor.'];
  if(!f.pillarNo)return ['Was hat die alte Winde aufgehalten?','Taste die Steinsäule am Schacht ab.',f.triedWinch?'Wer den Stift herausgezogen hat, wollte ihn nicht weit tragen.':'Im Loch der Säule liegt etwas mit einem eisernen Kopf.'];
  return ['Wie lange redet Veit, wenn man ihn lässt?',f.hookEster?'Frage Veit nach seinen Fragen und antworte falsch: neunundzwanzig, Hühnerstall, zuhören. Oder lass ihn den Motor vorführen.':'Gib Ester Katas Ofenhaken. Antworte Veit dann falsch: neunundzwanzig, Hühnerstall, zuhören. Oder lass ihn den Motor vorführen.','Er hört sich am liebsten reden, wenn ein anderer sich irrt.'];
 }
 if(!f.anchor)return ['Was hält mich über dem Abgrund?','Benutze das Sicherungsseil am Eisenring am Rand des Sees.','An diesem Ring haben die Bergleute ihr Gewicht der Wand anvertraut.'];
 if(!f.sign)return ['Hört mich noch jemand?','Horche am Spalt unter der Tür.','Unter dem Holz weht kalte Luft hindurch.'];
 if(!f.fed)return ['Wer wartet hinter der Tür?','Reiche die Wegzehrung durch die Fuge.','Gavans Geschichte begann mit einer Bitte um Brot.'];
 if(!got('fixedHand'))return ['Was fehlt am Gelenk?',got('veitstift')?'Kombiniere den Gelenkstift aus Veits Westentasche mit der Bronzehand. Doras Mantelknopf passt auch.':'Kombiniere Doras Mantelknopf und die Bronzehand.','Ein glatter Kopf auf der einen Seite und eine Öse auf der anderen.'];
 return ['Was sah Ester auf ihrer Platte?',`Benutze die reparierte Hand am Beschlag der Tür. Über ihr steht ${reliefWort('tuer')}, dort gilt also ${{kata:'Katas Fassung',gross:'Großmutters Fassung',ester:'Esters Notiz'}[relief('tuer')]}. Krümme nur den ${mitFinger[angabe('finger',relief('tuer'))]} und stelle das Gelenk auf „Zu mir“.`,'Drei haben mir erzählt, wer damals geklopft hat und womit. Über der Tür steht, wem man hier glaubt. Und wer jemanden hereinbittet, zeigt zu sich.'];
}
function hillCombine(a,b){
 const both=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
 if(both('button','hand')){
  drop(a,b);take('fixedHand');weg('gelenk','knopf');sound('fit');
  return say('Die Öse ragt durch das Loch im Handgelenk. Jetzt hält auch das Gelenk wieder. Zuletzt war das am 22. März so.','d|Sie wissen, dass ich diese Knöpfe in Wien habe anfertigen lassen?','Wenn es klappt, bezahle ich Ihnen einen neuen.','d|Ich notiere das unter der Miete.');
 }
 if(both('veitstift','hand')){
  drop(a,b);f.stiftdrin=true;take('fixedHand');weg('gelenk','stift');sound('fit');
  return say('Der alte Stift geht hinein, als wäre er nie weg gewesen. Das Gelenk hält wieder. Zuletzt war das am 22. März so.','Zwei Wochen in einer Wiener Westentasche. Er hat ihn nicht einmal geputzt.');
 }
 if(both('button','veitstift'))return say('Beide passen in dasselbe Loch. Einer genügt.');
 if(both('button','fixedHand')&&f.stiftdrin)return say('Das Gelenk hält schon. Den Knopf bekommt Dora zurück.');
 if(both('photo','hand'))return say('Als hätte der Mann auf dem Foto die Finger um etwas geschlossen. Was immer es ist, seine Hand verdeckt es.');
 if(both('hook','pin'))return say('Das Eisen am Haken hat schon eine ordentliche Scharte. Einmal im Leben ist mir das Werkzeug lieber als der Fund.');
 if(both('parcel','hand'))return say('Die Kruste sieht noch genau aus wie zu Hause. Meine Finger hinterlassen kleine dunkle Spuren darin.');
}
async function signalDora(){
 if(!f.dora)await say('Da. Dreimal kurz, direkt unter mir. Ich klopfe zurück.');
 sound('knock');
 if(f.dora)return say('d|Grüßen Sie Ester von ihrem Vetter. Er sagt, wenn ihm einer auf den gesunden Fuß tritt, spürt er den anderen kaum noch.','e|Sag ihm, ich tue ihm mit dem größten Vergnügen den Gefallen.');
 f.dora=true;
 await say('Hier oben ist Jakov Soldo!','d|Das ist jetzt aber ein weiter Weg, um die Miete vorbeizubringen.','Frau Winter. Wie viele können Sie hören?','d|Fünf schnarchen. Ich führe Buch.','e|David?','d|Macht am meisten Krach. Sein Fuß hat die Farbe einer Pflaume.','k|Ester? Ich kann das erklären.','e|Später.');
 await say('d|Ich habe Ihren Bruder an der Stimme erkannt. Er schrie, der Eingang sei frei. Dann kam uns die halbe Treppe entgegen.','Und wo sitzen Sie genau?','d|Unter dem Stall. Durch die Türritze sehe ich den See. Es ist eine sehr schöne Aussicht. Ich teile sie mit einem toten Huhn.');
 note('Dora, David, das Ehepaar und die beiden Schwestern leben. Bei der Sprengung war Niko am Eingang. Ihre Tür liegt über dem See.');
}
function readyRig(deal){
 f.deal=true;f.traded=deal;f.rig=true;take('line');if(!got('hook'))take('hook');
 place(s.room,s.x,s.dir,true);sound(deal?'motor':'winch');
 note(deal?'Für den Aufzug bekam Veit Doras Fahrtenbuch. Noch ehe sein Fahrer den Motor anließ, war Veit schon auf dem Weg nach unten ins Tal.':'Die alte Winde hält. Veit zog mit leeren Händen ab. Seine beiden Arbeiter blieben bei Ester.');
}
async function bargain(k){
 if(k==='photo')return say('v|Eine Doppelbelichtung, Herr Soldo.','e|An welche von beiden Erinnerungen soll ich mich denn halten?','v|Als Wissenschaftler, Herr Soldo, bevorzuge ich die angenehmere.');
 if(!f.dora)return say('v|Herr Soldo, im Bericht wird stehen, der Hang sei von selbst abgerutscht. Das ist bei diesem Gestein fast schon eine Gewissheit.','Sie haben Ihre Berichte immer gern vor der Grabung geschrieben.');
 if(!f.heard){
  f.heard=true;
  await say('v|Ich habe den Motor, den Korb und zwei ausgeruhte Männer. Frau Winter hat Ihrer Mutter ein rotes Buch anvertraut.','Im Buch stehen Ihre Zahlungen. Für Erz haben Sie einen recht hohen Benzinverbrauch.','v|Die Abwehr will bei unserer Ankunft volle Tanks. Ihr Bruder hat der Ustaša dieselben Wagen für denselben Morgen versprochen.','Hat Berlin schon vom zweiten Geschäft erfahren?','v|Ich schätze sehr an Ihnen, dass man eine Frage selten zu Ende stellen muss.');
  note('Veit hat für die deutsche Abwehr Treibstoff und Lastwagen gekauft. Für dieselben Wagen ließ Niko die Ustaša bezahlen. Veit fürchtet den eigenen Bericht nach Berlin.');
 }
 return talk('v',f.deal?'ruin.v2':'ruin.v',f.deal?'Bei meiner Offerte bleibt es.':'Was ist Ihnen eine Stunde Vorsprung wert?',()=>[
  f.hookEster&&!f.pillar&&!f.free&&['fragen','Haben Sie noch Fragen an mich?',examine],
  f.pillarNo&&!f.pillar&&!f.free&&['motor','Zeigen Sie mir, wie Ihr Motor läuft.',showMotor],
  !f.deal&&['nein','Wenn Sie es lesen wollen, besuche ich Sie im Gefängnis.',()=>answerVeit(false)],
  ['handel',f.anlauf?.preis?'Noch einmal zum Preis.':'Das Buch für den Aufzug. Reden wir über den Preis.',()=>answerVeit(true)],
  ['niko','Warum haben Sie Niko überhaupt eingestellt?',()=>say('v|Er hat mich in Wien aufgesucht. Glauben Sie, er fragte nach dem Lohn?','Er hat nach mir gefragt.','v|Ob Sie gut genug wären. Ich sagte, für ein Stipendium würde es knapp. Im nächsten Monat hat er mir die erste Rechnung geschickt.','Und ich habe ihm vier Jahre lang Postkarten vom Stephansdom geschrieben.')]
 ],f.deal?{gehen:'Das Buch bleibt bei mir.',abschied:['v|Dann haben wir einander wenigstens in diesem Punkt genau verstanden.']}:{gehen:'Das muss ich mir überlegen.'})
}
/* Was das Buch wert ist. Veit braucht es dringender als Jakov den Motor. Wer bittet
   oder sich beeilt, zahlt drauf. In jeder Runde geht er einmal zum Wagen und kommt
   zurück, danach ist dieses Stück verloren. Den Motor gibt es immer. */
const posten=[
 ['motor',
  ['Das Buch, Herr Soldo, und Sie haben meinen Motor für eine halbe Stunde, was mir unter den Umständen großzügig erscheint.',
   ['Bitte. Da unten sind sechs Menschen.',0,'v|Dann sollten wir beide nicht trödeln. Sagen wir zwanzig Minuten.'],
   ['Eine Stunde.',0,'v|Vierzig Minuten. Sehen Sie, jetzt handeln wir.'],
   ['Bis alle oben sind. Berlin wartet sicher so lange auf Ihren Bericht.',1,'v|Sie haben eine unangenehme Art, an meine Termine zu denken. Gut, bis alle oben sind.']],
  ['Ich habe nur nach der Uhr gesehen. Wo waren wir, Herr Soldo?',
   ['Bei Ihrem Motor. Er läuft, bis der Letzte oben ist. Ich habe es nicht eilig, einen Bericht zu schreiben.',1,'v|Also gut, bis der Letzte oben ist. Aber nennen Sie es nicht eilig.'],
   ['Bei zwanzig Minuten. Einverstanden.',0,'v|Eine Stunde, Herr Soldo. Ich bin ja kein Unmensch.'],
   ['Wie lange Sie wollen. Nur bitte gleich.',0,'v|Eine Stunde, und Sie erinnern sich später, dass ich nicht gefeilscht habe.']]],
 ['stift',
  ['Damit wären wir uns einig. Oder fehlt Ihnen noch etwas?',
   ['Der Stift aus der Säule.',0,'v|Der bleibt, wo er ist. Wer zwei Winden hat, braucht mich nicht mehr.'],
   ['Sie ziehen überall den Stift heraus, Herr Doktor.',1,'v|Man sieht dann, was von allein hält.','Den aus Sarajevo hätte ich gern wieder.','0|Er greift in die Westentasche, ohne hinzusehen.','v|Ich wollte ihn vermessen.','e|Und?','0|Er antwortet ihr nicht. Den Stift legt er in meine Hand.'],
   ['Nein. Nehmen Sie das Buch.',0,'v|So schnell haben Sie in Wien nie unterschrieben.']],
  ['Sie sehen mir auf die Weste, Herr Soldo.',
   ['Zwei Bleistifte. Wie früher.',0,'v|Ordnung ist das Einzige, was man behalten kann.'],
   ['Da fehlt ein Knopf.',0,'v|Mir fehlt nie etwas. Mir wird höchstens etwas geschuldet.'],
   ['In der Tasche steckt ein Stift aus Goldbronze. Der gehört in meine Hand.',1,'0|Er sieht nach, als müsste er sich selbst überraschen.','v|Tatsächlich. Wie so etwas mitgeht.','e|Man muss es nur ziehen.','0|Er hat sie gehört. Er gibt den Stift trotzdem mir.']]],
 ['leute',
  ['Meine beiden Leute nehme ich selbstverständlich mit.',
   ['Lassen Sie sie hier. Bitte.',0,'v|Gebeten haben Sie früher nur um Aufschub.'],
   ['Wozu? Zeugen machen sich in keinem Bericht gut.',1,'v|Dieses Argument haben Sie bei mir gelernt.','Es war das einzige.'],
   ['Ich bezahle sie.',0,'v|Womit? Sie sind mir noch den Hoernes schuldig.']],
  ['Meine Leute laden gerade ein. In zwei Minuten sind wir fort.',
   ['Einen. Nur einen.',0,'v|Halbe Sachen, Herr Soldo, haben Ihnen schon die Dissertation verlängert.'],
   ['Wir schaffen es auch allein.',0,'v|Das wird man sehen. Ich nicht mehr.'],
   ['Und wenn man die beiden in Berlin fragt, was hier gesprengt wurde?',1,'v|Man wird sie nicht fragen.','Weil sie hierbleiben.','0|Er macht den Mund auf und wieder zu. Dann winkt er die beiden vom Wagen weg.']]]
];
async function preis(){
 f.anlauf=f.anlauf||{};const p=f.anlauf.preis??={};
 for(const [k,...fassungen] of posten){
  for(let n=p[k]===undefined?0:2;n<2;n++){
   const [frage,...antworten]=fassungen[n],[,gut,...zeilen]=antworten[await ask('v',frage,...antworten.map(a=>a[0]))];
   await say(...zeilen);
   if(gut){p[k]=1;break}
   if(n){p[k]=0;break}
   await say('0|Er geht zum Wagen, legt die Hand auf die Tür und kommt zurück.')
  }
 }
 f.stiftzurueck=!!p.stift;f.arbeiter=!!p.leute;
 const alles=['den Motor',p.stift&&'den Stift',p.leute&&'die beiden Männer'].filter(Boolean),liste=alles.length>1?alles.slice(0,-1).join(', ')+' und '+alles.at(-1):alles[0];
 return !await ask('v',`Also ${liste}. Und ich bekomme das Buch.`,'Abgemacht.','Das Buch bleibt vorerst bei mir.')
}
async function answerVeit(deal){
 if(deal){
  if(!await preis())return ENDE;
  await say('v|Gibt es davon eine Abschrift, Herr Soldo?','Von mir nicht.','v|Das genügt mir.');
  f.seite=true;drop('ledger');if(got('pin'))drop('pin');if(f.stiftzurueck)take('veitstift');readyRig(true);
  if(f.arbeiter)await say('0|Die beiden Arbeiter bleiben am Schacht stehen. Der Jüngere nimmt die Mütze ab.','e|Sie fragen, wo sie anfassen sollen.');
  else await say('0|Die beiden Arbeiter steigen hinten in den Wagen. Der Jüngere sieht noch einmal zum Schacht.');
  await say('Er blättert bis zum Eintrag vom dritten November. Den erkennt er sogar im Gehen.','e|Für den Preis hätte er uns bis nach Wien fahren können.','Er hat es in die Innentasche gesteckt. Direkt über der Stelle, wo man ein Gewissen vermuten würde.');
  return ENDE
 }
 f.deal=true;f.traded=false;
 note('Ich habe Veits Angebot ausgeschlagen. Für den Augenblick wartet er noch am Schacht.');
 await say('v|Der Wunsch, ausgerechnet heute ein ehrlicher Mann zu sein, kommt uns beiden ungelegen.','Einem von uns immerhin zum ersten Mal.');
 return ENDE
}
/* Die Prüfung. In der Säule steckt der Achsstift, und davor steht Veit. Solange er
   doziert, sieht er Ester nicht. Er doziert nur, wenn die Antwort falsch ist: Jede
   Belehrung bringt sie einen Schritt weiter, jede andere Antwort kostet einen. */
const exam=[
 ['In welchem Jahr erschien meine Arbeit über den römischen Nachschubweg von Salona nach Delminium?',
  ['Achtunddreißig.',1,'v|Richtig.'],
  ['Neunundzwanzig.',0,'v|Neunundzwanzig war die erste Fassung. Damals noch ohne die Karten.','v|Die Karten habe ich erst nach meiner zweiten Reise gezeichnet. Ein Kollege in Leipzig nannte sie unentbehrlich.'],
  ['Fragen Sie Frau Altarac.',1,'v|Wen?']],
 ['Was lag unter dem Fries, den Sie hier freigelegt haben?',
  ['Ein Hühnerstall.',0,'v|Hier stand ein Wachtturm, vier Meter im Quadrat. Ich habe ihn vermessen.','Haben Sie Steine gefunden?','v|Ich habe die Stelle gefunden, an der sie gelegen haben müssen.'],
  ['Dieselbe Säule, die Sie gerade bewachen.',1,'v|Ich bewache nichts, Herr Soldo. Ich stehe.'],
  ['Ein Wachtturm.',1,'v|Richtig. So steht es bei mir.']],
 ['Und was macht einen guten Ausgräber aus?',
  ['Eine gute Fotografin.',1,'v|Fotografieren kann jeder, der einen Finger hat.'],
  ['Dass er weiß, was er sucht.',1,'v|Richtig.'],
  ['Dass er zuhört.',0,'v|Zuhören, Herr Soldo, ist etwas für Sekretärinnen. Ein Ausgräber weiß, was er sucht. Sonst findet er, was da ist.','Das wäre furchtbar.','v|Es wäre vor allem nicht druckbar.']]
];
async function examine(){
 const stell=(x,y,dir)=>{roomActors.e?.remove();return dress('e',x,y,.96,dir)},halte=n=>{roomActors.e._halt=n;pose(roomActors.e,n)};
 await say('v|Drei, Herr Soldo. Sie haben noch nie alle drei beantwortet.');
 wipe();stell(236,300,1);fit(roomActors.j,512,346);face(roomActors.j,-1);
 for(let weit=0;;){
  for(const [frage,...antworten] of exam){
   const [,sieht,...zeilen]=antworten[await ask('v',frage,...antworten.map(a=>a[0]))];
   if(sieht){
    halte(3);await say(...zeilen);face(roomActors.v,-1);
    await say(weit?'0|Er dreht sich um. Ester lässt den Haken los.':'0|Er dreht sich um. Ester fotografiert die Aussicht.');
    weit=Math.max(0,weit-1);continue
   }
   halte(2);await say(...zeilen);sound(['metal','rattle','slide'][weit++]);
   await say('0|'+[,'Hinter ihm setzt Ester den Haken an.','Hinter ihm dreht sich etwas im Stein.','Hinter ihm gibt der Stein etwas her.'][weit]);
   if(weit<3)continue;
   f.pillar=true;weg('achse','pruefung');take('pin');take('hook');note('Veit hat mich geprüft, und ich bin durchgefallen. In der Zeit hat Ester den Achsstift aus der Säule geholt. Er hat nur auf mich geachtet.');
   place(s.room,s.x,s.dir,true);
   await say('0|Ester steht wieder an ihrem Platz. Ihre Hand ist zu.','v|Sie sind durchgefallen, Herr Soldo.','Zum zweiten Mal?','v|Damals habe ich beide Augen zugedrückt.','e|Er hat mich vier Minuten lang nicht gesehen. Das ist mehr, als ich für eine Belichtung brauche.');
   return ENDE
  }
  if(await ask('v','Beginnen wir noch einmal. Jahreszahlen lagen Ihnen nie.','Ich bin so weit.','Einen Augenblick noch.')){
   place(s.room,s.x,s.dir,true);
   await say('Sobald ich recht habe, hört er auf zu reden.','e|Dann irr dich.');return ENDE
  }
 }
}
async function giveHook(){
 await say('e|Mich hat er noch nicht einmal angesehen.','Das tut mir leid.','e|Mir nicht. Rede mit ihm. Lang.');
 drop('hook');f.hookEster=true;sound('metal');
 await say('e|Den Haken nehme ich. Du nimmst den Dozenten.');
 return ENDE
}
/* Der zweite Weg. Ester hält den Hebel, bis der Motor hustet und Veit hinläuft. */
async function showMotor(){
 await say('v|Mit Vergnügen. Das Fräulein kann solange den Hebel halten. Da kann sie nichts falsch machen.','Frau Altarac.','v|Wie bitte?');
 if(f.hookEster){f.hookEster=false;take('hook')}
 f.free=true;weg('achse','motor');sound('motor');place(s.room,s.x,s.dir,true);await wait(settings.fast?500:1500);sound('rattle');
 await say('0|Der Motor hustet und geht aus.','v|Sagen Sie ihr, links ist mehr, Herr Soldo.','e|Links war aus. Ich habe nachgesehen.');
 note('Ester hält den Hebel an Veits Motor. Er läuft, solange sie es nicht will. Vor der Säule steht jetzt niemand mehr.');
 return ENDE
}
async function oldWinch(k){
 if(f.rig)return say('Der Korb hängt still. Bei jedem Windstoß reibt die Aufhängung am Rand.');
 if(k!=='pin'){f.triedWinch=true;sound('rattle');return say('Eine halbe Umdrehung. Sobald Gewicht daran hängt, schlägt mir die Kurbel entgegen. Die Sperrklinke wackelt lose in der Gabel.','Zwei leere Löcher, und das Fett am Rand ist frisch. Den Stift hat erst gestern jemand herausgezogen. Weit kann er nicht sein.');}
 if(!f.dora)return say('Ein Klopfen, dicht unter meinen Sohlen. Wenn ich jetzt Gewicht auf den Schacht gebe, kommt vielleicht noch ein Stück Mauer herunter.');
 drop('pin');sound('fit');
 await say('Der Stift rastet ein. Zum ersten Mal seit vier Jahren hat wieder jemand diese Kurbel in der Hand.','Sie ziehen überall den Stift heraus, Herr Doktor.','v|Man sieht dann, was von allein hält.','Das hier hält.','v|Ich nehme an, Sie brauchen mich jetzt nicht mehr.','Sie haben immerhin die beiden Männer mitgebracht.','v|Sie sind entlassen. Beide.','e|Die beiden möchten wissen, ob wir sie brauchen.');
 if(!f.heard){
  await say('Die Ustaša hat für jeden Ihrer Wagen noch einmal bezahlt. Wie erklären Sie das Berlin?','v|Glauben Sie mir, wenn Sie für die Abwehr arbeiteten, hätten Sie inzwischen auch gelernt, Berichte zu schreiben.');
  note('Niko hat der Ustaša die Lastwagen versprochen, die Veit für die deutsche Abwehr bezahlt hat.');
 }
 readyRig(false);
}
async function descend(k){
 const frei=f.pillarNo&&!f.pillar&&!f.free&&!f.hookEster&&!f.rig;
 if(k==='hook')return frei?giveHook():say('e|Heb ihn auf. Deine Mutter zählt nach.');
 if(k==='photo')return say('e|Vom Hang aus war das alles viel weiter weg. Im Sucher hast du bequem unter meinen Fingernagel gepasst.','Ich weiß, wo du darauf hinauswillst.','e|Zumindest damals warst du ganz leicht im Zaum zu halten.');
 if(k==='ledger')return say('e|Die Zeile für den dritten November ist zweimal unterstrichen. Am dritten hast du damals deine erste Vorlesung gehalten.','Es waren acht Leute da. Einer musste den Saal abschließen.');
 const zuvor=f.dora?'David hat mit zwölf den Kirschbaum im Hof angezündet. Als er herunterfiel, hat er laut gelacht. Gerade habe ich ihn wieder lachen hören.':'Als ich das letzte Mal hier stand, hörte man bis oben, wenn im Korb einer ein Streichholz anriss. Jetzt hört man jeden Stein einzeln fallen.';
 if(frei)return talk('e','ruin.e',zuvor,()=>[['saeule','Er lässt mich nicht an die Säule.',giveHook]],{gehen:'Ich komme gleich wieder.'});
 if(!f.rig)return say(f.hookEster?'e|Frag ihn etwas. Ich brauche nur seinen Rücken.':f.free?'e|Beeil dich. Links ist nicht mehr viel.':'e|'+zuvor);
 if(f.traded)await say('e|Er hat dich gefragt.','Ja.','e|Eine Seite. Falls mich einer fragt.');
 await say('e|Ich wiege weniger.','Und wer von uns hat den Korb schon einmal wieder heraufgeholt?','e|Das war ein Huhn, Jakov.','Du hast es unversehrt hochgebracht.','e|Das war die Abmachung mit dem Huhn. Die gilt auch für dich.','Was brauchst du?','e|Dass du das Seil zweimal prüfst.');
 await montage([clip('ruin','climb','Unter dem Schachtrand','Das Seil springt aus der Führung. Jakov greift zu. Als der Korb wieder stillhängt, klebt seine rechte Hand am Hanf.',4700),clip('lake','breath','Am Roten See','Ester wirft ihr Halstuch hinterher. Unten bindet er es genau so um die Hand, wie sie es vor vierzehn Tagen fotografiert hat.',4900)]);
 place('lake',29,1);note('Das Halstuch um meine Hand. Jetzt sehe ich aus wie der Mann auf Esters Foto. Über mir ist der Korb schon wieder unterwegs.');badge();
}
function ruin(){
 hot('hole','Verschütteter Eingang',0,0,0,0,0,'Horchen',signalDora,'Im Staub sind die Abdrücke von zwei Knien. Darunter ein Stück abgebrannte Zündschnur.');
 hot('pillar','Säule am Schacht',0,0,0,0,0,'Abtasten',async k=>{
  if(f.pillar||f.rig)return say('Aus der Bohrung rieselt noch feiner Staub. Den hatte Veit bis unter die Fingernägel.');
  if(!f.free){
   const zuerst=!f.pillarNo;f.pillarNo=true;
   return say('v|Die Säule ist baufällig. Ich würde ungern Ihren Nachruf schreiben.',...(zuerst?['Im Loch steckt ein runder Eisenkopf. Er steht genau davor.']:[]))
  }
  if(k!=='hook')return say('Tief im Loch steckt ein runder Eisenkopf. Ich komme gerade mit der Fingerkuppe daran. Die ist jetzt voller Schmierfett.','Mit etwas Langem, Flachem käme ich dahinter.');
  f.pillar=true;take('pin');sound('metal');await say('Ein Dreh mit dem Haken und das Ding kullert mir direkt in die Hand. Ein Achsstift.','e|Wie alt?','Gestern hat ihn noch jemand geschmiert.');
  place(s.room,s.x,s.dir,true);
 },'In einer alten Bohrung blinkt Metall. Eine schmale Rille läuft von dort den Stein hinunter.','hook');
 hot('winch',f.traded?'Motorwinde':'Alte Seilwinde',0,0,0,0,0,'Drehen',oldWinch,()=>f.rig?'Die Zähne greifen sauber ineinander.':'Zwei leere Löcher an der Gabel. Fett am Rand, frisch und schwarz.','pin hook');
 if(!f.rig)npc('v',bargain,'Zwei Bleistifte, gleich lang, im Knopfloch das Parteiabzeichen. In Wien steckte dort immer eine Nelke.','ledger photo');
 npc('e',descend,()=>'Das Halstuch trägt sie um das Handgelenk. '+(f.rig?'Eine Hand liegt schon an der Winde.':'Veit hat noch kein einziges Mal zu ihr hinübergesehen.'),'photo ledger hook');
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
  sound('bread');
  await say('0|Drinnen wird geteilt. Dora ruft auf wie aus einem Kassenbuch.','d|Blumau, Selma.','s|Aus Graz. Die letzten zwei Jahre waren wir aus Wien.','d|Blumau, Irma.','i|Ich bin die andere. Wir haben im Chor gesungen, bis er uns abbestellt hat. Seitdem üben wir unterwegs.',
   'd|Lichtenau, Emil.','w|Uhrmacher. Zweiter Bezirk. Ihre Armbanduhr geht vier Minuten nach, Herr Doktor. Ich höre das bis hierher.','d|Lichtenau, Else.','x|Mein Mann stellt immer nur sich vor. Ich habe den Schlüssel von unserer Wohnung noch. Ich will nur, dass das jemand weiß.',
   'k|Wer hungrig ist, komme und esse.','d|Das sagt man erst nächsten Freitag.','k|Ich übe.');
  note('Selma und Irma Blumau aus Graz. Emil und Else Lichtenau aus Wien. Dora Winter. David. Ich habe die Namen zweimal nachgelesen.');
  await say('d|Sagen Sie Frau Altarac, in Split ist ein Zimmer bezahlt. Ich bekomme das Geld nicht zurück.','Das müssen Sie ihr selbst sagen.','d|Ich sage es seit Februar.');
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
 /* Fünf Mulden, über der Tür das Relief. Wessen Fassung hier gilt, bestimmt den krummen Finger. */
 const zeichen=besieh('tuer','Über der Tür am See');
 const r=await stelleHand({titel:'Die Mulde im Beschlag',text:`Fünf Finger tief im Metall. Darüber ist ${zeichen} eingeschlagen.`,relief:fassungen[relief('tuer')][2],gelenk:0,
  pruefe:(finger,gelenk)=>haltlos(krumm('tuer'),finger)||(gelenk===2?'':'Die Finger sitzen. Das Gelenk sträubt sich, als stünde ich auf der falschen Seite.')});
 if(!r)return say('Ich ziehe sie wieder heraus. Unter mir ist sehr viel Luft.');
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
 hot('lock','Bronzebeschlag',0,0,0,0,0,'Drücken',stoneDoor,()=>`Die Vertiefung hat fünf Finger. Darüber ist ${besieh('tuer','Über der Tür am See')} eingeschlagen. Nur am Handgelenk ist die Bronze heller.`,'hand fixedHand button hook');
}
async function rescue(){
 drop('fixedHand');sound('lock');wipe('flash');
 await say('Das Gelenk gibt nach. Und jetzt macht jemand von der anderen Seite mit.','d|Da sind Sie ja.','Das war die längste Sperrstunde seit Wien.','d|Ach, Gott sei Dank. David hat mir die ganze Zeit Angst gemacht, Sie wären inzwischen erwachsen.');
 await montage([clip('ruin',f.traded?'motor':'winch','Die erste Fahrt','Als David aus dem Korb steigt, bekommt Ester zuerst seinen Schuh in die Arme. Dann ihren Vetter.',4300),clip('lake','rope','Die zweite Fahrt','Selma und Irma singen auf dem Weg nach oben. Emil, der mit Else und Dora noch wartet, summt die zweite Stimme mit.',4500),clip('ruin','rope','Die dritte Fahrt','Emil und Else kommen oben an. Hinter den Männern an der Winde taucht Niko auf. Er springt in den leeren Korb.',4100)]);
 place('lake',29,1);dress('d',449,337,.95,-1);dress('n',615,302,1.03,-1);
 await say('n|Wenn du wüsstest, wie viel leichter du als Kind zu finden warst.','Wie hast du die sechs gefunden?','n|Jures Milchwagen steht seit Donnerstag bei mir im Hof. Zwischen den Kannen lag Mamas Kümmelbrot.','Du hast die Treppe gesprengt, Niko.','n|Ich habe gesagt, sie sollen warten, bis alle draußen sind.','d|Das haben Sie. Und gleich darauf haben Sie gesagt, dass der Wagen nicht mehr lange warten kann.');
 await say('n|Das rote Buch, Jakove. Wir haben noch Zeit.',f.traded?'Das Buch ist bei Veit. Seit einer Stunde schon.':'Du wirst dich diesmal an die Zahlen erinnern müssen.','n|Weißt du, was ein Semester in Wien kostet?',f.cow?'Eine Kuh. Ich weiß es seit Dienstag.':'Du hast jede Quittung aufgehoben, nicht wahr?');
 sound('rope');await say('d|Ihre Hand, Herr Soldo!','Niko, das ist mein Seil!','n|Dann bleib, wo du bist.');
 await montage([clip('lake','collapse','Am Felsentor','Die Klinge trennt das Seil. Jakov taumelt durch die Tür. Unter Nikos Schuh bricht der Sims ab. Dora bekommt Jakovs Jacke zu fassen.',4200),clip('vision','camera','Glasplatte Nr. 2','Jenseits der Schwelle eine Hand. Jetzt erkennt Jakov auch den schiefen kleinen Finger.',4000)]);
 place('threshold',50,1);note('Fünf sind oben. Dora hält mich an der Jacke fest. Mein Bruder hängt am Rand der Schwelle.');await say('n|Kleiner?','Zum letzten Mal hat er mich so genannt, als er mich auf den Zug nach Wien gesetzt hat.','n|Ich kann dich nicht sehen.');markers=true;
}
