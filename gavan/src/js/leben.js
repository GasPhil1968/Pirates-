/* Bewegung in den gemalten Räumen. Jede Ebene ist ein Ausschnitt des Gemäldes selbst,
   der weich ausläuft und genau über seiner eigenen Stelle liegt. In Ruhe sieht man ihn
   nicht. Bewegt werden nur Lage, Drehung und Deckkraft, alles in leben.css.
   Abschalten: Einstellungen, „Atmosphäre und Animationen“. Ein neuer Raum braucht hier
   nur eine neue Zeile, ein neu gemaltes Bild mit anderem Aufbau eine geänderte.

   [Art, links, oben, Breite, Höhe, {Vorgaben}] auf der Bühne von 960 × 540
   ast      wiegt sich um einen Punkt    a Grad · um 'x% y%' · t Sekunden
   pendel   hängt und schwingt           a Grad · t
   tuch     Vorhang, oben fest           a Grad · t
   schatten Laubschatten am Boden        d Weg in Bühnenpunkten · t
   zug      Wolken und Rauch ziehen      d Weg · h Steigung · t
   wasser   Fläche hebt und senkt sich   d Weg · t
   rinnt    fallendes Wasser             d Weg · t
   boot     schaukelt                    a Grad · d Hub · t
   licht    hellt auf und verblasst      k Helligkeit · von · bis Deckkraft · t
   lampe    wie licht, aber unruhig
   haupt    ein Kopf im Publikum, meist still   a Grad · t
   rand: 'o' oval (üblich) · 'e' eckig mit weichem Saum · 'h' hängt: oben fest */
