"""Regenerate the home page, block pages and quiz or flowchart wrapper pages for Nexus.

Run from the repo root: python3 scripts/site_pages.py
Reads ITEMS from scripts/items.py. Raw HTML lives in quartz/static/pages/<slug>.html.

Site map: Home lists the four blocks with progress. The Question bank page (/question-bank/)
embeds static/pages/bank.html, where every weekly question sits in one pool you filter by
block, week and source. The Practice tests page lists every practice test. Each block page
lists its weeks (links into the bank), practice tests, flowcharts, notes and summaries.
Each practice test, flowchart, note and summary has one wrapper page that embeds it.
The old weekly bank pages forward to the bank with their week ticked.
The Progress page (/progress/) embeds static/pages/progress.html: streak, accuracy and every session.
"""
import html, json, pathlib, re, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from items import ITEMS as ALL_ITEMS  # noqa: E402
from catalog import COURSES, course_of, week_block  # noqa: E402

C = ROOT / "content"
SITE = json.loads((ROOT / "scripts" / "site.json").read_text())
CUR = "fom"   # the course build_course is writing; href() uses it
QDATA = ROOT / "scripts" / "quiz" / "data"
e = html.escape

FOLDER = {"quiz": "question-bank", "test": "practice-tests", "flow": "flowcharts", "summary": "summaries", "notes": "lecture-notes"}
SECTIONS = [("quiz", "Question bank"), ("test", "Practice tests"), ("flow", "Flowcharts"), ("notes", "Lecture notes"), ("summary", "Summaries"), ("download", "Downloads")]
# Downloads are files in quartz/static/downloads/<slug>. The row links straight to the file.
# Summary pages are hand-written HTML in quartz/static/pages/<slug>.html, embedded like a flowchart.


def fm(title, extra=""):
    return f'---\ntitle: "{title}"\n{extra}---\n\n'


def week_key(slug):
    m = re.search(r"week-(\d+)", slug)
    return int(m.group(1)) if m else 0


def href(b, kind, slug=""):
    if kind == "download":
        return f"/static/downloads/{slug}"
    if kind == "quiz":  # weekly banks live in the central question bank now
        return f"/{CUR}/question-bank/#w{week_key(slug)}"
    if kind == "test":  # practice tests and the exam run in the question bank too
        return f"/{CUR}/question-bank/#t-{slug}"
    return f"/{CUR}/block-{b}/{FOLDER[kind]}/{slug}"


def qcount(slug):
    f = QDATA / f"{slug}.json"
    return live(json.loads(f.read_text()))[0] if f.exists() else 0


def live(d):
    """Count of questions still in use, and the numbers of those marked "gone" (they keep their slot)."""
    gone = [n for n, q in enumerate(d["questions"], 1) if q.get("gone")]
    return len(d["questions"]) - len(gone), gone


def gone(slug):
    f = QDATA / f"{slug}.json"
    return live(json.loads(f.read_text()))[1] if f.exists() else []


def short_name(b, kind, slug, title):
    """Row label inside a block page. The block and section already say the rest."""
    if kind == "quiz":
        return f"Week {week_key(slug)}"
    return re.sub(rf"^Block {b} ", "", title)


def topics(kind, blurb):
    """Blurb without the question count or a repeated week label."""
    t = re.sub(r"^\d+ questions[.:]?\s*", "", blurb)
    t = re.sub(r"^Week \d+, ", "", t)
    m = re.match(r"across (Weeks \d+ to \d+)\.", t)
    if m:
        return f"Mixed questions from {m.group(1)}, exam style."
    return t[:1].upper() + t[1:]


def is_exam(slug):
    """The summative practice exam covers all 15 weeks. It sits apart from every block's tests and totals."""
    return "exam" in slug


