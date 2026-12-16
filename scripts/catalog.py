"""Block and week names, shared by scripts/site_pages.py and scripts/quiz/build.py."""
import re

BLOCKS = {
    1: ("Early life and foundations", "Weeks 1 to 4", "Tasks of a physician, the human body, early life, the well child and adolescent."),
    2: ("Screening, cancer, aging and prescribing", "Weeks 5 to 8", "Adult screening, cancer, aging, therapeutics and prescribing."),
    3: ("Hematology", "Weeks 9 to 12", "Anemia, bleeding, myeloid disorders, lymphadenopathy and lymphoid disorders."),
    4: ("Infection and immunity", "Weeks 13 to 15", "Fever, antibiotics, sepsis and immune dysfunction."),
}
# Short topic for each week.
WEEKS = {
    1: "Tasks of a physician", 2: "The human body", 3: "Early life", 4: "The well child and adolescent",
    5: "Adult screening", 6: "Cancer", 7: "Aging", 8: "Therapeutics and prescribing",
    9: "Anemia", 10: "Bleeding and clotting", 11: "Myeloid disorders", 12: "Lymphoid disorders",
    13: "Microbes and antimicrobials", 14: "Fever and sepsis", 15: "Immune dysfunction",
}
WEEK_BLOCK = {w: (1 if w <= 4 else 2 if w <= 8 else 3 if w <= 12 else 4) for w in WEEKS}

# Courses. Everything above is Foundations of Medicine (fom). Each course has its own pages under /<id>/
# (home, question bank, practice tests, flowcharts, progress, flagged, wrong answers) and its own bank data.
# A set belongs to a course by its slug: slugs that start "pom-" are Principles of Medicine, all others Foundations.
# Fill in the Principles blocks and weeks when the course starts, then add its sets to items.py with "pom-" slugs.
COURSES = {
    "fom": {"name": "Foundations of Medicine", "short": "Foundations", "abbr": "FoM", "term": "Fall 2026",
            "blocks": BLOCKS, "weeks": WEEKS},
    "pom": {"name": "Principles of Medicine", "short": "Principles", "abbr": "PoM", "term": "Winter 2027",
            "blocks": {}, "weeks": {}},
}


def course_of(slug):
    """Course id of a set, from its slug."""
    return "pom" if str(slug).startswith("pom-") else "fom"


def week_block(cid, w):
    """Block of a week in one course."""
    for b, v in COURSES[cid]["blocks"].items():
        m = re.search(r"Weeks? (\d+)(?: to (\d+))?", v[1])
        if m and int(m.group(1)) <= w <= int(m.group(2) or m.group(1)):
            return b
    return WEEK_BLOCK.get(w, 1) if cid == "fom" else 1
