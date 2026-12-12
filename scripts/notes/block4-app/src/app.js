{
/* ---------- index ---------- */
const LEC=[];const BY={};
B4.weeks.forEach(w=>w.groups.forEach(g=>g.lectures.forEach(l=>{l.week=w;l.group=g;LEC.push(l);BY[l.id]=l;})));
const CH=B4.charts||[];
LEC.forEach(l=>{l.story=(B4.story||{})[l.id]||'';l.charts=CH.filter(c=>c.br.some(b=>b.l.includes(l.id)));const c=(B4.cal||{})[l.id];if(c)l.exam=c.exam;});
const WK={};B4.weeks.forEach(w=>WK['w'+w.n]=w);
const $=s=>document.querySelector(s);
const main=$('#main'),side=$('#side');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=h=>h.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const stars=n=>'★'.repeat(n)+'<span style="opacity:.3">'+'★'.repeat(3-n)+'</span>';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

const VMAP={
'w13-class':{'Gram-positive vs Gram-negative':['gram'],'Viral replication cycle (7 steps)':['viral']},
'w13-transmission':{'Modes of transmission':['spread']},
'w13-outbreak':{'Epidemic curves':['epicurve']},
'w13-interp':{'Blood cultures: pathogen or contaminant?':['bloodcx'],'Susceptibility: S, I, R':['mic']},
'w13-abx':{'Classes by target':['abx']},
'w13-afav':{'Antifungals: target, use, toxicity':['fungal']},
'w14-acute':{'Cardinal signs & why they happen':['extrav']},
'w14-chronic':{'Granulomas':['granuloma']},
'w14-thermo':{'The feedback loop':['thermo']},
'w14-sepsis':{'Definition & septic shock':['shock']},
'w14-immdef':{'Bug pattern → broken arm of immunity':['igg'],'HIV':['hiv']},
'w14-rash':{'Primary lesions':['morph'],'Arrangement & distribution':['config']},
'w15-allergy':{'Anaphylaxis: treat it':['epi'],'Food reactions & food allergy pathogenesis':['dual']},
'w15-testing':{'Likelihood ratios (concept, not calculation)':['lr'],'Skin testing':['spt']},
'w15-autoimm':{'Tolerance':['central','signal'],'Clinical autoimmunity: who gets it':['hla']},
'w15-aefi':{'Vaccine-specific effects & timing':['aefi']}};
/* ---------- storage (best-effort) ---------- */
const KEY='b4-study-v1';
let S={los:{},cards:{},rr:{},set:{hy:false,rc:false}};
try{const t=localStorage.getItem(KEY);if(t){const o=JSON.parse(t);S=Object.assign(S,o);S.set=Object.assign({hy:false,rc:false},o.set||{});}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};

/* ---------- progress ---------- */
const loFrac=l=>{const a=S.los[l.id]||[];return a.filter(Boolean).length/l.los.length;};
const pct=l=>Math.round((loFrac(l)*0.7+((S.cards[l.id]||0)/100)*0.3)*100);
const wkPct=w=>{const ls=[];w.groups.forEach(g=>ls.push(...g.lectures));return Math.round(ls.reduce((s,l)=>s+pct(l),0)/ls.length);};
const ring=(p,c)=>{const r=6.5,C=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 16 16" aria-label="${p}% done"><circle cx="8" cy="8" r="${r}" fill="none" stroke="var(--line)" stroke-width="2.5"/>${p>0?`<circle cx="8" cy="8" r="${r}" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="${C*p/100} ${C}" transform="rotate(-90 8 8)" stroke-linecap="round"/>`:''}</svg>`;};
const wc=n=>`var(--w${n})`;
/* ---------- sidebar ---------- */
function drawSide(cur){
 let h=`<a class="nback" href="../../../">‹ All courses</a><a class="nhome ${cur==='home'?'on':''}" href="#home">⌂ Home</a><a class="nhome ${cur==='flowcharts'?'on':''}" href="#flowcharts">⇄ Flowcharts</a><a class="nhome ${cur==='glossary'?'on':''}" href="#glossary">Aa Glossary</a>`;
 B4.weeks.forEach(w=>{
  const id='w'+w.n;
  h+=`<div class="nweek" data-wk="${w.n}"><a class="nwk ${cur===id?'on':''}" href="#${id}"><span class="tab" style="background:${wc(w.n)}"></span>Week ${w.n}<span class="bar"><i style="width:${wkPct(w)}%;background:${wc(w.n)}"></i></span></a>`;
  if(B4.sheets&&B4.sheets[w.n])h+=`<a class="nsheet ${cur===id+'-sheet'?'on':''}" href="#${id}-sheet">▦ Study sheet</a>`;
  w.groups.forEach(g=>{
   h+=`<div class="ngrp">${esc(g.name)}</div>`;
   g.lectures.forEach(l=>{h+=`<a class="nlec ${cur===l.id?'on':''}" href="#${l.id}">${ring(pct(l),wc(w.n))}<span>${esc(l.title)}</span><span class="st" title="Exam priority">${'★'.repeat(l.y)}</span></a>`;});
  });
  h+='</div>';
 });
 side.innerHTML=h;
}
/* ---------- home ---------- */
function plate(){
 // agar plate: three sectors, each fills with colonies proportional to week progress
 const cx=180,cy=180,R=150;let s=`<svg class="plate" viewBox="0 0 360 360" role="img" aria-label="Progress plate: one sector per week">`;
 s+=`<defs><radialGradient id="ag" cx="40%" cy="35%"><stop offset="0" stop-color="light-dark(#fffaf0,#222a33)"/><stop offset="1" stop-color="light-dark(#f3ece0,#1a2029)"/></radialGradient></defs>`;
 s+=`<ellipse cx="${cx}" cy="${cy+12}" rx="${R+14}" ry="${R+8}" fill="rgb(20 10 40/.08)"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R+12}" fill="var(--panel)" stroke="var(--line)" stroke-width="3"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#ag)"/>`;
 B4.weeks.forEach((w,i)=>{
  const a0=-90+i*120,a1=a0+120,p=wkPct(w);
  const rad=a=>a*Math.PI/180;
  const x0=cx+R*Math.cos(rad(a0)),y0=cy+R*Math.sin(rad(a0)),x1=cx+R*Math.cos(rad(a1)),y1=cy+R*Math.sin(rad(a1));
  s+=`<path d="M${cx},${cy} L${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} Z" fill="${wc(w.n)}" opacity=".07"/>`;
  // colonies: deterministic positions
  const n=6+Math.round(p*0.34);let seed=w.n*97;
  const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
  for(let k=0;k<40;k++){
   const ang=rad(a0+8+rnd()*104),rr=24+rnd()*(R-38),x=cx+rr*Math.cos(ang),y=cy+rr*Math.sin(ang),sz=3+rnd()*7;
   if(k<n){
    if(w.n===13){s+=`<g fill="${wc(w.n)}"><circle cx="${x}" cy="${y}" r="${sz*.55}"/><circle cx="${x+sz*.7}" cy="${y+sz*.2}" r="${sz*.5}"/><circle cx="${x+sz*.3}" cy="${y-sz*.6}" r="${sz*.45}"/></g>`;}
    else if(w.n===14){s+=`<rect x="${x}" y="${y}" width="${sz*1.9}" height="${sz*.7}" rx="${sz*.35}" fill="${wc(w.n)}" transform="rotate(${rnd()*180} ${x} ${y})"/>`;}
    else{s+=`<circle cx="${x}" cy="${y}" r="${sz*.8}" fill="${wc(w.n)}" opacity=".85"/><circle cx="${x-sz*.25}" cy="${y-sz*.25}" r="${sz*.25}" fill="#fff" opacity=".45"/>`;}
   }
  }
  const lx=cx+(R*.62)*Math.cos(rad(a0+60)),ly=cy+(R*.62)*Math.sin(rad(a0+60));
  s+=`<text x="${lx}" y="${ly-4}" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="20" fill="var(--ink)">W${w.n}</text><text x="${lx}" y="${ly+15}" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="14" fill="${wc(w.n)}">${p}%</text>`;
 });
 [0,1,2].forEach(i=>{const a=(-90+i*120)*Math.PI/180;s+=`<line x1="${cx}" y1="${cy}" x2="${cx+R*Math.cos(a)}" y2="${cy+R*Math.sin(a)}" stroke="var(--line)" stroke-width="2"/>`;});
 s+=`<ellipse cx="${cx-55}" cy="${cy-80}" rx="46" ry="16" fill="#fff" opacity=".18" transform="rotate(-35 ${cx-55} ${cy-80})"/></svg>`;
 return s;
}
function viewHome(){
 const nL=LEC.length,nC=LEC.reduce((s,l)=>s+l.cards.length,0);
 let h=`<section class="hero"><div><div class="crumb"><a href="../../../">Courses</a> › <a href="../">Foundations of Medicine</a> · Weeks 13–15</div><h1>Block 4: Immunity &amp; Infection</h1><p>${nL} lectures, each built around its learning objectives. Start with a week's <b>study sheet</b> for the big picture, read the lectures for detail, and use the <b>flowcharts</b> to tie it together. Jargon is tap-to-define; ★ highlights mark what's been on past exams.</p>
 <div class="row" style="margin-top:16px"><a class="btn pri" href="#w13-sheet">Week 13 study sheet</a><a class="btn" href="#flowcharts">Flowcharts</a><a class="btn" href="#glossary">Glossary</a></div></div>${plate()}</section>`;
 h+=`<div class="wks">`+B4.weeks.map(w=>{const n=w.groups.reduce((s,g)=>s+g.lectures.length,0);return `<div class="card wk" style="--c:${wc(w.n)}"><a class="wkl" href="#w${w.n}"><span class="crumb" style="margin:0">Week ${w.n} · ${n} lectures</span><h3>${esc(w.title)}</h3><p>${esc(w.blurb)}</p></a><div class="pbar"><i style="width:${wkPct(w)}%"></i></div><a class="wks2" href="#w${w.n}-sheet">▦ Study sheet →</a></div>`;}).join('')+`</div>`;
 h+=`<h2 class="h2">How to study this in the least time</h2><div class="how">
 <div class="card"><h4>1 · Big picture first</h4><p>Read the week's <b>study sheet</b>: one page, organised by idea, not by lecture.</p></div>
 <div class="card"><h4>2 · Then the detail</h4><p>Open a lecture. <b>Must know</b> sections are open, <b>Background</b> ones start closed. Tick each objective once you can explain it.</p></div>
 <div class="card"><h4>3 · Recall, don't reread</h4><p>Turn on <b>Recall mode</b> to hide key facts, then do the lecture's <b>Rapid review</b> and <b>Flashcards</b>.</p></div></div>`;
 h+=`<p class="small">${nC} flashcards. Progress is saved in this browser only. Content is condensed from your Week 13–15 slides; where a slide was image-only, standard values matching the slide were filled in and flagged in small print.</p>`;
 main.innerHTML=h;
}
/* ---------- week ---------- */
function viewWeek(w){
 const ls=[];w.groups.forEach(g=>ls.push(...g.lectures));
 let h=`<div class="crumb"><a href="#home">Home</a> › Week ${w.n}</div><div class="wkhead" style="--c:${wc(w.n)}"><h1>Week ${w.n}: ${esc(w.title)}</h1><p>${esc(w.blurb)}</p></div>
 <div class="row">${B4.sheets&&B4.sheets[w.n]?`<a class="btn pri" href="#w${w.n}-sheet">▦ Study sheet (one page)</a>`:''}<button class="btn" id="wf">Week flashcards (${ls.reduce((s,l)=>s+l.cards.length,0)})</button></div>`;
 w.groups.forEach(g=>{
  h+=`<div class="gh">${esc(g.name)}</div><div class="lgrid">`+g.lectures.map(l=>`<a class="card lc" href="#${l.id}"><div class="row" style="justify-content:space-between"><span class="stars" title="Exam priority">${stars(l.y)}</span>${ring(pct(l),wc(w.n))}</div><h4>${esc(l.title)}</h4><p>${esc(l.big)}</p><div class="meta"><span>~${l.mins} min</span><span>${l.los.length} objectives</span></div></a>`).join('')+`</div>`;
 });
 main.innerHTML=h;
 $('#wf').onclick=()=>{main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › <a href="#w${w.n}">Week ${w.n}</a> › Flashcards</div><h1 class="pt">Week ${w.n} flashcards</h1><div id="pane"></div>`;cards($('#pane'),ls.flatMap(l=>l.cards.map(c=>({q:c[0],a:c[1],t:l.title}))),null);scrollTo(0,0);};
}

/* ---------- study sheet (mind map) ---------- */
function viewSheet(w){
 const s=B4.sheets[w.n];const B=s.branches,top=Math.ceil(B.length/2);
 main.classList.add('wide');
 main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › <a href="#w${w.n}">Week ${w.n}</a> › Study sheet</div>
 <div class="lh"><h1>Week ${w.n} study sheet</h1><div class="meta"><span>One page, organised by idea. Highlighted text has been on past exams.</span><span><button class="lnk" id="rcS">${S.set.rc?'Show':'Hide'} highlighted facts</button></span></div></div>
 <div class="mmw"><div class="mm" style="--cols:${top}">
  <svg class="mml" aria-hidden="true"></svg>
  ${B.map((b,i)=>`<section class="mmb c${i} ${i<top?'up':'dn'}" style="grid-column:${(i%top)+1};grid-row:${i<top?1:3}"><header><span class="mmi">${i+1}</span><div><h2>${esc(b.t)}</h2><p>${esc(b.q)}</p></div></header>${b.img?`<figure class="mmf"><button class="lfbtn" data-full="${b.img}" aria-label="Enlarge: ${esc(b.cap||'')}"><img loading="lazy" src="${b.img}" alt="${esc(b.cap||'')}"></button><figcaption>${esc(b.cap||'')}<span>From the lecture slides</span></figcaption></figure>`:''}<ul class="mmn">${b.n.map(([a,t])=>`<li><b>${a}</b><span>${t}</span></li>`).join('')}</ul>${b.x?`<p class="mmx">↔ ${esc(b.x)}</p>`:''}</section>`).join('')}
  <div class="mmc" style="grid-row:2"><b>${esc(s.center)}</b><span>${esc(s.sub)}</span></div>
 </div></div>
 <div class="pn">${B4.weeks.map(x=>x.n!==w.n&&B4.sheets[x.n]?`<a class="btn" href="#w${x.n}-sheet">Week ${x.n} sheet</a>`:'').join('')}<a class="btn" href="#w${w.n}">Week ${w.n} lectures →</a></div>`;
 $('#rcS').onclick=()=>{setRC(!S.set.rc);$('#rcS').textContent=(S.set.rc?'Show':'Hide')+' highlighted facts';};
 glossify(main,'.mmn span');
 const mm=main.querySelector('.mm');drawLinks(mm);const ro=new ResizeObserver(()=>drawLinks(mm));ro.observe(mm);
 main.querySelectorAll('.mmf img').forEach(im=>im.addEventListener('load',()=>drawLinks(mm)));
}
function drawLinks(mm){
 const svg=mm.querySelector('.mml'),c=mm.querySelector('.mmc');if(!svg||!c)return;
 if(getComputedStyle(svg).display==='none'){svg.innerHTML='';return;}
 const R=mm.getBoundingClientRect(),cr=c.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${R.width} ${R.height}`);
 let p='';mm.querySelectorAll('.mmb').forEach(b=>{const br=b.getBoundingClientRect(),up=b.classList.contains('up');
  const bx=br.left+br.width/2-R.left,by=(up?br.bottom:br.top)-R.top;
  const cx=Math.max(cr.left+24,Math.min(cr.right-24,bx))-R.left,cy=(up?cr.top:cr.bottom)-R.top;const m=(by+cy)/2;
  const col=getComputedStyle(b).getPropertyValue('--bc').trim();
  p+=`<path d="M${cx},${cy} C${cx},${m} ${bx},${m} ${bx},${by}" stroke="${col}" /><circle cx="${bx}" cy="${by}" r="4" fill="${col}"/>`;});
 svg.innerHTML=p;
}
/* ---------- lecture ---------- */
let curTab='learn';
const YL={H:'Must know',M:'Good to know',L:'Background'};
function viewLecture(l,tab){
 curTab=tab||'learn';
 const i=LEC.indexOf(l),prev=LEC[i-1],next=LEC[i+1];
 const T=[['learn','Learn'],['rr','Rapid review'],['cards',`Flashcards (${l.cards.length})`]];if(l.charts.length)T.splice(1,0,['flow',`Flowcharts (${l.charts.length})`]);
 main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › <a href="#w${l.week.n}">Week ${l.week.n}</a> › ${esc(l.group.name)}</div>
 <div class="lh"><h1>${esc(l.title)}</h1><div class="meta"><span>${esc(l.who)}</span><span>~${l.mins} min read</span><span>Exam priority: <b class="pri${l.y}">${['','low','medium','high'][l.y]}</b></span></div></div>
 <div class="tabs" role="tablist">${T.map(([k,t])=>`<button role="tab" data-t="${k}" class="${k===curTab?'on':''}">${t}</button>`).join('')}</div>
 <div id="pane"></div>
 <div class="pn">${prev?`<a class="btn" href="#${prev.id}">← ${esc(prev.title)}</a>`:'<span></span>'}${next?`<a class="btn" href="#${next.id}">${esc(next.title)} →</a>`:''}</div>`;
 main.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>goTab(l,b.dataset.t,false));
 pane(l);
}
function goTab(l,t,scroll){curTab=t;main.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t===t));pane(l);if(scroll)$('.tabs').scrollIntoView({behavior:'smooth'});}
function pane(l){
 stopAllViz();const p=$('#pane');main.classList.toggle('wide',curTab==='flow');
 if(curTab==='learn')learn(p,l);
 else if(curTab==='flow')lecCharts(p,l);
 else if(curTab==='rr')rapid(p,l);
 else cards(p,l.cards.map(c=>({q:c[0],a:c[1]})),l);
}
function stackTable(t){const rows=[...t.rows];if(!rows.length)return;const hd=[...rows[0].cells];if(!hd.every(c=>c.tagName==='TH')||hd.length<3||!hd[0].textContent.trim())return;
 t.classList.add('stk');t.parentElement.classList.add('tws');const lab=hd.map(c=>c.textContent.trim());
 rows.slice(1).forEach(r=>[...r.cells].forEach((c,i)=>{if(i>0&&lab[i])c.dataset.label=lab[i];}));}
