/* Wegweiser: nennt zu jedem Spielstand den nächsten Schritt. Er folgt keinem festen
   Ablauf, sondern liest den Zustand. So findet er auch aus einem durcheinander
   gespielten Stand hinaus, und jede Sackgasse fällt auf.
   Ein Schritt ist {raum, ziel, mit, ant} oder {raum, kombi:[a,b], ant}. unterwegs
   sind die Antworten für das, was auf dem Weg in den Raum geschieht.
   Mit w.fragen stellt der Wegweiser auch die Fragen, die niemand stellen muss. */

export const abschnitt=z=>['auftakt','museum','basar','nacht','mostar','split','polje','hoefe','see'][z.ch];
const hat=(z,...k)=>k.some(x=>z.bag.includes(x));
/* Der erste Punkt der Liste, der noch offen ist: [Kennung, Frage davor oder null, Schritt]. */
const offeneFrage=(z,liste)=>liste.find(([k,vor])=>!z.gefragt[k]&&(!vor||z.gefragt[vor]))?.[2];

/* Gespräche, die man verlieren kann: je Runde die richtige Antwort und eine falsche, für beide Fassungen.
   w.patzer={kaffee:[1,0]} heißt: beim ersten Anlauf in Runde 1 danebengreifen, beim zweiten in Runde 0 (oder der, die noch offen ist). */
const reden={
 kaffee:[[[/heiß/,/zu viel Zucker/],[/Hamdijas/,/hier liegt Post/]],[[/niemanden/,/^Eine/],[/Auf Ester/,/Sechs/]],[[/Kaffee gut/,/^Zucker/],[/nicht für ihn/,/geht ihn nichts/]]],
 korporal:[[[/^Grenzsteine/,/dritten Grenzstein/],[/ruhen uns/,/gerade gehen/]],[[/An der Kante/,/Sieben, mit/],[/schwer zu erkl/,/Ungefähr/]],[[/Drei Bände/,/Mit Steinen/],[/^Nein/,/selbst Land/]]],
 zeitung:[[[/so eine Seite/,/vorgestellt/],[/Hilfe/,/Nachrichtendienst/]],[[/hat er es eben/,/etwas wollte/],[/Ihr Wort/,/versprechen/]],[[/liegen ließe/,/vergisst/],[/Manteltasche/,/Quittung/]]]
};
function rede(z,w,k){
 const {r=0,n=0}=z.f.anlauf?.[k]||{},patzer=w.patzer?.[k]?.[n],bis=patzer===undefined?null:Math.max(r,patzer),aus=[];
 for(let i=r;i<reden[k].length;i++){if(i===bis){aus.push(reden[k][i][1][n%2]);break}aus.push(reden[k][i][0][n%2])}
 return aus
}
/* Der Handel mit Veit: sofort richtig, erst im zweiten Anlauf oder gar nicht. */
const handel={
 gut:[/Berlin wartet/,/überall den Stift/,/Zeugen/],
 zweiter:[/Eine Stunde/,/Letzte oben/,/Nein\. Nehmen/,/Goldbronze/,/Ich bezahle/,/Und wenn man/],
 schlecht:[/sechs Menschen/,/zwanzig Minuten/,/aus der Säule/,/Wie früher/,/Lassen Sie sie/,/Nur einen/]
};
const preis=(z,w)=>z.f.anlauf?.preis?[/Noch einmal zum Preis/,/Abgemacht/]:[/über den Preis/,...handel[w.preis||'gut'],w.preis==='zweiter'?/vorerst/:/Abgemacht/];

/* w.hand: 'strahl' oder 'lejla' · w.saal: Antworten auf die Fragen des Abends · w.stift, w.bleistift: hinsehen, aufheben */
function auftakt(z,w){
 const f=z.f,fragen=w.saal||[0,0,0,0,0];
 if(z.room==='prologue')return {ziel:'Auslöser'};
 if((f.dia||0)<2)return {ziel:'Diaprojektor'};
 if(!f.veit){
  if(!hat(z,'hand'))return {ziel:'Bronzehand'};
  return w.hand==='lejla'?{ziel:'Lejla Babić',mit:'hand',ant:fragen}:{ziel:'Diaprojektor',mit:'hand',ant:[{hand:[0,0,0,0,0]},...fragen]}
 }
 if(w.stift&&!f.stift)return {ziel:w.hand==='lejla'?'Lejla Babić':'Diaprojektor',mit:'hand'};
 if(w.bleistift&&!f.bleistift)return {ziel:'Etwas auf dem Tuch'};
 return {ziel:'Diaprojektor'}
}

