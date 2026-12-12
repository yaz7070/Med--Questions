/* ================= VISUAL FRAMEWORK ================= */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V={};
const VACTIVE=new Set();
const VTXT={
gram:['Why Gram-positives stay purple','Step through the 4 reagents with the buttons. Watch the cells (top) and the wall cross-section (bottom) change colour.','Alcohol is the decisive step: the thick Gram-positive wall traps the dye; the thin Gram-negative wall loses it with its outer membrane, then takes up pink safranin.'],
viral:['The 7 steps of viral replication, and the drug that blocks each one','The pink number moves through the cell step by step. Tap any number to stop on it and read the details.','Antivirals each block one step: acyclovir → genome replication (viral DNA polymerase); oseltamivir → release (neuraminidase).'],
chain:['The chain of infection','Each ring is one link in the chain. Tap a link to see what it means and how to break it.','Infection needs every link. Hand hygiene breaks the “mode of transmission” link — the one we control most easily.'],
spread:['Droplet vs airborne spread','The person coughs every few seconds. Pink dots are large droplets; purple dots are tiny aerosols. Watch where each ends up.','Droplets fall within 2 m → mask + eye protection. Aerosols stay in the air and travel → N95 + negative-pressure room.'],
precaution:['Which PPE does this patient need?','Pick a patient. The PPE they need lights up; the rest stays greyed out.','Contact = gloves + gown. Droplet = mask + eye protection. Airborne = N95 + negative-pressure room.'],
ppe:['Putting PPE on and taking it off','Choose “on” or “off”, then press Play or tap a step. The figure changes with each step.','Gloves go on last and come off first. The mask comes off last.'],
epicurve:['Reading an epidemic curve','Each bar is the number of new cases that day. Switch between the 4 outbreak types and compare the shapes.','One sharp peak = single (point) source. Repeating, growing waves = person-to-person (propagated).'],
bloodcx:['Is this positive blood culture real?','Each scenario shows 2 sets of bottles. A yellow, cloudy bottle has growth. Read the verdict and why.','Skin flora in 1 bottle = contaminant. Same organism in several sets, any S. aureus, or gut Gram-negatives = real infection.'],
csf:['Reading a CSF result','Choose a diagnosis. The pink bar is its typical range; the pale green zone is normal. See where pink sits compared with green.','Bacterial: very high neutrophils, low glucose, high protein. Viral: lymphocytes with normal glucose.'],
menage:['Bacterial meningitis: which organism at which age','Read across each row: a filled box means that organism is a key cause at that age.','Newborns: GBS, E. coli, Listeria. Ages 2–50: pneumococcus and meningococcus. Listeria returns after 50.'],
abx:['Where each antibiotic class acts in the bacterium','Tap a drug class. Its target inside the bacterial cell glows pink.','Cell wall: β-lactams, vancomycin. Ribosome: 30S (aminoglycosides, tetracyclines), 50S (macrolides, clindamycin). DNA: fluoroquinolones, metronidazole.'],
spectrum:['Which antibiotics cover which bugs','Tap a bug in the top row. Drugs that cover it turn pink. A full dot means reliable cover; a half dot means partial.','Pseudomonas: pip-tazo, ceftazidime, meropenem, aztreonam — not ceftriaxone or ertapenem. MRSA: vancomycin.'],
mic:['MIC and zone size: two ways to say the same thing','Drag the slider. The arrow moves along the MIC scale and the clear zone around the disk on the plate shrinks.','Low MIC = big clear zone = susceptible. High MIC = small zone = resistant.'],
fungal:['Antifungals target what human cells don\'t have','Tap a drug class to see which part of the fungal cell it damages. Orange dots are ergosterol in the membrane.','Membrane ergosterol: azoles, terbinafine, amphotericin B. Cell-wall β-glucan: echinocandins.'],
microbiome:['Normal flora around the body','Tap a dot on the body (or a button) to see that site\'s usual flora and the diseases they cause.','Disease = flora in the wrong place (breach), an outside invader, or a shift in the community (dysbiosis).'],
extrav:['What happens inside an inflamed blood vessel','The animation runs through 6 steps; the current step is highlighted below. Follow the white cell (neutrophil) as it leaves the vessel. Tap a step to pause on it.','Vessels dilate (red, hot) and leak (swelling); neutrophils roll, stick, squeeze out and eat the bacteria (pus).'],
inftypes:['The 4 patterns of acute inflammation','Tap a picture to read about that pattern.','Purulent = pus · fibrinous = fibrin · serous = watery fluid · ulcer = a hole through the surface.'],
granuloma:['Inside a granuloma','Tap a label to highlight that layer. Switch between caseating (TB) and non-caseating.','Activated macrophages walled off by a ring of T cells. A cheesy necrotic centre = think TB.'],
thermo:['How the body keeps itself at 37 °C','Follow the arrows round the loop. Switch between “too cold” and “too hot” and watch the responses in the middle box change.','Cold: constrict skin vessels, shiver, burn brown fat. Hot: dilate skin vessels and sweat.'],
fever:['Fever vs hyperthermia','The dashed purple line is the brain\'s set point; the solid pink line is the actual body temperature. Press Replay and watch the gap between them.','Fever raises the set point, so antipyretics work. Hyperthermia leaves it at 37 °C, so only cooling works.'],
qsofa:['qSOFA in 10 seconds','Tick each finding the patient has.','2 or more points = high risk: treat as sepsis now.'],
sepsisdelay:['Why antibiotics can\'t wait in septic shock','Drag the slider to delay antibiotics hour by hour and watch survival fall.','Every hour of delay costs about 8% survival. Give antibiotics first; take cultures only if that doesn\'t delay them.'],
shock:['Why fluids alone fail in septic shock','Left: a normal vessel. Right: septic shock — the vessel is wider and leaking (blue dots are fluid escaping).','Vasodilation + leaky capillaries → infused fluid escapes → vasopressors are needed.'],
igg:['Why the age of onset points to the defect','Pink line: antibodies from mother, falling after birth. Purple line: the baby\'s own, rising. Tap a defect to see when it usually appears.','Antibody (B-cell) defects appear after ~6 months, once the mother\'s antibodies run out. T-cell defects (SCID) appear before that.'],
hiv:['The course of untreated HIV','Blue line: CD4 count. Pink line: viral load. Switch to “With ART” to see the effect of treatment.','Acute spike → years of silent CD4 decline → AIDS once CD4 falls below 200. ART suppresses the virus and CD4 recovers.'],
neutro:['Neutropenic fever: what to do, and when','Tap each point on the timeline.','Cultures, then antipseudomonal IV antibiotics within the hour. Still febrile at day 4–7 → add an antifungal.'],
morph:['Skin lesions seen from the side','Tap a lesion name to see it drawn in cross-section through the skin layers.','First ask “can I feel it?” Flat = macule/patch. Raised = papule/plaque. Fluid = vesicle/bulla.'],
config:['Arrangement patterns','Each tile shows a pattern and its classic example.','Annular → tinea · grouped → herpes simplex · along a dermatome → zoster · target → erythema multiforme.'],
gell:['The 4 types of hypersensitivity','Tap a type and watch what happens; onset time is shown top right.','I: IgE, minutes · II: antibody against cells · III: immune complexes, 1–3 weeks · IV: T cells, delayed.'],
epi:['Anaphylaxis: how fast, and how much epinephrine','Left: how quickly anaphylaxis can cause cardiac arrest. Right: drag the weight to see the dose.','IM epinephrine 0.01 mg/kg (max 0.5 mg) into the outer thigh — immediately.'],
pollen:['When each allergen is around','Coloured cells are the months each allergen is present. This month is outlined.','Trees in spring, grass in early summer, ragweed in late summer. Year-round symptoms = dust mite or pets.'],
dual:['Skin vs gut: how food allergy starts','Compare the two babies. The tan shapes are food protein.','Through broken skin → allergy. Through the gut, early → tolerance. Introduce allergenic foods at 4–6 months.'],
lr:['Why a negative test doesn\'t overrule a strong history','Set how likely allergy is from the history, choose the test result, then read the new probability.','With a convincing story, a negative skin test still leaves allergy likely.'],
spt:['Reading a skin prick test','Tap each test site on the forearm.','Positive = a wheal at least 3 mm bigger than the saline control.'],
central:['What decides whether a lymphocyte survives','Read left to right: from weak to strong binding to the body\'s own proteins.','Strong self-binders are deleted centrally; weak ones escape and must be controlled peripherally.'],
signal:['Two signals switch on a T cell','Try each scenario and watch the result on the right.','Signal 1 without signal 2 — or CTLA-4 blocking signal 2 — leads to anergy (tolerance).'],
hla:['HLA genes and autoimmune risk','Longer bar = higher relative risk (log scale). The right-hand column is the female-to-male ratio.','HLA-B27 → ankylosing spondylitis (90×, mostly men). Most others are class II and mostly affect women.'],
aefi:['Vaccine reactions by timing','Tap an event. Red dots are urgent.','Minutes = anaphylaxis. Days after an mRNA dose = myocarditis. Within a week of rotavirus = intussusception.'],
venom:['Sting reactions and the risk next time','Each bar shows the chance of a systemic reaction at the next sting.','Reactions beyond the skin (airway, blood pressure) → epinephrine and venom immunotherapy.'],
hes:['Where hesitant parents sit','The bar shows the share of parents in each group.','Hesitant is not refusing. Most can be reached by listening first and answering honestly.']};
const SIDE=new Set(['gram','viral','chain','spread','epicurve','abx','mic','fungal','granuloma','thermo','fever','sepsisdelay','igg','hiv','gell','dual','spt','signal']);
function relayout(b){
 const kids=[...b.children];
 if(!kids.length||kids.every(k=>k.classList.contains('vrow')||k.classList.contains('vtop')))return;
 const top=document.createElement('div');top.className='vtop';
 const row=document.createElement('div');row.className='vrow';
 const st=document.createElement('div');st.className='vstage';
 const sd=document.createElement('div');sd.className='vside';
 kids.forEach(k=>{if(k.matches('.pills,.vctl'))top.appendChild(k);else if(k.matches('.vinfo,.small'))sd.appendChild(k);else st.appendChild(k);});
 if(top.children.length)b.appendChild(top);
 row.appendChild(st);if(sd.children.length)row.appendChild(sd);else row.classList.add('solo');
 b.appendChild(row);
}
function frame(el,o){
 const v=el.dataset.v,tx=VTXT[v]||[o.t,'',''];
 el.classList.add('viz');if(SIDE.has(v))el.classList.add('vsplit');
 el.innerHTML=`<div class="vh"><b>${tx[0]}</b>${tx[1]?`<p class="vhow">${tx[1]}</p>`:''}</div><div class="vb"></div>${tx[2]?`<div class="vtake"><b>Key point</b>${tx[2]}</div>`:''}`;
 const b=el.querySelector('.vb');
 new MutationObserver(()=>relayout(b)).observe(b,{childList:true});
 return b;
}
const pills=(arr,cur,cls='')=>`<div class="pills ${cls}">${arr.map((a,i)=>`<button class="pill ${i===cur?'on':''}" data-i="${i}">${a}</button>`).join('')}</div>`;
const setPills=(root,i)=>root.querySelectorAll('.pill').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
function loop(el,fn){
 let raf=null,last=null,t=0;
 const step=ts=>{if(last==null)last=ts;t+=Math.min(50,ts-last)/1000;last=ts;fn(t);raf=requestAnimationFrame(step);};
 el._start=()=>{if(raf||RM)return;last=null;raf=requestAnimationFrame(step);};
 el._stop=()=>{if(raf)cancelAnimationFrame(raf);raf=null;};
 fn(RM?3:0);
 return {reset:()=>{t=0;}};
}
function ticker(el,ms,fn){ // auto-advance while visible; returns pause()
 let id=null,paused=false;
 el._start=()=>{if(id||paused||RM)return;id=setInterval(fn,ms);};
 el._stop=()=>{clearInterval(id);id=null;};
 return ()=>{paused=true;el._stop();};
}
const VIO=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;if(e.isIntersecting){el.classList.add('play');el._start&&el._start();}else{el._stop&&el._stop();}}),{threshold:.15});
function stopAllViz(){VACTIVE.forEach(el=>{el._stop&&el._stop();VIO.unobserve(el);});VACTIVE.clear();}
function mountViz(root){root.querySelectorAll('[data-v]').forEach(el=>{const f=V[el.dataset.v];if(!f)return;try{f(el);VACTIVE.add(el);VIO.observe(el);}catch(err){console.error(err);el.innerHTML='<p class="small">Visual failed to load.</p>';}});}
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" ${o.a?`text-anchor="${o.a}"`:''} fill="${o.c||'var(--ink)'}" style="font-size:calc(${o.s||12}px + var(--fb,0px))" ${o.w?`font-weight="${o.w}"`:''} ${o.cl?`class="${o.cl}"`:''} ${o.h?'stroke="var(--panel)" stroke-width="4" paint-order="stroke" stroke-linejoin="round"':''}>${s}</text>`;

