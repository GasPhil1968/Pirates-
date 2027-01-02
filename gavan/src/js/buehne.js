
function portrait(id,active){if(ohneGesicht(id))return '';if(stimmen[id])return kopf(id,active);let town=townIDs.includes(id),n=(town?townIDs:roles).indexOf(id),url=art(town?'townFaces':n<0?'faces':'cast'),bg=n<0?(id==='j'?'0 0':'100% 0'):`${n%3*50}% ${n>2?100:0}%`;
 return `<div class="face ${active?'active':'dim'}" style="${id==='p'?'transform:scaleX(-1)':''}"><i style="background-image:url('${url}');background-position:${bg};background-size:${n<0?'200% 100%':'300% 200%'}"></i></div>`}
/* Eine Zeile oder eine Auswahl. Ohne Text steht nur die Themenliste unten im Bild.
   Sprecher 0 ist niemand: Was zu hören oder zu sehen ist, steht schräg und ohne Gesicht.
   Mit offen steht „Etwas sagen“ im Bild. Wer es drückt, liefert -1. */
function speak(id,text,choices=[],other='',list=null,offen=false){
 openConversation();mode='dlg';owner=text?id:'';let selbst=ich(),second=id===selbst?other:ohneGesicht(id)?'':id;
 if(second&&roomActors[second]){
 let delta=parseFloat(roomActors[second].style.left)-s.x;s.heading=delta<0?'W':'E';
 face(roomActors.j,delta);face(roomActors[second],-delta);s.dir=Math.sign(delta)||1;
 }
 for(let [k,a] of Object.entries(roomActors))pose(a,text&&k===id&&!(a._halt&&stimmen[k])?(k==='j'||k==='e'?2:1):a._halt||0)   // _halt: Haltung, die jemand behält, während andere reden
 const voices=text?`<div class="voices">${id==='0'?'':portrait(selbst,id===selbst)}<div class="speech ${id==='0'?'regie ':''}${text.length>165?"verylong":text.length>124?"long":""}" aria-live="polite">${id==='0'?'':`<div class="eyebrow">${names[id]}</div>`}${text}${!choices.length?'<small>◆</small>':''}</div>${second?portrait(second,second===id):''}</div>`:'';
 el('speaking',`<div class="dlg ${second?'':'single'}">${voices}${choices.length?`<div class="choices${list?' topics':''}${choices.length>7?' viele':''}">`+choices.map((v,i)=>`<button data-ans="${i}"${!list?'':i===choices.length-1?' class="leave"':list[i]?' class="asked" aria-description="schon gefragt"':''}>${v}</button>`).join('')+'</div>':''}${offen?'<button id="zwischen" class="orn">Etwas sagen</button>':''}</div>`);
 let a=roomActors[id];const my=++stamp;
 setTimeout(()=>{if(my===stamp&&a===roomActors[id])pose(a)},1270);
 return new Promise(resolve=>{
 const end=v=>{if(stamp!==my)return;stamp++;owner='';pose(a);advancer=null;el('speaking');mode='busy';resolve(v)};
 if(choices.length){all('[data-ans]').forEach((b,i)=>b.onclick=()=>{sound('choice');end(i)})}
 else{advancer=()=>end(0);one('.dlg').onclick=advancer}
 if(offen)$('zwischen').onclick=e=>{e.stopPropagation();sound('choice');end(-1)}
 })
}
async function say(...lines){const wer=l=>l[1]==='|'?l[0]:ich(),fremd=id=>id!==ich()&&!ohneGesicht(id);let other=wer(lines.find(l=>fremd(wer(l)))||'0|');if(other==='0')other='';
 for(let l of lines){let id=wer(l);if(fremd(id))other=id;await speak(id,l[1]==='|'?l.slice(2):l,[],other)}
}
/* Zuhören. Eine Zeile [Text, '#Marke'] lässt sich unterbrechen: Dann folgt der Einwurf,
   und es geht erst bei der Marke weiter. Was dazwischen stand, wird nicht nachgeholt.
   Nach dem ersten Mal ist der Knopf weg. Liefert, ob unterbrochen wurde.
   Der Einwurf ist eine Liste von Zeilen oder eine Funktion.
   Eine Funktion zwischen den Zeilen wird ausgeführt, etwa um das Bild zu wechseln. */
