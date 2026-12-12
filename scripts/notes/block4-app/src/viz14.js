/* ================= WEEK 14 ================= */

/* ---- Acute inflammation: vascular events + extravasation ---- */
V.extrav=el=>{
 const b=frame(el,{t:'What happens in the vessel: acute inflammation in 6 steps',kind:'Animated',hint:'Plays on loop · tap a step to hold it'});
 const ST=[
  {n:'Vasodilation',s:'Rubor + calor',x:'Arterioles dilate → more blood flow → <b>redness and heat</b>.'},
  {n:'↑ Permeability',s:'Tumor',x:'Endothelial gaps open → protein-rich fluid leaks out → <b>edema (swelling)</b>.'},
  {n:'Margination & rolling',s:'',x:'Flow slows; neutrophils drift to the vessel wall and <b>roll</b> along it (selectins).'},
  {n:'Firm adhesion',s:'',x:'Neutrophils <b>stick</b> to activated endothelium (integrins).'},
  {n:'Transmigration',s:'',x:'Neutrophils <b>squeeze between endothelial cells</b> into the tissue.'},
  {n:'Chemotaxis & phagocytosis',s:'Dolor',x:'They follow chemical gradients to the bacteria and eat them. Mediators also stimulate nerve endings → <b>pain</b>. Dead neutrophils + debris = <b>pus</b>.'}];
 let hold=-1,ph=0;
 b.innerHTML=`<svg viewBox="0 0 480 230" class="vz" id="xv"></svg><div class="steps2">${ST.map((s,k)=>`<button data-k="${k}"><i>${k+1}</i>${s.n}${s.s?`<em>${s.s}</em>`:''}</button>`).join('')}</div><div class="vinfo" id="xi"></div>`;
 const sv=b.querySelector('#xv'),xi=b.querySelector('#xi'),btns=[...b.querySelectorAll('.steps2 button')];
 btns.forEach(x=>x.onclick=()=>{hold=hold===+x.dataset.k?-1:+x.dataset.k;});
 const nuc=(x,y,c)=>`<g transform="translate(${x},${y})"><circle r="9" fill="#f3e9f7" stroke="${c}" stroke-width="1.5"/><circle cx="-3" cy="-2" r="2.6" fill="${c}"/><circle cx="3" cy="-2" r="2.6" fill="${c}"/><circle cx="0" cy="3" r="2.6" fill="${c}"/></g>`;
 let last='';
 loop(el,t=>{
  const T0=27,tt=t%T0,stp=hold>-1?hold:Math.min(5,Math.floor(tt/4.5));
  const p=hold>-1?1:Math.min(1,(tt%4.5)/3.2); // progress within step
  const dil=stp>=1?14:stp===0?14*p:0;
  const top=50-dil/2,bot=120+dil/2;
  let g=`<rect x="0" y="0" width="480" height="230" fill="var(--panel)"/>`;
  g+=`<rect x="0" y="${bot}" width="480" height="${230-bot}" fill="#f6e9e0" opacity=".55"/>`+T(470,222,'tissue',{a:'end',s:11,c:'var(--mute)'});
  g+=`<rect x="0" y="${top}" width="480" height="${bot-top}" fill="#fbe3e3"/>`;
  // endothelium
  for(let x=0;x<480;x+=40){const gap=stp>=1&&x%80===40?4+ (stp===1?p*4:4):0;g+=`<rect x="${x+gap}" y="${top-6}" width="${40-gap*2}" height="6" rx="3" fill="#e7a6a6"/><rect x="${x+gap}" y="${bot}" width="${40-gap*2}" height="6" rx="3" fill="#e7a6a6"/>`;}
  // RBC flow
  const sp=stp>=2?40:90;for(let k=0;k<14;k++){const x=((k*37+t*sp)%520)-20,y=top+12+((k*13)%Math.max(10,(bot-top-24)));g+=`<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#d64545" opacity=".85"/>`;}
  // edema fluid
  if(stp>=1){for(let k=0;k<10;k++){const x=20+k*48,dy=((t*25+k*11)%40);g+=`<circle cx="${x}" cy="${bot+10+dy}" r="2.4" fill="#7fb3d5" opacity="${.9-dy/50}"/>`;}}
  // bacteria
  const bx=[[330,200],[360,186],[392,206],[300,214]];
  bx.forEach(([x,y],k)=>{if(stp===5&&p>.5+k*.1)return;g+=`<rect x="${x}" y="${y}" width="16" height="7" rx="3.5" fill="var(--vio)" transform="rotate(${k*30} ${x+8} ${y+3})"/>`;});
  // neutrophil path
  let nx,ny;
  if(stp<2){nx=((t*90)%520)-20;ny=(top+bot)/2;}
  else if(stp===2){nx=60+p*120;ny=bot-10;}
  else if(stp===3){nx=180;ny=bot-10;}
  else if(stp===4){nx=200;ny=bot-10+p*28;}
  else{nx=200+p*140;ny=bot+18+p*(198-bot-18);}
  g+=nuc(nx,ny,'var(--saf)');
  if(stp>=3)g+=nuc(150,bot-10,'var(--saf)');
  if(stp>=2)g+=T(60,top-14,'flow slows',{s:11,c:'var(--mute)'});
  g+=T(10,top-6,'inside the vessel',{s:11,c:'#a14a4a',h:1});g+=`<g transform="translate(10,14)"><ellipse cx="6" cy="0" rx="6" ry="4" fill="#d64545"/>${T(16,4,'red cell',{s:11})}<circle cx="84" cy="0" r="6" fill="#f3e9f7" stroke="var(--saf)"/>${T(94,4,'neutrophil',{s:11})}<rect x="166" y="-3" width="14" height="6" rx="3" fill="var(--vio)"/>${T(186,4,'bacteria',{s:11})}<circle cx="246" cy="0" r="3" fill="#7fb3d5"/>${T(254,4,'leaking fluid',{s:11})}</g>`;
  sv.innerHTML=g;
  const key=stp+'|'+hold;
  if(key!==last){last=key;btns.forEach((x,k)=>{x.classList.toggle('on',k===stp);x.classList.toggle('held',k===hold);});xi.innerHTML=`<b>${stp+1}. ${ST[stp].n}</b>${ST[stp].s?` <span class="badge bH">${ST[stp].s}</span>`:''} — ${ST[stp].x}`;}
 });
};

