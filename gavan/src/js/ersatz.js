/* Bilder, die es noch nicht gibt. Hier steht, welcher Ausschnitt eines vorhandenen
   Bildes ein fehlendes vertritt. Sobald src/assets/<name>.webp da ist, gilt die Datei,
   und der Eintrag ruht. Was gemalt werden soll, steht in ASSETS_TODO.md.
   aus: Quelle · teil: [links, oben, Breite] auf der Bühne von 960 × 540
   ton: Farbe, mit der das Bild multipliziert wird · hell · unscharf · spiegel
   ding: Feld der Gegenstandstafeln, nur für Auflagen */
const ersatz={
 saal:{aus:'museum',ton:'#c3b4cf',hell:.82},
 strasse:{aus:'ruin',teil:[0,60,760],ton:'#5d6fae',hell:.6},
 bank:{aus:'station',teil:[150,130,260],ton:'#7f8cc8',hell:.8},
 'bank-ester':{aus:'station',teil:[150,130,260],ton:'#7f8cc8',hell:.8},
 'kitchen-morgen':{aus:'kitchen',ton:'#d3dcf0',hell:1.35},
 'kitchen-offen':{aus:'kitchen',ton:'#d3dcf0',hell:1.35},
 huelle:{},
 'truck-apparat':{aus:'post',teil:[728,146,100],ton:'#a08a76'},
 'inn-laken':{ding:36,hell:1.25,oben:true},
 'ruin-motor':{},
 karte:{aus:'archive',teil:[380,119,24],unscharf:.4},
 'karte-sarajevo':{aus:'archive',teil:[380,119,24],unscharf:.4}
};
/* Wer keine eigene Reihe in den alten Bildtafeln hat: kopf-<name> und figur-<name>. */
const stimmen={k:'david',s:'selma',i:'irma',w:'emil',x:'else',z:'vermittlung',g:'sead',c:'bote',y:'vuksmann',q:'junge',o:'korporal',f:'bergleute'};
const haltungen={david:3,bote:3,selma:3,irma:3,emil:3,else:3},frueher='figur-1937';
const gibt=k=>Object.hasOwn(files,k);
/* Manche Bilder zeigen denselben Raum in einem anderen Zustand. Ist der Raum schon gemalt
   und der Zustand noch nicht, vertritt ihn der Raum: [gemalter Raum, ton, hell]. */
const zustand={'kontor-leer':['kontor','#c9c4d6',.9],'tischhof-abend':['tischhof','#ffb27c',.95],'bank-ester':['bank'],'kitchen-offen':['kitchen-morgen']};
function vertreter(k){
 if(gibt(k))return null;
 const [aus,ton,hell]=zustand[k]||[];return aus&&gibt(aus)?{aus,ton,hell}:ersatz[k]
}
let gemalt='';
/* Malt ein Bild auf ein Element der Bühne, notfalls seinen Vertreter. */
function male(e,k){
 const v=vertreter(k),st=e.style,[x,y,b]=v?.teil||[0,0,960];
 st.backgroundImage=v&&!v.aus?'none':`url("${art(v?.aus||k)}")`;
 st.backgroundSize=v?.teil?`${96000/b}% ${96000/b}%`:'';
 st.backgroundPosition=v?.teil?`${b<960?x/(960-b)*100:0}% ${b<960?y/(540-b*.5625)*100:0}%`:'';
 st.backgroundColor=v?v.ton||'#0b0a12':'';st.backgroundBlendMode=v?.ton?'multiply':'';
 st.filter=k==='vision'?'sepia(.92) saturate(.53) contrast(1.11)':[v?.hell&&`brightness(${v.hell})`,v?.unscharf&&`blur(${v.unscharf}cqw)`].filter(Boolean).join(' ');
 st.transform=v?.spiegel?'scaleX(-1)':''
}
/* Ein Raum kann mehrere Bilder haben. Katas Küche ist am Morgen des 6. April eine andere. */
const ansicht=r=>r==='saal'?saalBild():r==='kontor'&&f?.warned?'kontor-leer':r==='tischhof'&&f?.abend?'tischhof-abend':r==='tischhof'&&f?.zu&&gibt('tischhof-decke')?'tischhof-decke':r==='grenzhof'&&f?.schein&&gibt('grenzhof-schein')?'grenzhof-schein':r==='keller'&&!f?.kerzelicht&&gibt('keller-aus')?'keller-aus':r==='backstube'?gibt('keller-offen-aus')?'keller-offen-aus':'keller-offen':r==='kitchen'&&f?.epi?(f.epi>1?'kitchen-offen':'kitchen-morgen'):r;
/* Tauscht nur das gemalte Bild samt den Kulissen davor. Wer im Raum steht, bleibt. */
function kulisse(k){
 gemalt=k;male($('painting'),k);belebe(k);
 $('frieze').style.setProperty('--art',$('painting').style.backgroundImage);
 for(const {cut} of scenery)male(cut,k);
 el('fehlt',gibt(k)?'':`Platzhalter · Bild „${k}“ fehlt noch`)
}
/* Wechselt das Bild, wenn der Raum seinen Zustand geändert hat. Aufzurufen aus raumbild. */
function zustandswechsel(){const k=ansicht(s.room);if(gemalt!==k){kulisse(k);atmosphere(k)}}
/* Ein Stück aus einem anderen gemalten Zustand desselben Raums, mit weichem Rand. */
const stueck=(k,x,y,w,h)=>`<i class="stueck rand-e" style="left:${pcX(x)}%;top:${pcY(y)}%;width:${pcX(w)}%;height:${pcY(h)}%;background-image:url('${art(k)}');${ausschnitt(960,540,x,y,w,h)}"></i>`;
/* Ein Gegenstand, der in ein vorhandenes Bild gehört: Datei in voller Bühnengröße
   oder ein beschriftetes Feld an derselben Stelle, gefüllt mit etwas Ähnlichem. */