/* ================= WEEK 13 ================= */

/* ---- Gram stain stepper ---- */
V.gram=el=>{
 const b=frame(el,{t:'Gram stain, step by step',kind:'Interactive',hint:'Step through the 4 reagents'});
 const S=[
  {n:'Unstained',gp:'#e7e2ee',gn:'#e7e2ee',om:1,x:'Heat-fixed smear: both cell types are colourless.'},
  {n:'1 Crystal violet',gp:'#6a35b5',gn:'#6a35b5',om:1,x:'<b>Primary stain</b> floods every cell purple.'},
  {n:'2 Iodine',gp:'#41187a',gn:'#41187a',om:1,x:'<b>Mordant</b>: forms large crystal violet–iodine complexes that get trapped in peptidoglycan.'},
  {n:'3 Alcohol',gp:'#41187a',gn:'#efeaf5',om:.1,x:'<b>Decolouriser</b> dissolves the Gram-negative <b>outer membrane</b>; the <b>thin</b> peptidoglycan can\'t hold the complex → colourless. The <b>thick</b> Gram-positive wall dehydrates and traps it. <i>The decisive step.</i>'},
  {n:'4 Safranin',gp:'#41187a',gn:'#d6407a',om:.1,x:'<b>Counterstain</b> turns the now-colourless Gram-negatives <b>pink/red</b>. Gram-positives stay <b>purple</b>.'}];
 let i=0;
 const bilayer=(x0,x1,y,cls='')=>{let s=`<g class="${cls}">`;for(let x=x0;x<=x1;x+=9){s+=`<line x1="${x}" y1="${y+3}" x2="${x}" y2="${y+13}" stroke="#b9a98a" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="3.2" fill="#e0b45a"/><circle cx="${x}" cy="${y+16}" r="3.2" fill="#e0b45a"/>`;}return s+'</g>';};
 const mesh=(x,y,w,h,cls)=>{let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="${cls} tr"/>`;for(let yy=y+6;yy<y+h;yy+=8)s+=`<line x1="${x}" y1="${yy}" x2="${x+w}" y2="${yy}" stroke="#fff" stroke-opacity=".25"/>`;for(let xx=x+8;xx<x+w;xx+=14)s+=`<line x1="${xx}" y1="${y}" x2="${xx}" y2="${y+h}" stroke="#fff" stroke-opacity=".18"/>`;return s;};
 let g=`<svg viewBox="0 0 480 250" class="vz">`;
 g+=T(118,18,'Gram-positive',{a:'middle',w:800,s:15,c:'#6a35b5'})+T(362,18,'Gram-negative',{a:'middle',w:800,s:15,c:'#d6407a'});
 [[92,52],[116,46],[106,68],[132,64]].forEach(([x,y])=>g+=`<circle cx="${x}" cy="${y}" r="12" class="gp tr" stroke="#0002"/>`);
 [[320,48],[352,62],[388,46]].forEach(([x,y],k)=>g+=`<rect x="${x}" y="${y}" width="34" height="14" rx="7" class="gn tr" stroke="#0002" transform="rotate(${k*14-10} ${x+17} ${y+7})"/>`);
 g+=`<line x1="240" y1="30" x2="240" y2="240" stroke="var(--line)"/>`+T(22,104,'outside',{s:11,c:'var(--mute)'});
 g+=mesh(22,110,196,58,'gp')+`<text x="120" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#2a1450" stroke="#f4effa" stroke-width="4" paint-order="stroke" stroke-linejoin="round">Thick peptidoglycan</text>`;
 g+=bilayer(24,216,178)+T(120,214,'Cytoplasmic membrane',{a:'middle',s:12})+T(120,236,'Teichoic acids · no outer membrane',{a:'middle',s:11,c:'var(--mute)'});
 g+=`<g class="om tr">`;for(let x=266;x<=456;x+=12)g+=`<path d="M${x},112 q3,-4 0,-7 q-3,-4 0,-7" stroke="#9a7b4f" fill="none" stroke-width="1.3"/>`;g+=bilayer(266,456,114)+'</g>';
 g+=`<text x="462" y="93" text-anchor="end" font-size="11" class="omt" fill="var(--mute)">LPS + outer membrane</text>`;
 g+=mesh(264,150,196,11,'gn')+T(362,146,'Thin peptidoglycan',{a:'middle',s:11});
 g+=bilayer(266,456,178)+T(362,214,'Inner membrane',{a:'middle',s:12})+T(362,236,'Periplasm holds β-lactamases',{a:'middle',s:11,c:'var(--mute)'});
 g+='</svg>';
 b.innerHTML=g+`${pills(S.map(x=>x.n),i,'inl')}<div class="vinfo"></div>`;
 const vi=b.querySelector('.vinfo'),omt=b.querySelector('.omt');
 const set=()=>{const s=S[i];b.querySelectorAll('.gp').forEach(e=>e.style.fill=s.gp);b.querySelectorAll('.gn').forEach(e=>e.style.fill=s.gn);b.querySelector('.om').style.opacity=s.om;omt.textContent=s.om<1?'outer membrane dissolved':'LPS + outer membrane';omt.setAttribute('fill',s.om<1?'var(--saf)':'var(--mute)');vi.innerHTML=s.x;setPills(b.querySelector('.pills'),i);};
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;set();});
 set();
};

