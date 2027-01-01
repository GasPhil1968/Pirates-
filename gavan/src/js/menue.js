const $on=(k,cb)=>{if($(k))$(k).onclick=cb};
const opt=(k,label)=>`<button class="orn" id="${k}">${label}</button>`;
let soundUnlocked=false;
const version='5.0';
const schriftzug='<h1 class="schriftzug"><span>Gavans</span> <em>letzter Gast</em></h1>';
// Standzeit einer Tafel: in Ruhe zu lesen, auch laut. Wer fertig ist, tippt weiter.
function clip(sc,evt,loc,word,ms){return {sc,evt,loc,word,ms:Math.max(ms,4800,word.length*75+2000)}}
function montage(sequence,chapter=null){
 mode='film';cleanUI();if(chapter!==null)sound('chapter');stage.classList.add('film');
 return new Promise(resolve=>{
 let pos=-1,delay,done=false,bell;
 const finish=()=>{if(done)return;done=true;clearTimeout(delay);clearTimeout(bell);skipMovie=nextFrame=$('movie').onclick=null;stage.classList.remove('film');el('movie');resolve()};
 const next=()=>{
 clearTimeout(bell);clearTimeout(delay);let seg=sequence[++pos];if(!seg)return finish();
 let {sc,evt,loc,word,ms}=seg;
 scenePic(sc);if(sc==='rail'){
 el('changes',Array.from({length:6},(_,n)=>`<i class="steam" style="animation-delay:-${n*.5}s"></i>`).join(''))
 }
 $('set').style.animation='none';void $('set').offsetWidth;$('set').style.animation='';
 wipe(evt==='camera'?'flash':'change');if(sc==='rail')S.scene('rail');if(evt)sound(evt);
 if(evt==='collapse')bell=setTimeout(()=>sound('splash'),1200);
 if(evt==='knock')bell=setTimeout(()=>sound('knock'),780);
 let sub=seg.titel?`<div class="vorspann"><div class="eyebrow">${loc}</div>${schriftzug}<i class="turn">◆</i></div>`:chapter!==null&&pos===sequence.length-1?`<div class="intertitle"><div class="eyebrow">${kapitelwort(chapter)}</div><h2>${chapterNames[chapter]}</h2><p>${loc}</p><i class="turn">◆</i></div>`:`<div class="subtitle"><div class="eyebrow">${loc}</div>${word}<i class="turn">◆</i></div>`;
 el('movie',sub+`<div class="timeline" style="--duration:${ms}ms"></div><button id="skip" class="skip">Überspringen &nbsp; ›</button>`);
 if(!soundUnlocked&&!settings.mute){
 $('movie').insertAdjacentHTML('beforeend','<button id="introSound" class="skip">Ton einschalten</button>');
 $('introSound').onclick=unlock;
 }
 $('skip').onclick=e=>{e.stopPropagation();sound('cut');finish()};delay=setTimeout(next,ms)
 };
 skipMovie=finish;
 // Ein Doppeltipp soll nicht zwei Tafeln auf einmal überblättern.
 let turned=performance.now();
 nextFrame=()=>{if(performance.now()-turned<350)return;turned=performance.now();sound('page');next()};
 $('movie').onclick=e=>{if(!e.target.closest('button'))nextFrame()};
 next()
 }).then(()=>{mode='busy'})
}
/* Vor dem Auftakt und vor Kapitel I steht nur der Titel. Danach führt jedes Mal die Karte
   weiter, siehe reise.js. */
