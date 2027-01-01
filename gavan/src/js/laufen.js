/* All authored coordinates belong to the painted 960 by 540 stage, measured at
   the soles. A foot can enter the room polygon but never a prop or an NPC's
   footprint. The screen position is independent of viewport and device scale. */
const pxX=x=>x*9.6,pxY=y=>y*5.4,pcX=x=>x/9.6,pcY=y=>y/5.4;
const screenPoly=p=>'polygon('+p.map(([x,y])=>pcX(x)+'% '+pcY(y)+'%').join(',')+')';
function inside(x,y,poly){
 let hit=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [u,v]=poly[i],[a,b]=poly[j];
  if((v>y)!==(b>y)&&x<u+(y-v)*(a-u)/(b-v))hit=!hit;
 }return hit
}
let ground=null;
function heightAt(y,room=world[s.room]){
 const [far,low,near,high]=room.sizes;
 return low+(high-low)*lim((y-far)/(near-far),0,1)
}
function makeGround(plan,cast){
 const block=plan.block.slice();
 for(const [id,x,y,scale] of cast){
  const r=heightAt(y,plan)*scale*.183;
  block.push(Array.from({length:12},(_,i)=>[x+r*Math.cos(i*Math.PI/6),y+r*.4*Math.sin(i*Math.PI/6)]))
 }
 const clear=(x,y)=>inside(x,y,plan.floor)&&!block.some(p=>inside(x,y,p));
 const bare=(x,y)=>inside(x,y,plan.floor)&&!plan.block.some(p=>inside(x,y,p));
 const cell=5,w=960/cell,h=540/cell;
 const point=i=>[(i%w)*cell+cell*.5,Math.floor(i/w)*cell+cell*.5];
 const open=new Uint8Array(w*h),space=[];
 for(let i=0;i<open.length;i++)if(clear(...point(i))){open[i]=1;space.push(i)}
 function nearest(x,y){
  let d=Infinity,index=0;
  for(let k=0;k<space.length;k++){
   let i=space[k],a=(i%w+.5)*cell-x,b=(Math.floor(i/w)+.5)*cell-y;
   const ds=a*a+1.35*b*b;if(ds<d){d=ds;index=i}
  }return index
 }
 function snap(x,y){return clear(x,y)?[x,y]:point(nearest(x,y))}
 // Vorbeigehen darf Jakov dicht an einem Menschen. Stehen bleibt er mit Abstand,
 // nie genau davor oder dahinter, wo einer den anderen verdeckt.
 const rest=cast.map(([id,x,y,scale])=>[x,y,heightAt(y,plan)*scale]);
 const free=(x,y)=>clear(x,y)&&!rest.some(([a,b,h])=>{
  const u=Math.abs(x-a)/h,v=Math.abs(y-b)/h;
  return (u/.43)**2+(v/.3)**2<1||u<.3&&v<.8
 });
 const stops=space.filter(i=>free(...point(i)));
 function halt(x,y){
  if(free(x,y))return [x,y];
  let d=Infinity,best=null;
  for(const i of stops){const p=point(i),q=(p[0]-x)**2+1.35*(p[1]-y)**2;if(q<d){d=q;best=p}}
  return best||snap(x,y)
 }
 // Test the whole segment against each contour. Sampling every few pixels
 // can otherwise cut the tip of a pointed obstruction on a long route.
 const edges=[plan.floor,...block].flatMap(poly=>poly.map(([x,y],i)=>{
  const [u,v]=poly[(i+1)%poly.length];return [x,y,u-x,v-y]
 }));
 const corner=new Uint8Array(w*h);
 for(const [x,y] of edges){
  const k=Math.floor(y/cell)*w+Math.floor(x/cell);
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)corner[k+j*w+i]=1
 }
 function direct([x,y],[u,v]){
  const X=u-x,Y=v-y;
  for(let k=0;k<edges.length;k++){
   const [a,b,c,d]=edges[k],den=X*d-Y*c;
   if(Math.abs(den)<1e-8)continue;
   const t=((a-x)*d-(b-y)*c)/den;
   if(t<1e-7||t>1-1e-7)continue;
   const q=((a-x)*Y-(b-y)*X)/den;
   if(q>=-1e-7&&q<=1+1e-7)return false
  }
  return true
 }
 // A* minimizes walking time, allowing for foreshortening. Diagonal corner
 // cutting is excluded. Straight visible runs are merged to remove grid wobble.
 function route(src,dst){
  if(direct(src,dst))return [dst];
  const a=nearest(...src),z=nearest(...dst),size=open.length;
  const g=new Float64Array(size).fill(Infinity),prev=new Int32Array(size).fill(-1),used=new Uint8Array(size);
  const heap=[];g[a]=0;
  function push(i,f){
   let p=heap.length;
   while(p>0){const u=(p-1)>>1;if(heap[u][1]<=f)break;heap[p]=heap[u];p=u}
   heap[p]=[i,f]
  }
  function pop(){
   const i=heap[0][0],back=heap.pop();let n=0;
   if(heap.length){
    while(2*n+1<heap.length){
     let u=2*n+1;if(u+1<heap.length&&heap[u+1][1]<heap[u][1])u++;
     if(heap[u][1]>=back[1])break;heap[n]=heap[u];n=u
    }
    heap[n]=back
   }return i
  }
  const maxH=plan.sizes[3];push(a,0);
  while(heap.length){
   const i=pop();if(used[i])continue;if(i===z)break;used[i]=1;
   const factor=maxH/heightAt((Math.floor(i/w)+.5)*cell,plan);
   for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){
    if(!u&&!v)continue;
    const j=i+v*w+u;
    if(!open[j]||used[j]||(u&&v&&(!open[i+u]||!open[i+v*w])))continue;
    const dist=g[i]+Math.hypot(u,1.52*v)*factor;
    if(dist>=g[j]||((corner[i]||corner[j])&&!direct(point(i),point(j))))continue;
    prev[j]=i;g[j]=dist;
    push(j,dist+Math.hypot(j%w-z%w,1.52*(Math.floor(j/w)-Math.floor(z/w))))
   }
  }
  if(!isFinite(g[z]))return [];
  const nodes=[dst];for(let i=z;i!==-1;i=prev[i])nodes.push(point(i));nodes.push(src);nodes.reverse();
  const way=[];
  for(let i=0,j;i<nodes.length-1;i=j){
   j=nodes.length-1;while(j>i+1&&!direct(nodes[i],nodes[j]))j--;
   way.push(nodes[j])
  }return way
 }
 return {snap,halt,route,clear,bare,plan}
}
/* Möbel stehen schräg im Raum, haben aber nur eine Tiefe. Damit niemand vor einer
   Tischkante verschwindet, liest frontEdge aus der Lauffläche, wo der Boden vor
   einer Kulisse beginnt. Wer davor steht, bekommt sie in den Rücken. */