/* ---- Viral replication cycle ---- */
V.viral=el=>{
 const b=frame(el,{t:'Viral replication cycle & where drugs hit',kind:'Animated',hint:'Tap a step'});
 const N=[
  {x:58,y:62,n:'Attachment',d:'Viral surface protein binds a host receptor. Influenza → <b>sialic acid</b>; HIV → <b>CD4 + co-receptor</b>.',rx:'HIV co-receptor antagonists'},
  {x:112,y:110,n:'Entry',d:'Fusion with the membrane or endocytosis.',rx:'HIV fusion inhibitors'},
  {x:178,y:146,n:'Uncoating',d:'Capsid removed → genome released into the cell.',rx:'—'},
  {x:178,y:214,lx:-1,n:'Protein synthesis',d:'Host ribosomes translate viral mRNA (always the <b>(+) strand</b>).',rx:'—'},
  {x:300,y:170,ly:1,n:'Genome replication',d:'New genomes copied. RNA viruses use RNA-dependent RNA polymerase; HIV reverse-transcribes RNA→DNA, then <b>integrates</b>.',rx:'<b>Acyclovir/valacyclovir</b> (viral DNA polymerase, HSV/VZV) · HIV <b>RT</b> and <b>integrase</b> inhibitors'},
  {x:392,y:128,n:'Assembly',d:'Capsids packaged with genomes; HIV protease cuts polyproteins so virions mature.',rx:'HIV <b>protease</b> inhibitors'},
  {x:436,y:58,n:'Release',d:'Budding (envelope taken from host membrane) or lysis.',rx:'<b>Oseltamivir</b> — neuraminidase inhibitor stops influenza release'}];
 let i=0;
 const path='M58,62 C80,90 95,100 112,110 S165,130 178,146 S150,195 178,214 S270,215 300,170 S360,128 392,128 S430,90 436,58';
 const draw=()=>{
  let g=`<svg viewBox="0 0 480 260" class="vz"><ellipse cx="248" cy="150" rx="222" ry="102" fill="var(--panel)" stroke="var(--vio)" stroke-opacity=".35" stroke-width="3"/>`+T(40,246,'host cell',{s:11,c:'var(--mute)'});
  g+=`<ellipse cx="305" cy="176" rx="58" ry="36" fill="var(--vio-bg)" stroke="var(--vio)" stroke-opacity=".3"/>`+T(368,184,'nucleus',{s:11,c:'var(--mute)'});
  g+=`<path d="${path}" fill="none" stroke="var(--vio)" stroke-width="2.5" stroke-dasharray="6 6" class="flow"/>`;
  N.forEach((n,k)=>{const on=k===i;g+=`<g class="node" data-k="${k}" style="cursor:pointer"><circle cx="${n.x}" cy="${n.y}" r="${on?17:14}" fill="${on?'var(--saf)':'var(--vio)'}" class="tr"/>${T(n.x,n.y+5,k+1,{a:'middle',c:'#fff',w:800,s:14})}${(n.ly?T(n.x,n.y+32,n.n,{a:'middle',s:12.5,w:on?800:600,c:on?'var(--saf)':'var(--ink)'}):n.lx?T(n.x-22,n.y+5,n.n,{a:'end',s:12.5,w:on?800:600,c:on?'var(--saf)':'var(--ink)'}):T(n.x+(n.x>350?-22:22),n.y-14,n.n,{a:n.x>350?'end':'start',s:12.5,w:on?800:600,c:on?'var(--saf)':'var(--ink)'}))}</g>`;});
  // virion at node
  const v=N[i];g+=`<g transform="translate(${v.x},${v.y})" class="tr"><polygon points="0,-8 7,-4 7,4 0,8 -7,4 -7,-4" fill="#fff" stroke="var(--saf)" stroke-width="2" transform="translate(0,-28)"/></g>`;
  g+='</svg>';
  b.innerHTML=g+`<div class="vinfo"><b>${i+1}. ${v.n}</b> — ${v.d}<div class="rx">💊 ${v.rx}</div></div>`;
  b.querySelectorAll('.node').forEach(n=>n.onclick=()=>{pause();i=+n.dataset.k;draw();});
 };
 const pause=ticker(el,3400,()=>{i=(i+1)%N.length;draw();});
 draw();
};

/* ---- Chain of infection ---- */
V.chain=el=>{
 const b=frame(el,{t:'The chain of infection — and how to break each link',kind:'Interactive',hint:'Tap a link'});
 const L=[
  {n:'Agent',d:'The microbe. Risk ↑ with virulence, invasiveness, pathogenicity.',e:'Bacteria, viruses, fungi, parasites, prions',br:'Treat infection; disinfect/sterilise'},
  {n:'Reservoir',d:'Where it lives and multiplies.',e:'Humans, animals, water, objects',br:'Environmental cleaning; treat carriers'},
  {n:'Portal of exit',l2:['Portal of','exit'],d:'How it leaves the reservoir.',e:'TB → airway · cholera → feces · schistosomes → urine · scabies → skin',br:'Cough etiquette, masks on patients, cover wounds'},
  {n:'Mode',d:'How it travels (contact, droplet, airborne, vehicle, vector).',e:'MRSA by hands; measles by air',br:'<b>Hand hygiene</b>, PPE, additional precautions, ventilation'},
  {n:'Portal of entry',l2:['Portal of','entry'],d:'How it gets in.',e:'Hookworm → skin · syphilis → mucosa · devices → bloodstream',br:'Aseptic technique, device care, remove lines early'},
  {n:'Susceptible host',l2:['Susceptible','host'],d:'Someone without immunity/resistance.',e:'Immunocompromised, devices, surgery, extremes of age',br:'<b>Vaccination</b>, treat comorbidity, herd immunity'}];
 let i=3;
 const draw=()=>{
  const cx=240,cy=128,R=92;let g=`<svg viewBox="0 0 480 256" class="vz">`;
  L.forEach((l,k)=>{const a=(-90+k*60)*Math.PI/180,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),rot=k*60;const on=k===i;
   g+=`<g class="lk" data-k="${k}" style="cursor:pointer"><ellipse cx="${x}" cy="${y}" rx="50" ry="27" transform="rotate(${rot} ${x} ${y})" fill="var(--panel)" stroke="${on?'var(--saf)':'var(--vio)'}" stroke-width="${on?9:7}" class="tr"/>${l.l2?T(x,y-2,l.l2[0],{a:'middle',s:11.5,w:800,c:on?'var(--saf)':'var(--ink)'})+T(x,y+12,l.l2[1],{a:'middle',s:11.5,w:800,c:on?'var(--saf)':'var(--ink)'}):T(x,y+4,l.n,{a:'middle',s:12.5,w:800,c:on?'var(--saf)':'var(--ink)'})}</g>`;});
  g+=T(cx,cy-4,'Break',{a:'middle',s:15,w:800,c:'var(--mute)'})+T(cx,cy+14,'any link',{a:'middle',s:15,w:800,c:'var(--mute)'});
  g+='</svg>';
  const l=L[i];
  b.innerHTML=g+`<div class="vinfo"><b>${i+1}. ${l.n}</b> — ${l.d}<div class="small">e.g. ${l.e}</div><div class="rx">✂ Break it: ${l.br}</div></div>`;
  b.querySelectorAll('.lk').forEach(n=>n.onclick=()=>{pause();i=+n.dataset.k;draw();});
 };
 const pause=()=>{};
 draw();
};

