/* Kapitel VIII, dritter Teil: sechs Menschen, ein Korb, eine Waage. Danach Niko.
   Alte Winde: zwei je Fahrt bis 140 Kilo, mit den Bergleuten bis 150. Veits Motor: drei je
   Fahrt bis 205 Kilo. Die Regeln stehen in einspruch(), und nur dort. Eine Fahrt, nach der
   es nicht mehr aufginge, lässt Dora nicht zu: Sie rechnet voraus. Deshalb gibt es keine
   Sackgasse, und das Feldbuch kann aus jedem Stand die nächste Fahrt nennen. */
'use strict';
const gewichte={d:68,k:61,s:59,i:62,w:81,x:69},rufname={d:'Dora',k:'David',s:'Selma',i:'Irma',w:'Emil',x:'Else'},werkzeug=4;
const wiegt=p=>gewichte[p]+(p==='w'&&!f.leicht?werkzeug:0),summe=(wer,wie=wiegt)=>wer.reduce((a,p)=>a+wie(p),0);
const bergleute=()=>!f.traded&&f.apology==='press',seadDa=()=>!f.traded&&f.ySon!==2;
const grenze=()=>f.traded?205:bergleute()?150:140,plaetze=()=>f.traded?3:2;
const obenSchon=()=>(f.fahrten||[]).flat(),unten=()=>Object.keys(gewichte).filter(p=>!obenSchon().includes(p));
const aufzaehlung=l=>l.length>1?l.slice(0,-1).join(', ')+' und '+l.at(-1):l[0]||'';
/* Was gegen eine Fahrt spricht, unabhängig vom Gewicht. vor: Zahl der Fahrten davor, da: wer noch unten ist. */
function regel(wahl,da,vor){
 const rest=da.filter(p=>!wahl.includes(p)),letzte=!rest.length;
 if(wahl.includes('d')&&!letzte)return ['d|Ich bin die Kasse. Die Kasse geht zuletzt.'];
 if(letzte?wahl.includes('k'):rest.length<=plaetze()&&rest.includes('k'))return ['d|David nicht in der letzten Fahrt. Beim Einsteigen müssen ihn zwei stützen, und am Ende ist hier niemand mehr.'];
 if(f.traded)return null;
 if(wahl.includes('w')&&!vor)return [(bergleute()?'f|':'e|Die beiden sagen: ')+'Zum Anfang keinen über siebzig. Die Klinke hat vier Jahre gestanden.'];
 if(wahl.includes('s')&&da.includes('i'))return [wahl.includes('i')?'i|Nicht zusammen. Oben muss eine den Takt singen, und unten muss eine antworten.':'s|Erst die andere. Sie singt oben den Takt für die Kurbel, und ich antworte von unten.'];
 return null
}
/* Alle Fahrten, mit denen es von hier an noch aufgeht, oder null. Emil kann sein Werkzeug immer ablegen. */
function loesung(da=unten(),vor=(f.fahrten||[]).length){
 if(!da.length)return [];
 const n=plaetze(),leicht=p=>gewichte[p];
 const waehle=(ab,wahl)=>{
  if(wahl.length===n){
   if(summe(wahl,leicht)>grenze()||regel(wahl,da,vor))return null;
   const dann=loesung(da.filter(p=>!wahl.includes(p)),vor+1);return dann&&[wahl,...dann]
  }
  for(let i=ab;i<da.length;i++){const r=waehle(i+1,[...wahl,da[i]]);if(r)return r}
  return null
 };
 return waehle(0,[])
}
function einspruch(wahl){
 const kilo=summe(wahl),da=unten(),rest=da.filter(p=>!wahl.includes(p)),vor=(f.fahrten||[]).length;
 if(wahl.length<plaetze())return [f.traded?'Drei gehen hinein, und zwei Fahrten haben wir. Jeder Korb muss voll sein.':'Zwei gehen hinein, und drei Fahrten haben wir. Jeder Korb muss voll sein.'];
 if(kilo>grenze()){
  const nah=wahl.includes('w')&&!f.leicht&&kilo-werkzeug<=grenze();if(wahl.includes('w'))f.werkzeugda=true;
  return [`Die Waage zeigt ${kilo}. Bei ${grenze()} hebt sich ${f.traded?'der Motor aus den Schrauben':'die Klinke'}.`,...(nah?['w|Mein Werkzeug wiegt vier Kilo. Ich trage es seit sechsundzwanzig Jahren am Leib.']:[])]
 }
 const nein=regel(wahl,da,vor);if(nein)return nein;
 if(rest.length&&!loesung(rest,vor+1)){
  const wer=aufzaehlung([...rest.filter(p=>p!=='d').map(p=>rufname[p]),'ich']);
  return [rest.length<=plaetze()?`d|Dann bleiben ${wer}. Das sind zusammen ${summe(rest,p=>gewichte[p])} Kilo.`:`d|Ich rechne voraus. Dann bleiben ${wer}, und das geht in zwei Fahrten nicht auf.`]
 }
 return null
}
/* Die Waage am Korb. Antippen setzt hinein und nimmt wieder heraus. Was die Waage einmal
   gezeigt hat, steht danach beim Namen. */
