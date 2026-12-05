"""Regenerate the home page, block pages and quiz or flowchart wrapper pages for Nexus.

Run from the repo root: python3 scripts/site_pages.py
Reads ITEMS from scripts/items.py. Raw HTML lives in quartz/static/pages/<slug>.html.

Site map: Home lists the four blocks with progress. Each block page lists its weekly
banks, practice tests and flowcharts with progress on every row. Each quiz or flowchart
has one wrapper page that embeds it. There are no other pages.
"""
import html, json, pathlib, re, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from items import ITEMS  # noqa: E402

C = ROOT / "content"
SITE = json.loads((ROOT / "scripts" / "site.json").read_text())
FOM = C / "fom"
QDATA = ROOT / "scripts" / "quiz" / "data"
e = html.escape

BLOCKS = {
    1: ("Early life and foundations", "Weeks 1 to 4", "Tasks of a physician, the human body, early life, the well child and adolescent."),
    2: ("Screening, cancer, aging and prescribing", "Weeks 5 to 8", "Adult screening, cancer, aging, therapeutics and prescribing."),
    3: ("Hematology", "Weeks 9 to 12", "Anemia, bleeding, myeloid disorders, lymphadenopathy and lymphoid disorders."),
    4: ("Infection and immunity", "Weeks 13 to 15", "Fever, antibiotics, sepsis and immune dysfunction."),
}
# Short topic for each week. Question bank cards use it as their title.
WEEKS = {
    1: "Tasks of a physician", 2: "The human body", 3: "Early life", 4: "The well child and adolescent",
    5: "Adult screening", 6: "Cancer", 7: "Aging", 8: "Therapeutics and prescribing",
    9: "Anemia", 10: "Bleeding and clotting", 11: "Myeloid disorders", 12: "Lymphoid disorders",
    13: "Microbes and antimicrobials", 14: "Fever and sepsis", 15: "Immune dysfunction",
}
FOLDER = {"quiz": "question-bank", "test": "practice-tests", "flow": "flowcharts", "summary": "summaries", "notes": "lecture-notes"}
SECTIONS = [("quiz", "Weekly question banks"), ("test", "Practice tests"), ("flow", "Flowcharts"), ("notes", "Lecture notes"), ("summary", "Summaries"), ("download", "Downloads")]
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
    return f"/fom/block-{b}/{FOLDER[kind]}/{slug}"


def qcount(slug):
    f = QDATA / f"{slug}.json"
    return len(json.loads(f.read_text())["questions"]) if f.exists() else 0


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


by = {}
for b, slug, title, aid, _unused, kind, blurb in ITEMS:
    by.setdefault((b, kind), []).append((slug, title, blurb))
def item_week(x):
    """Week number from the slug (quizzes) or from the blurb (flowcharts: "Week 12: ...")."""
    m = re.search(r"[Ww]eek (\d+)", x[2])
    return week_key(x[0]) or (int(m.group(1)) if m else 0)


for k in by:
    by[k].sort(key=lambda x: (item_week(x), x[0]))

# Every scored set, for the progress script.
QUIZZES = []
for b in BLOCKS:
    for kind in ("quiz", "test"):
        for slug, title, blurb in by.get((b, kind), []):
            QUIZZES.append({"s": slug, "n": qcount(slug), "b": b, "t": title, "h": href(b, kind, slug).lstrip("/")})