async function chapterMovie(n){
 if(n>1)await reise(n);
 S.scene(['saal','museum','cafe','print','intro','quay','kitchen','tischhof','ruin'][n]);
 if(!n)await montage([clip('saal','projector','Sarajevo  ·  22. März 1941, sechs Uhr abends','',2700)],0);
 if(n===1)await montage([clip('museum','projector','Sarajevo  ·  25. März 1941, sechs Uhr früh','',2700)],1)
}
async function still(key,title,text){await montage([clip(key,'camera',title,text,5500)]);place(s.room,s.x,s.dir,true)}
function menu(){
 // Von einer Tafel zurück: Das Titelbild steht noch, also nur die Tafel schließen.
 if(mode==='panel'&&one('#home .front')){
  const von=$(menuPunkt);mode='home';el('panel');panelClose=null;$('home').inert=false;one('.front').classList.remove('auftritt');
  $('sound').innerHTML=icon(settings.mute?'off':'on');von?.focus({preventScroll:true});return
 }
 mode='home';cleanUI();s=null;f=null;owner='';
 // Nach dem Vorspiel steht die Szene schon. Sonst wird sie hier aufgebaut.
 if(stage.classList.contains('vorspiel'))vorspielEnde();else{titelszene();wipe()}
 S.scene('menu');const can=read('auto'),wo=can&&chapterNames[can.ch];
 el('home',`<section class="front auftritt"><div class="titleBlock">${schriftzug}<p class="unterzeile">Ein Abenteuer mit Jakov Soldo</p><i class="schwung"></i><nav class="titles" aria-label="Hauptmenü">${can?`<button id="resume" class="haupt" style="--n:0">Fortsetzen${wo?`<small>${kapitelwort(can.ch)} · ${wo}</small>`:''}</button>`:''}<button id="new" class="haupt" style="--n:1">Neues Spiel</button>${[['chapters','Kapitel'],['slots','Spielstände'],['config','Einstellungen'],['again','Intro ansehen']].map(([k,t],n)=>`<button id="${k}" style="--n:${n+2}">${t}</button>`).join('')}</nav></div><footer><span>Version ${version}</span><span>© by FG</span><span id="cacheState"></span></footer>
 <div class="quick"><button id="sound" class="sq" aria-label="Ton umschalten">${icon(settings.mute?'off':'on')}</button><button id="screen" data-fg-toggle class="sq" aria-label="Vollbild">${icon('full')}</button></div></section>`);
 if(location.protocol.startsWith('http')&&'serviceWorker' in navigator){
   const label=$('cacheState');label.textContent='Offline-Dateien werden geladen';
   navigator.serviceWorker.ready.then(async registration=>{
     const items=await Promise.all(['./index.html','./icon-192.png','./icon-512.png','./manifest.webmanifest'].map(path=>caches.match(new URL(path,document.baseURI).href)));
     if(items.every(Boolean))label.textContent='Offline bereit';else label.textContent='';
   }).catch(()=>{label.textContent=''})
 }
 /* Der Knopf im Titelbild meint alles, was klingt. In den Einstellungen geht es einzeln. */
 $on('sound',()=>{settings.mute=!settings.mute;if(settings.mute){settings.musikWar=settings.musik!==false;settings.musik=false}else settings.musik=settings.musikWar!==false;prefs();Musik.schalte();$('sound').innerHTML=icon(settings.mute?'off':'on');sound('click')});
 $on('screen',full);$on('again',intro);$on('new',()=>can?confirmIt('Neue Reise beginnen?','Der automatische Spielstand wird ersetzt. Manuelle Spielstände und freigeschaltete Kapitel bleiben erhalten.',()=>fresh(),menu):fresh());$on('resume',()=>loadGame(can));
 $on('chapters',chapters);$on('slots',()=>slots(false,menu));$on('config',()=>config(menu));
 one('.titles').addEventListener('click',e=>{menuPunkt=e.target.closest('button')?.id||''},true)
}
let menuPunkt='';   // zuletzt gewählter Menüpunkt, dorthin kehrt die Tastatur zurück
function full(){window.fgToggleFullscreen()}
function confirmIt(title,desc,done,back){
 tell(title,`<p>${desc}</p><div class="actions">${opt('no','Abbrechen')}${opt('yes','Bestätigen')}</div>`,back);
 $on('yes',()=>{el('panel');done()});$on('no',back)
}
/* Ein neues Spiel beginnt im Auftakt. Wer ihn kennt, steigt im Kapitelmenü bei I ein. */
async function fresh(c=0){
 cleanUI();s={v:format,ch:c,room:beginnings[c][0],x:43,dir:1,bag:[],notes:[],asked:{},flags:{}};f=s.flags;
 await startChapter(c);idle()
}
function loadGame(data){
 if(!data||data.v!==format||!beginnings[data.ch]||!Object.hasOwn(rooms,data.room)||!data.flags||!Array.isArray(data.notes)||!Array.isArray(data.bag)||data.bag.some(k=>!Object.hasOwn(inventory,k)))return notice('Dieser Stand konnte nicht geöffnet werden.');
 mode='busy';cleanUI();sound('load');s=copy(data);f=s.flags;
 if(s.imported){resumeOld();return}
 place(s.room,s.x,s.dir,true);idle();badge()
}
function chapters(){
 tell('Kapitel',`<div class="list">${chapterNames.map((name,i)=>{const zu=i>1&&!read('start'+i);return `<button class="orn" data-ch="${i}" ${zu?'disabled':''}><b>${roman[i]}</b><span>${zu?'Noch nicht erreicht':name}</span></button>`}).join('')}</div><p>Die Reise schaltet jedes Kapitel mit deinen bisherigen Entscheidungen frei.</p>`,menu,'Gavans letzter Gast');
 all('[data-ch]').forEach(b=>b.onclick=()=>{
 const n=+b.dataset.ch;let run=async()=>{if(n<=1)return fresh(n);let data=read('start'+n);s=copy(data);f=s.flags;await startChapter(n);idle()};
 if(read('auto'))confirmIt('Kapitel neu beginnen?','Das ersetzt den automatischen Spielstand.',run,chapters);else run()})
}
function slots(saving,back){
 const ks=saving?['1','2','3']:['auto','1','2','3'];
 tell(saving?'Spiel sichern':'Spiel laden',`<section class="list">${ks.map(k=>{
 let v=read(k);if(!v||v.v!==format||!rooms[v.room])v=null;return `<button data-slot="${k}" ${!v&&!saving?'disabled':''} class="slot orn"><i${v?` data-bild="${v.room}"`:''}></i><div><b>${k==='auto'?'Automatisch':'Platz '+k} · ${v?rooms[v.room][0]:'Frei'}</b><small>${v?(v.imported?'Älterer Stand · ':'')+roman[v.ch]+' · '+new Date(v.stamp).toLocaleString('de-DE'):'Leer'}</small></div></button>`}).join('')}</section>`,back);
 all('[data-bild]').forEach(i=>male(i,i.dataset.bild));
 all('[data-slot]').forEach(b=>b.onclick=()=>{
 let k=b.dataset.slot,old=read(k);
 function run(){if(!saving)return loadGame(old);saveGame(k);back();sound('save');notice(noDisk?'Diese Sitzung erlaubt nur temporäres Speichern.':'Auf Platz '+k+' gespeichert.')}
 if(saving&&old)confirmIt('Platz '+k+' überschreiben?','Der bisherige Spielstand auf diesem Platz wird ersetzt.',run,()=>slots(saving,back));else run()
 })
}
/* Ein Schalter: Name, die zwei Möglichkeiten, gilt die erste?, umlegen. Was noch niemand
   umgestellt hat, ist an. Die Wörter stehen so auch in der Spielanleitung. */
