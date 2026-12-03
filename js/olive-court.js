// Olive Court Villa: the furnished 3D model and 2D drawings for the Ashlar site.
// The plan data, materials and geometry come from the villa's own drawing set (olive-court-villa.html); if the design changes there, change it here too.
// Units inside are feet (x left to right, z front to back); build() returns a group scaled to metres with the front facing +z.
window.OliveCourt=(()=>{
const FT=.3048;
const EXT=.65,INT=.4,FL=1.5;
const ROOMS=[
 {n:'Living',x0:0,z0:0,x1:16,z1:16,f:'oak',fl:'White oak',L:0},
 {n:'Foyer',x0:16,z0:-2,x1:32,z1:9,f:'trav',fl:'Travertine',L:0},
 {n:'Dining',x0:16,z0:9,x1:32,z1:18,f:'oak',fl:'White oak',L:0},
 {n:'Kitchen',x0:16,z0:18,x1:32,z1:28,f:'trav',fl:'Travertine',L:0},
 {n:'Bedroom 2',x0:0,z0:16,x1:11,z1:28,f:'oak',fl:'White oak',L:0},
 {n:'Hall',x0:11,z0:16,x1:16,z1:20,f:'oak',fl:'White oak',L:0},
 {n:'Bath 2',x0:11,z0:20,x1:16,z1:28,f:'tile',fl:'Porcelain tile',L:0},
 {n:'Primary bedroom',x0:32,z0:0,x1:46,z1:14,f:'oak',fl:'White oak',L:0},
 {n:'Closet',x0:32,z0:14,x1:38,z1:22,f:'oak',fl:'White oak',L:0},
 {n:'Primary bath',x0:38,z0:14,x1:46,z1:22,f:'tile',fl:'Porcelain tile',L:0},
 {n:'Laundry + mech.',x0:32,z0:22,x1:46,z1:28,f:'trav',fl:'Travertine',L:0},
 {n:'Tower retreat',x0:16,z0:-2,x1:32,z1:9,f:'oak',fl:'White oak',L:1}
];
// opening: [offset, width, sill, head, kind d|p|o|w, arched, tag, swing]
const WALLS=[
 ['E1',0,0,16,0,EXT,10,0,[[5,6,1.5,8,'w',1,'W1']]],
 ['E2',0,0,0,28,EXT,10,0,[[20,4,2.5,7,'w',0,'W3']]],
 ['E3',0,28,16,28,EXT,10,0,[[3,4,3,7,'w',0,'W4']]],
 ['E4',16,28,32,28,EXT,10,0,[[6,4,3.5,7,'w',0,'W5']]],
 ['E5',32,28,46,28,EXT,10,0,[[10.5,3,0,7,'d',0,'D8',-1]]],
 ['E6',46,0,46,28,EXT,10,0,[[4,5,2,8,'w',1,'W7'],[16.5,3,5,7.5,'w',0,'W6']]],
 ['E7',32,0,46,0,EXT,10,0,[[4,6,1.5,8,'w',1,'W2']]],
 ['E8',16,-2,32,-2,EXT,10,0,[[5.5,5,0,9,'d',1,'D1',0]]],
 ['E9',16,-2,16,0,EXT,10,0,[]],
 ['E10',32,-2,32,0,EXT,10,0,[]],
 ['I1',16,0,16,28,INT,10,0,[[.5,8,0,8.5,'o',1,'O1'],[9.5,5.5,0,8.5,'o',1,'O2'],[16.5,3,0,7,'o',0,'O3']]],
 ['I2',0,16,16,16,INT,10,0,[]],
 ['I3',11,16,11,28,INT,10,0,[[1,2.67,0,6.67,'d',0,'D3',1]]],
 ['I4',11,20,16,20,INT,10,0,[[1,2.5,0,6.67,'d',0,'D4',1]]],
 ['I5',32,0,32,28,INT,10,0,[[.5,2.83,0,6.67,'d',0,'D2',-1],[24,2.67,0,6.67,'p',0,'D7']]],
 ['I6',32,14,46,14,INT,10,0,[[1.5,2.5,0,6.67,'p',0,'D6'],[7.5,2.5,0,6.67,'p',0,'D5']]],
 ['I7',38,14,38,22,INT,10,0,[]],
 ['I8',32,22,46,22,INT,10,0,[]],
 ['T1',16,-2,32,-2,EXT,9.6,1,[[2.5,2.5,3.1,9.1,'w',1,'W8'],[6.5,3,.6,8.1,'d',1,'D9',0],[11,2.5,3.1,9.1,'w',1,'W8']]],
 ['T2',16,-2,16,9,EXT,9.6,1,[[3.5,3,3.6,8.1,'w',0,'W9']]],
 ['T3',32,-2,32,9,EXT,9.6,1,[[3.5,3,3.6,8.1,'w',0,'W9']]],
 ['T4',16,9,32,9,EXT,9.6,1,[[6,4,4.6,8.1,'w',0,'W10']]]
];
// furniture: [type, x, z, rotation deg (0 = front faces back of house), level, width, depth]
const FURN=[
 ['fire',1.15,8,90,0,6,1.6],['sofa',11.4,8,-90,0,8,3.2],['arm',5.6,3.4,0,0,2.8,2.8],['arm',5.6,12.6,180,0,2.8,2.8],['coffee',7.6,8,90,0,4,2.2],['rug',7.6,8,90,0,11,8],['console',13.7,8,-90,0,6,1.2],['plant',14.8,1.2,0,0,1.4,1.4],['plant',1.3,14.7,0,0,1.4,1.4],
 ['bench',18.6,-1.0,0,0,4,1.4],['rugR',24,3.4,0,0,6,6],['plant',30.9,-0.9,0,0,1.4,1.4],['spiral',28.75,5.75,0,0,5.5,5.5],
 ['table',24,14,0,0,7,3.5],['chair',22.3,11.8,0,0,1.6,1.6],['chair',25.7,11.8,0,0,1.6,1.6],['chair',22.3,16.2,180,0,1.6,1.6],['chair',25.7,16.2,180,0,1.6,1.6],['chair',19.6,14,90,0,1.6,1.6],['chair',28.4,14,-90,0,1.6,1.6],['side',31.0,13.5,-90,0,6,1.6],
 ['fridge',17.7,26.42,180,0,3,2.5],['counter',25.5,26.67,180,0,12.6,2],['sink',24,26.67,180,0,2.6,1.6],['range',28,26.67,180,0,2.5,2],['upper',20.6,27.12,180,0,2.8,1.1],['upper',30.9,27.12,180,0,1.8,1.1],['hood',28,27.0,180,0,3,1.4],['island',24,22.4,0,0,8,3.6],['stool',21.6,19.9,0,0,1.3,1.3],['stool',24,19.9,0,0,1.3,1.3],['stool',26.4,19.9,0,0,1.3,1.3],
 ['bed',5.5,19.65,0,0,5,6.9],['night',2.0,16.95,0,0,1.8,1.5],['night',9.0,16.95,0,0,1.8,1.5],['desk',5,26.67,180,0,4.2,2],['chair',5,25.2,0,0,1.6,1.6],['dresser',10.0,24.5,-90,0,4,1.7],
 ['shower',13.45,26.15,180,0,4.4,3],['toilet',12.05,23.4,90,0,1.4,1.7],['vanity',14.77,23.6,-90,0,2.5,1.8],
 ['bed',35.7,8.5,90,0,6.7,7],['night',33.1,4.25,90,0,1.8,1.5],['night',33.1,12.75,90,0,1.8,1.5],['bench',39.9,8.5,90,0,4.5,1.5],['dresser',44.8,11.4,-90,0,4.6,1.7],['arm',43.4,2.4,-45,0,2.8,2.8],['rug',37,8.5,90,0,10,8],
 ['shelf',33.08,18,90,0,7.4,1.75],['shelf',36.92,18,-90,0,7.4,1.75],
 ['vanity',39.1,18.8,90,0,4.5,1.8],['shower',43.75,20.05,180,0,3.8,3.4],['toilet',40.75,20.95,180,0,1.4,1.7],
 ['washer',34.2,26.6,180,0,2.3,2.3],['washer',36.6,26.6,180,0,2.3,2.3],['counter',39.6,26.67,180,0,3.6,2],['wh',44.6,23.3,0,0,2,2],['ahu',42.0,23.2,0,0,2.6,2.2],
 ['daybed',17.9,3.5,90,1,6.5,3],['desk',24,7.67,180,1,4.6,2],['chair',24,6.2,0,1,1.6,1.6],['arm',19.9,0.6,40,1,2.8,2.8],['rug',22,3.6,0,1,8,6],['plant',30.7,-0.7,0,1,1.4,1.4],['guard',28.75,5.75,0,1,5.5,5.5]
];
// ---- 2D drawings, taken from the same walls, rooms and furniture as the model ----
const mx=x=>(x-23)*FT,mz=z=>-(z-13)*FT,r3=v=>+v.toFixed(3);
const KIND={coffee:'box',console:'box',side:'box',counter:'box',island:'box',bench:'box',night:'box',desk:'box',dresser:'wardrobe',table:'box',toilet:'wc',washer:'fridge',wh:'round',ahu:'box',daybed:'sofa',guard:'void',hood:'skip'};
const floors=()=>[0,1].map(L=>({n:L?'Tower floor plan':'Ground floor plan',y:(L?FL+10.6:FL)*FT,
  rooms:ROOMS.filter(r=>r.L===L).map(r=>[r.n,mx(r.x0),mz(r.z1),mx(r.x1),mz(r.z0),{'Living':[.2,1.1],'Dining':[0,0],'Kitchen':[0,.15],'Primary bedroom':[0,1.3],'Foyer':[-.9,-.5],'Tower retreat':[-.2,.3],'Bedroom 2':[0,.9]}[r.n]]),
  walls:WALLS.filter(w=>w[7]===L).map(([,ax,az,bx,bz,t,,,ops])=>[mx(ax),mz(az),mx(bx),mz(bz),t*FT,ops.map(([o,w,,,k,,tag,sw])=>[o*FT,w*FT,tag==='D1'||tag==='D9'?'D':k,-(sw||1),0])]),
  fur:FURN.filter(f=>f[4]===L&&!(L===0&&f[0]==='guard')).map(([t,x,z,r,,w,d])=>[KIND[t]||t,mx(x),mz(z),r,w*FT,d*FT]),
  out:L?[['',mx(22),mz(-2.3),mx(26),mz(-3.2)]]:[['Courtyard',mx(46),mz(28),mx(54),mz(0),'color-mix(in srgb,var(--board) 45%,transparent)'],...[0,1,2].map(i=>['',mx(20.25),mz(-2-1.33*i),mx(27.75),mz(-2-1.33*(i+1))]),['',mx(-2.6),mz(9.5),mx(-.3),mz(6.5),'var(--ink)']],
  dash:L?[[mx(14.4),mz(10.6),mx(33.6),mz(-3.6),'Eaves above']]:[]}));
const ink=(w=1)=>`stroke="var(--ink)" stroke-width="${w}" vector-effect="non-scaling-stroke" stroke-linejoin="round"`;
// pen for a view: u runs to the right in feet, y is feet above ground
const pen=U=>{const X=v=>r3(U(v)),Y=v=>r3(-v*FT),k=Math.sign(U(1)-U(0));
  const poly=(p,f,w=1)=>`<polygon points="${p.map(q=>X(q[0])+','+Y(q[1])).join(' ')}" fill="${f}" ${w?ink(w):''}/>`;
  const rect=(a,y,w,h,f,s=1)=>poly([[a,y],[a+w,y],[a+w,y+h],[a,y+h]],f,s);
  const line=(a,b,c,d,w=.8)=>`<path d="M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}" fill="none" ${ink(w)}/>`;
  const arch=(a,y,w,h,f)=>{const q=r3(w/2*FT);return `<path d="M${X(a)} ${Y(y)}V${Y(y+h-w/2)}A${q} ${q} 0 0 ${k>0?1:0} ${X(a+w)} ${Y(y+h-w/2)}V${Y(y)}Z" fill="${f}" ${ink()}/>`};
  const opening=(wx,base,o)=>{const [off,w,sill,head,,ar,tag]=o,a=wx+off,y=base+sill,h=head-sill;let s=ar?arch(a,y,w,h,tag==='D1'?'var(--timb)':'var(--glass)'):rect(a,y,w,h,'var(--glass)');
    s+=line(a+w/2,y,a+w/2,y+h);if(ar)s+=line(a,y+h-w/2,a+w,y+h-w/2);return s};
  return {poly,rect,line,arch,opening}};
const wall='var(--stucco)',tile='var(--tile)',stone='var(--stoneF)',wallBy=id=>WALLS.find(w=>w[0]===id);
const elev=side=>{
  if(side==='S'){const {poly,rect,line,arch,opening}=pen(mx),e=FL+19.6,ye=e-1.6*5/12,yr=ye+7.1*5/12;let s=rect(-2.6,0,2.3,17.3,wall)+rect(-2.85,17.3,2.8,.6,tile)+rect(46,0,8,8,wall)+rect(45.8,8,8.6,.35,tile)+arch(48,0,4,7,'var(--board)');
    const wing=(a,b,rise,oL,oR)=>{const m=(a+b)/2;return poly([[a,FL],[b,FL],[b,FL+10],[m,FL+10+rise],[a,FL+10]],wall)+poly([[a-oL,FL+10-oL*5/12],[m,FL+10+rise],[b+oR,FL+10-oR*5/12],[b+oR,FL+10.8-oR*5/12],[m,FL+10.9+rise],[a-oL,FL+10.8-oL*5/12]],tile)};
    s+=wing(0,16,3.33,1.25,0)+wing(32,46,2.92,0,1.25)+rect(0,0,46,FL,stone)+rect(16,FL,16,e-FL,wall)+poly([[14.4,ye],[33.6,ye],[26.5,yr],[21.5,yr]],tile);
    ['E1','E7','E8','T1'].map(wallBy).forEach(w=>w[8].forEach(o=>{s+=opening(w[1],w[7]?FL+10:FL,o)}));
    s+=rect(21.8,12,4.4,.25,stone)+line(21.9,15.2,26.1,15.2)+[0,1,2,3,4].map(i=>line(21.9+i*1.05,12.2,21.9+i*1.05,15.2)).join('')+rect(1,0,14,1.6,stone)+rect(33,0,12,1.6,stone);
    for(let i=2;i>=0;i--)s+=rect(20.25,0,7.5,FL-i*.5,stone);
    return {x0:mx(-2.85),x1:mx(54.4),top:yr*FT,inner:s}}
  const U=z=>(z-13)*FT,{poly,rect,opening}=pen(U);   // seen from the east, the front of the house is on the left
  let s=rect(6.5,0,3,17.3,wall)+rect(6.2,17.3,3.6,.6,tile)+rect(9,11.5,20,3.33,tile)+[0,1,2].map(i=>rect(-6+i*1.33,0,4-i*1.33,.5*(i+1),stone)).join('')+rect(-2,FL,11,19.6,wall)+poly([[-3.6,20.43],[10.6,20.43],[3.5,23.4]],tile);
  wallBy('T3')[8].forEach(o=>{s+=opening(wallBy('T3')[2],FL+10,o)});
  s+=rect(0,FL,28,10,wall)+rect(-1,FL+9.5,30,3.4,tile);wallBy('E6')[8].forEach(o=>{s+=opening(0,FL,o)});
  s+=rect(-3.5,0,2.6,1.6,stone)+rect(0,0,28,6.5,wall)+rect(-.2,6.5,28.4,.35,tile)+rect(-.4,0,.8,8,wall)+rect(-.55,8,1.1,.35,tile);
  return {x0:U(-6),x1:U(29),top:23.4*FT,inner:s}};
const section=()=>{ // cut east-west, five feet back from the front wall of the wings, looking north
  const {poly,rect,line,arch}=pen(mx),K='var(--ink)',pn='var(--panel)',e=FL+19.6;let s='';
  s+=rect(-2.6,0,2.3,17.3,'var(--board)',.75)+rect(46,0,8,6.5,'var(--board)',.75)+poly([[16,11.5],[24,14.83],[32,11.5]],'var(--board)',.75);
  s+=rect(0,FL,46,10,pn,0)+rect(16,FL+10,16,9.6,pn,0)+poly([[16,e],[32,e],[26.5,23.2],[21.5,23.2]],pn,0)+poly([[0,11.5],[16,11.5],[8,14.83]],pn,0)+poly([[32,11.5],[46,11.5],[39,14.42]],pn,0);
  s+=rect(-.33,0,46.66,FL-.35,stone)+rect(-.33,FL-.35,46.66,.35,K,0);
  // beyond: arches and windows on the far side
  s+=arch(20,FL+3.5,4,3.5,'color-mix(in srgb,var(--glass) 40%,var(--panel))')+rect(22,FL+14.6,4,3.5,'color-mix(in srgb,var(--glass) 40%,var(--panel))');
  // spiral stair
  s+=line(28.75,FL,28.75,FL+13.6,2)+Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*1.8,y=FL+(i+1)*10.6/14;return line(28.75,y,28.75+Math.cos(a)*2.7,y,1)}).join('');
  // cut walls: the living room arch is open below ten feet; the primary bedroom window is cut
  [[0,FL,10],[32,FL,10]].forEach(([x,y,h])=>{s+=rect(x-.3,y,.6,h,K,0)});s+=rect(15.7,FL+8.5,.6,1.5,K,0)+rect(45.7,FL,.6,2,K,0)+rect(45.7,FL+8,.6,2,K,0)+line(46,FL+2,46,FL+8,1);
  s+=rect(15.7,FL+10,.6,9.6,K,0)+rect(31.7,FL+10,.6,9.6,K,0)+rect(16,FL+10,10,.6,K,0)+rect(31.5,FL+10,.5,.6,K,0)+rect(0,FL+10,16,.25,K,0)+rect(32,FL+10,14,.25,K,0);
  s+=poly([[-1.25,10.98],[8,14.83],[16,11.5],[16,12.1],[8,15.45],[-1.25,11.6]],K,0)+poly([[32,11.5],[39,14.42],[47.25,10.98],[47.25,11.6],[39,15.04],[32,12.1]],K,0)+poly([[14.4,20.43],[21.5,23.4],[26.5,23.4],[33.6,20.43],[33.6,20.95],[26.6,23.95],[21.4,23.95],[14.4,20.95]],K,0);
  s+=rect(53.6,0,.8,6.5,K,0)+rect(53.4,6.5,1.2,.3,tile);
  const h=(FL+4.6)*FT;return {x0:mx(-2.6),x1:mx(54.6),top:24*FT,inner:s,person:mx(50.5),rooms:[['Living',mx(8),h],['Foyer',mx(21.5),(FL+7.3)*FT],['Tower retreat',mx(21.8),(FL+12.4)*FT],['Primary bedroom',mx(39),h]]}};

