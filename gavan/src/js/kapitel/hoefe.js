/* Kapitel VII, „Drei leere Höfe“. Tagsüber liegen sie still, nachts gehen sie. Über jeder
   Feuerstelle, jeder Tür und jedem Stein steht, wessen Fassung der Sage dort gilt:
     Hof 1  Klopfzahl          der Weg mit so vielen Kerben
     Hof 2  welcher Hof zuerst der Weg über Winterhang, Sommerhang oder Grat
     Hof 3  krummer Finger     die Hand im Grenzstein
   Wer der falschen Fassung folgt, steht um Mitternacht auf dem Pass Vranbaba und danach
   wieder vor demselben Hof. Verloren ist nichts. */
'use strict';
Object.assign(inventory,{
 wehrpass:[['wehrpass',14,'sepia(.7) saturate(.5) brightness(.8)'],'Wehrpass','Soldo, Jakov. Das Foto ist zehn Jahre alt. Der Mann darauf wollte noch gefragt werden.'],
 decke:[36,'Wolldecke','Schwer, hell, mit roten Streifen. Dahinter wird es sogar am Mittag Nacht.'],
 klammern:[46,'Zwei Wäscheklammern','Selbst geschnitzt. In jede ist ein kleines Kreuz geritzt, damit sie keiner verwechselt.'],
 kerze:[['kerze',32,'brightness(1.3)'],'Kerzenstummel','Noch zwei Finger hoch. Das reicht für ein Gebet oder für ein Relief.'],
 kohle:[['kohle',45,'brightness(.16)'],'Stück Holzkohle','Aus dem kalten Herd. Es färbt auf alles ab, nur nicht gleichmäßig.'],
 abreibung:[['abreibung',16,'grayscale(1)'],'Abreibung','Eine Seite aus dem Feldbuch, grau schraffiert.']
});
const fassungVon={kata:'Katas Fassung',gross:'Großmutters Fassung',ester:'Esters Notiz'},hangVon={winter:'Winterhang',sommer:'Sommerhang',beide:'Grat'};
const gilt=ort=>`${reliefWort(ort)[0].toUpperCase()+reliefWort(ort).slice(1)}. Hier gilt ${fassungVon[relief(ort)]}.`;
/* Ein falscher Weg kostet die halbe Nacht. Das Feldbuch streicht ihn durch. */
function irrweg(ort,was){const g=sage();g.irr||=[];if(!g.irr.some(([o,w])=>o===ort&&w===was)){g.irr.push([ort,was]);s.newNote=true}}
async function umweg(ort,was){
 irrweg(ort,was);await reise(ort==='hof1'?'irr1':'irr2');place(s.room,s.x,s.dir,true);
 await say('e|Den Hof kenne ich.','Von oben sieht er anders aus.','e|Vier Stunden anders.');
 note(`Falscher Weg: ${was}. Er führt zum Pass Vranbaba, und dort erzählt man eine andere Sage.`)
}
async function hoefeStart(){
 for(const k of Object.keys(fassungen))erzaehlt(k);
 if(f.bleistift&&!got('bleistift'))s.bag.push('bleistift');
 note('2. April. Der erste Hof am Zavelim. Tagsüber bleiben wir liegen, nachts gehen wir. Vier Teller stehen auf dem Tisch.');
 await say('Die Tür war nur angelehnt.','e|Vier Teller. Und mehr Löffel als Teller.','Mama sagt, die Söhne arbeiten im Ausland. Die Alten sind im Winter nachgezogen.','e|Und vorher haben sie noch gedeckt.','Vielleicht wollten sie nur kurz weg.','0|Draußen wird der Himmel grau. Unten auf der Straße fährt ein Wagen, langsam.')
}
function hoefeQuestion(){
 if(s.room==='keller')return kellerQuestion();
 const ort={tischhof:'hof1',pferdehof:'hof2',grenzhof:'hof3'}[s.room],w=relief(ort),hang=hangVon[angabe('hof',w)];
 if(s.room==='tischhof'){
  if(!f.hof1){
   if(f.abend)return ['Was steht über dem Herd?','Sieh dir jetzt das Feld über dem Herd an. Die Sonne fällt flach durch die Tür.','Auf einen Stein muss Licht von der Seite fallen.'];
   const rest=f.zu?f.flach?`Reibe das Feld mit ${f.bleistift?'dem Bleistift':'der Holzkohle aus dem Herd'} ab.`:'Halte die Kerze an das Feld über dem Herd.':'Nimm die Decke von der Truhe, die Klammern vom Fenster und die Kerze von der Bank hinter dem Tisch. Hänge mit Decke und Klammern das Fenster zu und halte dann die Kerze an das Feld.';
   return ['Was steht über dem Herd?',rest+' Zweiter Weg: Warte an der Haustür, bis es Abend wird.','Der Stein ist flach gearbeitet. Es fehlt Licht von der Seite, aber keines, das man unten auf der Straße sieht.']
  }
  return ['Welcher Weg führt zum zweiten Hof?',`Geh zur Haustür. Über dem Herd steht ${reliefWort(ort)}, dort gilt also ${fassungVon[w]}: ${oft[angabe('klopf',w)].toLowerCase()} geklopft. Nimm den Weg mit ${zahlwort[angabe('klopf',w)].toLowerCase()} Kerben.`,'An jedem Weg steht, wie oft geklopft wurde.']
 }
 if(s.room==='pferdehof'){
  if(!f.korporal)return ['Wie kommt der Korporal an dem Pferd vorbei?',(f.tuch?'':'Sieh nach dem Pferd und bitte dann Ester um ihr Kopftuch. ')+'Öffne die Haustür, sag, dass ihr Grenzsteine vermesst, und rede ohne Pause und ohne Gegenfrage weiter. Zweiter Weg: Zeig ihm deinen Wehrpass.','Was das Pferd nicht sieht, regt es nicht auf. Und was einen Mann langweilt, hält er nicht lange aus.'];
  if(!f.pferdweg)return ['Wie geht es weiter?','Sprich mit dem Jungen. Er kennt den Weg zum dritten Hof.','Der Junge ist uns etwas schuldig. Er weiß es auch.'];
  return f.hof2?['Über welchen Hang geht es weiter?',`Geh zur Haustür. Im Türsturz steht ${reliefWort(ort)}, dort gilt also ${fassungVon[w]}. Nimm den Weg über den ${hang}.`,'Man geht dort, wo es zuerst versunken ist. Was schon unten ist, fällt nicht mehr.']
   :['Über welchen Hang geht es weiter?','Sieh dir das Relief im Türsturz an.','Der Junge sagt nichts mehr. Der Stein über der Tür schon.']
 }
 if(!f.rinne)return ['Wo geht es hinunter zum See?',`Lege die Bronzehand in die Mulde im Grenzstein. Darüber steht ${reliefWort(ort)}, dort gilt also ${fassungVon[w]}: Krümme nur den ${mitFinger[angabe('finger',w)]}. Zweiter Weg: Reibe die Mulde erst mit Bleistift, Kohle oder der Abreibung durch.`,'Die Mulde hat fünf Finger, und einer davon ist kürzer.'];
 return ['Wie weit ist es noch?','Nimm den Weg zum See.','Die Rinne zeigt hangabwärts.']
}
function hoefeCombine(a,b){
 const both=(x,y)=>[a,b].includes(x)&&[a,b].includes(y);
 if(both('decke','klammern'))return say('Zusammen ergeben sie einen sehr dicken Vorhang. Es fehlt nur noch das Fenster.');
 if(both('kerze','bleistift')||both('kerze','kohle'))return say('Eins macht Licht, das andere macht Schatten. Beides gehört an den Stein.');
 if(both('wehrpass','ledger'))return say('In dem einen stehe ich, im anderen Niko. Beide Bücher hätte ich lieber nicht dabei.');
 if(both('parcel','kerze'))return say('e|Noch nicht. Das Brot ist für sechs.')
}
/* Veits Pflöcke. Er hat den Weg zum See für seine Wagen abgesteckt. */
const kilometer={tischhof:['elf','eine Elf'],pferdehof:['sieben','eine Sieben'],grenzhof:['zwei','eine Zwei']},steckt=()=>!(f.gezogen||[]).includes(s.room);
async function pflock(){
 const n=(f.gezogen||[]).length;
 await say(`Frisches Holz, oben glatt gesägt. Darauf ${kilometer[s.room][1]}, sehr dünn und sehr gerade.`,...(f.pfahl?['e|Er ist gründlich.']:['e|So spitz schreibt nur einer.','Kilometer bis zum See. Er hat die Strecke für seine Wagen abgesteckt.']));
 f.pfahl=true;
 if(await ask('j','Der Pflock sitzt locker.','Herausziehen.','Stecken lassen.'))return say('Soll er glauben, dass hier niemand war.');
 f.gezogen=[...(f.gezogen||[]),s.room];sound('slide');applyChanges();
 await say(['Ohne den fährt hier mancher geradeaus.','Der zweite. Das Loch trete ich zu.','Das war der letzte. Jetzt findet nur noch her, wer hierhergehört.'][n],...(n<2?[]:['e|Und wer fünf Finger hat.']));
 if(n===2){f.pfloecke=true;weg('pfloecke','alle');note('Alle drei Pflöcke sind gezogen. Veits Wagen werden den See suchen müssen.')}
}
const pflockDa=()=>{if(steckt())hot('pflock','Holzpflock',0,0,0,0,0,'Anfassen',pflock,'Zu neu für dieses Haus.')};

