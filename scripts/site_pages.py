"""Regenerate the home page, block pages and quiz or flowchart wrapper pages for Nexus.

Run from the repo root: python3 scripts/site_pages.py
Reads ITEMS from scripts/items.py. Raw HTML lives in quartz/static/pages/<slug>.html.

Site map: Home lists the four blocks with progress. The Question bank page (/question-bank/)
embeds static/pages/bank.html, where every weekly question sits in one pool you filter by
block, week and source. The Practice tests page lists every practice test. Each block page
lists its weeks (links into the bank), practice tests, flowcharts, notes and summaries.
Each practice test, flowchart, note and summary has one wrapper page that embeds it.
The old weekly bank pages forward to the bank with their week ticked.
"""
import html, json, pathlib, re, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from items import ITEMS  # noqa: E402
from catalog import BLOCKS, WEEKS, WEEK_BLOCK  # noqa: E402

C = ROOT / "content"
SITE = json.loads((ROOT / "scripts" / "site.json").read_text())
FOM = C / "fom"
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
        return f"/question-bank/#w{week_key(slug)}"
    if kind == "test":  # practice tests and the exam run in the question bank too
        return f"/question-bank/#t-{slug}"
    return f"/fom/block-{b}/{FOLDER[kind]}/{slug}"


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
    return "/question-bank/" + (f"#w{w}" if w else f"#b{b}" if b else "")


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
for f in sorted((QDATA / "elentra").glob("*.json")):
    d = json.loads(f.read_text())
    w = int(d["week"])
    QUIZZES.append({"s": f.stem, "n": live(d)[0], "x": live(d)[1], "b": int(d.get("block", WEEK_BLOCK[w])), "w": w, "k": "bank", "src": "elentra", "t": d["title"]})
for q in QUIZZES:  # "x" lists the numbers of questions marked gone, so their old answers stop counting
    if not q["x"]:
        del q["x"]