/* ---- Droplet vs airborne ---- */
V.spread=el=>{
 const b=frame(el,{t:'Droplet vs airborne: what happens after a cough',kind:'Animated',hint:'Switch the particle size'});
 let mode=2,P=[],nextCough=0;
 b.innerHTML=`<svg viewBox="0 0 480 210" class="vz"><g id="room"></g><g id="parts"></g></svg>${pills(['Droplet ≥5 µm','Airborne <5 µm','Both'],mode)}<div class="vinfo" id="sinfo"></div>`;
 const room=b.querySelector('#room'),parts=b.querySelector('#parts'),info=b.querySelector('#sinfo');
 const X0=62,M=88; // 1 m = 88 px
 let r=`<rect x="0" y="0" width="480" height="186" fill="var(--panel)"/><line x1="0" y1="186" x2="480" y2="186" stroke="var(--ink)" stroke-opacity=".4" stroke-width="2"/>`;
 r+=`<rect x="${X0+2*M-2}" y="20" width="4" height="166" fill="var(--saf)" opacity=".18"/>`;
 for(let m=0;m<=4;m++)r+=`<line x1="${X0+m*M}" y1="186" x2="${X0+m*M}" y2="194" stroke="var(--mute)"/>`+T(X0+m*M,206,m+' m',{a:'middle',s:11,c:m===2?'var(--saf)':'var(--mute)',w:m===2?800:400});
 r+=T(X0+2*M+6,34,'2 m',{s:12,w:800,c:'var(--saf)'});r+=`<circle cx="300" cy="14" r="4" fill="var(--saf)"/>`+T(308,18,'droplet ≥5 µm',{s:11})+`<circle cx="392" cy="14" r="2" fill="var(--vio)"/>`+T(398,18,'aerosol <5 µm',{s:11});
 r+=`<circle cx="34" cy="86" r="17" fill="#e8c4a2"/><path d="M14,186 L18,120 Q34,104 50,120 L54,186 Z" fill="var(--vio)" opacity=".75"/><path d="M48,92 l6,2" stroke="#7a4b2a" stroke-width="2"/>`;
 r+=`<rect x="452" y="70" width="22" height="116" fill="none" stroke="var(--mute)" stroke-dasharray="4 3"/>`+T(463,64,'next',{a:'middle',s:10,c:'var(--mute)'})+T(463,76,'room',{a:'middle',s:10,c:'var(--mute)'});
 room.innerHTML=r;
 const txt=['<b>Droplets (≥5 µm)</b> are heavy: they arc and <b>fall within ~2 m</b>, landing on surfaces and mucosa. → <b>Droplet precautions</b>: mask + eye protection within 2 m. e.g. pertussis, meningococcus, influenza (droplet/contact).',
  '<b>Aerosols (<5 µm)</b> stay suspended, drift on air currents and <b>reach other rooms</b>; measles can transmit up to <b>90 min</b> after the patient leaves. → <b>Airborne precautions</b>: N95 + negative-pressure room. e.g. TB, measles, varicella.',
  'Real coughs produce both. Distance protects against droplets but <b>not</b> aerosols — which is why airborne infections need ventilation control, not just space.'];
 const setM=m=>{mode=m;setPills(b,m);info.innerHTML=txt[m];};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>setM(+p.dataset.i));setM(mode);
 const cough=()=>{
  if(mode!==1)for(let k=0;k<14;k++)P.push({d:1,x:54,y:92,vx:95+Math.random()*80,vy:-40+Math.random()*50,r:3+Math.random()*2.2,life:0});
  if(mode!==0)for(let k=0;k<26;k++)P.push({d:0,x:54,y:92,vx:110+Math.random()*90,vy:-25+Math.random()*50,r:1.3+Math.random()*.8,life:0});
 };
 let lt=0;
 loop(el,t=>{
  const dt=Math.min(.05,t-lt<0?0:t-lt);lt=t;
  if(t>=nextCough){cough();nextCough=t+3.2;}
  P.forEach(p=>{p.life+=dt;
   if(p.d){if(p.y<184){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-.6*dt;}else{p.y=184;p.vx=0;p.vy=0;}}
   else{p.vx*=1-1.6*dt;p.vx=Math.max(p.vx,8);p.x+=p.vx*dt+(Math.random()-.5)*14*dt;p.y+=p.vy*dt+(Math.random()-.5)*16*dt;p.vy*=1-1.2*dt;p.y=Math.min(176,Math.max(16,p.y));}
  });
  P=P.filter(p=>p.d?p.life<5:p.life<14&&p.x<478);
  if(P.length>260)P=P.slice(-260);
  parts.innerHTML=P.map(p=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r}" fill="${p.d?'var(--saf)':'var(--vio)'}" opacity="${p.d?(p.life>4?5-p.life:.85):Math.max(0,.75-p.life/20)}"/>`).join('');
 });
 if(RM){cough();P.forEach(p=>{if(p.d){p.x=60+Math.random()*120;p.y=184;}else{p.x=60+Math.random()*380;p.y=30+Math.random()*140;}});parts.innerHTML=P.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${p.d?'var(--saf)':'var(--vio)'}" opacity=".7"/>`).join('');}
};

