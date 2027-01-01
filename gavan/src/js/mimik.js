/* Leben in den Figuren, nur aus den vorhandenen Bildtafeln: Der Kopf ist ein zweiter
   Ausschnitt derselben Tafel und dreht sich am Hals. Dazu atmen die Figuren, verlagern
   das Gewicht, merken, wenn Jakov nah kommt, und nicken beim Reden. In den Porträts
   blinzeln die Augen, und der Unterkiefer bewegt sich mit der Zeile.
   Füße, Lauffläche, Haltepunkte und Tippflächen bleiben, wo sie sind.
   Abschalten: „Atmosphäre und Animationen“ für alles, „Figuren reagieren auf Nähe“
   nur für die Nähe. */

/* Köpfe je Tafel und Feld (linke obere Ecke): links, rechts, Halslinie, Drehpunkt.
   Gemessen in Pixeln der Tafel. Felder ohne Eintrag, etwa der Gang, drehen keinen Kopf. */
const koepfe={
 npcs:{'0 0':[116,199,95,150],'277 0':[369,436,88,403],'513 0':[608,693,90,647],'752 0':[836,931,128,879],'1023 0':[1094,1176,95,1139],'1244 0':[1341,1407,90,1369],
  '0 512':[112,199,600,140],'288 512':[353,424,597,390],'505 512':[592,678,603,624],'764 512':[816,920,638,866],'1024 512':[1084,1166,607,1124],'1244 512':[1322,1409,601,1354]},
 townSprites:{'0 0':[87,170,85,130],'269 0':[350,437,92,383],'533 0':[593,674,90,630],'785 0':[864,933,85,890],'1050 0':[1106,1184,88,1146],'1290 0':[1361,1446,88,1397],
  '0 512':[80,162,597,122],'269 512':[344,431,604,377],'533 512':[590,671,602,626],'785 512':[859,929,597,885],'1050 512':[1102,1181,600,1142],'1290 512':[1354,1440,600,1387]},
 couple:{'0 0':[181,257,100,216],'703 0':[826,904,100,868],'0 543':[157,239,642,200],'354 543':[498,585,642,530],'703 543':[812,897,642,855]},
 wrapped:{'0 0':[174,259,100,216],'703 0':[820,905,100,868]},
 jakovDepth:{'0 0':[100,155,54,128],'0 378':[97,154,435,125],'0 756':[101,156,812,128],'0 1134':[100,155,1193,126]},
 jakovWrap:{'0 0':[100,157,54,129],'0 378':[95,153,434,124],'0 756':[102,157,814,129],'0 1134':[100,157,1194,126]}
};
/* Temperament: Atem in Sekunden · Gewicht in Grad · Takt der Kopfbewegung in Sekunden ·
   Ausschlag des Kopfes in Grad · Reden: Sekunden je Nicken und Grad. */
const gemuet={
 j:[4.2,.45,13,1.6,.95,1.6],e:[3.7,.6,9,2.2,.8,2],
 p:[4.9,.4,15,1.6,1.15,1.5],v:[4.6,.2,17,1.2,1.3,1],u:[5,.25,19,1.1,1.4,1.1],m:[4.4,.5,11,2.2,.9,2.4],d:[3.6,.65,8.5,2.3,.78,2.1],n:[4.1,.4,12,1.6,.95,1.7],
 l:[4,.35,10,1.9,.85,1.5],h:[4.8,.55,14,1.9,1.1,2],r:[3.9,.5,10.5,2.1,.9,1.8],t:[4.5,.4,12.5,1.8,1,1.6],a:[3.8,.4,9.5,1.9,.82,1.7],b:[4.7,.35,16,1.4,1.2,1.4]
};
const gemuetVon=id=>gemuet[id]||[4.3,.4,12,1.7,1,1.6];
/* Gesichter in Pixeln der Porträttafel. auge: Mitte, Halbmesser und der Weg zu der Haut
   darunter, die beim Blinzeln als Lid über das Auge kommt. mund: die Lippenlinie von
   links nach rechts und die Tiefe bis zum Kinn. */