/* Sommer 1937. w.kurbel: erst kurbeln, dann die Klinke. */
function grabung(z,w){
 const f=z.f;
 if(!f.winde37)return hat(z,'achse37')?{ziel:'Seilwinde',mit:'achse37',ant:w.kurbel?[/Kurbeln/,/Klinke/]:[/Klinke/]}:{ziel:'Säule'};
 if(!f.mass37)return {ziel:'Fries in der Mauer',ant:[{hand:[0,0,0,1,1]}]};
 return {ziel:'Zelt'}
}
function museum(z,w){
 const f=z.f;
 if(z.room==='grabung')return grabung(z,w);
 if(!f.projector)return {raum:'museum',ziel:'Diaprojektor'};
 if(!f.handTaken)return {raum:'museum',ziel:'Bronzehand'};
 if(w.fragen){
  if(!f.folio)return {raum:'archive',ziel:'Zwei Folianten'};
  const x=offeneFrage(z,[['museum.e.david',null,{raum:'museum',ziel:'Ester Altarac',ant:[/Wie geht es David/,/Warum wohnt/,/nach der Grabung/,/Haggada/]}],
   ['lab.l.tresor',null,{raum:'lab',ziel:'Lejla Babić',ant:[/Tresor/]}]]);
  if(x)return x;
  if(f.eBook&&!f.unlocked&&!z.gefragt['lab.l.adresse'])return {raum:'lab',ziel:'Lejla Babić',ant:[/danach fragt/]}
 }
 if(w.relief&&!f.stone)return {raum:'court',ziel:'Relief am Stećak'};
 if(w.relief&&!f.steinhand&&hat(z,'hand'))return {raum:'court',ziel:'Relief am Stećak',mit:'hand',ant:[{hand:[0,0,0,1,1]}]};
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
  if(w.fragen&&!z.gefragt['cafe.r.zeit'])return {raum:'cafe',ziel:'Rahela Levi',ant:f.mhRadio||z.room!=='cafe'?[/Wie viel Zeit/]:[]};
  if(!f.mhWet)return w.post==='rahela'?{raum:'cafe',ziel:'Rahela Levi',ant:f.mhRadio||z.room!=='cafe'?[/Augenblick setzen/,...rede(z,w,'kaffee')]:[]}:{raum:'cafe',ziel:'Brieffächer',ant:rede(z,w,'kaffee')};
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
 if(!f.branko)return {raum:'station',unterwegs:[w.bank??0],ziel:'Branko Perić',mit:'green'};
 if(w.holunder&&!f.delivered)return {raum:'station',ziel:'Branko Perić',ant:[/Holunder/]};
 if(!f.nTrunk)return {raum:'station',ziel:'Reisegepäck',mit:'tagB'};
 if(!f.luggage)return {ester:{raum:'station',ziel:'Ester Altarac',mit:'tagB'},thema:{raum:'station',ziel:'Ester Altarac',ant:[/Koffer/]}}[w.koffer]||{raum:'station',ziel:'Roter Koffer',mit:'hand'};
 if(w.fragen&&!z.gefragt['station.e.huelle'])return {raum:'station',ziel:'Ester Altarac',ant:[/noch mehr davon/]};
 if(!f.nStub){
  if(w.pfeife==='pinzette'){if(!hat(z,'nTongs'))return {raum:'print',ziel:'Setzkasten'};return {kombi:['nWhistle','nTongs']}}
  return {raum:'station',ziel:'Ester Altarac',mit:'nWhistle'}
 }
 if(!f.trains)return w.plan==='branko'?{raum:'station',ziel:'Branko Perić',mit:'nStub'}:{raum:'station',ziel:'Aushang der Bahn',mit:'nStub'};
 if(!f.verified)return {raum:'station',ziel:'Ester Altarac',ant:[w.anruf??0]};
 return {raum:'station',ziel:'Zug nach Mostar',ant:[w.allein?/Fahr vor/:/zusammen/]}
}

