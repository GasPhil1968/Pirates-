/* Das Titelbild: der gemalte Felspfad am Abend, das Türlicht darauf und Jakov davor.
   Alles Aussehen steht in menue.css, hier werden nur die Ebenen eingehängt und die Maus
   weitergereicht. Menü und Vorspiel stehen auf derselben Szene, darum gibt es zwischen
   beiden keinen Schnitt. scenePic() räumt #changes vor dem nächsten Bild von selbst leer. */
function titelszene(nacht=[]){
 scenePic('lake');atmosphere('menu');
 $('changes').insertAdjacentHTML('beforeend',['vorn','schein','antwort','spalt',...nacht,'nebel','nebel b'].map(k=>`<i class="t-${k}"></i>`).join(''));
 // Die Dämmerung wird in den Hintergrund des Gemäldes gerechnet, siehe menue.css.
 const gemaelde=$('painting').style,bild=gemaelde.backgroundImage=`var(--daemmerung),${gemaelde.backgroundImage}`;gemaelde.backgroundBlendMode='multiply';
 // Die dunklen Felsen vorn sind ein Ausschnitt desselben Gemäldes. Was sich darunter bewegt, sähe niemand.
 one('.t-vorn').innerHTML='<i class="fels"><b></b></i>';one('.fels b').style.backgroundImage=bild;
 for(const ast of all('#painting .lb-ast'))if(parseFloat(ast.style.left)>66)ast.remove();
 // Jakovs Schatten ist sein eigener Umriss, flach auf den Weg gelegt, von der Tür weg.
 const j=actor('j',62.8,65,29,1),schatten=j.querySelector('.cel').cloneNode();schatten.classList.add('t-schatten');j.append(schatten)
}
/* Blick mit der Maus: zwei Werte zwischen -1 und 1, höchstens einmal je Bild. Das Nachziehen macht CSS. */
{let bild=0,x=0,y=0;
 document.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!one('#home .front'))return;
  x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;
  bild||=requestAnimationFrame(()=>{bild=0;stage.style.setProperty('--bx',x.toFixed(3));stage.style.setProperty('--by',y.toFixed(3))})
 },{passive:true})}
/* Pfeiltasten gehen durch das Menü und durch jede Tafel. Links und rechts bleiben dem Schieber. */
document.addEventListener('keydown',e=>{
 const schritt={ArrowDown:1,ArrowUp:-1}[e.key];
 if(!schritt||!(mode==='home'||mode==='panel'&&one('#panel .box')))return;
 const ziele=all(mode==='home'?'.titles button':'#panel .box :is(.orn,input):not(:disabled)'),i=ziele.indexOf(document.activeElement);
 if(!ziele.length)return;
 e.preventDefault();ziele[i<0?(schritt>0?0:ziele.length-1):(i+schritt+ziele.length)%ziele.length].focus()
});
