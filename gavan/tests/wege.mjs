/* Wegweiser: nennt zu jedem Spielstand den nächsten Schritt. Er folgt keinem festen
   Ablauf, sondern liest den Zustand. So findet er auch aus einem durcheinander
   gespielten Stand hinaus, und jede Sackgasse fällt auf.
   Ein Schritt ist {raum, ziel, mit, ant} oder {raum, kombi:[a,b], ant}. */

export const abschnitt=z=>['','museum','basar','nacht','mostar','split','polje','see'][z.ch];
const hat=(z,...k)=>k.some(x=>z.bag.includes(x));

function museum(z,w){
 const f=z.f;
 if(!f.projector)return {raum:'museum',ziel:'Diaprojektor'};
 if(!f.handTaken)return {raum:'museum',ziel:'Bronzehand'};
 if(w.relief&&!f.stone)return {raum:'court',ziel:'Relief am Stećak'};
 if(!f.file)return {raum:'archive',ziel:'Fundkartei'};
 if(!f.unlocked){
  if(hat(z,'key'))return {raum:'archive',ziel:'Plattenschrank',mit:'key'};
  /* Mit Esters Unterschrift, gleich oder nach einer Ausrede. */
  if(w.ausrede&&!f.setter)return {raum:'lab',ziel:'Ester Altarac',mit:'record',ant:[/Setzer/]};
  if(w.freigabe==='ester')return w.mappe?{raum:'lab',ziel:'Ester Altarac',mit:'record',ant:[0]}:{raum:'lab',ziel:'Ester Altarac',ant:[/Steht dein Name/,0]};
  /* Mit Lejlas Siegel. */
  if(!hat(z,'disc')){
   if(f.flow)return {raum:'court',ziel:'Brunnengitter'};
   if(!hat(z,'stopPin')){
    if(w.lejla&&!f.lejla)return {raum:'lab',ziel:'Lejla Babić',ant:[w.lejla-1]};
    return {raum:'archive',ziel:'Gerahmte Aufnahme'}
   }
   return {raum:'court',ziel:'Handrad am Brunnen',mit:'stopPin'}
  }
  return {tisch:{raum:'lab',ziel:'Formtisch',mit:'disc'},thema:{raum:'lab',ziel:'Lejla Babić',ant:[/Im Brunnen lagen/]}}[w.siegel]||{raum:'lab',ziel:'Lejla Babić',mit:'disc'}
 }
 if(!f.layers)return {raum:'lab',ziel:'Streiflichtlampe',mit:'old'};
 if(!f.corrected)return {raum:'archive',ziel:'Fundkartei',mit:'proof',ant:[w.berichtigung??0]};
 if(!f.exposed){
  if(!hat(z,'pair'))return {kombi:['glass','old']};
  return {raum:'museum',ziel:'Leuchttisch',mit:'pair'}
 }
 return {raum:'museum',ziel:'Ester Altarac',ant:[w.abschied??0]}
}