/* Hof 1. Mittwoch. Das Feld über dem Herd braucht Licht von der Seite. */
const loch=()=>{const k=gemalt+'-ohnepflock';if(!steckt()&&gibt(k))$('changes').insertAdjacentHTML('beforeend',auflage(k))};
raumbild.tischhof=()=>{
 zustandswechsel();const c=$('changes');
 if(f.zu)stage.dataset.dunkel=3;else delete stage.dataset.dunkel;
 if(f.zu&&!gibt('tischhof-decke'))c.insertAdjacentHTML('beforeend',auflage('tischhof-decke','Decke am Fenster',203,92,108,110));
 if(got('decke')&&gibt('tischhof-decke'))c.insertAdjacentHTML('beforeend',stueck('tischhof-decke',18,278,204,150));
 if(gelesen('hof1'))steinzeichen(relief('hof1'),787,139,88,66,f.zu?.3:.7);
 if(f.flach&&f.zu)c.insertAdjacentHTML('beforeend','<i class="kerzenschein"></i>');
 loch()
};
async function streife(){
 sound('motor');await say('0|Ein kleines Licht in einem leeren Haus. Man sieht es bis hinunter.','0|Der Wagen hält.','e|Aus.');
 sound('cloth');await say('0|Wir zählen beide. Ester ist bei neunzig, als er weiterfährt.','Sie haben entschieden, dass hier keiner wohnt.','e|Das haben andere auch schon entschieden.');
}
async function lies(wie){
 const wort=besieh('hof1','Am ersten Hof, über dem Herd');f.hof1=true;weg('tisch',wie);
 if(wie==='kerze'){sound('write');take('abreibung');await say('0|Ich schraffiere, bis die Mine warm wird. Aus dem Grau kommt etwas hoch.')}
 else{sound('reveal');await say('0|Die Sonne läuft über den Boden, den Herd hinauf und bleibt im Stein hängen.')}
 await say(`${wort[0].toUpperCase()+wort.slice(1)}.`,{kata:'e|Das ist die Fassung deiner Mutter. Der mit der Kruste.',gross:'e|Der Kohlstrunk. Deine Großmutter hätte recht behalten.',ester:'e|Eine leere Hand. Das ist mein Hirte.'}[relief('hof1')],'Dann weiß ich, wem man in diesem Haus geglaubt hat.');
 note(`Über dem Herd im ersten Hof ist ${wort} eingeschlagen. ${fassungVon[relief('hof1')]} gilt hier.`)
}
async function tag1(){
 wipe();f.abend=true;f.zu=false;drop('decke','klammern','kerze','kohle');place('tischhof',s.x,s.dir,true);
 await say('0|Ester liegt auf der Truhe und sieht an die Decke. Es ist der längste Tag seit Mostar.','e|Sie würde den Mörser einpacken.','Deine Mutter?','e|Vier Kilo. Und dann sagen, dass sie nichts mitnimmt.','Und du?','e|Drei Platten, ein Hemd, die Schere. Ich habe es durchgerechnet.','Seit wann rechnest du das?','e|Seit Oktober. Jeden Abend ein anderes Zimmer.','0|Sie zählt noch einmal die Teller.','e|In fremden Zimmern geht es leichter.');
 await say('Die Sonne steht tief. Die Tür geht nach Westen.')
}
function tischhof(){
 hot('teller','Vier Teller',0,0,0,0,0,'Anfassen',()=>say('Unter dem dritten liegt eine Bohne.','e|Ein Kind. Erwachsene verstecken nichts unter Tellern.'),'Der Staub liegt auch auf den Löffeln.');
 if(!got('kerze')&&!f.flach&&!f.abend)hot('kerze','Kerzenstummel',0,0,0,0,0,'Nehmen',()=>{take('kerze');return say('Er ist unter den Tisch gerollt und auf der hinteren Bank liegen geblieben. Zwei Finger hoch. Streichhölzer habe ich noch vier.')},'Auf der Bank hinter dem Tisch liegt etwas, halb im Dunkeln.');
 hot('fenster','Kleines Fenster',0,0,0,0,0,f.zu||f.abend||got('klammern')?'Hinaussehen':'Klammern nehmen',async k=>{
  if(f.zu)return say('Kein Strich Licht. Von unten ist dieses Haus jetzt leer.');
  if(f.abend)return say('Unten ist nichts mehr zu sehen. Die Straße liegt schon im Schatten.');
  if(k==='decke'||k==='klammern'){
   if(!got('klammern'))return say('Die Decke rutscht sofort wieder herunter. Hinter dem Fensterladen hängt eine Schnur mit zwei Klammern.');
   if(!got('decke'))return say('Zwei Klammern halten noch keine Nacht draußen. Dazu brauche ich etwas Dickes.');
   f.zu=true;drop('decke','klammern');sound('cloth');applyChanges();return say('Eine Klammer links, eine rechts.','e|Jetzt sieht es aus, als wohnte hier jemand.')
  }
  if(!got('klammern')){take('klammern');return say('Hinter dem Laden hängt eine Schnur, daran noch zwei Klammern. Die Wäsche haben sie mitgenommen.')}
  return say('Dreihundert Meter tiefer liegt die Straße. Alle halbe Stunde fährt dort einer langsam vorbei.','e|Der sucht nicht nach Wild.')
 },'Von hier sieht man die Straße. Von der Straße sieht man das hier.','decke klammern kerze');
 if(!got('decke')&&!f.zu&&!f.abend)hot('truhe','Truhe',0,0,0,0,0,'Öffnen',()=>{take('decke');sound('drawer');applyChanges();return say('Ich nehme die Wolldecke herunter und sehe hinein. Innen im Deckel stehen ein Datum und zwei Namen. Darunter nichts.','e|Das gute Bettzeug ist weg. Sie haben richtig gepackt.')},'Eine Aussteuertruhe. Obenauf liegt eine Wolldecke, Kante auf Kante.');
 hot('herd','Kalter Herd',0,0,0,0,0,'Anfassen',()=>{
  if(!got('bleistift')&&!got('kohle')&&!f.hof1&&!f.abend){take('kohle');return say('In der Asche liegt noch ein Stück Kohle. Damit kann man schreiben, wenn man nicht eitel ist.')}
  return say('Kalt seit Monaten.','e|Feuer machen wir keins.','Nein.')
 },'Ein paar verkohlte Scheite. Das letzte Feuer ist allein ausgegangen.');
 hot('relief','Feld über dem Herd',0,0,0,0,0,'Abtasten',async k=>{
  if(f.hof1)return say(gilt('hof1'));
  if(f.abend)return lies('abend');
  if(k==='kerze'){
   if(!f.zu)return streife();
   f.flach=true;sound('fire');return say('Ich halte die Flamme flach an die Wand. Jede Kerbe wirft einen Schatten. Es sind zu viele.','e|Reib es durch. Papier lässt das Unwichtige weg.')
  }
  if(k==='bleistift'||k==='kohle')return f.flach?lies('kerze'):say('Im Dunkeln schraffiere ich den halben Kamin.');
  return say('Ein glattes Feld, so groß wie eine Tafel. Mit den Fingern spüre ich Kerben. Mit den Augen nichts.','e|Dir fehlt Licht von der Seite.','Licht haben wir. Es darf nur keiner sehen.')
 },()=>f.hof1?gilt('hof1'):'Ein blankes Steinfeld über der Feuerstelle. Zu glatt für Zierde.','kerze bleistift kohle');
 hot('haken','Leerer Haken',0,0,0,0,0,'Anfassen',()=>say('Blank gerieben, neben der Tür. Hier hing der Schlüssel.','e|Hier hat jemand den Schlüssel mitgenommen, als käme er wieder.','Vielleicht kommt er wieder.','e|Meine Mutter schließt auch zweimal ab.'),'Ein Haken für genau einen Schlüssel. Einen großen.');
 pflockDa();
 hot('tuer','Haustür',0,0,0,0,0,f.abend?'Aufbrechen':'Warten',async()=>{
  if(!f.abend){if(await ask('j','Draußen wird es hell. Vor der nächsten Nacht können wir nicht weiter.','Wir warten.','Noch nicht.'))return;return tag1()}
  if(!f.hof1)return say('Hinter dem Haus gehen drei Wege ab. An jedem liegt ein Stein mit Kerben. Zwei, drei, vier.','e|Und über dem Herd scheint gerade die Sonne.');
  const n=[2,3,4],a=await ask('j','Drei Wege, an jedem ein Stein mit Kerben. Wie oft hat es geklopft?','Zwei Kerben.','Drei Kerben.','Vier Kerben.','Noch nicht.');
  if(a>2)return;
  if(n[a]!==angabe('klopf',relief('hof1')))return umweg('hof1',`Der Weg mit ${zahlwort[n[a]].toLowerCase()} Kerben`);
  await say('e|Wenn er sich geirrt hat, dein Steinmetz?','Dann hat er sich vor vierhundert Jahren geirrt. Die Wege haben sich daran gewöhnt.');
  await reise('hof2');place('pferdehof',40,1);await hof2Start();badge()
 },()=>f.abend?'Die Sonne liegt auf der Schwelle.':'Sie geht nach Westen. Jetzt ist dort noch Nacht.');
 npc('e',k=>k==='wehrpass'?say('e|Auf dem Bild hast du noch Hoffnung.','Auf dem Bild habe ich noch Haare in der Stirn.'):talk('e','hof1.e','Ich habe noch nie in einem Haus gewartet, in dem ich niemanden fragen konnte, ob ich darf.',()=>[
  ['weit','Wie geht es deinen Füßen?',()=>say('e|Acht Kilometer. Der linke sagt zehn.','Und der rechte?','e|Der spricht nicht mehr mit mir.')],
  ['david','Woran denkst du?',()=>say('e|An Davids Schuhe. Er hat nur die guten mitgenommen.','Für den Hafen?','e|Für Split. Er wollte aussehen wie einer, der dort wohnt.')],
  f.hof1&&['wege','Welchen Weg nimmst du?',()=>say('e|Den, der klopft.','Das hilft mir nicht.','e|Doch. Du musst nur wissen, wie oft.')]
 ]),'Sie hat sich auf keine der beiden Bänke gesetzt.','wehrpass abreibung')
}