const gesichter={
 j:{auge:[[515,320,34,15,0,36],[640,299,26,15,0,32]],mund:[515,468,635,466,112]},
 e:{auge:[[1258,306,38,18,0,40],[1400,333,50,19,0,42]],mund:[1243,477,1347,489,96]},
 p:{auge:[[290,176,25,11,0,26],[370,158,17,10,0,21]],mund:[312,262,386,254,66]},
 v:{auge:[[703,163,16,11,0,21],[777,181,23,11,0,20]],mund:[692,268,749,274,55]},
 u:{auge:[[1213,167,18,12,0,24],[1292,190,26,13,0,26]],mund:[1199,275,1264,281,63]},
 m:{auge:[[185,670,19,13,0,21],[255,692,22,13,0,24]],mund:[164,760,226,771,69]},
 d:{auge:[[696,676,20,12,0,22],[775,690,28,13,0,26]],mund:[692,775,748,780,53]},
 n:{auge:[[1216,667,20,13,0,24],[1292,687,26,13,0,28]],mund:[1202,776,1275,786,66]},
 l:{auge:[[168,161,19,12,0,24],[247,170,28,13,0,24]],mund:[163,253,226,261,55]},
 h:{auge:[[688,154,22,10,0,15],[773,163,26,10,0,17]],mund:[690,241,738,241,62]},
 r:{auge:[[1212,164,24,13,0,24],[1290,149,30,14,0,27]],mund:[1221,247,1294,234,60]},
 t:{auge:[[194,667,18,11,0,33],[275,684,24,12,0,58]],mund:[188,768,251,780,62]},
 a:{auge:[[685,674,20,13,0,23],[760,662,30,13,0,25]],mund:[694,760,755,754,56]},
 b:{auge:[[1216,669,24,10,0,15],[1293,671,24,10,0,16]],mund:[1218,753,1266,753,70]}
};
const nahAn=1.15,nahAus=1.4;   // Abstand in Körpergrößen der Figur

/* Setzt nach jedem Feldwechsel den Kopf auf oder nimmt ihn weg, wenn das Feld keinen hat. */
{const alt=framed;framed=function(a,src,rect,center,bottom,h){
 alt(a,src,rect,center,bottom,h);
 const k=!a.classList.contains('umriss')&&koepfe[src]?.[rect[2]+' '+rect[3]],anim=a.firstElementChild,leib=anim.firstElementChild;
 let kopfbild=anim.querySelector(':scope>.kopf');
 if(!k){leib.style.clipPath='';kopfbild?.remove();return}
 if(!kopfbild){kopfbild=document.createElement('div');kopfbild.className='kopf';anim.appendChild(kopfbild)}
 const [,,x,y,x2,y2]=rect,px=v=>((v-x)/(x2-x)*100).toFixed(2)+'%',py=v=>((v-y)/(y2-y)*100).toFixed(2)+'%',[l,r,hals,dreh]=k;
 for(const p of ['backgroundImage','backgroundSize','backgroundPosition','width','height','bottom','left'])kopfbild.style[p]=leib.style[p];
 // Der Leib hat über der Halslinie eine Lücke, der Kopf reicht ein Stück in den Kragen.
 leib.style.clipPath=`polygon(0 0,${px(l-3)} 0,${px(l-3)} ${py(hals)},${px(r+3)} ${py(hals)},${px(r+3)} 0,100% 0,100% 100%,0 100%)`;
 kopfbild.style.clipPath=`polygon(${px(l-3)} 0,${px(r+3)} 0,${px(r+3)} ${py(hals+6)},${px(l-3)} ${py(hals+6)})`;
 kopfbild.style.transformOrigin=`${px(dreh)} ${py(hals)}`
}}
{const alt=actor;actor=function(id,x,y,h,dir=1){
 const a=alt(id,x,y,h,dir),[atem,gewicht,takt,kopfweg,rede,nicken]=gemuetVon(id),st=a.style;
 st.setProperty('--atem',atem+'s');st.setProperty('--gewicht',gewicht+'deg');st.setProperty('--takt',takt+'s');st.setProperty('--kopfweg',kopfweg+'deg');
 st.setProperty('--rede',rede+'s');st.setProperty('--nicken',nicken+'deg');st.setProperty('--seit',-(x*.37%takt).toFixed(2)+'s');
 a.firstElementChild.style.animationDelay='';a._blick=a._sign;return a
}}
/* Nähe. Wer Jakov bemerkt, hebt den Kopf zu ihm, neigt sich etwas und atmet einmal auf.
   Steht er im Rücken, geht nur der Kopf nach hinten. Entfernt er sich, ist alles wie zuvor. */