/* ---- Patterns of acute inflammation ---- */
V.inftypes=el=>{
 const b=frame(el,{t:'The 4 patterns at a glance',kind:'Interactive',hint:'Tap a pattern'});
 const P=[
  {n:'Purulent',ex:'Appendicitis, skin abscess',x:'Pyogenic bacteria → pus (neutrophils) + <b>liquefactive necrosis</b>. An <b>abscess</b> is walled off with no central blood supply → needs <b>drainage</b>.',
   s:`<ellipse cx="80" cy="64" rx="56" ry="40" fill="#f3d9a0" stroke="#c99a3c" stroke-width="7"/>${Array.from({length:22},(_,k)=>`<circle cx="${50+(k*23)%62}" cy="${44+(k*17)%42}" r="4.5" fill="#fff6e0" stroke="#d64a7a" stroke-width="1.2"/>`).join('')}`},
  {n:'Fibrinous',ex:'Post-MI pericarditis, uremia, SLE',x:'Big ↑ permeability → <b>fibrinogen</b> leaks → shaggy fibrin on serosal surfaces (“bread and butter” pericardium).',
   s:`<path d="M20 98 Q80 20 140 98" fill="none" stroke="#c46a6a" stroke-width="10"/>${Array.from({length:16},(_,k)=>{const a=Math.PI*(0.12+k*0.048);const x=80-60*Math.cos(a),y=98-62*Math.sin(a);return `<path d="M${x} ${y} l${-8*Math.cos(a)+ (k%2?4:-4)} ${-10*Math.sin(a)}" stroke="#e8c36a" stroke-width="3" stroke-linecap="round"/>`;}).join('')}`},
  {n:'Serous',ex:'Blister, effusion, ascites',x:'<b>Cell-poor, watery fluid</b> in a space (from serum or mesothelial secretion). Few cells.',
   s:`<rect x="10" y="78" width="140" height="30" fill="#f1c9b3"/><path d="M40 78 Q80 18 120 78 Z" fill="#dff0fb" stroke="#9cc7e3" stroke-width="2"/><rect x="10" y="74" width="30" height="6" fill="#e9b59a"/><rect x="120" y="74" width="30" height="6" fill="#e9b59a"/>`},
  {n:'Ulcer',ex:'Peptic, IBD, diabetic foot',x:'A <b>defect through the surface</b> (mucosa/epidermis) with inflamed base. Erosion = superficial only.',
   s:`<path d="M10 40 H55 L68 86 H92 L105 40 H150 V110 H10Z" fill="#f1c9b3"/><path d="M10 40H55M105 40H150" stroke="#d48c8c" stroke-width="6"/><path d="M68 86h24" stroke="#c94c4c" stroke-width="5"/>`}];
 let i=0;
 const draw=()=>{b.innerHTML=`<div class="itg">${P.map((p,k)=>`<button class="itc ${k===i?'on':''}" data-i="${k}"><svg viewBox="0 0 160 120">${p.s}</svg><b>${p.n}</b><span>${p.ex}</span></button>`).join('')}</div><div class="vinfo"><b>${P[i].n}</b> — ${P[i].x}</div>`;
  b.querySelectorAll('.itc').forEach(x=>x.onclick=()=>{i=+x.dataset.i;draw();});};
 draw();
};

