// Page behaviour: the landing view, one page per project (#project/<name>), and the form.
{
const P=window.Projects,$=id=>document.getElementById(id),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage=$('stage'),homeTitle=document.title,link=p=>'#project/'+p.slug;

// selected work
$('cards').innerHTML=P.map(p=>`<a class="card" href="${link(p)}">${Draw.card(p)}<div class="in"><h3>${p.n}</h3><small>${p.s} · ${p.y}</small><p>${p.d}</p><span class="go">View model and drawings</span></div></a>`).join('');
$('stageViews').innerHTML=OliveCourt.views.map((v,i)=>`<button class="chip" data-v="${i}" aria-pressed="${i===0}">${v[1]}</button>`).join('');
$('pChips').innerHTML=P.map(p=>`<a class="chip" href="${link(p)}" data-slug="${p.slug}">${p.n}</a>`).join('');

// project page
const open=p=>{const i=P.indexOf(p),prev=P[(i+P.length-1)%P.length],next=P[(i+1)%P.length];
  $('pName').textContent=p.n;$('pSub').textContent=p.s;$('pText').textContent=p.d;
  $('pMeta').innerHTML=[['Year',p.y],['Area',p.a],['Status',p.st],['Floors',p.slug==='orchard-pavilion'?'1':p.slug==='tidewater-library'?'1 and tower':'2']].map(m=>`<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join('');
  $('pChips').querySelectorAll('.chip').forEach(c=>c.dataset.slug===p.slug?c.setAttribute('aria-current','page'):c.removeAttribute('aria-current'));
  $('pSheets').innerHTML=Draw.set(p).map(s=>`<figure class="sheet ${s.c}"><button type="button" aria-label="Enlarge: ${s.t}">${s.svg}</button><figcaption><b>${s.t}</b><span>${p.n}</span></figcaption></figure>`).join('');
  $('pMore').hidden=!p.more;if(p.more){$('pMore').querySelector('a').href=p.more[0]}
  $('pPrev').href=link(prev);$('pPrev').querySelector('b').textContent=prev.n;$('pNext').href=link(next);$('pNext').querySelector('b').textContent=next.n;
  $('stageViews').hidden=!p.villa;document.title=p.n+' · '+homeTitle};

const flat=p=>{stage.querySelector('.flat').innerHTML=Draw.card(p)};
let last=null;
const route=()=>{const m=location.hash.match(/^#project\/(.+)$/),p=m&&P.find(q=>q.slug===m[1]),id=location.hash.slice(1),key=p||'home',first=last===null;
  if(last===key)return;last=key;
  $('home').hidden=!!p;$('project').hidden=!p;
  if(p){open(p);$('projSlot').append(stage)}else{$('heroSlot').prepend(stage);document.title=homeTitle}
  document.querySelectorAll('.nav ul a').forEach(a=>p&&a.hash==='#work'?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  flat(p||P[0]);window.Scene3D?.show(p||P[0],!p);
  // keep the page position right when moving between the landing view and a project
  requestAnimationFrame(()=>{const to=!p&&id&&id!=='top'&&$(id);if(to)to.scrollIntoView({behavior:'instant'});else if(!first||p)scrollTo({top:0,behavior:'instant'});if(p&&!first)$('pName').focus({preventScroll:true})})};
addEventListener('hashchange',route);

// enlarge a drawing
const dlg=$('zoom');
$('pSheets').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('zoomT').textContent=b.closest('figure').querySelector('b').textContent;$('zoomB').innerHTML=b.innerHTML.replace(/earth\d+/g,'$&z');dlg.showModal()});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.btn'))dlg.close()});

// process
const S=[['Brief and site',6,'#8fb0bb','Site visits, measured survey, a written brief and a first plinth model of the ground.'],['Concept',8,'#c89b67','Three directions as sketch models, narrowed with you to one, then a cost check.'],['Planning',14,'#d9cfbc','Developed drawings and a 1:100 model for the planning application and neighbours.'],['Technical and tender',12,'#9aa68a','Construction drawings and specification, then tender to three builders we trust.'],['On site',38,'#b5532f','Fortnightly site visits, details resolved as they arise, through to handover.']];
const tot=S.reduce((a,s)=>a+s[1],0);
$('plan').innerHTML=S.map(s=>`<div style="width:${s[1]/tot*100}%;background:${s[2]};color:${s[2]==='#b5532f'?'#fff':'#1c1b18'}">${s[0]}</div>`).join('');
$('scale').innerHTML=`<span>First visit</span><span>about ${Math.round(tot/4.33)} months, ${tot} weeks</span><span>Handover</span>`;
$('steps').innerHTML=S.map(s=>`<div><h3><i style="background:${s[2]}"></i>${s[0]}</h3><small>About ${s[1]} weeks</small><p>${s[3]}</p></div>`).join('');

// form
$('form').addEventListener('submit',e=>{e.preventDefault();const n=$('f-name').value.trim(),m=$('f-email').value.trim();
  $('status').textContent=!n||!/.+@.+\..+/.test(m)?'Please add your name and a valid email.':`Thanks, ${n}. This is a sample site, so nothing was sent; on the live site this would reach the studio.`;});

route();
if(!window.Scene3D)document.querySelectorAll('.no3d').forEach(n=>n.hidden=false);
}