# Progress script. Reads what each quiz saved in this browser ("differential-<slug>")
# and fills rows, block totals and the Continue link. Keep it free of blank lines.
PROG_JS = """<script>
(function(){
  const Q = __Q__;
  function stat(q){
    let d = null;
    try { d = JSON.parse(localStorage.getItem("differential-" + q.s) || "null"); } catch(e) {}
    let a = 0, c = 0;
    if (d && d.answers) for (const k in d.answers) {
      const r = d.answers[k];
      if (r && r.pick !== null && r.pick !== undefined) { a++; if (r.ok) c++; }
    }
    return {a: Math.min(a, q.n), c: c, u: (d && d.updatedAt) || ""};
  }
  function each(sel, fn){ document.querySelectorAll(sel).forEach(fn); }
  function run(){
    const sums = {all: {a: 0, n: 0}};
    let last = null;
    for (const q of Q) {
      const s = stat(q);
      sums[q.b] = sums[q.b] || {a: 0, n: 0};
      sums[q.b].a += s.a; sums[q.b].n += q.n; sums.all.a += s.a; sums.all.n += q.n;
      if (s.a && s.a < q.n && (!last || s.u > last.u)) last = {q: q, u: s.u};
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
    for (const k in sums) {
      const v = sums[k];
      each('[data-sum="' + k + '"]', el => { el.textContent = v.a ? v.a + " of " + v.n + " questions answered" : v.n + " questions, none answered yet"; });
      each('[data-sum-bar="' + k + '"]', el => { el.style.width = (v.n ? 100 * v.a / v.n : 0) + "%"; });
    }
    each("[data-ring]", el => { const v = sums[el.dataset.ring] || {a: 0, n: 0}, f = v.n ? v.a / v.n : 0; el.setAttribute("stroke-dasharray", (f * el.dataset.len) + " 999"); el.style.opacity = f ? 1 : 0; });
    each("[data-pct]", el => { const v = sums[el.dataset.pct] || {a: 0, n: 0}; el.textContent = (v.n ? Math.round(100 * v.a / v.n) : 0) + "%"; });
    const ht = document.getElementById("howto");
    if (ht && sums.all.a && !ht.dataset.seen) { ht.open = false; ht.dataset.seen = 1; }
    const el = document.getElementById("resume");
    if (el && last) { el.hidden = false; el.textContent = "Continue " + last.q.t; el.setAttribute("href", last.q.href || last.q.h); el.dataset.b = last.q.b; const st = document.getElementById("start"); if (st) st.hidden = true; }
  }
  run();
  window.addEventListener("storage", run);
  window.addEventListener("pageshow", run);
})();
</script>
"""


def prog_js(block=None):
    q = [x for x in QUIZZES if block is None or x["b"] == block]
    return PROG_JS.replace("__Q__", json.dumps(q))


def moved(label, target):
    """A stub for an address that used to be a page. It forwards to where the content now lives."""
    return (fm("Moved")
            + f'<p class="moved">This page moved. <a href="{target}">Go to {label}</a>.</p>\n\n'
            + '<script>(function(){var a=document.querySelector(".moved a");if(a)location.replace(a.href);})();</script>\n')


# ---------- clear generated pages that no longer exist ----------
for old in ("question-bank", "flowcharts", "progress"):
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
    "quiz": "One bank per week. Pick an answer to see why it is right or wrong. Progress saves in this browser.",
    "test": "Mixed questions from every week of the block, set out like the exam. Try one after the weekly banks.",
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



# ---------- wrapper pages: one slim line, then the quiz or flowchart ----------
SECTION = dict(SECTIONS)
for b, slug, title, aid, _unused, kind, blurb in ITEMS:
    if kind == "download":
        continue
    folder = FOM / f"block-{b}" / FOLDER[kind]
    folder.mkdir(parents=True, exist_ok=True)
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
    (folder / f"{slug}.md").write_text(
        fm(title, f"tags:\n  - block-{b}\n  - {tag}\ndescription: \"{blurb}\"\n")
        + f'<div class="embed-bar" data-b="{b}"><a class="back" href="/fom/block-{b}/#{kind}" title="Back to Block {b}: {e(SECTION[kind])}">'
        + f'&lsaquo; Block {b}<span class="back-sec"> / {e(SECTION[kind])}</span></a>'
        + f'<span class="here-wrap"><span class="kind">{icon(kind)}{what}</span><span class="here">{e(title)}</span></span>'
        + nav
        + f'<a class="full" href="/static/pages/{slug}.html" target="_blank" rel="noopener" title="Open in a new tab without the site bar">Open in new tab</a></div>\n\n'
        + f'<iframe class="embed-page" src="/static/pages/{slug}.html" title="{e(KICKER[kind])}: {e(title)}"></iframe>\n'
    )


# ---------- Flagged page: flagged questions, embedded like a quiz ----------
(C / "flagged").mkdir(exist_ok=True)
(C / "flagged" / "index.md").write_text(
    fm("Flagged", 'description: "Questions you flagged for review, plus any you reported as not in course content."\n')
    + '<div class="embed-bar"><span class="here-wrap"><span class="kind">Your review list</span><span class="here">Flagged questions</span></span>'
    + '<a class="full" href="/static/pages/flagged.html" target="_blank" rel="noopener" title="Open in a new tab without the site bar">Open in new tab</a></div>\n\n'
    + '<iframe class="embed-page" src="/static/pages/flagged.html" title="Flagged"></iframe>\n'
)
(C / "anki").mkdir(exist_ok=True)
(C / "anki" / "index.md").write_text(moved("Flagged", "/flagged/"))