/* ---- Granuloma anatomy ---- */
V.granuloma=el=>{
 const b=frame(el,{t:'Anatomy of a granuloma',kind:'Interactive',hint:'Tap a layer · toggle caseation'});
 const L=[
  {id:'cas',n:'Caseous necrosis',x:'Cheesy acellular centre from <b>hypoxia + free-radical injury</b>. Classic for <b>TB</b> (also histoplasmosis).'},
  {id:'epi',n:'Epithelioid macrophages',x:'<b>Activated macrophages</b> with abundant pink cytoplasm, looking like epithelial cells.'},
  {id:'gc',n:'Langhans giant cell',x:'Fused macrophages; nuclei arranged in a <b>horseshoe</b> at the edge.'},
  {id:'ly',n:'Lymphocyte rim',x:'<b>T cells</b> release cytokines (e.g. IFN-γ) that keep recruiting and activating macrophages.'},
  {id:'fb',n:'Fibroblasts',x:'Outer fibrosis walls the lesion off (healing/repair).'}];
 let i=0,cas=true;
 const draw=()=>{const on=k=>L[i].id===k?'hl2':'';
  let g=`<svg viewBox="0 0 480 240" class="vz"><g transform="translate(170,120)">`;
  g+=`<circle r="112" fill="#f6e3d6" class="${on('fb')} lay" data-id="fb"/>`;for(let k=0;k<26;k++){const a=k/26*6.283;g+=`<path d="M${104*Math.cos(a)} ${104*Math.sin(a)} l${10*Math.cos(a+1.4)} ${10*Math.sin(a+1.4)}" stroke="#c08a6a" stroke-width="2.4" stroke-linecap="round"/>`;}
  g+=`<circle r="96" fill="#e9d6ef" class="${on('ly')} lay" data-id="ly"/>`;for(let k=0;k<44;k++){const a=k/44*6.283,r=85+(k%3)*4;g+=`<circle cx="${r*Math.cos(a)}" cy="${r*Math.sin(a)}" r="4.2" fill="#4a2a8a"/>`;}
  g+=`<circle r="74" fill="#f6cfdc" class="${on('epi')} lay" data-id="epi"/>`;for(let k=0;k<20;k++){const a=k/20*6.283,r=56;g+=`<ellipse cx="${r*Math.cos(a)}" cy="${r*Math.sin(a)}" rx="7" ry="3" fill="#8a4a7a" transform="rotate(${a*57.3} ${r*Math.cos(a)} ${r*Math.sin(a)})" opacity=".7"/>`;}
  g+=`<g class="${on('gc')} lay" data-id="gc" transform="translate(40,-30)"><circle r="20" fill="#f3b8cc" stroke="#c46a8e"/>${Array.from({length:8},(_,k)=>{const a=Math.PI*(0.15+k*0.1);return `<circle cx="${14*Math.cos(a)}" cy="${14*Math.sin(a)}" r="3" fill="#7a2a5a"/>`;}).join('')}</g>`;
  g+=cas?`<circle r="36" fill="#f5efe3" stroke="#d8c9a8" class="${on('cas')} lay" data-id="cas"/><g fill="#d8c9a8">${Array.from({length:12},(_,k)=>`<circle cx="${(k*13)%50-25}" cy="${(k*7)%40-20}" r="1.6"/>`).join('')}</g>`:`<g>${Array.from({length:10},(_,k)=>{const a=k/10*6.283;return `<ellipse cx="${22*Math.cos(a)}" cy="${22*Math.sin(a)}" rx="7" ry="3" fill="#8a4a7a" opacity=".7"/>`;}).join('')}</g>`;
  g+='</g>';
  const lab=[['fb',300,24],['ly',300,64],['epi',300,108],['gc',300,150],['cas',300,194]];
  const pts={fb:[170+100,120-70],ly:[170+80,120-40],epi:[170+60,120+10],gc:[210+18,90],cas:[170+20,130]};
  lab.forEach(([id,x,y])=>{const l=L.find(q=>q.id===id);if(id==='cas'&&!cas)return;const [px,py]=pts[id];const sel=L[i].id===id;g+=`<line x1="${px}" y1="${py}" x2="${x-4}" y2="${y-4}" stroke="${sel?'var(--saf)':'var(--mute)'}" stroke-width="${sel?2:1}"/><g class="lb" data-id="${id}" style="cursor:pointer">${T(x,y,l.n,{s:13,w:sel?800:600,c:sel?'var(--saf)':'var(--ink)'})}</g>`;});
  g+='</svg>';
  b.innerHTML=`<div class="vctl">${pills(['Caseating (TB)','Non-caseating (e.g. sarcoid, Crohn\'s)'],cas?0:1)}</div>`+g+`<div class="vinfo"><b>${L[i].n}</b> — ${L[i].x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{cas=p.dataset.i==='0';if(!cas&&L[i].id==='cas')i=1;draw();});
  b.querySelectorAll('[data-id]').forEach(n=>n.onclick=e=>{e.stopPropagation();const k=L.findIndex(q=>q.id===n.dataset.id);if(k>-1){i=k;draw();}});};
 draw();
};

/* ---- Thermoregulation loop ---- */
V.thermo=el=>{
 const b=frame(el,{t:'Thermoregulation as a feedback loop',kind:'Animated',hint:'Switch between cold and hot'});
 let m=0;
 const draw=()=>{const cold=m===0,c=cold?'#2f6fdc':'#d6402a';
  let g=`<svg viewBox="0 0 480 230" class="vz">`;
  const box=(x,y,w,t1,t2,hl)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="10" fill="${hl?'var(--vio-bg)':'var(--panel)'}" stroke="${hl?'var(--vio)':'var(--line)'}" stroke-width="2"/>${T(x+w/2,y+20,t1,{a:'middle',s:13,w:800,c:'var(--ink)'})}${T(x+w/2,y+36,t2,{a:'middle',s:11,c:'var(--mute)'})}`;
  g+=box(8,18,140,cold?'Core temp ↓':'Core temp ↑','stimulus')+box(170,18,140,'Thermoreceptors','skin, cord, viscera, brain')+box(332,18,140,'Hypothalamus','preoptic area · 37 °C',1);
  g+=box(332,162,140,'Effectors','vessels, muscle, fat, sweat')+box(8,162,140,'Back to 37 °C','negative feedback');
  const ar=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="var(--vio)" stroke-width="2.5" marker-end="url(#ar2)" class="flow"/>`;
  g+=`<defs><marker id="ar2" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--vio)"/></marker></defs>`;
  g+=ar(148,41,168,41)+ar(310,41,330,41)+ar(402,64,402,160)+ar(332,185,150,185)+ar(78,160,78,66);
  // centre effector panel
  g+=`<g transform="translate(176,78)"><rect width="140" height="76" rx="10" fill="var(--soft)"/>`;
  // vessel
  g+=`<rect x="10" y="10" width="54" height="${cold?6:16}" rx="3" fill="#d64545" class="tr"/>`+T(37,40,cold?'constrict':'dilate',{a:'middle',s:10,c:'var(--mute)'});
  if(cold){g+=`<g class="shiver"><rect x="80" y="8" width="44" height="18" rx="9" fill="#c46a6a"/></g>`+T(102,40,'shiver',{a:'middle',s:10,c:'var(--mute)'});g+=`<path d="M30 52c6 8 -6 12 0 20" stroke="#e8823a" stroke-width="4" fill="none" class="flame"/>`+T(70,68,'brown fat',{s:10,c:'var(--mute)'});}
  else{g+=`<g class="sweat">${[0,1,2].map(k=>`<path d="M${88+k*14} ${10+k*3}q4 7 0 10q-4-3 0-10z" fill="#5aa9e6" style="animation-delay:${k*.3}s"/>`).join('')}</g>`+T(102,40,'sweat',{a:'middle',s:10,c:'var(--mute)'})+T(70,66,'↑ evaporation from lungs',{a:'middle',s:10,c:'var(--mute)'});}
  g+='</g>';
  // thermometer
  g+=`<g transform="translate(36,74)"><rect x="12" y="0" width="14" height="74" rx="7" fill="var(--panel)" stroke="var(--line)"/><rect x="15" y="${cold?44:14}" width="8" height="${cold?30:60}" rx="4" fill="${c}" class="therm"/><circle cx="19" cy="80" r="11" fill="${c}"/></g>`+T(84,108,cold?'35 °C':'39 °C',{s:13,w:800,c:c})+T(84,124,'→ 37',{s:12,c:'var(--mute)'});
  g+='</svg>';
  b.innerHTML=pills(['Too cold','Too hot'],m)+g+`<div class="vinfo">${cold?'<b>Cold:</b> vasoconstriction keeps heat in the core; <b>shivering</b> and <b>brown-fat (non-shivering) thermogenesis</b> make heat; ↑ thyroid & sympathetic drive; behaviour: seek warmth.':'<b>Hot:</b> cutaneous <b>vasodilation</b> brings heat to skin (radiation, conduction, convection); <b>sweating</b> and respiratory <b>evaporation</b>; behaviour: shade, water, less clothing.'}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;draw();});};
 draw();
};

/* ---- Fever set point vs hyperthermia ---- */
V.fever=el=>{
 const b=frame(el,{t:'Set point vs body temperature',kind:'Animated',hint:'Play each scenario'});
 let m=0,prog=0;
 const SC=[
  {n:'Fever',sp:t=>t<12?37:t<52?39.5:37,bt:t=>{if(t<12)return 37;if(t<30)return 37+2.5*(1-Math.exp(-(t-12)/5));if(t<52)return 39.4+0.1*Math.sin(t);return 37+2.4*Math.exp(-(t-52)/4);}},
  {n:'Hyperthermia',sp:()=>37,bt:t=>{if(t<12)return 37;if(t<40)return 37+3.4*(1-Math.exp(-(t-12)/8));return 37+3.0*Math.exp(-(t-40)/6)+.2;}}];
 const ev=[{n:'Fever',e:[[12,'PGE₂ ↑ set point','Feels COLD: chills, shivering, vasoconstriction until body reaches new set point'],[32,'Plateau','Body defends 39.5 °C'],[52,'Antipyretic: set point ↓','Feels HOT: sweating, flushing as body dumps heat (“crisis”)']]},
  {n:'Hyperthermia',e:[[12,'Heat load > heat loss','Set point stays 37 °C — the body is trying to cool down but losing'],[30,'Antipyretic given','No effect: no raised set point to lower'],[40,'Active cooling','Cooling works — the only fix']]}];
 b.innerHTML=pills(['Fever','Hyperthermia'],m)+`<div class="cas2" id="cas"></div><svg viewBox="0 0 480 210" class="vz" id="fg"></svg><div class="vctl"><button class="pill" id="fpl">↻ Replay</button></div><div class="vinfo" id="fi"></div>`;
 const fg=b.querySelector('#fg'),fi=b.querySelector('#fi'),cs=b.querySelector('#cas');
 const X=t=>40+t/70*420,Y=v=>180-(v-36)/5*160;
 const casc=()=>{cs.innerHTML=m===0?`<span>Infection</span><i>→</i><span>IL-1, IL-6, TNF<em class="blk">✕ steroids</em></span><i>→</i><span>COX-2<em class="blk">✕ NSAIDs</em></span><i>→</i><span class="pg">PGE₂<em class="blk">✕ acetaminophen</em></span><i>→</i><span>↑ Set point</span>`:`<span>Heat stroke · exertion · drugs</span><i>→</i><span>Heat gain &gt; loss</span><i>→</i><span>Set point unchanged</span><i>→</i><span class="pg">Cool the patient</span>`;};
 const draw=tt=>{const s=SC[m];let g=`<rect x="40" y="${Y(41)}" width="420" height="${Y(36)-Y(41)}" fill="var(--panel)"/>`;
  for(let v=36;v<=41;v++)g+=`<line x1="40" x2="460" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(34,Y(v)+4,v+'°',{a:'end',s:11,c:'var(--mute)'});
  g+=`<rect x="40" y="${Y(38)}" width="420" height="2" fill="var(--saf)" opacity=".3"/>`+T(458,Y(38)-4,'38 °C',{a:'end',s:10,c:'var(--saf)'});
  let sp='',bt='';for(let t=0;t<=tt;t+=.5){sp+=(t?'L':'M')+X(t).toFixed(1)+','+Y(s.sp(t)).toFixed(1);bt+=(t?'L':'M')+X(t).toFixed(1)+','+Y(s.bt(t)).toFixed(1);}
  g+=`<path d="${sp}" fill="none" stroke="var(--vio)" stroke-width="3" stroke-dasharray="7 5"/><path d="${bt}" fill="none" stroke="var(--saf)" stroke-width="3.5"/>`;
  ev[m].e.forEach(([t,l])=>{if(tt>=t)g+=`<line x1="${X(t)}" x2="${X(t)}" y1="${Y(41)}" y2="${Y(36)}" stroke="var(--mute)" stroke-dasharray="2 3"/>`+T(X(t)+4,Y(40.85),l,{s:10.5,w:700,c:'var(--ink)'});});
  g+=`<g transform="translate(300,196)"><line x1="0" x2="20" y1="0" y2="0" stroke="var(--vio)" stroke-width="3" stroke-dasharray="5 4"/>${T(24,4,'set point',{s:11,c:'var(--mute)'})}<line x1="86" x2="106" y1="0" y2="0" stroke="var(--saf)" stroke-width="3.5"/>${T(110,4,'body temp',{s:11,c:'var(--mute)'})}</g>`+T(40,204,'time →',{s:11,c:'var(--mute)'});
  fg.innerHTML=g;
  const cur=[...ev[m].e].reverse().find(e=>tt>=e[0]);
  fi.innerHTML=cur?`<b>${cur[1]}</b> — ${cur[2]}`:(m===0?'Normal: body temperature sits at the set point.':'Normal: body temperature sits at the set point.');
 };
 const L=loop(el,t=>{prog=Math.min(70,t*7);draw(prog);});
 const reset=()=>{L.reset();prog=0;casc();draw(RM?70:0);};
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;setPills(b.querySelector('.pills'),m);reset();});
 b.querySelector('#fpl').onclick=reset;
 casc();draw(RM?70:0);
};