async function zuhoeren(zeilen,einwurf){
 let frei=true,other='e';
 for(let i=0;i<zeilen.length;i++){
  const [l,marke]=[].concat(zeilen[i]);if(typeof l==='function'){await l();continue}if(l[0]==='#')continue;
  const id=l[1]==='|'?l[0]:'j';if(id!=='j'&&!ohneGesicht(id))other=id;
  if(await speak(id,l[1]==='|'?l.slice(2):l,[],other,null,frei&&!!marke)<0){frei=false;await(typeof einwurf==='function'?einwurf():say(...einwurf));i=zeilen.indexOf(marke)}
 }
 return !frei
}
const ask=(id,text,...opt)=>speak(id,text,opt);
/* Gespräch mit Themen. Nach jedem Thema kommt die Liste wieder, bis der Spieler geht.
   Die Begrüßung fällt nur beim ersten Mal, gefragte Themen sind abgedunkelt und
   bleiben wählbar. themen() wird jedes Mal neu gelesen: [[Kennung, Frage, Antwort], …].
   Liefert eine Antwort ENDE, ist das Gespräch damit vorbei. */
const ENDE='ende';
async function talk(id,key,greeting,themen,{gehen='Ich sehe mich weiter um.',abschied=null}={}){
 const asked=s.asked??={};let text=asked[key]?'':greeting;asked[key]=1;
 for(;;text=''){
  const list=themen().filter(Boolean),mark=t=>key+'.'+t[0];
  const n=await speak(id,text,[...list.map(t=>t[1]),gehen],'',list.map(t=>!!asked[mark(t)]));
  if(n>=list.length)return abschied&&!asked[key+'.tschuess']?(asked[key+'.tschuess']=1,say(...abschied)):undefined;
  asked[mark(list[n])]=1;
  if(await list[n][2]()===ENDE)return ENDE
 }
}
function badge(){let [city,name]=rooms[s.room];el('badge',`<strong>${name}</strong><div class="eyebrow">${city}  ·  ${roman[s.ch]}</div>`);clearTimeout(autoHide);autoHide=setTimeout(()=>el('badge'),2900)}
function place(room,x,dir=1,restore=false){
 const plan=world[room];
 if(plan){
  const p=plan.entry&&(room==='archive'||room==='inn'||(room==='museum'&&x<25)||(room==='quay'&&x<30))?plan.entry:plan.start;
  if(!restore||!Number.isFinite(s.y)||!Number.isFinite(x))x=pcX(p[0]);
  if(!restore||!Number.isFinite(s.y))s.y=pcY(p[1]);
  if(!restore||!['N','S','E','W','NE','NW','SE','SW'].includes(s.heading))s.heading=dir<0?'W':'E'
 }
 const woher=s.room;s.room=stage.dataset.raum=room;s.x=x;s.dir=dir;scenePic(ansicht(room));applyChanges();players();if(!restore)kommtMit(woher);wipe();S.scene(f.epi&&room==='kitchen'?'morgen-still':room);
 markers=false;selected='';el('badge');owner=''
}
/* Was ein Kapitel in seinem eigenen Raum ins Bild legt: raumbild.<raum>=()=>… */
const raumbild={};
function applyChanges(){
 let r=s.room;el('changes');
 raumbild[r]?.();
 $('changes').insertAdjacentHTML('beforeend',platzhalterFelder(ansicht(r)));
 if(r==='museum'&&f.projector)$('changes').innerHTML=`<div class="darkroom" style="background-image:url('${art('vision')}')"></div>`;
 if(r==='museum'&&f.handTaken)$('changes').insertAdjacentHTML('beforeend','<div class="emptyfelt"></div>');
 if(inSarajevo())townChanges();
 if(r==='inn'&&f.sheet)$('changes').insertAdjacentHTML('beforeend',auflage('inn-laken','Laken',286,58,128,118));
 if(r==='kitchen'&&f.epi===1&&!got('huelle'))$('changes').insertAdjacentHTML('beforeend','<div class="traceItem" style="left:33%;top:39.8%;width:4cqw;z-index:640;--angle:-14deg">'+itemPic(inventory.huelle[0])+'</div>');
 if(r==='kitchen'&&f.epi>1&&!gibt('kitchen-offen'))$('changes').insertAdjacentHTML('beforeend','<div class="feld hell" style="left:49.8%;top:4.2%;width:9.4%;height:22%"><span>Tür offen<br>Bild fehlt noch</span></div>');
 if(r==='ruin'&&(!f.rig||f.traded)){$('changes').insertAdjacentHTML('beforeend',auflage('ruin-motor','Motorwinde',650,225,90,75));if(motorDa())$('changes').lastElementChild.dataset.tief=345}
 if(r==='truck')$('changes').insertAdjacentHTML('beforeend',auflage('truck-apparat','Wandapparat',114,128,34,50));
 if(r==='court'&&f.flow&&!f.disc)$('changes').insertAdjacentHTML('beforeend','<div class="traceItem" style="left:74%;top:66%;width:4cqw;--angle:-20deg">'+itemPic(18)+'</div>');
 if(r==='threshold')$('changes').innerHTML='<div class="danger"></div>';
 zwischenLeute()
}
/* data-tief="y" stellt etwas aus dem Raumbild zwischen die Figuren: Wer weiter vorn steht
   als y, steht davor. */
