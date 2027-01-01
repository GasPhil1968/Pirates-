/* Musik. Ein kurzes Thema und zwei Varianten, beim ersten Gebrauch ausgerechnet und
   dann als fertiger Klang gespielt. Eigener Schalter, unabhängig von den Geräuschen.
   Das Thema ist Davids Zeichen: zwei Pfiffe zu je zwei Tönen und eine Antwort.
   Es spielt einmal, wenn ein Ort betreten wird, und kommt nach einer langen Pause wieder.
   Stille haben die Bank, jedes Telefonat, das Radio, die Schwelle und die Schlusstafeln.

   Diese Datei hängt sich an die Tonregie S: Wo das Spiel den Raumklang wechselt, wechselt
   auch die Musik. In den Kapiteln steht deshalb nur Musik.still(), wo es still sein soll. */
const Musik=(()=>{
 const RATE=44100,PAUSE=[48,82];
 /* Noten als [Schlag, Dauer, Halbtöne über D4]. Klarinette k, zweite Stimme z, Saite s. */
 const ruf=(t,h)=>[[t,.5,7],[t+.5,1.4,h]];
 const stuecke={
  thema:{schlag:.86,laenge:33,k:[...ruf(0,12),...ruf(2.5,14),[5.5,1,15],[6.5,.5,14],[7,.5,12],[7.5,1,11],[8.5,2.2,12],
    ...ruf(12,12),...ruf(14.5,15),[17.5,.75,14],[18.25,.25,12],[18.5,.5,10],[19,.5,8],[19.5,1.5,7],[21,.5,5],[21.5,.5,4],[22,3,0]],
   s:[[0,-12],[1,-5],[2,0],[3,-5],[4,-12],[5,-7],[5.5,0],[6.5,3],[7.5,-5],[8.5,-12],[9.25,-5],[10,0],[11,3],
    [12,-12],[13,-5],[14,0],[15,-7],[16,0],[17,5],[17.5,-2],[18.5,2],[19.5,-5],[20.25,1],[21,-5],[22,-12],[22.5,-5],[23,0],[23.5,3],[24.5,7]]},
  /* Sieben Achtel, zwei und zwei und drei, wie Räder über Schienenstöße. */
  unterwegs:{schlag:.235,laenge:104,k:[[14,1,7],[15,3,12],[21,1,7],[22,3,14],[28,2,15],[30,1,14],[31,1,12],[32,2,11],[35,5,12],
    [49,1,7],[50,3,12],[56,1,7],[57,3,15],[63,2,14],[65,1,12],[66,1,10],[67,2,8],[70,2,7],[72,2,5],[74,3,4],[77,8,0]],
   s:Array.from({length:14},(_,m)=>{const g=[-12,-12,-12,-7,-5,-12,-12,-12,-12,-7,-5,-12,-12,-12][m];return [[m*7,g],[m*7+2,g+7],[m*7+4,g+12],[m*7+6,g+7]]}).flat()},
  /* Zwei Stimmen, kein fester Takt. Die Antwort kommt verspätet und von weiter weg. */
  see:{schlag:1.12,laenge:33,k:[...ruf(0,12),...ruf(2.7,14),...ruf(13.4,12),...ruf(16.3,15)],
   z:[[8.1,1.2,3],[9.3,.6,2],[9.9,.7,0],[10.6,2,-1],[22.6,1,2],[23.6,.7,0],[24.3,.7,-2],[25,.8,-4],[25.8,3.4,-5]],s:[[0,-17],[6.4,-12],[13.4,-17],[20.8,-12]]}
 };
 const welches={menu:'see',prologue:'see',museum:'thema',archive:'thema',court:'thema',lab:'thema',cafe:'thema',bazaar:'thema',studio:'thema',print:'thema',station:'thema',
  intro:'unterwegs',rail:'unterwegs',truck:'unterwegs',kontor:'unterwegs',bruecke:'unterwegs',cafesplit:'thema',quay:'thema',inn:'thema',kitchen:'thema',ruin:'see',lake:'see',grabung:'thema',tischhof:'see',pferdehof:'thema',grenzhof:'see',vorhof:'see',sommerhof:'thema',winterhof:'see',backstube:'thema'};
 const hz=h=>293.66*2**(h/12);
 let ctx,aus,laut=1,leise=1,ort='menu',jetzt=null,wecker=0,frei=false,zuletzt='',schweigt=false;
 const fertig=new Map(),gespielt={};
 const gewollt=()=>frei&&settings.musik!==false&&!document.hidden;

 /* Ein Ton der Klarinette: ungerade Teiltöne, etwas Luft, spätes Vibrato. */
 function klarinette(o,ziel,t,d,f,v){
  const teil=new Float32Array([0,1,.03,.42,.04,.22,.03,.09,.01,.04]),welle=o.createPeriodicWave(new Float32Array(teil.length),teil);
  const osz=o.createOscillator(),g=o.createGain(),tp=o.createBiquadFilter(),vib=o.createOscillator(),tiefe=o.createGain();
  osz.setPeriodicWave(welle);osz.frequency.setValueAtTime(f*.988,t);osz.frequency.exponentialRampToValueAtTime(f,t+.07);
  vib.frequency.value=4.7;tiefe.gain.setValueAtTime(0,t);tiefe.gain.setValueAtTime(0,t+Math.min(.35,d*.4));tiefe.gain.linearRampToValueAtTime(f*.0042,t+Math.min(.95,d*.85));
  vib.connect(tiefe);tiefe.connect(osz.frequency);
  tp.type='lowpass';tp.frequency.setValueAtTime(700,t);tp.frequency.linearRampToValueAtTime(1500+f,t+.12);tp.frequency.linearRampToValueAtTime(900+f*.6,t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.055);g.gain.linearRampToValueAtTime(v*.78,t+Math.max(.08,d*.7));g.gain.linearRampToValueAtTime(0,t+d+.09);
  osz.connect(tp);tp.connect(g);g.connect(ziel);
  for(const x of [osz,vib]){x.start(t);x.stop(t+d+.12)}
 }
 /* Ein Zupfer: eine Saite nach Karplus und Strong, in einen kleinen Puffer gerechnet. */
 function saite(o,ziel,t,f,v){
  const n=Math.round(RATE/f),lang=Math.floor(RATE*1.9),b=o.createBuffer(1,lang,RATE),a=b.getChannelData(0);
  let z=(f*7919|0)+1;const zufall=()=>((z=z*1103515245+12345&0x7fffffff)/0x3fffffff)-1;
  let weich=0;for(let i=0;i<n;i++){weich=weich*.55+zufall()*.45;a[i]=weich}
  for(let i=n;i<lang;i++)a[i]=.4982*(a[i-n]+a[i-n+1]);
  for(let i=0;i<900;i++)a[lang-1-i]*=i/900;
  const q=o.createBufferSource(),g=o.createGain();q.buffer=b;q.playbackRate.value=f*(n-.5)/RATE;g.gain.value=v;q.connect(g);g.connect(ziel);q.start(t)
 }
 /* Rechnet ein Stück aus. Der Raum dahinter sind vier Echos, kein Hall aus der Dose. */
 function rechne(k){
  if(fertig.has(k))return fertig.get(k);
  const st=stuecke[k],OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!OC)return Promise.resolve(null);
  const o=new OC(1,Math.ceil(RATE*(st.laenge*st.schlag+2)),RATE),aus=o.createGain(),fern=o.createGain();aus.gain.value=.9;aus.connect(o.destination);
  for(const [zeit,v,ton] of [[.067,.2,2600],[.113,.16,2100],[.191,.13,1500],[.307,.1,1100]]){const d=o.createDelay(.5),tp=o.createBiquadFilter(),g=o.createGain();d.delayTime.value=zeit;tp.type='lowpass';tp.frequency.value=ton;g.gain.value=v*(k==='see'?1.7:1);fern.connect(d);d.connect(tp);tp.connect(g);g.connect(aus)}
  const nah=o.createGain();nah.connect(aus);nah.connect(fern);
  for(const [t,d,h] of st.k)klarinette(o,nah,t*st.schlag,d*st.schlag*.94,hz(h),.2);
  for(const [t,d,h] of st.z||[])klarinette(o,fern,t*st.schlag,d*st.schlag*.96,hz(h),.3);
  for(const [t,h] of st.s)saite(o,nah,t*st.schlag+.01,hz(h),k==='unterwegs'?.24:.34);
  const p=new Promise((ja,nein)=>{o.oncomplete=e=>ja(e.renderedBuffer);try{o.startRendering()?.catch?.(nein)}catch(e){nein(e)}}).catch(()=>null);
  fertig.set(k,p);return p
 }
 function pegel(zeit=.12){if(aus)aus.gain.setTargetAtTime(laut*leise*.42,ctx.currentTime,zeit)}
 function ausblenden(zeit=.9){
  clearTimeout(wecker);if(!jetzt)return;const {q,g}=jetzt,t=ctx.currentTime;jetzt=null;
  g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+zeit);q.onended=null;q.stop(t+zeit+.05)
 }
 async function spiele(k){
  if(!gewollt()||!ctx)return;ausblenden();
  zuletzt=k;const b=await rechne(k);if(!b||zuletzt!==k||jetzt||schweigt||!gewollt())return;
  const q=ctx.createBufferSource(),g=ctx.createGain();q.buffer=b;q.connect(g);g.connect(aus);g.gain.value=1;
  jetzt={q,g,k};q.onended=()=>{if(jetzt?.q!==q)return;jetzt=null;spaeter(k,1000*(PAUSE[0]+Math.random()*(PAUSE[1]-PAUSE[0])))};
  pegel(.01);q.start();gespielt[k]=performance.now()+b.duration*1000
 }
 const spaeter=(k,ms)=>{clearTimeout(wecker);wecker=setTimeout(()=>{if(welches[ort]===k)spiele(k)},ms)};
 /* Der Raum hat gewechselt. Spielt dort dasselbe Stück, läuft es einfach weiter. War es
    gerade erst dran, wartet es seine Pause ab. Wo es still sein soll, bleibt es still,
    bis jemand den Raum verlässt. */
 function zu(id){
  if(schweigt&&id===ort)return;
  ort=id;schweigt=false;const k=welches[id];
  if(!k){zuletzt='';return ausblenden()}
  if(k===zuletzt)return;
  const rest=(gespielt[k]||-1e9)+PAUSE[0]*1000-performance.now();
  if(rest>0){ausblenden();zuletzt=k;return spaeter(k,rest)}
  spiele(k)
 }
 function still(){schweigt=true;zuletzt='';ausblenden(.5)}
 function schalte(gleich=true){if(!gewollt()){zuletzt='';return ausblenden(.15)}if(zuletzt||schweigt)return;if(gleich)for(const k in gespielt)delete gespielt[k];zu(ort)}
 function los(){
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  try{if(!ctx){ctx=new AC();aus=ctx.createGain();aus.gain.value=0;aus.connect(ctx.destination)}if(ctx.state!=='running')ctx.resume()?.catch?.(()=>{})}catch{return}
  if(!frei){frei=true;schalte()}
 }
 /* An die Tonregie gehängt, damit kein Kapitel zwei Dinge schalten muss. */
 const an=(k,fn)=>{const alt=S[k];S[k]=(...a)=>{const r=alt(...a);fn(...a);return r}};
 an('init',los);an('scene',zu);an('stop',still);an('level',v=>{laut=v/.83;pegel()});an('duck',v=>{leise=v?.42:1;pegel(v?.12:.6)});
 document.addEventListener('visibilitychange',()=>schalte(false));
 return {still,schalte,stuecke,rechne,get jetzt(){return jetzt?.k||''},get pegel(){return aus?.gain.value||0}}
})();
