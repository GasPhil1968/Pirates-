const $on=(k,cb)=>{if($(k))$(k).onclick=cb};
const opt=(k,label)=>`<button class="orn" id="${k}">${label}</button>`;
let soundUnlocked=false;
// Standzeit einer Tafel: in Ruhe zu lesen, auch laut. Wer fertig ist, tippt weiter.
function clip(sc,evt,loc,word,ms){return {sc,evt,loc,word,ms:Math.max(ms,4800,word.length*75+2000)}}
function montage(sequence,chapter=0){
 mode='film';cleanUI();if(chapter)sound('chapter');stage.classList.add('film');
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
 let sub=chapter&&pos===sequence.length-1?`<div class="intertitle"><div class="eyebrow">Kapitel ${roman[chapter]}</div><h2>${chapterNames[chapter]}</h2><p>${loc}</p><i class="turn">◆</i></div>`:`<div class="subtitle"><div class="eyebrow">${loc}</div>${word}<i class="turn">◆</i></div>`;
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
async function intro(){
 S.scene('intro');await montage([
 clip('lake','knock','Imotski   ·   22. März 1941','„Am Abend klopfte ein Fremder an Gavans Tür. Der reiche Mann zählte gerade die Laibe in seiner Kammer.“',3900),
 clip('prologue','thunder','Ester Altarac   ·   Fotografin','„Deine Mutter, Jakov, konnte mitten in einer Geschichte aufhören. Genau da, wo es weh tat.“',4300),
 clip('vision','camera','Glasplatte Nr. 2','„Als das Bild in der Schale auftauchte, dachte ich zuerst, ich hätte dich aus Versehen mit nach Hause genommen.“',4600)
 ]);menu()
}
async function chapterMovie(n){
 let route=[
 [],[clip('museum','projector','Sarajevo  ·  25. März 1941, sechs Uhr früh','',2700)],
 [clip('sarajevo','bell','Sarajevo   ·   Am Fluss','Bis Mittag will der Direktor wissen, wozu ein Museum Berichtigungen braucht. '+(f.apology==='ester'?'Unterwegs liest Ester das Blatt. An der vierten Brücke ist der halbe Rand vollgeschrieben.':'Unterwegs probiert Ester drei Anreden für ihren eigenen Brief aus. Keine davon taugt für die Post.'),5500),clip('cafe','cup','Baščaršija  ·  25. März 1941, am Nachmittag','',2900)],
 [clip('sarajevo','bell','25. März   ·   Am Fluss','Zwei Studenten teilen sich ein Extrablatt. In Wien hat die Regierung den Dreimächtepakt unterzeichnet. Als der eine das Blatt zerknüllt, liest der andere noch.',6000),clip('print','press','Druckerei Fenjer  ·  25. März 1941, am Abend','',3300)],
 [clip('rail','train','Unterwegs   ·   Im Tal der Neretva','Hinter Konjic steht der Zug eine ganze Nacht auf dem Nebengleis. Niemand sagt, warum. Ester schläft mit der Kamera auf dem Schoß. Als er wieder anruckt, sagt sie im Schlaf einen Namen. David.',5800),clip('truck','','Mostar  ·  27. März 1941','',2750)],
 [clip('quay','train','Die Küste','Am Kai zählt Ester sechs Koffer. Die Passagiere sind längst von Bord. Keiner kommt zurück, um sie abzuholen.',4250),clip('inn','door','Split  ·  29. März 1941','',2800)],
 [clip('rail','train','Auf dem Weg ins Hinterland','Am Ende der Bahnstrecke warten ein Postbus und vier Stunden Fußweg. Jakov trägt beide Koffer.',4800),clip('kitchen','fire','Roško Polje  ·  1. April 1941','',2800)],
 [clip('ruin','knock','Jenseits des Zavelim  ·  4. April','Die letzte von vier Nächten zu Fuß. Eine Sprengladung erschüttert den Hang. Kurz darauf rollt ein Lastwagen ohne Licht durchs Tal.',4800),clip('ruin','','Imotski  ·  5. April 1941','',3000)]
 ];S.scene(['','museum','cafe','print','intro','quay','kitchen','ruin'][n]);
 await montage(route[n],n)
}
async function still(key,title,text){await montage([clip(key,'camera',title,text,5500)]);place(s.room,s.x,s.dir,true)}
function menu(){
 mode='home';cleanUI();s=null;f=null;owner='';scenePic('lake');atmosphere('menu');S.scene('menu');
 actor('j',62.8,65,29,1);wipe();const can=read('auto');
 el('home',`<section class="front"><div class="titleBlock"><div class="eyebrow">Ein Abenteuer mit Jakov Soldo</div><h1>Gavans<br><em>letzter Gast</em></h1><div class="thread"></div><nav class="titles">${can?'<button id="resume">Fortsetzen</button>':''}<button id="new">Neues Spiel</button><button id="chapters">Kapitel</button><button id="slots">Spielstände</button><button id="config">Einstellungen</button><button id="again">Intro ansehen</button></nav></div><footer>FG ARKADA &nbsp; · &nbsp; V5 in Arbeit <span id="cacheState"></span></footer>
 <div class="quick"><button id="sound" class="sq" aria-label="Ton umschalten">${icon(settings.mute?'off':'on')}</button><button id="screen" data-fg-toggle class="sq" aria-label="Vollbild">${icon('full')}</button></div></section>`);
 if(location.protocol==='file:')$('cacheState').textContent=' · Lokale Ausgabe';
 else if('serviceWorker' in navigator){
   const label=$('cacheState');label.textContent=' · Offline-Dateien werden geladen';
   navigator.serviceWorker.ready.then(async registration=>{
     const items=await Promise.all(['./index.html','./icon-192.png','./icon-512.png','./manifest.webmanifest'].map(path=>caches.match(new URL(path,document.baseURI).href)));
     if(items.every(Boolean))label.textContent=' · Offline bereit';else label.textContent='';
   }).catch(()=>{label.textContent=''})
 }
 $on('sound',()=>{settings.mute=!settings.mute;prefs();$('sound').innerHTML=icon(settings.mute?'off':'on');sound('click')});
 $on('screen',full);$on('again',intro);$on('new',()=>can?confirmIt('Neue Reise beginnen?','Der automatische Spielstand wird ersetzt. Manuelle Spielstände und freigeschaltete Kapitel bleiben erhalten.',fresh,menu):fresh());$on('resume',()=>loadGame(can));
 $on('chapters',chapters);$on('slots',()=>slots(false,menu));$on('config',()=>config(menu))
}
function full(){window.fgToggleFullscreen()}
function confirmIt(title,desc,done,back){
 tell(title,`<p>${desc}</p><div class="actions">${opt('no','Abbrechen')}${opt('yes','Bestätigen')}</div>`,back);
 $on('yes',()=>{el('panel');done()});$on('no',back)
}
async function fresh(){
 cleanUI();s={v:format,ch:1,room:'museum',x:43,dir:1,bag:[],notes:[],asked:{},flags:{}};f=s.flags;
 await startChapter(1);idle()
}
function loadGame(data){
 if(!data||data.v!==format||!beginnings[data.ch]||!Object.hasOwn(rooms,data.room)||!data.flags||!Array.isArray(data.notes)||!Array.isArray(data.bag)||data.bag.some(k=>!Object.hasOwn(inventory,k)))return notice('Dieser Stand konnte nicht geöffnet werden.');
 mode='busy';cleanUI();sound('load');s=copy(data);f=s.flags;
 if(s.imported){resumeOld();return}
 place(s.room,s.x,s.dir,true);idle();badge()
}
function chapters(){
 tell('Kapitel',`<div class="list">${chapterNames.slice(1).map((name,i)=>`<button class="orn" data-ch="${i+1}" ${i&&!read('start'+(i+1))?'disabled':''}>${roman[i+1]} &nbsp; · &nbsp; ${i&&!read('start'+(i+1))?'Noch nicht erreicht':name}</button>`).join('')}</div><p>Die Reise schaltet jedes Kapitel mit deinen bisherigen Entscheidungen frei.</p>`,menu,'Gavans letzter Gast');
 all('[data-ch]').forEach(b=>b.onclick=()=>{
 const n=+b.dataset.ch;let run=async()=>{if(n===1)return fresh();let data=read('start'+n);s=copy(data);f=s.flags;await startChapter(n);idle()};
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
function config(back){
 // Was noch niemand umgestellt hat, ist an.
 const an=k=>settings[k]!==false,schalter=[['naehe','Figuren reagieren auf Nähe',['An','Aus']],['reise','Reisekarte',['Bewegt','Still']],['hinweise','Taschen-Hinweise',['An','Aus']]];
 tell('Einstellungen',`<div class="list zwei">${opt('mute','Geräusche · '+(settings.mute?'Aus':'An'))}<label class="volume">Lautstärke <input id="volume" type="range" min="0" max="100" value="${Math.round(100*(settings.volume??.83))}"><output id="volP">${Math.round(100*(settings.volume??.83))} %</output></label>${opt('hoverSound','Mausklänge · '+(settings.hover?'An':'Aus'))}${opt('motion','Atmosphäre und Animationen · '+(settings.motion?'An':'Aus'))}${schalter.map(([k,t,w])=>opt(k,t+' · '+w[an(k)?0:1])).join('')}${opt('fast','Lauftempo · '+(settings.fast?'Schnell':'Normal'))}${opt('full','Vollbild umschalten')}${opt('help','Steuerung & Mitwirkende')}</div>`,back);
 $('volume').oninput=e=>{settings.volume=e.target.value/100;S.level(settings.volume);$('volP').textContent=e.target.value+' %';write('prefs',settings)};
 $('volume').onchange=()=>sound('click');
 $on('hoverSound',()=>{settings.hover=!settings.hover;prefs();config(back);sound('click')});
 for(let k of ['mute','motion','fast'])$on(k,()=>{settings[k]=!settings[k];prefs();config(back);sound('click')});
 for(const [k] of schalter)$on(k,()=>{settings[k]=!an(k);prefs();config(back);sound('click')});
 $on('full',full);$on('help',()=>help(()=>config(back)))
}
function help(back){
 tell('Unterwegs mit Jakov',`<p>Tippe auf eine Person, um sie anzusprechen, und auf einen Gegenstand, um ihn zu nehmen oder zu benutzen. Drücke lange, um nur hinzusehen. Am Rechner geht dafür auch die rechte Maustaste. Das Auge zeigt alle Ziele. Tippe auf den Boden, um zu gehen.</p><p>Wähle einen Gegenstand in der Tasche und dann sein Ziel. Für eine Kombination die Tasche erneut öffnen. Im Feldbuch stehen Jakovs Beobachtungen. „Denkanstoß“ und „Lösung zeigen“ sind freiwillig.</p><p>Tippen oder Leertaste blättert in Gesprächen und Zwischentafeln. Die Ziffern wählen Themen und Antworten, Esc beendet ein Gespräch. Was du schon gefragt hast, ist abgedunkelt.</p><p>M öffnet die Orte in Sarajevo, I die Tasche, F das Feldbuch, H die Ziele und Esc die Pause. Mit der Tabulatortaste gehst du durch die Ziele, Enter handelt, A sieht an.</p><hr><p>FG Arkada · Gavans letzter Gast<br>Digitale Illustrationen und Umsetzung mit KI-Unterstützung.</p><p>Die Handlung und die Felstür sind erfunden, ebenso alle Figuren. Der Name Altarac war in Sarajevo häufig. Viele, die ihn trugen, wurden ermordet.</p>`,back,'Gavans letzter Gast')
}
function pause(){
 lock();tell('Pause',`<div class="list">${opt('go','Zurück ins Spiel')}${opt('save','Speichern')}${opt('load','Laden')}${opt('cfg','Einstellungen')}${opt('learn','Steuerung')}${opt('back','Hauptmenü')}</div>`,idle,rooms[s.room][0]+' · Kapitel '+roman[s.ch]+(inSarajevo()?' · '+elapsed():''));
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
 if(key==='m'&&inSarajevo())travel();if(key==='i')bag();if(key==='f')journal();if(key==='h')$('eye')?.click();
 if(key==='a'){const z=active.find(z=>z.knopf===document.activeElement);if(z)press(z,true)}
});
function unlock(){S.init();soundUnlocked=true;let b=$('introSound');if(b)b.style.visibility='hidden'}
// Auf dem Tablet gibt erst das Loslassen den Ton frei, nicht schon das Berühren.
for(const n of ['pointerdown','pointerup','keydown'])document.addEventListener(n,unlock,{passive:true});
document.addEventListener('visibilitychange',()=>S.mute(document.hidden||settings.mute));
document.addEventListener('contextmenu',e=>e.preventDefault());
prefs();intro();


