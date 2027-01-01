/* Die Sage als Leitdokument. Drei erzählen dieselbe Nacht, und keine zwei erzählen sie gleich.
   Klopfzahl, Finger und Reihenfolge der Höfe werden je Spielstand auf die drei verteilt (s.sage).
   Über jeder Tür sitzt ein Relief. Schuh, Kohlblatt oder leere Hand sagen, wessen Fassung dort gilt.
     angabe('finger','kata')   Wert dieser Fassung in diesem Spielstand
     relief('tuer')            wessen Fassung an der Tür gilt: 'kata', 'gross' oder 'ester'
     erzaehlt('kata')          ab jetzt steht die Fassung im Feldbuch */
const fassungen={kata:['Kata','ein Schuh','schuh'],gross:['Großmutter','ein Kohlblatt','kohl'],ester:['Esters Notiz','eine leere Hand','hand']};
const sagenwerte={klopf:[2,3,4],finger:[1,2,3,4],hof:['winter','sommer','beide']};
const oft={2:'Zweimal',3:'Dreimal',4:'Viermal'},mitFinger=[,'Zeigefinger','Mittelfinger','Ringfinger','kleinen Finger'];
const hofFolge={winter:'Zuerst der Winterhof.',sommer:'Zuerst der Sommerhof.',beide:'Beide Höfe zugleich.'};
const mische=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a};
function sage(){
 const g=s.sage||={werte:{},relief:{},da:[],gesehen:[]},wer=Object.keys(fassungen);
 for(const [k,w] of Object.entries(sagenwerte))if(!g.werte[k]){const m=mische(w);g.werte[k]=Object.fromEntries(wer.map((n,i)=>[n,m[i]]))}
 return g
}
const angabe=(was,wer)=>sage().werte[was][wer];
function relief(ort){const g=sage();return g.relief[ort]||=mische(Object.keys(fassungen))[0]}
const reliefWort=ort=>fassungen[relief(ort)][1];
/* Wer vor dem Relief steht, hat es gesehen. Danach nennt auch das Feldbuch das Zeichen. */
function besieh(ort,wo){const g=sage(),wer=relief(ort);if(!g.gesehen.some(x=>x[0]===ort)){g.gesehen.push([ort,wo]);s.newNote=true;applyChanges()}return reliefWort(ort)}
function erzaehlt(wer){const g=sage();if(!g.da.includes(wer)){g.da.push(wer);s.newNote=true}}
/* Legt ein Zeichen in ein leeres Steinfeld: Mitte, Breite und Höhe auf der Bühne. tief braucht
   nur ein Stein, hinter den man gehen kann. */
function steinzeichen(wer,x,y,w,h,kraft=.8,tief=0){
 const bild='relief-'+fassungen[wer][2];
 $('changes').insertAdjacentHTML('beforeend',`<i class="steinzeichen"${tief?` data-tief="${tief}"`:''} style="left:${pcX(x-w/2)}%;top:${pcY(y-h/2)}%;width:${pcX(w)}%;height:${pcY(h)}%;--kraft:${kraft};background-image:url('${art(bild)}')"></i>`)
}
const gelesen=ort=>sage().gesehen.some(x=>x[0]===ort);
/* So steht die Hand richtig: ein krummer Finger, die übrigen gestreckt. */
const krumm=ort=>[0,1,2,3,4].map(i=>+(i===angabe('finger',relief(ort))));

const sagenzeilen=()=>{const w=k=>Object.keys(fassungen).map(n=>angabe(k,n));return [
 ['Wer klopft?','Ein Bettler. Es ist Christus.','Eine alte Frau.','Ein Kind.'],
 ['Wie oft?',...w('klopf').map(n=>oft[n]+'.')],
 ['Womit?',...w('finger').map(n=>`Mit dem ${mitFinger[n]}, krumm.`)],
 ['Was bekommt er?','Eine Kruste, von der Schuhspitze.','Einen Kohlstrunk.','Nichts.'],
 ['Wer teilt?','Der Knecht.','Das Mädchen am Ofen.','Zwei von siebenundsiebzig Hirten.'],
 ['Was versinkt?',...w('hof').map(n=>hofFolge[n])],
 ['Was bleibt?','Der Hühnerstall.','Die Schwelle.','Ein Hafersack am Balken.']
]};
function sagenBlatt(){
 const g=sage(),wer=Object.keys(fassungen),da=wer.map(k=>g.da.includes(k));
 return `<div class="fassungen"><b></b>${wer.map((k,i)=>`<h3${da[i]?'':' class="offen"'}>${fassungen[k][0]}</h3>`).join('')}${sagenzeilen().map(([frage,...a])=>`<b>${frage}</b>${a.map((t,i)=>`<span>${da[i]?t:'…'}</span>`).join('')}`).join('')}</div><p class="reliefs">${g.gesehen.length||g.irr?[...g.gesehen.map(([ort,wo])=>`${wo}: ${reliefWort(ort)}.`),...(g.irr||[]).map(([,was])=>`<s>${was}.</s>`)].join(' '):da.some(Boolean)?'Keine zwei erzählen dasselbe. Irgendwo muss stehen, wem man glauben soll.':'Am See stand der Hof eines reichen Mannes. Er hieß Gavan. Alles Weitere kommt darauf an, wen man fragt.'}</p>`
}
