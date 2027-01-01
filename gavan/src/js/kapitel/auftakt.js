/* Auftakt „Achtzig Stühle“. Der Vortrag vom 22. März und zur selben Stunde der See.
   Nebenbei lernt man alles, was man braucht: tippen, lange drücken, Tasche, Antworten. */
'use strict';
Object.assign(names,{A:'Dritte Reihe',B:'Ganz hinten',C:'Eine Frau in der Mitte',V:'Letzte Reihe, am Gang'});
Object.assign(inventory,{bleistift:[41,'Bleistift','Sechskantig, sehr hart, nadelspitz. So spitzt nur einer, der damit misst.']});
/* Bis zum Ende dieses Abends sitzt im Handgelenk noch ein Stift. */
{const ohne=inventory.hand[2];Object.defineProperty(inventory.hand,2,{enumerable:true,get:()=>s?.ch===0&&!f.stiftweg?'Fund 17. Alle Finger sind abgenutzt, aber sie bewegen sich noch. Im Handgelenk hält ein kurzer runder Stift alles zusammen.':ohne})}
/* Derselbe Saal wie in museum, am Abend und voll. Die Stuhlreihen lassen nur den Gang links
   und den Streifen vor der Leinwand frei. */
world.saal={sizes:[145,71,530,267],start:[528,222],
 floor:[[10,300],[82,251],[112,247],[124,216],[212,184],[300,182],[612,190],[628,196],[700,236],[690,246],[672,236],[625,226],[420,224],[405,238],[385,262],[363,300],[345,340],[323,380],[282,402],[247,470],[238,528],[20,528]],
 block:[[[252,250],[290,240],[317,252],[317,268],[292,277],[253,268]],[[560,200],[606,200],[606,219],[560,219]]],
 layers:[
  [277,[[253,270],[253,203],[250,196],[265,192],[265,161],[273,153],[276,145],[273,138],[276,135],[291,135],[295,140],[292,148],[295,154],[303,160],[314,158],[316,170],[303,175],[303,190],[317,193],[314,202],[314,255],[317,258],[317,266],[292,277]]],
  [218,[[563,217],[566,210],[567,160],[563,152],[569,148],[571,138],[579,133],[587,139],[587,148],[603,152],[600,158],[601,209],[604,215],[583,218]]]],
 mark:{projector:[350,300],screen:[470,214],token:[536,222],table:[664,228],stuhl:[664,228],tuer:[176,222],leute:[336,336]},
 hot:{projector:[285,164,76,76],screen:[479,96,152,108],token:[588,144,46,46],table:[860,300,190,160],tuer:[168,128,96,130],leute:[560,400,400,250],stuhl:[756,226,76,52]},
 cast:()=>[['l',146,300,.94,1]]
};
const saalBild=()=>{const k=f?.leute<=12?'saal-leer':f?.leute<=34?'saal-halb':'saal';return gibt(k)?k:'saal'};
let inReihen=false;
const sitztNoch=()=>gemalt==='saal-halb'&&!f.veit&&!roomActors.v,istAuf=()=>gemalt==='saal-leer'&&(f.veit||roomActors.v);
raumbild.saal=()=>{
 const c=$('changes'),dreh=[180,90,0][f.dia||0],stand=f.leute<=12?'saal-leer':f.leute<=34?'saal-halb':'saal';
 if(!gibt(stand))el('fehlt',`Platzhalter · Bild „${stand}“ fehlt noch`);
 if(f.aus){c.insertAdjacentHTML('beforeend','<div class="saaldunkel"></div>');return}
 c.insertAdjacentHTML('beforeend',`<div class="dia"><i style="background-image:url('${art('lake')}');transform:rotate(${dreh}deg)${dreh===90?' scale(.68)':''}"></i>${f.schatten?`<b class="${f.schatten}">${itemPic(3)}</b>`:''}</div>`);
 if(!got('hand')&&!inReihen)c.insertAdjacentHTML('beforeend',`<div class="traceItem" style="left:${pcX(590)}%;top:${pcY(146.5)}%;width:2.1cqw;--angle:62deg">${itemPic(3)}</div>`);
 if(sitztNoch())c.insertAdjacentHTML('beforeend',auflage('saal-veit'));
 if(istAuf())c.insertAdjacentHTML('beforeend',auflage('saal-platz'));
 if(f.veit&&!f.bleistift)c.insertAdjacentHTML('beforeend',`<div class="traceItem" style="left:${pcX(756)}%;top:${pcY(226)}%;width:2.9cqw;--angle:8deg">${itemPic(41)}</div>`)
};
function klappen(n){f.leute=n;sound('stuhl');kulisse(saalBild());applyChanges()}
async function saalStart(){
 f.leute=80;applyChanges();
 note('22. März 1941, sechs Uhr abends. Vortrag über unseren Fund vom Roten See. Achtzig Stühle, und auf jedem sitzt einer.');
 await say('Guten Abend. Das hier ist der Rote See bei Imotski.','A|Links oben fehlt der Himmel.','B|Der See läuft aus.','l|Der Rahmen steckt verkehrt herum. Geh zum Projektor und dreh ihn.')
}
function saalQuestion(){
 if(s.room==='prologue')return ['Wie lange reicht das Licht noch?','Drück auf den Auslöser der Kamera, zweimal.','Der kleine Knopf oben am Gehäuse.'];
 if((f.dia||0)<2)return ['Was stimmt an dem Bild nicht?','Dreh den Rahmen im Diaprojektor, bis der See unten liegt. Zweimal genügt.','Der See gehört nach unten.'];
 if(!f.gezeigt)return ['Wie sieht man die Hand bis in die letzte Reihe?',(got('hand')?'':'Nimm die Bronzehand vom Pult neben der Leinwand. ')+'Benutze die Hand am Diaprojektor und strecke dort den krummen Finger. Zweiter Weg: Gib sie Lejla.','Im Strahl wird alles größer.'];
 if(!f.stift)return ['Was wollte Veit an der Hand?','Sieh dir die Bronzehand in der Tasche noch einmal an. Für heute ist Schluss, sobald du den Diaprojektor ausschaltest.','Die Finger hat er nicht angesehen. Nur das Gelenk.'];
 return ['Was will Veit mit einem Stift ohne Hand?','Heute erfährst du es nicht mehr. Schalte den Diaprojektor aus.','Vier Leute warten darauf, dass jemand das Licht ausmacht.']
}
async function rahmen(){
 f.dia=(f.dia||0)+1;sound('projector');applyChanges();
 if(f.dia<2)return say('A|Jetzt läuft er zur Seite aus.');
 await say('0|Der Rahmen rastet ein. Unten ist Wasser, oben ist Abend.','B|Ah.');
 await say('Im Programm steht: die Sage in vier Sätzen. Meine Mutter braucht dafür einen Abend.',
  'Hier stand der Hof eines reichen Mannes. Er hieß Gavan, und seine Tür blieb zu.','Eines Nachts klopfte ein Fremder und bat um Brot. Man trat ihm eine Kruste vor die Füße.','In derselben Nacht versank der Hof, und wo er stand, liegen heute zwei Seen.','Nur der Knecht, der sein Brot geteilt hatte, kam davon.');
 note('Die Sage in vier Sätzen: Gavans Tür blieb zu. Ein Fremder bekam eine Kruste. Der Hof versank. Der Knecht, der geteilt hatte, kam davon.');
 await say('C|Und davon haben Sie etwas gefunden?','Eine Mauer. Und eine Hand aus Bronze. Dort auf dem Pult, unter der Lampe.','B|Man sieht hier hinten nichts!')
}
async function imStrahl(){
 f.schatten='krumm';sound('projector');applyChanges();
 await say('0|Auf der Leinwand steht eine Hand, so hoch wie eine Tür.','A|Vier Finger!','Fünf. Einer ist schüchtern.');
 const r=await stelleHand({titel:'Die Hand im Lichtstrahl',text:'Ein Finger hat sich gekrümmt. Tippe ihn an, dann streckt er sich.',stand:[0,0,0,1,0],ein:'In den Strahl halten',grund:'strahl',
  pruefe:finger=>{const n=finger.filter(k=>!k).length;return n===5?'':`Aus der dritten Reihe zählt jemand laut mit. „${['Keiner','Einer','Zwei','Drei','Vier'][n]}!“`}});
 if(!r){f.schatten=0;applyChanges();return say('Einen Augenblick noch. Sie klemmt.')}
 f.schatten='offen';applyChanges();
 await say('A|Fünf.','B|Jetzt sieht man sie.');
 await fragestunde()
}
async function durchDieReihen(){
 await say('l|Gib her. Ich habe Beine.');inReihen=true;drop('hand');roomActors.l.remove();
 await say('0|Die Hand geht durch achtzig Hände. An der Stille hört man, wo sie gerade ist.','C|Innen ist sie ganz glatt.');
 place(s.room,s.x,s.dir,true);
 // Sie steht da und hat die Bronze noch auf der Hand.
 if(settings.motion&&!settings.fast){geste(roomActors.l,gesten.bronze);await wait(gesten.bronze.t*1000)}
 take('hand');inReihen=false;weg('reihen','lejla');
 await say('l|Eine alte Frau hinten wollte sie nicht mehr hergeben.','Und dann?','l|Ich habe ihr meine gegeben. Zum Tausch.','0|Die Bronze ist warm.');
 note('Lejla ist mit der Bronzehand durch alle Reihen gegangen. Sie kam warm zurück.');
 await fragestunde()
}
async function fragestunde(){
 f.gezeigt=true;f.schatten=0;applyChanges();
 const a=await ask('A','Was hat man damit gemacht?','Vieh gezeichnet. Das ist eine Marke.','Das wissen wir noch nicht.','Vielleicht jemanden begrüßt.');
 await say(...[['A|Dann hat die Kuh aber stillgehalten.'],['A|Und dafür bin ich mit der Straßenbahn gekommen.'],['A|Ohne Arm?','Der Arm fehlt noch.']][a]);
 klappen(61);await say('0|Neunzehn Stühle scharren.');
 const b=await ask('C','Stimmt die Geschichte vom Gavan?','Welche Fassung?','Die Seen stimmen.','Nein.');
 await say(...[['C|Gibt es mehrere?','In jedem Dorf eine. In manchen Küchen zwei.'],['C|Und der Rest?','Den erzählt man, weil die Seen da sind.'],['C|Meine Großmutter war aus Imotski.','Dann hatte sie recht.']][b]);
 klappen(34);await say('0|Siebenundzwanzig Stühle. Manche Leute sagen dabei gute Nacht.');
 const c=await ask('B','Packt das Museum schon ein?','Nur die Stühle.','Fragen Sie das Dach.','Haben Sie etwas gehört?');
 await say(...[['B|Man wird doch fragen dürfen.'],['l|Das Dach lässt jedes Jahr etwas los.'],['B|Dass keiner etwas gehört hat.','Dann stimmt es ja.']][c]);
 klappen(5);await say('0|Neunundzwanzig. Danach hört man den Projektor.');
 await letzteFrage()
}
async function letzteFrage(){
 await say('Eine Frage nehmen wir noch.');
 f.vonWem=1+await ask('V','Eine Kleinigkeit. Die Aufnahme ist vorzüglich. Von wem ist sie?','Vom Institut.','Von der Grabung.','Das steht nicht dabei.');
 await say('V|Sehen Sie. So lernt man es bei mir.');
 sound('step');/* Er kommt von hinten den Gang herauf und bleibt neben Jakov stehen. */
 const links=pxX(s.x)<290,v=dress('v',links?292:248,374,1,links?-1:1);face(roomActors.j,links?1:-1);applyChanges();
 await say('Herr Doktor Veit.','v|Ich war in der Gegend, Herr Soldo, und da Sie mir meinen Hoernes ohnehin noch schulden, dachte ich, ich hole ihn einfach bei Ihnen ab.','Welchen Hoernes?','v|Die „Dinarischen Wanderungen“. Halbleder, mit meinen Anmerkungen.','Der stand in Wien im Institut.','v|Dort steht er eben nicht mehr.');
 const g=await ask('v','Dürfte ich die Hand einmal halten? Man schreibt zwanzig Jahre über solche Dinge, und dann liegen sie doch immer hinter Glas.','Bitte.','Ich halte sie Ihnen hin.');
 sound('metal');
 await say(...(g?['0|Er legt zwei Finger an das Gelenk, wie ein Arzt. Lange sagt er nichts.','0|Dann lässt er los.']:['0|Er wiegt sie in beiden Händen. Mit dem Daumen fährt er über das Gelenk. Lange sagt er nichts.','0|Dann gibt er sie zurück.']));
 f.stiftweg=f.veit=true;
 await say('v|Man hat sie gut behandelt.','Man hat sie oft benutzt.','v|Fahren Sie in diesem Frühjahr noch einmal hinunter?','Die Grabung ist abgeschlossen.','v|Das ist sie immer, Herr Soldo, bis einer weitergräbt.');
 v.remove();delete roomActors.v;sound('door');
 await say('0|Er geht durch die offene Tür, so leise, dass sich niemand umdreht.');
 note('In der letzten Reihe saß Dr. Konrad Veit, mein alter Dozent aus Wien. Er wollte wissen, von wem die Aufnahme ist. Ich habe geantwortet und keinen Namen gesagt.')
}
/* Wer die Hand danach noch einmal ansieht, merkt, was fehlt, und findet einen anderen Weg.
   Wer es nicht tut, merkt es beim Einpacken in lichtAus(). Wissen muss es am Morgen jeder. */
