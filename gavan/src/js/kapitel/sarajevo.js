'use strict';
const townIDs='lhrtab';
Object.assign(names,{l:'Lejla Babić',h:'Hamdija Kovač',r:'Rahela Levi',t:'Vito Barišić',a:'Anka Marić',b:'Branko Perić'});
Object.assign(rooms,{
 court:['Sarajevo','Botanischer Garten',10,91,88,87,29],
 lab:['Sarajevo','Restaurierung',10,91,86,87,32.2],
 cafe:['Sarajevo','Rahelas Kaffeehaus',13,89,87,88,31.7],
 bazaar:['Baščaršija','Hamdijas Werkstatt',12,89,86,87,32],
 studio:['Sarajevo','Esters Atelier',12,91,87,87,32],
 print:['Sarajevo','Druckerei Fenjer',11,88,87,87,31.8],
 post:['Sarajevo','Hauptpost',12,89,87,86.5,31.3],
 station:['Sarajevo','Schmalspurbahnhof',11,90,87,86,29]});
let isTalking=false;
function openConversation(){if(!isTalking){S.duck(true);sound('talkOpen');isTalking=true}}
function closeConversation(){if(isTalking){S.duck(false);sound('talkClose');isTalking=false}}
function townPose(a,id,n){
 const i=townIDs.indexOf(id),r=n?1:0,L=[0,269,533,785,1050,1290,1536];
 framed(a,'townSprites',[1536,1024,L[i],r*512,L[i+1],r*512+512],[133,390,646,895,1148,1405][i],r?1011:500,492)
}
const routeSet={1:['museum','archive','court','lab'],2:['cafe','bazaar','studio'],3:['print','post','station']};