function basar(z,w){
 const f=z.f;
 const brief=()=>{
  if(!f.mhLid)return {raum:'cafe',ziel:'Tablett und Džezva'};
  if(!f.mhTab){
   if(!hat(z,'mhDust'))return {raum:'cafe',ziel:w.pulver==='tablett'?'Tablett und Džezva':'Lieferbuch'};
   return {kombi:['mhDust','mhStub']}
  }
  if(!f.mhWitness){
   if(!f.mhMark&&w.zeichen==='buch')return {raum:'cafe',ziel:'Lieferbuch',mit:'mhOrder'};
   if(!f.mhMark&&w.zeichen==='teller')return {raum:'bazaar',ziel:'Kupferteller',mit:'mhOrder'};
   return {raum:'bazaar',ziel:'Hamdija Kovač',mit:'mhOrder',ant:[w.zeuge??0]}
  }
  if(!f.mhWet)return w.post==='rahela'?{raum:'cafe',ziel:'Rahela Levi',ant:[/hinterlassen/]}:{raum:'cafe',ziel:'Brieffächer'};
  if(!f.mhOpen)return {raum:'cafe',ziel:'Tablett und Džezva',mit:'mhSlip'};
  if(!f.mhMessage)return {tablett:{raum:'cafe',ziel:'Tablett und Džezva',mit:'mhBlot'},teller:{raum:'bazaar',ziel:'Kupferteller',mit:'mhBlot'},amboss:{raum:'bazaar',ziel:'Amboss und Werkzeug',mit:'mhBlot'},ester:{raum:'studio',ziel:'Ester Altarac',mit:'mhBlot'}}[w.spiegel||'tablett'];
 };
 const bild=()=>{
  if(f.mhGrain)return;
  if(hat(z,'mhProof'))return w.korn==='ester'?{raum:'studio',ziel:'Ester Altarac',mit:'mhProof',ant:[w.gestaendnis??0]}:w.korn==='tasche'?{raum:'studio',kombi:['mhProof','photo'],ant:[w.gestaendnis??0]}:{raum:'studio',ziel:'Fotoleine',mit:'mhProof',ant:[w.gestaendnis??0]};
  if(hat(z,'mhSleeve'))return {raum:'studio',ziel:'Entwicklerschalen',mit:'mhSleeve'};
  if(hat(z,'mhGrip','mhRig'))return {raum:'studio',ziel:w.gewichtBei==='ester'?'Ester Altarac':'Balgenkamera',mit:hat(z,'mhRig')?'mhRig':'mhGrip'};
  if(w.kameraProbe&&!f.mhLabSeen)return {raum:'studio',ziel:'Balgenkamera'};
  if(!hat(z,'mhWire'))return {raum:'bazaar',ziel:'Offene Schublade',ant:[w.karteK??0]};
  if(w.gewicht==='hammer'){if(!hat(z,'mhHammer'))return {raum:'bazaar',ziel:'Amboss und Werkzeug'};return {kombi:['mhWire','mhHammer']}}
  return {kombi:['mhWire','hand']}
 };
 const eins=w.bildZuerst?bild()||brief():brief()||bild();
 if(eins)return eins;
 if(w.porträts&&!f.mhStrip&&!f.mhCard)return {raum:'studio',ziel:'Fotoleine'};
 if(w.porträts&&hat(z,'mhStrip'))return {raum:'bazaar',ziel:'Hamdija Kovač',mit:'mhStrip',ant:[w.anrede??0]};
 if(w.hammerZurueck&&hat(z,'mhHammer'))return {raum:'bazaar',ziel:'Hamdija Kovač',mit:'mhHammer'};
 return w.zeilen?{raum:'studio',ziel:'Ester Altarac',mit:'mhLetter'}:{raum:'studio',ziel:'Ester Altarac',ant:[/Dora/]}
}

function nacht(z,w){
 const f=z.f;
 if(!f.nTrust)return {raum:'print',ziel:'Vito Barišić',mit:'mhLetter'};
 if(w.stifte&&!f.pencils)return {raum:'print',ziel:'Vito Barišić',ant:[/Gesicht/]};
 if(!f.carbon){
  if(!hat(z,'satz')){
   if(!hat(z,'foil'))return {raum:'print',ziel:'Violetter Bogen'};
   if(!hat(z,'imprint'))return {raum:'print',ziel:'Setzkasten'};
   return {kombi:['foil','imprint']}
  }
  return w.druck==='hand'?{kombi:['satz','hand']}:{raum:'print',ziel:'Presse',mit:'satz'}
 }
 if(!f.anka)return {raum:'post',ziel:'Anka Marić',mit:'docket',ant:[w.wer??0]};
 if(!f.tape)return {raum:'post',ziel:'Telegraf mit Papierrolle'};
 if(!f.nPeeled)return w.wachs==='ester'?{raum:'post',ziel:'Ester Altarac',mit:'tape'}:{raum:'print',ziel:'Lampe am Pult',mit:'tape'};
 if(!f.nProof)return {raum:'post',ziel:'Anka Marić',mit:'cleanTape'};
 if(w.holunder&&!f.letterHome)return {raum:'post',ziel:'Anka Marić',ant:[/Nachtschicht/]};
 if(!f.wires)return {raum:'post',ziel:'Diensttelefon',ant:[w.telefon??0]};
 if(!f.green)return {raum:'post',ziel:'Postfächer'};
 if(!f.branko)return {raum:'station',ziel:'Branko Perić',mit:'green'};
 if(w.holunder&&!f.delivered)return {raum:'station',ziel:'Branko Perić',ant:[/Holunder/]};
 if(!f.nTrunk)return {raum:'station',ziel:'Reisegepäck',mit:'tagB'};
 if(!f.luggage)return {ester:{raum:'station',ziel:'Ester Altarac',mit:'tagB'},thema:{raum:'station',ziel:'Ester Altarac',ant:[/Koffer/]}}[w.koffer]||{raum:'station',ziel:'Roter Koffer',mit:'hand'};
 if(!f.nStub){
  if(w.pfeife==='pinzette'){if(!hat(z,'nTongs'))return {raum:'print',ziel:'Setzkasten'};return {kombi:['nWhistle','nTongs']}}
  return {raum:'station',ziel:'Ester Altarac',mit:'nWhistle'}
 }
 if(!f.trains)return w.plan==='branko'?{raum:'station',ziel:'Branko Perić',mit:'nStub'}:{raum:'station',ziel:'Aushang der Bahn',mit:'nStub'};
 if(!f.verified)return {raum:'station',ziel:'Ester Altarac',ant:[w.anruf??0]};
 return {raum:'station',ziel:'Zug nach Mostar',ant:[0]}
}