# ---------- block pages ----------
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
    if kind in ("quiz", "test"):
        kick += f" &middot; {qcount(slug)} questions"
    if kind in ("flow", "summary", "notes"):
        return (f'<li><a class="card" data-b="{b}" href="{href(b, kind, slug)}"><span class="card-kicker">{kick}</span>'
                f'<span class="card-title">{e(name)}</span><span class="card-desc">{e(desc)}</span>'
                f'<span class="card-foot"><span class="set-go">{GO[kind]}</span></span></a></li>')
    if kind == "download":
        return (f'<li><a class="card" data-b="{b}" href="{href(b, kind, slug)}" download><span class="card-kicker">{kick}</span>'
                f'<span class="card-title">{e(name)}</span><span class="card-desc">{e(blurb)}</span>'
                f'<span class="card-foot"><span class="set-go">Download</span></span></a></li>')
    n = qcount(slug)
    if kind == "quiz" and week_key(slug) in WEEKS:
        kick = icon(kind) + f"Week {week_key(slug)} &middot; {n} questions"
        name = WEEKS[week_key(slug)]
        desc = re.sub(r"^\d+ discrete, \d+ (CBC )?cases\.\s*", "", desc)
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
    if first:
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
        body += prog_js(b)
    (d / "index.md").write_text(fm(f"Block {b}: {name}", f"tags:\n  - block-{b}\ndescription: \"{wk}. {about}\"\n") + body)
    # Old folder addresses (block-N/question-bank/ and so on) forward to the block page.
    for folder in FOLDER.values():
        if (d / folder).exists():
            (d / folder / "index.md").write_text(moved(f"Block {b}", f"/fom/block-{b}/"))
(FOM / "index.md").write_text(moved("the home page", "/"))
for old in ("question-bank", "flowcharts", "progress"):
    (C / old).mkdir(exist_ok=True)
    (C / old / "index.md").write_text(moved("the home page", "/"))

# ---------- home ----------
rows = []
for b, (name, wk, about) in BLOCKS.items():
    q, t, fl = by.get((b, "quiz"), []), by.get((b, "test"), []), by.get((b, "flow"), [])
    has = [plural(len(q), "question bank", "question banks")] if q else []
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
        f'<a class="wk" href="{href(b, "quiz", s_)}" data-wk="{s_}" title="Week {week_key(s_)}: {e(WEEKS.get(week_key(s_), ""))}">'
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
        + (f'<span class="wk-cap">Go straight to a week (W) or practice test (T)</span>'
           f'<span class="wk-row" aria-label="Go straight to a week or practice test">{pills}</span>' if pills else "")
        + f'{foot}</div></li>')

total_q = sum(x["n"] for x in QUIZZES)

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
latest = max(BLOCKS)
home = fm("Nexus", 'description: "Practice questions, flowcharts and notes for Schulich Foundations of Medicine."\n') + f'''<section class="hero" style="--bc:var(--pri)"><div>
<p class="crumb">Schulich MD 2030 &middot; Foundations of Medicine</p>
<h1 class="hero-title">Nexus</h1>
<p class="hero-lede">Practice questions, flowcharts and notes for Schulich Foundations of Medicine, made with Claude for the class of 2030. {total_q} questions so far. Pick a block below to start.</p>
<p class="hero-actions"><a id="resume" class="btn pri" hidden></a><a id="start" class="btn pri" href="/fom/block-{latest}/">Open Block {latest}</a><a class="btn" href="/flagged/">Review flagged questions</a></p>
<p class="progress-line"><span class="pg-bar wide" aria-hidden="true"><i data-sum-bar="all"></i></span><span data-sum="all"></span></p>
</div>{ring([(str(b), f"var(--b{b})") for b in BLOCKS], "Progress by block")}</section>

<details class="howto" id="howto" open><summary>New here? How Nexus works</summary><ol class="steps">
<li><b>Pick a block.</b> Each block covers three or four weeks of the course. Open one to see its question banks, practice tests, flowcharts and notes.</li>
<li><b>Answer questions.</b> Pick an answer to see the explanation. Progress saves in this browser, so use the same device to pick up where you left off.</li>
<li><b>Review what you missed.</b> Press Flag on any question to save it. Redo your flagged questions on the Flagged tab.</li>
</ol></details>

<section class="group" id="blocks"><h2 class="section-title">Blocks</h2>
<p class="section-lede">Each card shows how much of the block you have answered. Open the block for everything in it.</p>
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

print("ok", {f"B{k[0]} {k[1]}": len(v) for k, v in sorted(by.items())}, "questions:", total_q)