const chapterPart=['','Die zweite Unterschrift','Die Stunden am Basar','Der Bogen ohne Namen'];
const coordinates={museum:[43,1],archive:[81,-1],lab:[43,1],court:[41,1],cafe:[47,1],bazaar:[40,1],studio:[41,1],print:[59,-1],post:[40,1],station:[50,1]};
function travelButton(){return `<button id="town" class="sq" aria-label="Orte in Sarajevo"><svg viewBox="0 0 36 32"><path d="M2 6 13 2l10 4 11-4v24l-11 4-10-4-11 4z" fill="#b68e59" stroke="#fddc97"/><path d="M13 2v24l10 4V6" fill="#735134"/><path d="M6 22Q7 7 15 16T30 10" stroke="#482127" stroke-width="1.8" stroke-dasharray="3,2" fill="none"/><circle cx="29" cy="10" r="3" fill="#b72921" stroke="#ffdfaa"/></svg><span>Orte</span></button>`}
function travel(){
 if(s.ch!==1)return;
 let which=f.phase||1,locs=routeSet[which];
 lock();mode='panel';panelClose=idle;sound('map');selected='';
 el('panel',`<div class="city"><section class="atlas"><button class="x" aria-label="Schließen">×</button><div class="eyebrow">Sarajevo · Kapitel I · ${roman[which]} / III</div><h2>${chapterPart[which]}</h2><div class="panorama" style="background-image:url('${art('sarajevo')}')"></div><div class="traces">${locs.map(k=>`<button data-to="${k}" ${lockedPlace(k)?"disabled":""} ${s.room===k?'class="here"':''}><span style="background-image:url('${art(k)}')"></span>${k==='museum'?'Vortragssaal':k==='archive'?'Fotoarchiv':rooms[k][1]}<small>${k===s.room?'Hier bist du':travelLabel(k)}</small></button>`).join('')}</div><div class="cityGoal">${['','Landesmuseum  ·  25. März 1941  ·  Über der Stadt noch Gewitter, im Garten schon Sonne','Baščaršija  ·  Spätnachmittag','Sarajevo  ·  Von der Abendpost bis zum ersten Zug'][which]}</div></section></div>`);
 one('.atlas .x').onclick=idle;one('.city').onclick=e=>{if(e.target===e.currentTarget)idle()};
 all('[data-to]').forEach(x=>x.onclick=()=>{let target=x.dataset.to;lock();if(target!==s.room){sound('door');place(target,...coordinates[target]);badge()}idle()})
}
function lockedPlace(k){return k==='post'&&!f.carbon?'Später am Abend':k==='station'&&!f.green?'Öffnet um fünf Uhr':''}
function travelLabel(k){return lockedPlace(k)||{museum:'Ester · Leuchttisch',archive:'Fundkartei · Schrank C',court:'Brunnen · Wasserlauf',lab:'Lejla · Werkbank',cafe:'Rahela',bazaar:'Hamdija',studio:'Ester',print:'Vito',post:'Anka',station:'Branko · Ester'}[k]}
function localRoom(){
 if(f.phase===2)return mahaRoom(s.room);
 if(f.phase===3)return pressRoom(s.room);
 if(s.room==='archive')return archive();
 if(s.room==='court')return garden();
 if(s.room==='lab')return workshop();
 museum();
}
function townChanges(){
 if(!coordinates[s.room])return;
 const target=document.createElement('span');target.className='townFx';
 function fx(cls,x,y,w,h,t=3,i=0,tone=''){
 let layer=document.createElement('i');layer.className=cls;layer.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%;--fx:${t}s;animation-delay:-${i}s;${tone}`;target.appendChild(layer);
 }
 const glow=(x,y,w,h,d=2.2,c='255,184,64')=>fx('localfx',x-w/2,y-h/2,w,h,d,x%4,`background:radial-gradient(closest-side,rgba(${c},.68),transparent)`);
 const vapor=(x,y,size=1)=>{for(let i=0;i<5;i++)fx('waft',x+i*.21,y,2.4*size,4*size,3.8,.73*i)};
 const shimmer=(x,y,w,h,num=9)=>{for(let i=0;i<num;i++)fx('gleam',x+.01*((i*41)%100)*w,y+.01*((i*29)%100)*h,1.3+.32*(i%4),.15,1.55+i%5*.27,i*.46)};
 switch(s.room){
 case 'court':
 for(let i=0;i<11;i++)fx('drift',1+i%6*4,5+i%4*3,.37,.45,10+i%4,i*1.72);
 shimmer(63,47,24,5);shimmer(31,68,31,12);if(f.flow&&!f.disc)glow(74,66,8,2.4,1.3);break;
 case 'lab':glow(84,46,7,9,1.7);glow(85,55,18,8,2.4);fx('shiver',46,74,13,7,9);glow(69,13,5,4,3.8);break;
 case 'print':glow(64,25,8,7,1.5);glow(61,35,22,10,4);fx('shiver',50,50,13,6,7);break;
 case 'cafe':glow(17.5,17,7,12,1.2);vapor(25.8,38,.85);fx('shiver',34,39,9,6,6);break;
 case 'bazaar':glow(79,15,12,13,5.75);fx('shiver',32,50,13,7,7.3);glow(18,42,7,5,4.1);break;
 case 'studio':glow(87,16.3,15,12,1.25,'255,69,34');glow(71,75,29,12,2,'248,32,11');shimmer(79,46,6,1.7,4);break;
 case 'post':for(let [x,y] of [[6.2,27],[26.5,26],[50,11],[73.1,24.5],[96.8,19.5]])glow(x,y,5,7,2+x%4);glow(52,70,7,8,3);fx('shiver',53,67,13,5,8);break;
 case 'station':vapor(80.7,16,1.6);vapor(83.8,26,1);glow(94,23.2,4.1,7,1.4,'144,255,90');glow(80.4,25,5,6,2.4);glow(20,33.2,6,5,2);shimmer(33,61,24,8);break
 }

 $('changes').appendChild(target)
}
let hoverAt=0;
document.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse'||!settings.hover||performance.now()-hoverAt<280)return;
 const b=e.target.closest('button:not(:disabled)');if(!b||b.matches('.hot')||b.contains(e.relatedTarget))return;
 hoverAt=performance.now();sound(b.dataset.ans!==undefined?'talkHover':'hover')
},true);
document.addEventListener('click',e=>{
 let target=e.target.closest('button');if(!target||target.disabled)return;
 if(target.closest('.titles')||target.matches('#yes,#pause,#cfg,#save,#slots,#learn,#full,#help,#again,#screen,#fast,#motion'))sound('menu');
 if(target.matches('.x:not(.bag .x),#back,#no,#go'))sound('back');
 
 if(target.matches('#next,#prev'))return;
 if(target.matches('#look'))sound('cloth');
 if(target.matches('[data-hot=bolt]'))sound('rattle');
 if(target.matches('#homeAgain,#returnDoor'))sound('page')
},true);
document.addEventListener('pointerdown',()=>{lastAction=Date.now()},{passive:true});
document.addEventListener('keydown',()=>{lastAction=Date.now()});
let lastAction=Date.now(),tickTime=Date.now();
setInterval(()=>{
 let now=Date.now(),dt=Math.max(0,Math.min(3,(now-tickTime)/1000));tickTime=now;
 if(!s||s.ch!==1||document.hidden||['panel','home','end'].includes(mode)||now-lastAction>240000)return;
 s.sarajevoSec=(s.sarajevoSec||0)+dt
},1000);
function elapsed(){let m=Math.floor((s.sarajevoSec||0)/60);return Math.floor(m/60)+' Std. '+String(m%60).padStart(2,'0')+' Min.'}

