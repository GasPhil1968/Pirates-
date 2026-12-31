
function portrait(id,active){if(stimmen[id])return kopf(id,active);let town=townIDs.includes(id),n=(town?townIDs:roles).indexOf(id),url=art(town?'townFaces':n<0?'faces':'cast'),bg=n<0?(id==='j'?'0 0':'100% 0'):`${n%3*50}% ${n>2?100:0}%`;
 return `<div class="face ${active?'active':'dim'}" style="${id==='p'?'transform:scaleX(-1)':''}"><i style="background-image:url('${url}');background-position:${bg};background-size:${n<0?'200% 100%':'300% 200%'}"></i></div>`}
/* Eine Zeile oder eine Auswahl. Ohne Text steht nur die Themenliste unten im Bild.
   Sprecher 0 ist niemand: Was zu hören oder zu sehen ist, steht schräg und ohne Gesicht.
   Mit offen steht „Etwas sagen“ im Bild. Wer es drückt, liefert -1. */
function speak(id,text,choices=[],other='',list=null,offen=false){
 openConversation();mode='dlg';owner=text?id:'';let second=id==='j'?other:id==='0'?'':id;
 if(second&&roomActors[second]){
 let delta=parseFloat(roomActors[second].style.left)-s.x;s.heading=delta<0?'W':'E';
 face(roomActors.j,delta);face(roomActors[second],-delta);s.dir=Math.sign(delta)||1;
 }
 for(let [k,a] of Object.entries(roomActors))pose(a,text&&k===id?(k==='j'||k==='e'?2:1):a._halt||0)   // _halt: Haltung, die jemand behält, während andere reden
 const voices=text?`<div class="voices">${id==='0'?'':portrait('j',id==='j')}<div class="speech ${id==='0'?'regie ':''}${text.length>165?"verylong":text.length>124?"long":""}" aria-live="polite">${id==='0'?'':`<div class="eyebrow">${names[id]}</div>`}${text}${!choices.length?'<small>◆</small>':''}</div>${second?portrait(second,second===id):''}</div>`:'';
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
async function say(...lines){let other=lines.find(t=>t[1]==='|'&&!'j0'.includes(t[0]))?.[0]||'';
 for(let l of lines){let id=l[1]==='|'?l[0]:'j';if(!'j0'.includes(id))other=id;await speak(id,l[1]==='|'?l.slice(2):l,[],other)}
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
  const id=l[1]==='|'?l[0]:'j';if(!'j0'.includes(id))other=id;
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
 s.room=room;s.x=x;s.dir=dir;scenePic(ansicht(room));applyChanges();players();wipe();S.scene(f.epi&&room==='kitchen'?'morgen-still':room);
 markers=false;selected='';el('badge');owner=''
}
function applyChanges(){
 let r=s.room;el('changes');
 if(r==='museum'&&f.projector)$('changes').innerHTML=`<div class="darkroom" style="background-image:url('${art('vision')}')"></div>`;
 if(r==='museum'&&f.handTaken)$('changes').insertAdjacentHTML('beforeend','<div class="emptyfelt"></div>');
 if(inSarajevo())townChanges();
 if(r==='inn'&&f.sheet)$('changes').insertAdjacentHTML('beforeend',auflage('inn-laken','Laken',286,58,128,118));
 if(r==='kitchen'&&f.epi===1&&!got('huelle'))$('changes').insertAdjacentHTML('beforeend','<div class="traceItem" style="left:24.4%;top:33.6%;width:4.6cqw;--angle:-14deg">'+itemPic(inventory.huelle[0])+'</div>');
 if(r==='kitchen'&&f.epi>1&&!gibt('kitchen-offen'))$('changes').insertAdjacentHTML('beforeend','<div class="feld hell" style="left:49.8%;top:4.2%;width:9.4%;height:22%"><span>Tür offen<br>Bild fehlt noch</span></div>');
 if(r==='ruin'&&(!f.rig||f.traded))$('changes').insertAdjacentHTML('beforeend',auflage('ruin-motor','Motorwinde',650,225,90,75));
 if(r==='truck')$('changes').insertAdjacentHTML('beforeend',auflage('truck-apparat','Wandapparat',114,128,34,50));
 if(r==='court'&&f.flow&&!f.disc)$('changes').insertAdjacentHTML('beforeend','<div class="traceItem" style="left:74%;top:66%;width:4cqw;--angle:-20deg">'+itemPic(18)+'</div>');
 if(r==='threshold')$('changes').innerHTML='<div class="danger"></div>'
}
function hot(id,title,x,y,w,h,near,verb,fn,look='',item=''){
 const conf=ground?.plan.hot[id];if(conf){x=pcX(conf[0]);y=pcY(conf[1]);w=pcX(conf[2]);h=pcY(conf[3])}
 active.push({id,title,x,y,w,h,near:ground?.plan.mark[id]??near,verb,fn,look,item})
}
function npc(id,fn,look='',item=''){
 const a=roomActors[id],x=parseFloat(a.style.left),y=100-parseFloat(a.style.bottom),h=a._size*(a._depth||1);
 hot(id,names[id],x,y-h*.51,h*.22,h,null,'Ansprechen',fn,look,item)
}
function hideTips(){el('hover');el('badge');el('msg')}
function tooltip(t,x,y){let p=$('hover');p.textContent=t;const w=p.offsetWidth/stage.clientWidth*50+1;Object.assign(p.style,{left:lim(x,w,100-w)+'%',top:Math.max(10,y)+'%'})}
function toolbars(){
 el('hud',`<div class="dock"><button id="bag" aria-label="Tasche" class="sq ${s.newBag?'new':''}">${itemPic(0)}</button><button id="journal" aria-label="Feldbuch" class="sq ${s.newNote?'new':''}">${itemPic(1)}</button>${inSarajevo()?travelButton():''}</div><div class="quick"><button id="eye" aria-label="Hotspots" class="sq ${markers?'on':''}">${icon('eye')}</button><button id="pause" aria-label="Pause" class="sq">${icon('menu')}</button></div>`);
 if($('town'))$('town').onclick=travel;$('bag').onclick=bag;$('journal').onclick=()=>journal();$('pause').onclick=pause;
 $('eye').onclick=()=>{markers=!markers;$('zones').classList.toggle('show',markers);$('eye').classList.toggle('on',markers);sound('click')};
 if(selected){
  el('tools',`<button id="held" class="inspect">${itemPic(inventory[selected][0])}${inventory[selected][1]} &nbsp; ×</button>`);
  $('held').onclick=()=>{sound('put');selected='';el('tools')}
 }
}
function idle(){closeConversation();
 if(mode==='end'||mode==='home')return;
 mode='room';owner='';selected='';active=[];panelClose=null;advancer=null;el('tools');el('hover');el('panel');el('speaking');el('zones');el('movie');applyChanges();interactions();
 $('zones').className=markers?'show':'';
 for(let z of active){
  let b=document.createElement('button');b.className='hot';b.dataset.hot=z.id;b.setAttribute('aria-label',z.title);b.style.cssText=`left:${z.x}%;top:${z.y}%;width:${z.w}%;height:${z.h}%`;
  b.onpointerenter=e=>{if(mode==='room'&&e.pointerType!=='touch')tooltip(selected?inventory[selected][1]+' + '+z.title:z.title,z.x,z.y-z.h/2-2)};
  b.onpointerleave=()=>el('hover');b.onclick=e=>{e.stopPropagation();press(z,false)};b.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();press(z,true)};
  $('zones').appendChild(b)
 }
 toolbars();saveGame()
}
function press(z,alt){
 if(mode==='moveFree'){walkSerial++;roomActors.j.classList.remove('moving');pose(roomActors.j);mode='room'}
 if(mode!=='room'&&mode!=='fan')return;
 hideTips();if(!selected&&z.look&&!alt){mode='fan';el('tools',`<div class="fan"><span class="fanName">${z.title}</span><button id="look"><b>◇</b>Ansehen</button><button id="act"><b>✦</b>${z.verb}</button></div>`);placeFan(z);$('act').onclick=()=>act(z);$('look').onclick=()=>act(z,true);sound('click')}
 else act(z,alt&&!!z.look)
}
/* Das Verbmenü steht neben dem Ziel. Es probiert Plätze rundherum und nimmt den,
   der keinen Kopf, keine Schaltfläche und möglichst wenig vom Ziel verdeckt. */
