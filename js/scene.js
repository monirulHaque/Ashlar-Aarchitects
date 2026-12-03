// The 3D site scene: one WebGL stage, shown on the landing view and moved into whichever project page is open.
window.Scene3D=(()=>{
const $=id=>document.getElementById(id),root=document.documentElement,stage=$('stage'),OC=window.OliveCourt;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
try{
  if(!window.THREE)throw new Error('three.js did not load');
  const T=THREE,R=(s=>()=>(s=s*16807%2147483647)/2147483647);
  const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  stage.prepend(renderer.domElement);
  const aniso=renderer.capabilities.getMaxAnisotropy();
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.5,6000);

  // procedural textures: colour + bump from one drawing pass
  const pair=(px,draw,srgb=true)=>{const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=a.height=b.width=b.height=px;
    draw(a.getContext('2d'),b.getContext('2d'),px);
    const mk=(c,enc)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=aniso;if(enc)t.encoding=T.sRGBEncoding;return t};
    return [mk(a,srgb),mk(b,false)]};
  const speck=(c,px,n,r,cols,rnd)=>{for(let i=0;i<n;i++){c.fillStyle=cols[(rnd()*cols.length)|0];c.globalAlpha=.05+rnd()*.12;c.fillRect(rnd()*px,rnd()*px,r*(.5+rnd()),r*(.5+rnd()))}c.globalAlpha=1};
  const shade=(h,l,rnd,v)=>`hsl(${h},${18+rnd()*8}%,${l+(rnd()-.5)*v}%)`;
  const stoneTx=pair(1024,(c,b,px)=>{const rnd=R(11),rows=10,rh=px/rows,j=5;
    c.fillStyle='#a99f8c';c.fillRect(0,0,px,px);b.fillStyle='#000';b.fillRect(0,0,px,px);
    for(let r=0;r<rows;r++){let x=-rnd()*120;while(x<px){const w=rh*(1.6+rnd()*2.2),y=r*rh;
      for(const dx of [0,-px,px]){c.fillStyle=shade(36,67,rnd,8);c.fillRect(x+dx+j/2,y+j/2,w-j,rh-j);
        const g=c.createLinearGradient(0,y,0,y+rh);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(0,0,0,.10)');c.fillStyle=g;c.fillRect(x+dx+j/2,y+j/2,w-j,rh-j);
        b.fillStyle=`rgb(${200+rnd()*40|0},${200|0},200)`;b.fillRect(x+dx+j/2,y+j/2,w-j,rh-j)}x+=w}}
    speck(c,px,9000,3,['#6d6455','#f3ebdc','#8e8471'],rnd);speck(b,px,6000,3,['#000','#fff'],rnd)});
  const concTx=pair(512,(c,b,px)=>{const rnd=R(5);c.fillStyle='#bdb9b1';c.fillRect(0,0,px,px);b.fillStyle='#bbb';b.fillRect(0,0,px,px);
    for(let i=0;i<260;i++){c.fillStyle=rnd()<.5?'#a9a59c':'#cdc9c1';c.globalAlpha=.08;c.beginPath();c.arc(rnd()*px,rnd()*px,10+rnd()*50,0,7);c.fill()}c.globalAlpha=1;
    speck(c,px,5000,2,['#8f8b83','#e0ddd6'],rnd);
    c.strokeStyle='rgba(70,66,60,.35)';b.strokeStyle='#555';c.lineWidth=b.lineWidth=2;
    for(const k of [0,px/2]){for(const x of [c,b]){x.beginPath();x.moveTo(0,k+1);x.lineTo(px,k+1);x.moveTo(k+1,0);x.lineTo(k+1,px);x.stroke()}}
    for(let i=0;i<4;i++)for(let k=0;k<4;k++){const x=px/8+i*px/4,y=px/8+k*px/4;for(const z of [c,b]){z.fillStyle=z===c?'#6f6b64':'#333';z.beginPath();z.arc(x,y,4,0,7);z.fill()}}});
  const woodTx=pair(512,(c,b,px)=>{const rnd=R(9),n=20,bw=px/n;
    for(let i=0;i<n;i++){c.fillStyle=`hsl(${26+rnd()*8},${32+rnd()*14}%,${38+rnd()*12}%)`;c.fillRect(i*bw,0,bw,px);b.fillStyle='#ccc';b.fillRect(i*bw,0,bw,px);
      for(let k=0;k<14;k++){c.strokeStyle=rnd()<.5?'rgba(60,35,18,.25)':'rgba(255,220,170,.12)';c.lineWidth=1+rnd()*1.5;const x=i*bw+rnd()*bw;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+rnd()*6-3,px/3,x+rnd()*6-3,px*2/3,x,px);c.stroke()}
      c.fillStyle='rgba(25,15,8,.75)';c.fillRect(i*bw,0,2,px);b.fillStyle='#000';b.fillRect(i*bw,0,3,px)}});
  const paveTx=pair(512,(c,b,px)=>{const rnd=R(3),n=5,s=px/n;c.fillStyle='#7d7970';c.fillRect(0,0,px,px);b.fillStyle='#000';b.fillRect(0,0,px,px);
    for(let i=0;i<n;i++)for(let k=0;k<n;k++){c.fillStyle=`hsl(40,6%,${66+(rnd()-.5)*8}%)`;c.fillRect(i*s+2,k*s+2,s-4,s-4);b.fillStyle='#ddd';b.fillRect(i*s+2,k*s+2,s-4,s-4)}
    speck(c,px,4000,2,['#5d5a54','#d8d4cb'],rnd)});
  const grassTx=pair(512,(c,b,px)=>{const rnd=R(17);c.fillStyle='#4d6a2c';c.fillRect(0,0,px,px);b.fillStyle='#777';b.fillRect(0,0,px,px);
    for(let i=0;i<26000;i++){const x=rnd()*px,y=rnd()*px,l=3+rnd()*7;c.strokeStyle=`hsl(${78+rnd()*30},${35+rnd()*25}%,${22+rnd()*26}%)`;c.globalAlpha=.7;c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+(rnd()-.5)*3,y-l);c.stroke();
      if(i%3==0){b.strokeStyle=rnd()<.5?'#fff':'#222';b.beginPath();b.moveTo(x,y);b.lineTo(x,y-l);b.stroke()}}c.globalAlpha=1});

  // lit interior seen through glass at night: warm ceiling wash, furniture and plants in silhouette
  const roomTx=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),rnd=R(41);
    const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#ffd9a0');g.addColorStop(.45,'#e9a45c');g.addColorStop(1,'#7a4a24');x.fillStyle=g;x.fillRect(0,0,256,256);
    for(let i=0;i<6;i++){const cx=rnd()*256,r=g2=>g2;const rg=x.createRadialGradient(cx,10,2,cx,10,70);rg.addColorStop(0,'rgba(255,245,220,.9)');rg.addColorStop(1,'rgba(255,245,220,0)');x.fillStyle=rg;x.fillRect(0,0,256,120)}
    x.fillStyle='rgba(40,22,10,.85)';for(let i=0;i<7;i++){const w=14+rnd()*40,h=30+rnd()*70;x.fillRect(rnd()*256,256-h,w,h)}
    x.fillStyle='rgba(30,20,10,.7)';for(let i=0;i<3;i++){const px=rnd()*256;x.beginPath();x.ellipse(px,170,18,34,0,0,7);x.fill();x.fillRect(px-3,190,6,66)}
    const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
  const S=(o)=>new T.MeshStandardMaterial(Object.assign({envMapIntensity:.22},o));
  const mat={
    s:S({map:stoneTx[0],bumpMap:stoneTx[1],bumpScale:.035,roughness:.92}),
    c:S({map:concTx[0],bumpMap:concTx[1],bumpScale:.02,roughness:.88}),
    t:S({map:woodTx[0],bumpMap:woodTx[1],bumpScale:.025,roughness:.78}),
    pave:S({map:paveTx[0],bumpMap:paveTx[1],bumpScale:.02,roughness:.9}),
    grass:S({map:grassTx[0],bumpMap:grassTx[1],bumpScale:.04,roughness:1}),
    g:new T.MeshPhysicalMaterial({color:0x1b2428,metalness:.2,roughness:.04,clearcoat:.6,clearcoatRoughness:.03,reflectivity:.6,envMapIntensity:.9,emissive:0xffffff,emissiveMap:roomTx,emissiveIntensity:0}),
    w:new T.MeshPhysicalMaterial({color:0x1f3d44,metalness:.1,roughness:.02,clearcoat:1,envMapIntensity:1.4}),
    m:S({color:0x2a2a28,metalness:.7,roughness:.35}),
    bark:S({color:0x4a3a2b,roughness:1}),
    leaf:[0x2f4a1c,0x3b5a22,0x476a28,0x2a4018].map(c=>S({color:c,roughness:.95,envMapIntensity:.25})),
    hill:S({color:0x48612f,roughness:1}),
    skin:S({color:0xc69c7a,roughness:.7}),cloth:[0x2d3540,0x6a5d4d,0x8b2f22,0xd8d2c4,0x3e4a3a].map(c=>S({color:c,roughness:.9}))
  };
  const TILE={s:4,c:4.8,t:3,pave:3};
  const uvBox=(g,w,h,d,tile)=>{const uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
    for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*dims[f][0]/tile,uv.getY(i)*dims[f][1]/tile)}};
  const box=(w,h,d,m)=>{const g=new T.BoxGeometry(w,h,d);if(TILE[m])uvBox(g,w,h,d,TILE[m]);g.translate(0,h/2,0);const o=new T.Mesh(g,mat[m]);o.castShadow=o.receiveShadow=true;return o};

  // lights, sky, environment
  const hemi=new T.HemisphereLight(0xbcd4ff,0x5d5a44,.4),sun=new T.DirectionalLight(0xffffff,2.4),moon=new T.DirectionalLight(0x8fa6d6,0);
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:160});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
  moon.position.set(-30,40,20);scene.add(hemi,sun,sun.target,moon);
  const lamps=[0,1,2,3].map(()=>{const l=new T.PointLight(0xffb76b,0,22,2);scene.add(l);return l});
  scene.fog=new T.FogExp2(0xc9d6df,.003);
  const pmrem=new T.PMREMGenerator(renderer);let envRT=null,sky=null;
  const envScene=new T.Scene();
  if(T.Sky){sky=new T.Sky();sky.scale.setScalar(3000);const u=sky.material.uniforms;u.turbidity.value=7;u.rayleigh.value=1.6;u.mieCoefficient.value=.005;u.mieDirectionalG.value=.8;scene.add(sky)}
  const starG=new T.BufferGeometry(),sp=[],sr=R(77);for(let i=0;i<900;i++){const th=sr()*6.283,ph=Math.acos(sr()*.95);sp.push(Math.sin(ph)*Math.cos(th)*2500,Math.cos(ph)*2500,Math.sin(ph)*Math.sin(th)*2500)}
  starG.setAttribute('position',new T.Float32BufferAttribute(sp,3));
  const stars=new T.Points(starG,new T.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));scene.add(stars);

  // ground, distant trees and hills (fixed)
  const gGeo=new T.PlaneGeometry(900,900);const gu=gGeo.attributes.uv;for(let i=0;i<gu.count;i++)gu.setXY(i,gu.getX(i)*900/5,gu.getY(i)*900/5);
  const ground=new T.Mesh(gGeo,mat.grass);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
  const blob=k=>{const g=new T.IcosahedronGeometry(1,2),p=g.attributes.position,v=new T.Vector3(),n=[];
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const f=1+.16*Math.sin(v.x*4.1+k)*Math.cos(v.y*3.3-k)+.1*Math.sin(v.z*5.7+k*2);n.push(...v.clone().normalize().toArray());v.multiplyScalar(f);p.setXYZ(i,v.x,v.y,v.z)}
    g.setAttribute('normal',new T.Float32BufferAttribute(n,3));return g};
  const blobs=[blob(1),blob(2.3),blob(3.7)],trunkG=new T.CylinderGeometry(.09,.16,1,7);trunkG.translate(0,.5,0);
  const tree=(x,z,s,rnd,shadow=true)=>{const g=new T.Group(),tk=new T.Mesh(trunkG,mat.bark);tk.scale.set(s,2.6*s,s);tk.castShadow=shadow;g.add(tk);
    const n=5+(rnd()*4|0);for(let i=0;i<n;i++){const m=new T.Mesh(blobs[(rnd()*3)|0],mat.leaf[(rnd()*4)|0]);const r=(.85+rnd()*.7)*s;m.scale.set(r,r*(.8+rnd()*.3),r);
      m.position.set((rnd()-.5)*1.8*s,(2.9+rnd()*1.6)*s,(rnd()-.5)*1.8*s);m.rotation.y=rnd()*6;m.castShadow=shadow;m.receiveShadow=true;g.add(m)}
    g.position.set(x,0,z);return g};
  {const rnd=R(31);for(let i=0;i<90;i++){const a=rnd()*6.283,r=58+rnd()*70;scene.add(tree(Math.cos(a)*r,Math.sin(a)*r,1.1+rnd()*.9,rnd,false))}
   for(let i=0;i<9;i++){const a=i/9*6.283+rnd(),r=190+rnd()*120,h=new T.Mesh(new T.SphereGeometry(1,24,12),mat.hill);h.scale.set(70+rnd()*60,12+rnd()*18,70+rnd()*60);h.position.set(Math.cos(a)*r,-4,Math.sin(a)*r);scene.add(h)}}

  const person=(x,z,rnd)=>{const g=new T.Group(),c=mat.cloth[(rnd()*5)|0],legs=new T.Mesh(new T.CylinderGeometry(.13,.11,.86,8),mat.cloth[0]);legs.position.y=.43;
    const body=new T.Mesh(new T.CylinderGeometry(.17,.19,.62,10),c);body.position.y=1.17;const head=new T.Mesh(new T.SphereGeometry(.11,12,10),mat.skin);head.position.y=1.62;
    for(const m of [legs,body,head]){m.castShadow=true;g.add(m)}g.position.set(x,0,z);g.rotation.y=rnd()*6;return g};
  const mullions=(g,b)=>{const [x,y,z,w,h,d]=b;if(h<1.2)return;const add=(mw,mh,md,px,py,pz)=>{const o=box(mw,mh,md,'m');o.position.set(px,py,pz);g.add(o)};
    const run=(len,along,cx,cz,dep)=>{const n=Math.max(1,Math.round(len/1.6));for(let i=0;i<=n;i++){const o=-len/2+i*len/n;along==='x'?add(.07,h,dep,cx+o,y,cz):add(dep,h,.07,cx,y,cz+o)}
      along==='x'?(add(len,.08,dep,cx,y,cz),add(len,.08,dep,cx,y+h-.08,cz)):(add(dep,.08,len,cx,y,cz),add(dep,.08,len,cx,y+h-.08,cz))};
    if(d<=.25)run(w,'x',x,z,d+.06);else if(w<=.25)run(d,'z',x,z,w+.06);else{run(w,'x',x,z+d/2,.1);run(w,'x',x,z-d/2,.1);run(d,'z',x+w/2,z,.1);run(d,'z',x-w/2,z,.1)}};

  let model=new T.Group(),items=[],t0=0;scene.add(model);
  // Olive Court Villa: built once, on first need
  let villa=null,nightNow=0,lampPos=[];
  const getVilla=()=>{if(!villa&&OC){villa=OC.build(T,renderer);villa.group.visible=false;villa.setNight(nightNow);scene.add(villa.group)}return villa};
  // lift: how far each layer of the villa is raised off, in feet
  let vi=0;const lift={g1:0,roof:0};
  const stepView=dt=>{const up=OC.views[vi][2].up;for(const k in lift){const to=up[k]*46;lift[k]+=(to-lift[k])*(reduce?1:1-Math.exp(-dt*4));if(Math.abs(to-lift[k])<.02)lift[k]=to}};
  const layVilla=()=>{for(const k in lift){const g=villa.layers[k];g.position.y=lift[k];g.visible=lift[k]<44}};
  const setLamps=a=>lamps.forEach((l,i)=>{const p=a[i]||[0,-50,0];l.position.set(p[0],p[1],p[2])});
  const views=$('stageViews');
  const setView=i=>{vi=i;views.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',String(+c.dataset.v===i)))};
  views.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)setView(+b.dataset.v)});
  let shown=null,hero=true;
  const build=p=>{shown=p;scene.remove(model);model=new T.Group();items=[];const rnd=R(p.n.length*97);
    if(!p.villa){
    const bx=p.b.filter(b=>b[6]!=='w'),x0=Math.min(...bx.map(b=>b[0]-b[3]/2))-2.5,x1=Math.max(...bx.map(b=>b[0]+b[3]/2))+2.5,z0=Math.min(...bx.map(b=>b[2]-b[5]/2))-2.5,z1=Math.max(...bx.map(b=>b[2]+b[5]/2))+3.5;
    const pg=new T.PlaneGeometry(x1-x0,z1-z0),pu=pg.attributes.uv;for(let i=0;i<pu.count;i++)pu.setXY(i,pu.getX(i)*(x1-x0)/3,pu.getY(i)*(z1-z0)/3);
    const pad=new T.Mesh(pg,mat.pave);pad.rotation.x=-Math.PI/2;pad.position.set((x0+x1)/2,.03,(z0+z1)/2);pad.receiveShadow=true;model.add(pad);
    p.b.forEach((b,i)=>{const m=b[6]==='p'?'s':b[6],o=box(b[3],Math.max(b[4],.05),b[5],m);o.position.set(b[0],b[1]+(m==='w'?-.12:0),b[2]);const g=new T.Group();g.add(o);if(m==='g')mullions(g,b);model.add(g);items.push([g,i*55,'y'])});
    lampPos=[[x0+3,2.6,z1-1],[x1-3,2.6,z1-1]]}
    else{getVilla();lampPos=villa.lamps;lift.g1=lift.roof=0;setView(0)}
    p.tr.forEach((q,i)=>{const t=tree(q[0],q[1],1+rnd()*.5,rnd);model.add(t);items.push([t,350+i*40,'a'])});
    p.pp.forEach((q,i)=>{const h=person(q[0],q[1],rnd);model.add(h);items.push([h,700+i*60,'a'])});
    scene.add(model);t0=performance.now();if(reduce)t0-=1e5};

  // time of day
  const day=new T.Color(0xc4d3de),gold=new T.Color(0xe8c39a),night=new T.Color(0x0a0f16),tmp=new T.Color(),sv=new T.Vector3();
  let envPending=false;
  const light=h=>{const f=(h-6)/14,el=h<=20?58*Math.sin(Math.PI*Math.min(1,Math.max(0,f)))-4:-4-(h-20)*6,az=(f*200-100)*Math.PI/180;
    const elr=el*Math.PI/180;sv.setFromSphericalCoords(1,Math.PI/2-elr,az);
    const n=Math.min(1,Math.max(0,(2-el)/8)),gd=Math.min(1,Math.max(0,1-el/16))*(1-n);
    sun.position.copy(sv).multiplyScalar(80);sun.intensity=3.8*Math.min(1,Math.max(0,Math.sin(elr)*3));sun.color.setHSL(.09,gd*.9,1-gd*.28);
    hemi.intensity=.1*(1-n)+.05*n;moon.intensity=.22*n;lamps.forEach(l=>l.intensity=1.1*n);
    mat.g.emissiveIntensity=1.1*n;mat.g.color.setHex(n>.5?0x120d08:0x1b2428);stars.material.opacity=n*.9;nightNow=n;if(villa)villa.setNight(n);renderer.toneMappingExposure=.4+n*.32;
    tmp.copy(day).lerp(gold,gd*.8).lerp(night,n);scene.fog.color.copy(tmp);
    if(sky){sky.material.uniforms.sunPosition.value.copy(sv);sky.material.uniforms.rayleigh.value=1.6+gd*1.4;if(!envPending){envPending=true;requestAnimationFrame(()=>{envPending=false;envScene.add(sky);const rt=pmrem.fromScene(envScene,0,.1,4000);scene.add(sky);if(envRT)envRT.dispose();envRT=rt;scene.environment=rt.texture})}}
    else scene.background=tmp.clone();
    stage.toggleAttribute('data-night',n>.5);
    const hh=Math.floor(h),mm=Math.round((h-hh)*60);$('sunT').textContent=`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`};
  let touched=false;const sunIn=$('sun');
  const theme=()=>{if(!touched){sunIn.value=isDark()?'20.5':'15';light(+sunIn.value)}};
  sunIn.addEventListener('input',()=>{touched=true;light(+sunIn.value)});

  // camera orbit
  const orbit=()=>({th:.55,target:.55,drag:null,r:31,h:7.5,y:3}),so=orbit();let last=performance.now();
  const seen=new Map([[stage,true]]),io=new IntersectionObserver(es=>es.forEach(e=>seen.set(e.target,e.isIntersecting)),{rootMargin:'60px'});io.observe(stage);
  let pxW=0,pxH=0;
  const fit=a=>Math.min(1.9,Math.max(1,1.2/a));
  const size=()=>{pxW=stage.clientWidth;pxH=stage.clientHeight;if(pxW&&pxH)renderer.setSize(pxW,pxH,false)};
  const ro=new ResizeObserver(size);ro.observe(stage);
  const mo=new MutationObserver(theme);mo.observe(root,{attributes:true,attributeFilter:['data-theme']});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',theme);
  const dragTurn=(el,hit,o)=>{el.addEventListener('pointerdown',e=>{if(e.target!==hit)return;o.drag={x:e.clientX,r:o.target};el.setPointerCapture(e.pointerId)});
    el.addEventListener('pointermove',e=>{if(o.drag)o.target=o.drag.r-(e.clientX-o.drag.x)*.006});
    const end=()=>{o.drag=null};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)};
  dragTurn(stage,renderer.domElement,so);
  $('rl').onclick=()=>{so.target-=Math.PI/4};$('rr').onclick=()=>{so.target+=Math.PI/4};
  const ease=x=>1-(1-x)**3;
  const HOUSE={r:31,h:7.5,y:3},LANDING={r:34,h:6.6,y:4};
  const aim=(o,v,dt,aspect)=>{const a=reduce?1:1-Math.exp(-dt*4.5),d=fit(aspect);if(!o.drag&&!reduce)o.target+=dt*(hero?.03:.045);o.th+=(o.target-o.th)*a;for(const k of ['r','h','y'])o[k]+=(v[k]-o[k])*a;
    cam.aspect=aspect;
    // on the landing view the building sits to the right of the headline
    if(hero&&pxW>=980)cam.setViewOffset(pxW,pxH,-pxW*.19,-pxH*.03,pxW,pxH);else cam.clearViewOffset();
    cam.updateProjectionMatrix();cam.position.set(Math.sin(o.th)*o.r*d,o.h*d,Math.cos(o.th)*o.r*d);cam.lookAt(0,o.y+(v===HOUSE&&d>1.3?1:0),0)};
  const loop=now=>{const dt=Math.min(.25,(now-last)/1000);last=now;
    if(seen.get(stage)&&pxW&&pxH){const v=shown&&shown.villa&&villa;
      if(v){stepView(dt);layVilla()}if(villa)villa.group.visible=!!v;setLamps(lampPos);
      aim(so,hero?(pxW>=980?LANDING:OC.views[0][2]):v?OC.views[vi][2]:HOUSE,dt,pxW/pxH);
      for(const [o,dl,k] of items){const e=ease(Math.min(1,Math.max(0,(now-t0-dl)/700))),s=Math.max(.001,e);if(k==='y')o.scale.y=s;else o.scale.setScalar(s)}
      renderer.render(scene,cam)}
    requestAnimationFrame(loop)};
  size();theme();requestAnimationFrame(loop);
  // p: project; onLanding: hero framing. Returns once the model is swapped in.
  return {show(p,onLanding){hero=onLanding;if(shown!==p)build(p);else{setView(0)}so.target=so.th=hero?.42:.55;size()}};
}catch(err){console.error(err);stage.querySelector('canvas')?.remove();return null}
})();
