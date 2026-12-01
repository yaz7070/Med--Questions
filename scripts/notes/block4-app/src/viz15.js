/* ================= WEEK 15 ================= */

/* ---- Gell & Coombs ---- */
V.gell=el=>{
 const b=frame(el,{t:'Hypersensitivity types I–IV',kind:'Animated',hint:'Tap a type'});
 const S=[
  {n:'I · IgE',tm:'Minutes',x:'Allergen <b>cross-links IgE</b> on mast cells → degranulation (histamine) → hives, wheeze, hypotension. <b>Anaphylaxis</b>, allergic rhinitis, immediate food/drug/venom allergy.',
   s:`<circle cx="200" cy="110" r="56" fill="#f2d9a6" stroke="#c99a3c" stroke-width="3"/>${T(200,182,'mast cell',{a:'middle',s:11,c:'var(--mute)'})}
   ${[[160,62,-40],[200,50,0],[240,62,40]].map(([x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M0 8 L0 -6 M0 -6 l-7 -9 M0 -6 l7 -9" stroke="var(--vio)" stroke-width="3.5" fill="none"/></g>`).join('')}
   <g class="allg"><polygon points="200,18 210,26 206,38 194,38 190,26" fill="var(--saf)"/></g>
   <g class="gran">${Array.from({length:12},(_,k)=>{const a=k/12*6.283;return `<circle cx="${200+40*Math.cos(a)}" cy="${110+40*Math.sin(a)}" r="5" fill="#a0522d" style="--dx:${Math.cos(a)*55}px;--dy:${Math.sin(a)*55}px"/>`;}).join('')}</g>
   ${T(320,108,'histamine,',{s:12,c:'var(--ink)'})}${T(320,124,'tryptase…',{s:12,c:'var(--ink)'})}`},
  {n:'II · Cytotoxic',tm:'Hours–days',x:'<b>IgG/IgM bind antigen on a cell</b> → complement (MAC) lyses it. Drug-induced <b>hemolytic anemia</b>, thrombocytopenia, interstitial nephritis.',
   s:`<g class="lyse"><ellipse cx="200" cy="110" rx="58" ry="40" fill="#e05252"/><ellipse cx="200" cy="110" rx="30" ry="18" fill="#c43c3c"/></g>${T(200,176,'red cell + drug antigen',{a:'middle',s:11,c:'var(--mute)'})}
   ${[[150,70,-35],[250,70,35],[200,62,0]].map(([x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M0 8 L0 -10 M0 -10 l-8 -10 M0 -10 l8 -10" stroke="var(--vio)" stroke-width="4" fill="none"/></g>`).join('')}
   <g class="mac"><circle cx="270" cy="120" r="10" fill="none" stroke="var(--iod)" stroke-width="4"/>${T(286,124,'MAC',{s:12,w:800,c:'var(--iod)'})}</g>`},
  {n:'III · Immune complex',tm:'1–3 weeks',x:'<b>Antigen–antibody complexes</b> circulate and <b>deposit in vessel walls</b>, joints, kidneys → complement + neutrophils. <b>Serum sickness(-like) reaction</b>, drug fever, vasculitis.',
   s:`<rect x="40" y="120" width="320" height="16" fill="#e7a6a6"/><rect x="40" y="60" width="320" height="60" fill="#fbe3e3"/>${T(200,154,'vessel wall',{a:'middle',s:11,c:'var(--mute)'})}
   <g class="ic">${[0,1,2,3].map(k=>`<g style="--d:${k*.5}s"><circle cx="${70+k*80}" cy="84" r="6" fill="var(--saf)"/><path d="M${64+k*80} 84 l-8 -6 M${76+k*80} 84 l8 -6 M${70+k*80} 90 l0 8" stroke="var(--vio)" stroke-width="3"/></g>`).join('')}</g>`},
  {n:'IV · T cell',tm:'48–72 h+',x:'<b>T cells</b> recognise antigen and release cytokines/kill cells — <b>delayed</b>. Contact dermatitis, morbilliform eruptions, <b>SJS/TEN</b>.',
   s:`<circle cx="130" cy="110" r="34" fill="#cfe1f7" stroke="#2f6fdc" stroke-width="3"/>${T(130,114,'T cell',{a:'middle',s:12,w:700,c:'#2f6fdc'})}
   <g class="cyto">${[0,1,2,3,4].map(k=>`<circle cx="175" cy="${96+k*7}" r="3.5" fill="#2f6fdc" style="--d:${k*.2}s"/>`).join('')}</g>
   <rect x="240" y="70" width="110" height="80" rx="8" fill="#f0c6aa" class="tgtc"/>${T(295,114,'skin cells',{a:'middle',s:12,c:'#8a5a4a'})}`}];
 let i=0;
 const draw=()=>{const s=S[i];
  b.innerHTML=`<div class="pills">${S.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div><svg viewBox="0 0 400 190" class="vz gl t${i}">${s.s}${T(392,18,'onset: '+s.tm,{a:'end',s:12,w:800,c:'var(--saf)'})}</svg><div class="vinfo"><b>Type ${s.n}</b> — ${s.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- Anaphylaxis: clock + epinephrine dose ---- */
V.epi=el=>{
 const b=frame(el,{t:'Anaphylaxis: why seconds matter, and the dose',kind:'Interactive',hint:'Set the weight'});
 let w=20;
 b.innerHTML=`<div class="epw"><div><div class="small" style="margin-bottom:4px">Mean time to cardiac arrest</div>${[['Iatrogenic (IV drug)',5],['Insect sting',15],['Food',30]].map(([n,m])=>`<div class="hb"><span>${n}</span><div><i style="--w:${m/30*100}%"></i></div><b>${m} min</b></div>`).join('')}<div class="small" style="margin-top:6px">Only <b>14%</b> of fatal cases got epinephrine before arrest.</div></div>
 <div class="epc"><label class="small">Weight: <b id="ew">${w} kg</b></label><input type="range" min="5" max="100" value="${w}" class="rng2" aria-label="Weight"><div id="eo"></div></div></div>`;
 const eo=b.querySelector('#eo'),ew=b.querySelector('#ew');
 const draw=()=>{const d=Math.min(0.5,0.01*w),pen=w<25?'EpiPen Jr 0.15 mg':'EpiPen 0.3 mg';ew.textContent=w+' kg';
  eo.innerHTML=`<div class="dose"><b>${d.toFixed(2)} mg</b><span>= ${d.toFixed(2)} mL of 1 mg/mL (1:1000) IM</span></div><div class="small">0.01 mg/kg, max 0.5 mg · <b>mid-outer thigh</b> · repeat every 5–15 min</div><div class="pen"><svg viewBox="0 0 120 24"><rect x="2" y="5" width="96" height="14" rx="7" fill="${w<25?'#2e8b57':'#f2c230'}"/><rect x="98" y="7" width="18" height="10" rx="3" fill="#f07a2a"/></svg><b>${pen}</b></div><div class="small">Auto-injector: Jr up to 30 kg — switch to 0.3 mg at ~25 kg.</div>`;};
 b.querySelector('.rng2').oninput=e=>{w=+e.target.value;draw();};
 draw();
};

/* ---- Pollen calendar ---- */
V.pollen=el=>{
 const b=frame(el,{t:'Allergen calendar (Ontario)',kind:'Static',hint:'This month is outlined'});
 const M=['J','F','M','A','M','J','J','A','S','O','N','D'],cur=new Date().getMonth();
 const R=[['Trees',[3,4],'#3f8f4f'],['Grass',[4,5],'#8bbf3a'],['Ragweed',[7,8],'#d9a441'],['Mould',[3,9],'#8a7a5a'],['Dust mite, pets',[0,11],'var(--vio)']];
 b.innerHTML=`<div class="pc"><span></span>${M.map((m,k)=>`<b class="${k===cur?'cur':''}">${m}</b>`).join('')}${R.map(([n,[a,z],c])=>`<span class="pn2">${n}</span>${M.map((m,k)=>`<i class="${k===cur?'cur':''}">${k>=a&&k<=z?`<u style="background:${c};--d:${k*40}ms"></u>`:''}</i>`).join('')}`).join('')}</div><div class="vinfo">Seasonal symptoms → think pollen: <b>trees Apr–May, grass May–Jun, ragweed Aug–Sep</b>. Year-round → dust mite, pets (mould spring–fall).</div>`;
};

/* ---- Dual-antigen hypothesis ---- */
V.dual=el=>{
 const b=frame(el,{t:'Dual-antigen hypothesis',kind:'Interactive',hint:'Compare the two infants'});
 let m=0;
 const draw=()=>{const early=m===0;
  let g=`<svg viewBox="0 0 480 200" class="vz"><defs><marker id="ar3" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--ink)"/></marker></defs>`;
  // skin panel
  g+=`<rect x="10" y="20" width="210" height="150" rx="12" fill="var(--panel)" stroke="var(--line)"/>`+T(115,40,'SKIN route',{a:'middle',s:13,w:800,c:'var(--saf)'});
  g+=`<rect x="24" y="90" width="182" height="14" fill="#f0c6aa"/>`;for(let k=0;k<9;k++)g+=`<rect x="${26+k*20}" y="90" width="${early?18:k%3===1?6:18}" height="14" fill="${early?'#e9b59a':'#e9b59a'}"/>`;
  g+=T(115,124,early?'intact barrier':'eczema: broken barrier',{a:'middle',s:11,c:'var(--mute)'});
  if(!early){g+=`<g class="drift">${[0,1,2].map(k=>`<polygon points="${60+k*44},62 ${68+k*44},68 ${64+k*44},78 ${56+k*44},78 ${52+k*44},68" fill="#c99a3c" style="animation-delay:${k*.4}s"/>`).join('')}</g>`+T(115,156,'→ SENSITISATION (IgE)',{a:'middle',s:13,w:800,c:'var(--bad)'});}
  else g+=T(115,156,'little exposure',{a:'middle',s:12,c:'var(--mute)'});
  // gut panel
  g+=`<rect x="260" y="20" width="210" height="150" rx="12" fill="var(--panel)" stroke="var(--line)"/>`+T(365,40,'GUT route',{a:'middle',s:13,w:800,c:'var(--ok)'});
  g+=`<path d="M290 58 q26 22 0 40 q-18 16 18 22 q40 4 60 -16 q20 -20 60 -8" fill="none" stroke="#e7a6a6" stroke-width="14" stroke-linecap="round"/>`;
  if(early)g+=`<g class="drift2">${[0,1,2].map(k=>`<polygon points="${292},${60+k*0} ${300},${66} ${296},${76} ${288},${76} ${284},${66}" fill="#c99a3c" style="animation-delay:${k*.6}s"/>`).join('')}</g>`+T(365,158,'→ TOLERANCE (Tregs)',{a:'middle',s:13,w:800,c:'var(--ok)'});
  else g+=T(365,156,'allergen avoided → no tolerance',{a:'middle',s:12,c:'var(--mute)'});
  g+=T(240,192,early?'Early oral introduction (4–6 mo), skin intact':'Delayed introduction + eczema',{a:'middle',s:12,w:700,c:'var(--ink)'});
  g+='</svg>';
  b.innerHTML=pills(['Early eating (LEAP)','Delayed + eczema'],m)+g+`<div class="vinfo">${early?'Eating the allergen early trains the gut immune system toward <b>tolerance</b> → LEAP: early peanut in high-risk infants ↓ peanut allergy.':'Allergen proteins meet the immune system through <b>inflamed skin</b> first → <b>sensitisation</b>. Avoid rubbing food proteins on skin; don\'t delay introduction.'}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;draw();});};
 draw();
};

/* ---- Pre/post-test probability ---- */
V.lr=el=>{
 const b=frame(el,{t:'A test can\'t overrule the history',kind:'Interactive',hint:'Set the pre-test probability'});
 let pre=95,pos=false;const sn=.85,sp=.63,lp=sn/(1-sp),ln=(1-sn)/sp;
 b.innerHTML=`<div class="lrw"><label class="small">Pre-test probability (history): <b id="lp">${pre}%</b></label><input type="range" min="1" max="99" value="${pre}" class="rng2" aria-label="Pre-test probability">${pills(['Skin test NEGATIVE','Skin test POSITIVE'],0)}<div id="lo"></div></div>`;
 const lo=b.querySelector('#lo');
 const draw=()=>{const lr=pos?lp:ln,o=pre/100/(1-pre/100)*lr,post=o/(1+o)*100;b.querySelector('#lp').textContent=pre+'%';
  lo.innerHTML=`<div class="prb"><span>Pre-test</span><div><i style="width:${pre}%;background:var(--sla)"></i></div><b>${pre}%</b></div><div class="prb"><span>× LR ${lr.toFixed(2)}</span><div></div><b></b></div><div class="prb"><span>Post-test</span><div><i style="width:${post}%;background:${post>50?'var(--bad)':'var(--ok)'}"></i></div><b>${post.toFixed(0)}%</b></div><div class="vinfo">${pre>=80&&!pos?`Convincing history + negative test → still <b>${post.toFixed(0)}% likely allergic</b>. Don't reassure — do more testing (serum IgE) and consider other triggers.`:pre<=20&&pos?`Weak history + positive test → only <b>${post.toFixed(0)}%</b>. Positive tests without a story are often <b>sensitisation, not allergy</b>.`:`Post-test probability <b>${post.toFixed(0)}%</b>. Try a strong history with a negative test.`}<div class="small">Uses the lecture's milk example: Sn 85%, Sp 63% (LR+ ${lp.toFixed(1)}, LR− ${ln.toFixed(2)}). Concept only — calculations aren't examined.</div></div>`;};
 b.querySelector('.rng2').oninput=e=>{pre=+e.target.value;draw();};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{pos=p.dataset.i==='1';setPills(b,+p.dataset.i);draw();});
 draw();
};

/* ---- Skin prick test reading ---- */
V.spt=el=>{
 const b=frame(el,{t:'Reading a skin prick test',kind:'Interactive',hint:'Tap each site'});
 const S=[{n:'Histamine (+ control)',w:6,f:16,r:'Positive control must react — proves the skin can respond (no antihistamine on board).'},{n:'Saline (− control)',w:0,f:0,r:'Negative control: baseline for comparison (dermatographism check).'},{n:'Cat',w:5,f:12,r:'Wheal 5 mm − 0 mm control = <b>5 mm ≥ 3 mm → POSITIVE</b> (sensitised; correlate with history).'},{n:'Dust mite',w:2,f:4,r:'2 mm − 0 = <b>2 mm &lt; 3 mm → negative</b>.'}];
 let i=2;
 const draw=()=>{let g=`<svg viewBox="0 0 480 150" class="vz"><path d="M10 40 Q240 10 470 40 L470 120 Q240 146 10 120Z" fill="#f0c6aa"/>`;
  S.forEach((s,k)=>{const x=80+k*110,y=78,sc=4.2;g+=`<g class="spt" data-k="${k}" style="cursor:pointer">${s.f?`<circle cx="${x}" cy="${y}" r="${s.f*sc/2}" fill="#e88a8a" opacity=".45"/>`:''}${s.w?`<circle cx="${x}" cy="${y}" r="${s.w*sc/2}" fill="#f7d9cf" stroke="#e8a090" stroke-width="2"/>`:`<circle cx="${x}" cy="${y}" r="2" fill="#a0522d"/>`}${k===i?`<rect x="${x-34}" y="${y-34}" width="68" height="68" rx="8" fill="none" stroke="var(--vio)" stroke-width="2.5" stroke-dasharray="5 4"/>`:''}${T(x,138,s.n.split(' ')[0],{a:'middle',s:11,w:700,c:'#6a3a2a'})}</g>`;});
  g+='</svg>';
  b.innerHTML=g+`<div class="vinfo"><b>${S[i].n}</b> — wheal ${S[i].w} mm. ${S[i].r}</div><div class="small">Positive = wheal ≥3 mm larger than the negative control. Flare (red halo) isn't measured.</div>`;
  b.querySelectorAll('.spt').forEach(x=>x.onclick=()=>{i=+x.dataset.k;draw();});};
 draw();
};

/* ---- Central tolerance ---- */
V.central=el=>{
 const b=frame(el,{t:'Central tolerance: affinity decides fate',kind:'Static'});
 b.innerHTML=`<div class="aff"><div class="afb"><i style="left:0;width:40%;background:var(--ok)"></i><i style="left:40%;width:30%;background:var(--iod)"></i><i style="left:70%;width:30%;background:var(--bad)"></i></div><div class="afl"><span>No / low self-affinity<br><b>→ exits to periphery</b></span><span>Low-affinity self-reactive<br><b>→ escapes; held by peripheral tolerance</b></span><span>High self-affinity<br><b>→ deleted (apoptosis)</b></span></div><div class="afa">affinity for self-antigen →</div></div><div class="vinfo">T cells are tested in the <b>thymus</b>, B cells in the <b>bone marrow</b>. Escaped low-affinity cells are why <b>peripheral tolerance</b> (anergy, deletion, Tregs) is needed.</div>`;
};

/* ---- Two-signal T-cell activation ---- */
V.signal=el=>{
 const b=frame(el,{t:'Two signals to activate a T cell',kind:'Interactive',hint:'Try each scenario'});
 const S=[{n:'Signal 1 + 2',s1:1,s2:1,ct:0,o:'ACTIVATION',c:'var(--ok)',x:'TCR binds peptide–MHC (<b>signal 1</b>) and CD28 binds B7/CD80/86 (<b>signal 2</b>) → proliferation and cytokines.'},
  {n:'Signal 1 only',s1:1,s2:0,ct:0,o:'ANERGY',c:'var(--iod)',x:'Antigen seen <b>without co-stimulation</b> → the T cell becomes unresponsive (anergy). A key <b>peripheral tolerance</b> mechanism.'},
  {n:'CTLA-4 engaged',s1:1,s2:0,ct:1,o:'ANERGY',c:'var(--iod)',x:'<b>CTLA-4 (CD152)</b> binds B7 more strongly than CD28 → blocks signal 2 → anergy. If CD28 signalling outweighs CTLA-4 → loss of tolerance (MS, RA, T1D, IBD).'}];
 let i=0;
 const draw=()=>{const s=S[i];
  let g=`<svg viewBox="0 0 480 200" class="vz"><path d="M10 10 h150 q20 90 0 180 h-150z" fill="var(--iod-bg)" stroke="var(--iod)" stroke-width="2"/>${T(24,30,'APC',{s:14,w:800,c:'var(--iod)'})}
  <path d="M470 10 h-150 q-20 90 0 180 h150z" fill="#dbe8fb" stroke="#2f6fdc" stroke-width="2"/>${T(456,30,'T cell',{a:'end',s:14,w:800,c:'#2f6fdc'})}
  <rect x="160" y="52" width="56" height="26" rx="6" fill="var(--iod)"/>${T(188,70,'MHC',{a:'middle',s:12,w:700,c:'#fff'})}<circle cx="226" cy="65" r="8" fill="var(--saf)"/>
  <rect x="244" y="52" width="76" height="26" rx="6" fill="#2f6fdc"/>${T(282,70,'TCR',{a:'middle',s:12,w:700,c:'#fff'})}
  ${T(240,44,'Signal 1',{a:'middle',s:12,w:800,c:s.s1?'var(--ok)':'var(--mute)'})}
  <rect x="160" y="128" width="56" height="26" rx="6" fill="var(--iod)"/>${T(188,146,'B7',{a:'middle',s:12,w:700,c:'#fff'})}
  ${s.ct?`<rect x="244" y="128" width="76" height="26" rx="6" fill="var(--bad)" class="slide"/>${T(282,146,'CTLA-4',{a:'middle',s:12,w:700,c:'#fff'})}<rect x="330" y="160" width="60" height="22" rx="6" fill="#2f6fdc" opacity=".35"/>${T(360,176,'CD28',{a:'middle',s:11,c:'#fff'})}`:`<rect x="${s.s2?244:300}" y="128" width="76" height="26" rx="6" fill="#2f6fdc" opacity="${s.s2?1:.35}" class="tr"/>${T(s.s2?282:338,146,'CD28',{a:'middle',s:12,w:700,c:'#fff'})}`}
  ${T(240,120,'Signal 2',{a:'middle',s:12,w:800,c:s.s2?'var(--ok)':'var(--bad)'})}
  ${s.s2?'<path d="M216 141 h28" stroke="var(--ok)" stroke-width="4" class="pulse2"/>':''}<path d="M216 65 h28" stroke="var(--ok)" stroke-width="4" class="pulse2"/>
  <rect x="340" y="88" width="120" height="30" rx="15" fill="${s.c}"/>${T(400,108,s.o,{a:'middle',s:13,w:800,c:'#fff'})}</svg>`;
  b.innerHTML=pills(S.map(x=>x.n),i)+g+`<div class="vinfo">${s.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- HLA associations ---- */
V.hla=el=>{
 const b=frame(el,{t:'HLA associations: relative risk',kind:'Animated'});
 const R=[['Ankylosing spondylitis','B27',90,'0.3 (M>F)'],['Type 1 diabetes','DR3/DR4',25,'~1'],['Lupus (SLE)','DR3',15,'10–20'],['Multiple sclerosis','DR2',5,'10'],['Graves\'','DR3',4.5,'4–5'],['Rheumatoid arthritis','DRB1',4,'3'],['Myasthenia gravis','DR3',2.5,'~1']];
 const lg=v=>Math.log10(v)/Math.log10(100)*100;
 b.innerHTML=`<div class="hl"><div class="hh"><span>Disease</span><span>HLA</span><span>Relative risk (log scale)</span><span>F:M</span></div>${R.map(([d,h,r,f],k)=>`<div class="hr"><span>${d}</span><b>${h}</b><div><i style="--w:${lg(r)}%;--d:${k*80}ms"></i><em>${r}×</em></div><span class="${f.includes('M>F')?'mf':''}">${f}</span></div>`).join('')}</div><div class="vinfo">Strongest single link: <b>HLA-B27 → ankylosing spondylitis (90×)</b>, the one that's <b>male-predominant</b>. Most autoimmune disease links to <b>class II</b> (DR) and is <b>female-predominant</b> — SLE most of all.</div>`;
};

/* ---- AEFI timeline ---- */
V.aefi=el=>{
 const b=frame(el,{t:'When does it happen after the vaccine?',kind:'Interactive',hint:'Timing is the clue'});
 const E=[
  {t:'Seconds–minutes',e:'Vasovagal syncope',v:'Any (teens)',c:'var(--sla)',x:'Pale, clammy, <b>bradycardia</b>, recovers lying flat.'},
  {t:'Minutes (<1 h)',e:'Anaphylaxis',v:'Any',c:'var(--bad)',x:'Hives, wheeze, throat symptoms, hypotension → <b>IM epinephrine</b>.'},
  {t:'1–2 days',e:'Local + mild systemic',v:'Influenza, COVID-19',c:'var(--ok)',x:'Sore arm, fatigue, headache, myalgia, low fever → reassure.'},
  {t:'Days (≤2 wk after dose 2)',e:'Myocarditis/pericarditis',v:'COVID-19 mRNA',c:'var(--bad)',x:'Chest pain, dyspnea, palpitations; young males → cardiac work-up; hold further doses.'},
  {t:'≤1 week',e:'Intussusception',v:'Rotavirus (infant)',c:'var(--bad)',x:'Episodic severe abdominal pain, vomiting, bloody stool → urgent assessment.'},
  {t:'~1 week',e:'Fever ± rash',v:'MMR / MMRV',c:'var(--iod)',x:'Expected live-vaccine response.'},
  {t:'7–10 days',e:'Febrile seizure',v:'MMRV dose 1',c:'var(--iod)',x:'Small ↑ risk in young children → assess, then consider reporting.'}];
 let i=1;
 const draw=()=>{b.innerHTML=`<div class="vt">${E.map((e,k)=>`<button class="${k===i?'on':''}" data-k="${k}" style="--c:${e.c}"><em>${e.t}</em><i></i><b>${e.e}</b><span>${e.v}</span></button>`).join('')}</div><div class="vinfo"><b>${E[i].e}</b> (${E[i].v}, ${E[i].t}) — ${E[i].x} <span class="small">Red = urgent.</span></div>`;
  b.querySelectorAll('.vt button').forEach(x=>x.onclick=()=>{i=+x.dataset.k;draw();});};
 draw();
};

/* ---- Venom reaction ladder ---- */
V.venom=el=>{
 const b=frame(el,{t:'Sting reactions: risk of a systemic reaction next time',kind:'Static'});
 const R=[['Normal local','pain, redness at site',0,15,'Reassure'],['Large local','>10 cm, contiguous, 1–2 d',5,10,'Reassure (± epi)'],['Systemic cutaneous','hives/flush away from sting',1,20,'Epi auto-injector; VIT optional'],['Systemic extracutaneous','airway, BP, GI, arrhythmia',30,75,'Epinephrine + VIT']];
 b.innerHTML=`<div class="vl">${R.map(([n,d,a,z,act],k)=>`<div class="vr"><div><b>${n}</b><span>${d}</span></div><div class="vrb"><i style="left:${a}%;width:${z-a}%;--d:${k*120}ms"></i></div><em>${a}–${z}%</em><strong class="${k===3?'hot':''}">${act}</strong></div>`).join('')}<div class="vax"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div></div><div class="vinfo">Venom immunotherapy cuts the systemic-reaction risk to <b>&lt;5%</b> — offered for <b>moderate–severe systemic (extracutaneous)</b> reactions. Risk factors for severe reactions: β-blockers, ACE inhibitors, elderly, mast cell disorder.</div>`;
};

/* ---- Hesitancy spectrum ---- */
V.hes=el=>{
 const b=frame(el,{t:'The vaccine hesitancy spectrum',kind:'Static'});
 b.innerHTML=`<div class="hsb"><i style="width:78%;background:var(--ok)"><span>Accept all (~78%)</span></i><i style="width:19%;background:var(--iod)"><span>Hesitant 19%</span></i><i style="width:3%;background:var(--bad)" title="Refuse 3%"></i></div><div class="hsl"><span>accept</span><span>delay / select / unsure</span><span>refuse 3%</span></div><div class="vinfo">Most hesitant parents are <b>persuadable</b> — they showed up. Your job: listen first, answer honestly, check understanding.</div>`;
};
