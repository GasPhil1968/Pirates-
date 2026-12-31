/* Bilder, die es noch nicht gibt. Hier steht, welcher Ausschnitt eines vorhandenen
   Bildes ein fehlendes vertritt. Sobald src/assets/<name>.webp da ist, gilt die Datei,
   und der Eintrag ruht. Was gemalt werden soll, steht in ASSETS_TODO.md.
   aus: Quelle · teil: [links, oben, Breite] auf der Bühne von 960 × 540
   ton: Farbe, mit der das Bild multipliziert wird · hell · unscharf · spiegel */
const ersatz={
 bank:{aus:'station',teil:[150,130,260],ton:'#7f8cc8',hell:.8},
 'bank-ester':{aus:'station',teil:[150,130,260],ton:'#7f8cc8',hell:.8},
 'kitchen-morgen':{aus:'kitchen',ton:'#d3dcf0',hell:1.35},
 'kitchen-offen':{aus:'kitchen',ton:'#d3dcf0',hell:1.35},
 huelle:{}
};
/* Wer keine eigene Reihe in den alten Bildtafeln hat: kopf-<name> und figur-<name>. */
const stimmen={k:'david',s:'selma',i:'irma',w:'emil',x:'else',z:'vermittlung'};
const haltungen={david:3};
const gibt=k=>Object.hasOwn(files,k);
let gemalt='';
/* Malt ein Bild auf ein Element der Bühne, notfalls seinen Vertreter. */
function male(e,k){
 const v=gibt(k)?null:ersatz[k],st=e.style,[x,y,b]=v?.teil||[0,0,960];
 st.backgroundImage=v&&!v.aus?'none':`url("${art(v?.aus||k)}")`;
 st.backgroundSize=v?.teil?`${96000/b}% ${96000/b}%`:'';
 st.backgroundPosition=v?.teil?`${b<960?x/(960-b)*100:0}% ${b<960?y/(540-b*.5625)*100:0}%`:'';
 st.backgroundColor=v?v.ton||'#0b0a12':'';st.backgroundBlendMode=v?.ton?'multiply':'';
 st.filter=k==='vision'?'sepia(.92) saturate(.53) contrast(1.11)':[v?.hell&&`brightness(${v.hell})`,v?.unscharf&&`blur(${v.unscharf}cqw)`].filter(Boolean).join(' ');
 st.transform=v?.spiegel?'scaleX(-1)':''
}
/* Tauscht nur das gemalte Bild samt den Kulissen davor. Wer im Raum steht, bleibt. */
function kulisse(k){
 gemalt=k;male($('painting'),k);
 $('frieze').style.setProperty('--art',$('painting').style.backgroundImage);
 for(const {cut} of scenery)male(cut,k);
 el('fehlt',gibt(k)?'':`Platzhalter · Bild „${k}“ fehlt noch`)
}
/* Ein Gegenstand, der in ein vorhandenes Bild gehört: Datei in voller Bühnengröße
   oder ein beschriftetes Feld an derselben Stelle. */
function auflage(k,wort,x,y,w,h){
 return gibt(k)?`<div class="auflage" style="background-image:url('${art(k)}')"></div>`
  :`<div class="feld" style="left:${pcX(x)}%;top:${pcY(y)}%;width:${pcX(w)}%;height:${pcY(h)}%"><span>${wort}</span></div>`
}
function kopf(id,active){
 const k='kopf-'+stimmen[id],i=gibt(k)?`<i style="background-image:url('${art(k)}');background-size:100% 100%"></i>`:`<b>${names[id].split(' ')[0]}</b>`;
 return `<div class="face ${active?'active':'dim'}">${i}</div>`
}
/* Felder von 384 × 512 nebeneinander, Scheitel bei 10, Sohlen bei 500. Fehlt die
   Datei, steht ein Umriss mit Namen da. */
function fremdPose(a,id,n){
 const k='figur-'+stimmen[id],zahl=haltungen[stimmen[id]]||2;
 if(gibt(k)){n=Math.min(n,zahl-1);return framed(a,k,[384*zahl,512,n*384,0,(n+1)*384,512],n*384+192,500,490)}
 if(!a.classList.contains('umriss')){a.classList.add('umriss');a.insertAdjacentHTML('beforeend',`<b class="schild">${names[id].split(' ')[0]} · Bild fehlt noch</b>`)}
 framed(a,'couple',[1448,1086,0,0,354,543],212,528,506)
}