const leben={
 museum:[
  ['licht',800,128,90,64,{k:1.5,von:.1,bis:.7,t:7}],
  ['licht',128,62,90,150,{k:1.35,bis:.6,t:14.4,rand:'e'}]],
 saal:[
  ['lampe',556,122,60,52,{k:1.35,von:.05,bis:.5,t:5.5}],
  ['licht',800,128,90,64,{k:1.5,von:.1,bis:.7,t:7}],
  ['licht',128,62,90,150,{k:1.35,bis:.6,t:14.4,rand:'e'}],
  ['haupt',550,400,43,52,{a:2.2,t:17}],
  ['haupt',666,389,39,49,{a:-1.8,t:23}],
  ['haupt',636,332,32,50,{a:2,t:19}],
  ['haupt',535,342,45,43,{a:-2,t:29}],
  ['haupt',410,265,26,30,{a:2.4,t:21}],
  ['haupt',762,386,48,52,{a:1.8,t:27}],
  ['haupt',435,394,40,51,{a:-2.2,t:25}],
  ['haupt',675,295,28,35,{a:2.2,t:31}],
  ['haupt',876,360,44,50,{a:1.2,t:37}]],
 kontor:[
  ['licht',186,340,500,140,{k:1.3,bis:.7,t:15}],
  ['licht',118,30,136,270,{k:1.25,bis:.6,t:15,rand:'e'}],
  ['zug',790,256,34,38,{d:2,h:-4,t:3.6}],
  ['lampe',116,324,46,62,{k:1.35,von:.05,bis:.7,t:2.1}],
  ['lampe',730,216,110,104,{k:1.3,von:.15,bis:.6,t:5}]],
 'kontor-leer':[
  ['licht',186,340,500,140,{k:1.3,bis:.7,t:15}],
  ['licht',118,30,136,270,{k:1.25,bis:.6,t:15,rand:'e'}]],
 tabak:[
  ['pendel',300,4,46,106,{a:1.1,t:5.2}],
  ['pendel',340,34,38,98,{a:1.3,t:4.5}],
  ['pendel',372,46,32,86,{a:1.4,t:4}],
  ['pendel',876,22,44,116,{a:1.1,t:4.8}],
  ['pendel',914,8,44,122,{a:1,t:5.4}],
  ['lampe',286,216,110,120,{k:1.25,von:.15,bis:.6,t:4.6}],
  ['licht',470,360,290,130,{k:1.28,bis:.7,t:13}],
  ['licht',584,80,120,200,{k:1.2,bis:.6,t:13,rand:'e'}]],
 bruecke:[
  ['zug',560,-8,300,90,{d:14,t:54}],
  ['wasser',700,296,270,90,{d:2,t:4.6}],
  ['ast',820,120,150,180,{a:.6,um:'50% 100%',t:6.8}],
  ['ast',440,186,130,64,{a:.7,um:'50% 100%',t:6.1}],
  ['ast',334,138,70,44,{a:1,um:'50% 100%',t:5.6}],
  ['licht',380,290,320,200,{k:1.22,von:.05,bis:.6,t:14}]],
 cafesplit:[
  ['tuch',574,40,190,126,{a:.5,t:5.6}],
  ['ast',424,112,76,80,{a:1.2,um:'50% 100%',t:5.4}],
  ['ast',10,304,76,66,{a:1.2,um:'50% 100%',t:5.9}],
  ['ast',288,264,52,44,{a:1.3,um:'50% 100%',t:5.1}],
  ['wasser',640,220,320,110,{d:2,t:4.5}],
  ['boot',690,110,186,140,{a:.35,d:.8,t:6.4}],
  ['licht',300,330,460,180,{k:1.15,bis:.5,t:16}]],
 riva1:[
  ['ast',-10,-20,220,190,{a:1.1,um:'34% 40%',t:5.9}],
  ['ast',462,160,60,60,{a:1.2,um:'50% 100%',t:5.3}],
  ['ast',520,198,40,46,{a:1.1,um:'50% 100%',t:6.1}],
  ['wasser',620,268,340,56,{d:1.8,t:4.6}],
  ['boot',874,190,76,86,{a:.8,d:1,t:5.2}],
  ['pendel',412,222,80,34,{a:1,t:3.9}],
  ['licht',140,166,190,160,{k:1.2,bis:.5,t:12,rand:'e'}]],
 riva2:[
  ['wasser',0,234,420,62,{d:1.8,t:4.7}],
  ['ast',544,108,56,70,{a:1.2,um:'50% 100%',t:5.5}],
  ['ast',376,198,46,40,{a:1,um:'50% 100%',t:6}],
  ['ast',418,186,80,50,{a:1,um:'50% 100%',t:5.2}],
  ['boot',300,206,76,46,{a:.9,d:.7,t:4.8}],
  ['licht',230,380,560,150,{k:1.12,bis:.5,t:16}]],
 grenzhof:[
  ['zug',430,0,360,110,{d:14,t:58}],
  ['ast',874,246,84,120,{a:.7,um:'50% 100%',t:6.6}],
  ['ast',884,336,76,74,{a:.8,um:'50% 100%',t:5.7}],
  ['ast',422,186,48,50,{a:1,um:'50% 100%',t:6.1}],
  ['ast',0,380,140,160,{a:.6,um:'40% 100%',t:6.9}],
  ['ast',184,74,34,48,{a:1.5,um:'50% 100%',t:5.2}],
  ['wasser',646,276,170,42,{d:1.6,t:4.8}]],
 vorhof:[
  ['licht',250,90,260,180,{k:1.25,von:.05,bis:.6,t:13}],
  ['licht',320,286,450,64,{k:1.3,bis:.7,t:13}]],
 sommerhof:[
  ['licht',420,50,130,210,{k:1.25,von:.05,bis:.6,t:12}],
  ['licht',118,136,96,210,{k:1.15,bis:.6,t:14,rand:'e'}],
  ['licht',110,300,240,140,{k:1.18,bis:.6,t:14}]],
 winterhof:[
  ['licht',530,252,200,84,{k:1.35,bis:.7,t:12}],
  ['licht',618,114,104,124,{k:1.15,bis:.6,t:12,rand:'e'}]],
 keller:[
  ['lampe',590,340,180,130,{k:1.35,von:.1,bis:.8,t:1.9}],
  ['lampe',664,376,30,40,{k:1.5,von:.1,bis:.9,t:1.1}]],
 'keller-offen-aus':[
  ['licht',770,116,140,270,{k:1.18,bis:.6,t:12,rand:'e'}],
  ['licht',520,370,360,110,{k:1.25,bis:.6,t:12}]],
 tischhof:[
  ['licht',300,120,230,190,{k:1.3,von:.05,bis:.6,t:13}],
  ['licht',180,330,420,190,{k:1.3,bis:.6,t:13}]],
 'tischhof-abend':[
  ['licht',330,300,500,230,{k:1.25,von:.05,bis:.7,t:12}],
  ['licht',690,96,150,100,{k:1.25,von:.05,bis:.7,t:12}]],
 'tischhof-decke':[
  ['tuch',200,92,122,184,{a:.5,t:8.4}]],
 pferdehof:[
  ['tuch',176,80,122,168,{a:.5,t:7.8}],
  ['licht',290,140,110,170,{k:1.35,von:.05,bis:.7,t:11}],
  ['licht',210,300,330,130,{k:1.3,bis:.65,t:11}]],
 archive:[
  ['licht',330,196,250,78,{k:1.45,bis:.75,t:14.4}],
  ['licht',30,270,130,170,{k:1.35,bis:.6,t:14.4}],
  ['lampe',820,30,110,190,{k:1.3,von:.1,bis:.6,t:5}]],
 court:[
  ['zug',430,-8,190,44,{d:12,t:44}],
  ['ast',-10,-10,270,200,{a:.9,um:'0% 60%',t:7.3}],
  ['ast',170,-14,250,130,{a:1.1,um:'10% 0%',t:6.1}],
  ['ast',400,-20,250,70,{a:.9,um:'0% 0%',t:5.4}],
  ['ast',72,150,240,130,{a:.8,um:'50% 100%',t:6.6}],
  ['ast',300,126,118,104,{a:1,um:'50% 100%',t:5.8}],
  ['ast',400,122,96,86,{a:1,um:'50% 100%',t:6.4}],
  ['ast',866,14,68,170,{a:.7,um:'50% 100%',t:8.2}],
  ['ast',640,64,64,120,{a:.7,um:'50% 100%',t:7.6}],
  ['rinnt',660,190,52,80,{d:9,t:.9}],
  ['rinnt',752,190,58,80,{d:9,t:1.05}],
  ['rinnt',858,246,68,58,{d:8,t:.72}],
  ['wasser',588,236,250,58,{d:2.4,t:4.3}]],
 lab:[
  ['pendel',640,24,54,64,{a:.8,t:5.2}],
  ['tuch',440,40,110,160,{a:.35,t:9}],
  ['tuch',176,300,76,108,{a:.5,t:7.4}],
  ['licht',130,220,470,130,{k:1.35,bis:.7,t:17}],
  ['licht',40,350,480,190,{k:1.3,bis:.6,t:17}],
  ['lampe',762,190,110,110,{k:1.25,von:.15,bis:.7,t:4}]],
 cafe:[
  ['pendel',142,14,60,134,{a:1.3,t:4.8}],
  ['tuch',-6,-4,60,350,{a:.8,t:7.9}],
  ['tuch',212,18,36,196,{a:.7,t:6.7}],
  ['tuch',338,34,42,136,{a:.8,t:6.1}],
  ['tuch',566,34,42,130,{a:.8,t:7.1}],
  ['ast',40,40,56,110,{a:1.6,um:'20% 0%',t:5.2}],
  ['ast',246,24,66,80,{a:1.4,um:'60% 0%',t:5.9}],
  ['licht',800,50,130,190,{k:1.35,bis:.75,t:15}],
  ['licht',160,300,190,150,{k:1.35,bis:.7,t:15}]],
 bazaar:[
  ['ast',-10,-14,150,150,{a:1.3,um:'20% 0%',t:5.7}],
  ['ast',196,-14,190,60,{a:1.1,um:'50% 0%',t:5.1}],
  ['ast',340,-14,130,52,{a:1.1,um:'60% 0%',t:6.3}],
  ['ast',268,52,80,82,{a:1.2,um:'50% 100%',t:6.9}],
  ['pendel',56,8,90,176,{a:.8,t:5.3}],
  ['pendel',142,46,52,106,{a:1.2,t:4.3}],
  ['pendel',192,62,36,74,{a:1.5,t:3.7}],
  ['schatten',96,100,150,170,{d:3,t:5.7}],
  ['schatten',10,350,260,180,{d:4,t:6.3}],
  ['licht',640,6,190,250,{k:1.3,von:.05,bis:.7,t:8.5}],
  ['licht',800,0,160,300,{k:1.3,von:.05,bis:.65,t:10.5}]],
 studio:[
  ['tuch',200,176,82,170,{a:.5,t:8.1}],
  ['tuch',372,48,82,106,{a:.5,t:9.3}],
  ['tuch',508,48,86,106,{a:.5,t:8.7}],
  ['pendel',738,112,34,66,{a:1.5,t:3.9}],
  ['pendel',771,112,36,78,{a:1.3,t:4.4}],
  ['pendel',806,114,38,88,{a:1.4,t:3.6}],
  ['pendel',845,116,40,96,{a:1.2,t:4.7}],
  ['pendel',886,116,48,102,{a:1.2,t:4.1}],
  ['licht',90,190,340,250,{k:1.35,bis:.65,t:16}],
  ['wasser',712,212,200,96,{d:1.2,t:3.6}],
  ['lampe',780,60,120,60,{k:1.25,von:.1,bis:.7,t:3.1}]],
 print:[
  ['pendel',440,0,66,68,{a:1,t:5.6}],
  ['licht',10,-6,250,180,{k:1.35,von:.05,bis:.8,t:11}],
  ['licht',800,130,150,70,{k:1.45,von:.05,bis:.7,t:6}],
  ['licht',360,60,190,100,{k:1.35,von:.05,bis:.6,t:7.5}],
  ['lampe',560,120,90,70,{k:1.25,von:.1,bis:.7,t:3.3}]],
 post:[
  ['pendel',448,-4,68,88,{a:.7,t:6.4}],
  ['pendel',506,56,40,50,{a:.8,t:5.3}],
  ['licht',60,10,150,130,{k:1.6,von:.05,bis:.75,t:5.5}],
  ['licht',64,150,140,90,{k:1.45,von:.1,bis:.7,t:7.5}],
  ['ast',484,144,38,46,{a:1.1,um:'50% 100%',t:6}],
  ['ast',570,144,38,46,{a:1.1,um:'50% 100%',t:6.8}],
  ['lampe',560,180,130,350,{k:1.22,von:.1,bis:.6,t:4.6}]],
 station:[
  ['zug',460,2,260,62,{d:16,t:52}],
  ['zug',796,-6,190,112,{d:14,h:-6,t:9}],
  ['wasser',290,170,260,190,{d:1.6,t:5.2}],
  ['wasser',820,380,140,150,{d:1.6,t:4.4}],
  ['ast',274,178,48,58,{a:1,um:'50% 100%',t:5.9}],
  ['lampe',120,150,120,140,{k:1.2,von:.1,bis:.6,t:3.7}],
  ['licht',470,84,240,80,{k:1.4,von:.05,bis:.6,t:8}]],
 truck:[
  ['zug',250,-8,300,50,{d:16,t:50}],
  ['zug',620,-8,300,44,{d:16,t:58}],
  ['ast',208,-10,150,86,{a:.9,um:'50% 100%',t:6.4}],
  ['pendel',56,84,62,136,{a:1.4,t:4.1}],
  ['pendel',96,222,58,96,{a:1,t:3.6}],
  ['wasser',480,120,250,72,{d:2.2,t:4.7}],
  ['wasser',880,118,90,120,{d:2,t:4.1}],
  ['ast',560,56,140,70,{a:.5,um:'50% 100%',t:7.4}]],
 quay:[
  ['zug',320,-8,240,54,{d:16,t:46}],
  ['zug',640,-8,240,60,{d:16,t:53}],
  ['ast',-10,-14,130,170,{a:1,um:'0% 0%',t:5.8}],
  ['ast',120,-14,140,104,{a:1.1,um:'60% 0%',t:5.1}],
  ['ast',34,222,72,64,{a:1.2,um:'50% 100%',t:5.4}],
  ['ast',-6,340,120,90,{a:1.1,um:'50% 100%',t:6.1}],
  ['pendel',116,90,86,72,{a:1.6,t:3.9}],
  ['ast',262,30,80,66,{a:1.2,um:'50% 100%',t:5.6}],
  ['ast',680,-20,220,130,{a:1.2,um:'96% 10%',t:6.7}],
  ['ast',840,-10,130,130,{a:1.1,um:'70% 0%',t:5.9}],
  ['wasser',400,140,330,64,{d:2.2,t:4.6}],
  ['wasser',740,146,190,96,{d:2.4,t:5.1}],
  ['boot',424,136,90,50,{a:1.1,d:1.4,t:4.2}],
  ['boot',588,140,156,100,{a:.9,d:1.8,t:5.1}],
  ['schatten',520,320,360,120,{d:4,t:6.7}],
  ['schatten',690,430,280,120,{d:4,t:5.9}]],
 inn:[
  ['ast',36,8,100,130,{a:1.4,um:'20% 0%',t:5.6}],
  ['wasser',36,130,140,76,{d:1.8,t:4.4}],
  ['ast',-14,336,96,140,{a:1.2,um:'30% 100%',t:5.9}],
  ['schatten',40,320,220,120,{d:4,t:5.6}],
  ['licht',240,60,130,130,{k:1.35,bis:.6,t:16}],
  ['licht',560,60,170,150,{k:1.25,bis:.6,t:12}],
  ['ast',566,106,26,36,{a:1.3,um:'50% 100%',t:4.9}]],
 kitchen:[
  ['pendel',270,14,30,88,{a:1.5,t:4.4}],
  ['pendel',298,14,30,76,{a:1.8,t:3.8}],
  ['boot',726,86,60,52,{a:.5,d:.5,t:1.1}],
  ['lampe',400,250,300,170,{k:1.35,von:.05,bis:.6,t:2.3}],
  ['lampe',680,80,180,130,{k:1.3,von:.05,bis:.6,t:1.9}],
  ['licht',80,330,170,190,{k:1.35,bis:.55,t:16}]],
 bank:[
  ['lampe',390,66,180,210,{k:1.18,von:.05,bis:.55,t:4.4}],
  ['licht',58,190,50,54,{k:1.5,von:.05,bis:.7,t:6.5}]],
 'kitchen-morgen':[
  ['pendel',270,14,30,88,{a:.8,t:5.4}],
  ['pendel',298,14,30,76,{a:.9,t:4.9}]],
 grabung:[
  ['ast',90,-16,180,120,{a:1.3,um:'10% 20%',t:5.5}],
  ['ast',200,-16,190,100,{a:1.1,um:'30% 0%',t:6.2}],
  ['wasser',300,100,120,32,{d:1.4,t:4.8}],
  ['wasser',880,172,76,46,{d:1.6,t:4.3}],
  ['ast',760,326,210,90,{a:.7,um:'50% 100%',t:6.6}],
  ['ast',524,62,82,46,{a:1,um:'50% 100%',t:5.7}],
  ['boot',698,286,56,24,{a:1.2,d:.5,t:2.6}]],
 ruin:[
  ['zug',330,-8,310,56,{d:16,t:48}],
  ['zug',620,-8,350,60,{d:16,t:55}],
  ['ast',90,-16,180,120,{a:1.5,um:'10% 20%',t:5.5}],
  ['ast',200,-16,190,100,{a:1.3,um:'30% 0%',t:6.2}],
  ['schatten',-20,310,400,120,{d:5,t:5.5}],
  ['schatten',-20,400,340,150,{d:5,t:6.2}],
  ['schatten',470,370,330,170,{d:5,t:5.9}],
  ['wasser',292,92,130,42,{d:1.6,t:4.8}],
  ['wasser',876,160,100,72,{d:1.8,t:4.3}],
  ['ast',760,326,210,130,{a:.8,um:'50% 100%',t:6.6}],
  ['ast',524,62,82,46,{a:1,um:'50% 100%',t:5.7}],
  ['ast',724,76,86,56,{a:1,um:'50% 100%',t:6.3}]],
 lake:[
  ['zug',90,-8,340,48,{d:16,t:50}],
  ['zug',380,-8,280,40,{d:16,t:58}],
  ['wasser',96,152,330,128,{d:1.8,t:5.4}],
  ['ast',840,344,120,110,{a:1.2,um:'50% 100%',t:5.8}],
  ['ast',736,408,90,80,{a:1.6,um:'50% 100%',t:4.9}],
  ['ast',556,126,80,40,{a:1,um:'50% 100%',t:6.1}],
  ['ast',660,474,110,70,{a:1.1,um:'50% 100%',t:5.3}],
  ['ast',124,426,70,70,{a:1.4,um:'50% 100%',t:4.7}]],
 schacht:[
  ['zug',560,-8,380,90,{d:12,t:61}],
  ['ast',216,20,64,62,{a:1,um:'50% 100%',t:6.3}],
  ['ast',230,310,76,60,{a:1.1,um:'50% 100%',t:5.5}],
  ['ast',0,330,150,90,{a:.8,um:'40% 100%',t:6.9}],
  ['ast',500,114,70,30,{a:1.1,um:'50% 100%',t:5.8}],
  ['wasser',516,486,444,54,{d:1.4,t:11}]],
 prologue:[
  ['zug',420,-8,280,80,{d:18,t:40}],
  ['zug',660,-8,310,70,{d:18,t:47}],
  ['ast',252,-14,170,130,{a:3,um:'0% 60%',t:3.7}],
  ['ast',-10,190,120,130,{a:1,um:'60% 20%',t:4.9}],
  ['wasser',500,290,400,150,{d:1.8,t:5.4}],
  ['ast',446,448,210,96,{a:1,um:'50% 100%',t:4.6}],
  ['ast',712,404,92,54,{a:1.3,um:'50% 100%',t:4.1}]],
 vision:[
  ['pendel',130,-20,110,480,{a:.35,t:6.8}],
  ['wasser',80,290,400,130,{d:1.6,t:5.4}]],
 rail:[
  ['zug',420,-6,330,86,{d:18,t:44}],
  ['zug',330,130,290,60,{d:26,h:-3,t:5.2}],
  ['ast',90,-14,260,130,{a:.8,um:'0% 50%',t:5.6}],
  ['wasser',480,400,330,130,{d:2.4,t:3.8}]]
};
leben['grenzhof-schein']=[...leben.grenzhof,['zug',764,76,170,110,{d:6,h:-4,t:12}],['lampe',690,166,170,40,{k:1.45,von:.2,bis:.9,t:1.7}]];leben['kitchen-offen']=leben['kitchen-morgen'];leben['bank-ester']=leben.bank;
/* Je leerer der Saal, desto weniger Köpfe. Wer gegangen ist, nickt nicht mehr. */
{const licht=leben.saal.filter(e=>e[0]!=='haupt');
leben['saal-halb']=[...licht,['haupt',550,400,43,52,{a:2.2,t:17}],['haupt',666,389,39,49,{a:-1.8,t:23}],['haupt',410,265,26,30,{a:2.4,t:21}],['haupt',457,302,28,34,{a:-2,t:29}],['haupt',636,332,32,50,{a:2,t:19}],['haupt',315,390,43,52,{a:1.8,t:31}]];
leben['saal-leer']=[...licht,['haupt',410,265,26,30,{a:2.4,t:21}],['haupt',550,400,43,52,{a:2.2,t:17}],['haupt',636,332,32,50,{a:2,t:23}]]}
/* Der stehende Brunnen: derselbe Garten, aber kein fallendes Wasser und keine Wellen. */
leben['court-still']=leben.court.filter(([art])=>art!=='rinnt'&&art!=='wasser');
/* Ein Ausschnitt x, y, b, h aus einem Bild von B × H als Hintergrund eines Elements derselben Größe. */
const ausschnitt=(B,H,x,y,b,h)=>`background-size:${B/b*100}% ${H/h*100}%;background-position:${x/(B-b)*100}% ${y/(H-h)*100}%;`;
/* Legt die bewegten Ausschnitte auf das Gemälde k. Ein Platzhalter bekommt sie nur,
   wenn er das ganze Vorbild zeigt, ein Bild ohne Eintrag gar nicht. */
