/* Rückblende „Vier Wochen Sommer“, Juli und August 1937. Sie beginnt, wenn in Kapitel I
   die zwei Platten übereinanderliegen, und endet wieder am Leuchttisch. Die Tasche von
   1941 liegt so lange in f.damals. */
'use strict';
Object.assign(inventory,{achse37:[42,'Achsstift','Frisch gefettet. Ohne ihn ist die Winde ein sehr schweres Möbelstück.']});
async function damals(){
 f.damals={bag:[...s.bag]};s.bag=[];
 await montage([clip('grabung','magic','Am Roten See  ·  Juli 1937','Vier Jahre früher.',4300)]);
 place('grabung',pcX(470),1);
 await say('e|Jakov! Der Korb steht seit einer Stunde.','Der Winde fehlt die Achse.','e|Und wer hat sie herausgezogen?','Ich. Damit nachts keiner daran spielt.','e|Wo ist sie?','An einem sicheren Ort.','e|Du weißt es nicht mehr.','Ich taste mich heran.')
}
function grabungQuestion(){
 if(!f.winde37)return got('achse37')
  ?['Trägt die neue Winde?','Setze den Achsstift an der Winde ein, leg erst die Klinke um und kurble dann.','Eine Winde braucht zwei Dinge: etwas, das sich dreht, und etwas, das sie festhält.']
  :['Trägt die neue Winde?','Taste die Säule ab. In der alten Bohrung steckt der Achsstift.','Ich verstecke Dinge gern dort, wo schon ein Loch ist.'];
 if(!f.mass37)return ['Wie groß ist die Hand auf dem Fries?','Leg deine Hand auf das Relief in der Mauer. Krümme nur den Ringfinger und den kleinen Finger.','Ester braucht etwas im Bild, dessen Größe jeder kennt.'];
 return ['Was fehlt noch bis zur Post?','Öffne im Zelt den Korrekturbogen und tippe auf die Zeile mit der Aufnahme.','Den Bogen unterschreiben kann ich erst, wenn die Zeile geändert ist.']
}
function grabung(){
 const spaet=!!f.mass37;
 hot('saeule','Säule',0,0,0,0,0,'Abtasten',async()=>{
  if(f.winde37||got('achse37'))return say('Eine alte Bohrung, zwei Finger tief. Man könnte hier alles Mögliche verstecken.');
  take('achse37');sound('metal');await say('Da steckt er. Genau wo ich ihn gelassen habe.','e|Vorhin hast du im Kaffee nachgesehen.')
 },'In der alten Bohrung blinkt etwas.');
 hot('winde','Seilwinde',0,0,0,0,0,'Drehen',async k=>{
  if(f.winde37)return say(spaet?'Vier Wochen, kein einziges Mal geklemmt.':'Sie läuft. Der Tischler hat sein Geld verdient.');
  if(k!=='achse37')return say('Die Kurbel dreht sich in der Luft. In der Mitte fehlt ein Stift.');
  sound('fit');await say('Der Achsstift sitzt.','e|Und jetzt langsam.');
  while(await ask('j','Links die Sperrklinke, rechts die Kurbel.','Die Klinke umlegen.','Kurbeln.')){
   sound('rattle');await say('0|Die Kurbel schlägt zurück. Im Korb sagt jemand, was er davon hält.','e|Nicht du. Das Huhn.')
  }
  sound('bolt');await say('Die Klinke liegt an. Jetzt hält sie, auch wenn ich loslasse.');
  drop('achse37');f.winde37=true;
  await montage([clip('grabung','winch','Erste Fahrt','Jakov lässt den Korb hinunter. Dreißig Umdrehungen, und das Huhn sagt kein Wort.',4700),clip('lake','winch','Erste Rückfahrt','Ester kurbelt es wieder herauf. Sie hat es ihm versprochen.',4700)]);
  place('grabung',pcX(780),1,true);
  await say('e|Unversehrt.','Und leicht empört.','e|Das war die Abmachung.')
 },()=>f.winde37?'Helles Holz, gerades Seil. Sie riecht noch nach Harz.':'Ganz neu. Nur in der Mitte ist ein Loch, durch das man das Tal sieht.','achse37');
 hot('korb','Korb mit Huhn',0,0,0,0,0,'Ansehen',()=>say(...(spaet?['Vier Wochen zu zwei Dinar den halben Tag. Inzwischen hätten wir es kaufen können.']:f.winde37?['Seit der Fahrt steigt es nicht mehr aus. Die Leihgebühr läuft weiter.']:['Aus dem Stall da drüben. Zwei Dinar Leihgebühr für den halben Tag.','e|Es ist das einzige Mitglied der Grabung, das bezahlt wird.'])),'Geflochten, zwei Henkel. Der große kommt an die Winde, sobald das Huhn zufrieden ist.');
 hot('fries','Fries in der Mauer',0,0,0,0,0,'Abtasten',async()=>{
  if(f.mass37)return say('Eine Hand, sechs Finger. So steht es bei mir.');
  if(!f.winde37)return say('e|Erst der Korb. Dann die Kunst.');
  const soll=[0,0,0,1,1],r=await stelleHand({titel:'Maßstab, lebend',text:'Ester steht acht Schritte entfernt unter dem Tuch. „Leg deine darauf. Sie soll genau decken.“',haut:true,grund:'sonne',ein:'Stillhalten',
   pruefe:finger=>{const n=soll.filter((k,i)=>!!k!==!!finger[i]).length;return n?`„${zahlwort[n]} Finger ${n>1?'stimmen':'stimmt'} nicht.“`:''}});
  if(!r)return say('e|Bleib da. Das Licht geht auch nicht weg.');
  f.mass37=true;sound('shutter');
  await say('e|Jetzt still. Vier Sekunden.','Ich halte still.','e|Du zitterst.','0|Sie nimmt die Kappe vom Objektiv, läuft die acht Schritte und hält meine Hand fest. Ihr Daumen liegt quer über meinem Ballen.','e|Zwei. Drei. Vier.','Auf dem Stein ist ein Finger zu viel.','e|Das ist kein Finger.','Dann ist es ein Messfehler.','e|Das ist ein zweiter Daumen, Jakov. Wie meiner.');
  sound('write');await say('0|Ich schreibe ins Feldbuch: sechs Finger. Dahinter ein Fragezeichen.');
  await montage([clip('grabung','page','14. August 1937','Vier Wochen später. Zweiunddreißig Platten, eine Nacht im Regen, ein Bogen aus Wien.',5200)]);
  place('grabung',pcX(430),-1,true);
  await say('e|Die Fahne ist da. Sie liegt im Zelt, der Postbote wartet bis sechs.','Ich sehe sie durch.','e|Und ich hole die letzte Platte. Das Licht ist gerade höflich.')
 },'Zwischen den Wellen eine gehobene Hand, so groß wie meine. Zwei Finger sind eingeschlagen.');
 hot('zelt','Zelt',0,0,0,0,0,spaet?'Hineingehen':'Ansehen',()=>spaet?bogen():say('Ein Tisch, drei Pinsel, eine Kiste mit Glas. Die Kiste hat das bessere Bett.'),()=>spaet?'Auf dem Tisch liegt ein Bogen mit breitem Rand.':'Das Sonnensegel gehört dem Institut. Der Schatten gehört Ester.');
 hot('schnitt','Grabungsschnitt',0,0,0,0,0,'Ansehen',()=>say('Zwölf Pflöcke, viel Schnur, ein Loch. Im Bericht klingt es besser.'),'Abgesteckt auf den Zentimeter. Die Hühner halten sich nicht daran.');
 npc('e',()=>say(...(spaet?['e|Ist sie gut geworden?','Ich habe sie noch nicht aufgeschlagen.','e|Ich meine, mein Name. Meistens schreiben sie ihn mit k.']
  :f.winde37?['e|Ich brauche einen Maßstab. Einen, der nicht umfällt.','Ich habe ein Maßband.','e|Du hast eine Hand. Die Leute wissen, wie groß eine Hand ist.']
  :['e|Das Huhn wartet. Ich habe ihm gesagt, dass du Akademiker bist.','Und?','e|Es hat sich hingesetzt.'])),'Vier Jahre jünger. Sie misst das Licht mit dem Daumen.')
}
/* Der Korrekturbogen. Es gibt nur diese eine Handlung, und sie muss von Hand geschehen. */
async function bogen(){
 const getan=await new Promise(fertig=>{
  mode='panel';sound('paper');
  const zu=r=>{panelClose=null;el('panel');mode='busy';fertig(r)};
  el('panel',`<div class="deck"><section class="fahne" role="dialog" aria-label="Korrekturbogen"><button class="x" aria-label="Schließen">×</button>
   <small>Korrekturbogen. Bitte bis zum 16. August zurück.</small><h3>Ein Fries am Roten See bei Imotski</h3><p>Von Jakov Soldo, Wien</p><div class="tafel">Tafel I bis IV</div>
   <button id="zeile"><span>Aufnahme: E. Altarac</span><em>J. Soldo</em></button>
   <aside>Ein Aufsatz, Herr Soldo, ein Name. Das liest sich ruhiger. <b>K. V.</b></aside></section></div>`);
  panelClose=()=>{sound('put');zu(false)};one('.fahne .x').onclick=()=>panelClose();
  $('zeile').onclick=()=>{if(panelClose===null)return;panelClose=null;one('.fahne .x').remove();$('zeile').classList.add('weg');sound('write');setTimeout(()=>{sound('write');setTimeout(()=>zu(true),settings.fast?900:2300)},settings.fast?300:900)}
 });
 if(!getan)return say('Den Bogen unterschreiben kann ich erst, wenn die Zeile geändert ist.');
 await say('0|Der rote Strich ist gerade. Ich habe ein Lineal genommen.','e|Stimmt alles?','Ja.','e|Auch mein Name?','Mit c am Ende.');
 s.bag=f.damals.bag;delete f.damals;delete f.winde37;delete f.mass37;f.exposed=true;
 sound('magic');wipe('flash');place('museum',pcX(420),1);
 await say('0|Ester steht auf der anderen Seite des Leuchttischs. Sie sieht nicht auf die Platten.','e|Wo warst du gerade?','Im Zelt.','0|Sie nickt. Dann legt sie den Finger auf die helle Kante im Bild.');
 await nieten()
}