function auflage(k,wort,x,y,w,h){
 if(gibt(k))return `<div class="auflage" style="background-image:url('${art(k)}')"></div>`;
 const v=ersatz[k];let st='';
 if(v?.teil){const [a,o,b]=v.teil,t=b*h/w;st=`background-image:url('${art(v.aus)}');background-size:${96000/b}% ${54000/t}%;background-position:${a/(960-b)*100}% ${o/(540-t)*100}%;background-color:${v.ton||'#fff'};background-blend-mode:multiply`}
 if(v?.ding!==undefined){const i=v.ding%16;st=`background-image:url('${art(v.ding>=32?'props':v.ding>=16?'caseitems':'items')}');background-size:400% 400%;background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%`}
 return `<div class="feld" style="left:${pcX(x)}%;top:${pcY(y)}%;width:${pcX(w)}%;height:${pcY(h)}%"><i style="${st}${v?.hell?`;filter:saturate(.4) brightness(${v.hell})`:''}"></i><span${v?.oben?' class="oben"':''}>${wort}<br>Bild fehlt noch</span></div>`
}
function kopf(id,active){
 const k='kopf-'+stimmen[id],i=gibt(k)?`<i style="background-image:url('${art(k)}');background-size:100% 100%"></i>`:`<b>${names[id].split(' ')[0]}</b>`;
 return `<div class="face ${active?'active':'dim'}">${i}</div>`
}
/* Haltungen: 0 steht, 1 spricht, 2 sitzt. Wer sitzt (_halt=2), bleibt auch beim Reden sitzen.
   Felder von 384 × 512 nebeneinander, Scheitel bei 10, Sohlen bei 500. Fehlt die
   Datei, steht ein Umriss mit Namen da. */
function fremdPose(a,id,n){
 const k='figur-'+stimmen[id],zahl=haltungen[stimmen[id]]||2;
 if(gibt(k)){n=Math.min(n,zahl-1);return framed(a,k,[384*zahl,512,n*384,0,(n+1)*384,512],n*384+192,500,490)}
 if(!a.classList.contains('umriss')){a.classList.add('umriss');a.insertAdjacentHTML('beforeend',`<b class="schild">${names[id]==='Vuks Mann'?names[id]:names[id].split(' ')[0]} · Bild fehlt noch</b>`)}
 framed(a,'couple',[1448,1086,0,0,354,543],212,528,506)
}