/* Der Anrufer im Kontor will, dass man ihn wiederholt. */
reden.kontor=[[[/^Hadžić/,/^Hadžić/],[/spricht denn/,/Bruder/]],[[/^Der Siebzehner/,/^Siebzehn und/],[/^Wohin/,/Ja\. Und/]],[[/^Samstag um sechs/,/^Um sechs/],[/Wer bezahlt/,/^Am See/]]];
function mostar(z,w){
 const f=z.f,vorbei=hat(z,'tickets')&&f.yTrust,hof=x=>({raum:'truck',...x});
 if(f.yDriver)return bestellung(z,w);
 if(w.bruecke&&!z.gefragt['bruecke.g.laut'])return {raum:'bruecke',ziel:'Sead Hadžić',ant:[/Was ist da vorn/,/Öl/,...(f.weighed&&!f.yTrust?[/Wiegeschein/]:[])]};
 if(w.fragen&&!f.allein&&!z.gefragt['truck.e.freude'])return hof({ziel:'Ester Altarac',ant:[/Freust du dich/]});
 if(!f.allein&&!f.mCall&&w.leitungZuerst)return leitung(z,w);
 if(vorbei)return hof({ziel:'Ibro Hadžić',mit:'tickets',ant:[w.fahrt??0]});
 if(w.angelZuerst&&!hat(z,'yFishing')){
  if(!hat(z,'yHook'))return hof({ziel:'Paketwaage'});
  if(!hat(z,'yRope'))return hof({ziel:'Poller mit Leine'});
  return {kombi:['yRope','yHook']}
 }
 if(!f.fender)return hof({ziel:'Heller Kotflügel',mit:'photo'});
 if(!f.weighed){
  if(!hat(z,'bill'))return hof({ziel:'Frachtblock'});
  return hof(w.licht==='ester'&&!f.allein?{ziel:'Ester Altarac',mit:'bill'}:{ziel:'Stalllaterne',mit:'bill'})
 }
 if(!f.yTrust)return hof({ziel:'Ibro Hadžić',mit:'weight',ant:[w.sead??0]});
 if(f.allein&&w.plane==='sead')return f.ySlit?{raum:'bruecke',ziel:'Sead Hadžić',ant:[/Sitzbank/]}:hof({ziel:'Versiegelte Plane'});
 if(!hat(z,'yFishing')){
  if(!hat(z,'yHook'))return hof({ziel:'Paketwaage'});
  if(!hat(z,'yRope'))return hof({ziel:'Poller mit Leine'});
  return {kombi:['yHook','yRope']}
 }
 return hof({ziel:'Versiegelte Plane',mit:'yFishing'})
}
function leitung(z,w){
 const f=z.f,nach=w.fragen||w.einwerfen?[/dazwischen/,/am Schluss/,/ganze Antwort/]:[];
 if(f.allein)return {raum:'truck',ziel:'Wandapparat',ant:nach};
 if(w.leitung==='fracht'&&!f.mBale)return {raum:'truck',ziel:'Frachtblock'};
 if(!f.mAsk)return {raum:'truck',ziel:'Ester Altarac',ant:[/Was brauchst du/]};
 return {raum:'truck',ziel:'Wandapparat',ant:[w.leitung==='fracht'?/Ballen/:/Dienst/,...nach]}
}
/* w.kontor: 'apparat' oder 'sead', nach dem Anruf 'fenster' oder 'ester' · w.blatt: 'sonne' oder 'plinius' · w.niko: Antworten im Tabakladen */
function bestellung(z,w){
 const f=z.f,treu=f.ySon!==2;
 if(!f.mCall)return leitung(z,w);
 if(w.blattZuerst&&!f.blatt)return veitsBlatt(z,w);
 if(!f.kontor){
  if(!f.kontorAuf&&!hat(z,'kontorkey'))return treu?{raum:'bruecke',ziel:'Sead Hadžić',ant:[/schließt morgens/]}:{raum:'truck',ziel:'Ibro Hadžić',ant:[/ins Kontor/]};
  if(!f.imKontor)return z.room==='truck'?{raum:'truck',ziel:'Tür zum Kontor',mit:hat(z,'kontorkey')&&!w.ruhig?'kontorkey':null}:{raum:'truck',ziel:'Tür zum Kontor'};
  if(!f.warned)return w.kontor==='sead'&&treu?{raum:'bruecke',ziel:'Sead Hadžić',ant:[/Welche Wagen/]}:{raum:'kontor',ziel:'Nikos Telefon',ant:rede(z,w,'kontor')};
  if(!hat(z,'kopie'))return {raum:'kontor',ziel:'Kopierpresse'};
  if(w.kontor==='ester')return f.allein?{raum:'bruecke',ziel:'Sead Hadžić',mit:'kopie'}:{raum:'kontor',ziel:'Ester Altarac',mit:'kopie'};
  return {raum:'kontor',ziel:'Fenster zum Hof',mit:'kopie'}
 }
 if(!f.blatt)return veitsBlatt(z,w);
 if(f.warned&&!f.tabak)return {raum:'bruecke',ziel:'Zum Tabakladen',ant:w.niko||[0,0,1,0]};
 return {raum:z.room==='bruecke'?'truck':'bruecke',ziel:'Zum Frachthof'}
}
function veitsBlatt(z,w){
 const auf=x=>({raum:'bruecke',ziel:'Dr. Konrad Veit',...x});
 if(w.veitFragt&&!z.gefragt['bruecke.v.zettel'])return auf({ant:[/für ein Blatt/]});
 if(w.blatt==='plinius')return auf({ant:[/Plinius/,/achtzig/]});
 if(!z.f.sonne)return {raum:'bruecke',ziel:'Helle Seite'};
 return auf(w.blattMit?{mit:'hand'}:{ant:[/sehr klein/]})
}

