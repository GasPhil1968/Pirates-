/* Kapitel VIII, zweiter Teil: Gavans Höfe. Hinter der Tür am See liegen drei Räume und
   eine letzte Tür. Jede Tür hat zwei Mulden, eine innen und eine außen. Jakov ist innen.
   Draußen am Sims steht Ester, oder Dora, wenn Ester oben den Hebel an Veits Motor hält.
     Vorhof      Wer klopft?              Klopfzahl der Fassung, die das Zeichen nennt
     Sommerhof   Was gibt man ihm?        Brot in die siebte Mulde
     Winterhof   Welcher Hof zuerst?      zwei Schieber, abwechselnd oder zugleich
     Letzte Tür  Womit hat er geklopft?   die Hand, von Davids Seite beschrieben
   Jedes Zeichen kann man selbst freilegen oder sich durch die Wand sagen lassen. */
'use strict';
Object.assign(inventory,{kante:[35,'Das siebte Stück','Kümmel, Kruste, ein Daumenabdruck von Dora. Es gehört auf keine Liste.']});
const wand=()=>f.traded?'d':'e',durch=(e,d)=>f.traded?'d|'+d:'e|'+e;
const gross=t=>t[0].toUpperCase()+t.slice(1);
/* Wer von innen nach links zählt, zählt von Davids Seite nach rechts. */
const vonLinks=()=>['zweite','dritte','vierte'][3-angabe('finger',relief('back'))]||'erste';
const siebte=()=>(angabe('klopf','kata')+angabe('finger','gross'))%7;

async function torAuf(){
 f.tor=true;take('kante');sound('lock');wipe('flash');
 await say('Das Gelenk gibt nach. Und jetzt macht jemand von der anderen Seite mit.','d|Da sind Sie ja.','Das war die längste Sperrstunde seit Wien.','d|Ach, Gott sei Dank. David hat mir Angst gemacht, Sie wären inzwischen erwachsen.');
 dress('d',790,178,1,-1);
 await say('0|Sie kommt allein heraus. Der Mantel ist bis zur Schulter weiß.','Wo sind die anderen?','d|Hinter dem Ofen. Den Gang, durch den ich gekommen bin, gibt es seit gestern Abend nicht mehr. Aber dort ist noch eine Tür.','Ging sie nicht auf?','d|Sie will zwei Hände. Eine innen und eine außen. Wir waren immer nur auf einer Seite.');
 await say('d|Sechs Stücke habe ich im Tuch, für jeden eins. Das siebte nehmen Sie.','Auf wessen Namen?','d|Das habe ich offen gelassen.');
 if(f.traded)await say('d|Und Frau Altarac?','Sie hält oben den Hebel. Der Motor hört nur auf sie.','d|Dann bleibe ich hier draußen stehen. Gesessen habe ich genug.');
 else{
  sound('winch');dress('e',230,366,1,1);
  await say('0|Hinter uns setzt der Korb auf.','e|Ich habe das Seil zweimal geprüft. Dann bin ich selbst eingestiegen.','Und wer kurbelt?','e|Zwei Männer, die seit einer Stunde keinen Chef mehr haben.','d|Frau Altarac.','e|Frau Winter.','0|Sie geben sich die Hand. Es dauert länger, als man dafür braucht.','e|Geh hinein. Ich bleibe an der Wand. Wenn du etwas brauchst, klopf.')
 }
 note('Dora ist draußen. Die fünf anderen sitzen hinter Gavans Höfen. Jede Tür dort will zwei Hände, eine innen und eine außen. Innen bin ich.');
 sound('stone');f.torauf=true;place('vorhof',pcX(230),1);f.torauf=false;saveGame();
 await say('0|Hinter mir fällt der Stein zu. Er tut es langsam, wie einer, der nur kurz die Augen schließt.');
 sound('stone');applyChanges();
 await say(durch('Jakov?','Herr Soldo?'),'Ich bin drin.',durch('Wie ist es?','Und? Ist es bewohnbar?'),'Hoch. Und gefegt.')
}