function korbtisch(){
 const drin=[],vor=(f.fahrten||[]).length,oben=obenSchon();f.gewogen=f.gewogen||{};
 return new Promise(fertig=>{
  mode='panel';sound('chain');
  const zu=r=>{panelClose=null;el('panel');mode='busy';fertig(r)},da=gibt('korb');
  el('panel',`<div class="deck"><section class="raetsel korbtisch" role="dialog" aria-label="Förderkorb">
   <div class="waage"><div class="zifferblatt"><i class="zeiger"></i><i class="strich"></i><b id="kilo">0</b><small>Kilo</small></div><div class="korbbild${da?'':' form'}"${da?` style="background-image:url('${art('korb')}')"`:''}><span id="drin"></span>${da?'':'<em>Korb · Bild fehlt noch</em>'}</div></div>
   <div class="liste"><div class="eyebrow">${['Erste','Zweite','Dritte'][vor]} Fahrt · höchstens ${grenze()} Kilo</div><h2>Wer steigt ein?</h2>
    <div class="leute">${unten().map(p=>`<button data-wer="${p}" aria-pressed="false">${portrait(p,true)}<span><b>${rufname[p]}</b><small></small></span></button>`).join('')}</div>
    <p class="lage" role="status">${oben.length?`Oben sind ${aufzaehlung(oben.map(p=>rufname[p]))}.`:f.traded?'Drei Plätze je Fahrt. Zwei Fahrten, dann ist das Benzin alle.':'Zwei Plätze je Fahrt. Drei Fahrten, dann ist es dunkel.'}</p>
    <div class="actions">${opt('korbLos','Hochziehen')}${opt('ablegen','Werkzeug hierlassen')}${opt('korbWeg','Zurück')}</div></div><button class="x" aria-label="Schließen">×</button></section></div>`);
  const lage=t=>{one('.korbtisch .lage').innerHTML=t.map(z=>{const [,wer,text]=/^(?:(\w)\|)?(.*)$/.exec(z);return wer?`<b>${names[wer].split(' ')[0]}:</b> ${text}`:text}).join('<br>')};
  const zeige=()=>{
   const n=summe(drin);$('kilo').textContent=n;one('.zeiger').style.transform=`rotate(${lim(n/grenze(),0,1.25)*220-110}deg)`;one('.zifferblatt').classList.toggle('schwer',n>grenze());
   $('drin').textContent=aufzaehlung(drin.map(p=>rufname[p]));
   all('[data-wer]').forEach(b=>{const p=b.dataset.wer;b.setAttribute('aria-pressed',String(drin.includes(p)));b.lastElementChild.lastElementChild.textContent=f.gewogen[p]?`${wiegt(p)} Kilo`:'nicht gewogen'});
   $('ablegen').hidden=!f.werkzeugda||f.leicht||!unten().includes('w')
  };
  all('[data-wer]').forEach(b=>b.onclick=()=>{
   const p=b.dataset.wer,i=drin.indexOf(p);
   if(i>=0){drin.splice(i,1);sound('put')}
   else if(drin.length>=plaetze()){sound('reject');return lage([f.traded?'Drei stehen schon darin. Ein vierter müsste sitzen können.':'Zwei stehen schon darin. Mehr Platz hat der Korb nicht.'])}
   else{drin.push(p);f.gewogen[p]=true;sound('weight')}
   zeige()
  });
  $('ablegen').onclick=()=>{f.leicht=true;sound('metal');zeige();lage(['Emil legt die Rolle mit dem Werkzeug auf den Sims, gerade, als käme gleich ein Kunde.','Jure, 98 Kilo. Zurück, 97. Der hat auch etwas unten gelassen.'])};
  $('korbLos').onclick=()=>{const nein=einspruch(drin);if(nein){sound('grate');zeige();const e=one('.waage');e.classList.remove('nein');void e.offsetWidth;e.classList.add('nein');return lage(nein)}zu([...drin])};
  panelClose=()=>{sound('put');zu(null)};one('.korbtisch .x').onclick=$('korbWeg').onclick=()=>panelClose();zeige()
 })
}

