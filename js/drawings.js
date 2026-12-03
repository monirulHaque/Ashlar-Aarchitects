// 2D drawings for every project, in one style: floor plans, elevations and sections.
// Units are metres. Sheet coordinates: x to the right (east), y down the sheet (south), heights negative.
window.Draw=(()=>{
const n=v=>+(+v).toFixed(3),NS='vector-effect="non-scaling-stroke"';
const fills={s:'var(--stoneF)',c:'var(--conc)',t:'var(--timb)',g:'var(--glass)',w:'var(--water)',p:'var(--board)'};
const rect=(x,y,w,h,fill,sw=1,extra='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${sw?`stroke="var(--ink)" stroke-width="${sw}" ${NS}`:''} ${extra}/>`;
const line=(a,b,c,d,sw=1,extra='')=>`<line x1="${n(a)}" y1="${n(b)}" x2="${n(c)}" y2="${n(d)}" stroke="var(--ink)" stroke-width="${sw}" ${NS} ${extra}/>`;
const text=(x,y,s,fs,o={})=>`<text x="${n(x)}" y="${n(y)}" font-size="${n(fs)}" text-anchor="${o.a||'middle'}" ${o.b?'font-weight="600"':''} fill="var(${o.c||'--ink'})" ${o.t||''}>${s}</text>`;
const svg=(vb,label,inner)=>`<svg viewBox="${vb.map(n).join(' ')}" role="img" aria-label="${label}">${inner}</svg>`;
const person=x=>`<g fill="var(--red)"><rect x="${n(x-.18)}" y="-1.4" width=".36" height="1.4"/><circle cx="${n(x)}" cy="-1.6" r=".19"/></g>`;
const m1=v=>v.toFixed(1)+' m';

// ---- furniture: origin at its centre, back edge at +d/2 (down the sheet) before turning
const F=(()=>{
  const st='fill="var(--panel)" stroke="var(--fur)" stroke-width="1" '+NS,no='fill="none" stroke="var(--fur)" stroke-width="1" '+NS;
  const R=(x,y,w,h,s=st,r=0)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" ${r?`rx="${r}"`:''} ${s}/>`,C=(x,y,r,s=st)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" ${s}/>`,L=(a,b,c,d)=>`<line x1="${n(a)}" y1="${n(b)}" x2="${n(c)}" y2="${n(d)}" ${no}/>`;
  const box=(w,d)=>R(-w/2,-d/2,w,d);
  const seat=(w,d)=>box(w,d)+R(-w/2,d/2-.22,w,.22)+R(-w/2,-d/2,.18,d-.22)+R(w/2-.18,-d/2,.18,d-.22);
  return {sofa:seat,arm:seat,
    bed:(w,d)=>box(w,d)+[-1,1].map(k=>R(k*w/4-w*.2,d/2-.55,w*.4,.4,st,.06)).join('')+L(-w/2,d/2-.75,w/2,d/2-.75),
    chair:(w,d)=>R(-w/2,-d/2,w,d,st,.08)+L(-w/2,d/2-.1,w/2,d/2-.1),
    round:w=>C(0,0,w/2),stool:w=>C(0,0,w/2),
    plant:w=>C(0,0,w/2,no)+[0,1,2,3].map(i=>{const a=i*Math.PI/4;return L(-Math.cos(a)*w/2,-Math.sin(a)*w/2,Math.cos(a)*w/2,Math.sin(a)*w/2)}).join(''),
    rug:(w,d)=>R(-w/2,-d/2,w,d,no+' stroke-dasharray="4 3"'),rugR:w=>C(0,0,w/2,no+' stroke-dasharray="4 3"'),
    sink:(w,d)=>R(-w/2,-d/2+.06,w,d-.12,st,.06)+C(0,0,.04),
    range:(w,d)=>box(w,d)+[-1,1].flatMap(i=>[-1,1].map(k=>C(i*w/4,k*d/4,.08))).join(''),
    fridge:(w,d)=>box(w,d)+L(-w/2,-d/2,w/2,d/2)+L(-w/2,d/2,w/2,-d/2),
    wc:(w,d)=>R(-w/2,d/2-.2,w,.2)+`<ellipse cx="0" cy="${n(-.08)}" rx="${n(w*.42)}" ry="${n(d/2-.1)}" ${st}/>`,
    vanity:(w,d)=>box(w,d)+`<ellipse cx="0" cy="0" rx="${n(Math.min(.22,w*.3))}" ry=".14" ${st}/>`,
    shower:(w,d)=>box(w,d)+L(-w/2,-d/2,w/2,d/2)+L(-w/2,d/2,w/2,-d/2),
    bath:(w,d)=>box(w,d)+R(-w/2+.08,-d/2+.08,w-.16,d-.16,st,.2),
    wardrobe:(w,d)=>box(w,d)+L(-w/2,0,w/2,0),shelf:(w,d)=>box(w,d)+Array.from({length:Math.max(1,Math.round(w/.6))-1},(_,i,k=Math.max(1,Math.round(w/.6)))=>L(-w/2+(i+1)*w/k,-d/2,-w/2+(i+1)*w/k,d/2)).join(''),
    stair:(w,d)=>{const k=Math.round(w/.27);let s=box(w,d);for(let i=1;i<k;i++)s+=L(-w/2+i*w/k,-d/2,-w/2+i*w/k,d/2);return s+L(-w/2+.15,0,w/2-.2,0)+L(w/2-.2,0,w/2-.4,-.14)+L(w/2-.2,0,w/2-.4,.14)},
    spiral:w=>{let s=C(0,0,w/2);for(let i=0;i<14;i++){const a=i/14*Math.PI*1.8;s+=L(Math.cos(a)*.1,-Math.sin(a)*.1,Math.cos(a)*w/2,-Math.sin(a)*w/2)}return s+C(0,0,.1,'fill="var(--fur)"')},
    void:(w,d)=>R(-w/2,-d/2,w,d,no)+L(-w/2,-d/2,w/2,d/2)+L(-w/2,d/2,w/2,-d/2),
    fire:(w,d)=>box(w,d)+R(-w*.25,-d/2,w*.5,d*.6),upper:(w,d)=>R(-w/2,-d/2,w,d,no+' stroke-dasharray="3 3"'),skip:()=>'',box};
})();

// ---- plan. f: {n, rooms:[name,x0,y0,x1,y1], walls:[ax,ay,bx,by,t,[[offset,width,kind,swing,hinge]]], fur, out, dash}
// opening kinds: w window, d door, D pair of doors, p pocket door, o open
const plan=(f,p)=>{
  const ext=[...f.rooms,...(f.out||[])],dsh=f.dash||[];
  const x0=Math.min(...ext.map(r=>r[1]),...dsh.map(r=>r[0])),x1=Math.max(...ext.map(r=>r[3]),...dsh.map(r=>r[2])),y0=Math.min(...ext.map(r=>r[2]),...dsh.map(r=>r[1])),y1=Math.max(...ext.map(r=>r[4]),...dsh.map(r=>r[3]));
  const W0=x1-x0,H0=y1-y0;let u=Math.max(W0*1.2,H0*1.6),fs;for(let i=0;i<6;i++){fs=u*.0195;u=Math.max(W0+fs*9,(H0+fs*11)*4/3)}
  const VW=u,VH=u*.75,cx=(x0+x1)/2-fs,cy=(y0+y1)/2+fs*2,vx=cx-VW/2,vy=cy-VH/2;let s='',lab='';
  (f.out||[]).forEach(([nm,a,b,c,d,fill])=>{s+=rect(a,b,c-a,d-b,fill||'none',1);if(nm)lab+=text((a+c)/2,(b+d)/2+fs*.3,nm,Math.min(fs*.85,(c-a)/(nm.length*.6)),{c:'--mute'})});
  f.rooms.forEach(([nm,a,b,c,d,o])=>{s+=rect(a,b,c-a,d-b,'var(--panel)',0);if(!nm)return;const w=c-a,k=Math.min(fs,w*.8/(nm.length*.6)),ar=(w*(d-b)).toFixed(1)+' m²',X=(a+c)/2+(o?o[0]:0),Y=(b+d)/2+(o?o[1]:0),halo='style="paint-order:stroke;stroke:var(--panel);stroke-width:'+n(k*.35)+'px;stroke-linejoin:round"';
    lab+=text(X,Y,nm,k,{b:1,t:halo})+(w*(d-b)>4?text(X,Y+k*1.15,ar,k*.82,{c:'--mute',t:halo}):'')});
  (f.fur||[]).forEach(([t,x,y,r,w,d])=>{s+=`<g transform="translate(${n(x)} ${n(y)}) rotate(${r||0})">${(F[t]||F.box)(w,d)}</g>`});
  dsh.forEach(([a,b,c,d,nm])=>{s+=rect(a,b,c-a,d-b,'none',1,'stroke-dasharray="6 4"');if(nm)lab+=text(a+fs*.4,b+fs*1.1,nm,fs*.75,{a:'start',c:'--mute'})});
  let ops='';f.walls.forEach(([ax,ay,bx,by,t,o])=>{const len=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/len,uy=(by-ay)/len,P=(q,v)=>[ax+ux*q-uy*v,ay+uy*q+ux*v];
    const poly=(q0,q1,h,fill,extra='')=>`<polygon points="${[P(q0,-h),P(q1,-h),P(q1,h),P(q0,h)].map(c=>n(c[0])+','+n(c[1])).join(' ')}" fill="${fill}" ${extra}/>`,seg=(a,b,sw=1,e='')=>line(...a,...b,sw,e);
    s+=poly(-t/2,len+t/2,t/2,'var(--ink)');
    (o||[]).forEach(([off,w,k,sw,hg])=>{ops+=poly(off,off+w,t/2+.015,'var(--panel)');const e=off+w;
      if(k==='w'){for(const v of [-t/2,0,t/2])ops+=seg(P(off,v),P(e,v));ops+=seg(P(off,-t/2),P(off,t/2))+seg(P(e,-t/2),P(e,t/2))}
      else if(k==='o')for(const v of [-t/2,t/2])ops+=seg(P(off,v),P(e,v),.75,'stroke-dasharray="3 3"');
      else if(k==='p')ops+=poly(off-w*.95,off,.03,'var(--panel)',`stroke="var(--ink)" stroke-width=".75" ${NS}`);
      else{const sg=sw||1;(k==='D'?[[off,w/2,1],[e,w/2,-1]]:hg?[[e,w,-1]]:[[off,w,1]]).forEach(([h,r,dir])=>{const H=P(h,0),E=P(h+dir*r,0),O=P(h,sg*r),sweep=(E[0]-H[0])*(O[1]-H[1])-(E[1]-H[1])*(O[0]-H[0])>0?1:0;ops+=seg(H,O,1.4)+`<path d="M${n(E[0])} ${n(E[1])}A${n(r)} ${n(r)} 0 0 ${sweep} ${n(O[0])} ${n(O[1])}" fill="none" stroke="var(--mute)" stroke-width=".75" ${NS}/>`})}})});
  (f.posts||[]).forEach(([x,y,w])=>{ops+=rect(x-w/2,y-w/2,w,w,'var(--ink)',0)});
  // overall dimensions, scale bar, north point
  const wx=f.walls.flatMap(w=>[w[0],w[2]]),wy=f.walls.flatMap(w=>[w[1],w[3]]),a=Math.min(...wx),b=Math.max(...wx),c=Math.min(...wy),d=Math.max(...wy),dy=y1+fs*2.2,dx=x0-fs*2.2,tk=fs*.4;
  let dim=line(a,dy,b,dy,.75)+line(dx,c,dx,d,.75);[a,b].forEach(x=>dim+=line(x-tk,dy+tk,x+tk,dy-tk,1.2)+line(x,dy-tk*1.6,x,dy+tk,.5));[c,d].forEach(y=>dim+=line(dx-tk,y+tk,dx+tk,y-tk,1.2)+line(dx-tk,y,dx+tk*1.6,y,.5));
  dim+=text((a+b)/2,dy-fs*.45,m1(b-a),fs*.85)+text(dx-fs*.45,(c+d)/2,m1(d-c),fs*.85,{t:`transform="rotate(-90 ${n(dx-fs*.45)} ${n((c+d)/2)})"`});
  const bar=u>28?10:5,bx=vx+VW-fs*2.5-bar,byy=vy+VH-fs*1.6;dim+=rect(bx,byy,bar,fs*.35,'none',.75)+rect(bx,byy,bar/2,fs*.35,'var(--ink)',0)+text(bx,byy-fs*.4,'0',fs*.7,{c:'--mute'})+text(bx+bar,byy-fs*.4,bar+' m',fs*.7,{c:'--mute'});
  const nx=vx+VW-fs*2.2,ny=vy+fs*3;dim+=`<circle cx="${n(nx)}" cy="${n(ny)}" r="${n(fs*1.1)}" fill="none" stroke="var(--ink)" stroke-width=".75" ${NS}/><path d="M${n(nx)} ${n(ny-fs)}l${n(fs*.5)} ${n(fs*1.5)}l${n(-fs*.5)} ${n(-fs*.4)}l${n(-fs*.5)} ${n(fs*.4)}Z" fill="var(--ink)"/>`+text(nx,ny-fs*1.45,'N',fs*.75,{b:1});
  return svg([vx,vy,VW,VH],`${p.n}, ${f.n}`,s+ops+lab+dim)};

// ---- elevations and sections share one frame: ground line at 0, two metres of air each side
const frame=(x0,x1,top,aspect,label,inner,under='')=>{const W=Math.max(x1-x0+4,(top+2.6)*aspect),H=W/aspect,cx=(x0+x1)/2,g=H*.09;
  return svg([cx-W/2,-(H-g),W,H],label,under+line(cx-W/2,0,cx+W/2,0,1.5)+inner)};
const elev=(p,side,aspect)=>{const lb=`${p.n}, ${side==='S'?'south':'east'} elevation`,pp=p.pp.map(q=>person(side==='S'?q[0]:-q[1])).join('');
  if(p.villa){const e=OliveCourt.elev(side);return frame(e.x0,e.x1,e.top,aspect,lb,e.inner+pp)}
  const b=p.b.map(b=>side==='S'?[b[0],b[1],b[3],b[4],b[2]+b[5]/2,b[6]]:[-b[2],b[1],b[5],b[4],b[0]+b[3]/2,b[6]]);
  return frame(Math.min(...b.map(q=>q[0]-q[2]/2)),Math.max(...b.map(q=>q[0]+q[2]/2)),Math.max(...b.map(q=>q[1]+q[3])),aspect,lb,
    b.sort((x,y)=>x[4]-y[4]).map(q=>rect(q[0]-q[2]/2,-q[1]-q[3],q[2],Math.max(q[3],.05),fills[q[5]])).join('')+pp)};
let hid=0;
const earth=(x0,x1)=>{const id='earth'+hid++;return `<defs><pattern id="${id}" width=".4" height=".4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2=".4" stroke="var(--mute)" stroke-width=".04"/></pattern></defs><rect x="${n(x0-60)}" y="0" width="${n(x1-x0+120)}" height="30" fill="url(#${id})"/>`};
const section=(p,aspect)=>{const lb=`${p.n}, long section`,fsOf=w=>w*.0125;
  if(p.villa){const e=OliveCourt.section();const W=Math.max(e.x1-e.x0+4,(e.top+2.6)*aspect);return frame(e.x0,e.x1,e.top,aspect,lb,e.inner+e.rooms.map(([nm,x,h])=>text(x,-h,nm,fsOf(W),{b:1})).join('')+person(e.person),earth(e.x0,e.x1))}
  const zc=p.cut,all=p.b,cut=b=>zc>b[2]-b[5]/2&&zc<b[2]+b[5]/2,x0=Math.min(...all.map(b=>b[0]-b[3]/2)),x1=Math.max(...all.map(b=>b[0]+b[3]/2)),top=Math.max(...all.map(b=>b[1]+b[4])),W=Math.max(x1-x0+4,(top+2.6)*aspect);
  const beyond=all.filter(b=>!cut(b)&&b[2]<zc&&b[6]!=='w').map(b=>rect(b[0]-b[3]/2,-b[1]-b[4],b[3],b[4],'var(--board)',.75)).join('');
  const cuts=all.filter(b=>cut(b)&&b[6]!=='w').map(b=>{const [x,y,,w,h,,m]=b,L=x-w/2;
    if(m==='g')return rect(L,-y-h,w,h,'color-mix(in srgb,var(--glass) 22%,var(--panel))',1)+line(L,-y-h,L,-y,2.5)+line(L+w,-y-h,L+w,-y,2.5);
    if(m==='p'||h<1||w<1.2)return rect(L,-y-h,w,h,m==='p'?'var(--stoneF)':'var(--ink)',1);
    const t=.3;return rect(L,-y-h,w,h,'var(--ink)',0)+rect(L+t,-y-h+t,w-2*t,p.openAt===y?h-t+.31:h-t-(y?.12:.2),'var(--panel)',0)}).join('');
  const rooms=p.floors.flatMap(f=>f.rooms.filter(r=>r[0]&&zc>=r[2]&&zc<r[4]&&!f.noSection).map(r=>{const w=r[3]-r[1],nm=r[0],k=Math.min(fsOf(W),w*.86/(nm.length*.58)),y=(r[6]??f.y??0);return text((r[1]+r[3])/2,-y-1.9,nm,k,{b:1})})).join('');
  return frame(x0,x1,top,aspect,lb,beyond+cuts+rooms+p.pp.slice(0,1).map(q=>person(x1+1)).join(''),earth(x0,x1))};

// the full set for one project, in sheet order
const set=p=>[...p.floors.map(f=>({t:f.n,c:'plan',svg:plan(f,p)})),{t:'South elevation',c:'elev',svg:elev(p,'S',16/9)},{t:'East elevation',c:'elev',svg:elev(p,'E',16/9)},{t:'Long section',c:'sec',svg:section(p,21/9)}];
return {set,card:p=>elev(p,'S',16/10)};
})();
