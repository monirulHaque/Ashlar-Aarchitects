// stone coursing bands between sections
document.querySelectorAll('.courses').forEach(el=>{const rnd=s=>()=>(s=s*16807%2147483647)/2147483647,r=rnd(+el.dataset.seed||3),W=1240,rows=3,h=64/rows;let out='';
  for(let j=0;j<rows;j++){let x=-r()*60;while(x<W){const w=50+r()*90,odd=r()<.04;out+=`<rect x="${x.toFixed(1)}" y="${(j*h+1.5).toFixed(1)}" width="${(w-3).toFixed(1)}" height="${(h-3).toFixed(1)}" fill="var(${odd?'--red':r()<.5?'--stone':'--stone2'})"/>`;x+=w}}
  el.innerHTML=`<svg viewBox="0 0 ${W} 64" preserveAspectRatio="xMidYMid slice">${out}</svg>`;});