function placeFan(z){
 const fan=one('#tools .fan'),W=stage.clientWidth,H=stage.clientHeight,w=fan.offsetWidth,h=fan.offsetHeight,edge=W*.012;
 const box=[(z.x-z.w/2)*W/100,(z.y-z.h/2)*H/100,z.w*W/100,z.h*H/100],[X,Y,B,T]=box;
 const heads=Object.values(roomActors).map(a=>{
  const tall=a._size*(a._depth||1)*H/100,x=parseFloat(a.style.left)*W/100,top=H-parseFloat(a.style.bottom)*H/100-tall;
  return [x-tall*.15,top-tall*.03,tall*.3,tall*.27]
 });
 const frame=stage.getBoundingClientRect(),keys=all('#hud .sq').map(b=>{const r=b.getBoundingClientRect();return [r.left-frame.left,r.top-frame.top,r.width,r.height]});
 const shared=(a,b)=>Math.max(0,Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1]));
 let best=null;
 for(const x of [X+B+edge,X-w-edge,X+B/2-w/2,X,X+B-w])for(const y of [Y+T*.18-h/2,Y+T/2-h/2,Y+T-h,Y-h-edge,Y+T+edge]){
  const u=lim(x,edge,W-w-edge),v=lim(y,edge,H-h-edge),r=[u,v,w,h];
  const cost=(heads.reduce((n,a)=>n+shared(r,a),0)*9+keys.reduce((n,a)=>n+shared(r,a),0)*5+shared(r,box))/(w*h)+Math.hypot(u+w/2-X-B/2,v+h/2-Y-T/2)/W*.6;
  if(!best||cost<best[0]-1e-6)best=[cost,u,v]
 }
 fan.style.left=(best[1]+w/2)/W*100+'%';fan.style.top=(best[2]+h/2)/H*100+'%'
}
function lock(){if(mode==='moveFree'){roomActors.j?.classList.remove('moving');pose(roomActors.j)}mode='busy';walkSerial++;hideTips();el('hud');el('tools');el('panel');el('zones');panelClose=null}
async function act(z,look=false){
 let hand=selected;selected='';lock();
 try{
 if(z.near!==null&&!await walkTo(z.near,z.x))return idle();
 mode='busy';
 if(look)await say(typeof z.look==='function'?z.look():z.look);
 else if(hand&&!z.item.split(' ').includes(hand)){sound('reject');await say(refusal(hand,z))}
 else{
 if(z.near!==null&&z.verb!=='Ansprechen'&&z.verb!=='Gehen'){
 pose(roomActors.j,z.y>61?3:2);await wait(settings.fast?145:330);pose(roomActors.j)
 }
 if(hand)sound('use');await z.fn(hand)}
 if(mode!=='end'&&mode!=='home')idle()
 }catch(err){console.error(err);idle();notice('Die Aktion wurde unterbrochen. Versuche es noch einmal.')}
}
$('zones').onclick=async e=>{
 if(mode==='fan'){mode='room';el('tools');return}
 if(!['room','moveFree'].includes(mode))return;
 if(selected){sound('put');selected='';el('tools');return}
 if(s.room==='threshold')return;
 hideTips();
 const box=stage.getBoundingClientRect(),point=[(e.clientX-box.left)*960/box.width,(e.clientY-box.top)*540/box.height];let p=walkTo(point),n=walkSerial;mode='moveFree';await p;if(walkSerial===n){mode='room';saveGame()}
};
function tell(title,content,close=idle,label=''){
 mode='panel';hideTips();panelClose=close;$('home').inert=true;
 el('panel',`<div class="shade"><section class="box" role="dialog" aria-label="${title}"><button aria-label="Schließen" class="x">×</button>${label?`<div class="eyebrow">${label}</div>`:''}<h2>${title}</h2>${content}</section></div>`);
 one('#panel .x').onclick=close;one('#panel .shade').onclick=e=>{if(e.target===e.currentTarget)close()};
}
function bag(){
 lock();mode='panel';s.newBag=false;const dismiss=()=>{sound('bagClose');idle()};panelClose=dismiss;sound('bag');
 el('panel',`<div class="deck"><div class="bag"><button class="x" aria-label="Schließen">×</button><div class="eyebrow">Jakovs Tasche</div><div class="rack">${s.bag.map(k=>`<button data-prop="${k}" class="${selected===k?'active':''}">${itemPic(inventory[k][0])}${inventory[k][1]}</button>`).join('')}</div><div class="hint">${selected?inventory[selected][2]:s.bag.length?'Gegenstand wählen  ·  Zum Kombinieren die Tasche noch einmal öffnen.':'Noch leer. Fundstücke und Werkzeuge kommen hier hinein.'}</div></div></div>`);
 one('.deck').onclick=e=>{if(e.target===e.currentTarget)dismiss()};one('.bag .x').onclick=dismiss;
 all('[data-prop]').forEach(b=>{
 const describe=()=>{one('.bag .hint').textContent=inventory[b.dataset.prop][2]};
 b.onpointerenter=e=>{if(e.pointerType==='mouse')describe()};b.onfocus=describe;
 b.oncontextmenu=e=>{e.preventDefault();describe()};
 b.onclick=()=>{let k=b.dataset.prop;
 if(selected&&k!==selected){let a=selected;selected='';lock();sound('combine');combine(a,k).then(idle).catch(e=>{console.error(e);idle()});return}
 let pick=selected===k?'':k;idle();selected=pick;el('tools');toolbars();sound(selected?'select':'put')
 }})
}
function journal(page=s.notes.length-1){
 const turn=!!one('.diary');lock();mode='panel';panelClose=idle;s.newNote=false;const info=objective(),entry=s.notes[page];sound(turn?'page':'book');
 el('panel',`<div class="book"><article class="diary"><button aria-label="Schließen" class="x">×</button><section><div class="eyebrow">Feldbuch · ${roman[entry?.n||s.ch]}</div><h2>${chapterNames[entry?.n||s.ch]}</h2><p class="entry">${entry?.t||'Wo ist Dora?'}</p><div class="pages"><button id="prev" aria-label="Frühere Notiz" ${page<=0?'disabled':''}>‹</button>${page+1} / ${s.notes.length}<button id="next" aria-label="Nächste Notiz" ${page>=s.notes.length-1?'disabled':''}>›</button></div></section><section class="think"><div class="eyebrow">${rooms[s.room][0]} · ${roman[s.ch]}</div><h2>Offene Frage</h2><p id="question">${info[0]}</p><p id="clue" role="status"></p><div class="hintbar"><button class="orn" id="hint">Denkanstoß</button><button class="orn" id="solve" hidden>Lösung zeigen</button></div></section></article></div>`);
 one('.book').onclick=e=>{if(e.target===e.currentTarget)idle()};one('.diary .x').onclick=idle;
 $('prev').onclick=()=>journal(page-1);$('next').onclick=()=>journal(page+1);
 $('hint').onclick=()=>{
  const open=$('clue').textContent!=='';
  sound(open?'back':'hint');$('clue').textContent=open?'':(info[2]||'Was habe ich über diesen Ort bereits erfahren?');
  $('hint').textContent=open?'Denkanstoß':'Ausblenden';$('solve').hidden=open||!info[1];
 };
 $('solve').onclick=()=>{sound('hint');$('clue').textContent=info[1];$('solve').hidden=true};
}