function mostar(z,w){
 const f=z.f;
 if(hat(z,'tickets')&&f.yTrust)return {raum:'truck',ziel:'Ibro Hadžić',mit:'tickets',ant:[w.fahrt??0]};
 if(w.angelZuerst&&!hat(z,'yFishing')){
  if(!hat(z,'yHook'))return {raum:'truck',ziel:'Paketwaage'};
  if(!hat(z,'yRope'))return {raum:'truck',ziel:'Poller mit Leine'};
  return {kombi:['yRope','yHook']}
 }
 if(!f.fender)return {raum:'truck',ziel:'Heller Kotflügel',mit:'photo'};
 if(!f.weighed){
  if(!hat(z,'bill'))return {raum:'truck',ziel:'Frachtblock'};
  return w.licht==='ester'?{raum:'truck',ziel:'Ester Altarac',mit:'bill'}:{raum:'truck',ziel:'Stalllaterne',mit:'bill'}
 }
 if(!f.yTrust)return {raum:'truck',ziel:'Ibro Hadžić',mit:'weight',ant:[w.sead??0]};
 if(!hat(z,'yFishing')){
  if(!hat(z,'yHook'))return {raum:'truck',ziel:'Paketwaage'};
  if(!hat(z,'yRope'))return {raum:'truck',ziel:'Poller mit Leine'};
  return {kombi:['yHook','yRope']}
 }
 return {raum:'truck',ziel:'Versiegelte Plane',mit:'yFishing'}
}

function split(z,w){
 const f=z.f;
 if(!f.clean){
  if(w.waesche==='bon'){
   if(!hat(z,'wash'))return {raum:'inn',ziel:'Bon der Wäscherei'};
   if(!hat(z,'log'))return {raum:'inn',ziel:'Gästebuch',mit:'wash'}
  }
  if(!hat(z,'log'))return {raum:'inn',ziel:'Gästebuch'};
  if(!hat(z,'wash'))return {raum:'inn',ziel:'Bon der Wäscherei',mit:w.waesche==='buch'?'log':null};
  return {kombi:['log','wash']}
 }
 if(!f.yBell)return {raum:'inn',ziel:'Tischglocke'};
 if(!f.mirror)return {raum:'inn',ziel:'Wandspiegel'};
 if(!f.offer)return {raum:'quay',ziel:'Vuk Radović',mit:w.vorwurf==='listen'?'yFalse':null,ant:[w.angebot??0]};
 if(!hat(z,'mail')){
  if(!hat(z,'yDecoy')){
   if(!hat(z,'tag','yNamed'))return {raum:'quay',ziel:'Gepäck am Kai'};
   if(hat(z,'yNamed'))return {kombi:['yNamed','tickets']};
   if(hat(z,'yFilled'))return {kombi:['yFilled','tag']};
   return {kombi:w.kuvert==='name'?['tag','yBlank']:['tickets','yBlank']}
  }
  return {raum:'inn',ziel:'Brieffächer',mit:'yDecoy'}
 }
 if(!f.route)return w.durchschlag==='vuk'?{raum:'quay',ziel:'Vuk Radović',mit:'copy',ant:[0]}:{raum:'quay',ziel:'Briefkasten',mit:'copy',ant:[0]};
 return {raum:w.abreise==='inn'?'quay':'quay',ziel:'Ester Altarac'}
}