def build_course(course):
    """Write one course's pages under content/<course>/: its home, block pages and wrappers, and its
    Question bank, Practice tests, Flowcharts, Progress, Flagged and Wrong answers tabs."""
    global CUR
    CUR = course
    CO = COURSES[course]
    BLOCKS, WEEKS = CO["blocks"], CO["weeks"]
    ITEMS = [it for it in ALL_ITEMS if course_of(it[1]) == course]
    FOM = C / course          # this course's folder (the name dates from when Foundations was the only course)
    P = f"/{course}"          # this course's address
    PX = "" if course == "fom" else course + "-"   # its embedded pages: bank.html, pom-bank.html
    ELENTRA = [f for f in sorted((QDATA / "elentra").glob("*.json")) if course_of(f.stem) == course]
    ALLW = f"Weeks {min(WEEKS)} to {max(WEEKS)}" if WEEKS else "Every week"

    by = {}
    EXAMS = []
    for b, slug, title, aid, _unused, kind, blurb in ITEMS:
        if kind == "test" and is_exam(slug):
            EXAMS.append((slug, title, blurb))
            continue
        by.setdefault((b, kind), []).append((slug, title, blurb))
    def item_week(x):
        """Week number from the slug (quizzes) or from the blurb (flowcharts: "Week 12: ...")."""
        m = re.search(r"[Ww]eek (\d+)", x[2])
        return week_key(x[0]) or (int(m.group(1)) if m else 0)


    for k in by:
        by[k].sort(key=lambda x: (item_week(x), x[0]))

    def bank_href(w=None, b=None):
        return P + "/question-bank/" + (f"#w{w}" if w else f"#b{b}" if b else "")


    # Every scored set, for the progress script. k "bank" sets feed the question bank (by week w),
    # k "test" sets are practice tests.
    QUIZZES = []
    for b in BLOCKS:
        for slug, title, blurb in by.get((b, "quiz"), []):
            QUIZZES.append({"s": slug, "n": qcount(slug), "x": gone(slug), "b": b, "w": week_key(slug), "k": "bank", "src": "nexus", "t": title})
        for slug, title, blurb in by.get((b, "test"), []):
            QUIZZES.append({"s": slug, "n": qcount(slug), "x": gone(slug), "b": b, "k": "test", "t": title, "h": href(b, "test", slug).lstrip("/")})
    # The exam counts toward overall progress only (block 0), never a block's.
    for slug, title, blurb in EXAMS:
        QUIZZES.append({"s": slug, "n": qcount(slug), "x": gone(slug), "b": 0, "k": "test", "t": title, "h": href(4, "test", slug).lstrip("/")})
    # Elentra quizzes and readiness assessments (scripts/quiz/data/elentra/) join the bank by week.
    for f in ELENTRA:
        d = json.loads(f.read_text())
        w = int(d["week"])
        QUIZZES.append({"s": f.stem, "n": live(d)[0], "x": live(d)[1], "b": int(d.get("block", week_block(course, w))), "w": w, "k": "bank", "src": "elentra", "t": d["title"]})
    for q in QUIZZES:  # "x" lists the numbers of questions marked gone, so their old answers stop counting
        if not q["x"]:
            del q["x"]


    def week_stems(w):
        """Question stems of one week, Nexus and Elentra, for the search index."""
        out = []
        for f in [QDATA / f"{s}.json" for b_, s, *_r in ITEMS if _r[3] == "quiz" and week_key(s) == w] + ELENTRA:
            d = json.loads(f.read_text())
            if f.parent.name == "elentra" and int(d["week"]) != w:
                continue
            out += [re.sub(r"\s+", " ", re.sub(r"\s*\|\s*", " ", q["p"])).strip() for q in d["questions"] if not q.get("gone")]
        return out


    def week_n(w, src=None):
        return sum(x["n"] for x in QUIZZES if x["k"] == "bank" and x.get("w") == w and (src is None or x["src"] == src))


    BANK_N = sum(x["n"] for x in QUIZZES if x["k"] == "bank")
    TEST_N = sum(x["n"] for x in QUIZZES if x["k"] == "test" and x["b"])
    EXAM_N = sum(x["n"] for x in QUIZZES if x["k"] == "test" and not x["b"])

    # Progress script. Reads what each quiz saved in this browser ("differential-<slug>")
    # and fills rows, block totals and the Continue link. Keep it free of blank lines.
    PROG_JS = """<script>
(function(){
  const Q = __Q__, ROOT = __ROOT__, KP = __KP__, CQ = __CQ__;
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
"""


    def prog_js(block=None, root="./", kind=None):
        """root: path from the page to the site root, for links the script builds."""
        q = [x for x in QUIZZES if (block is None or x["b"] == block) and (kind is None or x["k"] == kind)]
        return (PROG_JS.replace("__Q__", json.dumps(q)).replace("__ROOT__", json.dumps(root))
                .replace("__KP__", json.dumps("differential-" + PX)).replace("__CQ__", json.dumps(course + "/")))


    def moved(label, target, title="Moved", extra=""):
        """A stub for an address that used to be a page. It forwards to where the content now lives."""
        return (fm(title, extra)
                + f'<p class="moved">This page moved. <a href="{target}">Go to {label}</a>.</p>\n\n'
                + '<script>(function(){var a=document.querySelector(".moved a");if(a)location.replace(a.href);})();</script>\n')


    # ---------- clear generated pages that no longer exist ----------
    FOM.mkdir(parents=True, exist_ok=True)
    for old in ("question-bank", "practice-tests", "flowcharts", "progress", "flagged", "wrong-answers"):
        shutil.rmtree(FOM / old, ignore_errors=True)
    (FOM / "index.md").unlink(missing_ok=True)
    for b in BLOCKS:
        for folder in FOLDER.values():
            d = FOM / f"block-{b}" / folder
            if d.exists():
                for f in d.glob("*.md"):
                    f.unlink()

    KICKER = {"quiz": "Question bank", "test": "Practice test", "flow": "Flowchart", "notes": "Lecture notes",
              "summary": "Summary", "download": "Download"}
    GO = {"flow": "Open map", "notes": "Read notes", "summary": "Read summary", "download": "Download"}
    LEDE = {
        "quiz": "Each week opens the question bank with that week ticked. Add more weeks or sources there.",
        "test": "Mixed questions from every week of the block, set out like the exam. Each one opens in the question bank in Test mode, timed at 90 seconds a question. Switch to Tutor mode to see answers as you go.",
        "flow": "One-page workup maps. Start at the top and follow the findings down to the answer.",
        "notes": "Notes on the block's lectures. Read them before or after you try the questions.",
        "summary": "Key points from the block's ISGL sessions on one page.",
        "download": "Files to save to your device. Open an .apkg file in the Anki app to import the deck.",
    }


    def icon(kind):
        """Small line icon for each kind of item."""
        p = {
            "quiz": '<path d="M4 6h10M4 12h10M4 18h10"/><path d="M17 5.5l1.5 1.5 3-3M17 11.5l1.5 1.5 3-3"/>',
            "test": '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
            "flow": '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
            "notes": '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7M8 11h7"/>',
            "summary": '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
            "download": '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
        }[kind]
        return (f'<svg class="ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" '
                f'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>')



    def page_text(path):
        """Visible words of an HTML page, for the search index."""
        s = path.read_text()
        s = re.sub(r"(?is)<(script|style|head)\b.*?</\1>", " ", s)
        s = re.sub(r"(?s)<!-- nexus-map-tools -->.*?<!-- /nexus-map-tools -->", " ", s)
        s = re.sub(r"(?s)<!--.*?-->", " ", s)
        s = re.sub(r"<[^>]+>", " ", s)
        return re.sub(r"\s+", " ", html.unescape(s)).strip()


    # Full screen and Print for the flowchart bar. Full screen falls back to a new tab where a phone
    # cannot put a frame full screen.
    TOOLS_JS = ('<script>(function(){var f=document.querySelector("iframe.embed-page");if(!f)return;'
                'document.querySelectorAll(".embed-bar [data-fs]").forEach(function(b){b.onclick=function(){'
                'var r=f.requestFullscreen||f.webkitRequestFullscreen;if(r){try{var p=r.call(f);if(p&&p.catch)p.catch(function(){open(f.src,"_blank");});return;}catch(e){}}open(f.src,"_blank");};});'
                'document.querySelectorAll(".embed-bar [data-print]").forEach(function(b){b.onclick=function(){'
                'try{f.contentWindow.focus();f.contentWindow.print();}catch(e){f.contentWindow.postMessage("nexus-print",location.origin);}};});'
                '})();</script>\n')


    # ---------- wrapper pages: one slim line, then the quiz or flowchart ----------
    SECTION = dict(SECTIONS)
    for b, slug, title, aid, _unused, kind, blurb in ITEMS:
        if kind == "download":
            continue
        folder = FOM / f"block-{b}" / FOLDER[kind]
        folder.mkdir(parents=True, exist_ok=True)
        if kind == "quiz":
            # The weekly bank page is now a week in the central bank. Old links and flags forward there.
            # Its hidden text holds every question stem of the week, so the site search finds a topic
            # ("hypertension") and opens the bank with that week ticked.
            w = week_key(slug)
            (folder / f"{slug}.md").write_text(
                moved(f"Week {w} in the question bank", href(b, kind, slug), f"Week {w} questions: {WEEKS.get(w, '')}",
                      f'description: "Every Week {w} question in the bank: {WEEKS.get(w, "")}."\n')
                + f'\n<div class="search-text" hidden>{e(" ".join(week_stems(w)))}</div>\n')
            continue
        if kind == "test":
            # Practice tests open in the question bank, where Tutor and Test mode live. Old links forward there.
            (folder / f"{slug}.md").write_text(moved(f"{title} in the question bank", href(b, kind, slug)))
            continue
        tag = {"quiz": "quiz", "test": "practice-test", "flow": "flowchart", "summary": "summary", "notes": "lecture-note"}[kind]
        # What this is, and its neighbours in the same section of the block page.
        sibs = by.get((b, kind), [])
        i = next(j for j, x in enumerate(sibs) if x[0] == slug)
        what = KICKER[kind] + (f" &middot; {qcount(slug)} questions" if kind in ("quiz", "test") else "")
        nav = ""
        if len(sibs) > 1:
            def sib(j, rel, arrow):
                if not 0 <= j < len(sibs):
                    return f'<span class="sib off" aria-hidden="true">{arrow}</span>'
                s_, t_, _b = sibs[j]
                nm = short_name(b, kind, s_, t_)
                lab = "Previous" if rel == "prev" else "Next"
                inner = f"{arrow}<span class=\"sib-t\">{e(nm)}</span>" if rel == "prev" else f"<span class=\"sib-t\">{e(nm)}</span>{arrow}"
                return f'<a class="sib {rel}" href="{href(b, kind, s_)}" rel="{rel}" title="{lab}: {e(nm)}" aria-label="{lab}: {e(nm)}">{inner}</a>'
            nav = (f'<span class="sibs">{sib(i - 1, "prev", "&lsaquo;")}'
                   f'<span class="pos">{i + 1} of {len(sibs)}</span>{sib(i + 1, "next", "&rsaquo;")}</span>')
        back = (f'<a class="back" href="{P}/practice-tests/#block-{b}" title="Back to all practice tests">&lsaquo; Practice tests</a>' if kind == "test" else
                f'<a class="back" href="{P}/flowcharts/#block-{b}" title="Back to all flowcharts">&lsaquo; Flowcharts</a>' if kind == "flow" else
                f'<a class="back" href="{P}/block-{b}/#{kind}" title="Back to Block {b}: {e(SECTION[kind])}">'
                f'&lsaquo; Block {b}<span class="back-sec"> / {e(SECTION[kind])}</span></a>')
        tools = search = ""
        if kind == "flow":
            # Full screen, print and a one-page PDF (scripts/maps/make_pdfs.cjs). The map itself has zoom.
            tools = (f'<span class="tools"><button type="button" class="tool" data-fs title="Fill the screen with the map">Full screen</button>'
                     f'<button type="button" class="tool" data-print title="Print the map, or save it as a PDF">Print</button>'
                     f'<a class="tool" href="/static/downloads/maps/{slug}.pdf" download title="The whole map on one page">PDF</a></span>')
            # The map's own words, hidden, so the site search finds a topic inside the map.
            search = f'<div class="search-text" hidden>{e(page_text(ROOT / "quartz" / "static" / "pages" / f"{slug}.html"))}</div>\n'
        (folder / f"{slug}.md").write_text(
            fm(title, f"tags:\n  - block-{b}\n  - {tag}\ndescription: \"{blurb}\"\n")
            + f'<div class="embed-bar" data-b="{b}">{back}'
            + f'<span class="here-wrap"><span class="kind">{icon(kind)}{what}</span><span class="here">{e(title)}</span></span>'
            + nav + tools
            + f'<a class="full" href="/static/pages/{slug}.html" target="_blank" rel="noopener" title="Open in a new tab without the site bar">Open in new tab</a></div>\n\n'
            + f'<iframe class="embed-page" src="/static/pages/{slug}.html" title="{e(KICKER[kind])}: {e(title)}" allowfullscreen></iframe>\n'
            + (TOOLS_JS if tools else "") + search
        )


    # ---------- Flagged page: flagged questions, embedded like a quiz ----------
    (FOM / "flagged").mkdir(exist_ok=True)
    (FOM / "flagged" / "index.md").write_text(
        fm("Flagged", 'description: "Questions you flagged for review, plus any you reported as not in course content."\n')
        + '<div class="embed-bar"><span class="here-wrap"><span class="kind">Your review list</span><span class="here">Flagged questions</span></span>'
        + '<a class="full" href="/static/pages/' + PX + 'flagged.html" target="_blank" rel="noopener" title="Open in a new tab without the site bar">Open in new tab</a></div>\n\n'
        + '<iframe class="embed-page" src="/static/pages/' + PX + 'flagged.html" title="Flagged"></iframe>\n'
    )
    # Wrong answers: the same page, listing every question whose saved answer is wrong (flagged.html#wrong).
    (FOM / "wrong-answers").mkdir(exist_ok=True)
    (FOM / "wrong-answers" / "index.md").write_text(
        fm("Wrong answers", 'description: "Every question you got wrong the last time you answered it. Redo them until they are right."\n')
        + '<div class="embed-bar"><span class="here-wrap"><span class="kind">Your review list</span><span class="here">Wrong answers</span></span>'
        + '<a class="full" href="/static/pages/' + PX + 'flagged.html#wrong" target="_blank" rel="noopener" title="Open in a new tab without the site bar">Open in new tab</a></div>\n\n'
        + '<iframe class="embed-page" src="/static/pages/' + PX + 'flagged.html#wrong" title="Wrong answers"></iframe>\n'
    )

    # ---------- block pages ----------
    def timed(n):
        """Time at exam pace, 90 seconds a question: "1 h", "3 h 30 min"."""
        m = round(n * 1.5)
        h, m = divmod(m, 60)
        return (f"{h} h" + (f" {m} min" if m else "")) if h else f"{m} min"


    def plural(n, one, many):
        return f"{n} {one if n == 1 else many}"


    def ring(keys, label):
        """Progress ring. One arc per key ("all" or a block number). The progress script fills each arc."""
        if not keys:  # a course with no blocks yet
            return ""
        r, c = 78, 2 * 3.14159265 * 78
        n = len(keys)
        gap = 14 if n > 1 else 0
        seg = c / n - gap
        o = [f'<svg class="ring" viewBox="0 0 190 190" role="img" aria-label="{e(label)}">']
        for i, (k, col) in enumerate(keys):
            rot = -90 + i * 360 / n + (gap / c * 180 if n > 1 else 0)
            t = f'transform="rotate({rot:.2f} 95 95)"'
            o.append(f'<circle class="track" cx="95" cy="95" r="{r}" stroke="{col}" stroke-dasharray="{seg:.2f} 999" {t}/>')
            o.append(f'<circle class="fill" cx="95" cy="95" r="{r}" stroke="{col}" stroke-dasharray="0 999" style="opacity:0" data-ring="{k}" data-len="{seg:.2f}" {t}/>')
        key = keys[0][0] if n == 1 else "all"
        o.append(f'<text class="pct" x="95" y="100" text-anchor="middle" data-pct="{key}">0%</text>'
                 f'<text class="lbl" x="95" y="124" text-anchor="middle">answered</text></svg>')
        return "".join(o)


    def card(b, kind, slug, title, blurb):
        name, desc = short_name(b, kind, slug, title), topics(kind, blurb)
        kick = icon(kind) + KICKER[kind]
        if kind == "quiz":
            kick += f" &middot; {qcount(slug)} questions"
        if kind == "test":  # the count shows once, in the card's progress line
            kick = icon(kind) + (f"Final exam &middot; {ALLW}" if is_exam(slug) else f"Practice test &middot; Block {b}") + f" &middot; {timed(qcount(slug))}"
        if kind in ("flow", "summary", "notes"):
            return (f'<li><a class="card" data-b="{b}" href="{href(b, kind, slug)}"><span class="card-kicker">{kick}</span>'
                    f'<span class="card-title">{e(name)}</span><span class="card-desc">{e(desc)}</span>'
                    f'<span class="card-foot"><span class="set-go">{GO[kind]}</span></span></a></li>')
        if kind == "download":
            return (f'<li><a class="card" data-b="{b}" href="{href(b, kind, slug)}" download><span class="card-kicker">{kick}</span>'
                    f'<span class="card-title">{e(name)}</span><span class="card-desc">{e(blurb)}</span>'
                    f'<span class="card-foot"><span class="set-go">Download</span></span></a></li>')
        n = qcount(slug)
        if kind == "quiz":
            # One card per week. It opens the central bank with that week ticked and adds up every source.
            w = week_key(slug)
            n, el = week_n(w), week_n(w, "elentra")
            kick = icon(kind) + f"Week {w} &middot; {n} questions"
            desc = re.sub(r"^\d+ discrete, \d+ (CBC )?cases\.\s*", "", desc)
            if el:
                desc += f" Includes {el} Elentra questions."
            return (f'<li><a class="card" data-b="{b}" href="{href(b, kind, slug)}" data-week="{w}"><span class="card-kicker">{kick}</span>'
                    f'<span class="card-title">{e(WEEKS.get(w, name))}</span><span class="card-desc">{e(desc)}</span>'
                    f'<span class="card-foot"><span class="set-pg"><span class="pg-bar" aria-hidden="true"><i></i></span><span class="pg-txt">{n} questions</span></span>'
                    f'<span class="set-go">Practice</span></span></a></li>')
        return (f'<li><a class="card" data-b="{b}" href="{href(b, kind, slug)}" data-quiz="{slug}"><span class="card-kicker">{kick}</span>'
                f'<span class="card-title">{e(name)}</span><span class="card-desc">{e(desc)}</span>'
                f'<span class="card-foot"><span class="set-pg"><span class="pg-bar" aria-hidden="true"><i></i></span><span class="pg-txt">{n} questions</span></span>'
                f'<span class="set-go">Start</span></span></a></li>')


    for b, (name, wk, about) in BLOCKS.items():
        d = FOM / f"block-{b}"
        d.mkdir(parents=True, exist_ok=True)
        has_sets = any(by.get((b, k)) for k in ("quiz", "test"))
        groups = [(k, label, by.get((b, k))) for k, label in SECTIONS if by.get((b, k))]
        first = next((x for k in ("quiz", "test") for x in by.get((b, k), [])[:1]), None)
        first_kind = next((k for k in ("quiz", "test") if by.get((b, k))), None)
        acts = '<a id="resume" class="btn pri" hidden></a>'
        if by.get((b, "quiz")):
            acts += f'<a id="start" class="btn pri" href="{bank_href(b=b)}">Practice Block {b} questions</a>'
        elif first:
            acts += f'<a id="start" class="btn pri" href="{href(b, first_kind, first[0])}">Start {e(short_name(b, first_kind, first[0], first[1]))}</a>'
        elif groups:
            k0, _l, it0 = groups[0]
            acts += f'<a id="start" class="btn pri" href="{href(b, k0, it0[0][0])}">Open {e(short_name(b, k0, it0[0][0], it0[0][1]))}</a>'
        if groups:
            total = sum(len(x[2]) for x in groups)
            acts += f'<a class="btn" href="#{groups[0][0]}">See all {total} items</a>'
        body = (f'<section class="hero" data-b="{b}"><div>'
                f'<p class="crumb"><a class="crumb-link" href="{P}/">Nexus</a><span class="sep">/</span>{e(CO["name"])} &middot; {wk}</p>'
                f'<h1 class="hero-title">Block {b}: {e(name)}</h1>'
                f'<p class="hero-lede">{e(about)}</p>'
                f'<p class="hero-actions">{acts}</p>')
        if has_sets:
            body += (f'<p class="progress-line"><span class="pg-bar wide" aria-hidden="true"><i data-sum-bar="{b}"></i></span>'
                     f'<span data-sum="{b}"></span></p>')
        body += "</div>"
        if has_sets:
            body += ring([(str(b), f"var(--b{b})")], f"Block {b} progress")
        body += "</section>\n\n"
        if len(groups) > 1:
            body += ('<nav class="jump" aria-label="Sections on this page">' + "".join(
                f'<a class="chip" href="#{k}">{icon(k)}{label}<span class="n">{len(items)}</span></a>' for k, label, items in groups) + "</nav>\n\n")
        for k, label, items in groups:
            body += (f'<section class="group" id="{k}"><h2 class="section-title">{label}<span class="n">{len(items)}</span></h2>\n'
                     f'<p class="section-lede">{LEDE[k]}</p>\n'
                     f'<ul class="cards{"" if k in ("quiz", "test") else " compact"}">\n' + "\n".join(card(b, k, s_, t, bl) for s_, t, bl in items) + "\n</ul></section>\n\n")
        if not groups:
            body += '<p class="empty-note">Nothing here yet. Question banks and flowcharts for this block are on the way.</p>\n'
        pager = []
        for nb, cls, arrow in ((b - 1, "prev", "&lsaquo;"), (b + 1, "next", "&rsaquo;")):
            if nb in BLOCKS:
                k = f"{arrow} Block {nb}" if cls == "prev" else f"Block {nb} {arrow}"
                pager.append(f'<a class="bp {cls}" data-b="{nb}" href="{P}/block-{nb}/" rel="{cls}">'
                             f'<span class="bp-k">{k}</span><span class="bp-t">{e(BLOCKS[nb][0])}</span></a>')
            else:
                pager.append(f'<span class="bp {cls} off"></span>')
        body += '<nav class="block-pager" aria-label="Other blocks">' + "".join(pager) + "</nav>\n\n"
        if has_sets:
            body += prog_js(b, "../../")
        (d / "index.md").write_text(fm(f"Block {b}: {name}", f"tags:\n  - block-{b}\ndescription: \"{wk}. {about}\"\n") + body)
        # Old folder addresses (block-N/question-bank/ and so on) forward to the block page.
        for folder in FOLDER.values():
            if (d / folder).exists():
                (d / folder / "index.md").write_text(moved(f"Block {b}", f"{P}/block-{b}/"))
    # ---------- Progress page: streak, accuracy, blocks and every session, worked out in the browser ----------
    (FOM / "progress").mkdir(exist_ok=True)
    (FOM / "progress" / "index.md").write_text(
        fm("Progress", 'description: "Your streak, accuracy by week, blocks and every session you started."\n')
        + '<iframe class="embed-page bank" src="/static/pages/' + PX + 'progress.html" title="Progress"></iframe>\n'
    )

    # ---------- Question bank page: the bank fills the page ----------
    (FOM / "question-bank").mkdir(exist_ok=True)
    (FOM / "question-bank" / "index.md").write_text(
        fm("Question bank", f'description: "Every Nexus and Elentra question in one bank. Filter by block, week and source."\n')
        + '<iframe class="embed-page bank" src="/static/pages/' + PX + 'bank.html" title="Question bank"></iframe>\n\n'
        # A link like /question-bank/#w9 (one week), #b3 (one block), #resume, #s-<id> (one session)
        # or #quick (20 mixed questions) passes on to the bank.
        + '<script>(function(){var f=document.querySelector("iframe.embed-page");function go(){if(f&&location.hash)f.src=f.getAttribute("src").split("#")[0]+location.hash;}go();addEventListener("hashchange",go);})();</script>\n'
    )

    # ---------- Practice tests page: every test on one screen ----------
    # One column per block, one slim row per test, so the whole list fits without scrolling.
    def short_desc(slug, blurb):
        """"16 discrete, 24 cases" from a test blurb. The block and time show elsewhere in the row."""
        if is_exam(slug):
            return f"All {len(WEEKS)} weeks, summative style"
        t = re.sub(r"^\d+ questions[.:]?\s*", "", blurb)
        t = re.sub(r"^[Aa]cross Weeks \d+ to \d+[:.]?\s*", "", t)
        t = t.split(". ")[0].rstrip(".")
        return t[:1].upper() + t[1:]


    def trow(b, slug, title, blurb):
        n = qcount(slug)
        return (f'<li><a class="trow" data-b="{b}" href="{href(b, "test", slug)}" data-quiz="{slug}">'
                f'<span class="tr-t"><b>{e(short_name(b, "test", slug, title))}</b><small>{e(short_desc(slug, blurb))} &middot; {timed(n)}</small>'
                f'<span class="tr-p"><span class="pg-bar" aria-hidden="true"><i></i></span><span class="pg-txt">{n} questions</span></span></span>'
                f'<span class="set-go">Start</span></a></li>')


    def tcol(b, cid, head, sub, rows, empty=""):
        return (f'<section class="tcol" id="{cid}"' + (f' data-b="{b}"' if b else "") + '>'
                f'<h2 class="tcol-h"><span class="dot" aria-hidden="true"></span><span>{head}<small>{sub}</small></span></h2>'
                + (f'<ul class="trows">{"".join(rows)}</ul>' if rows else empty) + '</section>\n')


    cols = []
    for b, (name, wk, about) in BLOCKS.items():
        t = by.get((b, "test"), [])
        cols.append(tcol(b, f"block-{b}", f"Block {b}", e(name), [trow(b, s_, t_, bl) for s_, t_, bl in t],
                         f'<p class="tcol-empty">No test yet. <a href="{bank_href(b=b)}">Practise Block {b} in the bank</a>.</p>'))
    exam_col = ""
    if EXAMS:
        exam_col = tcol(0, "final-exam", "Final exam", f"{ALLW}. Counts toward overall progress only.",
                        [trow(4, s_, t_, bl).replace(' data-b="4"', "") for s_, t_, bl in EXAMS]).replace('class="tcol"', 'class="tcol exam"', 1)
    n_bt = sum(len(by.get((b, "test"), [])) for b in BLOCKS)
    tests_lede = ((plural(n_bt, "block test", "block tests") + (f" and a {EXAM_N}-question final exam" if EXAMS else "")
                   + ". Each opens in Test mode with a 90 s a question timer. Switch either off in the bank.")
                  if n_bt or EXAMS else f"No practice tests yet. {CO['name']} tests show up here as they are added, timed and set out like the exam.")
    (FOM / "practice-tests").mkdir(exist_ok=True)
    (FOM / "practice-tests" / "index.md").write_text(
        fm("Practice tests", 'description: "Exam-style practice tests for each block, plus a final exam."\n')
        + '<section class="hero slim tight" style="--bc:var(--pri)"><div>'
        + '<h1 class="hero-title">Practice tests</h1>'
        + f'<p class="hero-lede">{tests_lede}</p>'
        + '<p class="hero-actions"><a id="resume" class="btn pri" hidden></a></p></div></section>\n\n'
        + exam_col + '<div class="tgrid">\n' + "".join(cols) + '</div>\n\n'
        + prog_js(None, "../../", "test"))


    # ---------- Flowcharts page: every map on one screen ----------
    def frow(b, slug, title, blurb):
        m = re.match(r"(?:Full )?Week (\d+)[:,]?\s*", blurb)
        wk_ = f"Week {m.group(1)}" if m else f"Block {b}"
        topic = re.sub(r"^(?:Full )?Week \d+[:,]?\s*", "", blurb).rstrip(".")
        topic = topic[:1].upper() + topic[1:]
        return (f'<li class="frow" data-b="{b}"><a class="fr-main" href="{href(b, "flow", slug)}" title="{e(blurb)}">{icon("flow")}'
                f'<span class="tr-t"><b>{e(title)}</b><small>{e(topic)}</small></span></a>'
                f'<a class="fr-pdf" href="/static/downloads/maps/{slug}.pdf" download title="Download {e(title)} as a one-page PDF">PDF</a></li>')


    fcols = []
    for b, (name, wk, about) in BLOCKS.items():
        fl = by.get((b, "flow"), [])
        if fl:
            fcols.append(tcol(b, f"block-{b}", f"Block {b}", e(name), [frow(b, s_, t_, bl) for s_, t_, bl in fl]))
    n_flow = sum(len(by.get((b, "flow"), [])) for b in BLOCKS)
    (FOM / "flowcharts").mkdir(exist_ok=True)
    (FOM / "flowcharts" / "index.md").write_text(
        fm("Flowcharts", 'description: "One-page workup maps for each block. Open one, zoom in, print it or save the PDF."\n')
        + '<section class="hero slim tight" style="--bc:var(--pri)"><div>'
        + '<h1 class="hero-title">Flowcharts</h1>'
        + (f'<p class="hero-lede">{n_flow} one-page workup maps. Start at the top and follow the findings down. Each opens with zoom and print, or grab the PDF.</p>'
           if n_flow else f'<p class="hero-lede">No flowcharts yet. {e(CO["name"])} workup maps show up here as they are added, with zoom, print and PDF.</p>')
        + '</div></section>\n\n'
        + '<div class="tgrid flows">\n' + "".join(fcols) + '</div>\n')


    # ---------- home ----------
    # Kept short at the student's request: one hero, one row of blocks, one compact strip of features.
    tiles = []
    for b, (name, wk, about) in BLOCKS.items():
        q, t = by.get((b, "quiz"), []), by.get((b, "test"), [])
        prog = (f'<span class="set-pg"><span class="pg-bar" aria-hidden="true"><i data-sum-bar="{b}"></i></span>'
                f'<span data-sum="{b}"></span></span>') if (q or t) else '<span class="set-pg">Coming soon</span>'
        go = (f'<a class="tile-go" href="{bank_href(b=b)}" title="Open the question bank with Block {b} ticked">Practise</a>'
              if q else "")
        tiles.append(
            f'<li><div class="card bcard btile" data-b="{b}"><span class="card-kicker">Block {b} &middot; {wk}</span>'
            f'<a class="card-title stretch" href="{P}/block-{b}/" title="{e(about)}">{e(name)}</a>'
            f'{prog}<span class="tile-foot">{go}<span class="set-go">Open block</span></span></div></li>')

    n_tests = sum(len(by.get((b, "test"), [])) for b in BLOCKS)
    n_flow = sum(len(by.get((b, "flow"), [])) for b in BLOCKS)
    exam_bit = " and a final exam" if EXAMS else ""
    # What's in Nexus: one compact tile per feature, each with its own colour and icon
    # (--f-<key> in custom.scss, same colours in the bank), a name and one line on what it does.
    # It replaces the old row of quick links, so the home page keeps its height.
    FEAT_ICON = {
        "adapt": '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12l7-7M16 5h3v3"/>',
        "wrong": '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
        "flag": '<path d="M5 21V4M5 4h12l-2.5 4 2.5 4H5"/>',
        "mode": '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/>',
    }


    def feat_icon(k):
        p = FEAT_ICON.get(k)
        if not p:
            return icon(k)
        return (f'<svg class="ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" '
                f'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>')


    feats = [
        ("adapt", P + "/question-bank/#adapt", "Adaptive practice", "20 questions from your weakest topics, rebuilt as you go.", "New"),
        ("wrong", P + "/wrong-answers/", "Wrong answers", "Every question you missed, ready to redo until it sticks.", ""),
        ("flag", P + "/flagged/", "Flagged", "Questions you saved for later. Redo them or export to Anki.", ""),
        ("mode", P + "/question-bank/", "Tutor or Test mode", "Tutor explains every option. Test hides answers and runs a 90 s timer.", ""),
        ("test", P + "/practice-tests/", "Practice tests", f"{n_tests} timed block tests, set out like the exam." if n_tests else "Timed block tests, set out like the exam.", ""),
    ]
    if EXAMS:
        feats.append(("exam", P + "/practice-tests/#final-exam", "Final exam", f"{EXAM_N} questions across all {plural(len(BLOCKS), 'block', 'blocks').replace('4 ', 'four ')}.", ""))
    feats.append(("flow", P + "/flowcharts/", "Flowcharts", f"{n_flow} one-page workup maps to zoom, print or save as PDF." if n_flow else "One-page workup maps to zoom, print or save as PDF.", ""))


    def feat_li(k, h, t, d, badge):
        em = f"<em>{e(badge)}</em>" if badge else ""
        return (f'<li><a class="feat" data-f="{k}" href="{h}"><span class="feat-ico">{feat_icon("test" if k == "exam" else k)}</span>'
                f'<span class="feat-t">{e(t)}{em}</span><span class="feat-d">{e(d)}</span></a></li>')


    quick = "".join(feat_li(*f) for f in feats)

    # The course's home. Kept short at the student's request: one hero, one row of blocks, one strip of features.
    has_q = bool(QUIZZES)
    if not tiles:
        tiles.append(f'<li class="tiles-empty"><p class="empty-note">Blocks show up here once {e(CO["name"])} starts.</p></li>')
    if has_q:
        lede = "Brand new practice material, in one place. Built with Claude for the Class of 2030."
        acts = f'<a id="resume" class="btn pri" hidden></a><a id="start" class="btn pri" href="{P}/question-bank/#quick">Start 20 questions</a>'
        prog_line = (f'<p class="progress-line"><span class="pg-bar wide" aria-hidden="true"><i data-sum-bar="all"></i></span><span data-sum="all"></span>'
                     f'<a class="see-prog" href="{P}/progress/">See your progress</a></p>\n'
                     f'<p class="backup-line">Progress saves only in this browser. <a href="{P}/question-bank/#backup">Back it up</a> so a cleared browser does not wipe it.</p>\n')
    else:
        other = next(c for c in COURSES if c != course)
        lede = (f"{CO['name']} starts in {CO['term']}. Its question bank, practice tests and flowcharts show up here as they are added, "
                f"with every tool you use in {COURSES[other]['short']}.")
        acts = f'<a class="btn pri" href="/{other}/">Go to {e(COURSES[other]["name"])}</a>'
        prog_line = ""
    home = (fm(CO["name"], f'description: "Practice questions, flowcharts and notes for Schulich {CO["name"]}."\n')
            + f'<section class="hero home" style="--bc:var(--pri)"><div>\n'
            + f'<p class="crumb">Schulich MD 2030 &middot; {e(CO["name"])}</p>\n'
            + '<h1 class="hero-title">Nexus</h1>\n'
            + f'<p class="hero-lede">{e(lede)}</p>\n'
            + f'<p class="hero-actions">{acts}</p>\n'
            + prog_line
            + f'</div>{ring([(str(b), f"var(--b{b})") for b in BLOCKS], "Progress by block")}</section>\n\n'
            + '<section class="group" id="blocks"><h2 class="section-title">Blocks</h2>\n<ul class="cards tiles">\n'
            + "\n".join(tiles) + '\n</ul></section>\n\n'
            + '<section class="group" id="features"><h2 class="section-title">What\'s in Nexus</h2>\n'
            + f'<ul class="feats">{quick}</ul></section>\n\n'
            + (prog_js(None, "../") if has_q else ""))
    (FOM / "index.md").write_text(home)
    return {"q": BANK_N + TEST_N + EXAM_N, "tests": n_tests, "exam": bool(EXAMS), "flow": n_flow, "weeks": ALLW if WEEKS else "",
            "by": {f"B{k[0]} {k[1]}": len(v) for k, v in sorted(by.items())}}