def week_stems(w):
    """Question stems of one week, Nexus and Elentra, for the search index."""
    out = []
    for f in [QDATA / f"{s}.json" for b_, s, *_r in ITEMS if _r[3] == "quiz" and week_key(s) == w] + sorted((QDATA / "elentra").glob("*.json")):
        d = json.loads(f.read_text())
        if f.parent.name == "elentra" and int(d["week"]) != w:
            continue
        out += [re.sub(r"\s+", " ", q["p"]).strip() for q in d["questions"] if not q.get("gone")]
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
  const Q = __Q__, ROOT = __ROOT__;
  function stat(q){
    let d = null;
    try { d = JSON.parse(localStorage.getItem("differential-" + q.s) || "null"); } catch(e) {}
    let a = 0, c = 0;
    if (d && d.answers) for (const k in d.answers) {
      const r = d.answers[k];
      if (q.x && q.x.indexOf(+k.slice(1)) >= 0) continue;
      if (r && r.pick !== null && r.pick !== undefined) { a++; if (r.ok) c++; }
    }
    return {a: Math.min(a, q.n), c: c, u: (d && d.updatedAt) || ""};
  }
  function each(sel, fn){ document.querySelectorAll(sel).forEach(fn); }
  function run(){
    const sums = {all: {a: 0, n: 0}}, wk = {};
    let last = null;
    for (const q of Q) {
      const s = stat(q);
      sums[q.b] = sums[q.b] || {a: 0, n: 0};
      sums[q.b].a += s.a; sums[q.b].n += q.n; sums.all.a += s.a; sums.all.n += q.n;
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
    try { ses = JSON.parse(localStorage.getItem("differential-bank-session") || "null"); } catch(e) {}
    if (document.body.dataset.slug === "index" && ses && !ses.done && Array.isArray(ses.ids) && (!last || String(ses.u || ses.at) > last.u)) {
      const n = Object.keys(ses.picks || {}).filter(k => ses.picks[k] !== null).length;
      last = {q: {t: "question bank session (" + n + " of " + ses.ids.length + ")", h: "question-bank/#resume", b: ""}, u: ses.u};
    }
    for (const k in sums) {
      const v = sums[k];
      each('[data-sum="' + k + '"]', el => { el.textContent = v.a ? v.a.toLocaleString() + " of " + v.n.toLocaleString() + " questions answered" : v.n.toLocaleString() + " questions, none answered yet"; });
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
    return PROG_JS.replace("__Q__", json.dumps(q)).replace("__ROOT__", json.dumps(root))


def moved(label, target, title="Moved", extra=""):
    """A stub for an address that used to be a page. It forwards to where the content now lives."""
    return (fm(title, extra)
            + f'<p class="moved">This page moved. <a href="{target}">Go to {label}</a>.</p>\n\n'
            + '<script>(function(){var a=document.querySelector(".moved a");if(a)location.replace(a.href);})();</script>\n')


# ---------- clear generated pages that no longer exist ----------
for old in ("question-bank", "practice-tests", "flowcharts", "progress"):
    shutil.rmtree(C / old, ignore_errors=True)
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
    back = (f'<a class="back" href="/practice-tests/#block-{b}" title="Back to all practice tests">&lsaquo; Practice tests</a>' if kind == "test" else
            f'<a class="back" href="/flowcharts/#block-{b}" title="Back to all flowcharts">&lsaquo; Flowcharts</a>' if kind == "flow" else
            f'<a class="back" href="/fom/block-{b}/#{kind}" title="Back to Block {b}: {e(SECTION[kind])}">'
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
(C / "flagged").mkdir(exist_ok=True)
(C / "flagged" / "index.md").write_text(
    fm("Flagged", 'description: "Questions you flagged for review, plus any you reported as not in course content."\n')
    + '<div class="embed-bar"><span class="here-wrap"><span class="kind">Your review list</span><span class="here">Flagged questions</span></span>'
    + '<a class="full" href="/static/pages/flagged.html" target="_blank" rel="noopener" title="Open in a new tab without the site bar">Open in new tab</a></div>\n\n'
    + '<iframe class="embed-page" src="/static/pages/flagged.html" title="Flagged"></iframe>\n'
)
# Wrong answers: the same page, listing every question whose saved answer is wrong (flagged.html#wrong).
(C / "wrong-answers").mkdir(exist_ok=True)
(C / "wrong-answers" / "index.md").write_text(
    fm("Wrong answers", 'description: "Every question you got wrong the last time you answered it. Redo them until they are right."\n')
    + '<div class="embed-bar"><span class="here-wrap"><span class="kind">Your review list</span><span class="here">Wrong answers</span></span>'
    + '<a class="full" href="/static/pages/flagged.html#wrong" target="_blank" rel="noopener" title="Open in a new tab without the site bar">Open in new tab</a></div>\n\n'
    + '<iframe class="embed-page" src="/static/pages/flagged.html#wrong" title="Wrong answers"></iframe>\n'
)
(C / "anki").mkdir(exist_ok=True)
(C / "anki" / "index.md").write_text(moved("Flagged", "/flagged/"))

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
        kick = icon(kind) + ("Final exam &middot; Weeks 1 to 15" if is_exam(slug) else f"Practice test &middot; Block {b}") + f" &middot; {timed(qcount(slug))}"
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
            f'<p class="crumb"><a class="crumb-link" href="/">Nexus</a><span class="sep">/</span>Foundations of Medicine &middot; {wk}</p>'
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
            pager.append(f'<a class="bp {cls}" data-b="{nb}" href="/fom/block-{nb}/" rel="{cls}">'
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
            (d / folder / "index.md").write_text(moved(f"Block {b}", f"/fom/block-{b}/"))
(FOM / "index.md").write_text(moved("the home page", "/"))
(C / "progress").mkdir(exist_ok=True)
(C / "progress" / "index.md").write_text(moved("the home page", "/"))

# ---------- Question bank page: the bank fills the page ----------
(C / "question-bank").mkdir(exist_ok=True)
(C / "question-bank" / "index.md").write_text(
    fm("Question bank", f'description: "Every Nexus and Elentra question in one bank. Filter by block, week and source."\n')
    + '<iframe class="embed-page bank" src="/static/pages/bank.html" title="Question bank"></iframe>\n\n'
    # A link like /question-bank/#w9 (one week), #b3 (one block) or #resume passes on to the bank.
    + '<script>(function(){var f=document.querySelector("iframe.embed-page");function go(){if(f&&location.hash)f.src=f.getAttribute("src").split("#")[0]+location.hash;}go();addEventListener("hashchange",go);})();</script>\n'
)

# ---------- Practice tests page: every test on one screen ----------
# One column per block, one slim row per test, so the whole list fits without scrolling.
def short_desc(slug, blurb):
    """"16 discrete, 24 cases" from a test blurb. The block and time show elsewhere in the row."""
    if is_exam(slug):
        return "All 15 weeks, summative style"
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
    exam_col = tcol(0, "final-exam", "Final exam", "Weeks 1 to 15. Counts toward overall progress only.",
                    [trow(4, s_, t_, bl).replace(' data-b="4"', "") for s_, t_, bl in EXAMS]).replace('class="tcol"', 'class="tcol exam"', 1)
(C / "practice-tests").mkdir(exist_ok=True)
(C / "practice-tests" / "index.md").write_text(
    fm("Practice tests", 'description: "Exam-style practice tests for each block, plus a final exam."\n')
    + '<section class="hero slim tight" style="--bc:var(--pri)"><div>'
    + '<h1 class="hero-title">Practice tests</h1>'
    + f'<p class="hero-lede">{sum(len(by.get((b, "test"), [])) for b in BLOCKS)} block tests and a {EXAM_N}-question final exam. Each opens in Test mode with a 90 s a question timer. Switch either off in the bank.</p>'
    + '<p class="hero-actions"><a id="resume" class="btn pri" hidden></a></p></div></section>\n\n'
    + exam_col + '<div class="tgrid">\n' + "".join(cols) + '</div>\n\n'
    + prog_js(None, "../", "test"))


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
(C / "flowcharts").mkdir(exist_ok=True)
(C / "flowcharts" / "index.md").write_text(
    fm("Flowcharts", 'description: "One-page workup maps for each block. Open one, zoom in, print it or save the PDF."\n')
    + '<section class="hero slim tight" style="--bc:var(--pri)"><div>'
    + '<h1 class="hero-title">Flowcharts</h1>'
    + f'<p class="hero-lede">{n_flow} one-page workup maps. Start at the top and follow the findings down. Each opens with zoom and print, or grab the PDF.</p>'
    + '</div></section>\n\n'
    + '<div class="tgrid flows">\n' + "".join(fcols) + '</div>\n')


# ---------- home ----------
rows = []
for b, (name, wk, about) in BLOCKS.items():
    q, t, fl = by.get((b, "quiz"), []), by.get((b, "test"), []), by.get((b, "flow"), [])
    bn = sum(week_n(week_key(s_)) for s_, _t, _b in q)
    has = [f"{bn} bank questions"] if q else []
    if t:
        has.append(plural(len(t), "practice test", "practice tests"))
    if fl:
        has.append(plural(len(fl), "flowchart", "flowcharts"))
    nt = by.get((b, "notes"), [])
    if nt:
        has.append(plural(len(nt), "lecture note", "lecture notes"))
    sm = by.get((b, "summary"), [])
    if sm:
        has.append(plural(len(sm), "summary", "summaries"))
    dl = by.get((b, "download"), [])
    if dl:
        has.append(plural(len(dl), "download", "downloads"))
    pills = "".join(
        f'<a class="wk" href="{href(b, "quiz", s_)}" data-wkn="{week_key(s_)}" title="Week {week_key(s_)}: {e(WEEKS.get(week_key(s_), ""))}">'
        f'<span>W{week_key(s_)}</span><i aria-hidden="true"></i></a>' for s_, _t, _b in q)
    pills += "".join(
        f'<a class="wk test" href="{href(b, "test", s_)}" data-wk="{s_}" title="{e(t_)}">'
        f'<span>T{i + 1}</span><i aria-hidden="true"></i></a>' for i, (s_, t_, _b) in enumerate(t))
    if q or t:
        foot = (f'<span class="card-foot"><span class="set-pg"><span class="pg-bar" aria-hidden="true"><i data-sum-bar="{b}"></i></span>'
                f'<span data-sum="{b}"></span></span><span class="set-go">Open block</span></span>')
    else:
        foot = '<span class="card-foot"><span class="set-pg">' + ('No question banks yet' if has else 'Coming soon') + '</span><span class="set-go">Open block</span></span>'
    rows.append(
        f'<li><div class="card bcard" data-b="{b}"><span class="card-kicker">Block {b} &middot; {wk}</span>'
        f'<a class="card-title stretch" href="/fom/block-{b}/">{e(name)}</a><span class="card-desc">{", ".join(has) + "." if has else e(about)}</span>'
        + (f'<span class="wk-cap">Practise a week (W) or take a practice test (T)</span>'
           f'<span class="wk-row" aria-label="Go straight to a week or practice test">{pills}</span>' if pills else "")
        + f'{foot}</div></li>')


flow_tiles = []
for b in BLOCKS:
    for slug, title, blurb in by.get((b, "flow"), []):
        flow_tiles.append(
            f'<li><a class="card" data-b="{b}" href="{href(b, "flow", slug)}" title="{e(topics("flow", blurb))}"><span class="card-kicker">{icon("flow")}Block {b}</span>'
            f'<span class="card-title">{e(title)}</span>'
            f'<span class="set-go">Open map</span></a></li>')
flow_html = ""
if flow_tiles:
    flow_html = ('<section class="group" id="flowcharts"><h2 class="section-title">Flowcharts<span class="n">' + str(len(flow_tiles)) + '</span></h2>\n'
                 '<p class="section-lede">One-page workup maps. Start at the top and follow the findings down to the answer.</p>\n'
                 '<ul class="cards compact">\n' + "\n".join(flow_tiles) + "\n</ul></section>\n")
n_tests = sum(len(by.get((b, "test"), [])) for b in BLOCKS)
n_el = sum(x["n"] for x in QUIZZES if x.get("src") == "elentra")
bank_chips = "".join(f'<a class="wk" data-b="{b}" href="{bank_href(b=b)}" title="Practise Block {b}: {e(BLOCKS[b][0])}"><span>Block {b}</span></a>'
                     for b in BLOCKS if by.get((b, "quiz")))
test_chips = "".join(f'<a class="wk test" data-b="{b}" href="/practice-tests/#block-{b}" title="Block {b} practice tests"><span>Block {b}</span></a>'
                     for b in BLOCKS if by.get((b, "test")))
if EXAMS:
    test_chips += '<a class="wk test" href="/practice-tests/#final-exam" title="Final exam, Weeks 1 to 15"><span>Final exam</span></a>'
exam_bit = f" and a {EXAM_N}-question final exam" if EXAMS else ""
src_line = f"{BANK_N - n_el} Nexus" + (f" and {n_el} Elentra" if n_el else "") + " questions"
duo = f"""<section class="group" id="start-here"><ul class="cards duo">
<li><div class="card bcard fcard" style="--bc:var(--pri)"><span class="card-kicker">{icon("quiz")}Question bank &middot; {BANK_N} questions</span>
<a class="card-title stretch" href="/question-bank/">Build a practice session</a>
<span class="card-desc">All {src_line} in one bank. Tick whole blocks or single weeks, pick a source, then go.</span>
<span class="wk-row" aria-label="Open the bank with one block ticked">{bank_chips}</span>
<span class="card-foot"><span class="set-pg">Answers save in this browser only</span><span class="set-go">Open bank</span></span></div></li>
<li><div class="card bcard fcard" style="--bc:var(--dark)"><span class="card-kicker">{icon("test")}Practice tests &middot; {n_tests} tests{" + final exam" if EXAMS else ""}</span>
<a class="card-title stretch" href="/practice-tests/">Sit a practice test</a>
<span class="card-desc">Mixed questions from every week of a block, set out like the exam, plus a final exam across all 15 weeks. Timed, in Test mode.</span>
<span class="wk-row" aria-label="Practice tests by block">{test_chips}</span>
<span class="card-foot"><span class="set-pg">{TEST_N + EXAM_N} questions</span><span class="set-go">See tests</span></span></div></li>
</ul></section>
"""
home = fm("Nexus", 'description: "Practice questions, flowcharts and notes for Schulich Foundations of Medicine."\n') + f'''<section class="hero" style="--bc:var(--pri)"><div>
<p class="crumb">Schulich MD 2030 &middot; Foundations of Medicine</p>
<h1 class="hero-title">Nexus</h1>
<p class="hero-lede">Practice questions, flowcharts and notes for Schulich Foundations of Medicine, made with Claude for the class of 2030. {BANK_N} questions in one bank, plus {n_tests} practice tests{exam_bit}.</p>
<p class="hero-actions"><a id="resume" class="btn pri" hidden></a><a id="start" class="btn pri" href="/question-bank/">Open the question bank</a><a class="btn" href="/practice-tests/">Practice tests</a></p>
<p class="progress-line"><span class="pg-bar wide" aria-hidden="true"><i data-sum-bar="all"></i></span><span data-sum="all"></span></p>
<p class="backup-line">Progress saves only in this browser. <a href="/question-bank/#backup">Back it up</a> so a cleared browser does not wipe it.</p>
</div>{ring([(str(b), f"var(--b{b})") for b in BLOCKS], "Progress by block")}</section>

{duo}
<section class="group" id="blocks"><h2 class="section-title">Blocks</h2>
<p class="section-lede">Each block holds its weeks, practice tests, flowcharts and notes. The bar shows how much you have answered.</p>
<ul class="cards big">
{chr(10).join(rows)}
</ul></section>

{flow_html}
{prog_js()}'''
(C / "index.md").write_text(home)

# keep the site address in quartz.config.yaml in sync (used for metadata only)
cfg = ROOT / "quartz.config.yaml"
y = cfg.read_text()
y = re.sub(r"(\n  baseUrl: ).*", lambda m: m.group(1) + SITE["base_url"], y, count=1)
cfg.write_text(y)

print("ok", {f"B{k[0]} {k[1]}": len(v) for k, v in sorted(by.items())}, "bank:", BANK_N, "tests:", TEST_N)