async function stiftFehlt(){
 if(f.stift)return say('Das Loch geht glatt hindurch. Der Stift war so lang wie ein Fingerglied.');
 f.stift=true;weg('stift','bemerkt');sound('reveal');
 note('Im Handgelenk der Bronze fehlt der Stift. Um sechs Uhr war er noch da. Als Letzter hatte Veit sie zwischen den Fingern.');
 await say('Der Stift ist weg. Um sechs saß er noch im Gelenk.','l|Vorhin waren achtzig Leute hier.',gehtDurchReihen()?'Als sie von denen zurückkam, war er noch da. Danach hat sie nur Veit angefasst.':'Angefasst hat sie außer mir nur einer. Veit.','l|Dann fehlt morgen ein Stift und kein Museumsstück. Das schreibt keiner ins Protokoll.','Den Stift nimmt er mit, die Hand lässt er da. Umgekehrt hätte ich es verstanden.')
}
const gehtDurchReihen=()=>s.notes.some(n=>/durch alle Reihen/.test(n.t));
besehen.hand=()=>{if(s.ch===0&&f.stiftweg&&!f.stift){el('panel');mode='busy';panelClose=null;stiftFehlt().then(idle)}};
async function lichtAus(){
 if(!f.stift){
  sound('metal');note('Beim Einpacken ist die Bronze im Gelenk abgeknickt. Der Stift fehlt. Um sechs Uhr war er noch da. Als Letzter hatte Veit sie zwischen den Fingern.');
  await say('0|Beim Einpacken knickt die Bronze im Gelenk ab.','Da gehört ein Stift hinein. Um sechs war er noch drin.','l|Wer hatte sie zuletzt?','Veit.','l|Die Hand hat er dir gelassen.','Nicht ganz.')
 }
 sound('switch');f.aus=true;drop('hand');applyChanges();
 await say('0|Das Bild geht aus. Der See ist weg, die Stühle sind noch da.','l|Achtzig Stühle.','Ich helfe dir.','l|Morgen. Heute siehst du aus wie der letzte Gast.');
 place('prologue',50,1);badge();
 await say('0|Zur selben Stunde, hundert Kilometer weiter im Südwesten.','Fünf nach sechs. Drei Minuten Licht.','Sechs Leute wollten hier sein.')
}
function saal(){
 hot('projector','Diaprojektor',0,0,0,0,0,(f.dia||0)<2?'Drehen':f.veit?'Ausschalten':'Bedienen',async k=>{
  if(k==='hand'){
   if((f.dia||0)<2)return say('Erst der See. Sonst weiß keiner, woher sie kommt.');
   if(f.veit)return stiftFehlt();
   return imStrahl()
  }
  if((f.dia||0)<2)return rahmen();
  if(!f.veit)return say('Der See liegt richtig. Jetzt fehlt, was wir dort gefunden haben.');
  return lichtAus()
 },()=>(f.dia||0)<2?'Der Rahmen steckt in der Führung. Man kann ihn herausziehen, drehen und wieder hineinschieben.':'Vor der Linse ist eine Handbreit Platz. Alles, was dort hineinragt, steht auf der Leinwand.','hand').sicher=!!f.veit&&'switch';
 hot('screen','Leinwand',0,0,0,0,0,'Zeigen',()=>say((f.dia||0)<2?'Wo ich hinzeige, ist gerade der Himmel. Es sieht aus wie Wasser.':'Hier haben wir gegraben, vier Wochen lang. Und hier hat es am dritten Tag geregnet.'),()=>(f.dia||0)<2?'Der Rote See, auf dem Kopf. Man merkt es an den Bäumen.':'Der Rote See, zweihundert Meter unter dem Rand. Eine vorzügliche Aufnahme.');
 if(!got('hand'))hot('token','Bronzehand',0,0,0,0,0,'Nehmen',async()=>{
  take('hand');applyChanges();await say('Fund siebzehn. Sie ist schwerer, als man denkt. Die Finger bewegen sich noch.');
 },'Bronze, etwa fünfhundert Jahre alt. An den Gelenken ist sie blank.');
 hot('table','Leuchttisch',0,0,0,0,0,'Benutzen',()=>say('Der bleibt heute aus. Für zwei Lampen reicht die Sicherung nicht.'),'Unter dem Tuch liegen die Bilder für die zweite Hälfte. Es gibt keine zweite Hälfte.');
 hot('leute','Publikum',0,0,0,0,0,'Zunicken',()=>say(...(f.veit?['Danke, dass Sie geblieben sind.','A|Wir warten auf unsere Mäntel.']:(f.dia||0)<2?['Einen Augenblick, bitte.','B|Wir laufen nicht weg. Der See schon.']:['Sieht man es hinten?','B|Nein.'])),()=>f.veit?'Vier Leute. Einer schläft, die anderen warten auf die Straßenbahn.':'Achtzig Hinterköpfe. Die Hüte liegen auf den Knien, nur ein Fes bleibt oben.');
 hot('tuer','Saaltür',0,0,0,0,0,'Hinausgehen',()=>say(f.veit?'Erst das Licht. Sonst rechnet Lejla mir die Birne vor.':'Es wäre der erste Vortrag, bei dem der Redner als Erster geht.'),'Dahinter liegt das Treppenhaus. Jedes Mal, wenn jemand geht, zieht es.');
 if(f.veit&&!f.bleistift)hot('stuhl','Etwas auf dem Tuch',0,0,0,0,0,'Nehmen',async()=>{
  f.bleistift=true;take('bleistift');applyChanges();await say('Ein Bleistift. Er hat ihn liegen lassen.','l|Fundsachen kommen in die Kiste.','Den behalte ich, bis er wiederkommt.','l|Dann hoffe ich, du musst ihn lange behalten.');
 },'Neben dem letzten Platz liegt etwas Dünnes auf dem Tuch, genau parallel zur Kante.');
 npc('l',async k=>{
  if(k==='bleistift')return say('l|Den habe ich gestern schon klopfen hören. Unten, an der Ausgabe.');
  if(k==='hand'){
   if((f.dia||0)<2)return say('l|Erst der See. Dann gehe ich gern spazieren.');
   return f.veit?stiftFehlt():durchDieReihen()
  }
  return talk('l','saal.l',f.veit?'Der letzte Herr hat sich nicht einmal den Mantel geben lassen.':'Red weiter. Ich stehe nur hier, damit die Tür offen bleibt.',()=>[
   (f.dia||0)>1&&!f.gezeigt&&['hinten','Hinten sieht man die Hand nicht.',()=>say('l|Halt sie in den Strahl. Oder gib sie mir, ich habe Beine.')],
   f.veit&&['herr','Hast du den Mann schon einmal gesehen?',()=>say('l|Gestern. Er hat im Archiv nach unseren Bänden gefragt. Nach allen.','Wofür?','l|Zur Ansicht.')],
   ['voll','Achtzig Leute, Lejla.',()=>say('l|Oben ist geheizt. Bis Monatsende.','Also nicht wegen der Hand.','l|Zwei wegen der Hand.')],
   ['birne','Wie lange hält die Birne?',()=>say('l|Noch diesen Vortrag. Die nächste ist für Juni beantragt.','Und wenn sie vorher ausgeht?','l|Dann erzählst du im Dunkeln. Das kannst du.')]
  ])
 },'Lejla Babić steht an der Tür und zählt die Stühle. Morgen muss sie sie wegräumen.','hand bleistift')
}
/* Der See, aus Esters Augen. Zwei Aufnahmen, dann der Titel. */
function amSee(){
 hot('ausloeser','Auslöser',32.6,41,9,13,null,'Auslösen',async()=>{
  sound('camera');wipe('flash');await wait(settings.fast?300:700);
  if(!f.belichtet){f.belichtet=true;return say('Eine für die Mauer.')}
  await say('Und eine, weil ich vier Jahre nicht hier war.','0|Im Sucher steht niemand.');
  await montage([clip('vision','camera','Glasplatte Nr. 2','„Als das Bild in der Schale auftauchte, dachte ich zuerst, ich hätte dich aus Versehen mit nach Hause genommen.“',4600),{...clip('lake','thunder','Ein Abenteuer mit Jakov Soldo','',4800),titel:true}]);
  await startChapter(1)
 },'Der Verschluss ist gespannt. Dahinter steckt eine Platte, dahinter noch eine.');
 hot('ufer','Das andere Ufer',73,46,25,26,null,'Hinübersehen',()=>say('Die Mauer, ganz unten in der letzten Sonne. Kein Mensch.','Dabei habe ich um Pünktlichkeit gebeten.'),'Zweiunddreißigmal habe ich diese Seite fotografiert. Ich kenne jeden Stein.')
}