function learn(p,l){
 const done=S.los[l.id]||[],vm=VMAP[l.id]||{},e=l.exam;
 const nd=done.filter(Boolean).length,hidden=l.secs.filter(s=>s.y!=='H').length;
 const ok=x=>x&&x!=='—';
 let h=`<section class="lhd card"><p class="big"><span>The big idea</span>${esc(l.big)}</p>
 ${e?`<p class="hw"><b>How it's tested</b><span>${esc(e.ask)}</span></p>`:''}
 ${e&&ok(e.skip)?`<p class="hs"><b>Don't spend time on</b><span>${esc(e.skip)}</span></p>`:''}${e&&e.note?`<p class="hn"><b>Heads-up</b><span>${esc(e.note)}</span></p>`:''}
 <details class="lx"><summary><b>Learning objectives</b><span class="lxs" id="ndone">${nd} of ${l.los.length} ticked</span></summary><ol class="los">${l.los.map((o,k)=>`<li><label><input type="checkbox" data-i="${k}" ${done[k]?'checked':''}><span>${esc(o)}</span></label></li>`).join('')}</ol><p class="small">Tick an objective once you can explain it without looking.</p></details>
 ${l.story?`<details class="lx"><summary><b>New to this? 2-minute primer</b><span class="lxs">the same ideas in plain English</span></summary><div class="stb">${l.story}</div></details>`:''}
 <div class="lft"><span><span class="kd">Highlighted ★</span> on past exams · <span class="gl-demo">dotted</span> tap to define</span><span><button class="lnk" data-ex="1">Expand all</button> · <button class="lnk" data-ex="0">Collapse all</button></span></div></section>`;
 if(S.set.hy&&hidden)h+=`<p class="note">Showing <b>must-know</b> sections only (${hidden} hidden). Turn off “Must-know only” at the top to see everything.</p>`;
 h+=l.secs.map((s,k)=>{const vz=(vm[s.t]||[]).map(v=>`<div data-v="${v}"></div>`).join('');return `<details class="sec y${s.y}" id="${l.id}-s${k}" ${s.y!=='L'?'open':''}><summary><h3>${esc(s.t)}</h3><span class="yl y${s.y}">${YL[s.y]}</span></summary><div class="sb">${s.h}${vz}${figHTML(l.id,s.t)}</div></details>`;}).join('');
 p.innerHTML=h;
 p.querySelectorAll('.sb b').forEach(b=>{if(b.closest('th,h5,.k,.exam,li>b:first-child'))return;let f=b.parentElement.firstChild;while(f&&f.nodeType===3&&!f.textContent.trim())f=f.nextSibling;if(f===b)return;b.replaceWith(...b.childNodes);});
 p.querySelectorAll('table.tbl').forEach(t=>{if(!t.parentElement.classList.contains('tw')){const d=document.createElement('div');d.className='tw';t.replaceWith(d);d.appendChild(t);}});
 p.querySelectorAll('table.tbl').forEach(stackTable);
 stopAllViz();mountViz(p);
 glossify(p,'.sb, .stb, .hw');
 p.querySelectorAll('[data-ex]').forEach(x=>x.onclick=()=>p.querySelectorAll('.sec').forEach(d=>d.open=x.dataset.ex==='1'));
 p.querySelectorAll('.los input').forEach(c=>c.onchange=()=>{const a=S.los[l.id]||Array(l.los.length).fill(false);a[+c.dataset.i]=c.checked;S.los[l.id]=a;save();$('#ndone').textContent=`${a.filter(Boolean).length} of ${l.los.length} ticked`;drawSide(l.id);});
}
const words=s=>new Set(s.toLowerCase().replace(/<[^>]+>/g,' ').match(/[a-z0-9₂]{3,}/g)||[]);
const overlap=(a,b)=>{let n=0;a.forEach(x=>{if(b.has(x))n++;});return n/Math.min(a.size,b.size||1);};
function rapid(p,l){
 const know=(l.exam&&l.exam.know)||[];const K=know.map(words);
 const rest=l.rr.filter(r=>{const w=words(r);return !K.some(k=>overlap(w,k)>0.55);});
 p.innerHTML=`<div class="card rrc">${know.length?`<h3>Know cold <span class="small">from the QBank and past exams</span></h3><ul class="rr rrk">${know.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:''}${rest.length?`<h3>${know.length?'Also on the must-know list':'Must-know list'}</h3><ul class="rr">${rest.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:''}</div>
 <p class="small">Read once, then cover each line and say it out loud. ${B4.sheets&&B4.sheets[l.week.n]?`For the whole week on one page, see the <a href="#w${l.week.n}-sheet">Week ${l.week.n} study sheet</a>.`:''}</p>
 <div class="row"><button class="btn pri" id="rrd">${S.rr[l.id]?'✓ Reviewed':'Mark as reviewed'}</button><button class="btn" id="toc">Flashcards →</button></div>`;
 $('#rrd').onclick=e=>{S.rr[l.id]=!S.rr[l.id];save();e.target.textContent=S.rr[l.id]?'✓ Reviewed':'Mark as reviewed';};
 $('#toc').onclick=()=>goTab(l,'cards',false);
}
/* ---------- flashcards ---------- */
let keyH=null;
function cards(p,list,l){
 let deck=list.map((c,i)=>i),known=0,again=0,flipped=false,round=1;
 const total=list.length;
 const draw=()=>{
  if(!deck.length){
   if(l){S.cards[l.id]=Math.round(known/total*100);save();}
   p.innerHTML=`<div class="card qz" style="text-align:center"><div class="score">${known}/${total}</div><p>known on first try. ${again?`You marked ${again} card${again>1?'s':''} “Again” — they were repeated until you got them.`:'Perfect run.'}</p><div class="row" style="justify-content:center"><button class="btn pri" id="re">Restart (shuffled)</button></div></div>`;
   $('#re').onclick=()=>cards(p,shuffle(list),l);

   keyH=null;return;
  }
  const c=list[deck[0]];flipped=false;
  p.innerHTML=`<div class="prog"><span>Left: <b>${deck.length}</b></span><span>Known: <b>${known}</b></span><span>Again: <b>${again}</b></span></div>
  <div class="fc" id="fc"><div class="fci"><div class="face front">${c.t?`<span class="tag">${esc(c.t)}</span>`:''}<div class="q">${esc(c.q)}</div><span class="hint">Tap or press Space to flip</span></div><div class="face back"><div class="a">${esc(c.a)}</div><span class="hint">1 = Again · 2 = Got it</span></div></div></div>
  <div class="fcbar"><button class="btn" id="fA">↺ Again</button><button class="btn pri" id="fF">Flip</button><button class="btn saf" id="fK">✓ Got it</button><button class="btn" id="fS" title="Shuffle remaining">Shuffle</button></div>`;
  const fc=$('#fc');
  const flip=()=>{flipped=!flipped;fc.classList.toggle('fl',flipped);};
  const rate=ok=>{const i=deck.shift();if(ok){if(!list[i]._miss)known++;}else{again+=list[i]._miss?0:1;list[i]._miss=true;deck.splice(Math.min(deck.length,3),0,i);}draw();};
  fc.onclick=flip;$('#fF').onclick=flip;$('#fA').onclick=()=>rate(false);$('#fK').onclick=()=>rate(true);
  $('#fS').onclick=()=>{deck=shuffle(deck);draw();};
  keyH=e=>{if(e.target.tagName==='INPUT')return;if(e.code==='Space'){e.preventDefault();flip();}else if(e.key==='1')rate(false);else if(e.key==='2')rate(true);};
 };
 list=list.map(c=>Object.assign({},c,{_miss:false}));
 draw();
}

/* ---------- search ---------- */
const IDX=[];LEC.forEach(l=>{l.secs.forEach((s,i)=>IDX.push({l,i,t:s.t,y:s.y,x:strip(s.h)}));l.cards.forEach(c=>IDX.push({l,i:-1,t:'Flashcard: '+c[0],y:'',x:c[0]+' — '+c[1]}));});
function viewSearch(q){
 const terms=q.toLowerCase().split(/\s+/).filter(Boolean);
 const hits=IDX.filter(r=>{const s=(r.t+' '+r.x+' '+r.l.title).toLowerCase();return terms.every(t=>s.includes(t));}).slice(0,60);
 const hl=s=>{let o=esc(s);terms.forEach(t=>{o=o.replace(new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>');});return o;};
 const snip=x=>{const lx=x.toLowerCase();const j=Math.max(0,lx.indexOf(terms[0])-60);return (j>0?'…':'')+x.slice(j,j+200)+(x.length>j+200?'…':'');};
 main.innerHTML=`<h1 style="font-size:30px;margin-bottom:6px">Search: “${esc(q)}”</h1><p class="small">${hits.length} result${hits.length===1?'':'s'}${hits.length===60?' (showing first 60)':''}</p><div class="card">${hits.map((r,k)=>`<a class="res" href="#${r.l.id}" data-s="${r.i}"><small>Week ${r.l.week.n} · ${esc(r.l.title)} ${r.y?`· <span class="badge b${r.y}">${YL[r.y]}</span>`:''}</small><div><b>${hl(r.t)}</b></div><p>${hl(snip(r.x))}</p></a>`).join('')||'<p style="padding:14px">No matches. Try a drug, bug or term (e.g. “ESBL”, “Kawasaki”, “droplet”).</p>'}</div>`;
 main.querySelectorAll('.res').forEach(a=>a.onclick=()=>{pendingSec=+a.dataset.s;$('#q').value='';});
}
let pendingSec=-1;

/* ---------- toggles ---------- */
function setHY(v){S.set.hy=v;save();document.body.classList.toggle('hy-only',v);$('#hyT').setAttribute('aria-pressed',v);const sm=main.querySelector('.big');if(sm&&curTab==='learn'){const l=BY[location.hash.slice(1)];if(l)learn($('#pane'),l);}}
function setRC(v){S.set.rc=v;save();document.body.classList.toggle('recall',v);$('#rcT').setAttribute('aria-pressed',v);}
$('#hyT').onclick=()=>setHY(!S.set.hy);
$('#rcT').onclick=()=>setRC(!S.set.rc);
const mqD=matchMedia('(prefers-color-scheme: dark)');
function setTheme(t){try{localStorage.setItem('mednotes-theme',t)}catch(e){}document.documentElement.dataset.theme=t;}
$('#thT').onclick=()=>{const cur=document.documentElement.dataset.theme||(mqD.matches?'dark':'light');setTheme(cur==='dark'?'light':'dark');};

document.addEventListener('click',e=>{const k=e.target.closest('.k');if(k&&document.body.classList.contains('recall')){k.classList.toggle('rev');}});
document.addEventListener('keydown',e=>{if(keyH)keyH(e);});

/* ---------- router ---------- */

/* ---------- flowcharts ---------- */
const KL={tell:'Clue',bug:'Bugs',test:'Test',do:'Do',watch:'Watch',trap:'Trap'};
function chartHTML(c,here){
 const lec=[...new Set(c.br.flatMap(b=>b.l))].filter(x=>BY[x]);
 return `<section class="ch" id="ch-${c.id}"><div class="chq"><span class="kick">The question</span><h2>${esc(c.q)}</h2><ul>${c.sum.map(s=>`<li>${s}</li>`).join('')}</ul></div>
 <div class="chfork" style="--n:${c.br.length}">${c.br.map((b,i)=>`<a href="#" class="c${i}" data-br="${c.id}-${i}">${esc(b.n)}</a>`).join('')}</div>
 <div class="chb">${c.br.map((b,i)=>`<details class="br c${i} ${here&&b.l.includes(here)?'here':''}" id="br-${c.id}-${i}" open><summary><span class="brn">${esc(b.n)}</span><span class="brt">${b.tell}</span></summary><div class="brb">${b.r.map(([k,t])=>`<div class="rw ${k}"><span class="rk">${KL[k]}</span><span class="rt">${t}</span></div>`).join('')}</div><p class="brl">${b.l.filter(x=>BY[x]).map(x=>`<a href="#${x}" class="${x===here?'cur':''}">${esc(BY[x].title)}</a>`).join(' · ')}</p></details>`).join('')}</div>
 ${c.foot?`<p class="chft">${c.foot}</p>`:''}</section>`;
}
function wireCharts(root){
 glossify(root,'.chq li, .brt, .rt, .chft');
 const narrow=matchMedia('(max-width:700px)').matches;
 if(narrow)root.querySelectorAll('.br').forEach(d=>{d.open=d.classList.contains('here');});
 root.querySelectorAll('[data-br]').forEach(a=>a.onclick=e=>{e.preventDefault();const d=document.getElementById('br-'+a.dataset.br);if(!d)return;d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'});d.classList.remove('flash');void d.offsetWidth;d.classList.add('flash');});
}
function lecCharts(p,l){
 p.innerHTML=`<p class="lead">The flowcharts are organised by clinical question, not by lecture. Branches that use <b>this lecture</b> are outlined.</p>`+l.charts.map(c=>`<div class="chw"><div class="chth"><h2>${esc(c.title)}</h2><a class="btn" href="#chart-${c.id}">Open on its own page →</a></div>${chartHTML(c,l.id)}</div>`).join('');
 wireCharts(p);
}
function viewCharts(){
 main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › Flowcharts</div><div class="lh"><h1>Flowcharts</h1><div class="meta"><span>${CH.length} charts that organise the whole block by how you'd think about a patient</span></div></div>
 <div class="chgrid">${CH.map((c,i)=>`<a class="card chc" href="#chart-${c.id}"><span class="kick">${i+1} · ${c.br.length} branches</span><h3>${esc(c.title)}</h3><p>${esc(c.q)}</p><div class="chips">${c.br.map((b,k)=>`<span class="chip c${k}">${esc(b.n)}</span>`).join('')}</div></a>`).join('')}</div>
 <p class="small">How to read them: the dark box is the question and the rules for every branch. Each branch is one answer to that question, with <span class="rkd tell">clues</span>, <span class="rkd bug">bugs</span>, <span class="rkd test">tests</span>, <span class="rkd do">what to do</span>, <span class="rkd watch">red flags</span> and <span class="rkd trap">traps</span>. Highlighted text has been on past exams.</p>`;
}
function viewChart(c){
 const i=CH.indexOf(c),prev=CH[i-1],next=CH[i+1];main.classList.add('wide');
 main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › <a href="#flowcharts">Flowcharts</a> › ${esc(c.title)}</div><div class="lh"><h1>${esc(c.title)}</h1></div>${chartHTML(c,null)}
 <div class="pn">${prev?`<a class="btn" href="#chart-${prev.id}">← ${esc(prev.title)}</a>`:'<span></span>'}${next?`<a class="btn" href="#chart-${next.id}">${esc(next.title)} →</a>`:''}</div>`;
 wireCharts(main);
}
/* ---------- glossary ---------- */
const GL=new Map();const GLT=[];
(B4.gloss||[]).forEach(([t,d,al])=>{const e={t,d};[t,...(al||[])].forEach(x=>{GL.set(x.toLowerCase(),e);GLT.push(x);});});
GLT.sort((a,b)=>b.length-a.length);
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const isAcr=x=>/^[A-Z0-9₂+\-−()]+$/.test(x)&&x.length<=6;
const GRE_I=new RegExp('(?<![\\w-])('+GLT.filter(x=>!isAcr(x)).map(reEsc).join('|')+')(?![\\w-])','gi');
const GRE_S=new RegExp('(?<![\\w-])('+GLT.filter(isAcr).map(reEsc).join('|')+')(?![\\w-])','g');
function glossify(root,sel){
 root.querySelectorAll(sel).forEach(box=>{
  const seen=new Set();
  const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('a,button,.gl,h3,summary,.fstar,.yl,script,style,svg,.lfigs,[data-v]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(tn=>{
   const txt=tn.nodeValue;const hits=[];
   for(const re of [GRE_I,GRE_S]){re.lastIndex=0;let m;while((m=re.exec(txt))){hits.push([m.index,m[0]]);}}
   if(!hits.length)return;
   hits.sort((a,b)=>a[0]-b[0]||b[1].length-a[1].length);
   const frag=document.createDocumentFragment();let pos=0,used=false;
   hits.forEach(([i,w])=>{
    if(i<pos)return;const e=GL.get(w.toLowerCase());if(!e||seen.has(e.t))return;seen.add(e.t);
    frag.append(txt.slice(pos,i));const b=document.createElement('button');b.className='gl';b.type='button';b.dataset.g=e.t;b.textContent=w;frag.append(b);pos=i+w.length;used=true;
   });
   if(!used)return;frag.append(txt.slice(pos));tn.replaceWith(frag);
  });
 });
}
const pop=document.createElement('div');pop.className='glpop';pop.setAttribute('role','tooltip');document.body.appendChild(pop);
function showGl(b){const e=GL.get(b.dataset.g.toLowerCase());if(!e)return;pop.innerHTML=`<b>${esc(e.t)}</b><span>${esc(e.d)}</span><a href="#glossary">Open glossary →</a>`;pop.classList.add('on');
 const r=b.getBoundingClientRect(),pw=Math.min(340,innerWidth-24);pop.style.width=pw+'px';let x=r.left+r.width/2-pw/2;x=Math.max(12,Math.min(x,innerWidth-pw-12));
 const below=r.bottom+8+pop.offsetHeight<innerHeight;pop.style.left=x+'px';pop.style.top=(below?r.bottom+8:r.top-8-pop.offsetHeight)+'px';}
document.addEventListener('click',e=>{const b=e.target.closest('.gl');if(b){e.preventDefault();showGl(b);return;}if(!e.target.closest('.glpop'))pop.classList.remove('on');});
document.addEventListener('mouseover',e=>{const b=e.target.closest('.gl');if(b&&matchMedia('(hover:hover)').matches)showGl(b);});
document.addEventListener('mouseout',e=>{const b=e.target.closest('.gl');if(b&&matchMedia('(hover:hover)').matches&&!e.relatedTarget?.closest?.('.glpop'))pop.classList.remove('on');});
addEventListener('scroll',()=>pop.classList.remove('on'),{passive:true});
function viewGlossary(){
 const items=[...new Map((B4.gloss||[]).map(g=>[g[0],g])).values()].sort((a,b)=>a[0].localeCompare(b[0],undefined,{sensitivity:'base'}));
 const L=[...new Set(items.map(g=>g[0][0].toUpperCase().replace(/[^A-Z]/,'#')))];
 main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › Glossary</div><div class="lh"><h1>Glossary</h1><div class="meta"><span>${items.length} terms in plain English</span></div></div>
 <input class="glf" id="glf" placeholder="Filter terms…" aria-label="Filter glossary"><nav class="gll">${L.map(c=>`<a href="#" data-l="${c}">${c}</a>`).join('')}</nav>
 <dl class="gld">${items.map(([t,d,al])=>`<div data-k="${esc((t+' '+(al||[]).join(' ')+' '+d).toLowerCase())}" data-l="${t[0].toUpperCase().replace(/[^A-Z]/,'#')}"><dt>${esc(t)}${al&&al.length?` <span class="small">(${esc(al.slice(0,3).join(', '))})</span>`:''}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`;
 $('#glf').oninput=e=>{const v=e.target.value.toLowerCase();main.querySelectorAll('.gld>div').forEach(x=>x.hidden=v&&!x.dataset.k.includes(v));};
 main.querySelectorAll('[data-l]').forEach(a=>{if(a.tagName==='A')a.onclick=ev=>{ev.preventDefault();const t=main.querySelector(`.gld>div[data-l="${a.dataset.l}"]`);t&&t.scrollIntoView({behavior:'smooth'});};});
}
function route(){
 const id=(location.hash||'#home').slice(1);
 keyH=null;closeSide();stopAllViz();main.classList.remove('wide');
 const wk=id.match(/^w(\d+)-sheet$/);
 if(BY[id]){main.dataset.wk=BY[id].week.n;viewLecture(BY[id]);drawSide(id);
  if(pendingSec>-1){const s=document.getElementById(id+'-s'+pendingSec);pendingSec=-1;if(s){if(getComputedStyle(s).display==='none')setHY(false);const s2=document.getElementById(s.id);s2.open=true;setTimeout(()=>{s2.scrollIntoView({block:'start'});s2.classList.add('flash');},30);return;}}
 }
 else if(WK[id]){main.dataset.wk=WK[id].n;viewWeek(WK[id]);drawSide(id);}
 else if(wk&&WK['w'+wk[1]]&&B4.sheets&&B4.sheets[wk[1]]){main.dataset.wk=wk[1];viewSheet(WK['w'+wk[1]]);drawSide(id);}
 else if(id==='glossary'){delete main.dataset.wk;viewGlossary();drawSide('glossary');}
 else if(id==='flowcharts'){delete main.dataset.wk;viewCharts();drawSide('flowcharts');}
 else if(id.startsWith('chart-')&&CH.find(c=>'chart-'+c.id===id)){delete main.dataset.wk;viewChart(CH.find(c=>'chart-'+c.id===id));drawSide('flowcharts');}
 else{delete main.dataset.wk;viewHome();drawSide('home');}
 scrollTo(0,0);
}
let st;$('#q').addEventListener('input',e=>{clearTimeout(st);const v=e.target.value.trim();st=setTimeout(()=>{if(v.length>=2){keyH=null;viewSearch(v);}else if(!v)route();},180);});
const closeSide=()=>{side.classList.remove('open');$('#bd').classList.remove('open');};
$('#menu').onclick=()=>{side.classList.toggle('open');$('#bd').classList.toggle('open');};
$('#bd').onclick=closeSide;
window.addEventListener('hashchange',route);
const hdr=$('.top');const setTH=()=>document.documentElement.style.setProperty('--th',hdr.offsetHeight+'px');
const hro=new ResizeObserver(setTH);hro.observe(hdr);setTH();
setHY(S.set.hy);setRC(S.set.rc);
route();
function figHTML(lid,t){const fs=(B4.figs&&B4.figs[lid]&&B4.figs[lid][t])||[];if(!fs.length)return '';
return `<div class="lfigs n${Math.min(fs.length,3)}"><div class="lfhd">From the lecture</div>${fs.map(g=>`<figure class="lfig"><button class="lfbtn" data-full="${g.f}" aria-label="Enlarge: ${esc(g.c)}"><img loading="lazy" src="${g.f}" alt="${esc(g.c)}"></button><figcaption>${esc(g.c)}<span>${esc(g.s)}</span></figcaption></figure>`).join('')}</div>`;}
document.addEventListener('click',e=>{const b=e.target.closest('.lfbtn');if(b){const f=b.closest('.lfig');const d=document.createElement('div');d.className='lbox';d.innerHTML=`<figure><img src="${b.dataset.full}" alt=""><figcaption>${f.querySelector('figcaption').innerHTML}</figcaption></figure><button class="lbx" aria-label="Close">✕</button>`;document.body.appendChild(d);document.body.style.overflow='hidden';return;}
const lb=e.target.closest('.lbox');if(lb&&!e.target.closest('.lbox img')){lb.remove();document.body.style.overflow='';}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const lb=document.querySelector('.lbox');if(lb){lb.remove();document.body.style.overflow='';}}});
}
