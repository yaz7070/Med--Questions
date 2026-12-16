"""Build every quiz page from scripts/quiz/template.html and scripts/quiz/data/*.json.

Run from the repo root: python3 scripts/quiz/build.py
Data file shape: {"title", "context", "questions": [{c, p, o, a, e, l}], "objectives": {id: text}}
Output: quartz/static/pages/<slug>.html, plus flagged.html copied from scripts/quiz/flagged.html

The central question bank (quartz/static/pages/bank.html, source scripts/quiz/bank.html) loads
bank-data.json, written here from every weekly bank in items.py (source "nexus") and every file in
scripts/quiz/data/elentra/ (source "elentra"). Practice tests and the exam are listed as their own sets
(source "test", kind "test" or "exam"), run whole from the bank's Practice test and Final exam tabs.
"""
import html, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
QDIR = ROOT / "scripts" / "quiz"
OUT = ROOT / "quartz" / "static" / "pages"
TEMPLATE = (QDIR / "template.html").read_text()
sys.path.insert(0, str(ROOT / "scripts"))
from items import ITEMS  # noqa: E402
from catalog import BLOCKS, WEEKS, WEEK_BLOCK  # noqa: E402
import re  # noqa: E402
sys.path.insert(0, str(QDIR))
from modules import module, module_at, STUDY  # noqa: E402
BLOCK = {it[1]: it[0] for it in ITEMS}  # slug -> block number, sets the quiz colour
FOLDER = {"quiz": "question-bank", "test": "practice-tests"}
HREF = {it[1]: f"fom/block-{it[0]}/{FOLDER[it[5]]}/{it[1]}" for it in ITEMS if it[5] in FOLDER}  # wrapper page, root-relative
HREF.update({it[1]: f"question-bank/#t-{it[1]}" for it in ITEMS if it[5] == "test"})  # tests open in the bank


def js(v):
    # keep "</script>" out of inline data
    return json.dumps(v, ensure_ascii=False).replace("</", "<\\/")


def mods(q):
    """Modules to study for one question, as [week, module] pairs from its objectives, without repeats."""
    out = []
    for oid in q.get("l") or []:
        v = module_at(oid)
        if v and list(v) not in out:
            out.append(list(v))
    return out


def qweek(q, w=None):
    """Week of a question: its own "week" field, the week in its category ("Week 13"), or the set's week."""
    m = re.match(r"Week (\d+)$", str(q.get("c", "")))
    return int(q.get("week") or (m.group(1) if m else 0) or w or 0)


# A case opens with a patient: an age, or a name and age, in its first lines. Anything else is discrete.
CASE = re.compile(r"\b\d{1,3}[- ](year|month|week|day)s?[- ]old\b|^[A-Z][a-z]+(?: [A-Z][a-z'\-]+)?, (\d{1,3}\b|a \d|aged)"
                  r"|\b(Mr|Mrs|Ms|Dr|Miss)\.? [A-Z][a-z]+|\b[A-Z][a-z]+, (\d{1,3})(,| is| has| comes| presents)"
                  r"|\b(a|an) (\d{1,2}|newborn|infant|toddler|child|boy|girl|man|woman|teen)", re.I)


def is_case(stem):
    return bool(CASE.search(stem.strip()[:220])) and len(stem) > 140


def build(path):
    d = json.loads(path.read_text())
    qs = [dict(q, m=mods(q), w=qweek(q)) for q in d["questions"]]
    for n, q in enumerate(qs, 1):
        assert {"c", "p", "o", "a", "e", "l"} <= q.keys(), f"{path.name} q{n} missing fields"
        assert 0 <= q["a"] < len(q["o"]), f"{path.name} q{n} bad answer index"
    page = (TEMPLATE
            .replace("__TITLE__", html.escape(d["title"]))
            .replace("__CONTEXT__", html.escape(d["context"]))
            .replace("__KEY__", "differential-" + path.stem)
            .replace("__BLOCK__", str(BLOCK.get(path.stem, 1)))
            .replace("__SET__", js({"slug": path.stem, "title": d["title"], "b": BLOCK.get(path.stem, 1), "href": HREF.get(path.stem, "")}))
            .replace("__QUESTIONS__", js(qs))
            .replace("__OBJECTIVES__", js(d.get("objectives", {}))))
    (OUT / f"{path.stem}.html").write_text(page)
    return len(qs)


def check(d, name):
    for n, q in enumerate(d["questions"], 1):
        assert {"c", "p", "o", "a", "e", "l"} <= q.keys(), f"{name} q{n} missing fields"
        keys = q["a"] if isinstance(q["a"], list) else [q["a"]]  # select-all questions list every right option
        assert keys and all(0 <= k < len(q["o"]) for k in keys), f"{name} q{n} bad answer index"