def forward(label, target):
    """A stub for an address that moved into a course. It forwards there and keeps the #part, so
    /question-bank/#w9 opens /fom/question-bank/#w9."""
    return (fm("Moved")
            + f'<p class="moved">This page moved. <a href="{target}">Go to {label}</a>.</p>\n\n'
            + '<script>(function(){var a=document.querySelector(".moved a");if(a)location.replace(a.href+location.hash);})();</script>\n')


stats = {c: build_course(c) for c in COURSES}
CUR = "fom"

# ---------- old addresses: the tabs before courses, all Foundations ----------
for old, label in (("question-bank", "the question bank"), ("practice-tests", "practice tests"), ("flowcharts", "flowcharts"),
                   ("progress", "your progress"), ("flagged", "Flagged"), ("wrong-answers", "wrong answers"), ("anki", "Flagged")):
    shutil.rmtree(C / old, ignore_errors=True)
    (C / old).mkdir()
    (C / old / "index.md").write_text(forward(label, f"/fom/{'flagged' if old == 'anki' else old}/"))


# ---------- site home: pick a course ----------
# Opens the course you used last ("nexus-course", set by the page frame). Anyone who already has Foundations
# progress goes to Foundations. /#courses always shows the list.
def course_card(c):
    co, st = COURSES[c], stats[c]
    if st["q"]:
        bits = [f"{st['q']:,} questions"]
        if st["tests"]:
            bits.append(plural_s(st["tests"], "practice test", "practice tests"))
        if st["exam"]:
            bits.append("a final exam")
        if st["flow"]:
            bits.append(plural_s(st["flow"], "flowchart", "flowcharts"))
        desc, go = (", ".join(bits[:-1]) + " and " + bits[-1] if len(bits) > 1 else bits[0]) + ".", "Open"
        kick = f"{co['term']} &middot; {st['weeks']}"
    else:
        desc, go = "Nothing here yet. Questions, practice tests and flowcharts show up as they are added.", "Look inside"
        kick = f"{co['term']} &middot; Coming soon"
    return (f'<li><a class="card ccard" data-course="{c}" href="/{c}/"><span class="card-kicker">{kick}</span>'
            f'<span class="card-title">{e(co["name"])}</span><span class="card-desc">{e(desc)}</span>'
            f'<span class="card-foot"><span class="set-go">{go}</span></span></a></li>')