/* Hof 2. Donnerstag. Ein Pferd in der Stube und ein Korporal vor der Tür. */
raumbild.pferdehof=()=>{
 loch();steinzeichen(relief('hof2'),467,122,62,46);if(f.pferdweg)return;const n=f.tuch?1:0,bild='figur-pferd',da=gibt(bild);
 $('changes').insertAdjacentHTML('beforeend',`<div class="pferd${da?'':' feld skizze'}${f.tuch?' still':''}" style="left:${pcX(540)}%;top:${pcY(150)}%;width:${pcX(300)}%;height:${pcY(240)}%${da?`;background-image:url('${art(bild)}');background-size:200% 100%;background-position:${n*100}% 0`:''}">${da?'':`<span>Pferd${f.tuch?', Tuch über den Augen':''}<br>Bild fehlt noch</span>`}</div>`)
};
async function hof2Start(){
 note('3. April. Im zweiten Hof steht ein Pferd in der Stube. Unten im Tal holt die Armee Pferde.');
 await say('In der Stube steht ein Pferd.','q|Das ist kein Pferd.','Was ist es dann?','q|Ein Schrank.','e|Der Schrank frisst gerade deinen Ärmel, Jakov.','0|Zehn Jahre alt, die Weste vom Vater. In der Hand hält er ein Halfter.');
 await say('q|Die holen alle Pferde. Unten stehen schon vierzig.','Die Armee?','q|Vater ist auch schon da. Den haben sie zuerst geholt.','e|Und wer ist bei dir?','q|Großvater. Er holt uns heute Nacht. Er sagt, man geht nur dort, wo es zuerst versunken ist. Was schon unten ist, fällt nicht mehr.');
 sound('step');await say('0|Draußen knirscht Kies. Jemand kommt den Weg herauf, allein und nicht in Eile.','q|Der mit dem Heft.')
}
const korporalRunden=[
 [['Vom Museum. Und was macht das Museum in einem Stall?',
   ['Grenzsteine. Der Hof hat vier, und der dritte ist bemerkenswert.',1,'o|Bemerkenswert.','In jeder Hinsicht.'],
   ['Wir ruhen uns aus.',0,'o|Ausruhen. Das täte ich auch gern.'],
   ['Was sucht die Armee denn hier?',0,'o|Pferde.']],
  ['Da bin ich wieder. Wo waren wir, Herr Doktor?',
   ['Sie wollten gerade gehen.',0,'o|Wollte ich das?'],
   ['Beim dritten Grenzstein. Er ist älter als der Hof.',1,'o|Älter als der Hof.','Deutlich älter.'],
   ['Ich dachte, Sie wüssten es noch.',0,'o|Ich weiß es. Ich höre nur gern zu.']]],
 [['Und woran sieht man das?',
   ['Das ist schwer zu erklären.',0,'o|Lassen Sie sich Zeit.'],
   ['An der Kante. Sie ist von Hand geschlagen, nicht gesägt. Ich habe sechs Seiten darüber.',1,'o|Sechs.','Einseitig beschrieben.'],
   ['Wollen Sie ihn sehen?',0,'o|Gern. Ist er drinnen?']],
  ['Sechs Seiten, sagten Sie.',
   ['Sieben, mit den Fußnoten. In der vierten geht es um Moos.',1,'o|Um Moos.','Auf der Nordseite.'],
   ['Ungefähr.',0,'o|Ungefähr. So genau nehmen Sie das.'],
   ['Hören Sie etwas?',0,'o|Jetzt, wo Sie fragen.']]],
 [['Gibt es denn viele, die das lesen?',
   ['Wollen Sie ein Exemplar?',0,'o|Haben Sie eins da?'],
   ['Nein.',0,'0|Er nickt. Es wird sehr still.'],
   ['Drei Bände sind erschienen. Der vierte behandelt nur Ecken.',1,'o|Nur Ecken.','Da trennt sich die Spreu vom Weizen.']],
  ['Und damit verdient man Geld?',
   ['Mit Steinen nicht. Aber mit dem Streit darum. Ich könnte Ihnen die Prozesse der Reihe nach aufzählen.',1,'o|Der Reihe nach.','Ich fange mit dem ältesten an.'],
   ['Haben Sie selbst Land?',0,'o|Einen Streifen. Und was darauf steht.'],
   ['Wenig.',0,'o|Wie überall.']]]
];
/* Ein Schnauben. Der Korporal hat es gehört. Er hatte selbst einmal eins. */
async function schnaubt(){
 sound('cloth');
 await say('0|Hinter mir schnaubt der Schrank.','0|Der Korporal sieht an mir vorbei ins Dunkel. Er lässt sich Zeit.',...[['o|Meine hieß Zora. Die hat auch immer gedacht, man hört sie nicht.','o|Ich gehe einmal ums Haus. Das dauert. Dann klopfe ich noch einmal.'],['o|Zora hat Türen aufgemacht. Mit dem Maul. Den Riegel, dann die Klinke.','o|Ich sehe nach dem Brunnen. Danach komme ich wieder und frage.'],['o|Im Februar haben wir sie verkauft.','o|Ich gehe noch eine Runde.']][Math.min(2,(f.runden||0))]);
 f.runden=(f.runden||0)+1
}
/* Der Korporal steht in der offenen Tür, sobald das Bild dazu gemalt ist, sonst davor. */
function anDerTuer(){if(gibt('pferdehof-offen')){kulisse('pferdehof-offen');el('changes');raumbild.pferdehof()}return dress('o',469,316,1,1)}
async function korporalKommt(){
 sound('knock');const o=anDerTuer();
 const a=await ask('o',f.runden?'So. Ich frage noch einmal. Steht hier ein Pferd?':'Guten Tag. Ich schreibe Pferde auf. Steht hier eins?','Landesmuseum Sarajevo. Wir vermessen Grenzsteine.','Hier ist mein Wehrpass.','Ja. Es steht in der Stube.','Einen Augenblick, bitte.');
 const fort=()=>{o.remove();delete roomActors.o;place(s.room,s.x,s.dir,true)};
 if(a===3){await say('o|Bitte. Ich habe heute nur noch diesen Hof.');return fort()}
 if(a===1)return zeigeWehrpass(fort);
 if(a===2){
  f.pferdweg=f.korporal=true;
  await say('0|Der Junge sagt nichts. Er zieht das Halfter ein Loch weiter, damit es nicht scheuert.','o|Ich gebe eine Quittung.','q|Davon haben wir schon eine.');
  sound('step');wipe();fort();
  await say('0|Der Korporal führt es den Hang hinunter. Er geht auf der Talseite, damit es den besseren Weg hat.','e|Die Quittung hat er dir gegeben.','Ja.','e|Nicht dem Jungen.');
  note('Ich habe das Pferd hergegeben. Der Junge redet nicht mehr mit mir. Den Weg muss uns der Stein über der Tür sagen.');return
 }
 if(!f.tuch){await say('o|Grenzsteine.','Vier Stück. Der dritte ist bemerkenswert.');await schnaubt();return fort()}
 if(!await ueberzeuge('korporal','o',korporalRunden)){await schnaubt();return fort()}
 f.korporal=true;weg('pferd','vortrag');
 await say('0|Er klappt sein Heft zu.','o|Herr Doktor, ich habe unten vierzig Pferde und Futter für zehn.','0|Er beugt sich vor und nimmt mir einen Strohhalm vom Ärmel.','o|Ich schreibe: Grenzsteine. Vier Stück.');
 fort();await nachher()
}
async function zeigeWehrpass(fort){
 f.korporal=f.notiert=true;weg('pferd','wehrpass');sound('page');
 await say('o|Soldo, Jakov. Reserve.','0|Hinter mir schnaubt es. Er hebt nicht einmal den Kopf.','o|Haben Sie keinen Bescheid bekommen?','Ich bin seit einer Woche unterwegs.','o|Das sind wir alle. Ich muss Sie aufschreiben, Herr Doktor.');
 sound('write');await say('o|Soldo mit einem l?','Mit einem.','o|Man wird Sie finden.');fort();
 await say('e|Du hast ihm deinen Namen gegeben.','Er brauchte etwas für seine Liste.','e|Ich kenne Leute, die würden viel dafür geben, auf keiner zu stehen.','Ich weiß.');
 note('Mein Name steht jetzt im Heft eines Korporals. Das Pferd steht nicht darin.');await nachher()
}
const nachher=()=>say('q|Ist er weg?',...(f.notiert?['Er hat mich aufgeschrieben.','q|Als Pferd?','So ungefähr.']:['Er hat Grenzsteine aufgeschrieben.','q|Wir haben gar keine Grenzsteine.','Das merkt er erst im Tal.']));
async function aufbruch2(mitJunge){
 await say('0|Wir warten, bis man die eigene Hand nicht mehr sieht.');
 if(mitJunge){
  sound('step');await say(`q|Da lang. Immer ${{winter:'über den Winterhang',sommer:'über den Sommerhang',beide:'auf dem Grat, zwischen den Hängen'}[angabe('hof',relief('hof2'))]}. Bis ein Stein kommt, der eine Hand hat.`,'e|Kommst du allein zurecht?','q|Ich bin nicht allein.','0|Er klopft dem Schrank auf den Hals.');
 }else{
  const k=['winter','sommer','beide'],a=await ask('j','Drei Wege. Welcher Hof ist zuerst versunken?','Über den Winterhang.','Über den Sommerhang.','Auf dem Grat dazwischen.','Noch nicht.');
  if(a>2)return;
  if(k[a]!==angabe('hof',relief('hof2')))return umweg('hof2',['Der Weg über den Winterhang','Der Weg über den Sommerhang','Der Weg auf dem Grat'][a]);
  await say('0|Der Junge sieht uns nach. Er winkt nicht.')
 }
 await reise('hof3');place('grenzhof',34,1);await hof3Start();badge()
}
function pferdehof(){
 if(!f.pferdweg)hot('pferd','Pferd',0,0,0,0,0,'Beruhigen',()=>{
  if(f.tuch)return say(f.korporal?'Es steht da wie ein Schrank.':'Es lässt den Kopf hängen und wartet. So ruhig war ich nicht einmal vor dem Examen.');
  f.scheu=true;return say('Bei jedem Schritt draußen stellt es die Ohren auf.','q|Es sieht den Spalt unter der Tür. Wenn es nichts sieht, hört es auch nichts.','Das kenne ich aus der Verwaltung.')
 },'Klein, dunkelbraun, Winterfell. Es füllt die halbe Stube und tut, als wäre es nicht da.');
 hot('fenster','Verhängtes Fenster',0,0,0,0,0,'Hinaussehen',()=>say(...(f.korporal?['Der Weg ist leer. Ganz unten glänzt etwas. Vierzig Rücken in der Sonne.']:['Ein Korporal, unrasiert, mit einem Heft in der Hand. Er bleibt stehen und verschnauft.','e|Allein?','Allein. Und freundlich. Das wird schwieriger.'])),'Ein Sack mit einem Loch, gerade groß genug für ein Auge.');
 hot('krippe','Krippe',0,0,0,0,0,'Anfassen',()=>say('Das gute Heu. In der Stube, damit es keiner riecht.','q|Großvater schläft solange im Stall.'),'Aus dem Stall hereingetragen, zusammen mit dem Pferd.');
 hot('bank','Bank',0,0,0,0,0,'Anfassen',async()=>{
  if(f.gemessen)return say('Sieben Striche im Putz. Der letzte ist noch hell.');
  await say('Sechs Striche im Putz über der Bank, mit dem Nagel geritzt. Jeder ein Stück höher als der letzte.',...(f.pferdweg?['Dieses Jahr hat noch keiner gemessen.']:['q|Das bin ich. Dieses Jahr hat noch keiner gemessen.','e|Stell dich hin.','0|Ester legt ihm die flache Hand auf den Kopf. Ich ritze den siebten.']));
  if(!f.pferdweg)f.gemessen=true
 },'Unten abgewetzt, oben glatt.');
 hot('relief','Relief im Türsturz',0,0,0,0,0,'Nähertreten',async()=>{
  const wort=besieh('hof2','Am zweiten Hof, im Türsturz');
  if(!f.hof2){f.hof2=true;note(`Im Türsturz des zweiten Hofs ist ${wort} eingeschlagen. ${fassungVon[relief('hof2')]} gilt hier.`)}
  return say(gilt('hof2'),'e|Dann sag mir, was zuerst versunken ist.')
 },'Im Streiflicht der Türritze steht ein Zeichen.');
 pflockDa();
 hot('tuer','Haustür',0,0,0,0,0,f.korporal?'Aufbrechen':'Öffnen',async k=>{
  if(!f.korporal){if(k==='wehrpass'){sound('knock');const o=anDerTuer();return zeigeWehrpass(()=>{o.remove();delete roomActors.o;place(s.room,s.x,s.dir,true)})}return korporalKommt()}
  if(!f.pferdweg)return say('e|Frag ihn. Er wohnt hier.');
  if(!f.hof2)return say('Drei Wege. Einer über den Winterhang, einer über den Sommerhang, einer auf dem Grat.','e|Der Junge fragt dich gerade nicht, welchen du nimmst.');
  return aufbruch2(false)
 },()=>f.korporal?'Der Kies ist still.':'Davor atmet jemand, der den Berg nicht gewohnt ist.','wehrpass');
 npc('q',()=>{
  if(f.pferdweg)return say('0|Er sitzt auf dem Platz, wo es gestanden hat.','Es hat den besseren Weg bekommen.','0|Er sieht auf das Halfter in seiner Hand.');
  return talk('q','hof2.q',f.korporal?'Ihr könnt jetzt gehen. Ich zeige euch, wo.':'Nicht so laut. Der Schrank ist schreckhaft.',()=>[
   ['wo','Ester möchte dich etwas fragen.',()=>say('e|Wie heißt er denn, dein Schrank?','q|Das sage ich nicht. Wo wohnst du?','e|In Sarajevo.','q|Und warum gehst du dann hier?','e|Das frage ich mich seit zwei Tagen.')],
   ['vater','Wo ist deine Mutter?',()=>say('q|In Sinj, bei der Tante. Sie kommt, wenn der Kleine da ist.','Und bis dahin?','q|Bis dahin bin ich der Mann.','e|Dann iss etwas.')],
   ['sage','Was ist hier versunken?',()=>say('q|Dem Gavan seine Höfe. Großvater sagt, man hört sie noch, wenn man das Ohr auf den Boden legt.','Und?','q|Ich höre immer nur den Schrank.')],
   f.korporal&&['weg','Zeig uns den Weg.',async()=>{await aufbruch2(true);return ENDE}]
  ])
 },'Er steht so, dass man erst an ihm vorbeimuss.','wehrpass');
 npc('e',()=>talk('e','hof2.e','Er hat ihm Heu in die Krippe gelegt. Das gute.',()=>[
  f.scheu&&!f.tuch&&['tuch','Es darf die Tür nicht sehen. Hast du etwas?',async()=>{
   f.tuch=true;sound('cloth');applyChanges();await say('e|Mein Kopftuch. In Split war es für die Kirche.','0|Sie legt es dem Pferd über die Augen und bindet es unter dem Halfter fest. Das Pferd seufzt.','q|Jetzt sieht er aus wie Großmutter.')
  }],
  ['junge','Er ist zehn.',()=>say('e|David war auch zehn, als er beschlossen hat, auf alle aufzupassen.','Und?','e|Er hat nicht damit aufgehört.')],
  ['angst','Der Mann da draußen ist kein schlechter Kerl.',()=>say('e|Das sagst du, weil er ein Heft hat und kein Gewehr.','Mit dem Heft hat er vierzig Pferde geholt.','e|Dann rede mit ihm über das Heft.')]
 ]),()=>f.tuch?'Ohne Kopftuch friert sie an den Ohren. Sie sagt es nicht.':'Das helle Kopftuch hat sie seit Split nicht abgenommen.')
}

