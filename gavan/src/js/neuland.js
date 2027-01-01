/* Schauplätze, die noch nicht gemalt sind. Maße und Wege stehen fest und passen zu den
   Lageskizzen in entwurf/skizzen. Bis das Bild da ist, zeigt ein unscharfer Ausschnitt
   eines vorhandenen Bildes die Stimmung, und gestrichelte Felder sagen, was wo hinkommt.
   Liegt src/assets/<name>.webp da, verschwinden Ausschnitt und Felder von selbst.
     neu(Kennung, Eintrag in rooms, Eintrag in ersatz, Eintrag in world)
   world wie in welt.js, dazu ding: [Wort, links, oben, Breite, Höhe] für die Felder.
   hot nennt wie dort die Mitte. */
function neu(id,raum,vertreter,plan){rooms[id]=raum;ersatz[id]=vertreter;if(plan)world[id]=plan}
function platzhalterFelder(k){
 const plan=world[s.room];if(!plan?.ding||gibt(k)||gibt(zustand[k]?.[0]))return '';
 return plan.ding.map(([t,x,y,w,h])=>`<div class="feld skizze" style="left:${pcX(x)}%;top:${pcY(y)}%;width:${pcX(w)}%;height:${pcY(h)}%"><span>${t}</span></div>`).join('')
}
neu('kontor',['Mostar','Nikos Kontor',0,100,0,0,0],{aus:'archive',teil:[60,40,620],ton:'#e6c79c',hell:1.05,unscharf:.16,spiegel:true},{
  sizes:[288,138,530,262],start:[612,318],
  floor:[[20,530],[70,410],[206,388],[226,350],[330,304],[640,300],[640,500],[650,530]],
  block:[],layers:[],
  ding:[['Ofen',62,234,94,140],['Fenster zum Hof',181,30,124,208],['Kopierpresse auf Tisch',324,150,144,144],['Regal mit Ordnern',466,58,126,234],['Tür',604,82,98,198],['Schreibtisch',655,284,280,196],['Telefon',684,250,68,50],['Kaffeetasse',784,272,30,22],['Kalender',718,104,46,70]],
  mark:{exit:[628,310],ofen:[212,392],fenster:[256,346],presse:[452,310],regal:[470,312],telefon:[634,388],tasse:[638,470],kalender:[636,340],e:[388,330]},
  hot:{exit:[650,172,92,180],ofen:[110,300,96,150],fenster:[243,134,126,208],presse:[398,190,92,80],regal:[530,175,126,232],telefon:[718,276,68,52],tasse:[799,276,44,48],kalender:[741,138,48,72]},
  cast:()=>f.allein?[]:[['e',324,314,.95,1]]
});
neu('tabak',['Mostar','Nikos Tabakladen',0,100,0,0,0],{aus:'bazaar',teil:[300,40,660],ton:'#ffe0b0',hell:1.0,unscharf:.16,spiegel:true},{
  sizes:[258,132,530,268],start:[640,330],
  floor:[[300,530],[350,420],[430,320],[520,260],[700,260],[800,330],[890,430],[925,530]],
  block:[],layers:[],
  ding:[['Schubladenwand',40,56,360,220],['Tresen',30,300,390,230],['Kalender mit Kreuzen',436,96,58,78],['Tür zur Straße',590,70,112,192],['Schaufenster',744,76,170,196],['Stuhl für Kunden',830,330,86,130]],
  mark:{exit:[646,280],n:[424,372],kalender:[486,300],fach:[424,372],stuhl:[800,400]},
  hot:{exit:[646,166,112,192],kalender:[465,135,58,78],fach:[330,130,130,120],stuhl:[873,395,86,130]},
  cast:()=>[['n',215,360,1,1]]
});
neu('bruecke',['Mostar','An der Alten Brücke',0,100,0,0,0],{aus:'truck',teil:[430,20,410],ton:'#ffe2ba',hell:1.05,unscharf:.16},{
  sizes:[215,96,530,264],start:[560,430],
  floor:[[40,530],[60,410],[150,310],[300,245],[470,216],[640,236],[800,322],[925,430],[930,530]],
  block:[],layers:[],
  ding:[['Turm, wirft Schatten bis x 430',10,0,220,290],['Mauer, Sitzplatz',110,268,150,66],['Brückenbogen',400,84,400,130],['Steinbrüstung, dahinter Fluss',640,196,310,170]],
  mark:{hof:[884,474],laden:[470,240],licht:[540,400],turm:[250,300],fluss:[800,360],g:[262,356],v:[430,404],e:[590,420],p:[262,356]},
  hot:{hof:[900,440,90,140],laden:[470,150,96,90],licht:[560,470,150,70],turm:[120,110,200,180],fluss:[800,250,240,110]},
  cast:()=>[['g',185,336,.8,1],...(f.yDriver&&!f.blatt?[['v',335,392,1.02,1]]:[]),...(f.allein?[]:[['e',700,436,.95,-1]])]
});
neu('cafesplit',['Split','Café an der Riva',0,100,0,0,0],{aus:'quay',teil:[300,60,640],ton:'#fff2da',hell:1.03,unscharf:.16,spiegel:true},{
  sizes:[250,102,530,262],start:[660,430],
  floor:[[40,530],[70,440],[200,340],[390,270],[560,250],[720,292],[860,390],[930,530]],
  block:[[[225,392],[340,372],[360,410],[240,432]],[[440,318],[530,310],[545,338],[452,348]]],layers:[],
  ding:[['Markise',0,40,420,92],['Cafétür',180,140,76,150],['Schaukasten mit Fotos',300,150,66,96],['Zeitungsständer',88,250,58,130],['Tisch 1',228,340,128,84],['Tisch 2',442,286,100,58],['Laterne',806,84,30,330],['Kai und Dampfer',600,120,340,110]],
  mark:{kai:[880,470],staender:[176,392],kasten:[352,300],platz:[560,362],c:[420,420],y:[190,440],e:[690,470]},
  hot:{kai:[880,300,130,200],staender:[117,315,64,130],kasten:[333,198,74,100],platz:[492,315,110,70]},
  cast:()=>[...(f.offer&&!f.cafe?[['c',356,400,1,-1,2]]:[]),['y',232,408,.82,1],...(f.allein===!f.route||!f.allein?[['e',780,470,.95,-1]]:[])]
});
neu('riva1',['Split','An der Riva',0,100,0,0,0],{aus:'quay',teil:[100,0,860],ton:'#fff2da',hell:1.0,unscharf:.16},{
  sizes:[330,132,530,250],start:[560,470],
  floor:[[30,530],[40,410],[170,352],[500,330],[800,336],[920,400],[940,530]],
  block:[],layers:[],
  ding:[['1 Schaufenster mit Hüten',110,120,240,222],['Zeitungsstand',392,196,100,176],['Laterne',548,90,24,250],['2 Anlegestelle, Steg',620,186,310,146],['Palme',26,70,64,320]],
  mark:{zurueck:[60,500],stand:[446,392],laterne:[566,372],palme:[118,440],leute:[700,470],c:[330,440],e:[640,470]},
  hot:{zurueck:[50,470,90,110],stand:[442,284,110,180],laterne:[560,215,56,250],palme:[60,230,80,320],leute:[660,400,130,150]},
  cast:()=>[['c',...(f.spur?[770,430]:[235,420]),1.02,f.spur?1:-1],...(f.allein?[]:[['e',620,500,.95,-1]])]
});
neu('riva2',['Split','An der Riva',0,100,0,0,0],{aus:'quay',teil:[0,60,700],ton:'#fff2da',hell:1.0,unscharf:.16,spiegel:true},{
  sizes:[330,132,530,250],start:[560,480],
  floor:[[20,530],[40,400],[200,340],[480,330],[780,338],[920,390],[940,530]],
  block:[],layers:[],
  ding:[['Bank',50,290,150,84],['3 Schuhputzer mit Stuhl',250,220,150,150],['Anschlagsäule',470,140,84,214],['4 Kirchentür mit Stufen',640,84,230,264]],
  mark:{zurueck:[60,500],bank:[126,420],saeule:[512,392],weiter:[640,440],tuer:[756,376],c:[420,400],e:[590,470]},
  hot:{zurueck:[50,470,90,110],bank:[125,332,150,90],saeule:[512,247,90,220],weiter:[660,440,130,120],tuer:[755,216,190,264]},
  cast:()=>[['c',...(f.spur>2?[700,392]:[325,380]),1.02,f.spur>2?1:-1,f.spur>2?0:2],...(f.allein?[]:[['e',620,500,.95,-1]])]
});
neu('grabung',['Crveno jezero','Grabung, Sommer 1937',0,100,0,0,0],{aus:'ruin',ton:'#ffe2a8',hell:1.12},{
  sizes:[105,36,530,235],start:[470,398],
  floor:[[30,348],[109,327],[190,290],[218,282],[330,262],[414,220],[557,196],[640,165],[701,142],[715,115],[744,101],[753,112],[735,130],[734,142],[643,218],[634,240],[741,291],[833,331],[799,380],[685,455],[539,528],[30,528]],
  block:[[[34,392],[244,328],[420,384],[420,410],[300,484],[208,514],[150,530],[30,530]],[[686,324],[764,324],[762,350],[690,353]]],
  layers:[
   [350,[[690,304],[703,303],[705,291],[712,289],[721,304],[744,303],[751,295],[751,311],[759,316],[755,332],[749,348],[735,351],[711,350],[699,344],[694,328]]],
   [500,[[962,316],[901,337],[855,349],[827,353],[803,357],[787,356],[766,372],[772,388],[768,404],[778,416],[752,434],[717,447],[693,452],[664,480],[640,520],[600,540],[960,540]]]],
  ding:[['Schnitt mit Schnüren',120,420,190,90],['Zelt und Tisch',60,150,150,110],['Korb mit Huhn',690,290,70,60]],
  mark:{saeule:[290,302],winde:[794,326],korb:[664,356],fries:[520,222],zelt:[168,312],schnitt:[444,414],e:[506,402]},
  hot:{saeule:[278,205,84,132],winde:[816,190,172,140],korb:[724,320,80,68],fries:[506,134,112,64],zelt:[128,192,168,134],schnitt:[228,420,350,160]},
  cast:()=>[['e',590,356,.95,-1]]
});
neu('tischhof',['Am Zavelim','Erster Hof, der gedeckte Tisch',0,100,0,0,0],{aus:'kitchen',teil:[0,0,960],ton:'#8fa3dc',hell:0.9,unscharf:.16,spiegel:true},{
  sizes:[314,158,530,268],start:[620,400],
  floor:[[20,530],[25,440],[90,432],[212,402],[226,420],[352,440],[432,453],[552,386],[553,324],[600,317],[646,322],[662,346],[690,369],[888,377],[950,388],[950,530]],
  block:[],layers:[],
  ding:[['Tisch, vier Teller',238,267,302,174],['Fenster',206,110,96,128],['Haustür',547,129,87,185],['Relief über dem Herd',742,111,89,56],['Herd, kalt',683,191,205,170],['Truhe mit Decke',29,295,181,123]],
  mark:{teller:[340,456],kerze:[240,428],fenster:[226,430],truhe:[176,426],herd:[770,394],relief:[758,388],haken:[574,330],pflock:[630,336],tuer:[592,328],e:[826,436]},
  hot:{teller:[386,286,170,52],kerze:[262,348,76,56],fenster:[254,174,110,146],truhe:[120,357,184,126],herd:[786,296,190,146],relief:[787,139,104,72],haken:[491,167,44,56],pflock:[665,309,38,58],tuer:[590,222,100,188]},
  cast:()=>[['e',900,430,.95,-1]]
});
neu('pferdehof',['Am Zavelim','Zweiter Hof, die Stube',0,100,0,0,0],{aus:'kitchen',teil:[109,0,549],ton:'#c2c9b0',hell:.95,unscharf:.16,spiegel:true},{
  sizes:[308,152,530,264],start:[452,440],
  floor:[[12,530],[20,448],[92,430],[228,388],[236,358],[300,336],[404,313],[560,316],[568,394],[802,398],[815,440],[905,444],[945,460],[950,530]],
  block:[],layers:[],
  ding:[['Haustür, Korporal',430,137,78,171],['Relief im Türsturz',406,107,122,30],['Verhängtes Fenster',182,84,111,163],['Krippe und Stroh',816,230,137,197],['Tischbank',25,307,197,110]],
  mark:{pferd:[530,404],fenster:[264,356],krippe:[800,452],bank:[150,432],relief:[446,334],pflock:[522,338],tuer:[540,332],q:[590,478],e:[408,432]},
  hot:{pferd:[690,280,250,190],fenster:[237,166,116,168],krippe:[884,330,136,200],bank:[123,362,200,114],relief:[467,122,126,46],pflock:[553,299,38,58],tuer:[469,228,92,168]},
  cast:()=>[['q',662,462,.72,-1],['e',340,408,.95,1]]
});
neu('grenzhof',['Über Imotski','Dritter Hof, der Grenzstein',0,100,0,0,0],{aus:'ruin',teil:[7,30,560],ton:'#c79cb4',hell:.88,unscharf:.16,spiegel:true},{
  sizes:[240,112,530,262],start:[330,430],
  floor:[[40,530],[70,420],[190,325],[350,262],[620,250],[790,300],[900,400],[930,530]],
  block:[[[440,352],[545,346],[560,384],[446,392]]],layers:[],
  ding:[['Grenzstein mit Mulde',438,212,118,176],['Mauerreste ohne Dach',90,130,330,170],['Türloch',250,150,74,130],['Weg zum See',640,170,150,90],['Horizont, hier der Feuerschein',620,90,300,60]],
  mark:{stein:[500,420],mauer:[215,360],tuer:[300,330],horizont:[780,335],weg:[715,310],pflock:[372,300],e:[590,440]},
  hot:{stein:[497,300,118,176],mauer:[160,215,140,150],tuer:[287,215,74,130],horizont:[790,112,240,60],weg:[715,220,150,90],pflock:[366,258,34,46]},
  cast:()=>[['e',670,420,.95,-1]]
});
/* Gavans Höfe. Jakov ist innen. Was die Hand draußen tut, hört man nur. */
neu('vorhof',['Crveno jezero','Gavans Vorhof',0,100,0,0,0],{aus:'lake',teil:[480,0,480],ton:'#9fb0dc',hell:.85,unscharf:.16,spiegel:true},{
  sizes:[250,120,530,262],start:[262,372],
  floor:[[60,530],[110,390],[255,295],[420,252],[600,252],[760,312],[885,425],[930,530]],
  block:[],layers:[],
  ding:[['Felstür nach außen',90,110,130,240],['Lichtschlitz',238,90,30,120],['Relief an der Rückwand',455,96,110,80],['Innere Tür mit Mulde',690,90,130,220],['Klopfstein',600,200,52,60]],
  mark:{tor:[196,356],schlitz:[290,312],relief:[510,272],stein:[574,300],tuer:[742,330]},
  hot:{tor:[155,230,130,240],schlitz:[253,150,54,130],relief:[510,136,118,88],stein:[626,230,70,80],tuer:[755,200,130,220]},
  cast:()=>[]
});
neu('sommerhof',['Crveno jezero','Gavans Sommerhof',0,100,0,0,0],{aus:'lab',teil:[120,0,620],ton:'#ffd9a0',hell:.8,unscharf:.16,spiegel:true},{
  sizes:[246,118,530,262],start:[240,420],
  floor:[[60,530],[100,400],[240,300],[400,250],[600,250],[770,304],[890,415],[930,530]],
  block:[[[350,382],[420,340],[590,340],[660,382],[590,424],[420,424]]],layers:[],
  ding:[['Steintisch, sieben Mulden',345,300,320,126],['Lichtschlitz',464,60,30,110],['Durchgang vorher',120,120,100,210],['Durchgang weiter',770,110,110,220],['Relief, drei Zeichen',300,110,96,72]],
  mark:{zurueck:[216,346],schlitz:[490,286],relief:[372,286],tisch:[330,440],weiter:[778,336]},
  hot:{zurueck:[170,225,100,210],schlitz:[479,115,56,120],relief:[348,146,104,80],tisch:[505,363,320,126],weiter:[825,220,110,220]},
  cast:()=>[]
});
neu('winterhof',['Crveno jezero','Gavans Winterhof',0,100,0,0,0],{aus:'court',teil:[420,110,540],ton:'#86b4dc',hell:.85,unscharf:.16,spiegel:true},{
  sizes:[250,120,530,262],start:[252,430],
  floor:[[60,530],[100,410],[240,310],[400,256],[590,252],[770,308],[890,420],[930,530]],
  block:[[[520,256],[560,256],[540,390],[471,390]],[[455,434],[534,434],[520,528],[420,528]]],layers:[],
  ding:[['Schieber, Stern',210,150,90,150],['Wasserrinne',400,256,170,274],['Steg',430,390,110,44],['Rad draußen, hinter Gitter',620,120,96,110],['Durchgang weiter',780,110,110,220],['Relief unter Kalk',430,96,96,72]],
  mark:{schieber:[280,336],rad:[668,292],relief:[462,284],rinne:[400,450],weiter:[780,344]},
  hot:{schieber:[255,225,90,150],rad:[668,175,100,114],relief:[478,132,104,80],rinne:[486,455,140,90],weiter:[835,220,110,220]},
  cast:()=>[]
});
/* Die Backstube bei offener Tür. Das Bild dazu heißt keller-offen, siehe ansicht(). */
rooms.backstube=['Unter dem Hühnerstall','Eine alte Backstube',0,100,0,0,0];
ersatz['keller-offen']={aus:'kitchen',teil:[440,0,520],ton:'#b9a6a8',hell:1.02,unscharf:.16};
world.backstube={
  sizes:[286,140,530,262],start:[790,446],
  floor:[[80,530],[120,452],[395,410],[425,300],[640,288],[760,400],[900,440],[930,530]],
  block:[],layers:[],
  ding:[['Backofen',60,130,320,300],['Gang, verschüttet',384,250,44,130],['Schutt, alter Eingang',440,110,210,180],['Steintür, offen',752,120,140,280],['Decken und Koffer',560,440,180,80]],
  mark:{ofen:[330,446],gang:[440,400],tuer:[806,430]},
  hot:{ofen:[225,198,300,136],gang:[406,315,56,140],tuer:[822,260,140,280]},
  cast:()=>[['s',150,506,.94,1],['i',300,490,.92,-1],['w',...(f.stuetze?[624,452]:[500,372]),.98,1],['x',f.stuetze?520:596,366,.93,1],['k',...(f.stuetze?[700,486]:[676,496]),.96,1,f.stuetze?0:2]]
};
ersatz.schacht={aus:'lake',teil:[330,0,560],ton:'#9fb0dc',hell:.9,unscharf:.16};ersatz.korb={};ersatz['winterhof-wasser']={};
/* Andere Zustände derselben Räume. Der Keller hat keinen Weg, dort sitzt David. */
ersatz['tischhof-abend']={aus:'kitchen',teil:[0,0,960],ton:'#ffa86a',hell:1.08,unscharf:.16,spiegel:true};ersatz['tischhof-decke']={};ersatz['grenzhof-schein']={};
ersatz.keller={aus:'kitchen',teil:[440,0,520],ton:'#9a7666',hell:0.8,unscharf:.16};