let scenery=[];
function frontEdge(shape,depth){
 const xs=shape.map(p=>p[0]),a=Math.max(4,Math.min(...xs)),b=Math.min(956,Math.max(...xs)),margin=Math.min(10,(b-a)/3),edge=[];
 for(let x=a+margin;;x+=12){
  if(x>b-margin)x=b-margin;
  let foot=0,y;
  shape.forEach(([u,v],i)=>{const [p,q]=shape[(i+1)%shape.length];if((u>x)!==(p>x))foot=Math.max(foot,v+(x-u)*(q-v)/(p-u))});
  for(y=foot-12;y<depth&&!ground.bare(x,y);)y+=2;
  edge.push([x,Math.min(y,depth)]);
  if(x>=b-margin)return edge
 }
}
function before(edge,x,y){
 let i=edge.findIndex(e=>e[0]>=x);if(i<0)i=edge.length-1;
 const [b,v]=edge[i],[a,u]=edge[Math.max(0,i-1)];
 return y>=(b>a?u+(v-u)*lim((x-a)/(b-a),0,1):v)-3
}
function makeOccluders(cast){
 const root=$('people');scenery=[];
 for(const [depth,shape] of ground.plan.layers){
  const cut=document.createElement('div'),edge=frontEdge(shape,depth);cut.className='sceneryCut';
  male(cut,gemalt);cut.style.clipPath=screenPoly(vertreter(gemalt)?.spiegel?shape.map(([x,y])=>[960-x,y]):shape);
  const base=Math.min(depth*2,...cast.filter(([,x,y])=>before(edge,x,y)).map(([,,y])=>y*2-1));
  scenery.push({cut,edge,base});root.appendChild(cut)
 }
}
function orderScenery(x,y){
 for(const {cut,edge,base} of scenery)cut.style.zIndex=Math.round(before(edge,x,y)?Math.min(base,y*2-1):Math.max(base,y*2+1))
}
function lookDir(x,y){
 const i=Math.round(Math.atan2(1.48*y,x)*4/Math.PI);
 return ['E','SE','S','SW','W','NW','N','NE'][(i+8)%8]
}
function alignActor(a,x,y,h){
 a._depth=h/pxY(a._size);
 stand(a,pcX(x),pcY(y));face(a,a._sign||1)
}
function fit(a,x,y){
 s.x=pcX(x);s.y=pcY(y);alignActor(a,x,y,heightAt(y));orderScenery(x,y)
}
function dress(id,x,y,scale=1,dir=1){
 const height=heightAt(y)*scale;
 const a=actor(id,pcX(x),pcY(y),32,dir);
 alignActor(a,x,y,height);return a
}
function players(){
 const tief=[...$('people').querySelectorAll('[data-tief]')];el('people');$('people').append(...tief);roomActors={};ground=null;scenery=[];
 if(!world[s.room])return;
 const plan=world[s.room],cast=castForRoom();
 ground=makeGround(plan,cast);makeOccluders(cast);
 const [x,y]=ground.halt(pxX(s.x),pxY(s.y));
 const hero=actor('j',pcX(x),pcY(y),32,s.heading==='N'||s.heading==='S'?1:s.dir);
 fit(hero,x,y);pose(hero);
 for(const [k,x,y,scale,dir,halt] of cast){
  const a=dress(k,x,y,scale,dir);if(s.room==='truck'&&k==='e')pose(a,2);if(halt){a._halt=halt;pose(a,halt)}
 }
}
function markFeet([x,y]){
 $('people').querySelector('.footmark')?.remove();
 const m=document.createElement('i');m.className='footmark';
 m.style.cssText='left:'+pcX(x)+'%;top:'+pcY(y)+'%;width:'+pcX(heightAt(y)*.29)+'%';
 $('people').prepend(m);setTimeout(()=>m.remove(),610)
}
async function walkTo(point,target){
 if(!ground)return;
 const a=roomActors.j,start=[pxX(s.x),pxY(s.y)],end=ground.halt(...point);
 const serial=++walkSerial,route=ground.route(start,end);
 if(!route.length){notice('Da bleibe ich mit der Tasche hängen.');return false}
 if(target==null)markFeet(end);
 let [x,y]=start,phase=a._phase||0,previous='',lastFrame=-1;
 if(Math.hypot(x-end[0],y-end[1])>2){
  mode='walk';a.classList.add('moving');
  await new Promise(resolve=>{
   let prev=performance.now(),step=Math.floor(phase/4);
   function move(t){
    if(walkSerial!==serial)return resolve();
    let travel=lim(t-prev,0,85)*.001*(settings.fast?2.16:1.26);prev=t;
    while(travel>1e-6&&route.length){
     const [u,v]=route[0],dx=u-x,dy=v-y,len=Math.hypot(dx,1.52*dy);
     if(len<.1){route.shift();continue}
     const dir=lookDir(dx,dy),h=heightAt(y),walk=Math.min(len/h,travel);
     travel-=walk;phase+=walk*9.3;x+=dx*walk*h/len;y+=dy*walk*h/len;
     s.heading=dir;
     if(dir.includes('E')||dir.includes('W'))s.dir=dir.includes('E')?1:-1;
     const frame=Math.floor(phase)%8;
     if(previous!==dir||frame!==lastFrame){pose(a,frame,true);lastFrame=frame;previous=dir}
     if(Math.floor(phase/4)!==step){sound(settings.fast?'run':'step',{x:pcX(x)});step=Math.floor(phase/4)}
     if(walk*h>=len-1e-5){x=u;y=v;route.shift()}
    }
    a._phase=phase;face(a,s.heading==='N'||s.heading==='S'?1:s.dir);fit(a,x,y);
    if(!route.length)return resolve();requestAnimationFrame(move)
   }requestAnimationFrame(move)
  })
 }
 if(walkSerial!==serial)return false;
 a.classList.remove('moving');
 if(target!=null){s.dir=pcX(end[0])>target?-1:1;s.heading=s.dir<0?'W':'E'}
 face(a,s.heading==='N'||s.heading==='S'?1:s.dir);fit(a,...end);pose(a);return true
}