function belebe(k){
 const flaeche=$('painting'),v=vertreter(k);
 flaeche.innerHTML=v?.teil?'':(leben[k]||[]).map(([art,x,y,b,h,o={}],i)=>{
  // Was über den Bildrand ragt, wird dort abgeschnitten: Der Hintergrund kennt nur die Bühne.
  const l=Math.max(0,x),t=Math.max(0,y),r=Math.min(960,x+b),u=Math.min(540,y+h),w=r-l,g=u-t;
  const teile=art==='zug'||art==='rinnt'?2:1,dauer=o.t||6;
  let st=`left:${pcX(l)}%;top:${pcY(t)}%;width:${pcX(w)}%;height:${pcY(g)}%;${ausschnitt(960,540,l,t,w,g)}--t:${dauer}s;`;
  if(o.a)st+=`--a:${o.a}deg;`;if(o.d)st+=`--d:${o.d/9.6}cqw;`;if(o.h)st+=`--h:${o.h/9.6}cqw;`;
  if(o.um){const [p,q]=o.um.split(' ').map(parseFloat);st+=`transform-origin:${(x+b*p/100-l)/w*100}% ${(y+h*q/100-t)/g*100}%;`}
  if(o.k)st+=`--k:${o.k};--von:${o.von||0};--bis:${o.bis||.6};`;
  // Der Saum folgt dem ungekürzten Rahmen, sonst liefe ein Ast am Bildrand aus.
  st+=`--mx:${(x+b/2-l)/w*100}%;--my:${(y+h/2-t)/g*100}%;--rx:${b/2/w*100}%;--ry:${h/2/g*100}%;`;
  const rand=o.rand||(art==='pendel'||art==='tuch'?'h':'o');
  return Array.from({length:teile},(_,n)=>`<i class="lb lb-${art} rand-${rand}" style="${st}animation-delay:${-(i*1.7+dauer*n/teile).toFixed(2)}s"></i>`).join('')
 }).join('');
 clearTimeout(probe);if(flaeche.firstChild&&settings.motion)probe=setTimeout(messen,1500)
}
/* Tempo hat Vorrang. Kurz nach jedem Raumwechsel zählt messen() vierzig Bilder. Schafft
   das Gerät zweimal keine dreißig in der Sekunde, bleiben die Gemälde bis zum nächsten
   Laden still. Figuren, Regen und Lampen aus atmosphaere.js laufen weiter. */
let probe,zaeh=0;
function messen(){
 if(document.hidden||stage.dataset.sparsam)return;
 let n=0,start=0;const wo=$('painting').firstChild;
 requestAnimationFrame(function takt(t){
  if($('painting').firstChild!==wo||document.hidden)return;
  start||=t;if(n++<40)return requestAnimationFrame(takt);
  zaeh=(t-start)/40>33?zaeh+1:0;if(zaeh>1)stage.dataset.sparsam='true'
 })
}