/* Wer oben steht, haben frühere Kapitel entschieden. */
async function helferOben(){
 if(f.traded){
  sound('motor');await say('0|Oben hustet der Motor und läuft weiter.','e|Drei auf einmal! Zweimal! Dann ist der Tank leer!',...(f.apology==='press'?['e|Zwei Bergleute waren da, mit der Zeitung. Dann haben sie gesehen, wer den Motor gebracht hat, und sind wieder gegangen!']:[]))
 }else{
  await say('e|Ich fahre wieder hinauf. Oben fehlt jemand, der zählen kann.','Du bist gerade erst heruntergekommen.','e|Ich wollte ihn einmal selbst sehen.');
  sound('winch');roomActors.e?.remove();delete roomActors.e;
  if(bergleute())await say('0|Nach einer Weile ruft von oben eine fremde Stimme.','f|Glück auf! Sind Sie der Mann aus der Zeitung?','Ich bin der Mann, der sich berichtigt hat.','f|Das Bild war gut. Wir haben gefragt, wer es gemacht hat, und da stand sie schon an der Kurbel.','f|Zu viert ziehen wir hundertfünfzig.');
  if(seadDa())await say('g|Ich halte das Führungsseil!','Sead? Weiß dein Vater, dass du hier bist?','g|Seit der letzten Kurve!')
 }
 f.oben=true;
 if(f.route==='post')await say(f.traded?'e|Ibro steht mit dem Siebzehner an der Straße! Er sagt, er ist gar nicht hier!':'p|Der Siebzehner steht an der Straße! Vierhundert Kilo Luft, hin und zurück!');
 if(f.route==='vuk')await say('e|An der Straße stehen zwei Wagen ohne Licht! Radovićs Leute! Hinten sitzt schon einer drin, der kein Gepäck hat!','Der Bote.');
 note(f.traded?'Veits Motor zieht drei Menschen auf einmal, zusammen höchstens 205 Kilo. Das Benzin reicht für zwei Fahrten.':`Der Korb fasst zwei. Die Winde zieht ${bergleute()?'150 Kilo, seit zwei Bergleute mitdrehen':'140 Kilo'}. Drei Fahrten, dann ist es dunkel.`);
 badge()
}
const fahrtbild={
 get k(){return f.traded?'Als David aus dem Korb steigt, bekommt Ester zuerst seinen Schuh in die Arme. Dann ihren Vetter.':'David steigt auf einem Bein aus. Den Schuh hat er sich um den Hals gehängt.'},
 get i(){return f.traded?'Irma singt gegen den Motor an. Unten antwortet die andere.':'Irma bleibt an der Kurbel stehen und singt den Takt.'},get s(){return f.traded?'Selma singt gegen den Motor an. Unten antwortet die andere.':'Von unten nach oben wird Selmas Stimme langsam zu der anderen.'},
 w:'Emil hat die Umdrehungen gezählt. Es waren achtundsechzig.',x:'Else hält ihren Schlüssel in der Faust und sieht kein einziges Mal hinunter.'
};
async function korb(){
 if(unten().length<=plaetze())return nikoKommt();
 if(!f.korbda){f.korbda=true;await say('Über dem Korb hängt eine Waage. Sie ist aus Mostar, und sie ist die Einzige dort, die nie gelogen hat.','d|Ich mache die Liste.','Und ich das Seil.')}
 const wahl=await korbtisch();
 if(!wahl)return say('Erst rechnen. Dann ziehen.');
 f.fahrten=[...(f.fahrten||[]),wahl];const letzte=unten().length<=plaetze();
 if(letzte)await amSeil();
 await montage([clip('ruin',f.traded?'motor':'winch',f.fahrten.length>1?'Die zweite Fahrt':'Die erste Fahrt',wahl.map(p=>fahrtbild[p]).join(' '),4600)]);
 if(letzte){weg('korb',f.traded?'motor':'kurbel');return nikoKommt()}
 place('lake',pcX(330),1,true);saveGame();
 await say('e|Oben! Beide!','0|Dora macht zwei Haken. Der Bleistift ist kürzer als ihr Daumen.','d|Zwei. Ich habe noch vier.')
}
async function amSeil(){
 wipe();scenePic('schacht');S.scene('lake');mode='busy';
 await say('0|Auf halber Höhe kommt der Wind um den Felsen. Der Korb dreht sich einmal, ohne dass jemand gedreht hätte.',seadDa()?'g|Ich halte oben! Halten Sie unten, bis er vorbei ist!':'e|Das Führungsseil! Halt es fest, bis er vorbei ist! Dann gib nach!');
 await korbAmSeil(seadDa()?3:5,{halt:'Bö. Festhalten.',gib:'Ruhe. Seil geben.',nein:'Der Korb schlägt an den Fels und rutscht ein Stück zurück.'});
 await say('0|Der Korb schrammt über die Kante. Oben greifen Hände zu.')
}