/* ---- qSOFA calculator ---- */
V.qsofa=el=>{
 const b=frame(el,{t:'qSOFA at the bedside',kind:'Interactive',hint:'Tap what the patient has'});
 const C=['RR > 22 /min','Altered mentation','SBP < 100 mmHg'];let on=[false,false,false];
 const draw=()=>{const n=on.filter(Boolean).length;
  b.innerHTML=`<div class="qsg">${C.map((c,k)=>`<button class="qs ${on[k]?'on':''}" data-k="${k}"><i>${on[k]?'✓':''}</i>${c}</button>`).join('')}<div class="qss ${n>=2?'hi':''}"><b>${n}</b><span>/ 3</span></div></div><div class="vinfo">${n>=2?'<b style="color:var(--bad)">≥2 → high risk of poor outcome.</b> Treat as sepsis: blood cultures (if no delay), lactate, <b>empiric antibiotics now</b>, IV fluids, find the source.':n===1?'1 point: not high-risk by qSOFA alone — keep reassessing; clinical concern still wins.':'0 points. qSOFA is a quick screen, not a diagnosis.'}</div>`;
  b.querySelectorAll('.qs').forEach(x=>x.onclick=()=>{on[+x.dataset.k]=!on[+x.dataset.k];draw();});};
 draw();
};