/* Hof 3. Freitag, Abend. Der Stein vor dem Haus nimmt eine Hand. */
raumbild.grenzhof=()=>{zustandswechsel();if(f.schein&&!gibt('grenzhof-schein'))$('changes').insertAdjacentHTML('beforeend',auflage('grenzhof-schein','Staub und Feuerschein',620,60,300,90));steinzeichen(relief('hof3'),511,264,46,34,.8,405.5);loch()};
async function hof3Start(){
 note('4. April, abends. Der dritte Hof hat kein Dach mehr. Davor steht ein Stein mit einer Mulde für eine Hand.');
 await say('Kein Dach. Nur der Stein davor steht noch gerade.','e|Hier hat schon lange keiner mehr einen Schlüssel.','0|Wir haben den Tag hinter der Mauer verschlafen. Jetzt geht die Sonne unter.')
}
async function grenzstein(k){
 if(f.rinne)return say('Er steht jetzt eine Handbreit weiter links. Für einen Grenzstein ist das ein Skandal.');
 if(['bleistift','kohle','abreibung'].includes(k)){
  const n=angabe('finger',relief('hof3'));f.mulde=true;sound('write');
  return say('Ich lege Papier in die Mulde und reibe, bis der Umriss steht.',`Fünf Finger. Vier sind lang. Der ${[,'Zeigefinger','Mittelfinger','Ringfinger','kleine Finger'][n]} ist nur halb so tief.`,'e|Und dafür braucht ihr Sagen?')
 }
 if(k!=='hand')return say('Ich lege meine Hand hinein. Zu groß an allen Seiten. Der Stein ist anderes gewohnt.');
 const wort=besieh('hof3','Am dritten Hof, im Grenzstein');
 const r=await stelleHand({titel:'Die Mulde im Grenzstein',grund:'stein',text:`Fünf Finger tief im Stein. Darüber ist ${wort} eingeschlagen.`,relief:fassungen[relief('hof3')][2],pruefe:finger=>haltlos(krumm('hof3'),finger)});
 if(!r)return say('Ich nehme sie wieder heraus. Der Stein hat Zeit.');
 f.rinne=true;weg('mulde',f.mulde?'papier':'sage');sound('stone');await tut('schiebt',[[0,.3],[1,.5],[2,1]]);
 await say('0|Der Stein gibt nach. Er dreht sich um eine Handbreit und bleibt stehen.','Darunter läuft eine Rinne. Schnurgerade hangabwärts.','e|Und die hat in vier Wochen keiner von uns gefunden.','Wir haben oben gesucht.');
 note('Der Grenzstein dreht sich, wenn man ihm die richtige Hand gibt. Darunter zeigt eine Rinne zum See.')
}
async function derSchlag(){
 await say('e|Sonntag esse ich bei meiner Mutter.','Das schaffst du nicht.','e|Ich habe ihr gesagt, Sonntag.','Welchen?','e|Das habe ich offengelassen. Ich bin ja nicht dumm.','0|Sie lacht. Ich habe das seit Mostar nicht gehört.');
 f.schein=true;sound('collapse');wipe('flash');applyChanges();await Promise.all([inDieKnie(),tut('deckung',[[1,.4],[2,1.4],[1,.5]],roomActors.e)]);
 await say('0|Zuerst spüre ich es in den Knien. Dann kommt der Ton.','e|Das war kein Gewitter.','Nein.','e|Wie weit ist es noch?','Zwei Kilometer. Im Dunkeln die halbe Nacht.','0|Sie hat die Kamera schon umgehängt.');
 note('Vom See kam ein dumpfer Schlag. Danach stand Staub in der Luft, und darunter brannte etwas.');
 await kellerStart()
}
function grenzhof(){
 hot('stein','Grenzstein',0,0,0,0,0,'Anfassen',grenzstein,()=>f.rinne?'Die Rinne darunter ist älter als der Hof.':`Fast so hoch wie ich. Eine Mulde für fünf Finger, darüber ${besieh('hof3','Am dritten Hof, im Grenzstein')}.`,'hand bleistift kohle abreibung fixedHand');
 hot('mauer','Mauerreste',0,0,0,0,0,'Anfassen',()=>say('Die Steine sind noch warm. Mehr hat das Haus nicht behalten.'),'In den Fugen wächst Salbei.');
 hot('tuer','Türloch',0,0,0,0,0,'Hindurchgehen',()=>say('Ich gehe hindurch und stehe wieder draußen.','e|Du hättest trotzdem klopfen können.'),'Eine Schwelle, zwei Pfosten, dahinter Himmel.');
 hot('horizont','Rand des Kessels',0,0,0,0,0,'Hinübersehen',()=>say('Dahinter hört der Berg auf. Unten liegt der See, und davor ein Hühnerstall mit sechs Leuten darunter.','e|Fünf und David.'),'Das letzte Rot. Darüber ist es schon blau.');
 hot('weg','Weg zum See',0,0,0,0,0,'Aufbrechen',()=>f.rinne?derSchlag():say('Hinter der Biegung teilt er sich in drei Ziegenpfade. Alle drei enden am Rand. Einer davon erst unten.','e|Dann fragen wir lieber den Stein.'),()=>f.rinne?'Die Rinne zeigt genau zwischen zwei Felsen hindurch.':'Ein Weg, der so tut, als wäre er der einzige.');
 pflockDa();
 npc('e',()=>talk('e','hof3.e','Drei Tage geschlafen, drei Nächte gelaufen. Meine Füße haben dem nie zugestimmt.',()=>[
  ['bild','Fotografierst du das?',()=>say('e|Drei Platten habe ich noch. Die hier behalte ich im Kopf.','Wofür sind die drei?','e|Eine für jeden, der fragt, ob es wahr ist.')],
  ['ich','Ich hätte den Stein allein nicht gefunden.',()=>say('e|Ich weiß.','Ich wollte es einmal gesagt haben, bevor es gedruckt wird.','e|Dann gewöhn dich nicht daran. Sag es noch ein paarmal.')],
  ['hof','Was würdest du hier suchen?',()=>say('e|Den Lohn von zwei Hirten. In einem Hafersack.','Der Balken ist weg.','e|Dann haben sie ihn geholt. Das freut mich.')]
 ]),'Auf ihren Schuhen liegt der Staub von drei Tagen. Sie sieht nicht hinunter.')
}