function zwischenLeute(){
 $('people').querySelectorAll('[data-tief]').forEach(e=>e.remove());
 $('changes').querySelectorAll('[data-tief]').forEach(e=>{e.style.zIndex=Math.round(e.dataset.tief*2);$('people').append(e)})
}
function hot(id,title,x,y,w,h,near,verb,fn,look='',item=''){
 const conf=ground?.plan.hot[id];if(conf){x=pcX(conf[0]);y=pcY(conf[1]);w=pcX(conf[2]);h=pcY(conf[3])}
 const z={id,title,x,y,w,h,near:ground?.plan.mark[id]??near,verb,fn,look,item};active.push(z);return z
}
function npc(id,fn,look='',item=''){
 const a=roomActors[id],[u,v]=a._gang?.ziel||wo(a),x=pcX(u),y=pcY(v),h=a._gang?pcY(heightAt(v)*a._gang.mass):a._size*(a._depth||1);   // wer noch geht, wird dort angesprochen, wo er ankommt
 return hot(id,names[id],x,y-h*.51,h*.24,h,null,'Ansprechen',fn,look,item)
}
function hideTips(){el('hover');el('badge');el('msg')}

function toolbars(){
 el('hud',`<div class="dock">${ich()==='j'?`<button id="bag" aria-label="Tasche" class="sq ${s.newBag?'new':''}">${itemPic(0)}</button>`:''}<button id="journal" aria-label="Feldbuch" class="sq ${s.newNote?'new':''}">${itemPic(1)}</button>${kartenblatt()?travelButton():''}</div><div class="quick"><button id="eye" aria-label="Hotspots" class="sq ${markers?'on':''}">${icon('eye')}</button><button id="pause" aria-label="Pause" class="sq">${icon('menu')}</button></div>`);
 if($('town'))$('town').onclick=travel;if($('bag'))$('bag').onclick=bag;$('journal').onclick=()=>journal();$('pause').onclick=pause;
 $('eye').onclick=()=>{markers=!markers;$('zones').classList.toggle('show',markers);$('eye').classList.toggle('on',markers);sound('click')};
 if(selected){
  el('tools',`<button id="held" class="inspect">${itemPic(inventory[selected][0])}${inventory[selected][1]} &nbsp; ×</button>`);
  $('held').onclick=()=>{sound('put');selected='';el('tools')};el('lehre')
 }
}
function idle(){closeConversation();
 if(mode==='end'||mode==='home')return;
 mode='room';owner='';selected='';active=[];panelClose=null;advancer=null;el('tools');el('hover');el('panel');el('speaking');el('zones');el('movie');applyChanges();interactions();
 $('zones').className=markers?'show':'';
 for(const z of active)$('zones').appendChild(zielknopf(z));
 toolbars();saveGame();erklaere()
}
function lock(){if(mode==='moveFree'){roomActors.j?.classList.remove('moving');pose(roomActors.j)}mode='busy';walkSerial++;loslassen();vergessen();hideTips();clearTimeout(lehreUhr);for(const id of ['hud','tools','panel','zones','lehre'])el(id);panelClose=null}
/* Handlung am Ziel, siehe press() in bedienung.js. Zum Ansehen bleibt Jakov stehen. */
async function act(z,look=false){
 let hand=selected;selected='';lock();
 try{
 if(look){sound('cloth');if(roomActors.j&&Math.abs(z.x-s.x)>2){s.dir=z.x<s.x?-1:1;s.heading=s.dir<0?'W':'E';face(roomActors.j,s.dir);pose(roomActors.j)}}
 else if(z.near!==null&&!await walkTo(z.near,z.x))return idle();
 mode='busy';
 if(look){await say(typeof z.look==='function'?z.look():z.look);if(z.verb==='Ansprechen')merkePerson(z.id)}
 else if(hand&&!z.item.split(' ').includes(hand)){sound('reject');await say(refusal(hand,z))}
 else{
 if(z.verb==='Ansprechen'?hand:z.near!==null&&z.verb!=='Gehen')await handgriff(z,hand);
 if(hand)sound('use');await z.fn(hand)}
 if(mode!=='end'&&mode!=='home')idle()
 }catch(err){console.error(err);idle();notice('Die Aktion wurde unterbrochen. Versuche es noch einmal.')}
}
$('zones').onclick=async e=>{
 if(!['room','moveFree'].includes(mode))return;
 vergessen();
 if(selected){sound('put');selected='';el('tools');return}
 if(!ground)return;
 hideTips();
 const box=stage.getBoundingClientRect(),point=[(e.clientX-box.left)*960/box.width,(e.clientY-box.top)*540/box.height];let p=walkTo(point),n=walkSerial;mode='moveFree';await p;if(walkSerial===n){mode='room';saveGame()}
};
function tell(title,content,close=idle,label=''){
 mode='panel';hideTips();panelClose=close;$('home').inert=true;
 el('panel',`<div class="shade"><section class="box" role="dialog" aria-label="${title}"><button aria-label="Schließen" class="x">×</button>${label?`<div class="eyebrow">${label}</div>`:''}<h2>${title}</h2>${content}</section></div>`);
 one('#panel .x').onclick=close;one('#panel .shade').onclick=e=>{if(e.target===e.currentTarget)close()};
}
/* Wer ein Stück in der Tasche lange drückt, sieht es sich an. Manchmal fällt dabei etwas auf. */
const besehen={};
function bag(){
 if(ich()!=='j')return;lock();mode='panel';s.newBag=false;const dismiss=()=>{sound('bagClose');idle()};panelClose=dismiss;sound('bag');
 el('panel',`<div class="deck"><div class="bag"><button class="x" aria-label="Schließen">×</button><div class="eyebrow">Jakovs Tasche</div><div class="rack">${s.bag.map(k=>`<button data-prop="${k}" class="${selected===k?'active':''}${neueStuecke.has(k)?' neu':''}">${itemPic(inventory[k][0])}${inventory[k][1]}</button>`).join('')}</div><div class="hint">${selected?inventory[selected][2]:s.bag.length?'Antippen: wählen  ·  Lange drücken: ansehen  ·  Zum Kombinieren die Tasche noch einmal öffnen.':'Noch leer. Fundstücke und Werkzeuge kommen hier hinein.'}</div></div></div>`);
 neueStuecke.clear();one('.deck').onclick=e=>{if(e.target===e.currentTarget)dismiss()};one('.bag .x').onclick=dismiss;
 all('[data-prop]').forEach(b=>{
 const describe=()=>{one('.bag .hint').textContent=inventory[b.dataset.prop][2]};
 b.onpointerenter=e=>{if(e.pointerType==='mouse')describe()};b.onfocus=describe;
 haltbar(b,{lang:()=>{describe();besehen[b.dataset.prop]?.()},tipp:()=>{let k=b.dataset.prop;
 if(selected&&k!==selected){let a=selected;selected='';lock();fuege(a,k).then(idle).catch(e=>{console.error(e);idle()});return}
 let pick=selected===k?'':k;idle();selected=pick;el('tools');toolbars();sound(selected?'select':'put')
 }})})
}
/* Das Feldbuch hat drei Seiten: Notizen mit der offenen Frage, die Sage, die anderen Wege. */
const leisten={notizen:['Notizen',()=>journal()],sage:['Die Sage',()=>blatt('sage')],wege:['Andere Wege',()=>blatt('wege')]};
const leiste=an=>`<nav class="leisten" aria-label="Feldbuch">${Object.entries(leisten).map(([k,[t]])=>`<button data-leiste="${k}"${k===an?' class="an" aria-current="page"':''}>${t}${k==='wege'?` <small>${gefunden().length} von ${Object.keys(andereWege).length}</small>`:''}</button>`).join('')}</nav>`;
function buchauf(an,inhalt){
 const turn=!!one('.diary');lock();mode='panel';panelClose=idle;s.newNote=false;sound(turn?'page':'book');
 el('panel',`<div class="book"><article class="diary ${an}">${leiste(an)}<button aria-label="Schließen" class="x">×</button>${inhalt}</article></div>`);
 one('.book').onclick=e=>{if(e.target===e.currentTarget)idle()};one('.diary .x').onclick=idle;
 all('[data-leiste]').forEach(b=>b.onclick=()=>{if(b.dataset.leiste!==an)leisten[b.dataset.leiste][1]()})
}
function blatt(k){buchauf(k,`<div class="ganz">${k==='sage'?sagenBlatt():wegeBlatt()}</div>`)}
/* Wo ein anderer schreibt oder ein anderes Jahr ist, steht links nur ein einziges Blatt. */
const notizblatt={grabung:'Juli 1937. Vier Wochen, zwei Leute, ein Huhn auf Leihbasis. Ester fotografiert. Ich messe nach.',keller:'Freitag, 4. April. Ich bin David. Ich schreibe nichts auf, es ist zu dunkel. Ich merke es mir.'};
function journal(page=s.notes.length-1){
 const info=objective(),fremd=notizblatt[s.room],entry=fremd?{n:s.ch,t:fremd}:s.notes[page];
 buchauf('notizen',`<section><div class="eyebrow">Feldbuch · ${roman[entry?.n??s.ch]}</div><h2>${chapterNames[entry?.n??s.ch]}</h2><p class="entry">${entry?.t||'Wo ist Dora?'}</p><div class="pages"${fremd?' style="visibility:hidden"':''}><button id="prev" aria-label="Frühere Notiz" ${page<=0?'disabled':''}>‹</button>${page+1} / ${s.notes.length}<button id="next" aria-label="Nächste Notiz" ${page>=s.notes.length-1?'disabled':''}>›</button></div></section><section class="think"><div class="eyebrow">${rooms[s.room][0]} · ${roman[s.ch]}</div><h2>Offene Frage</h2><p id="question">${info[0]}</p><p id="clue" role="status"></p><div class="hintbar"><button class="orn" id="hint">Denkanstoß</button><button class="orn" id="solve" hidden>Lösung zeigen</button></div></section>`);
 $('prev').onclick=()=>journal(page-1);$('next').onclick=()=>journal(page+1);
 $('hint').onclick=()=>{
  const open=$('clue').textContent!=='';
  sound(open?'back':'hint');$('clue').textContent=open?'':(info[2]||'Was habe ich über diesen Ort bereits erfahren?');
  $('hint').textContent=open?'Denkanstoß':'Ausblenden';$('solve').hidden=open||!info[1];
 };
 $('solve').onclick=()=>{sound('hint');$('clue').textContent=info[1];$('solve').hidden=true};
}


