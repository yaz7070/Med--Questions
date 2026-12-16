/* ---------- deeper explanations (xp) ----------
   Source: scripts/quiz/xp.js. build.py pastes it into bank.html and flagged.html.
   Some questions carry a longer teaching explanation in their JSON, field "xp":
     how:  {t:[lines], out}            How it works: the mechanism behind the answer
     flow: {h, s:["step :: note"], out} a step diagram drawn under How it works
     near: [option indexes]            the close calls. Their notes stay open, the rest fold away
     more: [{h, t:[lines], out}]       Good to know: linked concepts, folded
   Lines starting "- " are bullets, lines starting "|" are table rows (first row is the header).
   out:1 marks a part that goes beyond Nicole's Notes, shown with a "Beyond course notes" tag.
   build.py writes every set's xp to xp/<slug>.json, and pages load a set's file only when they need it. */
const XP = {}, xpAsk = {}, xpOpen = {};
function xpLoad(slug, done){
  if(XP[slug]) { if(done) done(); return; }
  (xpAsk[slug] = xpAsk[slug] || []).push(done || (()=>{}));
  if(xpAsk[slug].length > 1) return;
  fetch("xp/"+slug+".json", {cache:"no-cache"}).then(r=>r.ok ? r.json() : {}).then(d=>{
    XP[slug] = d || {}; const fs = xpAsk[slug]; delete xpAsk[slug]; fs.forEach(f=>f());
  }).catch(()=>{ delete xpAsk[slug]; });
}
function xpOf(slug, n){ const d = XP[slug]; return d ? d[n] || null : null; }
function xpTag(s){ return s && s.out ? ` <span class="xo">Beyond course notes</span>` : ""; }
function xpBody(lines){
  const out = []; let ul = [], tab = [];
  const flushUl = () => { if(ul.length) out.push(`<ul>${ul.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`); ul = []; };
  const flushTab = () => { if(tab.length) out.push(tab.length > 1 ? labTable(tab) : `<p>${esc(tab[0])}</p>`); tab = []; };
  (lines || []).forEach(l=>{
    if(/^\s*\|/.test(l)){ flushUl(); tab.push(l); }
    else if(/^- /.test(l)){ flushTab(); ul.push(l.slice(2)); }
    else { flushUl(); flushTab(); out.push(`<p>${esc(l)}</p>`); }
  });
  flushUl(); flushTab();
  return out.join("");
}
function xpFlow(f){
  if(!f || !f.s || !f.s.length) return "";
  return `<figure class="xflow">${f.h ? `<figcaption>${esc(f.h)}${xpTag(f)}</figcaption>` : ""}<ol>${f.s.map(st=>{
    const i = st.indexOf(" :: "), a = i < 0 ? st : st.slice(0, i), b = i < 0 ? "" : st.slice(i + 4);
    return `<li><span>${esc(a)}</span>${b ? `<small>${esc(b)}</small>` : ""}</li>`; }).join("")}</ol></figure>`;
}
function xpFold(id, kind, label, inner){
  const k = id + ":" + kind;
  return `<details class="xfold" data-xk="${esc(k)}"${xpOpen[k] ? " open" : ""}><summary>${label}</summary><div class="xin">${inner}</div></details>`;
}
/* Wire the folds after a redraw, so each one stays open or shut as you left it while the page is open. */
function xpWire(root){ (root || document).querySelectorAll("details.xfold").forEach(d=>{ d.ontoggle = () => { xpOpen[d.dataset.xk] = d.open; }; }); }
/* The whole explanation for one question: e (the classic lines), x (its xp), picks (options chosen, to keep
   a wrong pick in view) and key (the right options). */
function xpHtml(id, e, x, picks, key){
  const ls = String(e || "").split("\n").filter(l=>l.trim());
  const isCore = l => /^Core concept:/i.test(l), isWhy = l => /^Correct:/.test(l) || /^[A-K] is correct\b/.test(l);
  const altK = l => { const m = /^([A-K]):/.exec(l); return m ? "ABCDEFGHIJK".indexOf(m[1]) : -1; };
  const near = new Set((x.near || []).concat((picks || []).filter(i => !key.includes(i))));
  const core = ls.filter(isCore), why = ls.filter(isWhy);
  const alts = ls.filter(l => !isCore(l) && !isWhy(l) && altK(l) >= 0);
  const rest = ls.filter(l => !isCore(l) && !isWhy(l) && altK(l) < 0);
  const close = alts.filter(l => near.has(altK(l))), other = alts.filter(l => !near.has(altK(l)));
  let h = core.concat(why).map(fmtLine).join("");
  const how = x.how || {};
  if((how.t && how.t.length) || x.flow)
    h += `<section class="xhow"><h4 class="xh">How it works${xpTag(how)}</h4>${xpBody(how.t)}${xpFlow(x.flow)}</section>`;
  if(close.length) h += `<h4 class="xh">${close.length > 1 ? "Close calls" : "Close call"}</h4>` + close.map(fmtLine).join("");
  h += rest.map(fmtLine).join("");
  if(other.length) h += xpFold(id, "alt", `Other options <span class="xn">${other.map(l=>"ABCDEFGHIJK"[altK(l)]).join(", ")}</span>`, other.map(fmtLine).join(""));
  const more = (x.more || []).filter(s => s && (s.t || []).length);
  if(more.length) h += xpFold(id, "more", `Good to know <span class="xn">${more.map(s=>esc(s.h || "")).filter(Boolean).join(" · ")}</span>`,
    more.map(s => `<section class="xsec">${s.h ? `<h5>${esc(s.h)}${xpTag(s)}</h5>` : ""}${xpBody(s.t)}</section>`).join(""));
  return h;
}
