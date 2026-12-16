---
title: "Practice tests"
description: "Exam-style practice tests for each block, plus a final exam."
---

<section class="hero slim tight" style="--bc:var(--pri)"><div><h1 class="hero-title">Practice tests</h1><p class="hero-lede">No practice tests yet. Principles of Medicine tests show up here as they are added, timed and set out like the exam.</p><p class="hero-actions"><a id="resume" class="btn pri" hidden></a></p></div></section>

<div class="tgrid">
</div>

<script>
(function(){
  const Q = [], ROOT = "../../", KP = "differential-pom-", CQ = "pom/";
  let H = {};
  function hidden(){
    let o = null;
    try { o = JSON.parse(localStorage.getItem("differential-offcontent") || "null"); } catch(e) {}
    H = {};
    for (const x of (o && Array.isArray(o.items) ? o.items : [])) {
      const i = String(x && x.id || "").lastIndexOf("#");
      if (i > 0) (H[x.id.slice(0, i)] = H[x.id.slice(0, i)] || []).push(+x.id.slice(i + 1));
    }
  }
  function stat(q){
    let d = null;
    try { d = JSON.parse(localStorage.getItem("differential-" + q.s) || "null"); } catch(e) {}
    let a = 0, c = 0;
    const h = H[q.s] || [];   // questions hidden as not in course content stay out of every count
    if (d && d.answers) for (const k in d.answers) {
      const r = d.answers[k];
      if (q.x && q.x.indexOf(+k.slice(1)) >= 0) continue;
      if (h.indexOf(+k.slice(1)) >= 0) continue;
      if (r && r.pick !== null && r.pick !== undefined) { a++; if (r.ok) c++; }
    }
    const n = q.n - h.filter(i => !(q.x && q.x.indexOf(i) >= 0)).length;
    return {a: Math.min(a, n), c: c, u: (d && d.updatedAt) || "", n: n};
  }
  function each(sel, fn){ document.querySelectorAll(sel).forEach(fn); }
  function run(){
    hidden();
    const sums = {all: {a: 0, n: 0}}, wk = {};
    let last = null;
    for (const q0 of Q) {
      const s = stat(q0), q = Object.assign({}, q0, {n: s.n});
      sums[q.b] = sums[q.b] || {a: 0, n: 0, c: 0};
      sums[q.b].a += s.a; sums[q.b].n += q.n; sums[q.b].c += s.c; sums.all.a += s.a; sums.all.n += q.n; sums.all.c = (sums.all.c || 0) + s.c;
      if (q.w) { const w = wk[q.w] = wk[q.w] || {a: 0, c: 0, n: 0}; w.a += s.a; w.c += s.c; w.n += q.n; }
      if (q.k === "test" && s.a && s.a < q.n && (!last || s.u > last.u)) last = {q: q, u: s.u};
      each('[data-wk="' + q.s + '"]', el => { el.style.setProperty("--p", s.a / q.n); el.classList.toggle("done", s.a >= q.n); });
      const row = document.querySelector('[data-quiz="' + q.s + '"]');
      if (!row) continue;
      q.href = row.getAttribute("href");
      row.querySelector(".pg-txt").textContent = !s.a ? q.n + " questions"
        : s.a < q.n ? s.a + " of " + q.n + " answered"
        : s.c + " of " + q.n + " correct";
      row.querySelector(".pg-bar i").style.width = (100 * s.a / q.n) + "%";
      row.querySelector(".set-go").textContent = !s.a ? "Start" : s.a < q.n ? "Continue" : "Review";
      row.classList.toggle("done", s.a >= q.n);
    }
    for (const w in wk) {
      const v = wk[w];
      each('[data-wkn="' + w + '"]', el => { el.style.setProperty("--p", v.a / v.n); el.classList.toggle("done", v.a >= v.n); });
      each('[data-week="' + w + '"]', row => {
        row.querySelector(".pg-txt").textContent = !v.a ? v.n + " questions" : v.a + " of " + v.n + " answered, " + v.c + " correct";
        row.querySelector(".pg-bar i").style.width = (100 * v.a / v.n) + "%";
        row.querySelector(".set-go").textContent = !v.a ? "Practice" : v.a < v.n ? "Keep going" : "Practice again";
        row.classList.toggle("done", v.a >= v.n);
      });
    }
    let ses = null;
    try { ses = JSON.parse(localStorage.getItem(KP + "bank-session") || "null"); } catch(e) {}
    if (document.body.dataset.slug === CQ + "index" && ses && !ses.done && Array.isArray(ses.ids) && (!last || String(ses.u || ses.at) > last.u)) {
      const n = Object.keys(ses.picks || {}).filter(k => ses.picks[k] !== null).length;
      last = {q: {t: "question bank session (" + n + " of " + ses.ids.length + ")", h: CQ + "question-bank/#resume", b: ""}, u: ses.u};
    }
    for (const k in sums) {
      const v = sums[k];
      each('[data-sum="' + k + '"]', el => { el.textContent = v.a ? v.a.toLocaleString() + " of " + v.n.toLocaleString() + " questions answered" + (k === "all" ? ", " + Math.round(100 * (v.c || 0) / v.a) + "% right" : "") : v.n.toLocaleString() + " questions, none answered yet"; });
      each('[data-sum-bar="' + k + '"]', el => { el.style.width = (v.n ? 100 * v.a / v.n : 0) + "%"; });
    }
    each("[data-ring]", el => { const v = sums[el.dataset.ring] || {a: 0, n: 0}, f = v.n ? Math.max(v.a / v.n, v.a ? 0.01 : 0) : 0; el.setAttribute("stroke-dasharray", (f * el.dataset.len) + " 999"); el.style.opacity = f ? 1 : 0; });
    // A start never rounds down to 0%: 3 of 1,285 shows "<1%".
    each("[data-pct]", el => { const v = sums[el.dataset.pct] || {a: 0, n: 0}, p = v.n ? 100 * v.a / v.n : 0; el.textContent = !v.a ? "0%" : p < 1 ? "<1%" : p > 99 && v.a < v.n ? ">99%" : Math.round(p) + "%"; });
    const el = document.getElementById("resume");
    if (el && last) { el.hidden = false; el.textContent = "Continue " + last.q.t; el.setAttribute("href", (last.q.href || (ROOT + last.q.h))); if (last.q.b) el.dataset.b = last.q.b; const st = document.getElementById("start"); if (st) st.hidden = true; }
  }
  run();
  window.addEventListener("storage", run);
  window.addEventListener("pageshow", run);
})();
</script>
