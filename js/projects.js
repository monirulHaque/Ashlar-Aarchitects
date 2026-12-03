// The projects. b: the 3D massing, boxes of [x, y(bottom), z, w, h, d, material] in metres; floors: the plans drawn from it.
// Areas are added up from the rooms, so the figures, plans and models agree.
window.Projects=(()=>{
const units=[0,1,2,3].map(i=>({x:-7.5+5*i,y:i*1.1})),X=2.3;
const P=[
 {n:'Olive Court Villa',s:'Two-bedroom Mediterranean villa',y:'2026',st:'Concept design',d:'A low terracotta-roofed house gathered around an entry tower, with a walled gravel court to one side. The entry opens under the tower to one long room for living, dining and cooking, with a bedroom wing on either side.',
  villa:true,b:[],tr:[],pp:[[-3.6,8.4],[2.6,7.6]],floors:OliveCourt.floors(),more:['olive-court-villa.html','Full construction drawing set']},
 {n:'Kestrel House',s:'Private house, Devon coast',y:'2024',st:'Completed',d:'A stone base dug into the slope and a timber upper floor that reaches out five metres toward the sea.',cut:0,
  b:[[-2,0,0,10,3,7,'s'],[-2,.3,3.55,9,2.4,.15,'g'],[1.5,3,.5,13,3,5.5,'t'],[1.5,3.6,3.3,11,1.6,.15,'g'],[-1,0,6,8,.25,3,'w'],[-3.8,6,-1,1,1.6,1,'c']],
  tr:[[-10,4],[-9,-6],[10,-6],[11,1]],pp:[[4,6],[-6,5]],
  floors:[{n:'Ground floor plan',y:0,
    rooms:[['Living',-7,-1,-1,3.5,[1.9,.45]],['Kitchen',-1,-1,3,3.5,[-.2,1.45]],['Utility',-7,-3.5,-4.6,-1,[.2,.5]],['Shower',-4.6,-3.5,-2.6,-1,[0,.55]],['Hall',-2.6,-3.5,.2,-1,[0,.5]],['Stair',.2,-3.5,3,-1,[0,-.55]]],
    walls:[[-7,-3.5,3,-3.5,.35,[[5.3,1,'d',1]]],[3,-3.5,3,3.5,.35],[-7,3.5,3,3.5,.35,[[.5,9,'w']]],[-7,-3.5,-7,3.5,.35],[-7,-1,3,-1,.14,[[.7,.85,'d',-1],[4.9,1.9,'o']]],[-4.6,-3.5,-4.6,-1,.14],[-2.6,-3.5,-2.6,-1,.14,[[1.4,.8,'d',1]]],[.2,-3.5,.2,-1,.14,[[.3,2,'o']]],[-1,-1,-1,3.5,.14,[[1,2.8,'o']]]],
    fur:[['fire',-3.8,-.72,180,1.4,.4],['rug',-4,.7,0,3,2],['box',-4,.55,0,1.2,.6],['sofa',-4,2.7,0,2.4,.9],['arm',-6.2,.7,90,.9,.9],['box',2.5,1.5,-90,3,.62],['range',2.5,2.1,-90,.6,.55],['sink',2.5,.9,-90,.6,.5],['box',.8,1.3,0,.9,2],['stool',.1,.8,0,.38],['stool',.1,1.4,0,.38],['stool',.1,2,0,.38],['fridge',2.4,-.55,-90,.7,.7],['fridge',-6.5,-3,180,.6,.6],['fridge',-5.8,-3,180,.6,.6],['shower',-4.05,-2.9,180,.9,.85],['wc',-3.05,-2.95,180,.4,.65],['stair',1.6,-1.7,0,2.6,1.1]],
    out:[['Pool',-5,4.5,3,7.5,'var(--water)']],dash:[[-5,-2.25,8,3.25,'']]},
   {n:'First floor plan',y:3,
    rooms:[['Bedroom 3',-5,-2.25,-2,3.25,[0,1.2]],['Landing',-2,-2.25,3.2,-.9,[-1.4,.1]],['Bedroom 2',-2,-.9,1,3.25,[0,1.4]],['Bathroom',1,-.9,3.2,3.25,[0,.1]],['Dressing',3.2,-2.25,5.4,-.4,[0,.4]],['Ensuite',5.4,-2.25,8,-.4,[0,.35]],['Primary bedroom',3.2,-.4,8,3.25,[-.3,-1.25]]],
    walls:[[-5,-2.25,8,-2.25,.3],[8,-2.25,8,3.25,.3],[-5,3.25,8,3.25,.3,[[1,11,'w']]],[-5,-2.25,-5,3.25,.3],[-2,-2.25,-2,3.25,.12,[[.25,.8,'d',1]]],[-2,-.9,3.2,-.9,.12,[[.4,.8,'d',1],[3.6,.75,'d',1]]],[1,-.9,1,3.25,.12],[3.2,-2.25,3.2,3.25,.12,[[.25,.85,'d',-1]]],[3.2,-.4,8,-.4,.12,[[.5,1.2,'o'],[3,.8,'d',-1]]],[5.4,-2.25,5.4,-.4,.12]],
    fur:[['stair',1.6,-1.7,0,2.6,1],['bed',-3.8,.5,90,1.5,2],['bed',-.95,.75,90,1.4,1.95],['bath',2.1,2.7,0,1.7,.75],['wc',1.4,1.85,90,.4,.65],['vanity',2.85,1.5,-90,.9,.45],['wardrobe',4.4,-1.85,180,1.8,.5],['shower',7.35,-1.75,180,.9,.7],['wc',6.5,-1.8,180,.4,.65],['vanity',5.75,-1.5,90,.8,.42],['bed',6.75,1.4,-90,1.8,2.05],['arm',3.9,2.5,90,.8,.8]]}]},
 {n:'Tidewater Library',s:'Public library, Bristol harbour',y:'2022',st:'Completed',d:'One long reading room under north-lit roof bays, with a timber stair tower marking the entrance from the quay.',cut:0,openAt:4,
  b:[[0,0,0,20,4,8,'s'],[0,.4,4.05,18,3,.15,'g'],...[0,1,2,3,4].flatMap(i=>[[-8+4*i,4,0,3,1.4,8,'c'],[-6+4*i,4,-.2,1,1,7.6,'g']]).slice(0,9),[7,0,-5.5,4,11,4,'t'],[7,8,-3.45,3,2,.15,'g'],[-12,0,5,4,.25,3,'w']],
  tr:[[-11,-6],[-7,-7],[11,4],[12,-2]],pp:[[-3,6],[2,6.5],[9,6]],
  floors:[{n:'Ground floor plan',y:0,
    rooms:[['Reading room',-6,-4,5,4,[0,.1]],["Children's",-10,-4,-6,.5,[0,1.4]],['Workroom',-10,.5,-6,4,[.3,-.9]],['Entrance hall',5,-4,10,4,[-.6,.9]],['Stair tower',5,-7.5,9,-4,[0,.5]]],
    walls:[[-10,-4,10,-4,.4,[[15.6,1.8,'o']]],[10,-4,10,4,.4],[-10,4,10,4,.4,[[1,14.6,'w'],[16.2,1.8,'D',-1],[18.2,.8,'w']]],[-10,-4,-10,4,.4],[5,-7.5,9,-7.5,.3],[5,-7.5,5,-4,.3],[9,-7.5,9,-4,.3],[-6,-4,-6,4,.15,[[1.5,1.6,'o'],[5.2,.9,'d',1]]],[-10,.5,-6,.5,.15],[5,-4,5,4,.15,[[3,3,'o']]]],
    fur:[...[-5,-3.4,-1.8,-.2,1.4,3].map(x=>['shelf',x,-2.4,90,2.2,.5]),...[-4,-.6,2.8].flatMap(x=>[['box',x,2.4,0,2.2,1],...[-.6,.6].flatMap(o=>[['chair',x+o,1.6,180,.45,.45],['chair',x+o,3.2,0,.45,.45]])]),['rugR',-8,-2.2,0,2.4],['stool',-8.5,-2.5,0,.4],['stool',-7.5,-2,0,.4],['stool',-7.9,-2.8,0,.4],['shelf',-9.5,-1.5,90,3,.4],['box',-8.8,3,0,1.6,.75],['box',-6.9,3,0,1.2,.75],['box',8.9,-1.6,-90,2.4,.8],['sofa',9.3,2.2,-90,1.8,.8],['stair',7,-6.8,0,3,1]],
    out:[['Pool',-14,3.5,-10,6.5,'var(--water)']]},
   {n:'Tower top floor plan',y:8,noSection:true,
    rooms:[['Harbour room',5,-7.5,9,-3.5,[0,.5]]],walls:[[5,-7.5,9,-7.5,.3],[9,-7.5,9,-3.5,.3],[5,-3.5,9,-3.5,.3,[[.5,3,'w']]],[5,-7.5,5,-3.5,.3]],
    fur:[['stair',7,-6.8,0,3,1],['box',7,-4.3,0,2,.6]],dash:[[-10,-4,10,4,'Reading room roof below']]}]},
 {n:'Quarry Lane Housing',s:'Four stepped homes, Somerset',y:'2025',st:'On site',d:'Four homes stepping up an old quarry slope, each with a garden below and a roof terrace above.',cut:0,
  b:units.flatMap(({x,y})=>[...(y?[[x,0,0,5,y,10,'p']]:[]),[x,y,0,4.6,3,7,'s'],[x,y+.4,3.55,3.8,2.2,.15,'g'],[x,y+3,-.8,4.6,3,5.4,'t'],[x,y+3.5,1.95,3.8,2,.15,'g']]),
  tr:[[-11,5],[11,-4],[12,3],[-11,-5]],pp:[[-7,5],[3,5.5]],
  floors:[{n:'Lower floor plan',
    rooms:units.flatMap(({x,y})=>[['Living',x-X,.2,x+X,3.5,[.5,.6],y],['Kitchen',x-X,-3.5,x+X,.2,[-.2,1.1],y]]),
    walls:units.flatMap(({x})=>[[x-X,-3.5,x+X,-3.5,.3,[[.6,.95,'d',1]]],[x+X,-3.5,x+X,3.5,.3],[x-X,3.5,x+X,3.5,.3,[[.4,3.8,'w']]],[x-X,-3.5,x-X,3.5,.3],[x-X,.2,x+X,.2,.12,[[.6,1.6,'o']]]]),
    fur:units.flatMap(({x})=>[['stair',x+1.6,-1.6,-90,2.8,.9],['box',x-1.85,-1.1,90,2.2,.6],['sink',x-1.85,-1.5,90,.5,.45],['range',x-1.85,-.5,90,.6,.5],['box',x-.1,-1.6,0,.8,1.2],['sofa',x-1.65,1.7,90,1.8,.8],['box',x-.4,1.6,0,.5,.9]]),
    out:units.map(({x})=>['Garden',x-X,3.7,x+X,5.2,'color-mix(in srgb,var(--green) 26%,transparent)'])},
   {n:'Upper floor plan',
    rooms:units.flatMap(({x,y})=>[['Bedroom',x-X,-.7,x+X,1.9,[.75,.5],y+3],['Bath',x-X,-3.5,x+.2,-.7,[.1,.5],y+3],['',x+.2,-3.5,x+X,-.7]]),
    walls:units.flatMap(({x})=>[[x-X,-3.5,x+X,-3.5,.25],[x+X,-3.5,x+X,1.9,.25],[x-X,1.9,x+X,1.9,.25,[[.4,3.8,'w']]],[x-X,-3.5,x-X,1.9,.25],[x-X,-.7,x+X,-.7,.12,[[2.7,.75,'d',1]]],[x+.2,-3.5,x+.2,-.7,.12,[[.4,.75,'d',1]]]]),
    fur:units.flatMap(({x})=>[['stair',x+1.6,-2.1,-90,2.2,.9],['bed',x-1.1,.7,90,1.5,2],['shower',x-1.7,-2.9,180,.85,.8],['wc',x-.7,-2.95,180,.4,.65],['vanity',x-1.85,-1.4,90,.8,.42]]),
    out:units.map(({x})=>['Terrace',x-X,1.9,x+X,3.5,'color-mix(in srgb,var(--board) 45%,transparent)'])}]},
 {n:'Orchard Pavilion',s:'Visitor pavilion, Herefordshire',y:'2026',st:'In design',d:'A thin roof on slender columns over a glass room, set in a working cider orchard so the trees stay the main event.',cut:0,
  b:[[0,0,0,16,.25,9,'t'],[0,.25,0,10,3.35,6,'g'],[0,3.6,0,18,.5,11,'c'],...[-8,-4,0,4,8].flatMap(x=>[[x,0,-5,.3,3.6,.3,'c'],[x,0,5,.3,3.6,.3,'c']])],
  tr:[[-12,-7],[-8,-8],[-4,-8.5],[0,-8.5],[4,-8.5],[8,-8],[12,-7],[-12,7],[12,7],[-12,0],[12,0]],pp:[[2,6.5],[-5,6]],
  floors:[{n:'Floor plan',y:.25,
    rooms:[['Gathering room',-1.5,-3,5,3,[0,.1]],['Servery',-5,0,-1.5,3,[.3,.3]],['Store',-5,-3,-1.5,0,[0,.3]]],
    walls:[[-5,-3,5,-3,.14,[[.1,9.8,'w']]],[5,-3,5,3,.14,[[.1,5.8,'w']]],[-5,3,5,3,.14,[[.1,5.8,'w'],[6,1.8,'D',-1],[7.9,2,'w']]],[-5,-3,-5,3,.14,[[.1,5.8,'w']]],[-1.5,-3,-1.5,3,.12,[[1,.9,'d',1],[3.6,1.8,'o']]],[-5,0,-1.5,0,.12]],
    fur:[...[[.2,-1.6],[3.2,-1.6],[.2,1.6],[3.2,1.6]].flatMap(([x,y])=>[['round',x,y,0,1.1],['chair',x-.85,y,90,.45,.45],['chair',x+.85,y,-90,.45,.45],['chair',x,y-.85,180,.45,.45],['chair',x,y+.85,0,.45,.45]]),['box',-4.6,1.5,90,2.4,.6],['sink',-4.6,1.1,90,.5,.45],['shelf',-4.65,-1.5,90,2.4,.45],['box',-2.2,.9,-90,1.2,.5]],
    out:[['',-8,-4.5,8,4.5,'color-mix(in srgb,var(--timb) 22%,transparent)']],posts:[-8,-4,0,4,8].flatMap(x=>[[x,-5,.3],[x,5,.3]]),dash:[[-9,-5.5,9,5.5,'Roof above']]},
   {n:'Roof and site plan',noSection:true,noArea:true,
    rooms:[['',-9,-5.5,9,5.5]],walls:[[-9,-5.5,9,-5.5,.12],[9,-5.5,9,5.5,.12],[-9,5.5,9,5.5,.12],[-9,-5.5,-9,5.5,.12]],out:[['',-14,-10.5,14,9,'color-mix(in srgb,var(--green) 18%,transparent)']],dash:[[-5,-3,5,3,'Glass room below']],
    fur:[[-12,-7],[-8,-8],[-4,-8.5],[0,-8.5],[4,-8.5],[8,-8],[12,-7],[-12,7],[12,7],[-12,0],[12,0]].map(([x,y])=>['plant',x,y,0,3])}]}
];
P.forEach(p=>{p.slug=p.n.toLowerCase().replace(/[^a-z]+/g,'-');
  const m2=p.villa?OliveCourt.areaM2:p.floors.filter(f=>!f.noArea).reduce((a,f)=>a+f.rooms.reduce((s,r)=>s+(r[3]-r[1])*(r[4]-r[2]),0),0);p.a=Math.round(m2)+' m²'});
return P;
})();