// Jakov. The horizontal cels retain the original acting, the remaining views
// have standing, right contact, passing, left contact and passing frames.
function jCel(a, angle, frame, bandaged) {
 if(!a)return;
 const row=({S:0,N:1,SE:2,SW:2,NE:3,NW:3})[angle];
 const step=frame<0?0:1+((frame&7)>>1);
 if(row!=null){
  const x=step*256,y=row*378;
  return framed(a,bandaged?'jakovWrap':'jakovDepth',[1280,1512,x,y,x+256,y+378],x+128,y+371,368);
 }
 if(!step)return framed(a,bandaged?'wrapped':'couple',[1448,1086,0,0,354,543],212,528,506);
 if(bandaged){
  const k=step-1,x=[0,411,700,1090,1448];
  return framed(a,'wrapped',[1448,1086,x[k],543,x[k+1],1086],[217,521,884,1231][k],1057,494);
 }
 const n=frame&7,k=n%4,x=[0,448,878,1327,1774],y=n<4?0:444;
 return framed(a,'walk',[1774,887,x[k],y,x[k+1],y?887:444],[237,679,1091,1506,236,678,1083,1502][n],y?877:435,419);
}

let tick=0;
setInterval(()=>{
 if(!settings.motion||!['room','home','dlg','walk'].includes(mode))return;
 let k=Object.keys(roomActors).filter(k=>!(roomActors[k].classList.contains('moving')||owner===k||k==='j'&&mode==='dlg'));
 if(!k.length)return;tick++;let id=k[tick%k.length],a=roomActors[id];
 if(a._halt&&stimmen[id])return;
 let next=id==='e'?(tick%3===0?3:tick%2+1):1;
 pose(a,next);if(id==='e'&&next===3&&mode==='room')sound('camera');
 setTimeout(()=>{if(a===roomActors[id]&&!a.classList.contains('moving')&&owner!==id)pose(a)},id==='j'?1510:1140)
},2880);
