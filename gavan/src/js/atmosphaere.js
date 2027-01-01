/* Each visit creates one scene-local tree. Motion is CSS-only, with no global
   animation loop, timers, handlers, or asynchronous resource loads. */
(function () {
  'use strict';
  window.atmosphere = function atmosphere(id) {
    const layer = document.getElementById('atmo');
    if (!layer) return;
    layer.setAttribute('aria-hidden', 'true');
    const air = document.createDocumentFragment();
    let seed = 975341;
    function between(lo, hi) {
      seed = (seed * 16807) % 2147483647;
      return +(lo + (hi - lo) * seed / 2147483647).toFixed(3);
    }
    const p = x => (+x.toFixed(3)) + '%';
    function add(name, x, y, w, h, seconds, extra, parent = air, phase) {
      const node = document.createElement('span');
      node.className = 'av av-' + name;
      const style = node.style;
      Object.assign(style, {left:p(x),top:p(y),width:p(w),height:p(h)}, extra);
      if (seconds) {
        style.setProperty('--av-t', seconds+'s');
        style.setProperty('--av-d', (phase == null ? between(-seconds,0) : phase)+'s');
      }
      parent.appendChild(node);
      return node;
    }
    function glow(x,y,w,h,rgba,t,phase,kind='light') {
      return add(kind,x-w/2,y-h/2,w,h,t,{
        backgroundImage:'radial-gradient(ellipse,rgba('+rgba+') 0%,transparent 71%)'
      },air,phase);
    }
    // Place dust inside shafts of light rather than in front of the camera.
    function motes(count,x,y,w,h,shade) {
      for (let i=0;i<count;i++) {
        const d=between(.07,.17);
        add('dust',between(x,x+w),between(y,y+h),d,d*1.78,between(3.2,7.8),{
          minWidth:'1px',minHeight:'1px',backgroundColor:shade || '#fff8c6'
        });
      }
    }
    function rain(x,y,w,h,mask,strength=1) {
      const pane = add('crop',x,y,w,h,0,{clipPath:'polygon('+mask+')'});
      // Two translated planes of irregular strokes. All droplets per plane share
      // one shadow list and one compositor layer. Vertical periods tile exactly.
      for (const [period,length,rate,density] of [[15.3,.8,.44,.113],[22,1.58,.346,.043]]) {
        const drops=[];
        for (let i=0;i<w*period*density;i++) {
          const left=between(0,w), offset=between(0,period), a=between(.17,.56)*strength;
          for(let k=-1; k*period+offset<h+period; k++) {
            drops.push(left+'cqw '+(k*period+offset).toFixed(3)+'cqh rgba(211,231,255,'+a+')');
          }
        }
        const strip = add('rain',0,0,1,1,rate,{
          top:-period+'cqh',width:'max(1px,.064cqw)',height:length+'cqh',
          boxShadow:drops.join(',')
        },pane);
        strip.style.setProperty('--av-fall',period+'cqh');
      }
      return pane;
    }
    // Reflections come in broken, offset strokes above the painted light columns.
    function water(x,y,w,h,n,tint,stretch=1) {
      for(let j=0;j<n;j++) {
        const ww=between(.34,1.24)*stretch;
        const shadows=[
          between(.51,1.65)+'cqw '+between(-.31,.38)+'cqh 0 currentColor',
          between(-1.39,-.32)+'cqw '+between(.54,1.3)+'cqh 0 currentColor'
        ];
        add('wave',between(x,x+w),between(y,y+h),ww,between(.127,.264),between(1.55,4.2),{
          color:tint,minHeight:'1px',boxShadow:shadows.join(',')
        });
      }
    }
    function birds(x,y,dx,n,tint='#3b3248',sz=1,t=24) {
      for(let j=0;j<n;j++) {
        const w=between(.77,1.12)*sz;
        const bird=add('flight',x+between(-1.2,1.2),y+between(-.85,.85),w,w*.64,t,
          {color:tint},air, -t*.16+j*.86);
        for (const [k,v] of [['-x',dx],['-x1',dx*.435],['-x2',dx*.848]]) {
          bird.style.setProperty('--av'+k,v+'cqw');
        }
        bird.style.setProperty('--av-wt',between(2.1,3.8)+'s');
      }
    }
    function wind(x,y,tint,n=3) {
      for (let j=0;j<n;j++) {
        const d=between(.17,.33);
        add('seed',between(x,x+1),between(y,y+1.4),d,d*.78,between(9,18),{color:tint});
      }
    }
    // Was hinter einen Umriss gehört: Wasser im Becken, der See unter der Wand.
    // Umriss in Bühnenpunkten (960 × 540), Inhalt ebenfalls.
    function flaeche(punkte) {
      const xs=punkte.map(q=>q[0]),ys=punkte.map(q=>q[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
      const halter=add('crop',x/9.6,y/5.4,w/9.6,h/5.4,0,{clipPath:'polygon('+punkte.map(([u,v])=>p((u-x)/w*100)+' '+p((v-y)/h*100)).join(',')+')'});
      return (name,cx,cy,b,t,sek,extra,phase)=>add(name,(cx-b/2-x)/w*100,(cy-t/2-y)/h*100,b/w*100,t/h*100,sek,extra,halter,phase);
    }
    // Langsame, dunkle Dünung: Etwas Großes hebt sich unter der Fläche und sinkt wieder.
    function duenung(punkte,tiefen,gleiten) {
      const ins=flaeche(punkte);
      for (const [x,y,b,h,t,phase] of tiefen) ins('tiefe',x,y,b,h,t,{},phase);
      for (const [x,y,b,h,t,phase] of gleiten) ins('streif',x,y,b,h*2,t,{backgroundImage:'radial-gradient(closest-side,rgba(150,176,214,.26),transparent)'},phase);
    }
    const becken=[[584,268],[600,253],[640,245],[704,241],[706,279],[735,288],[766,279],[768,241],[830,247],[858,258],[866,269],[848,285],[800,297],[735,301],[670,298],[608,286]];
    // Nach dem Gewitter tropft es noch aus dem Baum, auch wenn der Brunnen steht.
    function tropft() {
      for (const [x,y,tief,t,phase] of [[152,128,486,13,-2],[243,120,452,11,-7.3],[326,102,432,9,-4.1],[404,88,402,14,-10.6]]) {
        const fall=add('tropfen',x/9.6,y/5.4,.1,1.5,t,{},air,phase);
        fall.style.setProperty('--fall',(tief-y)/5.4+'cqh');
        add('platsch',x/9.6-.9,tief/5.4-.45,1.9,.95,t,{},air,phase);
      }
    }
    function court() {
      const ins=flaeche(becken);
      // Wo die Fäden aus der Schale auftreffen, laufen Ringe über das Becken.
      for (const [x,y,b,t,phase] of [[672,272,104,5.6,0],[672,272,104,5.6,-2.8],[790,272,110,6.2,-1.1],[790,272,110,6.2,-4.2],[735,292,86,7,-3]]) ins('ring',x,y,b,b*.25,t,{},phase);
      ins('streif',650,262,120,9,11,{},-3);ins('streif',810,274,110,8,13,{},-8);
      tropft();
    }
    // Das Rad ist festgestellt: Das Becken steht. Nur der letzte Rest tropft aus der Schale.
    function steht() {
      const ins=flaeche(becken);
      ins('ring',682,276,74,18,11,{},-2);ins('streif',650,262,120,8,23,{},-4);ins('streif',806,272,110,7,27,{},-15);
      tropft();
    }
    function museum() {
      rain(65.8,2.1,34,41.6,'0% 29%, 63% 0, 100% 0,100% 100%,45% 88%,0% 64%');
      rain(14.5,0,45,7.9,'0% 0%,100% 0%,96% 33%,52% 32%,36% 100%,0% 68%');
      add('sky',66.1,10.3,25,18,14.4,{},air,-5);
      add('sky',13,26.8,7.8,9.3,14.4,{},air,-5);
      add('beam',32.25,8.65,9.7,22.9,2.25,{clipPath:'polygon(0 93%,100% 0,100% 72%,0 100%)'},air,0);
      add('gate',42.74,9.23,14.02,16.33,2.25,{clipPath:'polygon(0 0,100% 0,100% 100%,0 97%)'},air,0);
      glow(32.4,30.77,3.8,6.53,'255,234,143,.82',2.25,0,'lamp');
      glow(49.7,44,31,16,'255,212,117,.61',2.25,0,'lamp');
      motes(14,35,27.2,5.6,2.04);motes(12,39,19.5,2.7,6);
      glow(49.75,17.4,20,23,'255,226,158,.5',9.4,-2,'atem');
    }
    // Derselbe Strahl, aber kein Regen: Am 22. März ist der Himmel klar.
    function saal() {
      glow(49.9,18,23,26,'255,226,158,.5',9.4,-2,'atem');glow(49.7,40,30,15,'255,212,140,.42',9.4,-2,'atem');
      add('beam',32.25,8.65,9.7,22.9,2.25,{clipPath:'polygon(0 93%,100% 0,100% 72%,0 100%)'},air,0);
      add('gate',42.74,9.23,14.02,16.33,2.25,{clipPath:'polygon(0 0,100% 0,100% 100%,0 97%)'},air,0);
      glow(32.4,30.77,3.8,6.53,'255,234,143,.82',2.25,0,'lamp');
      motes(14,35,27.2,5.6,2.04);
    }
    function truck() {
      glow(8.76,32.96,9.45,17.4,'255,197,32,.72',2.17,-1.7);
      glow(8.84,33.11,2.7,4.1,'255,248,181,.91',2.17,-1.7);
      glow(8.68,49,21.4,29.3,'255,137,19,.4',2.17,-1.7);
      motes(7,5.25,36,7.04,9.1);
      const gilt='rgba(255,221,167,.57)';
      water(65,24.5,5.4,5,8,gilt,.68);
      water(71.1,25.9,5.8,5.8,8,gilt,.65);
      water(60,25.6,8,2,6,'rgba(136,226,229,.5)',.55);
      birds(51,5.5,48,3);
    }
    function lake() {
      water(26.42,28,2.5,7.6,7,'rgba(252,215,140,.56)',.67);
      water(35,28.6,2.5,7.2,8,'rgba(235,211,137,.6)',.7);
      water(13,36.2,20,7.3,10,'rgba(72,152,196,.56)',.96);
      birds(52,4.5,-25,3,'#3f2a40',.91,22);
      wind(63.3,39.12,'#c9994e');
      wind(64,24.9,'#946738',2);
      add('seam',88.24,9.6,.24,16.41,5.8,{},air,-1.8);
      add('seam',84.36,25.12,3.91,1.3,5.8,{clipPath:'polygon(0 0,100% 60%,100% 100%,0 20%)'},air,-1.8);
      glow(88.2,17.5,4.76,17,'255,176,53,.28',5.8,-1.8);
      glow(85.75,26.4,12,4,'255,194,81,.32',5.8,-1.8);
      motes(8,87.6,12.4,.75,12.4);
    }
    function archive() {
      rain(3.84,0,18.96,43,'0 47%,8% 22%,25% 0,89% 0,100% 30%,100% 72%,0% 100%');
      add('sky',5.8,0,16,34,14.4,{},air,-5);
      add('sky',88,8,8.3,25,14.4,{},air,-5);
      glow(22.5,40.5,6.7,5.4,'254,245,137,.52',5.05,0);
      glow(22.9,46.6,17.84,14.7,'255,226,108,.21',5.05,0);
      glow(92.6,9.4,4.62,8.55,'255,168,53,.54',2.62,-.3);
      glow(93.19,33.78,1.31,9.24,'255,186,98,.38',2.62,-.3);
      motes(21,21,42.8,5.3,3.8);motes(8,20.72,47.25,3.31,2.6);
      // Staub auch im kalten Streifen vom Fenster zum Boden
      motes(9,24,22,20,22,'#cfe0ff');
      // Ganz selten zieht eine schwere Wolke am Fenster vorbei. Dann dunkelt auch der Fleck am Boden.
      const fenster=flaeche([[46,232],[40,60],[70,20],[110,0],[175,0],[212,30],[224,90],[222,196]]);
      fenster('wolke',130,110,250,300,47,{},-29);
      add('dunkelt',34.4,36.3,26,14.5,47,{},air,-29);
    }
    // Der Rote See liegt zu tief für Wellen. Er hebt und senkt sich nur.
    function see() {
      lake();
      duenung([[45,312],[44,262],[62,236],[100,196],[160,166],[232,152],[340,152],[420,164],[474,184],[440,200],[404,222],[350,230],[300,240],[240,262],[190,276],[130,300],[72,316]],
        [[190,232,250,86,29,-6],[320,186,230,54,37,-21]],[[150,246,190,10,31,-12],[300,206,200,8,26,-3]]);
    }
    function schacht() {
      duenung([[520,540],[516,526],[548,512],[640,500],[800,492],[960,488],[960,540]],
        [[690,522,330,44,31,-5],[880,514,260,34,39,-24]],[[640,520,240,6,28,-9],[850,506,220,5,34,-19]]);
      wind(38,38,'#d9b27c',3);wind(47,24,'#caa06e',2);
    }
    // Nikos Kontor: Staub im Streifen der Abendsonne
    function kontor() {
      motes(9,31,24,11,24);motes(8,30,54,24,16);
    }
    function tabak() {
      motes(8,46,38,22,20);motes(6,62,14,12,26);
    }
    // Am Scheitel der Brücke kreisen abends Vögel, unten zieht die Neretva
    function bruecke() {
      birds(52,6,44,4,'#4a3a55',.9,23);
      water(76,58,20,8,9,'rgba(190,240,232,.55)',.7);
      motes(6,30,60,34,20);
    }
    function cafesplit() {
      birds(62,6,34,3,'#4a5f7d',1,24);
      water(70,46,28,12,16,'rgba(255,255,255,.75)',.6);
    }
    function riva() {
      birds(58,8,38,3,'#4a5f7d',1,24);
      water(66,50,30,7,12,'rgba(255,255,255,.75)',.5);
    }
    function riva2() {
      birds(6,8,40,3,'#4a5f7d',1,25);
      water(1,45,34,8,12,'rgba(255,255,255,.75)',.55);
    }
    // Vor dem dritten Hof ziehen die letzten Vögel heim, im Gras steht Staub
    function grenzhof() {
      birds(50,9,42,3,'#2f2c4c',.8,26);
      water(68,52,16,6,7,'rgba(226,190,214,.5)',.5);
      motes(7,34,58,40,24,'#ffcf9a');
    }
    // Gavans Höfe: Staub nur dort, wo Licht hinfällt
    function gavans() {
      motes(10,27,24,14,26);motes(6,38,52,26,10);
    }
    function sommer() {
      motes(9,46,30,10,26);motes(6,14,50,14,16);
    }
    function winterlich() {
      motes(7,58,46,16,14,'#e6f1f6');
    }
    function backstube() {
      motes(9,80,34,12,34,'#dcd8ff');
    }
    // Gavans Nachbarn: Staub im blauen, roten oder weißen Streifen
    function hof() {
      motes(9,31,24,13,24);motes(8,30,52,22,16);
    }
    // Mücken im Lampenlicht über der Bank
    function bank() {
      motes(9,43,16,15,26);
    }
    function hofabend() {
      motes(9,58,40,8,16);motes(8,40,58,24,18);
    }
    function inn() {
      water(5.96,26.3,6.1,3.5,8,'rgba(226,247,255,.82)',.52);
      add('sun',26.68,20.1,10.2,15,13.2,{clipPath:'polygon(0 0,100% 92%,100% 100%,53% 100%,0 46%)'},air,-3);
      glow(32.4,34.9,17.1,4.2,'255,226,137,.32',13.2,-3);
      glow(29,72.25,43,9.3,'255,226,165,.23',13.2,-3);
      motes(12,19.94,36.89,6,9);motes(12,30,27,6,8);
      glow(66.62,21.45,3.3,12.85,'255,245,206,.24',13.2,-3);
    }
    function quay() {
      birds(35.9,4.45,30.8,4,'#354667',1.33,21.5);
      for(let j=0;j<6;j++)add('plume',83.93,11.9,2.21,4.12,6.6,{},air,-j*1.1);
      water(80.6,30.35,12.11,8.31,7,'rgba(237,246,247,.83)');
      water(58.61,28.45,3.02,7.3,8,'rgba(255,223,144,.78)');
      water(51.11,31.41,3.92,4.1,6,'rgba(252,231,173,.68)',.83);
      water(69,43.62,6,2.13,8,'rgba(133,232,240,.72)',1.12);
      add('foliage',67.26,68.64,21.2,6.61,6.37,{},air,-1.1);
      add('foliage',54.57,59.03,20.3,5.87,6.37,{},air,-1.47);
      add('foliage',47.2,63.17,16.3,5.22,6.37,{},air,-1.8);
    }
    function kitchen() {
      rain(15.6,8.4,8.41,19.74,'0 19%,89% 0,100% 79%,10% 100%',.82);
      add('sky',15.6,10.74,7.91,13.76,16.2,{},air,-2.8);
      for(const [x,w,h] of [[77.6,.4,2],[78.5,.51,2.7],[79.4,.61,3.5],[80.4,.56,2.82],[81.3,.46,2.45]])add('flame',x,30.05-h+(x-78)*.27,w,h,between(.99,1.78));
      glow(79.88,29,9.2,7.8,'255,132,13,.53',1.67,-.2);
      glow(78.29,38.45,20.7,3.17,'255,166,45,.49',1.67,-.23);
      glow(74.02,42.8,28.68,9.92,'255,139,17,.47',1.67,-.24);
      glow(82.32,25.92,6.51,7.5,'255,160,29,.26',1.67,-.22);
      for(let j=0;j<6;j++)add('steam',76.43,18.27,1.54,4.6,4.2,{},air,-j*.7);
      motes(6,71.38,29.28,5.23,11.53,'#ffb964');
    }
    // Der Morgen des 6. April: kein Regen, und der Herd glimmt nur noch.
    function morgen() {
      glow(79.88,29,8.2,6.6,'255,120,20,.3',3.4,-.4);
      glow(74.02,42.8,24,7.2,'255,139,40,.14',3.4,-.8);
      motes(7,17,30,16,22,'#dfe6f4');
    }
    function ruin() {
      birds(95.2,7.6,-53.34,4,'#313b5c',1.03,25);
      wind(63.19,34.15,'#e1b54d',4);
      wind(41,36.83,'#d7ad56',3);
      wind(75.16,38.63,'#b5923f',3);
      water(33.74,21.87,3.42,1.23,4,'rgba(120,214,228,.48)',.55);
      add('foliage',4,74.3,18.7,7.4,5.71,{},air,-3.1);
      add('foliage',12.22,67.74,22.6,7.72,5.71,{},air,-3.46);
      add('foliage',-.41,69,19.28,7.25,5.71,{},air,-3.65);
      add('foliage',8.19,78.97,7.93,3.6,5.71,{},air,-4.01);
      motes(5,42.84,37.17,14.18,7.3,'#f5d686');
    }

    // Juli 1937: Staub und Mücken, sonst steht die Luft
    function grabung() {
      birds(95.2,7.6,-53.34,3,'#4a5578',.9,29);
      motes(7,40,34,30,30,'#f7e2ac');
      wind(41,60,'#e0b56a',2);
    }
    function prologue() {
      water(72,55.8,2.1,13.4,10,'rgba(255,215,146,.66)',.83);
      water(66.94,56.21,1.31,9.12,6,'rgba(250,203,146,.52)',.63);
      water(55.2,62.01,32.51,9.35,7,'rgba(68,141,175,.44)',1.17);
      birds(90.5,8.35,-39.37,3,'#30243e',.94,21);
      wind(79.22,77.9,'#b68645');
      glow(73.72,53.79,4.12,1.41,'255,190,110,.48',5.8,-1.8);
      add('tiefe',56,60,30,15,33,{},air,-9);
    }
    function threshold() {
      // Only the water moves. Do not privilege one of the two targets.
      water(38.1,27.56,1.3,5.51,5,'rgba(244,215,147,.61)',.55);
      water(44.2,29.52,1.43,6.76,6,'rgba(247,217,154,.55)',.61);
      water(49,33.23,1.7,3.8,3,'rgba(244,210,140,.43)',.58);
    }
    const scenes={saal,'saal-halb':saal,'saal-leer':saal,bank,museum,truck,court,'court-still':steht,lake:see,schacht,archive,kontor,'kontor-leer':kontor,tabak,bruecke,cafesplit,grenzhof,'grenzhof-schein':grenzhof,vorhof:gavans,sommerhof:sommer,winterhof:winterlich,'keller-offen-aus':backstube,riva1:riva,riva2,tischhof:hof,'tischhof-abend':hofabend,pferdehof:hof,quay,inn,kitchen,ruin,grabung,prologue,threshold,menu:lake,'kitchen-morgen':morgen,'kitchen-offen':morgen};
    if (Object.prototype.hasOwnProperty.call(scenes,id)) scenes[id]();
    layer.replaceChildren(air);
  };
})();