function naehe(leise=false){
 const j=roomActors.j;if(!j||!ground||!['room','walk','dlg','busy'].includes(mode))return;
 const an=settings.motion&&settings.naehe!==false,x=pxX(s.x),y=pxY(s.y);
 for(const [k,a] of Object.entries(roomActors)){
  if(k==='j')continue;
  const ax=pxX(parseFloat(a.style.left)),ay=pxY(100-parseFloat(a.style.bottom)),hoch=pxY(a._size)*(a._depth||1)||1;
  const weit=Math.hypot(x-ax,1.52*(y-ay))/hoch,war=a.classList.contains('nah'),redet=mode==='dlg'&&a._sprach;
  if(an&&(redet||weit<(war?nahAus:nahAn))){
   a.style.setProperty('--zu',(x-ax)*a._sign<0?-1:1);
   if(!war){a.classList.add('nah');if(!leise)aufatmen(a)}
  }else if(war){
   a.classList.remove('nah','merkt');
   if(a._sign!==a._blick&&mode!=='dlg')face(a,a._blick)
  }
 }
}
function aufatmen(a){
 a.classList.add('merkt');
 a.firstElementChild.addEventListener('animationend',function weg(e){if(e.animationName==='aufatmen'){a.classList.remove('merkt');this.removeEventListener('animationend',weg)}})
}
{const alt=fit;fit=function(a,x,y){alt(a,x,y);if(a===roomActors.j)naehe()}}
{const alt=players;players=function(){alt();naehe(true)}}
/* Reden. silben zählt, wie oft Kiefer und Kopf gehen: so lange, wie man die Zeile liest. */
const silben=text=>lim(Math.round((text||'').length/17),1,9);
{const alt=speak;speak=function(id,text,choices=[],other='',...rest){
 const wer=text&&id!=='0'?roomActors[id]:null;
 for(const [k,a] of Object.entries(roomActors)){a.classList.remove('spricht');a._sprach=k===id||k===other}
 redet={id,n:silben(text)};
 const fertig=alt(id,text,choices,other,...rest);
 if(wer){wer.style.setProperty('--silben',redet.n);wer.classList.add('spricht')}
 naehe();return fertig.finally(()=>wer?.classList.remove('spricht'))
}}
let redet={id:'',n:1};
{const alt=portrait;portrait=function(id,active){
 const g=gesichter[id],bild=alt(id,active);if(!g)return bild;
 const stadt=townIDs.includes(id),n=(stadt?townIDs:roles).indexOf(id),paar=n<0,B=paar?1774:1536,H=paar?887:1024,T=paar?887:512;
 const X=paar?(id==='j'?0:T):n%3*T,Y=paar?0:n>2?T:0;
 const feld=(x,y,b,h,dx=0,dy=0)=>`left:${(x-X)/T*100}%;top:${(y-Y)/T*100}%;width:${b/T*100}%;height:${h/T*100}%;${ausschnitt(B,H,x+dx,y+dy,b,h)}`;
 const takt=3.4+(id.charCodeAt(0)*7%23)/10,seit=(performance.now()/1000%takt).toFixed(2);
 // Der obere Wimpernrand bleibt frei: Er ist bei geschlossenem Auge der Strich.
 const lider=g.auge.map(([x,y,rx,ry,dx,dy])=>`<u class="lid" style="${feld(x-rx,y-ry*.42,2*rx,ry*1.62,dx,dy)}"></u>`).join('');
 const [l,ol,r,or,tief]=g.mund,o=Math.min(ol,or),h=Math.max(ol,or)-o+tief,schraeg=`${(ol-o)/h*100}%,100% ${(or-o)/h*100}%`;
 const kiefer=`<u class="schlund" style="${feld(l,o,r-l,h)}clip-path:polygon(9% ${schraeg.replace('100% ','91% ')},80% ${(Math.max(ol,or)-o+tief*.2)/h*100}%,20% ${(Math.max(ol,or)-o+tief*.2)/h*100}%)"></u>`+
  `<u class="kiefer" style="${feld(l,o,r-l,h)}clip-path:polygon(0 ${schraeg},100% 100%,0 100%)"></u>`;
 return bild.replace('<i style="',`<i style="--takt:${takt}s;--seit:-${seit}s;--silben:${redet.id===id?redet.n:0};`).replace('</i>',(active?kiefer:'')+lider+'</i>')
}}