/* ---- Additional precautions picker ---- */
V.precaution=el=>{
 const b=frame(el,{t:'Which precautions? Pick the patient',kind:'Interactive'});
 const IC={
  gl:['Gloves','<path d="M8 30V14a2 2 0 0 1 4 0v8V8a2 2 0 0 1 4 0v14V6a2 2 0 0 1 4 0v16V9a2 2 0 0 1 4 0v17c0 4-3 8-8 8h-1c-4 0-7-2-7-4z"/>'],
  go:['Gown','<path d="M12 4h12l6 6-4 4-2-2v22H12V12l-2 2-4-4z"/>'],
  ma:['Surgical mask','<path d="M5 14c4-2 8-3 13-3s9 1 13 3v8c-4 4-8 5-13 5s-9-1-13-5z"/><path d="M5 15 1 13M31 15l4-2M5 21l-4 2M31 21l4 2" stroke="currentColor" fill="none" stroke-width="1.5"/>'],
  n95:['N95 respirator','<path d="M6 16c2-6 7-9 12-9s10 3 12 9c-1 8-6 13-12 13S7 24 6 16z"/><circle cx="18" cy="19" r="3" fill="var(--panel)"/>'],
  ey:['Eye protection','<path d="M3 15h30v6c0 3-2 5-5 5h-4l-3-3h-2l-3 3H8c-3 0-5-2-5-5z"/>'],
  rm:['Negative-pressure room','<path d="M5 33V12L18 4l13 8v21z"/><path d="M14 22h8M18 18l-4 4 4 4" stroke="var(--panel)" fill="none" stroke-width="2.4"/>']};
 const C=[
  {n:'MRSA / MDRO',p:['gl','go'],k:'Contact'},
  {n:'C. difficile',p:['gl','go'],k:'Contact',x:'+ dedicated toilet; stay until 48 h without diarrhea'},
  {n:'Pertussis',p:['ma','ey'],k:'Droplet'},
  {n:'Bacterial meningitis',p:['ma','ey'],k:'Droplet'},
  {n:'Influenza / ARI',p:['gl','go','ma','ey'],k:'Droplet + Contact'},
  {n:'COVID-19 + AGMP',p:['gl','go','n95','ey'],k:'Enhanced droplet/contact',x:'full face shield'},
  {n:'Tuberculosis',p:['n95','rm'],k:'Airborne'},
  {n:'Measles',p:['n95','rm'],k:'Airborne'},
  {n:'Chickenpox',p:['n95','rm'],k:'Airborne'}];
 let i=0;
 const draw=()=>{const c=C[i];
  b.innerHTML=pills(C.map(c=>c.n),i)+`<div class="ppeg">${Object.entries(IC).map(([k,[n,s]])=>`<div class="ppe ${c.p.includes(k)?'on':''}"><svg viewBox="0 0 36 36">${s}</svg><span>${n}</span></div>`).join('')}</div><div class="vinfo"><b>${c.k} precautions</b>${c.x?` — ${c.x}`:''}. Always on top of <b>routine practices</b> (risk assessment + hand hygiene).</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- PPE donning / doffing ---- */
V.ppe=el=>{
 const b=frame(el,{t:'Donning & doffing, animated',kind:'Interactive',hint:'Press play or step'});
 const D=[{s:'Hand hygiene',on:[],hh:1,w:'Clean hands before touching clean PPE.'},{s:'Gown',on:['go'],w:'Covers clothing/skin first.'},{s:'Mask / N95',on:['go','ma'],w:'Airway protected early.'},{s:'Eye protection',on:['go','ma','ey'],w:'Goes over the mask straps.'},{s:'Gloves',on:['go','ma','ey','gl'],w:'Last on, pulled over gown cuffs.'}];
 const F=[{s:'Gloves',on:['go','ma','ey'],w:'Dirtiest item off first.'},{s:'Gown',on:['ma','ey'],w:'Roll inside-out, away from body.'},{s:'Hand hygiene',on:['ma','ey'],hh:1,w:'Clean hands before touching your face area.'},{s:'Eye protection',on:['ma'],w:'Handle by the arms/strap.'},{s:'Mask / N95',on:[],w:'Last off — protects your airway the longest.'},{s:'Hand hygiene',on:[],hh:1,w:'Finish with clean hands.'}];
 let m=0,i=0;
 const fig=st=>{const on=k=>st.on.includes(k);
  return `<svg viewBox="0 0 200 260" class="vz fig"><ellipse cx="100" cy="252" rx="56" ry="6" fill="#0001"/>
  <rect x="72" y="200" width="22" height="50" rx="8" fill="#2f6f8f"/><rect x="106" y="200" width="22" height="50" rx="8" fill="#2f6f8f"/>
  <rect x="62" y="86" width="76" height="122" rx="22" fill="#3a8f8a"/>
  <rect x="38" y="92" width="22" height="92" rx="11" fill="#3a8f8a"/><rect x="140" y="92" width="22" height="92" rx="11" fill="#3a8f8a"/>
  <circle cx="100" cy="52" r="28" fill="#e8c4a2"/><path d="M73 46c2-18 14-26 27-26s25 8 27 26c-8-8-17-10-27-10s-19 2-27 10z" fill="#3b2a20"/>
  <g class="tr" opacity="${on('go')?1:0}"><path d="M58 90h84l4 112H54z" fill="#f2cf5b"/><rect x="34" y="90" width="28" height="90" rx="12" fill="#f2cf5b"/><rect x="138" y="90" width="28" height="90" rx="12" fill="#f2cf5b"/><path d="M84 90l16 14 16-14" fill="none" stroke="#c9a53a" stroke-width="2"/></g>
  <circle cx="49" cy="190" r="11" fill="${on('gl')?'#7c6cf0':'#e8c4a2'}" class="tr"/><circle cx="151" cy="190" r="11" fill="${on('gl')?'#7c6cf0':'#e8c4a2'}" class="tr"/>
  <g class="tr" opacity="${on('ma')?1:0}"><rect x="80" y="54" width="40" height="20" rx="8" fill="#8ec5ff"/><path d="M80 58 72 52M120 58l8-6" stroke="#5b8fc7" stroke-width="2"/></g>
  <g class="tr" opacity="${on('ey')?1:0}"><rect x="76" y="38" width="48" height="14" rx="7" fill="#cfe9ff" fill-opacity=".7" stroke="#334" stroke-width="2.5"/></g>
  ${st.hh?`<g fill="var(--iod)" class="spark"><path d="M30 172l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M168 168l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M160 200l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>`:''}
  </svg>`;};
 const draw=()=>{const L=m?F:D,st=L[i];
  b.innerHTML=pills(['Donning (on)','Doffing (off)'],m)+`<div class="ppel">${fig(st)}<ol class="seq">${L.map((x,k)=>`<li class="${k===i?'on':k<i?'done':''}" data-k="${k}"><b>${x.s}</b><span>${x.w}</span></li>`).join('')}</ol></div><div class="vctl"><button class="pill" data-p>← Prev</button><button class="pill pp" data-a>${playing?'❚❚ Pause':'▶ Play'}</button><button class="pill" data-n>Next →</button></div>`;
  b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;i=0;draw();});
  b.querySelectorAll('.seq li').forEach(li=>li.onclick=()=>{i=+li.dataset.k;draw();});
  b.querySelector('[data-p]').onclick=()=>{i=Math.max(0,i-1);draw();};
  b.querySelector('[data-n]').onclick=()=>{i=Math.min(L.length-1,i+1);draw();};
  b.querySelector('[data-a]').onclick=()=>{playing=!playing;if(playing&&i>=L.length-1)i=0;draw();};
 };
 let playing=false;
 const tk=setInterval(()=>{if(!b.isConnected){clearInterval(tk);return;}if(!playing)return;const L=m?F:D;if(i<L.length-1){i++;draw();}else{playing=false;draw();}},1500);
 el._stop=()=>{playing=false;};
 draw();
};

/* ---- Epi curves ---- */
V.epicurve=el=>{
 const b=frame(el,{t:'Read the epi curve',kind:'Interactive',hint:'Compare the 4 shapes'});
 const D=[
  {n:'Point source',d:[0,0,1,4,9,15,11,6,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],inc:[2,8],x:'One brief exposure (e.g. a contaminated dinner): a <b>single sharp peak</b>, all cases within <b>one incubation period</b>.'},
  {n:'Continuous source',d:[0,0,1,3,5,6,7,6,7,7,6,7,6,7,6,5,3,1,0,0,0,0,0,0],x:'Same source, prolonged exposure (e.g. contaminated water supply): rises then <b>plateaus</b> until the source is removed.'},
  {n:'Intermittent source',d:[0,1,4,6,2,0,0,0,2,5,4,1,0,0,0,1,5,6,2,0,0,0,0,0],x:'Same source on and off (e.g. <i>Legionella</i> from a cooling tower): <b>irregular spikes</b>.'},
  {n:'Propagated',d:[1,0,0,0,0,1,2,1,0,0,0,3,5,3,1,0,0,6,9,7,3,1,0,0],inc:[0,6],x:'Person-to-person spread (e.g. London hepatitis A, measles): <b>successive, growing waves</b> one incubation period apart, spanning <b>&gt;1 incubation period</b>.'}];
 let i=0;
 const draw=()=>{const c=D[i],mx=15,W=18,H=130,x0=40,y0=158;
  let g=`<svg viewBox="0 0 480 196" class="vz"><line x1="${x0}" y1="${y0}" x2="${x0+24*W}" y2="${y0}" stroke="var(--ink)" stroke-opacity=".5"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="18" stroke="var(--ink)" stroke-opacity=".3"/>`+T(14,90,'cases',{s:11,c:'var(--mute)'})+T(x0+12*W,190,'days since first case →',{a:'middle',s:11,c:'var(--mute)'});
  c.d.forEach((v,k)=>{const h=v/mx*H;g+=`<rect x="${x0+k*W+2}" y="${y0-h}" width="${W-4}" height="${h}" rx="2" fill="var(--vio)" class="bar" style="--d:${k*25}ms"/>`;if(k%4===0)g+=T(x0+k*W+W/2,y0+14,k,{a:'middle',s:10,c:'var(--mute)'});});
  if(c.inc){const [a,z]=c.inc;g+=`<path d="M${x0+a*W},26 v-6 h${(z-a)*W} v6" fill="none" stroke="var(--saf)" stroke-width="2"/>`+T(x0+(a+z)/2*W,14,'1 incubation period',{a:'middle',s:11,c:'var(--saf)',w:700});}
  g+='</svg>';
  b.innerHTML=pills(D.map(d=>d.n),i)+g+`<div class="vinfo">${c.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
 };
 draw();
};

/* ---- Blood cultures ---- */
V.bloodcx=el=>{
 const b=frame(el,{t:'Blood culture bottles: contaminant or true pathogen?',kind:'Interactive',hint:'Try each scenario'});
 const S=[
  {n:'CoNS in 1 of 4, patient well',p:[1,0,0,0],o:'CoNS',v:0,r:'Skin flora in <b>one of several</b> bottles, clinical picture not septic → <b>probable contaminant</b>.'},
  {n:'S. aureus in 4 of 4',p:[1,1,1,1],o:'S. aureus',v:1,r:'Same organism in <b>repeated sets</b>, and <i>S. aureus</i> is never dismissed as a contaminant → <b>true bacteremia</b>.'},
  {n:'2 skin organisms in 1 bottle',p:[0,1,0,0],o:'CoNS + Coryne.',v:0,r:'<b>Multiple organisms in one of several bottles</b> (skin flora) → <b>contaminant</b>.'},
  {n:'E. coli in 1 of 4',p:[0,0,1,0],o:'E. coli',v:1,r:'Enterobacterales are <b>not contaminants</b> — even one bottle counts → <b>true pathogen</b>; look for a urinary/biliary source.'},
  {n:'CoNS in both sets, prosthetic valve',p:[1,0,1,1],o:'CoNS',v:1,r:'Commensal flora in <b>multiple sets</b> in a patient with a <b>prosthetic device</b> → <b>likely true pathogen</b> (endocarditis risk).'}];
 let i=0;
 const bottle=(pos,org,lab)=>`<svg viewBox="0 0 60 110" class="btl"><rect x="22" y="2" width="16" height="12" rx="3" fill="${lab==='Aerobic'?'#2f6fdc':'#7c3aed'}"/><path d="M18 14h24v10l8 10v66a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V34l8-10z" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/><path d="M11 58h38v42a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7z" fill="${pos?'#e9c46a':'#f5efe1'}" opacity="${pos?1:.7}" class="tr"/>${pos?'<g fill="#a07d2a" opacity=".55"><circle cx="22" cy="78" r="2"/><circle cx="34" cy="86" r="2.4"/><circle cx="40" cy="72" r="1.8"/><circle cx="27" cy="94" r="2"/></g>':''}</svg>`;
 const draw=()=>{const s=S[i];
  b.innerHTML=pills(S.map(s=>s.n),i)+`<div class="btls">${[0,1].map(set=>`<div class="set"><div class="small">Set ${set+1}</div><div class="row2">${['Aerobic','Anaerobic'].map((lab,k)=>{const pos=s.p[set*2+k];return `<div class="bt">${bottle(pos,s.o,lab)}<span>${lab}</span><b class="${pos?'pos':''}">${pos?s.o:'No growth'}</b></div>`;}).join('')}</div></div>`).join('')}<div class="verdict ${s.v?'tp':'ct'}">${s.v?'TRUE PATHOGEN':'CONTAMINANT'}</div></div><div class="vinfo">${s.r}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- CSF interpreter ---- */
V.csf=el=>{
 const b=frame(el,{t:'CSF interpreter',kind:'Interactive',hint:'Compare each profile with normal (shaded)'});
 const P=[
  {n:'Normal',w:[0,5],c:'Lymphocytes (few)',g:[45,80],p:[15,45],x:'Few cells, glucose ~⅔ of serum, low protein.'},
  {n:'Bacterial',w:[1000,5000],c:'Neutrophils',g:[5,40],p:[100,500],x:'<b>Lots of neutrophils, LOW glucose, HIGH protein.</b> Bacteria consume glucose and inflame the meninges.'},
  {n:'Viral',w:[50,1000],c:'Mononuclear',g:[45,80],p:[45,200],x:'Moderate lymphocytes, <b>normal glucose</b>, mildly ↑ protein. Enterovirus, HSV, VZV (PCR).'},
  {n:'Tuberculous',w:[50,300],c:'Mononuclear',g:[20,45],p:[50,300],x:'Lymphocytes with <b>low glucose</b> and ↑ protein — the “low-glucose lymphocytic” pattern.'},
  {n:'Cryptococcal',w:[20,500],c:'Mononuclear',g:[20,40],p:[45,200],x:'Lymphocytes, low glucose; confirm with CSF <b>cryptococcal antigen</b> / India ink. Think immunocompromised.'}];
 let i=1;
 const lg=v=>Math.log10(v+1)/Math.log10(10001)*100;
 const bar=(lab,unit,rng,nrm,sc)=>{const a=sc(rng[0]),z=sc(rng[1]),na=sc(nrm[0]),nz=sc(nrm[1]);return `<div class="cbar"><span class="cl">${lab}</span><div class="ct"><i class="nrm" style="left:${na}%;width:${nz-na}%"></i><i class="rng" style="left:${a}%;width:${Math.max(1.5,z-a)}%"></i></div><span class="cv">${rng[0]}–${rng[1]} ${unit}</span></div>`;};
 const draw=()=>{const s=P[i];
  b.innerHTML=pills(P.map(p=>p.n),i)+`<div class="csf"><div class="clg"><span><i class="lr"></i>${s.n}</span><span><i class="ln"></i>normal range</span></div>${bar('WBC','/mm³',s.w,P[0].w,lg)}<div class="axis"><span style="left:${lg(10)}%">10</span><span style="left:${lg(100)}%">100</span><span style="left:${lg(1000)}%">1000</span><span style="left:${lg(10000)}%">10k</span></div>${bar('Glucose','mg/dL',s.g,P[0].g,v=>v/100*100)}${bar('Protein','mg/dL',s.p,P[0].p,v=>v/600*100)}<div class="cbar"><span class="cl">Cells</span><b style="grid-column:2/4">${s.c}</b></div></div><div class="vinfo">${s.x}</div><div class="small">WBC on a log scale. Normal ranges are standard reference values; abnormal ranges from the lecture table.</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- Meningitis by age ---- */
V.menage=el=>{
 const b=frame(el,{t:'Bacterial meningitis by age',kind:'Animated',hint:'Read across a row to see an organism\'s age range'});
 const A=['<1 mo','1–23 mo','2–50 y','>50 y'];
 const R=[['GBS',[1,1,0,0]],['E. coli',[1,1,0,0]],['Listeria',[1,0,0,1],1],['H. influenzae',[0,1,0,0]],['S. pneumoniae',[0,1,1,1]],['N. meningitidis',[0,1,1,1]],['Aerobic GNB',[0,0,0,1]]];
 b.innerHTML=`<div class="mg"><span></span>${A.map(a=>`<b>${a}</b>`).join('')}${R.map(([n,v,h])=>`<span class="mn2 ${h?'hl':''}"><i>${n}</i></span>${v.map((x,k)=>`<div class="mc">${x?`<i class="${h?'hl':''}" style="--d:${k*150}ms"></i>`:''}</div>`).join('')}`).join('')}</div><div class="vinfo"><b>Listeria = the extremes of age</b> (neonates, &gt;50, immunocompromised) — that's why ampicillin is added in those groups. Neonates: <b>GBS, E. coli, Listeria</b>. 2–50 y: <b>pneumococcus & meningococcus</b>.</div>`;
};

/* ---- Antibiotic target map ---- */
V.abx=el=>{
 const b=frame(el,{t:'Antibiotic target map',kind:'Interactive',hint:'Tap a drug to light up its target'});
 const D=[
  {n:'β-lactams',t:'wall',x:'Bind <b>PBPs</b> → block transpeptidase cross-linking of peptidoglycan. Bactericidal. Tox: allergy, interstitial nephritis, neutropenia, seizures (high levels).'},
  {n:'Vancomycin',t:'wall',x:'Blocks cell-wall synthesis (binds peptidoglycan precursors). <b>Gram-positives only, incl. MRSA</b> — added when MRSA is a concern.'},
  {n:'Aminoglycosides',t:'s30',x:'Gentamicin binds <b>30S</b>. Bactericidal. Tox: <b>nephrotoxicity + ototoxicity</b>.'},
  {n:'Tetracyclines',t:'s30',x:'Doxycycline binds <b>30S</b> → blocks aminoacyl-tRNA attachment (atypical CAP coverage).'},
  {n:'Macrolides',t:'s50',x:'Azithromycin binds <b>50S</b>. Covers atypicals (with ceftriaxone in CAP).'},
  {n:'Clindamycin',t:'s50',x:'Binds <b>50S</b>; added in necrotising GAS infection to shut down toxin production. High <i>C. diff</i> risk.'},
  {n:'Fluoroquinolones',t:'dna',x:'Inhibit <b>DNA gyrase</b>/topoisomerase. Tox: <b>tendinopathy/rupture, QT prolongation, CNS</b>.'},
  {n:'Rifampin',t:'rna',x:'Inhibits <b>RNA polymerase</b>. Part of TB RIPE — always in combination to prevent resistance.'},
  {n:'TMP-SMX',t:'fol',x:'Blocks two steps of <b>folate synthesis</b>. Tox: rash/<b>SJS</b>, <b>hyperkalemia</b>, ↑ creatinine.'},
  {n:'Metronidazole',t:'dna2',x:'Directly <b>damages DNA</b>. Anaerobes (e.g. <i>Bacteroides</i>).'}];
 let i=0;
 const draw=()=>{const d=D[i],h=k=>d.t===k?'hl':'';
  let g=`<svg viewBox="0 0 480 220" class="vz abxm">
  <rect x="24" y="22" width="432" height="176" rx="88" fill="var(--soft)" stroke="var(--vio)" stroke-width="12" class="${h('wall')} tgt"/>
  <rect x="40" y="38" width="400" height="144" rx="72" fill="none" stroke="var(--mute)" stroke-width="2" stroke-dasharray="5 4"/>
  ${T(240,11,'cell wall (peptidoglycan)',{a:'middle',s:11,c:'var(--vio)',w:700})}
  <path d="M190 110c10-28 30 28 40 0s30 28 40 0 30 28 40 0" fill="none" stroke="#7a6a52" stroke-width="4" stroke-linecap="round"/>
  <path d="M190 122c10-28 30 28 40 0s30 28 40 0 30 28 40 0" fill="none" stroke="#7a6a52" stroke-width="4" stroke-linecap="round" opacity=".5"/>
  ${T(250,150,'DNA',{a:'middle',s:12,c:'var(--ink)',w:700})}
  <circle cx="232" cy="104" r="11" fill="none" stroke="var(--saf)" stroke-width="3" class="${h('dna')} tgt ring0"/>${T(232,84,'gyrase',{a:'middle',s:11,c:'var(--mute)'})}
  <ellipse cx="318" cy="96" rx="13" ry="9" fill="#5fa8a0" class="${h('rna')} tgt"/>${T(318,78,'RNA pol',{a:'middle',s:11,c:'var(--mute)'})}
  <g class="${h('dna2')} tgt" opacity="${d.t==='dna2'?1:0}"><path d="M262 100l6 10-6 10" stroke="var(--saf)" stroke-width="3" fill="none"/><path d="M276 98l-4 8 6 6" stroke="var(--saf)" stroke-width="3" fill="none"/></g>
  <g><ellipse cx="106" cy="96" rx="22" ry="15" fill="#c9a96e" class="${h('s50')} tgt"/><ellipse cx="106" cy="118" rx="15" ry="10" fill="#e3c88f" class="${h('s30')} tgt"/>${T(140,93,'50S',{s:12,w:700,c:'var(--ink)'})}${T(128,128,'30S',{s:12,w:700,c:'var(--ink)'})}${T(106,150,'ribosome',{a:'middle',s:11,c:'var(--mute)'})}</g>
  <g class="${h('fol')} tgt"><rect x="354" y="126" width="80" height="40" rx="8" fill="var(--panel)" stroke="var(--line)"/>${T(394,142,'PABA→DHF',{a:'middle',s:11,c:'var(--ink)'})}${T(394,158,'→THF',{a:'middle',s:11,c:'var(--ink)'})}</g>${T(394,120,'folate synthesis',{a:'middle',s:11,c:'var(--mute)'})}
  </svg>`;
  b.innerHTML=`<div class="pills sm">${D.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div>`+g+`<div class="vinfo"><b>${d.n}</b> — ${d.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- β-lactam spectrum grid ---- */
V.spectrum=el=>{
 const b=frame(el,{t:'Coverage grid',kind:'Interactive',hint:'Tap a bug to see what covers it'});
 const B=['Strep','MSSA','MRSA','Enteric GN','Pseudomonas','Anaerobes'],BS=['Strep','MSSA','MRSA','GN','Pseudo.','Anaer.'];
 const R=[['Penicillin G',[2,0,0,0,0,1]],['Amoxicillin',[2,0,0,1,0,0]],['Cloxacillin',[1,2,0,0,0,0]],['Cefazolin',[2,2,0,1,0,0]],['Ceftriaxone',[2,1,0,2,0,0]],['Ceftazidime',[0,0,0,2,2,0]],['Amox-clav',[2,2,0,1,0,2]],['Pip-tazo',[2,2,0,2,2,2]],['Meropenem',[2,2,0,2,2,2]],['Ertapenem',[2,2,0,2,0,2]],['Aztreonam',[0,0,0,2,1,0]],['Vancomycin',[2,2,2,0,0,0]]];
 let col=4;
 const draw=()=>{
  b.innerHTML=`<div class="tw"><table class="sg"><tr><th></th>${B.map((x,k)=>`<th><button class="${k===col?'on':''}" data-c="${k}" title="${x}">${BS[k]}</button></th>`).join('')}</tr>${R.map(([n,v])=>`<tr class="${col>-1&&v[col]?'hit':col>-1?'dim':''}"><td>${n}</td>${v.map((x,k)=>`<td class="${k===col?'cc':''}"><i class="d${x}"></i></td>`).join('')}</tr>`).join('')}</table></div><div class="vinfo"><b>${B[col]}:</b> ${R.filter(r=>r[1][col]).map(r=>r[0]+(r[1][col]===1?' (partial)':'')).join(', ')}.</div><div class="small"><i class="d2 lg"></i> reliable · <i class="d1 lg"></i> some/partial · blank = no. Built from the lecture's β-lactam table; vancomycin added for MRSA.</div>`;
  b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{col=+x.dataset.c;draw();});};
 draw();
};

/* ---- MIC / breakpoints ---- */
V.mic=el=>{
 const b=frame(el,{t:'MIC vs disk zone: two views of the same answer',kind:'Interactive',hint:'Drag the MIC'});
 const M=[0.25,0.5,1,2,4,8,16,32,64];let i=3;
 b.innerHTML=`<div class="micw"><svg viewBox="0 0 300 120" class="vz" id="nl"></svg><svg viewBox="0 0 140 140" class="vz plate2" id="pl"></svg></div><input type="range" min="0" max="8" value="${i}" class="rng2" aria-label="MIC"><div class="vinfo" id="mi"></div>`;
 const nl=b.querySelector('#nl'),pl=b.querySelector('#pl'),mi=b.querySelector('#mi');
 const draw=()=>{const x0=14,w=272,st=w/8,cat=i<=4?0:i<=6?1:2,zone=30-i*2.5;
  let g=`<rect x="${x0}" y="40" width="${st*4.5}" height="22" fill="var(--ok)" opacity=".25"/><rect x="${x0+st*4.5}" y="40" width="${st*2}" height="22" fill="var(--iod)" opacity=".3"/><rect x="${x0+st*6.5}" y="40" width="${st*1.5+6}" height="22" fill="var(--bad)" opacity=".25"/>`;
  g+=T(x0+st*2.2,55,'Susceptible ≤4',{a:'middle',s:11,w:800,c:'var(--ok)'})+T(x0+st*5.5,55,'I 8–16',{a:'middle',s:11,w:800,c:'var(--iod)'})+T(x0+st*7.3,55,'R ≥32',{a:'middle',s:11,w:800,c:'var(--bad)'});
  M.forEach((m,k)=>g+=`<line x1="${x0+k*st}" y1="62" x2="${x0+k*st}" y2="68" stroke="var(--mute)"/>`+T(x0+k*st,82,m,{a:'middle',s:10,c:'var(--mute)'}));
  g+=`<path d="M${x0+i*st},36 l-7,-12 h14z" fill="var(--ink)" class="tr"/>`+T(150,108,'MIC (µg/mL) — lower = more susceptible',{a:'middle',s:11,c:'var(--mute)'});
  nl.innerHTML=g;
  const rz=zone*1.9;pl.innerHTML=`<circle cx="70" cy="70" r="66" fill="#f0dcae" stroke="var(--line)" stroke-width="2"/><g fill="#d8bf86">${Array.from({length:60},(_,k)=>{const a=k*2.4,r=8+((k*37)%58);return `<circle cx="${70+r*Math.cos(a)}" cy="${70+r*Math.sin(a)}" r="1.6"/>`;}).join('')}</g><circle cx="70" cy="70" r="${rz}" fill="#f7eedb" class="tr"/><circle cx="70" cy="70" r="7" fill="#fff" stroke="#999"/><line x1="${70-rz}" y1="70" x2="${70+rz}" y2="70" stroke="var(--ink)" stroke-dasharray="3 2"/>`+T(70,90+0,zone.toFixed(0)+' mm',{a:'middle',s:12,w:800,c:'var(--ink)'});
  mi.innerHTML=`MIC <b>${M[i]}</b> → zone ≈ <b>${zone.toFixed(0)} mm</b> → <b style="color:${['var(--ok)','var(--iod)','var(--bad)'][cat]}">${['SUSCEPTIBLE','INTERMEDIATE','RESISTANT'][cat]}</b>. ${['Inhibited by usually achievable concentrations at normal dosing.','May still work where the drug concentrates (e.g. urine) or with higher doses.','Not inhibited at achievable concentrations — choose another drug.'][cat]}`;};
 b.querySelector('.rng2').oninput=e=>{i=+e.target.value;draw();};
 draw();
};

/* ---- Antifungal targets ---- */
V.fungal=el=>{
 const b=frame(el,{t:'Antifungals hit what human cells lack',kind:'Interactive',hint:'Tap a drug class'});
 const D=[
  {n:'Azoles',e:'erg',x:'<b>Fluconazole</b> blocks <b>ergosterol synthesis</b> → membrane fails. Candida/thrush. Tox: <b>hepatotoxicity, drug interactions</b>.'},
  {n:'Terbinafine',e:'erg',x:'Allylamine — blocks an <b>earlier step</b> of ergosterol synthesis. <b>Dermatophytes</b> (skin/nails). Tox: hepatotoxicity.'},
  {n:'Amphotericin B',e:'pore',x:'Polyene <b>binds ergosterol</b> → pores → ions leak. Severe invasive infection. Tox: <b>nephrotoxicity</b>.'},
  {n:'Echinocandins',e:'wall',x:'<b>Micafungin</b> blocks <b>β-D-glucan</b> synthesis → weak cell wall. <b>Invasive Candida</b>; well tolerated.'},
  {n:'Flucytosine',e:'nuc',x:'Blocks <b>nucleic acid</b> synthesis; used in combination. Tox: <b>bone marrow suppression</b>.'}];
 let i=0;
 const draw=()=>{const d=D[i];
  let erg='';for(let k=0;k<28;k++){const a=k/28*2*Math.PI,x=240+150*Math.cos(a),y=110+68*Math.sin(a);erg+=d.e==='pore'&&k%3===0?`<circle cx="${x}" cy="${y}" r="5" fill="var(--panel)" stroke="var(--saf)" stroke-width="2"/><path d="M${x} ${y}l${14*Math.cos(a)} ${14*Math.sin(a)}" stroke="var(--saf)" stroke-width="1.6" marker-end="url(#ah)"/>`:`<circle cx="${x}" cy="${y}" r="4" fill="var(--iod)" opacity="${d.e==='erg'?.15:1}" class="tr"/>`;}
  b.innerHTML=`<div class="pills sm">${D.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div><svg viewBox="0 0 480 220" class="vz"><defs><marker id="ah" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6z" fill="var(--saf)"/></marker></defs>
  <ellipse cx="240" cy="114" rx="172" ry="86" fill="none" stroke="${d.e==='wall'?'var(--saf)':'#8a7a5a'}" stroke-width="14" ${d.e==='wall'?'stroke-dasharray="26 12"':''} class="tr"/>
  <ellipse cx="240" cy="110" rx="150" ry="68" fill="var(--soft)" stroke="var(--mute)" stroke-width="2"/>${erg}
  <ellipse cx="250" cy="112" rx="42" ry="28" fill="${d.e==='nuc'?'var(--saf-bg)':'var(--vio-bg)'}" stroke="${d.e==='nuc'?'var(--saf)':'var(--vio)'}" stroke-width="${d.e==='nuc'?3:1.5}" class="tr"/>${T(250,116,'nucleus',{a:'middle',s:11,c:'var(--mute)'})}
  ${T(8,14,'Cell wall: β-glucan + chitin',{s:12,w:700,c:'#8a7a5a'})}<circle cx="420" cy="10" r="4" fill="var(--iod)"/>${T(428,14,'ergosterol (in the membrane)',{s:11,c:'var(--mute)'})}
  </svg><div class="vinfo"><b>${d.n}</b> — ${d.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- Microbiome body map ---- */
V.microbiome=el=>{
 const b=frame(el,{t:'Body map of normal flora',kind:'Interactive',hint:'Tap a site'});
 const S=[
  {n:'Skin',x:150,y:150,f:'CoNS, <i>S. aureus</i>, <i>Corynebacterium</i>, <i>Cutibacterium</i>',dz:'<b>Breach</b> → cellulitis, impetigo, abscess (<i>S. aureus</i>, GAS) · <b>Colonisation</b>: <i>Pseudomonas</i> in wounds · <b>Dysbiosis</b>: eczema'},
  {n:'Mouth',x:100,y:44,f:'Viridans strep, <i>S. anginosus</i>, oral anaerobes (<i>Fusobacterium</i>, <i>Peptostreptococcus</i>)',dz:'<b>Breach</b> → dental abscess, deep neck infection · viridans → <b>endocarditis</b> · GAS pharyngitis'},
  {n:'Nasopharynx',x:100,y:30,f:'May carry <i>S. pneumoniae</i>, <i>H. influenzae</i>, <i>M. catarrhalis</i>, <i>S. aureus</i>',dz:'Seed otitis, sinusitis, pneumonia'},
  {n:'Gut',x:100,y:132,f:'<i>E. coli</i>, <i>Klebsiella</i>, <b><i>Bacteroides</i></b>, <i>Enterococcus</i>, <i>Candida</i>',dz:'<b>Perforation</b> → polymicrobial peritonitis · <b>Outsiders</b>: <i>Salmonella, Shigella, Campylobacter</i> · <b>Dysbiosis</b>: <i>C. difficile</i>, IBD'},
  {n:'Vagina',x:100,y:170,f:'<b><i>Lactobacillus</i></b> (keeps pH low)',dz:'<b>Dysbiosis</b>: bacterial vaginosis, candidiasis · <b>Outsiders</b>: gonorrhea, chlamydia · rare breach → PID'},
  {n:'Sterile sites',x:100,y:92,s:1,f:'<b>Blood, CSF, lower airways, bladder</b> (bladder now debated — “urobiome”)',dz:'Any organism here usually = infection: bacteremia, meningitis, pneumonia'}];
 let i=3;
 const draw=()=>{const s=S[i];
  let g=`<svg viewBox="0 0 200 250" class="vz body"><g fill="var(--soft)" stroke="var(--line)" stroke-width="2"><circle cx="100" cy="36" r="24"/><rect x="66" y="62" width="68" height="104" rx="24"/><rect x="40" y="68" width="22" height="92" rx="11" transform="rotate(8 51 68)"/><rect x="138" y="68" width="22" height="92" rx="11" transform="rotate(-8 149 68)"/><rect x="70" y="158" width="26" height="86" rx="12"/><rect x="104" y="158" width="26" height="86" rx="12"/></g>`;
  S.forEach((p,k)=>{const on=k===i;g+=`<g class="hs" data-k="${k}" style="cursor:pointer"><circle cx="${p.x}" cy="${p.y}" r="${on?11:8}" fill="${p.s?'var(--sla)':on?'var(--saf)':'var(--vio)'}" opacity=".9" class="tr"/>${on?`<circle cx="${p.x}" cy="${p.y}" r="11" fill="none" stroke="var(--saf)" class="pulse"/>`:''}</g>`;});
  g+='</svg>';
  b.innerHTML=`<div class="bodyl">${g}<div><div class="pills sm">${S.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div><div class="vinfo"><b>${s.n}</b><div><span class="small">Flora:</span> ${s.f}</div><div style="margin-top:4px"><span class="small">Disease:</span> ${s.dz}</div></div></div></div>`;
  b.querySelectorAll('.pill,.hs').forEach(p=>p.onclick=()=>{i=+(p.dataset.i??p.dataset.k);draw();});};
 draw();
};