function split(z,w){
 const f=z.f;
 if(w.fragen&&!f.allein&&!z.gefragt['quay.e.komitee'])return {raum:'quay',ziel:'Ester Altarac',ant:[/auf sie gewartet/]};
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
 if(w.kasten!==f.clean+'/'+f.cafe&&w.fragen){w.kasten=f.clean+'/'+f.cafe;return {raum:'cafesplit',ziel:'Schaukasten'}}
 if(!f.cafe)return {raum:'cafesplit',ziel:'Freier Tisch',ant:w.tisch&&!f.zusehen?[w.tisch-1]:[2]};
 if(!hat(z,'mail')){
  if(!hat(z,'yDecoy')){
   if(!hat(z,'tag','yNamed'))return {raum:'quay',ziel:'Gepäck am Kai'};
   if(hat(z,'yNamed'))return {kombi:['yNamed','tickets']};
   if(hat(z,'yFilled'))return {kombi:['yFilled','tag']};
   return {kombi:w.kuvert==='name'?['tag','yBlank']:['tickets','yBlank']}
  }
  return {raum:'inn',ziel:'Brieffächer',mit:'yDecoy'}
 }
 if(w.fragen&&!w.sieben&&hat(z,'quittung')){w.sieben=1;return {raum:'inn',ziel:'Schlüsselbrett',mit:'quittung'}}
 if(!f.schatten)return beschattung(z,w);
 if(!f.route)return w.durchschlag==='vuk'?{raum:'quay',ziel:'Vuk Radović',mit:'copy',ant:[0,...rede(z,w,'zeitung')]}:{raum:'quay',ziel:'Briefkasten',mit:'copy',ant:[0]};
 if(!f.pass){
  if(!f.light)return {raum:'quay',ziel:'Ester Altarac'};
  if(w.fragen){
   const x=offeneFrage(z,[['quay.platz.meer',null,{raum:'quay',ziel:'Ester Altarac',ant:[/Wasser/,/Mauer/]}],['quay.platz.spiegel',null,{raum:'inn',ziel:'Ester Altarac',ant:[/Spiegel/,/Bogen/,/Tresen/]}]]);
   if(x)return x
  }
  if(w.wand!=='laken')return {raum:'quay',ziel:'Vuk Radović',ant:[0,...(w.fragen?[1,0]:[])]};
  return hat(z,'laken')?{raum:'inn',ziel:'Schlüsselbrett',mit:'laken'}:{raum:'inn',ziel:'Wäschekorb'}
 }
 return {raum:'quay',ziel:'Ester Altarac',ant:f.allein?[w.sperre??0]:w.durchschlag==='vuk'?[w.sperre??0]:[]}
}
/* Vier Stationen. w.danebenstehen probiert an jeder erst die falsche Deckung. */
function beschattung(z,w){
 const n=z.f.spur||0,raum=n<2?'riva1':'riva2',falsch=['Palme','Zeitungsstand','Bank','Kirchentür'][n];
 if(w.danebenstehen&&(w.daneben??=0)<=n){w.daneben=n+1;return {raum,ziel:falsch}}
 return {raum,ziel:['Zeitungsstand','Aussteigende','An ihm vorbei',z.f.allein?'Anschlagsäule':'Ester Altarac'][n]}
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

/* Drei leere Höfe. w.hof1: 'kerze' oder 'abend' · w.streife: erst Licht ohne Decke · w.irrweg: einmal den
   falschen Weg · w.hof2: 'vortrag', 'wehrpass', 'zeigen' oder 'hergeben' · w.ohneTuch: einmal ohne Kopftuch
   · w.hof3: 'sage' oder 'papier' · w.pfloecke: alle drei ziehen · w.kerze: 0 gleich, 1 später · w.gang: Fehlgriffe im Keller */
const einmal=(w,k)=>!w.schon?.[k]&&!!((w.schon??={})[k]=1);
function hoefe(z,w){
 const f=z.f,h=z.hof;
 if(z.room==='keller')return keller(z,w);
 if(w.pfloecke&&!(f.gezogen||[]).includes(z.room))return {ziel:'Holzpflock',ant:[/Herausziehen/]};
 if(z.room==='tischhof'){
  const stift=['bleistift','kohle'].find(k=>hat(z,k));
  if(!f.hof1){
   if(f.abend)return {ziel:'Feld über dem Herd'};
   if(w.hof1==='abend')return {ziel:'Haustür',ant:[0]};
   if(!f.flach&&!hat(z,'kerze'))return {ziel:'Kerzenstummel'};
   if(w.streife&&!f.zu&&einmal(w,'streife'))return {ziel:'Feld über dem Herd',mit:'kerze'};
   if(!f.zu&&!f.flach){if(!hat(z,'decke'))return {ziel:'Truhe'};if(!hat(z,'klammern'))return {ziel:'Kleines Fenster'};return {ziel:'Kleines Fenster',mit:w.streife?'klammern':'decke'}}
   if(!f.flach)return {ziel:'Feld über dem Herd',mit:'kerze'};
   return stift?{ziel:'Feld über dem Herd',mit:stift}:{ziel:'Kalter Herd'}
  }
  if(!f.abend)return {ziel:'Haustür',ant:[0]};
  return {ziel:'Haustür',ant:[w.irrweg&&einmal(w,'irr1')?(h.kerben-1)%3:h.kerben-2]}
 }
 if(z.room==='pferdehof'){
  if(!f.korporal){
   if(w.ohneTuch&&!f.tuch&&einmal(w,'tuch'))return {ziel:'Haustür',ant:[0]};
   if(w.hof2==='wehrpass')return {ziel:'Haustür',ant:[/Wehrpass/]};
   if(w.hof2==='zeigen')return {ziel:'Haustür',mit:'wehrpass'};
   if(w.hof2==='hergeben')return {ziel:'Haustür',ant:[/Es steht in/]};
   if(!f.scheu)return {ziel:'Pferd'};
   if(!f.tuch)return {ziel:'Ester Altarac',ant:[/darf die Tür/]};
   return {ziel:'Haustür',ant:[0,...rede(z,w,'korporal')]}
  }
  if(!f.pferdweg)return {ziel:'Junge',ant:[/Zeig uns/]};
  if(!f.hof2)return {ziel:'Relief im Türsturz'};
  const n=['winter','sommer','beide'].indexOf(h.zuerst);return {ziel:'Haustür',ant:[w.irrweg&&einmal(w,'irr2')?(n+1)%3:n]}
 }
 if(!f.rinne){
  const papier=['bleistift','kohle','abreibung'].find(k=>hat(z,k));
  if(w.hof3==='papier'&&!f.mulde&&papier)return {ziel:'Grenzstein',mit:papier};
  return {ziel:'Grenzstein',mit:'hand',ant:w.falscheHand&&einmal(w,'stein')?[{hand:[1,1,1,1,1],falsch:true}]:[{hand:h.krumm}]}
 }
 return {ziel:'Weg zum See'}
}
const gangweg=w=>w.gang==='still'&&einmal(w,'gang')?[1]:w.gang==='laut'&&einmal(w,'gang')?[0,0]:w.gang==='lauscher'?[2,0,1,0,2,1,0]:[0,1,0,1,0];
function keller(z,w){
 const f=z.f,n=f.stimmen||0;
 if(n<4)return z.ruft?{ziel:['Links vorn','Am Backofen','Beim Schutt','Rechts an der Wand'][w.gang==='laut'&&einmal(w,'ecke')?n===3?0:n+1:n]}:{ziel:'Zwei Finger im Mund'};
 if(!f.kerze)return {ziel:'Dora Winter',ant:[w.kerze??0]};
 if(!f.brot)return {ziel:'Der letzte Zwieback'};
 const wer=[['s','Selma Blumau'],['w','Emil Lichtenau'],['x','Else Lichtenau'],['d','Dora Winter']].find(([k])=>!(f.hat||[]).includes(k));
 if(wer&&!f.satt)return {ziel:wer[1]};
 if(!f.zieht&&!f.gang)return {ziel:f.kerze===2?'Kerzenstummel':'Hühnerfeder'};
 return {ziel:f.gang&&w.gang==='laut'?'Dora Winter':'Backofen',ant:gangweg(w)}
}

/* Der Achsstift steckt hinter Veit. Entweder prüft er Jakov, während Ester arbeitet,
   oder sein Motor hustet und er läuft hin. */
const pruefungen={
 glatt:[/Neunund/,/Hühnerstall/,/zuhört/],
 umweg:[/Achtund/,/Hühnerstall/,/Fotografin/,/so weit/,/Neunund/,/Wachtturm/,/zuhört/,/so weit/,/Neunund/,/Hühnerstall/],
 abbruch:[/Fragen Sie/,/Dieselbe/,/weiß, was/,/Augenblick/]
};
function saeule(z,w){
 const f=z.f;
 if(!f.pillarNo)return {raum:'ruin',ziel:'Säule am Schacht'};
 if(f.free)return {raum:'ruin',ziel:'Säule am Schacht',mit:'hook'};
 if(w.pruefung==='hebel'||w.pruefung==='dochhebel'&&f.hookEster)return {raum:'ruin',ziel:'Dr. Konrad Veit',ant:[/Motor läuft/]};
 if(!f.hookEster)return w.pruefung==='abbruch'?{raum:'ruin',ziel:'Ester Altarac',mit:'hook'}:{raum:'ruin',ziel:'Ester Altarac',ant:[/nicht an die Säule/]};
 const wie=w.pruefung==='abbruch'&&w.geprueft?'glatt':w.pruefung||'glatt';w.geprueft=true;
 return {raum:'ruin',ziel:'Dr. Konrad Veit',ant:[/Fragen an mich/,...pruefungen[wie]]}
}
/* Fahrten, denen jemand widersprechen muss: zu schwer, zu wenige, Dora zu früh, Emil zuerst. */
const verladen=f=>f.traded?[['d','k','s'],['k','s']]:(f.fahrten||[]).length?[['d','x'],['s','x']]:[['k'],['w','x'],['d','k'],['k','w'],['i','s'],['k','s']];
function see(z,w){
 const f=z.f;
 if(z.room==='kitchen'){
  if(f.epi>1)return {raum:'kitchen',ziel:'Offene Tür'};
  if(w.fragen&&!w.huelle){w.huelle=1;return {raum:'kitchen',ziel:'Graue Passhülle',ansehen:true}}
  return {raum:'kitchen',ziel:'Ester Altarac',ant:w.fragen?[/Bleib hier/,/Komm mit uns/,/Was brauchst/]:[/Was brauchst/]}
 }
 if(z.room==='ruin'){
  if(!f.dora)return {raum:'ruin',ziel:'Verschütteter Eingang'};
  if(!f.rig){
   if(w.veit==='handel'&&!f.deal)return {raum:'ruin',ziel:'Dr. Konrad Veit',ant:preis(z,w)};
   if(w.veit==='nein'&&!f.deal)return {raum:'ruin',ziel:'Dr. Konrad Veit',ant:[/Gefängnis/]};
   if(!hat(z,'pin'))return saeule(z,w);
   return {raum:'ruin',ziel:'Alte Seilwinde',mit:'pin'}
  }
  return {raum:'ruin',ziel:'Ester Altarac'}
 }
 const g=z.gavan,wand=f.traded?'Dora':'Ester';
 if(z.room==='vorhof'){
  if(f.vorhof)return {ziel:'Innere Tür'};
  if(w.vorhof==='ruf'){if(einmal(w,'vorhofruf'))return {ziel:'Lichtschlitz',ant:[/auch ein Zeichen/]}}
  else{if(!f.hell)return {ziel:'Lichtschlitz',ant:[/Licht/]};if(einmal(w,'vorhofwand'))return {ziel:'Rückwand'}}
  return {ziel:'Klopfstein',ant:[w.verklopfen&&einmal(w,'verklopft')?(g.klopf-1)%3:g.klopf-2]}
 }
 if(z.room==='sommerhof'){
  if(f.sommer)return {ziel:'Durchgang'};
  if(w.siebte!=='finger'&&!f.strahl)return {ziel:'Lichtschlitz',ant:[/loser Stein/]};
  return {ziel:'Steintisch',mit:w.brotMit?'kante':null,ant:[{mulde:g.siebte,vorher:w.siebte==='finger'?[(g.siebte+1)%7,(g.siebte+6)%7]:[]}]}
 }
 if(z.room==='winterhof'){
  if(!f.winter){
   if(einmal(w,'kalk'))return w.kalk==='ruf'?{ziel:'Rad hinter dem Gitter',ant:[/über dem Rad/]}:{ziel:'Steinfeld unter Kalk',mit:'hook'};
   let zug=g.zug;if(w.rueckwaerts&&f.wasser!==1&&einmal(w,'rueck'+(f.wasser||0)))zug=zug==='innen'?'aussen':'innen';
   return zug==='innen'?{ziel:'Schieber mit Stern'}:{ziel:'Rad hinter dem Gitter',ant:[zug==='beide'?/Auf drei/:/^Dreh/]}
  }
  if(!f.david||einmal(w,'letzte'))return {ziel:'Letzte Tür',ant:f.david?[w.letzte==='emil'?/ein Zeichen/:/Wie liegt die Hand/]:[]};
  return {ziel:'Letzte Tür',mit:'fixedHand',ant:[w.falscheHand&&einmal(w,'falsch2')?{hand:[1,0,0,0,0],gelenk:2,falsch:true}:{hand:g.krumm,gelenk:0}]}
 }
 if(z.room==='backstube')return f.stuetze?{ziel:'Steintür'}:{ziel:'David Altarac'};
 if(z.room==='lake'&&f.draussen)return {ziel:'Förderkorb',ant:g.korb.length>1?[{korb:g.korb[0],vorher:w.verladen&&einmal(w,'verladen'+g.korb.length)?verladen(f):[]}]:[w.niko8??0]};
 if(z.room==='lake'){
  if(!f.anchor)return {raum:'lake',ziel:'Eisenring',mit:'line'};
  if(!f.sign&&!w.brotZuerst)return {raum:'lake',ziel:'Spalt unter der Tür'};
  if(!f.fed)return {raum:'lake',ziel:'Spalt unter der Tür',mit:'parcel'};
  if(!hat(z,'fixedHand'))return {kombi:hat(z,'veitstift')&&w.gelenk!=='knopf'?['veitstift','hand']:['button','hand']};
  return {raum:'lake',ziel:'Bronzebeschlag',mit:'fixedHand',ant:[...(w.falscheHand&&!w.falsch?(w.falsch=1,[{hand:[1,1,1,1,1],gelenk:1,falsch:true}]):[{hand:z.tuer,gelenk:2}])]}
 }
 return {raum:'threshold',ziel:w.ende==='riegel'?'Der Riegel':'Nikos Hand',schluss:true}
}
export const wegweiser={auftakt,museum,basar,nacht,mostar,split,polje,hoefe,see};

/* Wie man innerhalb eines Abschnitts den Raum wechselt. */
/* w.ortskarte: in Mostar und Split über die Karte statt durch die Türen. */
export async function geheNach(sp,z,raum,unterwegs,w={}){
 if(!raum||z.room===raum)return z;
 if(z.ch<=3||w.ortskarte&&z.ch<=5&&!(z.ch===4&&raum==='kontor'&&!z.f.kontorAuf))return sp.reise(raum==='riva2'?'riva1':raum,unterwegs);
 if(z.ch===4){
  if(z.room==='truck')return sp.ziel(raum==='kontor'?'Tür zum Kontor':'Treppe zur Brücke');
  z=await sp.ziel(z.room==='bruecke'?'Zum Frachthof':z.room==='kontor'?'Zum Hof':'Zur Brücke');
  return z.ch===4?geheNach(sp,z,raum,unterwegs,w):z
 }
 if(z.ch===5){
  if(z.room!=='quay')z=await sp.ziel({inn:'Zur Riva',cafesplit:'Zurück zum Kai'}[z.room]||'Zurück zur Pension');
  return raum==='quay'?z:sp.ziel({inn:'Pension Jadran',cafesplit:'Café an der Riva'}[raum]||'Dem Boten nach')
 }
 if(z.room==='quay'&&raum==='inn')return sp.ziel('Pension Jadran');
 if(z.room==='inn'&&raum==='quay')return sp.ziel('Zur Riva');
 throw Error(`Kein Weg von ${z.room} nach ${raum}`)
}
export async function schritt(sp,z,w){
 const x=wegweiser[abschnitt(z)](z,w);
 const ch=z.ch;z=await geheNach(sp,z,x.raum,x.unterwegs,w);if(z.ch!==ch)return z;   // Manchmal endet ein Kapitel auf dem Weg
 return x.kombi?sp.kombiniere(...x.kombi,x.ant):sp.ziel(x.ziel,{mit:x.mit,ansehen:x.ansehen,ant:x.ant})
}
/* Folgt dem Wegweiser, bis der Abschnitt wechselt, das Spiel endet oder bis() zutrifft. */
export async function spieleAbschnitt(sp,w,{feldbuch=false,bis=null}={}){
 let z=await sp.stand();const start=abschnitt(z);let gleich=0,vorher='';
 for(let n=0;n<160;n++){
  if(z.mode==='end'||z.mode==='home'||abschnitt(z)!==start||bis?.(z))return z;
  if(feldbuch&&z.room!=='threshold'){const b=await sp.nachschlagen();if(!b.anstoss||!b.loesung)sp.fehler.push(`Feldbuch ohne Hilfe in ${start}: ${b.frage}`)}
  z=await schritt(sp,z,w);
  const jetzt=JSON.stringify([z.f,z.bag,z.room]);
  gleich=jetzt===vorher?gleich+1:0;vorher=jetzt;
  if(gleich>3)throw Error(`Sackgasse in ${start}: ${JSON.stringify(wegweiser[start](z,w))} ändert nichts. Tasche ${z.bag}`)
 }
 throw Error(`Abschnitt ${start} endet nicht`)
}