/* Niko. Er kommt mit dem leeren Korb. */
async function nikoKommt(){
 place('lake',pcX(330),1,true);sound(f.traded?'motor':'winch');
 dress('n',214,424,1.03,1);
 const n=unten().length,luege=(f.luegen||[])[0];
 await say('e|Er ist einfach gesprungen!','0|Der Korb kommt zurück. Er ist nicht leer.','n|Wenn du wüsstest, wie viel leichter du als Kind zu finden warst.','Wie hast du die sechs gefunden?','n|Jures Milchwagen steht seit Donnerstag bei mir im Hof. Zwischen den Kannen lag Mamas Kümmelbrot.','Du hast die Treppe gesprengt, Niko.','n|Ich habe gesagt, sie sollen warten, bis alle draußen sind.','d|Das haben Sie. Und gleich darauf haben Sie gesagt, dass der Wagen nicht mehr lange warten kann.');
 await say(...({ester:['n|Ester ist nicht mehr in Mostar, hast du gesagt. Eben hat sie mir da oben den Weg versperrt. Ich musste springen.'],buch:['n|„Welches Buch?“, hast du gesagt. So schlecht hast du schon als Kind gelogen.','Ich hatte einen guten Lehrer.'],ibro:['n|Ibro hat dir nichts erzählt, sagst du. Und dann bist du trotzdem hier.','Er hat guten Tag gesagt.']}[luege]||(f.luegen?['n|Du hast mich in Mostar kein einziges Mal angelogen. Damit hatte ich nicht gerechnet.']:[])));
 const a=f.frage=await ask('n',f.route==='vuk'?'Radovićs Leute stehen schon an der Straße. Zehn Minuten haben wir noch, Kleiner.':'In einer halben Stunde ist Radović hier, Kleiner. Wir haben noch Zeit.','Wofür? Was willst du hier retten? Das Buch?','Was willst du hier retten? Mich?','Was willst du hier retten? Dich?');
 await say(...[f.traded?['n|Wo ist es?','Bei Veit. Seit einer Stunde.','0|Er lacht. Es dauert nicht lange.']:['n|Ohne das Buch bin ich ein Spediteur, der Pech hatte.','Und mit dem Buch?','n|Einer, der sechs Leute verkauft hat.'],
  ['n|Dich habe ich zweimal in einen Zug gesetzt. Du steigst immer wieder aus.','Ich war nie gefragt worden, wohin.'],
  ['n|Da ist nicht mehr viel zu tragen.','0|Er sieht dabei auf seine Hände.']][a]);
 await say('n|Weißt du, was ein Semester in Wien kostet?',f.cow?'Eine Kuh. Ich weiß es seit Dienstag.':'Du hast jede Quittung aufgehoben, nicht wahr?',...(f.traded?['n|Dann gib mir wenigstens die Hand aus Bronze. Die nimmt jeder Händler.']:['n|Das rote Buch, Jakove. Gib es her.','0|Ich nehme es aus der Tasche und klemme es unter den Arm. In der Hand halte ich die Bronze.']));
 sound('rope');await say('d|Ihre Hand, Herr Soldo!','Niko, das ist mein Seil!','n|Dann bleib, wo du bist.');
 await montage([clip('lake','collapse','Am Felsentor','Die Klinge trennt das Seil. Jakov taumelt durch die Tür. Unter Nikos Schuh bricht der Sims ab. Dora bekommt Jakovs Jacke zu fassen.',4200),clip('vision','camera','Glasplatte Nr. 2','Jenseits der Schwelle eine Hand. Jetzt erkennt Jakov auch den schiefen kleinen Finger.',4000)]);
 place('threshold',50,1);note(`${n>2?'Drei':'Vier'} sind oben. Dora hält mich an der Jacke fest. Mein Bruder hängt am Rand der Schwelle.`);
 await say('n|Kleiner?','Zum letzten Mal hat er mich so genannt, als er mich auf den Zug nach Wien gesetzt hat.','n|Ich kann dich nicht sehen.');markers=true
}
/* Die Schwelle. Beide Wege kosten etwas, und beides sieht man vorher, wenn man hinsieht. */
function schwelle(){
 hot('save','Nikos Hand',22,51,26,38,null,'Hand ergreifen',()=>ending(true),()=>'Er hat noch die kleine Narbe, wo ich ihn mit dem Taschenmesser erwischt habe. Zum Greifen brauche ich beide Hände. In der einen ist die Bronze'+(f.traded?'.':', und unter dem Arm Doras Buch.')).sicher='cloth';
 hot('bolt','Der Riegel',84,39,26,36,null,'Tür verriegeln',()=>ending(false),'Die Tür schließt nur mit einer Hand in der Mulde. Die Bronze käme nie wieder heraus.').sicher='rattle'
}
function rettungQuestion(){
 if(unten().length<=plaetze())return ['Wer kommt da herunter?','Geh zum Förderkorb.','Der Korb ist schwerer, als er sein sollte.'];
 const l=loesung()[0],schwer=summe(l)>grenze();
 return ['Wer fährt mit wem?',`Öffne den Förderkorb. Als Nächste fahren ${aufzaehlung(l.map(p=>rufname[p]))}.${schwer?' Emil muss dafür sein Werkzeug hierlassen.':''}`,f.traded?'Dora geht zuletzt. David braucht unten noch Hände, die ihn stützen. Und Emil trägt etwas bei sich, das man auch hierlassen kann.':'Dora geht zuletzt. David braucht unten noch Hände, die ihn stützen. Die Schwestern singen nur von zwei Enden. Und Emil trägt etwas bei sich, das man auch hierlassen kann.']
}
/* Wer auf dem Sims wartet: [x, y] auf der Bühne. */
const simsplatz={d:[330,330],k:[560,476],s:[488,392],i:[408,374],w:[604,352],x:[652,356]};
const simsLeute=()=>!f.draussen?[]:[...unten().map(p=>[p,...simsplatz[p],.95,p==='i'?1:-1]),...(f.traded||f.oben?[]:[['e',250,330,.95,1]])];
raumbild.lake=()=>{if(f.draussen)$('changes').insertAdjacentHTML('beforeend',`<i class="korbhier${gibt('korb')?'':' form'}"${gibt('korb')?` style="background-image:url('${art('korb')}')"`:''}>${gibt('korb')?'':'<span>Korb · Bild fehlt noch</span>'}</i>`)};
function sims(){
 const da=unten();if(roomActors.k&&!roomActors.k._halt){roomActors.k._halt=2;pose(roomActors.k,2)}
 hot('korb','Förderkorb',0,0,0,0,0,'Beladen',korb,()=>`Geflochten, für zwei gebaut. Darüber hängt eine Waage ohne Glas. Bei ${grenze()} ist ein roter Strich.`);
 const wort={
  d:['d|Ich bin die Kasse. Die Kasse geht zuletzt.'],k:['k|Ich gehe, wann ihr wollt. Ich brauche nur zwei, die mich hineinheben.'],
  i:['i|Oben singe ich den Takt.','Kennen Sie das Lied der Kurbel?','i|Es hat zwei Töne. Den zweiten singt sie.'],s:['s|Ich antworte ihr von unten. So haben wir es immer gemacht.'],
  w:['w|Einundachtzig Kilo. Ohne Werkzeug.','Und mit?','w|Das hat noch nie jemand gefragt.'],x:['x|Mir ist gleich, wann. Nur nicht allein.']
 };
 if(roomActors.e)npc('e',()=>say('e|Er hat abgenommen.','David?','e|Alle.'),'Sie lässt den Kragen nicht los.');
 for(const p of da)if(roomActors[p])npc(p,()=>say(...wort[p]),{d:'Sie hält die Liste so, dass niemand hineinsehen muss.',k:'Er sitzt auf dem Sims. Den Schuh hat er neben sich gestellt, weit weg von der Kante.',s:'Sie summt schon, ohne Ton.',i:'Ihre Tasche ist schwerer als die andere. Da sind die Noten drin.',w:'An der Seite beult eine Lederrolle die Jacke aus.',x:'Sie hält den Schlüssel fest und bleibt einen halben Schritt hinter ihrem Mann.'}[p])
}