/* Vorhof */
async function klopfen(){
 if(f.vorhof)return say('Er hat gesagt, was er zu sagen hatte.');
 const a=await ask('0','Ein brusthoher Stein, oben blank geklopft. Daneben die Tür.','Zweimal klopfen.','Dreimal klopfen.','Viermal klopfen.','Noch nicht.');
 if(a===3)return;
 const n=a+2,reihe=x=>{for(let i=0;i<n;i++)setTimeout(()=>sound('klopf',{x}),i*380);return wait(settings.fast?120:n*380+260)};
 await reihe(62);await reihe(14);
 if(n!==angabe('klopf',relief('vorhof'))){
  sound('grate');f.verklopft=(f.verklopft||0)+1;
  return say(f.verklopft%2?'0|Draußen klopft es genauso oft. Von der Decke rieselt Staub. Sonst kommt niemand.':'0|Zweimal dieselbe Zahl, innen und außen. Der Stein wartet weiter auf eine andere.',durch('Hat es geholfen?','Habe ich mich verzählt?'),'Nein. Ich.')
 }
 f.vorhof=true;sound('stone');applyChanges();
 await say('0|Beim letzten Schlag rutscht im Fels etwas Schweres zur Seite. Die Mulde in der Tür gibt einen Finger breit nach.',durch('Hier ist gerade auch eine aufgesprungen. Genau vor meiner Nase.','Hier draußen ist auch eine aufgesprungen. Ich nehme an, das ist für mich.'),'Hand hinein. Auf drei.','0|Sie klopft dreimal. Die Tür geht auf.');
 note('Im Vorhof haben wir geklopft, innen und außen gleich oft. So oft, wie es die Fassung über dem Zeichen will.')
}
function vorhof(){
 hot('tor','Felstür',0,0,0,0,0,'Drücken',()=>say('Zu. Auch auf dieser Seite sitzt eine Mulde. Wer hier hinauswill, braucht jemanden, der draußen wartet.'),'Von innen hat sie kein einziges Blatt. Geschmückt wurde nur für die Gäste.');
 hot('schlitz','Lichtschlitz',0,0,0,0,0,'Rufen',()=>talk(wand(),'vorhof.w',f.traded?'Ich stehe hier, Herr Soldo. Der See ist sehr aufmerksam.':'Ich bin da.',()=>[
  !f.hell&&!f.vorhof&&['licht',f.traded?'Haben Sie etwas, das Licht wirft?':'Ich brauche Licht an der Rückwand.',async()=>{
   if(f.traded)await say('d|Eine Puderdose. Seit Wien war sie zu nichts zu gebrauchen.','0|Ein heller Fleck, rund wie ein Taler, wandert über die Wand und bleibt stehen.','d|Weiter links?','Genau dort.');
   else if(f.apology==='ester')await say('e|Warte.','0|Etwas Weißes füllt den Schlitz. Ein breiter heller Streifen legt sich über die Wand.','Was ist das?','e|Deine Berichtigung. Sie ist gut lesbar und wirft viel Licht zurück.');
   else await say('e|Halte still.','0|Ein heller Fleck wandert über die Wand und bleibt stehen.','Womit machst du das?','e|Mit Platte Nummer vier. Das wäre der Himmel über Imotski geworden.');
   f.hell=true;applyChanges()
  }],
  !f.vorhof&&['zeichen',f.traded?'Ist bei Ihnen auch ein Zeichen?':'Ist bei dir auch ein Zeichen?',async()=>{const w=besieh('vorhof','Im Vorhof');weg('vorhof','ruf');await say(durch(`Über dem Schlitz, halb weggebrochen. ${gross(w)}.`,`Über dem Schlitz ist etwas eingeschlagen. ${gross(w)}. Ich hätte es anders abgelegt.`),`Dann gilt hier ${fassungVon[relief('vorhof')]}.`)}],
  ['wetter',f.traded?'Stehen Sie gut?':'Stehst du gut?',()=>say(...(f.traded?['d|Auf einem halben Meter Stein, unter mir ein See. Ich habe in Wien schlechter gewohnt.']:['e|Ein halber Meter. Ich habe schon auf weniger gestanden.','Wann?','e|Auf deinem Fuß. Beim Institutsball.']))]
 ],{gehen:f.traded?'Bleiben Sie in der Nähe.':'Bleib in der Nähe.'}),'Drei Finger breit, so hoch wie ein Mensch. Dahinter ist Abend.');
 hot('relief','Rückwand',0,0,0,0,0,'Ansehen',()=>{
  if(!f.hell)return say('Dort oben ist etwas eingeschlagen. Ich sehe nur, dass es Kanten hat.','Ein Streifen Licht, und ich wüsste mehr.');
  const w=besieh('vorhof','Im Vorhof');weg('vorhof','licht');
  return say(`${gross(w)}. Also gilt hier ${fassungVon[relief('vorhof')]}.`,...(f.vorhof?[]:['Wer war es, der bei Gavan geklopft hat, und wie oft?']))
 },()=>f.hell?gross(reliefWort('vorhof'))+', so groß wie ein Brotlaib.':'Zu dunkel. Der Schlitz wirft sein Licht auf den Boden, nicht an die Wand.');
 hot('stein','Klopfstein',0,0,0,0,0,'Klopfen',klopfen,'Oben eine Delle, so tief wie ein Löffel. Hier haben viele gewartet.');
 hot('tuer','Innere Tür',0,0,0,0,0,f.vorhof?'Gehen':'Drücken',async()=>{
  if(!f.vorhof)return say('Keine Klinke, nur eine Mulde. Ich lege die Hand hinein, und nichts geschieht. Durch den Spalt riecht es nach warmem Stein.');
  sound('step');place('sommerhof',pcX(250),1);saveGame();
  await say('Hier ist es warm.',durch('Bei mir nicht.','Dann hat Frau Lichtenau recht behalten. Sie hat Südseite gesagt.'),'Ein Tisch aus Stein. Sieben Mulden, jede so groß wie ein Teller.');
 },()=>f.vorhof?'Offen. Dahinter ist das Licht gelber.':'Sie sitzt so genau im Fels, dass kein Messer dazwischenpasst.')
}