def plural_s(n, one, many):
    return f"{n} {one if n == 1 else many}"


(C / "index.md").write_text(
    fm("Nexus", 'description: "Practice questions, flowcharts and notes for Schulich MD 2030, by course."\n')
    + '<section class="hero slim tight" style="--bc:var(--pri)"><div>\n'
    + '<p class="crumb">Schulich MD 2030</p>\n'
    + '<h1 class="hero-title">Nexus</h1>\n'
    + '<p class="hero-lede">Brand new practice material, in one place. Built with Claude for the Class of 2030. Pick a course.</p>\n'
    + '</div></section>\n\n'
    + '<ul class="cards courses">\n' + "\n".join(course_card(c) for c in COURSES) + '\n</ul>\n\n'
    + '<script>(function(){if(location.hash==="#courses")return;var c=null;try{c=localStorage.getItem("nexus-course");'
    + 'if(!c)for(var i=0;i<localStorage.length;i++){if(/^differential-/.test(localStorage.key(i)||"")){c="fom";break;}}}catch(e){}'
    + 'var a=c&&document.querySelector(\'.courses [data-course="\'+c+\'"]\');if(a)location.replace(a.href);})();</script>\n')

# keep the site address in quartz.config.yaml in sync (used for metadata only)
cfg = ROOT / "quartz.config.yaml"
y = cfg.read_text()
y = re.sub(r"(\n  baseUrl: ).*", lambda m: m.group(1) + SITE["base_url"], y, count=1)
cfg.write_text(y)

for c, st in stats.items():
    print("ok", c, st["by"], "questions:", st["q"])
