/* Zwischenspiel „Fünf Stimmen“. Freitag, 4. April, nach dem Schlag. Der Spieler ist David,
   er sitzt mit verstauchtem Fuß und geht keinen Schritt. Das Bild ist fast schwarz. Jede
   Stimme kommt aus ihrer Ecke, links oder rechts im Ohr. Wer ohne Ton spielt, sieht in
   derselben Ecke ein schwaches Licht, das mit der Stimme schlägt.
     rufer   [x, y, Schläge] der Stimme, die gerade zu hören ist, in Prozent der Bühne */
'use strict';
rooms.keller=['Unter dem Hühnerstall','Eine alte Backstube',0,100,0,0,0,'k'];
let rufer=null;
const ecken=[
 ['s','Links vorn',26,80,24,34,32,93],
 ['w','Am Backofen',42,58,15,34,42.5,76],
 ['x','Beim Schutt',58,52,15,34,58.5,70.5],
 ['d','Rechts an der Wand',81,62,15,44,81.5,80]
];
const antwort={
 s:['einton','0|Zwei Frauen, ein einziger Ton. Er hält, bis beide Luft brauchen.'],
 w:['ticken','0|Eine Uhr tickt. Dann sagt jemand, wie spät es ist.'],
 x:['key','0|Ein Schlüssel klirrt. Dazu ein sehr leises Ja.'],
 d:['knock','0|Dreimal kurz, Knöchel auf Holz.']
};
const gemeldet={
 s:['s|Hier.','i|Hier auch.','s|Die andere steht auf meinem Hut.','i|Es war dunkel.'],
 w:['w|Achtzehn Uhr einundfünfzig. Ich bin unverletzt. Die Uhr auch.'],
 x:['x|Ich habe ihn noch.','Den Schlüssel?','0|Sie antwortet nicht. Es klirrt noch einmal.'],
 d:['d|Fünf. Und Sie.','Mir geht es gut.','d|Danach habe ich nicht gefragt. Ich habe gezählt.']
};
const daImKeller=id=>ecken.findIndex(e=>e[0]===(id==='i'?'s':id))<(f.stimmen||0)&&!(id==='d'&&f.drin);
/* 1 schwarz · 2 die Augen haben sich gewöhnt · 3 Kerze */
const helle=()=>f.kerzelicht?3:(f.stimmen||0)>=4?2:1;
raumbild.keller=()=>{
 zustandswechsel();stage.dataset.dunkel=helle();
 for(const [id,,,,,,x,y] of ecken)if(daImKeller(id)&&!roomActors[id]){const setz=(...w)=>{const a=actor(...w);if(stimmen[w[0]]){a._halt=2;pose(a,2)}};setz(id,x,y,41,x<50?1:-1);if(id==='s')setz('i',x-12,y-1,39,1)}
 if(f.drin&&roomActors.d){roomActors.d.remove();delete roomActors.d}
 if(!roomActors.k){const a=actor('k',63.8,99.4,40,-1);a._halt=2;pose(a,2)}
 /* Die Kerze steht gemalt auf der Kiste. Neben ihr liegt erst der Zwieback, und am Boden die Feder. */
 const liegt=f.kerze&&!f.satt&&!f.brot?35:f.satt&&!f.gang&&!f.zieht?(f.kerze===2?gibt('keller')?null:inventory.kerze[0]:['feder',46,'brightness(.55)']):null;
 if(liegt)$('changes').insertAdjacentHTML('beforeend',`<i class="kiste${liegt===35?'':' feder'}">${itemPic(liegt)}</i>`);
 if(rufer)$('changes').insertAdjacentHTML('beforeend',`<i class="ruf" data-schlag="${rufer[2]||1}" style="left:${rufer[0]}%;top:${rufer[1]}%;--n:${rufer[2]||1}"></i>`)
};
async function kellerStart(){
 f.kellerda=true;mode='film';cleanUI();scenePic(ansicht('keller'));stage.dataset.dunkel=1;sound('collapse');wipe();await wait(settings.fast?300:1700);
 place('keller',66,-1);mode='busy';saveGame();
 await say('Ich kann das erklären.','0|Es hat niemand gefragt. Es ist dunkel. Irgendwo rieselt noch Putz.','Nein. Kann ich nicht.','Niko hat gerufen, der Eingang ist frei. Dann war er es nicht mehr.');
 badge()
}
function kellerQuestion(){
 if((f.stimmen||0)<4)return ['Wer ist noch da?','Pfeif, hör hin und tippe auf die Ecke, aus der die Antwort kommt. Viermal.','Es ist zu dunkel zum Suchen. Zum Hören reicht es.'];
 if(!f.kerze)return ['Was machen wir mit dem Stummel?','Sprich mit Dora über die Kerze. Beides geht: jetzt anzünden oder aufheben.','Er brennt eine halbe Stunde. Genau einmal.'];
 if(!f.satt)return ['Reicht ein Zwieback für sechs?',f.brot?'Gib jedem ein Stück: Selma und Irma, Emil, Else und Dora.':'Nimm den Zwieback von der Kiste und teile ihn.','Durch sechs geht alles, wenn man klein genug bricht.'];
 if(!f.gang)return f.zieht?['Woher kommt der Zug?','Tippe auf den Backofen.',f.kerze===2?'Eine Flamme zeigt nie dorthin, wo es zieht. Sie zeigt davon weg.':'Eine Feder fällt nie gerade, wenn irgendwo etwas offen ist.']
  :['Woher kommt der Zug?',f.kerze===2?'Zünde jetzt die Kerze an und sieh zu, wohin sich die Flamme legt.':'Nimm die Hühnerfeder vom Boden und lass sie fallen.','Irma hat kalte Knöchel. Das ist das Beste, was uns heute passiert ist.'];
 return ['Wie findet Dora zurück?','Geh mit Dora an den Gang hinter dem Ofen. Pfeif nur, wenn es genau dreimal klopft. Sonst bleib still.','Zwei Pfiffe heißen: Hier bin ich. Dreimal klopfen heißt: Und wo bist du?']
}
async function pfeifen(){
 sound('pfiffe');
 const n=f.stimmen||0;
 if(n>=4){rufer=null;return say('0|Zwei Pfiffe. Oben antwortet keiner.','Ester würde antworten.','d|Und wo ist sie?','Zu Hause. Hoffe ich.')}
 if(!f.gepfiffen){f.gepfiffen=true;await say('Meine Pfeife ist in Sarajevo. Zwei Finger habe ich noch.')}
 await wait(settings.fast?60:1300);
 const [id,,x,y]=ecken[n],[klang,zeile]=antwort[id];
 rufer=[x,y,id==='d'?3:1];sound(klang,{x});applyChanges();await say(zeile)
}
async function horche(i){
 const n=f.stimmen||0;
 if(!rufer)return say('0|Dunkel. Jemand atmet, aber das könnte auch ich sein.');
 if(i!==n){await say(['0|Kalter Stein.','0|Nur Putz und ein Stück Holz.','0|Da ist niemand. Die Stimme kam von woanders.'][(i+n)%3]);const [x,y,schlag]=rufer;sound(antwort[ecken[n][0]][0],{x});rufer=[x,y,schlag];return}
 rufer=null;f.stimmen=n+1;sound('found');applyChanges();await say(...gemeldet[ecken[i][0]]);
 if(f.stimmen===4){
  await say('0|Ich will aufstehen. Dann setze ich mich wieder.','d|Was ist mit dem Fuß?','Nichts. Hier sitzt es sich gut.');
  sound('step');await say('0|Über uns geht jemand. Er bleibt stehen. Es klopft leise, wie Holz auf Papier.','Q|Von selbst abgerutscht. Schreiben Sie das so auf.','0|Dann gehen die Schritte weiter.','w|Achtzehn Uhr dreiundfünfzig.')
 }
}
async function stummel(){
 const a=await ask('d','Ein Stummel. Eine halbe Stunde, mehr nicht. Jetzt oder später, David?','Jetzt. Ich will einmal alle sehen.','Später. Wir brauchen ihn zum Suchen.');
 f.kerze=a+1;
 if(a)return say('d|Vernünftig.','Das hat noch nie jemand zu mir gesagt.','d|Gewöhnen Sie sich nicht daran.');
 f.kerzelicht=true;sound('fire');applyChanges();
 await say('0|Fünf Gesichter, auf allen derselbe Staub.','w|Sonnenuntergang war um achtzehn Uhr zwanzig.','x|Dann ist schon Freitagabend.','0|Else hält einen Augenblick die Hände um die Flamme. Keiner sagt etwas.')
}
/* Ein Stück kommt immer zurück. */
const geteilt={
 s:['s|Danke. Und eins für die andere.','i|Ich stehe daneben.','s|Man sieht dich so schlecht.'],
 w:['w|Danke, junger Mann.','0|Er hält es in der Hand und isst nicht.'],
 x:['x|Die Küche war blau.','0|Sie meint ihre eigene.'],
 d:['d|Ich trage das ein. Ein Zwieback, sechs Empfänger.']
};
async function gib(id){
 f.hat=[...(f.hat||[]),id];sound('bread');await say(...geteilt[id]);
 if(f.hat.length<4)return;
 await say('0|Nach einer Weile steht Emil auf und gibt sein Stück Else.','w|Ich habe heute Mittag gegessen.','0|Heute Mittag hat niemand gegessen. Else gibt es Irma.','x|Für die Stimme.','0|Irma gibt es Selma.','i|Die andere hat nicht geschlafen.');
 await say('0|Selma tastet sich durch das Dunkel und legt es mir auf das Knie.','s|Du wächst noch.','Ich bin siebzehn.','s|Das sieht man an den Ärmeln.');
 await say('d|Stück sechs.','Das ist meins. Das siebte ist es auch.','d|Es gibt kein siebtes. Stück sechs. Ausgegeben.','0|Ich esse es. Man hört es im ganzen Raum.');
 await say('0|Selma fängt leise an. Irma nimmt die zweite Stimme. Ein Abendlied, drei Strophen. Bei der dritten summt Emil mit.','0|Danach sagt lange keiner etwas.');
 f.satt=true;
 if(f.kerzelicht){f.kerzelicht=false;sound('breath');applyChanges();await say('0|Die Kerze geht aus.')}
 await say('i|Mich zieht es an den Knöcheln.','s|Mich auch.','w|Seit wann?','i|Auf die Minute weiß ich es nicht.')
}
async function luftzug(){
 f.zieht=true;
 if(f.kerze===2){f.kerzelicht=true;sound('fire');applyChanges();weg('zug','kerze');return say('0|Die Flamme steht einen Augenblick gerade. Dann legt sie sich nach rechts.','Dann zieht es von links.','x|Vom Ofen.')}
 sound('cloth');weg('zug','feder');return say('0|Ich halte die Feder hoch und lasse sie los. Sie fällt nicht. Sie streicht mir über die Hand, nach rechts.','Dann zieht es von links.','d|Ein Huhn hat uns also doch noch geholfen.')
}
async function ofen(){
 if(f.gang)return gang();
 if(!f.zieht)return say('0|Kalter Stein, kalte Asche. Meine Hand ist kein Wetterhahn.');
 f.gang=true;sound('stone');
 await say('0|Hinter dem Ofen ist ein Spalt. Emil rückt zwei Steine weg, dann ist es ein Gang.','w|Für meine Schultern reicht es nicht.','s|Für mich schon.','i|Für uns beide nicht.','d|Dann gehe ich. Die Kasse sieht immer selbst nach.');
 await say('0|Sie zieht den Mantel aus und schiebt ihn vor sich her.','Wenn Sie nicht weiterwissen, klopfen Sie dreimal. Ich pfeife dann.','d|Und wenn ich viermal klopfe?','Dann ist es nicht für mich.');
 await gang()
}
async function klopft(n){
 for(let i=0;i<n;i++)setTimeout(()=>sound('klopf',{x:37}),i*420);
 rufer=[37,44,n];applyChanges();await wait(settings.fast?80:n*420+500)
}
async function gang(){
 const muster=[3,2,3,4,3];
 for(let i=0;i<muster.length;i++){
  await klopft(muster[i]);let a;
  while((a=await ask('0',['Hinter dem Ofen klopft es.','Es klopft wieder, weiter weg.','Noch weiter. Dazwischen rieselt Sand.','Kaum noch zu hören.','Ganz fern.'][i],'Zweimal pfeifen.','Still bleiben.','Noch einmal hinhören.'))===2)await klopft(muster[i]);
  rufer=null;applyChanges();
  if(!a)sound('pfiffe');
  if(!a!==(muster[i]===3)){
   await say(...(a?['0|Dann schabt etwas, und Dora kommt rückwärts wieder heraus.','d|Ich habe geklopft.','Ich war nicht sicher.','d|Dreimal. Zählen kann ich.']
    :['0|Dann schabt etwas, und Dora kommt rückwärts wieder heraus. Im Haar hat sie Spinnweben.','d|Das war nicht ich. Das war der Berg.','Woran erkenne ich den Unterschied?','d|Der Berg kann nicht bis drei zählen.']));
   return say('d|Noch einmal.')
  }
 }
 f.drin=true;applyChanges();
 await say('0|Lange nichts. Dann ihre Stimme, sehr klein.','d|Hier ist eine Tür. Aus Stein, mit einer Ritze.','Was sehen Sie?','d|Wasser. Sehr weit unten. Und einen Stern.');
 sound('stone');await say('0|Im Gang rutscht etwas nach. Nicht viel. Genug.','Frau Winter?','d|Ich bin hier. Zurück komme ich nicht mehr.','d|Das macht nichts. Einer muss an der Tür sitzen, wenn es klopft.');
 await say('s|Wir sind fünf.','i|Und sie.','d|Und Frau Altarac? Weiß die, wo Sie sind?','Die ist zu Hause. Hoffe ich.','d|Sie glauben das nicht.','Ich habe hoffe gesagt.');
 sound('ticken',{x:42});await say('0|Ich pfeife zweimal. Nur so.','w|Neunzehn Uhr zweiunddreißig.');
 await startChapter(8)
}
function keller(){
 const n=f.stimmen||0;
 hot('pfeifen','Zwei Finger im Mund',63,79,11,40,null,'Pfeifen',pfeifen,'Ester kennt das. Sie hat immer das Fenster aufgemacht.');
 ecken.forEach(([id,wort,x,y,w,h],i)=>{if(i>=n)hot('ecke'+i,wort,x,y,w,h,null,'Hinhören',()=>horche(i),'Schwarz. Man müsste hören, wer da ist.')});
 if(n<4)return;
 const gibt1=id=>f.brot&&!f.satt&&!(f.hat||[]).includes(id);
 npc('s',()=>gibt1('s')?gib('s'):say('s|Wir waren im Alt.','i|Ich im Sopran.','s|Sie hat eine Stufe höher gestanden, damit man uns auseinanderhält.'),'Zwei Taschen, zwei Hüte. Einer davon ist platt.');
 npc('i',()=>gibt1('s')?gib('s'):say('i|In Graz hatten wir zwei Zimmer und ein Klavier.','s|Das Klavier steht noch dort.','i|Es war verstimmt.','s|Es war sehr schön.'),'Sie hält die Tasche mit beiden Armen. Wenn es rieselt, hält sie die Hand ihrer Schwester.');
 npc('w',()=>gibt1('w')?gib('w'):say('w|Ich hatte elf Uhren im Fenster. Alle auf die Minute.','Und jetzt?','w|Jetzt habe ich eine. Die anderen gehen vermutlich nach.'),'Er hat den Deckel der Taschenuhr offen. Im Dunkeln liest er sie mit dem Daumen.');
 npc('x',()=>gibt1('x')?gib('x'):say(['x|Es ist die Wohnung mit dem Balkon.','x|Die Nachbarin gießt die Blumen. Ich habe ihr Geld dagelassen.','0|Sie schüttelt den Kopf. Das Klirren sagt genug.'][Math.min(2,f.else||0)]).then(()=>{f.else=(f.else||0)+1}),'Ein Wohnungsschlüssel, an einem Band um den Hals.');
 if(!f.drin)npc('d',()=>!f.kerze?stummel():gibt1('d')?gib('d'):f.gang?gang():say('d|Ich habe alle im Buch. Den Hühnern konnte ich keine Rechnung stellen.','Gab es denn noch welche?','d|Eins. Es hat uns nicht verraten.'),'Sie lehnt neben der Steintür und hält das Notizbuch gegen die Wand. Sie schreibt im Dunkeln.');
 if(f.kerze&&!f.satt&&!f.brot)hot('brot','Der letzte Zwieback',73.4,78,8.6,13,null,'Teilen',()=>{f.brot=true;sound('bread');return say('Sechs Stücke. Keins ist größer als ein Streichholzheft.','d|Gerade gebrochen?','So gerade es im Dunkeln geht.')},'Von Kata. Er riecht noch nach Kümmel.');
 if(f.satt&&!f.gang&&!f.zieht)hot('luft',f.kerze===2?'Kerzenstummel':'Hühnerfeder',...(f.kerze===2?[71,76,9,14]:[49.5,92.5,8,14]),null,f.kerze===2?'Anzünden':'Fallen lassen',luftzug,f.kerze===2?'Eine halbe Stunde. Jetzt ist später.':'Braun, ganz leicht. Von der letzten Mieterin.');
 if(f.satt){
  hot('ofen','Backofen',21,42,25,46,null,f.gang?'Zuhören':'Abtasten',ofen,'Groß genug für zwanzig Laibe. Seit hundert Jahren kalt.');
  if(!f.gang)hot('schutt','Schutt',58,34,24,26,null,'Abtasten',()=>say('0|Steine bis unter die Decke. Dahinter war vor einer Stunde noch eine Treppe.'),'Hier war der Eingang.');
  if(!f.gang)hot('wand','Steintür',87,42,14,44,null,'Abtasten',()=>say('0|Eine Mulde für eine Hand. Ich lege meine hinein. Der Stein ist nicht interessiert.'),'Eine Tür ohne Klinke. Sie hat noch keinem von uns geantwortet.')
 }
}