/* Sommerhof. Sieben Mulden. An sechs saßen Gäste. Am siebten Platz hat nie einer gegessen. */
function steintisch(){
 const ziel=siebte();let wahl=-1;
 const fuehlt=['Glatt wie ein Löffel. Hier hat jeden Abend jemand gegessen.','Ganz rund. Der Daumen rutscht von allein hinein.','Abgewetzt, auf einer Seite mehr. Ein Linkshänder.','Glatt. Am Boden eine dunkle Stelle, wahrscheinlich Wein.','Glatt und flach. Jemand hatte es immer eilig.','Glatt. Der Rand ist dort am tiefsten, wo der Ellbogen lag.'];
 return new Promise(fertig=>{
  mode='panel';sound('stone');
  const zu=r=>{panelClose=null;el('panel');mode='busy';fertig(r)};
  // Derselbe Lichtstreifen wie im Raum, nur aus der Nähe. Der Ausschnitt beginnt bei 268, 246 und ist 424 breit.
  const zx=x=>(x-268)/4.24,x7=346+44.4*ziel,oben=480+(x7-480)*.67;
  const bahn=f.strahl?`<i class="lichtbahn" style="--x:${zx(x7)}%;clip-path:polygon(${zx(oben-13)}% 0,${zx(oben+13)}% 0,${zx(x7+17)}% 34%,${zx(x7)}% 36.4%,${zx(x7-17)}% 34%)"></i><i class="lichtfleck" style="left:${zx(x7)}%"></i>`:'';
  el('panel',`<div class="deck"><section class="raetsel steintisch" role="dialog" aria-label="Steintisch"><i class="tischbild" style="background-image:var(--licht),url('${art('sommerhof-tisch')}')"></i>${bahn}
   <div class="kopf"><div class="eyebrow">Gavans Sommerhof</div><h2>Sieben Plätze</h2></div>
   <div class="platte" role="group" aria-label="Mulden">${Array.from({length:7},(_,i)=>`<button data-mulde="${i}"${f.strahl&&i===ziel?' class="hell"':''} style="left:${zx(346+44.4*i)}%" aria-label="Mulde ${i+1}"></button>`).join('')}</div>
   <div class="fuss"><p class="lage" role="status">${f.strahl?'Der Lichtstreifen liegt quer über dem Tisch und endet in einer Mulde.':'Im Halbdunkel sehen alle sieben gleich aus. Mit den Fingern ist man klüger.'}</p>
   <div class="actions">${opt('brotEin','Brot hineinlegen')}${opt('brotWeg','Zurück')}</div></div><button class="x" aria-label="Schließen">×</button></section></div>`);
  const knopf=$('brotEin'),lage=one('.steintisch .lage');knopf.disabled=true;
  panelClose=()=>{sound('put');zu(false)};one('.steintisch .x').onclick=$('brotWeg').onclick=()=>panelClose();
  all('[data-mulde]').forEach(b=>b.onclick=()=>{
   wahl=+b.dataset.mulde;sound('reach');all('[data-mulde]').forEach(e=>{e.classList.toggle('active',e===b);e.setAttribute('aria-pressed',String(e===b))});knopf.disabled=false;
   lage.textContent=wahl===ziel?'Die Kante ist noch scharf. Hier hat nie jemand gegessen.':fuehlt[(wahl-ziel+6)%7%6]
  });
  knopf.onclick=()=>{
   if(wahl===ziel){sound('bread');return zu(true)}
   sound('grate');const b=one(`[data-mulde="${wahl}"]`);b.classList.remove('sinkt');void b.offsetWidth;b.classList.add('sinkt');
   lage.textContent='Die Mulde gibt nach, besinnt sich und kommt wieder hoch. Das Brot auch.'
  }
 })
}
function sommerhof(){
 hot('zurueck','Durchgang zum Vorhof',0,0,0,0,0,'Ansehen',()=>say('Dahinter liegt der Vorhof, und der ist nach draußen zu. In diesem Haus geht man nur in eine Richtung.'),'Der Durchgang steht noch offen. Auf den Steinen darin liegt Abendlicht.');
 hot('schlitz','Lichtschlitz',0,0,0,0,0,'Rufen',()=>talk(wand(),'sommer.w',f.traded?'Ich bin eine Tür weiter, Herr Soldo.':'Ich bin eine Tür weiter.',()=>[
  !f.strahl&&!f.sommer&&['stein',f.traded?'Ist bei Ihnen ein loser Stein?':'Ist bei dir ein loser Stein?',async()=>{
   await say(...(f.traded?['d|Einer wackelt. Ich wollte nichts sagen.','Ziehen Sie ihn heraus.']:['e|Einer wackelt. Dahinter pfeift es.','Zieh ihn heraus.']));
   sound('slide');f.strahl=true;applyChanges();
   await say('0|Ein Streifen Abendlicht fällt quer durch den Raum und bleibt auf dem Tisch liegen.',durch('Und?','Ist das eine Wertminderung?'),'Im Gegenteil.')
  }],
  ['frage','Was gibt man einem, der klopft?',()=>say(...(f.traded?['d|Ein Zimmer, solange eins frei ist. Dann ein Sofa. Dann eine Adresse.']:['e|In der einen Fassung eine Kruste, in der anderen einen Strunk, in meiner nichts.','Und wer hat recht?','e|Alle drei. Jedes Mal war es zu wenig.']))]
 ],{gehen:'Ich melde mich.'}),'Schmaler als im Vorhof und hoch oben. Am unteren Ende steckt ein loser Stein.');
 hot('relief','Steinfeld',0,0,0,0,0,'Ansehen',()=>say('Schuh, Kohlblatt und Hand, alle drei nebeneinander.','Was er bekommen hat, darüber streiten sie. Dass er vor der Tür stand, sagen alle.'),'Drei Zeichen in einer Reihe. Keins ist größer als die anderen.');
 hot('tisch','Steintisch',0,0,0,0,0,f.sommer?'Ansehen':'Abtasten',async k=>{
  if(f.sommer)return say('Sieben Plätze, ein Stück Brot. Zum ersten Mal ist der letzte nicht leer.');
  if(!await steintisch())return say(k==='kante'?'Ich behalte es noch. Man gibt so etwas nur einmal.':'Er hat Zeit. Er hatte sie schon immer.');
  drop('kante');f.sommer=true;weg('siebte',f.strahl?'licht':'finger');sound('chain');applyChanges();
  await say('0|Die Mulde sinkt einen Finger breit. Unter der Platte läuft eine Kette.',durch('Hier kommt ein Griff aus der Wand.','Hier kommt etwas aus der Wand. Es sieht aus, als sollte man daran ziehen.'),'Dann zieh'+(f.traded?'en Sie.':'.'),'0|Der Stein am anderen Ende rollt zur Seite. Auf dem Tisch liegt das Brot, als hätte es jemand hingestellt.');
  note('An Gavans Tisch sind sieben Plätze. Sechs sind abgewetzt. Auf dem siebten liegt jetzt Katas Brot.')
 },'In der Platte sieben Mulden. Keine Bank, keine Messerspuren.','kante');
 hot('weiter','Durchgang',0,0,0,0,0,f.sommer?'Gehen':'Drücken',async()=>{
  if(!f.sommer)return say('Eine Steinplatte, dicker als mein Arm. Sie rollt, wenn sie will. Noch will sie nicht.');
  sound('step');place('winterhof',pcX(300),1);saveGame();
  await say('Und hier ist es kalt.','0|Eine Rinne läuft durch den Boden. Sie ist trocken, aber an den Wänden steht, wie hoch das Wasser einmal war.',durch('Ich stehe vor einem Rad. Es hat ein Gitter und keine Gebrauchsanweisung.','Ich stehe vor einem Rad mit Speichen. Muss ich das quittieren?'))
 },()=>f.sommer?'Offen. Von drüben zieht es kalt.':'Ein glatter Stein in einer Schiene. Keine Mulde, keine Klinke.')
}