const giltAn=k=>settings[k]!==false,AN=['An','Aus'],legeUm=k=>{settings[k]=!giltAn(k)};
const regler={
 mute:['Geräusche',AN,()=>!settings.mute,()=>{settings.mute=!settings.mute}],
 musik:['Musik',AN,()=>giltAn('musik'),()=>legeUm('musik')],
 hoverSound:['Mausklänge',AN,()=>!!settings.hover,()=>{settings.hover=!settings.hover}],
 motion:['Atmosphäre und Animationen',AN,()=>!!settings.motion,()=>{settings.motion=!settings.motion}],
 reise:['Reisekarte',['Bewegt','Still'],()=>giltAn('reise'),()=>legeUm('reise')],
 fast:['Lauftempo',['Normal','Schnell'],()=>!settings.fast,()=>{settings.fast=!settings.fast}],
 ruhig:['Ruhiger Modus',AN,()=>gemach(),()=>{settings.ruhig=!gemach()}],
 naehe:['Figuren reagieren auf Nähe',AN,()=>giltAn('naehe'),()=>legeUm('naehe')],
 hinweise:['Taschen-Hinweise',AN,()=>giltAn('hinweise'),()=>legeUm('hinweise')]
};
function config(back){
 const zeile=k=>`<button class="orn schalter" id="${k}"><span>${regler[k][0]}</span><span class="wahl"><b>${regler[k][1][0]}</b><b>${regler[k][1][1]}</b></span></button>`;
 const laut=()=>Math.round(100*(settings.volume??.83));
 tell('Einstellungen',`<div class="regler"><div><h3>Klang</h3>${zeile('mute')}<label class="volume">Lautstärke <input id="volume" type="range" min="0" max="100" value="${laut()}"><output id="volP"></output></label>${zeile('musik')}${zeile('hoverSound')}<h3>Bild</h3>${zeile('motion')}${zeile('reise')}${opt('full','Vollbild umschalten')}</div><div><h3>Spiel</h3>${zeile('fast')}${zeile('ruhig')}${zeile('naehe')}${zeile('hinweise')}<h3>Nachlesen</h3>${opt('help','Steuerung')}${opt('leute','Mitwirkende')}</div></div>`,back);
 /* Die Tafel bleibt beim Umlegen stehen, nur die Anzeige wechselt. Ein Schalter kann andere
    mitnehmen (ohne Animationen gilt der Ruhige Modus), darum immer alle. */
 const zeigen=()=>{
  for(const [k,[name,wahl,erste]] of Object.entries(regler)){
   const an=erste(),[a,b]=$(k).querySelectorAll('b');a.classList.toggle('an',an);b.classList.toggle('an',!an);$(k).setAttribute('aria-label',name+': '+wahl[an?0:1])
  }
  $('volP').textContent=laut()+' %';$('volume').style.setProperty('--p',laut()+'%')
 };
 for(const k in regler)$on(k,()=>{regler[k][3]();prefs();if(k==='musik')Musik.schalte();zeigen();sound('click')});
 $('volume').oninput=e=>{settings.volume=e.target.value/100;S.level(settings.volume);zeigen();write('prefs',settings)};
 $('volume').onchange=()=>sound('click');
 zeigen();
 $on('full',full);$on('help',()=>help(()=>config(back)));$on('leute',()=>mitwirkende(()=>config(back)))
}
function help(back){
 tell('Unterwegs mit Jakov',`<div class="hilfe"><p>Tippe auf eine Person, um sie anzusprechen, und auf einen Gegenstand, um ihn zu nehmen oder zu benutzen. Drücke lange, um nur hinzusehen. Am Rechner geht dafür auch die rechte Maustaste. Das Auge zeigt alle Ziele. Tippe auf den Boden, um zu gehen.</p><p>Wähle einen Gegenstand in der Tasche und dann sein Ziel. Für eine Kombination die Tasche erneut öffnen. Im Feldbuch stehen Jakovs Beobachtungen. „Denkanstoß“ und „Lösung zeigen“ sind freiwillig.</p><p>Tippen oder Leertaste blättert in Gesprächen und Zwischentafeln. Auf der Reisekarte zieht das erste Tippen die Linie zu Ende, das zweite führt weiter. Die Ziffern wählen Themen und Antworten, Esc beendet ein Gespräch. Was du schon gefragt hast, ist abgedunkelt.</p><p>Drei kurze Szenen laufen in Echtzeit. Wer danebengreift, fängt sofort neu an. Der „Ruhige Modus“ in den Einstellungen nimmt ihnen die Uhr. Dort lassen sich auch Musik, bewegte Bilder, Reaktionen auf Nähe und Taschen-Hinweise abschalten.</p><p>M öffnet die Orte in Sarajevo, I die Tasche, F das Feldbuch, H die Ziele und Esc die Pause. Mit der Tabulatortaste gehst du durch die Ziele, Enter handelt, A sieht an.</p></div>`,back,'Gavans letzter Gast')
}
function mitwirkende(back){
 tell('Mitwirkende',`<p>FG Arkada · Gavans letzter Gast · Version ${version}<br>Illustrationen, Text, Musik und Umsetzung mit KI-Unterstützung.<br>Schriften: Almendra, Lora und Lato, unter der SIL Open Font License.<br>Musik und Geräusche entstehen beim Spielen im Browser.</p><p>Flächen mit der Aufschrift „Bild fehlt noch“ sind noch nicht gemalt.</p><hr><p>Handlung, Felstür und Figuren sind erfunden. Die Daten vom 25. März bis 6. April 1941 sind es nicht. Der Name Altarac war in Sarajevo häufig. Viele, die ihn trugen, wurden ermordet.</p>`,back,'Gavans letzter Gast')
}
function pause(){
 lock();tell('Pause',`<div class="list">${opt('go','Zurück ins Spiel')}${opt('save','Speichern')}${opt('load','Laden')}${opt('cfg','Einstellungen')}${opt('learn','Steuerung')}${opt('back','Hauptmenü')}</div>`,idle,rooms[s.room][0]+' · '+kapitelwort(s.ch)+(inSarajevo()?' · '+elapsed():''));
 $on('go',idle);$on('save',()=>slots(true,pause));$on('load',()=>slots(false,pause));$on('cfg',()=>config(pause));$on('learn',()=>help(pause));
 $on('back',()=>{saveGame();menu()})
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
 const key=e.key.toLowerCase();
 if(key==='escape'){
 if(mode==='film')skipMovie?.();else if(mode==='dlg')one('.topics .leave')?.click();else if(panelClose)panelClose();else if(selected)idle();else if(['room','moveFree'].includes(mode))pause();return}
 if(mode==='film'){if([' ','enter','arrowright'].includes(key)){e.preventDefault();nextFrame?.()}return}
 if(mode==='dlg'){
 if(advancer&&[' ','enter'].includes(key)){e.preventDefault();advancer()}else if(/^[1-9]$/.test(key))(one(`[data-ans="${+key-1}"]`)||key==='1'&&$('zwischen'))?.click?.();return}
 if(!['room','moveFree'].includes(mode))return;
 if(key==='m'&&inSarajevo())travel();if(key==='i')$('bag')?.click();if(key==='f')journal();if(key==='h')$('eye')?.click();
 if(key==='a'){const z=active.find(z=>z.knopf===document.activeElement);if(z)press(z,true)}
});
function unlock(){S.init();soundUnlocked=true;let b=$('introSound');if(b)b.style.visibility='hidden'}
// Auf dem Tablet gibt erst das Loslassen den Ton frei, nicht schon das Berühren.
for(const n of ['pointerdown','pointerup','keydown'])document.addEventListener(n,unlock,{passive:true});
document.addEventListener('visibilitychange',()=>S.mute(document.hidden||settings.mute));
document.addEventListener('contextmenu',e=>e.preventDefault());
/* Beim allerersten Öffnen läuft das Vorspiel, danach nur noch auf Wunsch über „Intro ansehen“. */
prefs();
/* Erst wenn alle Skripte da sind: Die Demo hängt hinter diesem noch eines an, das die Kapitelliste kürzt. */
addEventListener('DOMContentLoaded',()=>settings.vorspiel?menu():intro());