/* ---- Sepsis: delay in antibiotics ---- */
V.sepsisdelay=el=>{
 const b=frame(el,{t:'Every hour counts',kind:'Interactive',hint:'Drag the delay'});
 let h=1;
 b.innerHTML=`<svg viewBox="0 0 480 190" class="vz" id="sd"></svg><input type="range" min="0" max="8" step="1" value="1" class="rng2" aria-label="Hours of delay"><div class="vinfo" id="si"></div>`;
 const sd=b.querySelector('#sd'),si=b.querySelector('#si');
 const surv=x=>Math.max(5,80-7.6*Math.max(0,x-1)); // Kumar 2006 approx
 const draw=()=>{const X=x=>50+x/8*400,Y=v=>160-v/100*140;let g='';
  for(let v=0;v<=100;v+=20)g+=`<line x1="50" x2="450" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(44,Y(v)+4,v+'%',{a:'end',s:10,c:'var(--mute)'});
  for(let x=0;x<=8;x++){const v=surv(x);g+=`<rect x="${X(x)-14}" y="${Y(v)}" width="28" height="${Y(0)-Y(v)}" rx="3" fill="${x===h?'var(--saf)':'var(--vio)'}" opacity="${x===h?1:.35}" class="tr"/>`+T(X(x),176,x+'h',{a:'middle',s:11,c:x===h?'var(--saf)':'var(--mute)',w:x===h?800:400});}
  g+=T(250,188,'hours from hypotension to effective antibiotics',{a:'middle',s:10,c:'var(--mute)'})+T(X(h),Y(surv(h))-8,surv(h).toFixed(0)+'%',{a:'middle',s:13,w:800,c:'var(--saf)'});
  sd.innerHTML=g;si.innerHTML=`Survival ≈ <b>${surv(h).toFixed(0)}%</b> with a ${h}-hour delay. Septic-shock mortality rises <b>~8% for every hour</b> antibiotics are delayed (Kumar 2006). Draw cultures only if it won't delay the first dose.<div class="small">Bars are illustrative, based on Kumar et al.'s reported trend.</div>`;};
 b.querySelector('.rng2').oninput=e=>{h=+e.target.value;draw();};
 draw();
};

/* ---- Septic shock vessel ---- */
V.shock=el=>{
 const b=frame(el,{t:'Why septic shock doesn\'t respond to fluids',kind:'Animated'});
 b.innerHTML=`<svg viewBox="0 0 480 160" class="vz" id="sh"></svg><div class="vinfo"><b>Vasodilation</b> drops vascular resistance and <b>capillary leak</b> pours fluid into the interstitium — so IV fluid leaks out instead of raising pressure. → <b>Vasopressors</b> are needed (life support).</div>`;
 const sh=b.querySelector('#sh');
 loop(el,t=>{const k=(Math.sin(t*1.2)+1)/2;let g='';
  const vessel=(x,dil,lab,leak)=>{let s=`<rect x="${x}" y="${60-dil}" width="200" height="${40+dil*2}" rx="14" fill="#fbe3e3" stroke="#e7a6a6" stroke-width="5"/>`;for(let j=0;j<8;j++){const xx=x+((j*30+t*(leak?30:70))%200);s+=`<ellipse cx="${xx}" cy="${80+((j*11)%20)-10}" rx="7" ry="4" fill="#d64545"/>`;}
   if(leak)for(let j=0;j<9;j++){const xx=x+16+j*21,d=((t*30+j*9)%34);s+=`<circle cx="${xx}" cy="${100+dil+d}" r="2.4" fill="#7fb3d5" opacity="${1-d/34}"/><circle cx="${xx+8}" cy="${60-dil-d}" r="2.4" fill="#7fb3d5" opacity="${1-d/34}"/>`;}
   return s+T(x+100,152,lab,{a:'middle',s:12,w:700,c:leak?'var(--bad)':'var(--ink)'});};
  g+=vessel(20,0,'Normal',false)+vessel(260,14+k*3,'Septic shock: dilated + leaky',true)+T(130,22,'BP normal',{a:'middle',s:12,c:'var(--mute)'})+T(360,22,'BP ↓ despite fluids',{a:'middle',s:12,c:'var(--bad)',w:700});
  sh.innerHTML=g;});
};

/* ---- Maternal IgG & age of onset ---- */
V.igg=el=>{
 const b=frame(el,{t:'Why the age of onset points to the defect',kind:'Animated',hint:'Tap a defect'});
 const D=[
  {n:'SCID (T cell)',a:[0,6],c:'var(--saf)',x:'Presents in the <b>first 6 months</b> — maternal IgG can\'t replace T cells. Opportunists (PJP, CMV, <i>Candida</i>), FTT, thrush.'},
  {n:'Phagocyte (CGD)',a:[0,24],c:'var(--iod)',x:'<b>Infancy/early childhood</b>: abscesses with catalase-positive organisms.'},
  {n:'B cell (antibody)',a:[6,24],c:'var(--vio)',x:'Protected by <b>maternal IgG until ~6 months</b>; as it wanes and the infant\'s own IgG fails to rise → recurrent sinopulmonary infections with encapsulated bacteria. (CVID can start in adulthood.)'},
  {n:'Complement',a:[0,24],c:'#0f766e',x:'<b>Any age</b> — <i>Neisseria</i> infections and autoimmunity.'}];
 let i=2;
 const draw=()=>{const X=m=>50+m/24*410,Y=v=>150-v/100*120;let g=`<svg viewBox="0 0 480 220" class="vz">`;
  for(let m=0;m<=24;m+=6)g+=`<line x1="${X(m)}" x2="${X(m)}" y1="30" y2="150" stroke="var(--line)"/>`+T(X(m),166,m+' mo',{a:'middle',s:11,c:'var(--mute)'});
  let mat='',inf='',tot='';for(let m=0;m<=24;m+=.25){const mv=100*Math.exp(-m/2.2),iv=Math.min(90,95/(1+Math.exp(-(m-9)/2.4)));mat+=(m?'L':'M')+X(m)+','+Y(mv);inf+=(m?'L':'M')+X(m)+','+Y(iv);tot+=(m?'L':'M')+X(m)+','+Y(Math.min(100,mv+iv));}
  g+=`<path d="${tot}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="3 3" class="draw"/><path d="${mat}" fill="none" stroke="var(--saf)" stroke-width="3" class="draw"/><path d="${inf}" fill="none" stroke="var(--vio)" stroke-width="3" class="draw"/>`;
  g+=T(X(1.6),Y(78),'maternal IgG',{s:12,w:700,c:'var(--saf)'})+T(X(14),Y(92),'infant\'s own IgG',{s:12,w:700,c:'var(--vio)'})+T(X(6.6),Y(44),'trough ~3–6 mo',{s:11,w:700,c:'var(--ink)',h:1})+`<line x1="${X(6.5)}" y1="${Y(41)}" x2="${X(5.1)}" y2="${Y(28)}" stroke="var(--mute)"/>`;
  g+=`<rect x="${X(D[i].a[0])}" y="182" width="${X(D[i].a[1])-X(D[i].a[0])}" height="14" rx="7" fill="${D[i].c}" class="tr"/>`+T(X(0),212,D[i].n+' — typical onset',{s:11,c:'var(--ink)',w:700});
  g+='</svg>';
  b.innerHTML=g+`<div class="pills sm">${D.map((d,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${d.n}</button>`).join('')}</div><div class="vinfo">${D[i].x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- HIV natural history ---- */
V.hiv=el=>{
 const b=frame(el,{t:'Natural history of HIV',kind:'Animated',hint:'Toggle ART'});
 let art=false;
 const draw=()=>{const X=t=>50+t*410,Yc=v=>160-v/1200*130,Yv=v=>160-v/7*130;
  // t in 0..1 : 0-.12 acute (weeks), .12-.8 latency (~8 y), .8-1 AIDS
  let cd='',vl='';for(let k=0;k<=200;k++){const t=k/200;let c,v;
   if(t<.12){c=1000-500*Math.sin(t/.12*Math.PI*.6);v=6.5*Math.sin(Math.min(1,t/.06)*Math.PI/2)-(t>.06?2.2*(t-.06)/.06:0);}
   else if(t<.8){c=760-480*(t-.12)/.68;v=4.3+0.4*(t-.12)/.68;}
   else{c=280-200*(t-.8)/.2;v=4.7+2*(t-.8)/.2;}
   if(art&&t>.3){const r=Math.min(1,(t-.3)/.08);c=c*(1-r)+(Math.min(900,600+500*(t-.3)))*r;v=v*(1-r)+1.0*r;}
   cd+=(k?'L':'M')+X(t)+','+Yc(c);vl+=(k?'L':'M')+X(t)+','+Yv(v);}
  let g=`<svg viewBox="0 0 480 220" class="vz"><rect x="${X(0)}" y="30" width="${X(.12)-X(0)}" height="130" fill="var(--saf-bg)"/><rect x="${X(.8)}" y="30" width="${X(1)-X(.8)}" height="130" fill="var(--bad-bg)" opacity="${art?.3:1}"/>`;
  g+=`<line x1="50" x2="460" y1="${Yc(200)}" y2="${Yc(200)}" stroke="var(--bad)" stroke-dasharray="4 3"/>`+T(456,Yc(200)-4,'CD4 200',{a:'end',s:10,c:'var(--bad)'});
  g+=`<path d="${cd}" fill="none" stroke="#2f6fdc" stroke-width="3" class="draw"/><path d="${vl}" fill="none" stroke="var(--saf)" stroke-width="3" class="draw"/>`;
  g+=T(X(.06),24,'Acute',{a:'middle',s:11,w:800,c:'var(--saf)'})+T(X(.46),24,'Clinical latency (median ~8 y)',{a:'middle',s:11,w:800,c:'var(--ink)'})+T(X(.9),24,art?'(prevented)':'AIDS',{a:'middle',s:11,w:800,c:'var(--bad)'});
  g+=T(X(0),176,'weeks',{s:10,c:'var(--mute)'})+T(X(.46),176,'years',{a:'middle',s:10,c:'var(--mute)'});
  g+=`<g transform="translate(60,198)"><line x2="20" stroke="#2f6fdc" stroke-width="3"/>${T(24,4,'CD4 count',{s:11,c:'var(--mute)'})}<line x1="110" x2="130" stroke="var(--saf)" stroke-width="3"/>${T(134,4,'viral load',{s:11,c:'var(--mute)'})}${art?T(230,4,'ART started → VL suppressed, CD4 recovers',{s:11,w:700,c:'var(--ok)'}):''}</g></svg>`;
  b.innerHTML=pills(['Untreated','With ART'],art?1:0)+g+`<div class="vinfo">${art?'<b>ART</b> (combination of drugs hitting different steps — needed because error-prone RT mutates fast) suppresses viral load and lets CD4 recover. Long-term issues: CVD, diabetes, renal disease, cancer.':'<b>Acute</b>: mono-like illness ~1 month after exposure, VL spike, CD4 dip. <b>Latency</b>: asymptomatic, CD4 slowly falls (~8 y). <b>AIDS</b>: CD4 low → opportunistic infections (<b>PJP</b>), malignancy (<b>Kaposi sarcoma</b>); ~2 y untreated → death.'}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{art=p.dataset.i==='1';draw();});};
 draw();
};

/* ---- Neutropenic fever timeline ---- */
V.neutro=el=>{
 const b=frame(el,{t:'Neutropenic fever: the clock',kind:'Interactive',hint:'Tap a time point'});
 const S=[
  {t:'0 h',n:'Recognise + cultures',x:'Fever + ANC low on chemo = emergency. Vitals, O₂. <b>Blood cultures ≥2 sets (incl. central line)</b>, urine cx, CXR, CBC/diff.'},
  {t:'< 1 h',n:'Empiric IV antibiotics',x:'<b>Pip-tazo, cefepime or meropenem</b> (all antipseudomonal). Don\'t wait for results.'},
  {t:'If…',n:'Add vancomycin',x:'MRSA concern: <b>catheter infection, skin infection, pneumonia, hemodynamic instability</b>.'},
  {t:'48–72 h',n:'Review cultures',x:'Tailor to organism and source; supportive care.'},
  {t:'Day 4–7',n:'Still febrile + neutropenic?',x:'Add <b>empiric antifungal</b>: echinocandin, voriconazole or liposomal amphotericin B (<i>Aspergillus</i>, <i>Candida</i>).'}];
 let i=0;
 const draw=()=>{b.innerHTML=`<div class="ntl">${S.map((s,k)=>`<button class="${k===i?'on':''} ${k<i?'done':''}" data-k="${k}"><em>${s.t}</em><i></i><b>${s.n}</b></button>`).join('')}</div><div class="vinfo">${S[i].x}</div>`;
  b.querySelectorAll('.ntl button').forEach(x=>x.onclick=()=>{i=+x.dataset.k;draw();});};
 draw();
};

/* ---- Rash: primary & secondary lesion morphology ---- */
V.morph=el=>{
 const b=frame(el,{t:'Lesions in cross-section',kind:'Interactive',hint:'Tap a term — feel it before you name it'});
 const L=[
  {n:'Macule',g:'p',x:'<b>Flat</b> colour change, &lt;1 cm (patch if larger). Can\'t feel it.',e:'Freckle, viral exanthem',d:(e)=>`<rect x="150" y="${e}" width="70" height="7" fill="#b5652c" opacity=".55"/>`},
  {n:'Papule',g:'p',x:'<b>Raised, palpable</b>, &lt;1 cm.',e:'Wart, lichen planus',d:e=>`<path d="M160 ${e} q25 -26 50 0z" fill="#e2a08a"/>`},
  {n:'Plaque',g:'p',x:'Raised, <b>&gt;1 cm, flat-topped</b> (broad).',e:'Psoriasis',d:e=>`<path d="M110 ${e} q6 -14 18 -14 h114 q12 0 18 14z" fill="#e59a8e"/><path d="M128 ${e-14}h114" stroke="#f5f2ea" stroke-width="5" stroke-dasharray="6 3"/>`},
  {n:'Nodule',g:'p',x:'Solid, <b>deep</b> into dermis/subcutis.',e:'Dermatofibroma, lipoma',d:e=>`<ellipse cx="185" cy="${e+30}" rx="40" ry="32" fill="#d99a7a"/><path d="M150 ${e} q35 -14 70 0" fill="#e2a08a"/>`},
  {n:'Vesicle',g:'p',x:'<b>Clear fluid</b> blister, &lt;1 cm.',e:'HSV, contact dermatitis',d:e=>`<path d="M165 ${e} q20 -30 40 0z" fill="#dff0fb" stroke="#9cc7e3" stroke-width="2"/>`},
  {n:'Bulla',g:'p',x:'Fluid blister <b>&gt;1 cm</b>.',e:'Bullous pemphigoid, burns',d:e=>`<path d="M125 ${e} q60 -52 120 0z" fill="#dff0fb" stroke="#9cc7e3" stroke-width="2"/>`},
  {n:'Pustule',g:'p',x:'Superficial <b>pus</b>-filled lesion.',e:'Folliculitis, acne',d:e=>`<path d="M165 ${e} q20 -30 40 0z" fill="#f6e7a6" stroke="#d4b54a" stroke-width="2"/>`},
  {n:'Wheal',g:'p',x:'Edematous, itchy, <b>each lasts &lt;24 h</b>.',e:'Urticaria',d:e=>`<path d="M120 ${e} q65 -30 130 0z" fill="#f5c8c8" opacity=".9"/><path d="M120 ${e} q65 -30 130 0" fill="none" stroke="#e58a8a" stroke-width="3" stroke-dasharray="4 4"/>`},
  {n:'Scale',g:'s',x:'Heaped dry stratum corneum.',e:'Psoriasis, seb derm',d:e=>`${[0,1,2,3,4].map(k=>`<path d="M${140+k*18} ${e} l14 -8 l4 8z" fill="#f2efe6" stroke="#c9c2ad"/>`).join('')}`},
  {n:'Crust',g:'s',x:'Dried serum/blood/pus.',e:'Impetigo (honey-coloured)',d:e=>`<path d="M150 ${e} q35 -14 70 0z" fill="#d9a441" stroke="#b07f22"/>`},
  {n:'Erosion',g:'s',x:'<b>Partial epidermal loss</b> → heals <b>without scar</b>.',e:'Ruptured vesicle',d:e=>`<rect x="160" y="${e}" width="50" height="10" fill="#f8d0c8"/>`},
  {n:'Ulcer',g:'s',x:'Loss <b>into the dermis</b> → may <b>scar</b>.',e:'Venous/pressure ulcer',d:e=>`<path d="M150 ${e} L162 ${e+42} H208 L220 ${e}z" fill="#e88a8a"/>`},
  {n:'Lichenification',g:'s',x:'Thickened skin with exaggerated markings from chronic rubbing.',e:'Chronic eczema',d:e=>`<rect x="120" y="${e-8}" width="130" height="10" fill="#c99a82"/>${[0,1,2,3,4,5].map(k=>`<path d="M${126+k*21} ${e-8} l10 10" stroke="#8a5a4a" stroke-width="2"/>`).join('')}`}];
 let i=0;
 const draw=()=>{const l=L[i],ep=60;
  let g=`<svg viewBox="0 0 370 150" class="vz"><rect x="0" y="${ep}" width="370" height="16" fill="#f0c6aa"/>${T(6,ep+12,'epidermis',{s:10,c:'#8a5a4a'})}<rect x="0" y="${ep+16}" width="370" height="48" fill="#f6dccb"/>${T(6,ep+44,'dermis',{s:10,c:'#8a5a4a'})}<rect x="0" y="${ep+64}" width="370" height="26" fill="#fbecc6"/>${T(6,ep+82,'subcutis',{s:10,c:'#9a7a3a'})}`;
  if(l.n==='Erosion'||l.n==='Ulcer'){g+=`<rect x="150" y="${ep}" width="70" height="${l.n==='Ulcer'?44:9}" fill="#f6dccb"/>`;}
  g+=l.d(ep)+'</svg>';
  b.innerHTML=`<div class="mphl">${g}<div><div class="small">Primary</div><div class="pills sm">${L.map((x,k)=>x.g==='p'?`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`:'').join('')}</div><div class="small">Secondary</div><div class="pills sm">${L.map((x,k)=>x.g==='s'?`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`:'').join('')}</div></div></div><div class="vinfo"><b>${l.n}</b> — ${l.x} <span class="small">e.g. ${l.e}</span></div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- Rash configurations ---- */
V.config=el=>{
 const b=frame(el,{t:'Arrangement patterns',kind:'Static'});
 const C=[
  ['Linear','Poison ivy',`${[0,1,2,3,4,5].map(k=>`<circle cx="${14+k*10}" cy="${52-k*7}" r="4"/>`).join('')}`],
  ['Annular','Tinea corporis',`<circle cx="40" cy="34" r="22" fill="none" stroke-width="6"/>`],
  ['Grouped','Herpes simplex',`${[[34,30],[44,28],[40,38],[30,40],[48,38],[38,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#dff0fb" stroke-width="2"/>`).join('')}`],
  ['Zosteriform','Herpes zoster',`<path d="M4 60 Q40 20 76 10" fill="none" stroke-width="16" stroke-opacity=".18"/>${[[12,52],[24,42],[36,34],[50,26],[64,18]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#dff0fb" stroke-width="2"/>`).join('')}`],
  ['Target','Erythema multiforme',`<circle cx="40" cy="34" r="22" fill-opacity=".25"/><circle cx="40" cy="34" r="14" fill="var(--panel)"/><circle cx="40" cy="34" r="7"/>`],
  ['Serpiginous','Larva migrans',`<path d="M8 50 q12 -30 24 0 t24 0 t20 -20" fill="none" stroke-width="5"/>`],
  ['Reticulated','Livedo reticularis',`<path d="M10 20 q15 10 30 0 t30 0 M10 40 q15 10 30 0 t30 0 M20 10 q10 15 0 30 t0 30 M50 10 q10 15 0 30 t0 30" fill="none" stroke-width="3"/>`],
  ['Nummular','Nummular dermatitis',`<circle cx="26" cy="30" r="12"/><circle cx="56" cy="42" r="10"/>`]];
 b.innerHTML=`<div class="cfg">${C.map(([n,e,s])=>`<div><svg viewBox="0 0 80 68" fill="#d35d6e" stroke="#d35d6e">${s}</svg><b>${n}</b><span>${e}</span></div>`).join('')}</div>`;
};