/* Winterhof. Innen der Schieber mit dem Stern, außen das Rad mit der Ähre. */
const hofsoll=()=>{const h=angabe('hof',relief('winterhof')),n=f.wasser||0;return h==='beide'?'beide':(n%2===0)===(h==='winter')?'innen':'aussen'};
async function zug(wer){
 if(f.winter)return say('Das Wasser ist oben. Mehr kann man von Wasser nicht verlangen.');
 const gut=wer===hofsoll();
 sound(wer==='aussen'?'kurbel':'slide',{x:wer==='aussen'?78:22});
 if(!gut){
  const stand=f.wasser||0,zeilen=[stand?'0|Das Wasser steht einen Augenblick still. Dann läuft es den Weg zurück, den es gekommen ist.':'0|Im Fels gurgelt es kurz. Dann ist die Rinne wieder trocken.',...(f.verzogen?[]:[durch('War das falsch?','Habe ich etwas kaputt gemacht?'),'Nur zu früh. Oder zu spät.'])];
  f.wasser=0;f.verzogen=true;sound('grate');applyChanges();return say(...zeilen)
 }
 f.wasser=angabe('hof',relief('winterhof'))==='beide'?3:(f.wasser||0)+1;sound('water');applyChanges();
 if(f.wasser<3)return say(['','0|Wasser läuft in die Rinne und bleibt am ersten Strich stehen.','0|Das Wasser steigt bis zum zweiten Strich.'][f.wasser]);
 f.winter=true;sound('stone');
 await say('0|Die Rinne ist voll. Am anderen Ende hebt sich ein Stein, so langsam wie ein alter Mann vom Stuhl.',durch('Hier läuft nichts mehr. Was ist bei dir?','Hier hat es aufgehört. Darf ich loslassen?'),'Eine Tür.');
 note('Erst der eine Hof, dann der andere, so wie es über der Rinne steht. Das Wasser hat die letzte Tür freigegeben.')
}
/* Türblätter, die tools/flicken.py aus den Gemälden schneidet. Ohne Gemälde gibt es auch keine Flicken. */
const tuerblatt=k=>{if(gibt(k)&&gibt(gemalt))$('changes').insertAdjacentHTML('beforeend',auflage(k))};
/* Ein Bild für drei Wasserstände: Solange die Rinne nicht voll ist, liegt das Wasser tiefer und dunkler. */
raumbild.winterhof=()=>{if(f.wasser)$('changes').insertAdjacentHTML('beforeend',`<div class="wasser" data-stand="${f.wasser}">${auflage('winterhof-wasser',f.wasser<3?`Wasser, ${f.wasser===1?'erster':'zweiter'} Strich`:'Wasser bis zum Rand',400,256,170,274)}</div>`);tuerblatt(f.winter?'winterhof-tuer':'winterhof-zu');if(gelesen('winterhof'))steinzeichen(relief('winterhof'),479,132,92,69,.6)};
raumbild.vorhof=()=>{if(!f.torauf)tuerblatt('vorhof-zu');if(f.vorhof)tuerblatt('vorhof-offen');if(f.hell||gelesen('vorhof'))steinzeichen(relief('vorhof'),510,136,92,69);if(f.hell)$('changes').insertAdjacentHTML('beforeend','<i class="strahl" style="left:45.5%;top:14%;width:15%;height:22%"></i>')};
raumbild.sommerhof=()=>{
 if(!f.sommer)tuerblatt('sommerhof-zu');
 ['kata','gross','ester'].forEach((w,i)=>steinzeichen(w,317+32*i,142,34,26));
 /* Die sieben Mulden liegen in einer Reihe, die erste bei 346, jede weitere 44,4 Punkte rechts davon. */
 const x=346+44.4*siebte();
 if(f.strahl)$('changes').insertAdjacentHTML('beforeend',`<i class="strahl lang" data-tief="419.5" style="clip-path:polygon(${pcX(471)}% ${pcY(70)}%,${pcX(489)}% ${pcY(70)}%,${pcX(x+18)}% ${pcY(329)}%,${pcX(x)}% ${pcY(334)}%,${pcX(x-18)}% ${pcY(329)}%)"></i>`);
 if(f.sommer)$('changes').insertAdjacentHTML('beforeend',`<i class="brotstueck" data-tief="419.5" style="left:${pcX(x-14)}%;top:${pcY(305)}%">${itemPic(inventory.kante[0])}</i>`)
};
function winterhof(){
 hot('schieber','Schieber mit Stern',0,0,0,0,0,'Ziehen',()=>zug('innen'),'Holz und Eisen, so schwer wie ein Kirchentor. In den Querbalken ist klein ein sechszackiger Stern geritzt. Oder eine Schneeflocke.');
 hot('rad','Rad hinter dem Gitter',0,0,0,0,0,'Rufen',()=>talk(wand(),'winter.w',f.winter?(f.traded?'Mir ist jetzt sehr kalt, Herr Soldo. Nur für das Protokoll.':'Meine Hände sind blau. Vielleicht auch nur das Licht.'):f.traded?'Ich halte das Rad, Herr Soldo. Es hält auch mich.':'Ich habe beide Hände am Rad.',()=>[
  !f.winter&&['dreh',f.traded?'Drehen Sie.':'Dreh.',async()=>{await zug('aussen');return ENDE}],
  !f.winter&&['zugleich','Wir ziehen zugleich. Auf drei.',async()=>{await zug('beide');return ENDE}],
  !f.winter&&['zeichen','Was steht über dem Rad?',async()=>{const w=besieh('winterhof','Im Winterhof');weg('kalk','ruf');await say(durch(`${gross(w)}. Und in der Nabe eine Ähre.`,`${gross(w)}. Darunter am Rad eine Ähre, sehr ordentlich.`),`Hier gilt ${fassungVon[relief('winterhof')]}. Und ${f.traded?'Ihre':'deine'} Seite ist der Sommer.`)}],
  !f.winter&&['wie','Wie war das mit den beiden Höfen?',()=>say(...(f.traded?['d|Ihre Mutter sagt das eine, Ihre Großmutter das andere, und Frau Altarac hat es sich aufgeschrieben. Ich würde nachschlagen.']:['e|Gavan hatte zwei, einen für den Sommer und einen für den Winter. Versunken sind beide. Nur über die Reihenfolge ist man sich nicht einig.']))]
 ],{gehen:'Noch nicht drehen.'}),'Draußen im Hellen, hinter eisernen Stäben. Von hier kommt man nicht heran.');
 hot('relief','Steinfeld unter Kalk',0,0,0,0,0,'Ansehen',async k=>{
  if(sage().gesehen.some(x=>x[0]==='winterhof'))return say(`${gross(reliefWort('winterhof'))}. Hier gilt ${fassungVon[relief('winterhof')]}.`);
  if(k!=='hook')return say('Fingerdicker Kalk. Darunter zeichnet sich etwas ab, so wie ein Gesicht unter einer Decke.','Mit dem Fingernagel dauert das bis Pfingsten.');
  sound('coin');const w=besieh('winterhof','Im Winterhof');weg('kalk','haken');
  return say('Ich setze Katas Ofenhaken an. Der Kalk springt in Platten ab.',`${gross(w)}.`,'Meine Mutter wird fragen, was ich mit dem Haken gemacht habe.')
 },'Das Wasser hat hier jahrhundertelang geschrieben. Man kann es nicht lesen.','hook');
 hot('rinne','Wasserrinne',0,0,0,0,0,'Ansehen',()=>say(f.winter?'Ruhig und schwarz. An der Oberfläche schwimmt eine Feder.':'Drei Striche in der Wand. Der oberste liegt knapp unter der Steinplatte.'),'So tief wie mein Arm. Ganz am Ende liegt ein Stein darin, der zu etwas gehört.');
 hot('weiter',f.winter?'Letzte Tür':'Zugestellter Durchgang',0,0,0,0,0,f.winter?'Rufen':'Drücken',letzteTuer,()=>f.winter?'Eine Mulde, fünf Finger tief. Das Feld darüber hat das Wasser leer gewaschen.':'Ein einziger Stein, größer als ich. Er hängt an etwas, und das Etwas hängt am Wasser.','fixedHand')
}
async function letzteTuer(k){
 if(!f.winter)return say('Ich könnte genauso gut den Berg bitten.');
 if(!f.david){
  f.david=true;sound('pfiffe',{x:86});
  await say('0|Hinter dem Stein pfeift jemand. Zweimal.','David.','k|Jakov? Ich kann das erklären.','Später.','k|Das sagen alle.','w|Siebzehn Uhr einunddreißig.','Sind alle da?','s|Wir sind hier.','i|Die andere auch.','x|Mein Mann und ich auch.');
  if(!k)return
 }
 if(k==='fixedHand'){
  const r=await stelleHand({titel:'Die letzte Tür',grund:'andersherum',text:'Die Mulde ist vom Wasser rund gewaschen. Wie tief die Finger sitzen, weiß nur, wer auf der anderen Seite steht.',gelenk:2,
   pruefe:(finger,gelenk)=>haltlos(krumm('back'),finger)||(gelenk===0?'':'Die Finger sitzen. Das Gelenk sträubt sich. Auf dieser Seite der Tür ist alles andersherum.')});
  if(!r)return say('Ich ziehe sie wieder heraus.','k|War das alles?');
  return hinein()
 }
 if(k)return say('k|Das klang nicht nach einer Hand.');
 return talk('k','letzte.k','Ich sitze direkt an der Tür. Frag.',()=>[
  ['hand','Wie liegt die Hand auf deiner Seite?',()=>{weg('letzte','david');return say('k|Moment. Ich lege meine hinein.',`k|Von links gezählt ist der ${vonLinks()} krumm. Der Daumen liegt ganz rechts.`,'Und das Gelenk?','k|Zeigt zu mir.','Also von mir weg.','k|Ja. Für dich ist alles andersherum.')}],
  ['zeichen','Ist über der Tür ein Zeichen?',()=>{const w=besieh('back','Über der letzten Tür');weg('letzte','emil');return say('w|Augenblick.','0|Jemand steigt auf eine Kiste.',`w|${gross(w)}. Ich habe es mit dem Daumen gelesen.`,`Dann gilt hier ${fassungVon[relief('back')]}.`,'k|Und sie zeigt zu mir, falls dir das hilft.','Von mir weg also.')}],
  ['alle','Wie geht es euch?',()=>say('x|Wir haben geschlafen. Abwechselnd.','i|Die andere schnarcht im Takt.','s|Das war der Berg.','k|Wir haben noch nichts gegessen. Ich sage das nur, falls jemand fragt.')]
 ],{gehen:'Ich probiere es.',abschied:['k|Ich gehe nicht weg.']})
}
async function hinein(){
 f.fuenf=true;sound('lock');wipe('flash');place('backstube',pcX(800),-1);sound('stone');saveGame();
 await say('0|Der Stein dreht sich. Es riecht nach kaltem Ofen und nach fünf Menschen, die sich nicht beschweren.','k|Du hast Staub im Haar.','Du auch.','k|Meiner ist älter.','w|Siebzehn Uhr vierzig. Frau Winter ist seit zweiundzwanzig Stunden und acht Minuten fort.','Sie steht draußen und hakt ab.','0|Else lacht. Es klingt, als wäre es ihr herausgerutscht.');
 note('Die letzte Tür ist offen. Alle fünf leben. David sagt, sein Fuß ist nicht der Rede wert. Else sagt etwas anderes.')
}
/* Die Backstube. Jakov ist kurz Gast. */
function backstube(){
 npc('k',async()=>{
  if(f.stuetze)return say('k|Ich wiege nicht viel.','w|Einundsechzig Kilo. Ich habe einen Arm frei und ein gutes Gefühl für Gewichte.');
  await say('Kannst du auftreten?','k|Ja.','x|Nein.','k|Auf dem anderen.','w|Ich nehme die linke Seite.','Dann nehme ich die rechte.','k|Ist sie da?',...(f.traded?['Oben. Sie hält den Hebel.']:['Sie steht draußen auf dem Sims.']),'k|Sie sollte zu Hause sein.','0|Er sagt es so leise, dass ich nicht antworten muss.');
  f.stuetze=true;wipe();place(s.room,s.x,s.dir,true)
 },'Siebzehn Jahre, Bartwuchs wie Kreidestaub. Den linken Schuh hat er neben sich gestellt.');
 npc('s',()=>say('s|Wir waren sieben Stunden lang still. Das ist für uns sehr lang.','i|Danach haben wir gesungen, damit der Berg weiß, wo er aufhören muss.'),'Den platten Hut hat sie in die Tasche gepackt. Weggeworfen hat sie ihn nicht.');
 npc('i',()=>say('i|Sagen Sie mir bitte, ob es draußen hell ist.','Noch eine halbe Stunde.','i|Das reicht.'),'Sie faltet die Decken. Alle, auch die, die keiner mitnimmt.');
 npc('w',()=>say(f.kerze===1?'w|Die Kerze hat neunundzwanzig Minuten gebrannt. Auf der Schachtel steht dreißig.':'w|Mit der Kerze haben wir den Gang gefunden. Danach brauchte sie keiner mehr auszublasen.','0|Er klappt die Uhr zu und steckt sie dorthin, wo das Herz ist.'),'Er hat den Hut abgebürstet. Im Dunkeln, und es ist kein Staub mehr darauf.');
 npc('x',()=>say('x|Bei uns zu Hause klemmt die Tür auch. Man muss sie ein wenig anheben.','0|Sie zeigt es mir mit der Hand.'),'Der Schlüssel hängt an seinem Band. Sie hat ihn geputzt.');
 hot('ofen','Backofen',0,0,0,0,0,'Ansehen',()=>say('Gavans Sage endet damit, dass alles versinkt. Vom Backen sagt sie nichts.'),'Groß genug für zwanzig Laibe. Davor liegt eine Hühnerfeder.');
 hot('gang','Spalt hinter dem Ofen',0,0,0,0,0,'Ansehen',()=>say('Nach zwei Metern nur noch Steine. Sie ist da durch, im Dunkeln und mit dem Mantel voraus.'),'So breit wie Dora.');
 hot('tuer','Steintür',0,0,0,0,0,'Gehen',async()=>{if(!f.stuetze)return say('k|Geht schon vor. Ich komme nach.','Wir gehen zusammen. Zeig den Fuß.');await hinaus()},'Dahinter steht kaltes Abendlicht.')
}
async function hinaus(){
 f.draussen=true; wipe();sound('step');place('lake',pcX(330),1);saveGame();
 await say('0|Wir gehen zurück, wie ich gekommen bin, Tür für Tür. Jede braucht zwei Hände, und diesmal sind genug da.','0|Auf dem Sims wird aufgerufen wie aus einem Kassenbuch. Zu jedem Namen gibt es ein Stück Brot.',
  'd|Blumau, Selma.','s|Aus Graz. Die letzten zwei Jahre waren wir aus Wien.','d|Blumau, Irma.','i|Ich bin die andere. Wir haben im Chor gesungen, bis er uns abbestellt hat. Seitdem üben wir unterwegs.',
  'd|Lichtenau, Emil.','w|Uhrmacher. Zweiter Bezirk. Ihre Armbanduhr geht vier Minuten nach, Herr Doktor.','d|Lichtenau, Else.','x|Ich habe den Schlüssel von unserer Wohnung noch. Ich will nur, dass das jemand weiß.');
 await say('d|Altarac, David.',...(f.traded?['k|Hier. Ganz.']:['e|Hier.','0|Sie hält ihn am Kragen fest. Von Weitem sähe es aus wie Schimpfen.','k|Ich kann das …','e|Nein.']),'k|Wer hungrig ist, komme und esse.','d|Das sagt man erst nächsten Freitag.','k|Ich übe.','d|Winter, Dora. Hier.');
 note('Selma und Irma Blumau aus Graz. Emil und Else Lichtenau aus Wien. Dora Winter. David. Ich habe die Namen zweimal nachgelesen.');
 await helferOben()
}
function gavanQuestion(){
 const z=ort=>sage().gesehen.some(x=>x[0]===ort),drau=f.traded?'Dora':'Ester';
 if(s.room==='vorhof')return f.vorhof?['Wie geht es weiter?','Geh durch die innere Tür.','Sie steht offen.']
  :['Wer klopft hier, und wie oft?',z('vorhof')?`Im Vorhof sitzt ${reliefWort('vorhof')}, also gilt ${fassungVon[relief('vorhof')]}. Klopfe ${oft[angabe('klopf',relief('vorhof'))].toLowerCase()} auf den Klopfstein.`:`Rufe am Lichtschlitz nach ${drau} und frage nach dem Zeichen. Oder lass dir Licht auf die Rückwand werfen. Dann weißt du, wessen Klopfzahl gilt.`,'Auf der Seite mit der Sage steht, wer wie oft geklopft hat. An der Wand steht, wem man hier glaubt.'];
 if(s.room==='sommerhof')return f.sommer?['Wie geht es weiter?','Geh durch den Durchgang rechts.','Der Stein ist zur Seite gerollt.']
  :['Für wen ist der siebte Platz?',`Lass ${drau} am Lichtschlitz den losen Stein herausziehen. Lege das Brot in die Mulde, auf die das Licht fällt. Oder taste alle sieben ab: Eine hat noch eine scharfe Kante.`,'Sechs Plätze sind vom Essen glatt. Und ich habe ein Stück Brot, das auf keiner Liste steht.'];
 if(s.room==='winterhof'){
  if(f.winter)return ['Wie muss die Hand liegen?',z('back')||s.asked['letzte.k.hand']?`Benutze die Bronzehand an der letzten Tür. Krümme nur den ${mitFinger[angabe('finger',relief('back'))]} und stelle das Gelenk auf „Von mir weg“.`:'Rufe an der letzten Tür nach David. Frage ihn nach der Hand oder nach dem Zeichen. Stelle die Bronzehand danach seitenverkehrt ein.','David sieht die Mulde von der anderen Seite. Was bei ihm rechts ist, ist bei mir links.'];
  const h=angabe('hof',relief('winterhof'));
  return ['Welcher Hof zuerst?',z('winterhof')?`Hier gilt ${fassungVon[relief('winterhof')]}. ${h==='beide'?`Rufe am Rad „Auf drei“, dann zieht ihr zugleich.`:`Erst ${h==='winter'?`der Schieber mit dem Stern, dann das Rad, dann wieder der Schieber`:`das Rad, dann der Schieber mit dem Stern, dann wieder das Rad`}.`}`:`Frage ${drau} am Rad, was dort über dem Rad steht, oder kratze den Kalk mit Katas Ofenhaken vom Steinfeld.`,'Der Stern ist der Winter, die Ähre der Sommer. In welcher Reihenfolge sie versunken sind, steht im Feldbuch dreimal verschieden.']
 }
 if(s.room==='backstube')return f.stuetze?['Wie kommen alle hinaus?','Geh durch die Steintür.','Emil nimmt links, ich nehme rechts.']:['Wie kommen alle hinaus?','Sprich mit David über seinen Fuß.','Einer von uns wird nicht zugeben, dass er nicht laufen kann.'];
 return rettungQuestion()
}