function polje(z,w){
 const f=z.f;
 if(!f.hLetter)return {raum:'kitchen',ziel:'Mama · Kata Soldo',mit:'mail'};
 if(!f.hShared)return hat(z,'slice')?{raum:'kitchen',ziel:'Ester Altarac',mit:'slice'}:{raum:'kitchen',ziel:'Bauernbrot'};
 if(w.kuh&&!f.cow)return {raum:'kitchen',ziel:'Mama · Kata Soldo',ant:f.tale?[/Geld für Wien/]:[w.gavan??0]};
 if(!f.tale)return {raum:'kitchen',ziel:'Mama · Kata Soldo',ant:[w.gavan??0]};
 if(w.haken==='wegzehrung'&&!hat(z,'ledger')&&!hat(z,'padded')&&!hat(z,'parcel')){
  if(!hat(z,'loaf'))return {raum:'kitchen',ziel:'Bauernbrot'};
  if(!hat(z,'linen'))return {raum:'kitchen',ziel:'Gestreiftes Leinentuch'};
  return {kombi:['loaf','linen']}
 }
 if(!f.mapped){
  if(!hat(z,'sketch'))return {raum:'kitchen',ziel:'Familienbild',mit:w.karte==='bild'?'plan':null};
  return w.karte==='ester'?{raum:'kitchen',ziel:'Ester Altarac',mit:'sketch'}:{kombi:['sketch','plan']}
 }
 if(!hat(z,'ledger')){
  if(hat(z,'padded'))return {raum:'kitchen',ziel:'Dörrfach am Herd',mit:'padded'};
  if(!hat(z,'hook'))return {raum:'kitchen',ziel:'Ofenhaken'};
  if(hat(z,'parcel'))return {kombi:['parcel','hook']};
  if(!hat(z,'linen'))return {raum:'kitchen',ziel:'Gestreiftes Leinentuch',mit:w.haken==='griff'?'hook':null};
  return {kombi:['linen','hook']}
 }
 if(!hat(z,'parcel'))return hat(z,'loaf')?{kombi:['loaf','linen']}:{raum:'kitchen',ziel:'Bauernbrot',mit:w.packen==='tuch'?'linen':null};
 return {raum:'kitchen',ziel:'Weg über den Zavelim'}
}

function see(z,w){
 const f=z.f;
 if(z.room==='ruin'){
  if(!f.dora)return {raum:'ruin',ziel:'Verschütteter Eingang'};
  if(!f.rig){
   if(w.veit==='handel'&&!f.deal)return {raum:'ruin',ziel:'Dr. Konrad Veit',ant:[/Abgemacht/]};
   if(w.veit==='nein'&&!f.deal)return {raum:'ruin',ziel:'Dr. Konrad Veit',ant:[/Gefängnis/]};
   if(!hat(z,'pin'))return {raum:'ruin',ziel:'Säule am Schacht',mit:'hook'};
   return {raum:'ruin',ziel:'Alte Seilwinde',mit:'pin'}
  }
  return {raum:'ruin',ziel:'Ester Altarac'}
 }
 if(z.room==='lake'){
  if(!f.anchor)return {raum:'lake',ziel:'Eisenring',mit:'line'};
  if(!f.sign&&!w.brotZuerst)return {raum:'lake',ziel:'Spalt unter der Tür'};
  if(!f.fed)return {raum:'lake',ziel:'Spalt unter der Tür',mit:'parcel'};
  if(!hat(z,'fixedHand'))return {kombi:['button','hand']};
  return {raum:'lake',ziel:'Bronzebeschlag',mit:'fixedHand'}
 }
 return {raum:'threshold',ziel:w.ende==='riegel'?'Der Riegel':'Nikos Hand',schluss:true}
}
export const wegweiser={museum,basar,nacht,mostar,split,polje,see};

/* Wie man innerhalb eines Abschnitts den Raum wechselt. */
export async function geheNach(sp,z,raum){
 if(!raum||z.room===raum)return z;
 if(z.ch<=3)return sp.reise(raum);
 if(z.room==='quay'&&raum==='inn')return sp.ziel('Pension Jadran');
 if(z.room==='inn'&&raum==='quay')return sp.ziel('Zur Riva');
 throw Error(`Kein Weg von ${z.room} nach ${raum}`)
}
export async function schritt(sp,z,w){
 const x=wegweiser[abschnitt(z)](z,w);
 z=await geheNach(sp,z,x.raum);
 return x.kombi?sp.kombiniere(...x.kombi,x.ant):sp.ziel(x.ziel,{mit:x.mit,ant:x.ant})
}
/* Folgt dem Wegweiser, bis der Abschnitt wechselt oder das Spiel endet. */
export async function spieleAbschnitt(sp,w,{feldbuch=false}={}){
 let z=await sp.stand();const start=abschnitt(z);let gleich=0,vorher='';
 for(let n=0;n<160;n++){
  if(z.mode==='end'||z.mode==='home'||abschnitt(z)!==start)return z;
  if(feldbuch&&z.room!=='threshold'){const b=await sp.nachschlagen();if(!b.anstoss||!b.loesung)sp.fehler.push(`Feldbuch ohne Hilfe in ${start}: ${b.frage}`)}
  z=await schritt(sp,z,w);
  const jetzt=JSON.stringify([z.f,z.bag,z.room]);
  gleich=jetzt===vorher?gleich+1:0;vorher=jetzt;
  if(gleich>3)throw Error(`Sackgasse in ${start}: ${JSON.stringify(wegweiser[start](z,w))} ändert nichts. Tasche ${z.bag}`)
 }
 throw Error(`Abschnitt ${start} endet nicht`)
}