const build=(T,renderer)=>{
  const R=(s=>()=>(s=s*16807%2147483647)/2147483647),OX=23,OZ=13,aniso=renderer.capabilities.getMaxAnisotropy();
  const G={site:new T.Group(),g0:new T.Group(),g1:new T.Group(),roof:new T.Group()};
  // textures
  const pair=(px,draw)=>{const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=a.height=b.width=b.height=px;draw(a.getContext('2d'),b.getContext('2d'),px);
    const mk=(c,e)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=aniso;if(e)t.encoding=T.sRGBEncoding;return t};return [mk(a,1),mk(b,0)]};
  const speck=(c,px,n,r,cols,rnd,al=.12)=>{for(let i=0;i<n;i++){c.fillStyle=cols[(rnd()*cols.length)|0];c.globalAlpha=.04+rnd()*al;c.fillRect(rnd()*px,rnd()*px,r*(.5+rnd()),r*(.5+rnd()))}c.globalAlpha=1};
  const blot=(c,px,n,cols,rnd,r0,r1,al)=>{for(let i=0;i<n;i++){c.fillStyle=cols[(rnd()*cols.length)|0];c.globalAlpha=al;c.beginPath();c.ellipse(rnd()*px,rnd()*px,r0+rnd()*r1,(r0+rnd()*r1)*.6,rnd()*3,0,7);c.fill()}c.globalAlpha=1};
  const stuccoT=pair(512,(c,b,px)=>{const rnd=R(3);c.fillStyle='#e9dcc6';c.fillRect(0,0,px,px);b.fillStyle='#808080';b.fillRect(0,0,px,px);blot(c,px,300,['#e2d2b8','#efe4d2','#ddcdb2'],rnd,10,40,.25);blot(b,px,500,['#6a6a6a','#9a9a9a'],rnd,6,30,.35);speck(c,px,9000,2,['#c9b89c','#f6efe3'],rnd);speck(b,px,9000,2,['#000','#fff'],rnd,.3)});
  const tileT=pair(512,(c,b,px)=>{const rnd=R(7),cols=8,cw=px/cols,rows=6,rh=px/rows;c.fillStyle='#5a2a18';c.fillRect(0,0,px,px);b.fillStyle='#000';b.fillRect(0,0,px,px);
    for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){const x=i*cw,y=r*rh,hue=12+rnd()*12,l=36+rnd()*16;const g=c.createLinearGradient(x,0,x+cw,0);g.addColorStop(0,`hsl(${hue},55%,${l-14}%)`);g.addColorStop(.5,`hsl(${hue},58%,${l+6}%)`);g.addColorStop(1,`hsl(${hue},55%,${l-16}%)`);c.fillStyle=g;c.fillRect(x+1,y,cw-2,rh-3);
      const gb=b.createLinearGradient(x,0,x+cw,0);gb.addColorStop(0,'#222');gb.addColorStop(.5,'#fff');gb.addColorStop(1,'#222');b.fillStyle=gb;b.fillRect(x+1,y,cw-2,rh-3);c.fillStyle='rgba(30,12,6,.45)';c.fillRect(x,y+rh-5,cw,5)}
    speck(c,px,5000,2,['#2c140b','#e9b08a','#7a7a60'],rnd)});
  const oakT=pair(512,(c,b,px)=>{const rnd=R(5),n=6,bw=px/n;for(let i=0;i<n;i++){let y=-rnd()*px;while(y<px){const L=px*(.45+rnd()*.5);c.fillStyle=`hsl(${32+rnd()*6},${30+rnd()*12}%,${64+rnd()*10}%)`;c.fillRect(i*bw,y,bw,L);for(let k=0;k<12;k++){c.strokeStyle='rgba(110,75,40,.16)';c.lineWidth=1;const x=i*bw+rnd()*bw;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+rnd()*8-4,y+L/3,x+rnd()*8-4,y+L*2/3,x,y+L);c.stroke()}
    c.fillStyle='rgba(70,45,25,.5)';c.fillRect(i*bw,y,bw,2);b.fillStyle='#000';b.fillRect(i*bw,y,bw,2);y+=L}c.fillStyle='rgba(70,45,25,.5)';c.fillRect(i*bw,0,2,px);b.fillStyle='#000';b.fillRect(i*bw,0,2,px)}b.globalCompositeOperation='destination-over';b.fillStyle='#bbb';b.fillRect(0,0,px,px)});
  const travT=pair(512,(c,b,px)=>{const rnd=R(9),n=2,s=px/n;c.fillStyle='#bdb3a2';c.fillRect(0,0,px,px);b.fillStyle='#000';b.fillRect(0,0,px,px);for(let i=0;i<n;i++)for(let k=0;k<n;k++){c.fillStyle=`hsl(38,${24+rnd()*8}%,${76+rnd()*6}%)`;c.fillRect(i*s+2,k*s+2,s-4,s-4);b.fillStyle='#ccc';b.fillRect(i*s+2,k*s+2,s-4,s-4)}
    for(let i=0;i<80;i++){c.strokeStyle='rgba(150,125,95,.25)';c.lineWidth=1+rnd()*2;const y=rnd()*px;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(px/3,y+rnd()*20-10,px*2/3,y+rnd()*20-10,px,y+rnd()*10-5);c.stroke()}speck(c,px,3000,3,['#a7967c','#efe6d6'],rnd)});
  const bathT=pair(256,(c,b,px)=>{const rnd=R(13),n=4,s=px/n;c.fillStyle='#c9c4bb';c.fillRect(0,0,px,px);b.fillStyle='#000';b.fillRect(0,0,px,px);for(let i=0;i<n;i++)for(let k=0;k<n;k++){c.fillStyle=`hsl(40,8%,${86+rnd()*5}%)`;c.fillRect(i*s+1.5,k*s+1.5,s-3,s-3);b.fillStyle='#ddd';b.fillRect(i*s+1.5,k*s+1.5,s-3,s-3)}});
  const stoneT=pair(512,(c,b,px)=>{const rnd=R(21),rows=6,rh=px/rows;c.fillStyle='#8d8272';c.fillRect(0,0,px,px);b.fillStyle='#000';b.fillRect(0,0,px,px);for(let r=0;r<rows;r++){let x=-rnd()*80;while(x<px){const w=rh*(1.2+rnd()*1.8),h=rh*(.75+rnd()*.25);for(const dx of [0,-px,px]){c.fillStyle=`hsl(${34+rnd()*8},${16+rnd()*10}%,${58+rnd()*16}%)`;c.beginPath();c.roundRect?c.roundRect(x+dx+3,r*rh+3,w-6,h-6,8):c.rect(x+dx+3,r*rh+3,w-6,h-6);c.fill();b.fillStyle='#ddd';b.fillRect(x+dx+4,r*rh+4,w-8,h-8)}x+=w}}speck(c,px,7000,3,['#5f5548','#efe4cf'],rnd)});
  const gravT=pair(512,(c,b,px)=>{const rnd=R(25);c.fillStyle='#cdbf9f';c.fillRect(0,0,px,px);b.fillStyle='#777';b.fillRect(0,0,px,px);for(let i=0;i<16000;i++){const x=rnd()*px,y=rnd()*px,r=1+rnd()*3.5;c.fillStyle=`hsl(${30+rnd()*15},${12+rnd()*16}%,${58+rnd()*30}%)`;c.beginPath();c.ellipse(x,y,r,r*.75,rnd()*3,0,7);c.fill();b.fillStyle=rnd()<.5?'#fff':'#333';b.beginPath();b.arc(x,y,r*.8,0,7);b.fill()}});
  stuccoT.forEach(t=>t.repeat.set(1/7,1/7));
  const S=o=>new T.MeshStandardMaterial(Object.assign({envMapIntensity:.3},o));
  const M={stucco:S({map:stuccoT[0],bumpMap:stuccoT[1],bumpScale:.03,roughness:.95}),tile:S({map:tileT[0],bumpMap:tileT[1],bumpScale:.06,roughness:.8,side:T.DoubleSide}),oak:S({map:oakT[0],bumpMap:oakT[1],bumpScale:.01,roughness:.55,envMapIntensity:.5}),trav:S({map:travT[0],bumpMap:travT[1],bumpScale:.01,roughness:.4,envMapIntensity:.5}),
    btile:S({map:bathT[0],bumpMap:bathT[1],bumpScale:.01,roughness:.3,envMapIntensity:.6}),stone:S({map:stoneT[0],bumpMap:stoneT[1],bumpScale:.05,roughness:.95}),grav:S({map:gravT[0],bumpMap:gravT[1],bumpScale:.04,roughness:1}),
    glass:new T.MeshPhysicalMaterial({color:0x2a3438,metalness:.15,roughness:.04,clearcoat:.6,reflectivity:.6,envMapIntensity:1,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false}),
    steel:S({color:0x1d1d1c,metalness:.6,roughness:.45}),wood:S({color:0x7a5536,roughness:.6}),dkwood:S({color:0x4e3424,roughness:.6}),door:S({color:0x5a3620,roughness:.5}),paint:S({color:0xf1ede4,roughness:.7}),linen:S({color:0xe6dfd2,roughness:.95}),sofa:S({color:0xcfc4b0,roughness:.95}),olive:S({color:0x7b7f57,roughness:.95}),rust:S({color:0xa5583a,roughness:.9}),
    rug:S({color:0xcdbb9c,roughness:1}),rug2:S({color:0xa98c6a,roughness:1}),marble:S({color:0xefeae2,roughness:.25,envMapIntensity:.8}),cab:S({color:0x8f9a7c,roughness:.6}),white:S({color:0xf4f2ee,roughness:.3,envMapIntensity:.7}),black:S({color:0x222222,roughness:.4}),inox:S({color:0xb9bcbd,metalness:.8,roughness:.3,envMapIntensity:1}),
    leafO:[0x7d8a5e,0x8a9670,0x6e7a52].map(c=>S({color:c,roughness:.95,envMapIntensity:.2})),leafC:S({color:0x2c3a22,roughness:1,envMapIntensity:.15}),leaf:[0x3f5228,0x4a5f2c].map(c=>S({color:c,roughness:1,envMapIntensity:.2})),lav:S({color:0x7d78b3,roughness:1}),bou:S({color:0xc2306f,roughness:.9}),bark:S({color:0x5a4a3a,roughness:1}),pot:S({color:0xb77a56,roughness:.9}),
    lamp:S({color:0xffd9a0,emissive:0xffc070,emissiveIntensity:.8}),water:new T.MeshPhysicalMaterial({color:0x2b4a52,roughness:.03,clearcoat:1,envMapIntensity:1.2})};
  const uvBox=(g,w,h,d,tile)=>{const uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*dims[f][0]/tile,uv.getY(i)*dims[f][1]/tile)}};
  const TILEW={stone:3,grav:4,oak:6,trav:4,btile:2};
  const B=(par,w,h,d,x,y,z,m,sh=true)=>{const g=new T.BoxGeometry(w,h,d);const mm=typeof m==='string'?M[m]:m;if(typeof m==='string'&&TILEW[m])uvBox(g,w,h,d,TILEW[m]);g.translate(0,h/2,0);const o=new T.Mesh(g,mm);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;par.add(o);return o};
  const Cy=(par,rt,rb,h,x,y,z,m,seg=16)=>{const g=new T.CylinderGeometry(rt,rb,h,seg);g.translate(0,h/2,0);const o=new T.Mesh(g,typeof m==='string'?M[m]:m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;par.add(o);return o};
  const P3=(x,z)=>[x-OX,z-OZ];

  // ---- walls from data ----
  const shapeFor=(len,h,t,ops)=>{const sh=new T.Shape(),u0=-t/2,u1=len+t/2;sh.moveTo(u0,0);
    ops.filter(o=>o[4]!=='w').sort((a,b)=>a[0]-b[0]).forEach(o=>{const [off,w,,top,,ar]=o;const spr=ar?top-w/2:top;sh.lineTo(off,0);sh.lineTo(off,spr);if(ar)sh.absarc(off+w/2,spr,w/2,Math.PI,0,true);else sh.lineTo(off+w,spr);sh.lineTo(off+w,0)});
    sh.lineTo(u1,0);sh.lineTo(u1,h);sh.lineTo(u0,h);sh.lineTo(u0,0);
    ops.filter(o=>o[4]==='w').forEach(o=>{const [off,w,sill,top,,ar]=o,spr=ar?top-w/2:top,p=new T.Path();p.moveTo(off,sill);p.lineTo(off+w,sill);p.lineTo(off+w,spr);if(ar)p.absarc(off+w/2,spr,w/2,0,Math.PI,false);else p.lineTo(off,spr);p.lineTo(off,sill);sh.holes.push(p)});
    return sh};
  const openShape=(o)=>{const [off,w,sill,top,,ar]=o,spr=ar?top-w/2:top,s=new T.Shape();s.moveTo(off,sill);s.lineTo(off+w,sill);s.lineTo(off+w,spr);if(ar)s.absarc(off+w/2,spr,w/2,0,Math.PI,false);else s.lineTo(off,spr);s.lineTo(off,sill);return s};
  const muntins=(par,o,cols,rowH)=>{const [off,w,sill,top,,ar]=o,spr=ar?top-w/2:top,r=w/2,c=off+w/2,bar=(bw,bh,x,y)=>B(par,bw,bh,.1,x,y,0,'steel',false);
    bar(w,.09,c,sill);bar(.09,spr-sill,off+.045,sill);bar(.09,spr-sill,off+w-.045,sill);if(!ar)bar(w,.09,c,spr-.09);
    for(let i=1;i<cols;i++){const u=off+i*w/cols,tp=ar?spr+Math.sqrt(Math.max(0,r*r-(u-c)**2)):spr;bar(.06,tp-sill,u,sill)}
    for(let v=sill+rowH;v<spr-.2;v+=rowH)bar(w,.06,c,v);
    if(ar){const tg=new T.Mesh(new T.TorusGeometry(r-.045,.05,6,28,Math.PI),M.steel);tg.position.set(c,spr,0);par.add(tg);bar(w,.06,c,spr)}};
  const lev=[{base:FL,g:G.g0},{base:FL+10,g:G.g1}];
  WALLS.forEach(w=>{const [id,ax,az,bx,bz,t,h,L,ops]=w,dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz),ext=id[0]!=='I';
    const geo=new T.ExtrudeGeometry(shapeFor(len,h,t,ops),{depth:t,bevelEnabled:false,curveSegments:18});geo.translate(0,0,-t/2);
    const mesh=new T.Mesh(geo,M.stucco);mesh.castShadow=mesh.receiveShadow=true;const [X,Z]=P3(ax,az);mesh.position.set(X,lev[L].base,Z);mesh.rotation.y=-Math.atan2(dz,dx);lev[L].g.add(mesh);
    ops.forEach(o=>{const [off,ow,sill,top,k,ar,tag,sw]=o;
      if(k==='w'){const gl=new T.Mesh(new T.ShapeGeometry(openShape(o),18),M.glass);mesh.add(gl);muntins(mesh,o,ar?4:2,ar?1.6:top-sill>3?(top-sill)/2:9)}
      if(k==='d'&&(tag==='D1'||tag==='D9')){const spr=ar?top-ow/2:top;[0,1].forEach(i=>{const lf=new T.Group();lf.position.set(off+i*ow/2,sill,0);mesh.add(lf);B(lf,ow/2-.04,spr-sill,.16,ow/4,0,0,tag==='D1'?'door':'steel');B(lf,ow/2-.55,spr-sill-1.6,.2,ow/4,1.0,0,M.glass,false);if(tag==='D1')[1,2].forEach(i=>B(lf,ow/2-.55,.06,.22,ow/4,1+i*(spr-sill-1.6)/3,0,'door',false))});
        const gl=new T.Mesh(new T.ShapeGeometry(openShape([off,ow,spr,top,'w',1]),18),M.glass);mesh.add(gl);B(mesh,ow,.12,.2,off+ow/2,spr-.06,0,tag==='D1'?'door':'steel');
        if(tag==='D9'){const rail=new T.Group();rail.position.set(off+ow/2,sill,-(t/2+.55));mesh.add(rail);B(rail,ow+1.2,.12,1,0,-.2,.4,'stone');B(rail,ow+1,.07,.07,0,3.1,0,'steel');for(let i=0;i<=12;i++)B(rail,.04,3.1,.04,-ow/2-.5+i*(ow+1)/12,0,0,'steel',false);[-1,1].forEach(sd=>{B(rail,.07,.07,.6,sd*(ow/2+.5),3.1,.3,'steel')})}}
      else if(k==='d'){const lf=new T.Group();lf.position.set(off,0,0);lf.rotation.y=-(sw||1)*1.2;mesh.add(lf);B(lf,ow-.05,top-.03,.14,ow/2,0,0,ext?'black':'paint');B(lf,.06,.06,.25,ow-.3,3,0,'inox',false)}
    })});
  // gables (ground roofs) and tower floor
  const GABLE=[[0,0,16,3.33],[32,0,14,2.92],[0,28,16,3.33],[16,28,16,3.33],[32,28,14,2.92]];
  GABLE.forEach(([x,z,sp,rise])=>{const sh=new T.Shape();sh.moveTo(-.3,0);sh.lineTo(sp+.3,0);sh.lineTo(sp/2,rise+.12);sh.lineTo(-.3,0);const g=new T.ExtrudeGeometry(sh,{depth:EXT,bevelEnabled:false});g.translate(0,0,-EXT/2);const m=new T.Mesh(g,M.stucco);m.castShadow=m.receiveShadow=true;const [X,Z]=P3(x,z);m.position.set(X,FL+10,Z);G.roof.add(m)});
  {const sh=new T.Shape();sh.moveTo(16,-2);sh.lineTo(32,-2);sh.lineTo(32,9);sh.lineTo(16,9);sh.lineTo(16,-2);const hl=new T.Path();hl.moveTo(26,3);hl.lineTo(26,8.5);hl.lineTo(31.5,8.5);hl.lineTo(31.5,3);hl.lineTo(26,3);sh.holes.push(hl);
   const g=new T.ExtrudeGeometry(sh,{depth:.6,bevelEnabled:false});g.rotateX(Math.PI/2);g.translate(-OX,FL+10.6,-OZ);const m=new T.Mesh(g,M.paint);m.receiveShadow=m.castShadow=true;G.g1.add(m);
   const fg=new T.ShapeGeometry(sh);fg.rotateX(Math.PI/2);const uv=fg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/6,uv.getY(i)/6);fg.translate(-OX,FL+10.62,-OZ);const f=new T.Mesh(fg,M.oak.clone());f.material.side=T.DoubleSide;f.receiveShadow=true;G.g1.add(f)}
  // floors + foundation
  ROOMS.forEach(r=>{const w=r.x1-r.x0,d=r.z1-r.z0,g=new T.PlaneGeometry(w,d),tl=TILEW[r.f==='tile'?'btile':r.f],uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/tl,uv.getY(i)*d/tl);
    if(r.L)return;const m=new T.Mesh(g,M[r.f==='tile'?'btile':r.f]);m.rotation.x=-Math.PI/2;const [X,Z]=P3((r.x0+r.x1)/2,(r.z0+r.z1)/2);m.position.set(X,FL+.01,Z);m.receiveShadow=true;G.g0.add(m)});
  [[0,0,16,28],[16,-2,16,30],[32,0,14,28]].forEach(([x,z,w,d])=>{const [X,Z]=P3(x+w/2,z+d/2);B(G.site,w+EXT,FL,d+EXT,X,0,Z,'stone')});

  // ---- furniture ----
  const lampAt=(p,x,y,z)=>{Cy(p,.08,.12,1,x,y,z,'dkwood',8);Cy(p,.35,.55,.7,x,y+1,z,'lamp',16)};
  const BUILD={
    sofa:(p,w,d)=>{B(p,w,1.4,d,0,0,0,'sofa');B(p,w,1.3,.7,0,1.4,-d/2+.35,'sofa');[-1,1].forEach(s=>B(p,.55,.7,d,s*(w/2-.27),1.4,0,'sofa'));const n=3;for(let i=0;i<n;i++)B(p,(w-1.2)/n-.08,.35,d-.9,-w/2+.6+(i+.5)*(w-1.2)/n,1.4,.35,'linen')},
    arm:(p,w,d)=>{B(p,w,1.4,d,0,0,0,'olive');B(p,w,1.3,.55,0,1.4,-d/2+.27,'olive');[-1,1].forEach(s=>B(p,.45,.6,d,s*(w/2-.22),1.4,0,'olive'));B(p,w-1,.3,d-.7,0,1.4,.3,'linen')},
    daybed:(p,w,d)=>{B(p,w,1.2,d,0,0,0,'dkwood');B(p,w-.2,.6,d-.2,0,1.2,0,'linen');B(p,w,1.6,.4,0,1.2,-d/2+.2,'dkwood');[0,1,2].forEach(i=>B(p,1.6,.9,.5,-2+i*2,1.8,-d/2+.6,'olive'))},
    coffee:(p,w,d)=>{B(p,w,.15,d,0,1.2,0,'dkwood');B(p,w-.5,1.2,d-.5,0,0,0,'dkwood')},
    rug:(p,w,d)=>{B(p,w,.04,d,0,.005,0,'rug',false);B(p,w-1,.045,d-1,0,.005,0,'rug2',false)},
    rugR:(p,w)=>{const m=new T.Mesh(new T.CylinderGeometry(w/2,w/2,.04,40),M.rug2);m.position.y=.02;m.receiveShadow=true;p.add(m)},
    console:(p,w,d)=>{B(p,w,.12,d,0,2.6,0,'dkwood');[-1,1].forEach(s=>B(p,.15,2.6,d-.1,s*(w/2-.2),0,0,'dkwood'));lampAt(p,w/2-.8,2.72,0)},
    bench:(p,w,d)=>{B(p,w,.25,d,0,1.3,0,'wood');[-1,1].forEach(s=>B(p,.2,1.3,d-.2,s*(w/2-.2),0,0,'wood'));B(p,w-.6,.25,d-.3,0,1.55,0,'linen')},
    plant:(p,w)=>{Cy(p,w*.42,w*.32,1.4,0,0,0,'pot',14);for(let i=0;i<5;i++){const m=new T.Mesh(blobs[i%3],M.leafO[i%3]);m.scale.setScalar(w*.32);m.position.set((i%2-.5)*w*.3,2.4+i*.45,((i>>1)%2-.5)*w*.3);m.castShadow=true;p.add(m)}Cy(p,.06,.08,2.4,0,1.2,0,'bark',6)},
    table:(p,w,d)=>{B(p,w,.17,d,0,2.33,0,'wood');[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>B(p,.25,2.33,.25,a*(w/2-.35),0,b*(d/2-.35),'wood'))},
    chair:(p,w,d)=>{B(p,w,.15,d,0,1.45,0,'wood');B(p,w-.2,.2,d-.2,0,1.6,0,'linen');B(p,w,1.6,.14,0,1.6,-d/2+.07,'wood');[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>B(p,.12,1.45,.12,a*(w/2-.1),0,b*(d/2-.1),'wood',false))},
    side:(p,w,d)=>{B(p,w,2.7,d,0,0,0,'dkwood');B(p,w+.1,.1,d+.1,0,2.7,0,'dkwood');lampAt(p,-w/2+.9,2.8,0);Cy(p,.4,.3,.4,w/4,2.8,0,'pot')},
    fridge:(p,w,d)=>{B(p,w,6.4,d,0,0,0,'inox');B(p,.06,2.4,.1,.15,3.4,d/2+.03,'black',false)},
    counter:(p,w,d)=>{B(p,w,2.9,d,0,0,0,'cab');B(p,w+.05,.12,d+.1,0,2.9,.05,'marble');B(p,w,.35,d-.3,0,0,-.15,'black',false)},
    sink:(p,w,d)=>{B(p,w,.06,d,0,3.0,0,'inox',false);Cy(p,.05,.05,1.2,0,3.02,-d/2+.15,'steel',8)},
    range:(p,w,d)=>{B(p,w,.08,d-.2,0,3.0,0,'black',false)},
    upper:(p,w,d)=>{B(p,w,2.6,d,0,5,0,'cab')},
    hood:(p,w,d)=>{B(p,w,1.1,d,0,6.0,0,'stucco');B(p,w*.55,2.9,d*.7,0,7.1,-.1,'stucco')},
    island:(p,w,d)=>{B(p,w,2.9,d-.6,0,0,.3,'cab');B(p,w+.3,.14,d,0,2.9,0,'marble');[-2.3,0,2.3].forEach(x=>{const l=new T.Group();l.position.set(x,6.6,0);p.add(l);Cy(l,.02,.02,2.2,0,0,0,'steel',6);Cy(l,.45,.25,.55,0,-.5,0,'steel',16);Cy(l,.3,.3,.04,0,-.52,0,'lamp',16)})},
    stool:(p,w)=>{Cy(p,w/2,w/2,.18,0,2.3,0,'linen');[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>B(p,.08,2.3,.08,a*w*.3,0,b*w*.3,'steel',false))},
    bed:(p,w,d)=>{B(p,w,1,d,0,0,0,'dkwood');B(p,w-.15,.8,d-.3,0,1,.1,'white');B(p,w,.3,d*.6,0,1.75,d*.18,'linen');[-1,1].forEach(s=>B(p,w/2-.35,.45,1.05,s*w/4,1.8,-d/2+.85,'white'));B(p,w*.9,.25,1.2,0,1.78,d*.42,'olive');B(p,w+.3,4.2,.3,0,0,-d/2-.15,'dkwood')},
    night:(p,w,d)=>{B(p,w,2,d,0,0,0,'dkwood');lampAt(p,0,2,0)},
    dresser:(p,w,d)=>{B(p,w,2.8,d,0,0,0,'dkwood');for(let i=0;i<3;i++)B(p,w-.3,.04,.03,0,.7+i*.8,d/2+.01,'black',false);Cy(p,.25,.2,.8,w/3,2.8,0,'pot')},
    desk:(p,w,d)=>{B(p,w,.12,d,0,2.4,0,'wood');[-1,1].forEach(s=>B(p,.15,2.4,d-.1,s*(w/2-.15),0,0,'wood'));lampAt(p,w/2-.6,2.52,-.3);B(p,1.2,.05,.9,-.6,2.52,.1,'black',false)},
    shower:(p,w,d)=>{B(p,w,.15,d,0,0,0,'white');B(p,w,7,.06,0,.15,d/2,M.glass,false);B(p,.06,7,d,w/2,.15,0,M.glass,false);Cy(p,.25,.25,.05,0,6.8,-d/2+.6,'inox')},
    toilet:(p,w,d)=>{B(p,w*.8,1.3,d*.65,0,0,.15,'white');B(p,w,1.3,.55,0,1.1,-d/2+.27,'white');Cy(p,.45,.4,.1,0,1.3,.2,'white',20)},
    vanity:(p,w,d)=>{B(p,w,2.6,d,0,0,0,'dkwood');B(p,w+.05,.15,d+.05,0,2.6,0,'marble');const n=w>3.5?2:1;for(let i=0;i<n;i++){const x=n>1?(i-.5)*w/2:0;Cy(p,.55,.45,.35,x,2.75,.1,'white',20);B(p,1.4,2.2,.06,x,3.7,-d/2+.05,'inox')}},
    shelf:(p,w,d)=>{B(p,w,7.2,.1,0,0,-d/2+.05,'paint');[0,1.4,4.6,5.8,7.1].forEach(y=>B(p,w,.08,d,0,y,0,'wood'));B(p,w,.05,.05,0,5.5,0,'inox',false);for(let i=0;i<9;i++)B(p,.12,1.6+((i*7)%5)*.15,d*.6,-w/2+.5+i*w/9,3.9-((i*7)%5)*.15,0,i%2?'olive':'linen')},
    washer:(p,w,d)=>{B(p,w,3.1,d,0,0,0,'white');Cy(p,.75,.75,.05,0,1.5,d/2,'black',24).rotation.x=Math.PI/2},
    wh:(p,w)=>{Cy(p,w/2,w/2,5,0,0,0,'white',24)},
    ahu:(p,w,d)=>{B(p,w,5.5,d,0,0,0,'inox')},
    fire:(p,w,d)=>{B(p,w,4.5,d,0,0,0,'stone');B(p,w*.5,2.6,.1,0,.3,d/2,'black',false);B(p,w+.6,.35,d+.4,0,4.5,.15,'dkwood');B(p,w*.8,5,d*.8,0,4.85,-.1,'stucco');B(p,2.4,1.6,.08,1,5.6,d/2+.04,'olive',false)},
    spiral:(p,w,lvl)=>{const r=w/2,n=14,riseH=10.6/n;Cy(p,.18,.18,10.6+3,0,0,0,'steel',12);for(let i=0;i<n;i++){const tr=new T.Group();tr.position.y=(i+1)*riseH-.12;tr.rotation.y=-i*(Math.PI*1.8/n);p.add(tr);
        const g=new T.CylinderGeometry(r,r,.12,24,1,false,0,Math.PI*2/n*1.25);const m=new T.Mesh(g,M.wood);m.castShadow=m.receiveShadow=true;tr.add(m);B(tr,.05,3,.05,Math.sin(Math.PI*2/n*.6)*(r-.1),0,Math.cos(Math.PI*2/n*.6)*(r-.1),'steel',false)}
      const pts=[];for(let i=0;i<=60;i++){const a=-i/60*Math.PI*1.8+Math.PI*2/14*.6;pts.push(new T.Vector3(Math.sin(a)*(r-.1),3+riseH*(1+i/60*13),Math.cos(a)*(r-.1)))}p.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),80,.05,6),M.steel))},
    guard:(p,w)=>{const r=w/2;[[0,r,w,.05],[r,0,.05,w],[0,-r,w,.05]].forEach(([x,z,a,b])=>{B(p,a,.07,b,x,3,z,'steel');const n=Math.round(Math.max(a,b)/.35);for(let i=0;i<=n;i++){const t=-Math.max(a,b)/2+i*Math.max(a,b)/n;B(p,.04,3,.04,a>b?x+t:x,0,a>b?z:z+t,'steel',false)}})}
  };
  // vegetation helpers (also used by planters)
  const blob=k=>{const g=new T.IcosahedronGeometry(1,2),p=g.attributes.position,v=new T.Vector3(),n=[];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const f=1+.16*Math.sin(v.x*4.1+k)*Math.cos(v.y*3.3-k)+.1*Math.sin(v.z*5.7+k*2);n.push(...v.clone().normalize().toArray());v.multiplyScalar(f);p.setXYZ(i,v.x,v.y,v.z)}g.setAttribute('normal',new T.Float32BufferAttribute(n,3));return g};
  const blobs=[blob(1),blob(2.3),blob(3.7)];
  FURN.forEach(f=>{const [t,x,z,r,L,w,d]=f,g=new T.Group(),[X,Z]=P3(x,z);g.position.set(X,L?FL+10.62:FL+.02,Z);g.rotation.y=r*Math.PI/180;if(t==='spiral')g.position.y=FL;BUILD[t](g,w,d);(L?G.g1:G.g0).add(g)});

  // ---- roofs ----
  const roofPoly=(pts,eave)=>{const v=pts.map(p=>new T.Vector3(p[0]-OX,p[1],p[2]-OZ)),e=new T.Vector3(...eave).normalize(),n=new T.Vector3().subVectors(v[1],v[0]).cross(new T.Vector3().subVectors(v[2],v[0])).normalize(),sl=new T.Vector3().crossVectors(n,e).normalize();
    const pos=[],uv=[];for(let i=1;i<v.length-1;i++)for(const q of [v[0],v[i],v[i+1]]){pos.push(q.x,q.y,q.z);uv.push(q.dot(e)/3.2,q.dot(sl)/3.2)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();const m=new T.Mesh(g,M.tile);m.castShadow=m.receiveShadow=true;G.roof.add(m);
    const lift=new T.Mesh(g,M.tile);lift.position.y=-.35;lift.material=M.dkwood;G.roof.add(lift)};
  const E=FL+10,PT=5/12,O=1.25;
  const gable=(x0,x1,z0,z1,ovL,ovR)=>{const xm=(x0+x1)/2,rh=E+(xm-x0)*PT;roofPoly([[x0-ovL,E-ovL*PT,z0],[xm,rh,z0],[xm,rh,z1],[x0-ovL,E-ovL*PT,z1]],[0,0,1]);roofPoly([[xm,rh,z0],[x1+ovR,E-ovR*PT,z0],[x1+ovR,E-ovR*PT,z1],[xm,rh,z1]],[0,0,1]);
    const rc=new T.Mesh(new T.CylinderGeometry(.3,.3,z1-z0,10),M.tile);rc.rotation.x=Math.PI/2;rc.position.set(xm-OX,rh+.05,(z0+z1)/2-OZ);rc.castShadow=true;G.roof.add(rc)};
  gable(0,16,-1,29,O,0);gable(16,32,9,29,0,0);gable(32,46,-1,29,0,O);
  {const e2=FL+10+9.6,oo=1.6,x0=16-oo,x1=32+oo,z0=-2-oo,z1=9+oo,hr=(z1-z0)/2,ry=e2-oo*PT+hr*PT,y0=e2-oo*PT,zm=(z0+z1)/2;
   roofPoly([[x0,y0,z0],[x1,y0,z0],[x1-hr,ry,zm],[x0+hr,ry,zm]],[1,0,0]);roofPoly([[x1,y0,z1],[x0,y0,z1],[x0+hr,ry,zm],[x1-hr,ry,zm]],[-1,0,0]);
   roofPoly([[x0,y0,z1],[x0,y0,z0],[x0+hr,ry,zm]],[0,0,-1]);roofPoly([[x1,y0,z0],[x1,y0,z1],[x1-hr,ry,zm]],[0,0,1]);
   const [X,Z]=P3(16,-2);for(let i=0;i<=8;i++){B(G.roof,.35,.35,.9,X+i*2,e2-.45,Z-.45,'dkwood')}}
  // chimney
  {const [X,Z]=P3(-1.45,8);B(G.site,2.3,16,3,X,0,Z,'stucco');B(G.site,2.8,.3,3.5,X,16,Z,'stucco');B(G.site,1.4,1,1.8,X,16.3,Z,'stucco');B(G.site,2.6,.25,3.2,X,17.3,Z,'tile')}

  // ---- site ----
   {const pv=(x0,z0,x1,z1,mat,tl,y=.03)=>{const w=x1-x0,d=z1-z0,gg=new T.PlaneGeometry(w,d),u=gg.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/tl,u.getY(i)*d/tl);const mm=new T.Mesh(gg,M[mat]);mm.rotation.x=-Math.PI/2;const [X,Z]=P3((x0+x1)/2,(z0+z1)/2);mm.position.set(X,y,Z);mm.receiveShadow=true;G.site.add(mm)};
   pv(-12,-30,62,-1.5,'grav',4);pv(46,0,54,28,'grav',4);pv(16,28.3,32,34,'trav',4)}
  // steps + landing
  for(let i=0;i<3;i++){const [X,Z]=P3(24,-2-1.33*(i+.5));B(G.site,7.5,FL-i*.5,1.33,X,0,Z,'stone')}
  // stone planters front
  [[1,15],[33,45]].forEach(([a,b])=>{const [X,Z]=P3((a+b)/2,-2.2);B(G.site,b-a,1.6,2.6,X,0,Z,'stone')});
  // courtyard walls + gate
  [['C1',46,0,54,0,8,[[2,4,0,7,'d',1]]],['C2',54,0,54,28,6.5,[]],['C3',54,28,46,28,6.5,[]]].forEach(([,ax,az,bx,bz,h,ops])=>{const dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz),geo=new T.ExtrudeGeometry(shapeFor(len,h,.8,ops),{depth:.8,bevelEnabled:false,curveSegments:18});geo.translate(0,0,-.4);
    const m=new T.Mesh(geo,M.stucco);m.castShadow=m.receiveShadow=true;const [X,Z]=P3(ax,az);m.position.set(X,0,Z);m.rotation.y=-Math.atan2(dz,dx);G.site.add(m);B(m,len+.8,.25,1.1,len/2,h,0,'tile');
    if(ops.length){for(let i=0;i<=10;i++){const u=2+.2+i*.36,tp=5+Math.sqrt(Math.max(0,4-(u-4)**2))-.1;B(m,.05,tp,.05,u,0,0,'steel',false)}B(m,4,.07,.07,4,3.4,0,'steel');for(let i=0;i<12;i++){const b=new T.Mesh(blobs[i%3],M.leaf[i%2]);b.scale.set(.9,.6,.7);b.position.set(.5+i*.65,h+.4+(i%3)*.2,-.3);m.add(b)}}});
  {const [X,Z]=P3(50,18);Cy(G.site,1.6,1.8,1.4,X,0,Z,'stone',24);Cy(G.site,1.35,1.35,.05,X,1.36,Z,'water',24);Cy(G.site,.25,.35,2.4,X,0,Z,'stone',12)}
  // lanterns
  [[20.6,-2.4],[27.4,-2.4]].forEach(([x,z])=>{const [X,Z]=P3(x,z);B(G.site,.5,.8,.5,X,FL+6.2,Z-.1,'lamp',false);B(G.site,.6,.12,.6,X,FL+7,Z-.1,'steel',false);B(G.site,.12,.5,.4,X,FL+6.5,Z+.15,'steel',false)});
  // planting
  const rnd=R(91);
  const cypress=(x,z,h,par=G.site)=>{const g=new T.Group();for(let i=0;i<6;i++){const m=new T.Mesh(blobs[i%3],M.leafC);const k=1-i/7;m.scale.set(.95*k+.25,h/5.2,.95*k+.25);m.position.y=h*(.2+i*.13);m.castShadow=true;g.add(m)}const [X,Z]=P3(x,z);g.position.set(X,0,Z);par.add(g)};
  const olive=(x,z,s,par=G.site,y=0)=>{const g=new T.Group();const t1=Cy(g,.12*s,.22*s,2.6*s,0,0,0,'bark',7);t1.rotation.z=.18;const t2=Cy(g,.1*s,.15*s,2*s,.2*s,1.4*s,0,'bark',7);t2.rotation.z=-.4;
    for(let i=0;i<9;i++){const m=new T.Mesh(blobs[i%3],M.leafO[i%3]);const r=(.7+rnd()*.5)*s;m.scale.set(r,r*.7,r);m.position.set((rnd()-.5)*2.4*s,(2.8+rnd()*1.2)*s,(rnd()-.5)*2.4*s);m.castShadow=true;g.add(m)}const [X,Z]=P3(x,z);g.position.set(X,y,Z);par.add(g)};
  const spikeG=new T.CylinderGeometry(.035,.05,.7,5);spikeG.translate(0,.35,0);const lav=(x,z)=>{const [X,Z]=P3(x,z);const g=new T.Group();g.position.set(X,1.55,Z);const b=new T.Mesh(blobs[0],M.leafO[1]);b.scale.set(.55,.32,.55);b.position.y=.2;g.add(b);for(let i=0;i<9;i++){const sp=new T.Mesh(spikeG,M.lav);const a=i/9*6.28,r=.12+rnd()*.28;sp.position.set(Math.cos(a)*r,.35,Math.sin(a)*r);sp.rotation.set(Math.sin(a)*.35,0,-Math.cos(a)*.35);sp.scale.y=.7+rnd()*.6;g.add(sp)}G.site.add(g)};
  for(let x=1.5;x<14.8;x+=.9)for(const z of [-1.4,-2.2,-3.0])lav(x+(rnd()-.5)*.3,z+(rnd()-.5)*.2);
  for(let x=33.5;x<44.8;x+=.9)for(const z of [-1.4,-2.2,-3.0])if(x<37.8||x>41.2)lav(x+(rnd()-.5)*.3,z);
  olive(39.5,-2.2,.9,G.site,1.6);[[19.4,-3.6],[28.6,-3.6]].forEach(([x,z])=>{const [X,Z]=P3(x,z);Cy(G.site,.85,.6,1.7,X,0,Z,'pot',16);olive(x,z,.55,G.site,1.5)});
  cypress(-3.5,-1.5,17);cypress(-3,4,15);cypress(-3,25,16);cypress(49,-2,15);cypress(56,4,18);cypress(56,22,16);olive(50,9,1.3);olive(-6,14,1.4);
  {for(let i=0;i<46;i++){const h=rnd(),m=new T.Mesh(blobs[i%3],rnd()<.62?M.bou:M.leaf[i%2]);const s=.3+rnd()*.35;m.scale.set(s,s,s*.55);const x=15.6-h*h*7-rnd()*1.6+(h>.75?(h-.75)*14:0),y=FL+1.2+h*8.4+rnd()*.6;const [X,Z]=P3(x,-.45-rnd()*.25);m.position.set(X,y,Z);m.castShadow=true;G.site.add(m)}}

  // join each layer's meshes by material: the model is ~2,000 small parts, far too many to draw one by one
  Object.values(G).forEach(g=>{g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),sets=new Map(),old=[];
    g.traverse(o=>{if(!o.isMesh)return;old.push(o.geometry);const key=o.material.uuid+(o.castShadow?1:0);if(!sets.has(key))sets.set(key,{mat:o.material,cast:o.castShadow,parts:[]});
      const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));sets.get(key).parts.push(q)});
    while(g.children.length)g.remove(g.children[0]);
    sets.forEach(({mat,cast,parts})=>{const n=parts.reduce((a,q)=>a+q.attributes.position.count,0),pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let k=0;
      parts.forEach(q=>{const A=q.attributes;pos.set(A.position.array,k*3);nor.set(A.normal.array,k*3);if(A.uv)uv.set(A.uv.array,k*2);k+=A.position.count;q.dispose()});
      const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(pos,3));q.setAttribute('normal',new T.BufferAttribute(nor,3));q.setAttribute('uv',new T.BufferAttribute(uv,2));
      const m=new T.Mesh(q,mat);m.castShadow=cast;m.receiveShadow=true;g.add(m)});
    new Set(old).forEach(q=>q.dispose())});
  const group=new T.Group();group.scale.set(FT,FT,-FT);Object.values(G).forEach(g=>group.add(g));
  M.glass.emissive=new T.Color(0xffa94f);M.glass.emissiveIntensity=0;
  return {group,layers:G,
    // n: 0 by day, 1 by night
    setNight:n=>{M.glass.emissiveIntensity=.6*n;M.glass.opacity=.42+.2*n;M.lamp.emissiveIntensity=.8+1.2*n},
    // warm lights, metres: entry lanterns, living room, primary bedroom, tower
    lamps:[[24,8,-4],[8,8.5,8],[39,8.5,7],[22,18,4]].map(([x,y,z])=>[(x-OX)*FT,y*FT,-(z-OZ)*FT])};
};
return {build,floors,elev,section,areaM2:ROOMS.reduce((a,r)=>a+(r.x1-r.x0)*(r.z1-r.z0),0)*FT*FT,
  views:[['ext','Exterior',{r:26,h:6,y:3.2,up:{g1:0,roof:0}}],['tower','Tower floor',{r:15,h:17,y:2.6,up:{g1:0,roof:1}}],['ground','Ground floor',{r:15,h:19,y:.6,up:{g1:1,roof:1}}]]};
})();