def build_bank():
    """One data file for the bank page. Each question keeps its set slug and number, so saved answers
    ("differential-<slug>") and flags ("<slug>#<n>") are shared with the old weekly pages."""
    sets, qs, obj = [], [], {}

    def add(slug, d, src, label, b, w, href, kind="nexus"):
        check(d, slug)
        si = len(sets)
        # A question marked "gone" (a duplicate, or off course content) keeps its slot, so later numbers never shift.
        sets.append({"slug": slug, "title": d["title"], "src": src, "k": kind, "label": label, "b": b, "w": w,
                     "n": sum(not q.get("gone") for q in d["questions"]), "href": href})
        for k, v in d.get("objectives", {}).items():
            obj.setdefault(k, v)
        for n, q in enumerate(d["questions"], 1):
            if q.get("gone"):
                continue
            qw = qweek(q, w)
            row = {"s": si, "n": n, "c": q["c"], "p": q["p"], "o": q["o"], "a": q["a"], "e": q["e"], "l": q["l"]}
            # One module to study: a fix from STUDY, or the module of the main objective.
            mm = [list(STUDY[f"{slug}#{n}"])] if f"{slug}#{n}" in STUDY else mods(q)[:1]
            if mm:
                row["m"] = mm
            if is_case(q["p"]):
                row["cs"] = 1
            if qw != w:
                row["w"] = qw
            if q.get("explainedBy"):
                row["x"] = q["explainedBy"]
            if q.get("format") == "converted-short-answer":
                row["sa"] = 1
            if q.get("rv"):  # question swapped in a published set: answers saved for the old one no longer count
                row["rv"] = q["rv"]
            for k in ("img", "eimg"):  # image paths, relative to static/pages
                if q.get(k):
                    row[k] = q[k]
            qs.append(row)

    for b, slug, title, _a, _u, kind, _blurb in ITEMS:
        if kind != "quiz":
            continue
        w = int(re.search(r"week-(\d+)", slug).group(1))
        add(slug, json.loads((QDIR / "data" / f"{slug}.json").read_text()), "nexus", "Nexus", b, w, f"question-bank/#w{w}")
    for f in sorted((QDIR / "data" / "elentra").glob("*.json")):
        d = json.loads(f.read_text())
        w = int(d["week"])
        # Elentra has two kinds of set: readiness assessments (ra) and weekly quizzes, shown as self-assessments (sa).
        kind = "ra" if "readiness" in (d.get("set") or "").lower() else "sa"
        label = "Elentra readiness assessment" if kind == "ra" else "Elentra self-assessment"
        title = re.sub(r"\bQuiz$", "Self-assessment", d["title"])
        d = dict(d, title="Elentra " + title)
        add(f.stem, d, "elentra", label, int(d.get("block", WEEK_BLOCK[w])), w, f"question-bank/#w{w}", kind)
    # Practice tests and the summative exam ride along as their own sets (src "test"). They never join the
    # weekly pool. The bank runs them whole, in their published order, and saves to the same keys as their pages.
    for b, slug, title, _a, _u, kind, _blurb in ITEMS:
        if kind != "test":
            continue
        d = json.loads((QDIR / "data" / f"{slug}.json").read_text())
        k = "exam" if "exam" in slug else "test"
        add(slug, dict(d, title=title), "test", "Final exam" if k == "exam" else "Practice test", b, 0,
            HREF.get(slug, ""), k)
    data = {"blocks": {b: v[0] for b, v in BLOCKS.items()}, "weeks": WEEKS,
            "sets": sets, "questions": qs, "objectives": obj}
    (OUT / "bank-data.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    (OUT / "bank.html").write_text((QDIR / "bank.html").read_text())
    return len(qs)


if __name__ == "__main__":
    files = [QDIR / "data" / f"{a}.json" for a in sys.argv[1:]] or sorted((QDIR / "data").glob("*.json"))
    for f in files:
        print(f.stem, build(f))
    # The Flagged tab is a hand-written page that sits beside the quizzes.
    (OUT / "flagged.html").write_text((QDIR / "flagged.html").read_text())
    # The Progress tab reads the same saved answers and sessions as the bank.
    (OUT / "progress.html").write_text((QDIR / "progress.html").read_text())
    # Old address from when the tab was called Anki.
    (OUT / "anki.html").write_text('<!doctype html><meta charset="utf-8"><title>Moved</title>'
        '<script>location.replace("flagged.html"+location.search+location.hash)</script>'
        '<p>This page moved. <a href="flagged.html">Go to Flagged</a>.</p>')
    print("flagged")
    print("bank", build_bank())
