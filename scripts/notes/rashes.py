"""Lecture note: Rashes (Block 4).

Sources: Describing the Rash (Bustamante), Introduction to Allergic Rashes (Lee),
Rash from an Infectious Diseases Perspective (Mohammadi), plus the matching rows
of Nicole's Notes (hypersensitivity types, fever + rash emergencies, CaRS, Kawasaki).
Writes quartz/static/pages/rashes-lecture-note.html. Figures live in
quartz/static/pages/rashfigs/ (cropped from the slides).
Run: python3 scripts/notes/rashes.py
"""
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts" / "summaries" / "block4"))
from kit import CSS, P, UL, OL, topic, callout, flow, chain, cols, tree, table  # noqa: E402

OUT = ROOT / "quartz" / "static" / "pages" / "rashes-lecture-note.html"
FIG = "rashfigs"

S_D = "Describing the Rash, Dr. Isabel Bustamante (Dermatology, LHSC)"
S_A = "Introduction to Allergic Rashes, Dr. Brian Lee (Clinical Immunology and Allergy)"
S_I = "Rash from an Infectious Diseases Perspective, Dr. Mahshid Mohammadi"
S_N = "Nicole's Notes, Week 14 and 15 tables"


def SRC(*xs):
    return ("Sources: " if len(xs) > 1 else "Source: ") + ". ".join(xs)


def pics(*items, n=None):
    """Photo grid. items: (file, caption). Tap a photo to open it full size."""
    n = n or min(len(items), 3)
    o = "".join(f'<figure><a href="{FIG}/{f}.jpg" target="_blank" rel="noopener"><img src="{FIG}/{f}.jpg" loading="lazy" alt="{html.escape(re.sub("<[^>]+>", "", c))}"></a>'
                f'<figcaption>{c}</figcaption></figure>' for f, c in items)
    return f'<div class="pics n{n}">{o}</div>'


def slide(f, caption):
    return (f'<figure class="pic"><a href="{FIG}/{f}.jpg" target="_blank" rel="noopener"><img src="{FIG}/{f}.jpg" loading="lazy" alt="{html.escape(caption)}"></a>'
            f'<figcaption>{caption} Tap to enlarge.</figcaption></figure>')


def sentence(*parts):
    """The four-part description, as coloured blocks."""
    o = "".join(f'<div class="sb s{i}"><p class="sbk">{k}</p><p class="sbv">{v}</p></div>' for i, (k, v) in enumerate(parts))
    return f'<div class="sent">{o}</div>'


def case(q, a):
    return f'<div class="qa"><button aria-expanded="false">{q}</button><div class="ans" hidden>{a}</div></div>'


def cases(title, hint, *items):
    return f'<div class="recall"><h3>{title}</h3><p class="hint">{hint}</p>{"".join(case(q, a) for q, a in items)}</div>'


def _lesions():
    items = [("Macule", "flat, &lt;1 cm"), ("Papule", "raised, &lt;1 cm"), ("Plaque", "raised, &gt;1 cm"), ("Nodule", "into dermis"),
             ("Vesicle", "fluid, &lt;1 cm"), ("Bulla", "fluid, &gt;1 cm"), ("Pustule", "pus"), ("Wheal", "edema, &lt;24 h")]
    o = ['<div class="lesions">']
    skin, derm = "#f1d3bf", "#e5bba3"
    for name, sub in items:
        base, cx = 45, 80
        o.append(f'<div class="les"><svg viewBox="0 0 160 95" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="{base}" width="140" height="45" fill="{derm}"/><rect x="10" y="{base}" width="140" height="10" fill="{skin}"/>')
        if name == "Macule":
            o.append(f'<rect x="{cx-22}" y="{base}" width="44" height="6" fill="#a0522d"/>')
        elif name == "Papule":
            o.append(f'<path d="M{cx-18} {base} Q{cx} {base-30} {cx+18} {base}Z" fill="#d98b7a"/>')
        elif name == "Plaque":
            o.append(f'<path d="M{cx-50} {base} L{cx-44} {base-16} H{cx+44} L{cx+50} {base}Z" fill="#d98b7a"/>')
        elif name == "Nodule":
            o.append(f'<ellipse cx="{cx}" cy="{base+18}" rx="28" ry="22" fill="#c27a68"/><path d="M{cx-30} {base} Q{cx} {base-14} {cx+30} {base}" fill="{skin}"/>')
        elif name == "Vesicle":
            o.append(f'<path d="M{cx-16} {base} Q{cx} {base-30} {cx+16} {base}Z" fill="#cfe6f5" stroke="#7aa9c9" stroke-width="2"/>')
        elif name == "Bulla":
            o.append(f'<path d="M{cx-42} {base} Q{cx} {base-55} {cx+42} {base}Z" fill="#cfe6f5" stroke="#7aa9c9" stroke-width="2"/>')
        elif name == "Pustule":
            o.append(f'<path d="M{cx-16} {base} Q{cx} {base-30} {cx+16} {base}Z" fill="#f2df8a" stroke="#c9ad3b" stroke-width="2"/>')
        else:
            o.append(f'<path d="M{cx-55} {base} Q{cx} {base-26} {cx+55} {base}Z" fill="#f2b4b4" opacity=".85"/>')
        o.append(f'</svg><p class="lh">{name}</p><p class="ls">{sub}</p></div>')
    o.append("</div>")
    return f'<figure class="dia svgd" role="img" aria-label="Eight primary lesions in cross-section">{"".join(o)}<figcaption>Primary lesions in cross-section. First question: do you feel it? If not, it is a macule or patch.</figcaption></figure>'


def _depth():
    """Erosion versus ulcer: how deep the loss goes."""
    s = ('<svg viewBox="0 0 520 150" xmlns="http://www.w3.org/2000/svg">'
         '<rect x="0" y="30" width="520" height="28" fill="#f1d3bf"/><rect x="0" y="58" width="520" height="60" fill="#e5bba3"/><rect x="0" y="118" width="520" height="30" fill="#f3e3a6"/>'
         '<text x="8" y="49" font-size="13">Epidermis</text><text x="8" y="92" font-size="13">Dermis</text><text x="8" y="138" font-size="13">Fat</text>'
         '<path d="M150 30 Q190 52 230 30Z" fill="#fff" stroke="#9b3426" stroke-width="2"/><text x="190" y="20" font-size="14" text-anchor="middle" font-weight="700">Erosion</text>'
         '<text x="190" y="80" font-size="12" text-anchor="middle">epidermis only, no scar</text>'
         '<path d="M330 30 L345 95 Q370 108 395 95 L410 30Z" fill="#fff" stroke="#9b3426" stroke-width="2"/><text x="370" y="20" font-size="14" text-anchor="middle" font-weight="700">Ulcer</text>'
         '<text x="465" y="92" font-size="12" text-anchor="middle">into dermis,</text><text x="465" y="106" font-size="12" text-anchor="middle">risks a scar</text></svg>')
    return f'<figure class="dia svgd" role="img" aria-label="Erosion stays in the epidermis. Ulcer extends into the dermis.">{s}<figcaption>Depth decides the name and the outcome. Erosions heal without a scar. Ulcers reach the dermis and risk one.</figcaption></figure>'


def _configs():
    """Eight arrangement icons."""
    c = "#c4574a"
    icons = {
        "Linear": f'<g fill="{c}">' + "".join(f'<circle cx="{20+i*14}" cy="{58-i*6}" r="4"/>' for i in range(7)) + "</g>",
        "Annular": f'<circle cx="60" cy="40" r="26" fill="none" stroke="{c}" stroke-width="7"/>',
        "Grouped": f'<g fill="{c}">' + "".join(f'<circle cx="{x}" cy="{y}" r="5"/>' for x, y in [(50, 32), (62, 28), (70, 40), (56, 44), (44, 46), (64, 52), (76, 30)]) + "</g>",
        "Zosteriform": f'<path d="M60 4 V76" stroke="#888" stroke-dasharray="4 4"/><g fill="{c}">' + "".join(f'<circle cx="{x}" cy="{y}" r="4"/>' for x, y in [(66, 20), (76, 26), (86, 34), (96, 40), (72, 30), (90, 46), (104, 50)]) + "</g>",
        "Target": f'<circle cx="60" cy="40" r="28" fill="#f2c3bc"/><circle cx="60" cy="40" r="19" fill="#fff"/><circle cx="60" cy="40" r="12" fill="#e08b7f"/><circle cx="60" cy="40" r="5" fill="#8e2f25"/>',
        "Serpiginous": f'<path d="M14 54 C28 20 40 70 56 40 S84 14 104 34" fill="none" stroke="{c}" stroke-width="6" stroke-linecap="round"/>',
        "Reticulated": f'<g fill="none" stroke="{c}" stroke-width="3"><path d="M10 20 Q35 5 60 20 T110 20"/><path d="M10 45 Q35 30 60 45 T110 45"/><path d="M10 70 Q35 55 60 70 T110 70"/><path d="M30 5 Q15 40 30 76"/><path d="M60 5 Q45 40 60 76"/><path d="M90 5 Q75 40 90 76"/></g>',
        "Nummular": f'<circle cx="60" cy="40" r="24" fill="{c}" opacity=".85"/>',
    }
    ex = {"Linear": "Contact dermatitis (poison ivy), excoriations", "Annular": "Ring, central clearing: tinea corporis, granuloma annulare",
          "Grouped": "Herpetiform clusters: herpes simplex", "Zosteriform": "Along one dermatome, stops at midline: herpes zoster",
          "Target": "Concentric rings (iris): erythema multiforme", "Serpiginous": "Wavy track: cutaneous larva migrans",
          "Reticulated": "Lacy net: livedo reticularis", "Nummular": "Coin-shaped: nummular dermatitis"}
    o = "".join(f'<div class="les"><svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">{s}</svg><p class="lh">{k}</p><p class="ls">{ex[k]}</p></div>' for k, s in icons.items())
    return f'<figure class="dia svgd" role="img" aria-label="Eight configurations"><div class="lesions">{o}</div><figcaption>Arrangement: how lesions relate to each other.</figcaption></figure>'


def _timeline():
    """When does each rash show up after a drug dose or infection?"""
    rows = [("Urticaria (IgE)", 0, 6, "Minutes to hours after the dose", "#c4574a"),
            ("Morbilliform eruption", 26, 70, "5 to 14 days into the course", "#9a5a06"),
            ("SJS / TEN", 26, 100, "Days to weeks, type IV", "#7b2d26"),
            ("Roseola rash", 40, 60, "After days of high fever, as fever breaks", "#245b9a")]
    s = ['<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg"><line x1="150" y1="165" x2="550" y2="165" stroke="#888"/>',
         '<text x="150" y="182" font-size="12">Dose or onset</text><text x="550" y="182" font-size="12" text-anchor="end">Weeks</text>']
    for i, (lab, a, b, note, col) in enumerate(rows):
        y = 22 + i * 36
        x1, x2 = 150 + a * 4, 150 + max(b, a + 3) * 4
        s.append(f'<text x="0" y="{y+5}" font-size="13" font-weight="700">{lab}</text><rect x="{x1}" y="{y-8}" width="{x2-x1}" height="16" rx="4" fill="{col}" opacity=".85"/>'
                 f'<text x="{x1}" y="{y+24}" font-size="11.5">{note}</text>')
    s.append("</svg>")
    return f'<figure class="dia svgd" role="img" aria-label="Timing of rash onset">{"".join(s)}<figcaption>Timing separates mechanisms. Bars show rough onset windows taught in the lectures.</figcaption></figure>'


EXTRA_CSS = r"""
.pics{display:grid;gap:10px}.pics.n1{grid-template-columns:1fr}.pics.n2{grid-template-columns:1fr 1fr}.pics.n3{grid-template-columns:repeat(3,1fr)}.pics.n4{grid-template-columns:repeat(4,1fr)}
.pics figure{display:flex;flex-direction:column;gap:4px}
.pics img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;border:1px solid var(--line);display:block;background:#fff}
.pics figcaption{font-size:13px;color:var(--muted);line-height:1.4}
.sent{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.sb{border-radius:8px;padding:9px 11px;border-top:4px solid}
.sb .sbk{font-weight:700;font-size:14px}.sb .sbv{font-size:14.5px;line-height:1.45;margin-top:2px}
.sb.s0{background:#fbe7e4;border-color:#c4574a}.sb.s1{background:#fbf0dc;border-color:#c48a1a}.sb.s2{background:#eee8f6;border-color:#6d4fa3}.sb.s3{background:#e4edf8;border-color:#245b9a}
:root[data-theme="dark"] .sb.s0{background:#2e1b19}:root[data-theme="dark"] .sb.s1{background:#2c2312}:root[data-theme="dark"] .sb.s2{background:#221d2e}:root[data-theme="dark"] .sb.s3{background:#172231}
.qa .ans p+p,.qa .ans p+ul{margin-top:6px}.qa .ans ul{padding-left:20px;margin:0}
.src-list{font-size:14px;color:var(--muted);padding-left:20px}
@media (max-width:620px){.pics.n3,.pics.n4{grid-template-columns:1fr 1fr}.sent{grid-template-columns:1fr 1fr}}
"""

TITLE = "Rashes"
LEDE = ("Describe the rash first, then sort it. Morphology tells you the family. Timing, systemic features and exposures tell you the cause. "
        "Built from the three Block 4 rash lectures, with the matching tables from Nicole's Notes.")

TABS = []

# ---------------- Tab 1: describe ----------------
TABS.append(dict(key="describe", label="Describe it",
    lede="A four-part sentence that every consultant understands. Describing well narrows the differential before you name anything.",
    topics=[
    topic("Why describe first",
        P("Most people assume that seeing is observing. Describing skin takes practice, the same as auscultating a murmur or reading a chest film. "
          "A structured description sorts the rash into a diagnostic family before you guess a name."),
        callout("why", P("First-year students taught the noun, adjective, arrangement, distribution approach rose in confidence describing lesions (1.6 to 2.8) and building a differential (1.4 to 2.2), both p&lt;0.05.")),
        src=SRC(S_D + ". Cardenas et al., Dermatology Reports 2025")),
    topic("The four-part sentence",
        sentence(("1 Noun", "Primary lesion, plus any secondary change. Macule, papule, plaque, vesicle..."),
                 ("2 Adjectives", "Size, colour, texture, border, surface"),
                 ("3 Arrangement", "Linear, annular, grouped, zosteriform..."),
                 ("4 Distribution", "Where on the body. Symmetric? Sun-exposed? Dermatomal?")),
        callout("key", P("Paint the picture in words before you name a diagnosis. The sentence is what you write in the chart and say to the dermatology consultant.")),
        P("<strong>Worked example</strong>: multiple <em>plaques</em>, pink, scaly, well-demarcated, <em>scattered</em>, on <em>bilateral symmetric extensor forearms</em>. Diagnosis: plaque psoriasis."),
        slide("ex-psoriasis", "Example 1: plaques on the arms, plaque psoriasis."),
        slide("ex-hsv-lip", "Example 2: grouped vesicles on the lower lip, herpes simplex."),
        src=SRC(S_D)),
    topic("Prepare the exam before you look",
        OL("<strong>Good light.</strong> Natural or bright light. Find an early lesion before it gets scratched or infected.",
           "<strong>Expose, with dignity.</strong> Gown and drape, examine by quadrants.",
           "<strong>Whole skin.</strong> Head to toe, not only where the patient points. Include scalp, nails, mucosae, palms and soles.",
           "<strong>Look, then touch.</strong> Raised or flat? Superficial or deep? Firm, soft, warm, tender?",
           "<strong>Ask the story.</strong> Where did it start? What did the first lesion look like? What changed? Itch or pain?",
           "<strong>Measure it.</strong> Size in mm or cm, and a count: single, few, many."),
        src=SRC(S_D)),
    topic("Step 1: primary lesions",
        _lesions(),
        table(["Lesion", "Definition", "Examples"],
              ["Macule / patch", "Flat, non-palpable colour change. Patch is a macule over 1 cm", "Freckles, flat nevi, port-wine stain, viral exanthem"],
              ["Papule / plaque", "Raised and palpable. Plaque is over 1 cm, broad, often flat-topped, often from merging papules", "Warts, nevi, lichen planus / psoriasis, granuloma annulare"],
              ["Nodule / tumor", "Solid, extends into dermis or subcutis. Tumor is a large mass", "Dermatofibroma, rheumatoid nodule, lipoma"],
              ["Vesicle / bulla", "Clear fluid blister under / over 1 cm", "HSV, acute contact dermatitis / bullous pemphigoid, burns, bites, drug reactions"],
              ["Pustule", "Blister filled with pus", "Acne, folliculitis, bacterial infection, pustular psoriasis"],
              ["Wheal (hive)", "Raised, red, itchy edema that migrates. Each one lasts under 24 h", "Urticaria: drugs, stings, autoimmunity"],
              ["Cyst", "Encapsulated cavity with fluid or semisolid material", "Epidermoid cyst"],
              ["Comedo", "Follicular plug, open (blackhead) or closed", "Acne vulgaris"],
              ["Burrow", "Thin, winding tract in the skin", "Scabies, cutaneous larva migrans"],
              ["Telangiectasia", "Visible dilated superficial vessels", "Rosacea, systemic sclerosis"]),
        callout("clin", UL("<strong>Do you feel it?</strong> If not, it is a macule or patch.",
                           "<strong>Time is a clue.</strong> Wheals come and go within hours. A lesion fixed for days is not a wheal.",
                           "<strong>Tense bulla in an older adult</strong> suggests bullous pemphigoid.")),
        slide("solid-zoom", "Solid lesions in cross-section."),
        slide("fluid-zoom", "Fluid and edema lesions in cross-section."),
        slide("primary-2", "Fluid-filled and special forms."),
        callout("trap", P("Seven major textbooks disagree on the size cutoffs for macule, papule, nodule and plaque (anywhere from 0.5 to 2 cm, some by depth instead). "
                          "Describe concrete features (size, elevation, depth, colour) rather than leaning on one label. A description is never wrong."),
                title="Teaching pearl"),
        src=SRC(S_D + ". Cardili and Roselino 2016")),
    topic("Step 1, continued: secondary changes",
        P("Secondary changes describe what happened to a primary lesion: evolution, scratching, infection or healing."),
        table(["Change", "What it is", "Example"],
              ["Scale", "Heaped-up dry stratum corneum", "Psoriasis, seborrheic dermatitis, ichthyosis"],
              ["Crust", "Dried serum, blood or pus over injured skin", "Impetigo, excoriation"],
              ["Fissure", "Linear crack", "Atopic dermatitis, hand eczema"],
              ["Erosion", "Superficial loss of epidermis. Heals without a scar", "Ruptured vesicle, impetigo, friction"],
              ["Ulcer", "Loss into the dermis. Risks a scar", "Venous ulcer, pressure injury"],
              ["Excoriation", "Linear erosion from scratching", "Pruritus, scabies, eczema"],
              ["Atrophy", "Thinning of epidermis and/or dermis", "Chronic topical steroids, aging"],
              ["Scar", "Fibrous replacement after injury", "Surgery, trauma, acne"],
              ["Lichenification", "Thick skin with exaggerated markings from chronic rubbing", "Chronic eczema, lichen simplex"]),
        _depth(),
        slide("secondary", "Secondary lesions."),
        src=SRC(S_D)),
    topic("Step 2: adjectives",
        P("Adjectives modify the noun. Cover size, colour, texture, border and surface. Palpation adds warmth, tenderness, firmness and depth."),
        UL("<strong>Colour</strong>: pink, erythematous, violaceous, hyperpigmented. Note whether it blanches.",
           "<strong>Border</strong>: well-demarcated (psoriasis) or ill-defined (dermatitis).",
           "<strong>Surface</strong>: scale, crust, oozing, umbilication, silvery scale.",
           "<strong>Blanching</strong>: press on it. Non-blanching red-purple spots are blood outside vessels: petechiae (pinpoint) or purpura (larger). Palpable purpura is the hallmark of leukocytoclastic vasculitis."),
        src=SRC(S_D)),
    topic("Step 3: arrangement",
        _configs(),
        slide("configuration", "Configurations from the slides."),
        src=SRC(S_D)),
    topic("Step 4: distribution",
        P("Ask: single or multiple? Random or patterned? Symmetric? Sun-exposed or covered? Flexor or extensor? Palms, soles, scalp or mucosa involved? Localized or generalized?"),
        table(["Condition", "Classic distribution"],
              ["Psoriasis", "Scalp, extensor elbows and knees, umbilicus, gluteal cleft"],
              ["Atopic dermatitis (adult)", "Flexural: antecubital and popliteal fossae"],
              ["Lichen planus", "Wrists, forearms, genitalia, lower legs"],
              ["Vitiligo", "Periorificial and acral: face, hands, feet"],
              ["Discoid lupus", "Sun-exposed face: forehead, nose, conchal bowl"],
              ["Herpes zoster", "Strictly unilateral, single dermatome"]),
        cols(("Mucosae", UL("Pemphigus vulgaris: severe mucosal involvement", "Erythema multiforme, SJS: mouth, eyes, genitalia", "Lichen planus: patches or erosions in the mouth", "Secondary syphilis: flat grey mucous patches")),
             ("Palms and soles", UL("Secondary syphilis", "Erythema multiforme", "Lichen planus (acral)", "Scabies: finger webs and wrists")),
             ("Hidden sites", UL("Psoriasis: scalp, nail pitting and deformity", "Lichen planus: thin pitted nails, scarring hair loss", "Seborrheic dermatitis: scalp, ears, skin folds", "Scabies: axillae, waistline, genitalia")),
             caption="Do not skip these. They change the diagnosis and sometimes the urgency."),
        callout("key", P("<b>Rash plus mucosal involvement</b>: look at mouth, eyes and genitalia, and think severe drug reaction or blistering disease.")),
        src=SRC(S_D)),
    topic("Provocation signs",
        table(["Sign", "How you elicit it", "Classic for"],
              ["Koebner phenomenon", "New lesions appear at sites of trauma (a scratch, a scar)", "Psoriasis, lichen planus, vitiligo"],
              ["Nikolsky sign", "Gentle lateral pressure shears off epidermis on normal-looking skin", "Toxic epidermal necrolysis, pemphigus"],
              ["Auspitz sign", "Removing scale leaves pinpoint bleeding", "Psoriasis"],
              ["Darier sign", "Stroking a lesion makes it swell or urticate", "Mastocytosis"]),
        slide("provocation", "Provocation signs."),
        src=SRC(S_D)),
    topic("Six traps",
        table(["Trap", "Fix"],
              ["Saying \"maculopapular rash\"", "Vague and often misused. Name what you feel: macules, patches, papules or plaques"],
              ["Naming instead of describing", "\"Eczema-looking\" is a guess. Paint the picture first"],
              ["Skipping palpation", "Flat or raised, superficial or deep, warm, firm, tender. Your fingers answer"],
              ["Looking only where it hurts", "A melanoma hid on the back of a \"poison ivy\" patient. Look everywhere"],
              ["Forgetting mucosae, palms, soles", "They change the diagnosis and sometimes the urgency"],
              ["Describing a scratched rash", "Early lesions carry the best clues. Ask what the first ones looked like"]),
        src=SRC(S_D)),
    ],
    recall=[("Name the four parts of a rash description, in order.", "Noun (primary lesion), adjectives, arrangement, distribution."),
            ("Flat 4 mm brown spot on the lower lip.", "Macule."),
            ("Itchy red raised lesions that appear, move and fade within hours.", "Wheals (urticaria). Each lasts under 24 h."),
            ("Firm 2 cm lump under intact skin, felt more than seen.", "Nodule. It reaches the dermis or fat."),
            ("3 cm tense fluid-filled blister on an older adult's thigh.", "Bulla. Tense bullae in older adults suggest pemphigoid."),
            ("Pinpoint red-purple dots on the shins that do not blanch.", "Petechiae."),
            ("A linear crusted scratch mark.", "Excoriation."),
            ("A ring-shaped lesion that clears in the centre.", "Annular lesion: tinea, granuloma annulare."),
            ("Raised non-blanching purple lesions on both lower legs.", "Palpable purpura. Hallmark of leukocytoclastic vasculitis."),
            ("Erosion versus ulcer?", "Erosion is epidermis only and heals without a scar. Ulcer reaches the dermis and risks a scar."),
            ("Removing scale causes pinpoint bleeding. Name the sign and the disease.", "Auspitz sign. Psoriasis.")]))

# ---------------- Tab 2: allergic ----------------
TABS.append(dict(key="allergic", label="Allergic rashes",
    lede="Which immune cell is driving the skin decides what you see. Mast cells give fleeting wheals. T cells give fixed rashes that start days later.",
    topic_note="",
    topics=[
    topic("The immune players",
        cols(("Mast cells", UL("Granules hold histamine, heparin, tryptase", "Antigen (drug, food, venom) binds its specific IgE on the mast cell", "Degranulation: itch, swelling, redness", "Drive <strong>urticaria and histamine angioedema</strong>")),
             ("Eosinophils", UL("Granulocytes, mostly in tissue (airway, GI, GU)", "Toxic granules kill ectoparasites", "Activated downstream of mast cells: link innate and adaptive immunity", "Important in <strong>asthma and atopic dermatitis</strong>")),
             ("T cells", UL("Drug-specific T cells", "Delayed (type IV) reactions", "Drive <strong>morbilliform eruptions and SJS/TEN</strong>", "Also contact dermatitis")),
             caption="Mast cells versus T cells explains most of the differences on this tab"),
        callout("key", table(["Type", "Mechanism", "Skin and other effects"],
                             ["I", "Immediate, IgE", "Urticaria, bronchospasm, anaphylaxis"],
                             ["II", "Cytotoxic antibodies", "Hemolytic anemia, cytopenias, interstitial nephritis"],
                             ["III", "Immune complexes", "Fever, rash, arthritis (serum sickness)"],
                             ["IV", "Delayed, T cell", "Contact dermatitis, morbilliform eruption, blistering rash"]),
                title="Hypersensitivity types (Nicole's Notes)"),
        P("The skin is immunologically complex. Atopic dermatitis alone involves keratinocytes, mast cells, eosinophils, several T helper subsets and microbes."),
        src=SRC(S_A, S_N)),
    topic("Urticaria (hives)",
        P("Mast cell activation in the upper skin. Histamine, prostaglandins and other mediators cause itch, swelling and redness. "
          "Picture a mosquito bite: that is what one hive looks like."),
        cols(("Typical hive", UL("Pruritic erythematous plaque (wheal)", "Each lesion lasts <b>under 24 to 48 h</b> in the same spot", "Itchy, not painful", "Leaves <b>no mark or bruise</b>")),
             ("Red flags it is something else", UL("One spot lasts days", "Burns or hurts more than itches", "Leaves bruising or marks behind")),
             caption="If a lesion breaks these rules, reconsider the noun"),
        pics(("urticaria", "Urticaria on the trunk"), ("hives-dark", "Hives on darker skin: raised, skin-coloured to pink wheals"), ("hives-child", "Hives in the clinical scenario"), n=3),
        callout("trap", UL("<b>Hives do not equal allergy.</b> There are many triggers.",
                           "IgE-mediated allergy versus direct mast cell activation (pseudoallergy).",
                           "<b>History beats morphology</b> for finding the cause.")),
        P("<strong>Clues that hives are spontaneous or infection-related, not drug allergy:</strong>"),
        UL("Delay of several hours or more after the dose (penicillin at 9 AM, hives in the afternoon or later).",
           "Days of tolerating the drug in the same course before onset. Tolerance in past courses matters less.",
           "The episode lasts days or longer, even though each lesion fades.",
           "Infection triggers the hives, which then persist long after the infection clears."),
        _timeline(),
        src=SRC(S_A)),
    topic("Angioedema",
        P("Localized swelling of skin or mucosa from fluid leaking into the interstitium."),
        cols(("Angioedema looks like", UL("Resolves over hours to days", "Asymmetric", "Non-pitting", "In non-dependent areas (lips, eyelids)", "Sometimes with hives")),
             ("Other swelling (edema) looks like", UL("Persists", "Symmetric", "Pitting", "Gravity-dependent (ankles)", "No hives")),
             caption="Tell angioedema from other swelling"),
        tree("Angioedema", [("Histamine", ["Same chemistry as hives, deeper in the dermis", "Comes with hives", "Common, often benign (spontaneous hives)", "Dangerous when part of anaphylaxis"]),
                            ("Bradykinin (rare)", ["No hives", "ACE inhibitors", "Hereditary angioedema", "Acquired angioedema"])],
             caption="Two mediator pathways. Hives point to histamine. No hives plus an ACE inhibitor points to bradykinin."),
        pics(("angioedema", "Lip angioedema: asymmetric, non-pitting"), n=1),
        src=SRC(S_A)),
    topic("Dermatitis (eczema)",
        P("Inflammation of the epidermis and superficial dermis: erythema, scale, crust, serous oozing. Skin barrier dysfunction leads to an inflammatory response from mast cells, eosinophils and T cells."),
        table(["Type", "Clue"],
              ["Atopic", "Personal or family atopy. Flexural in adults, face and cheeks in infants"],
              ["Irritant contact", "Direct damage from a substance (water, soaps). Hands"],
              ["Allergic contact", "Type IV reaction to an allergen. Shape matches the exposure. Patch testing confirms"],
              ["Stasis", "Lower legs with venous insufficiency"],
              ["Seborrheic", "Scalp, ears, skin folds"]),
        P("Diagnosis rests on history, age of onset, distribution, exposures and specialized contact allergy testing."),
        pics(("dermatitis-face", "Facial dermatitis in an infant"), ("acd", "Allergic contact dermatitis"), ("icd", "Irritant contact dermatitis of the hand"), ("stasis", "Stasis dermatitis of the lower leg"), n=4),
        src=SRC(S_A)),
    topic("Dermatitis mimics",
        P("Infections and infestations look like eczema. Look for the clue that does not fit."),
        table(["Mimic", "What it is", "Clue that separates it from dermatitis"],
              ["Tinea corporis (ringworm)", "Dermatophyte fungus", "<b>Annular plaque with central clearing</b>. Clearing is unusual in dermatitis. Contact-sport athletes"],
              ["Candidal intertrigo", "Yeast in skin folds", "<b>Satellite lesions</b> beyond the main plaque"],
              ["Scabies", "Mite infestation", "<b>Burrows</b>, vesicles or pustules on palms and soles, <b>household contacts</b> with a rash"],
              ["Impetigo", "Superficial bacterial infection, usually staph", "<b>Honey-coloured crust</b>. Pre-existing dermatitis is a risk factor"],
              ["Eczema herpeticum", "HSV on top of dermatitis", "<b>Painful, punched-out</b>, non-grouped crusted clusters"]),
        pics(("tinea", "Tinea corporis"), ("candida", "Candidal intertrigo with satellite lesions"), ("scabies-burrow", "Scabies burrow"),
             ("scabies-hands", "Scabies in the finger webs"), ("impetigo", "Impetigo: honey crust"), ("eczema-herpeticum", "Eczema herpeticum"), n=3),
        src=SRC(S_A)),
    topic("Drug rashes",
        table(["", "Morbilliform drug eruption", "SJS / TEN"],
              ["Frequency", "<b>Most common</b> drug rash", "Rare"],
              ["Mechanism", "Type IV", "Severe type IV: <b>cytotoxic drug-specific T cells kill epidermal cells</b>"],
              ["Onset", "<b>5 to 14 days</b> after exposure", "Delayed (type IV)"],
              ["Look", "\"Measles-like\" maculopapular (exanthematous) rash. Symmetric, often itchy. Same spots for several days", "Epidermal necrosis and detachment. <b>Painful, tender skin</b>"],
              ["Mucosa", "Not a feature", "<b>Mucosal involvement common</b>"],
              ["Patient", "Usually well", "Severely ill"]),
        callout("trap", P("Viral exanthems look almost identical to a morbilliform drug eruption. They tend to itch a little less. Use the timeline and the drug history.")),
        pics(("morbilliform", "Morbilliform drug eruption"), ("sjs-skin", "TEN: skin detachment"), ("sjs-mucosa", "SJS: mucosal involvement"), n=3),
        src=SRC(S_A)),
    topic("SJS/TEN versus its look-alikes",
        table(["Feature", "SJS / TEN", "Staph scalded skin (SSSS)", "RIME"],
              ["Cause", "Drug, type IV", "Staph toxin", "Post-infectious: <i>Mycoplasma</i> or virus"],
              ["Age", "Any", "<b>Young children</b>", "Often children and young adults"],
              ["Mucosa", "Common", "<b>Spared</b>", "<b>Main site</b>: mucositis"],
              ["Rest of skin", "Necrosis and detachment", "Superficial peeling", "<b>Mostly spared</b>"],
              ["Key history", "New drug", "Young child", "Recent infection"]),
        pics(("rime", "RIME: severe mucositis with little skin involvement"), n=1),
        src=SRC(S_A)),
    ],
    cases_block=("Clinical scenario", "Work through it, then reveal.",
        [("A 3-year-old on day 5 of 7 of amoxicillin for otitis gets hives at 2 PM. His dose was at 9 AM. He is happy, vitals normal, each lesion lasts under an hour and leaves no mark. What is causing the rash?",
          P("Most likely <strong>infection-related (or spontaneous) urticaria</strong>, not amoxicillin allergy.")
          + UL("Typical hives: itchy, under an hour per lesion, no bruising.", "5 hours after the dose, not minutes.", "He tolerated 4 full days of the same course first.",
               "The ear infection is a plausible trigger. Hives sometimes persist after the infection clears.")
          + P("Red herring: the antibiotic is the obvious suspect, but timing and tolerance argue against IgE allergy."))]),
    recall=[("What is in mast cell granules?", "Histamine, heparin, tryptase."),
            ("How long does one hive last in the same spot?", "Under 24 to 48 h, with no mark after."),
            ("Three history clues that hives are not drug allergy?", "Delay of hours after the dose, days of tolerating the same course, an episode lasting days."),
            ("Angioedema without hives in a patient on an ACE inhibitor. Mediator?", "Bradykinin."),
            ("Annular plaque with central clearing in a wrestler?", "Tinea corporis. Clearing is unusual in dermatitis."),
            ("Satellite lesions in a skin fold?", "Candidal intertrigo."),
            ("Honey-coloured crust on dermatitis?", "Impetigo, usually staph."),
            ("Painful punched-out crusted clusters on eczema?", "Eczema herpeticum (HSV). Urgent."),
            ("Most common drug rash, and its timing?", "Morbilliform drug eruption, 5 to 14 days after exposure, type IV."),
            ("Two features that separate SSSS from TEN?", "SSSS affects young children and spares the mucosa."),
            ("Mucositis after Mycoplasma with skin mostly spared?", "RIME.")]))

# ---------------- Tab 3: infectious ----------------
TABS.append(dict(key="infectious", label="Infectious rashes",
    lede="Pair the rash pattern with fever, respiratory symptoms, nodes, mucosa and exposures. Then decide on precautions and public health.",
    topics=[
    topic("Four patterns to recognize",
        pics(("pat-mp", "<strong>Maculopapular</strong>: flat and raised red lesions"), ("pat-ves", "<strong>Vesicular</strong>: small fluid-filled blisters"),
             ("pat-sand", "<strong>Sandpaper</strong>: fine, rough erythematous rash"), ("pat-pet", "<strong>Petechial / purpuric</strong>: non-blanching red-purple lesions"), n=4),
        tree("Pattern", [("Maculopapular", ["Measles", "Rubella", "Parvovirus B19", "Roseola", "Secondary syphilis", "Drug eruption (Allergic tab)"]),
                         ("Vesicular", ["Varicella / zoster", "HSV", "Hand, foot and mouth"]),
                         ("Sandpaper", ["Scarlet fever (group A strep)"]),
                         ("Petechial / purpuric", ["Meningococcemia", "Emergency until proven otherwise"])],
             caption="Start the differential from the pattern"),
        src=SRC(S_I)),
    topic("Viral exanthems at a glance",
        table(["Infection", "Rash", "Systemic clues", "Key ID point"],
              ["Measles", "Maculopapular, <b>face to trunk to extremities</b>", "High fever, <b>cough, coryza, conjunctivitis</b>. Koplik spots", "<b>Airborne precautions</b> and public health"],
              ["Rubella", "Maculopapular, often starts on the face", "Milder than measles. <b>Posterior auricular and suboccipital nodes</b>", "<b>Pregnancy exposure</b>"],
              ["Parvovirus B19 (fifth disease)", "<b>Slapped cheeks</b>, then lacy reticular body rash", "Mild in children", "<b>Pregnancy and hemolytic disorders</b>"],
              ["Roseola (HHV-6)", "Pink maculopapular, <b>starts on the trunk</b>", "Under 2 years. Days of high fever. <b>Rash appears as fever resolves</b>", "Benign"],
              ["Varicella", "Diffuse itchy vesicles <b>in different stages</b>", "Fever, malaise", "Precautions, especially disseminated disease"],
              ["Zoster", "Painful grouped vesicles in <b>one unilateral dermatome</b>", "Pain before the rash", "Disseminated zoster needs precautions"],
              ["HSV", "Grouped painful vesicles on a red base, then erosions or ulcers", "Oral or genital. Recurs", "Severe: ocular, CNS, eczema herpeticum"],
              ["Hand, foot and mouth", "Oral vesicles or ulcers, hands, feet, sometimes buttocks", "Maculopapular or vesicular", "Supportive care, <b>hydration</b>"]),
        src=SRC(S_I)),
    topic("Measles",
        UL("Maculopapular rash that spreads <b>face to trunk to extremities</b>.",
           "High fever plus the three Cs: <b>cough, coryza, conjunctivitis</b>.",
           "<b>Koplik spots</b> are sometimes present: small white spots on the buccal mucosa.",
           "Highly transmissible. <b>Airborne precautions</b> (N95, negative pressure room) and notify public health."),
        pics(("measles", "Measles rash"), ("koplik", "Koplik spots on the buccal mucosa"), n=2),
        src=SRC(S_I, S_N + " (airborne precautions)")),
    topic("Rubella and parvovirus B19",
        cols(("Rubella (German measles)", UL("Maculopapular rash, often starting on the face", "Milder than measles", "<b>Posterior auricular and suboccipital lymphadenopathy</b>", "Major concern: <b>exposure in pregnancy</b> (congenital rubella)")),
             ("Parvovirus B19 (fifth disease)", UL("<b>Slapped-cheek</b> facial rash first", "Then a <b>lacy, reticular</b> rash on the body", "Usually mild in children", "Danger in <b>pregnancy</b> and in <b>hemolytic disorders</b> (it targets red cell precursors)"))),
        pics(("rubella", "Rubella: face first, then spreads"), ("parvo", "Parvovirus B19: slapped cheeks"), n=2),
        src=SRC(S_I)),
    topic("Roseola",
        flow(("Child under 2", "Otherwise well"), ("High fever for several days", "No rash yet"), ("Fever resolves", "Child improves"), ("Pink maculopapular rash", "Starts on the trunk")),
        callout("key", P("The order is the diagnosis: <b>fever first, then rash as the fever breaks</b>. Caused by HHV-6.")),
        pics(("roseola", "Roseola: pink maculopapular rash on the trunk"), n=1),
        src=SRC(S_I, S_N + " (HHV-6)")),
    topic("Vesicular infections",
        cols(("Chickenpox", UL("Diffuse itchy vesicles", "<b>Lesions in different stages</b> at once (papules, vesicles, crusts)", "Generalized")),
             ("Zoster (shingles)", UL("Painful grouped vesicles", "<b>One unilateral dermatome</b>, stops at the midline", "Burning pain often comes first")),
             ("HSV", UL("Grouped painful vesicles on an erythematous base", "Become erosions or ulcers", "Oral or genital, recurs", "Severe: ocular, CNS, eczema herpeticum")),
             caption="Distribution separates chickenpox from zoster"),
        pics(("varicella", "Varicella: vesicles in different stages"), ("hsv", "HSV: herpes labialis and cheek lesions"), ("hfmd", "Hand, foot and mouth disease"), n=3),
        P("<strong>Hand, foot and mouth disease</strong>: oral vesicles or ulcers plus a rash on hands and feet, sometimes buttocks. Lesions are maculopapular or vesicular. Treatment is supportive. Keep the child hydrated, since mouth ulcers make drinking painful."),
        callout("clin", P("VZV needs infection-control precautions, especially disseminated disease. Zoster pain before a unilateral dermatomal eruption is the classic clue.")),
        src=SRC(S_I)),
    topic("Bacterial and treponemal rashes",
        cols(("Scarlet fever", UL("Fever plus <b>sore throat</b>", "Fine erythematous <b>sandpaper</b> rash", "<b>Strawberry tongue</b> sometimes", "Think <b>group A streptococcus</b>")),
             ("Meningococcemia", UL("Fever plus <b>petechiae or purpura</b>", "<b>Non-blanching</b>, spreads fast", "Deteriorates <b>within hours</b>", "<b>Medical emergency</b>: assess and treat urgently")),
             ("Secondary syphilis", UL("Diffuse <b>symmetric</b> maculopapular rash", "<b>Palms and soles</b> involved", "Generalized lymphadenopathy", "Sexual history and epidemiology are key"))),
        pics(("scarlet", "Scarlet fever: sandpaper rash"), ("meningococcemia", "Meningococcemia: purpura"), ("syphilis", "Secondary syphilis on the palms"), n=3),
        src=SRC(S_I)),
    topic("Red flags, precautions and public health",
        table(["Situation", "Why it matters", "Action"],
              ["Fever + non-blanching petechiae or purpura", "Meningococcemia deteriorates within hours", "<b>Treat urgently</b>. Do not wait for tests"],
              ["Fever + cough, coryza, conjunctivitis + spreading rash", "Measles is airborne", "<b>Airborne precautions</b>, public health"],
              ["Vesicles, especially disseminated", "VZV spreads", "Infection-control precautions"],
              ["Rubella or parvovirus exposure in pregnancy", "Fetal risk", "Flag and assess the pregnant contact"],
              ["Parvovirus in a hemolytic disorder", "Red cell production stops", "Check counts"],
              ["Rash plus mucosal involvement", "SJS/TEN or blistering disease", "Urgent assessment"]),
        callout("key", P("<b>Fever + rash emergencies</b> (Nicole's Notes): Rocky Mountain spotted fever, meningococcemia, necrotizing fasciitis, toxic shock syndrome (staph, GAS), endocarditis.<br>"
                         "<b>Palms and soles: CaRS</b> = Coxsackie (hand, foot and mouth), Rocky Mountain spotted fever, syphilis.<br>"
                         "<b>Kawasaki: CRASH and Burn</b> = conjunctivitis, rash, adenopathy (cervical), strawberry tongue, hands (erythema, swelling), burn (fever 5 days). Risk of coronary artery aneurysm."),
                title="Cross-links from Nicole's Notes"),
        src=SRC(S_I, S_N)),
    ],
    cases_block=("ID cases from the lecture", "Name the diagnosis, then reveal.",
        [("High fever, cough and conjunctivitis. The rash starts on the face and spreads downward.", P("<strong>Measles.</strong> Airborne precautions and notify public health.")),
         ("A toddler's high fever resolves, then a rash appears on the trunk.", P("<strong>Roseola (HHV-6).</strong> Rash appears as the fever breaks.")),
         ("Sore throat, strawberry tongue and a sandpaper rash.", P("<strong>Scarlet fever</strong>, group A streptococcus. Kawasaki also gives a strawberry tongue, so check for 5 days of fever, conjunctivitis and hand changes.")),
         ("Fever with rapidly progressive non-blanching petechiae.", P("<strong>Meningococcemia.</strong> Emergency. Treat urgently.")),
         ("Diffuse rash on the palms and soles with generalized lymphadenopathy.", P("<strong>Secondary syphilis.</strong> Take a sexual history. CaRS covers the other palm and sole causes."))]),
    recall=[("Rash face to trunk to limbs with cough, coryza, conjunctivitis?", "Measles."),
            ("Maculopapular rash with posterior auricular and suboccipital nodes?", "Rubella. Big concern in pregnancy."),
            ("Slapped cheeks, then a lacy body rash?", "Parvovirus B19 (fifth disease)."),
            ("Who is at risk from parvovirus B19?", "Pregnant patients and patients with hemolytic disorders."),
            ("Chickenpox versus zoster?", "Chickenpox: diffuse itchy vesicles in different stages. Zoster: painful grouped vesicles in one dermatome."),
            ("Mouth ulcers plus rash on hands, feet and buttocks?", "Hand, foot and mouth disease (Coxsackie). Supportive care, hydration."),
            ("Palms and soles mnemonic?", "CaRS: Coxsackie, Rocky Mountain spotted fever, syphilis.")]))

# ---------------- Tab 4: put it together ----------------
TABS.append(dict(key="together", label="Put it together",
    lede="One approach for any rash, the look-alike pairs examiners love, and practice cases.",
    topics=[
    topic("Approach to any rash",
        flow(("Is the patient sick?", "Fever, hypotension, mucosal involvement, painful skin, non-blanching rash"),
             ("Describe", "Noun, adjectives, arrangement, distribution"),
             ("Name the family", "Maculopapular, vesiculobullous, papulosquamous, urticarial, petechial"),
             ("Use the history", "Timing, drugs, infection, exposures, contacts, travel, sexual history"),
             ("Decide", "Differential, precautions, public health, urgent treatment"), down=False),
        callout("key", P("It is often impossible to find the cause of a rash from appearance alone. Many unrelated conditions look alike. <b>Use the history as the tiebreaker.</b>")),
        src=SRC(S_D, S_A)),
    topic("Morphology families",
        table(["Family", "Primary lesion", "Think of"],
              ["Maculopapular / exanthematous", "Macules and papules, often confluent", "Viral exanthems (measles, rubella, roseola, parvovirus), secondary syphilis, morbilliform drug eruption"],
              ["Vesiculobullous", "Vesicles, bullae", "HSV, varicella, zoster, hand foot and mouth, contact dermatitis, bullous pemphigoid, SJS/TEN"],
              ["Papulosquamous", "Papules and plaques with scale", "Psoriasis, tinea corporis, eczema, seborrheic dermatitis, lichen planus"],
              ["Urticarial", "Wheals", "Urticaria (allergic, spontaneous, infection-related)"],
              ["Eczematous", "Ill-defined red plaques, scale, crust, ooze", "Atopic, contact (irritant, allergic), stasis, seborrheic dermatitis"],
              ["Petechial / purpuric", "Non-blanching spots", "Meningococcemia, vasculitis (palpable purpura)"],
              ["Sandpaper", "Fine rough erythema", "Scarlet fever"]),
        src=SRC(S_D, S_I)),
    topic("Look-alike pairs",
        table(["Pair", "How to separate them"],
              ["Morbilliform drug eruption vs viral exanthem", "Nearly identical. Drug: 5 to 14 days after a new drug, more itch. Viral: prodrome, sick contacts"],
              ["IgE drug hives vs infection-related hives", "IgE: minutes to hours after a dose. Infection: hours of delay, days of tolerating the course, episode lasting days"],
              ["Hive vs fixed lesion", "A hive moves and fades within 24 h with no mark. Fixed for days means not a wheal"],
              ["Histamine vs bradykinin angioedema", "Hives present: histamine. No hives, on an ACE inhibitor or family history: bradykinin"],
              ["SJS/TEN vs SSSS", "SSSS: young children, mucosa spared"],
              ["SJS/TEN vs RIME", "RIME: recent infection (<i>Mycoplasma</i>, virus), skin otherwise spared"],
              ["Chickenpox vs zoster", "Diffuse lesions in different stages vs one painful dermatome"],
              ["Tinea vs dermatitis", "Central clearing points to tinea"],
              ["Candida vs contact dermatitis", "Satellite lesions point to candida"],
              ["Eczema flare vs eczema herpeticum", "Painful punched-out crusted clusters: HSV"],
              ["Measles vs rubella", "Measles: sicker, 3 Cs, Koplik spots. Rubella: milder, posterior auricular and suboccipital nodes"],
              ["Scarlet fever vs Kawasaki", "Both give a strawberry tongue. Kawasaki: 5 days of fever, conjunctivitis, cervical nodes, hand changes"]),
        src=SRC(S_A, S_I, S_N)),
    topic("Practice: look, describe, decide",
        P("The lecture drill: 30 seconds to look, 60 seconds to describe out loud, 30 seconds to choose a morphology family and two differentials. Describe what you see before you name it."),
        sentence(("Noun", "?"), ("Adjectives", "?"), ("Arrangement", "?"), ("Distribution", "?")),
        slide("case-psoriasis", "Case 1 from the lecture."),
        src=SRC(S_D)),
    ],
    cases_block=("Cases", "Describe with the four parts, pick the family, then reveal.",
        [("A 34-year-old man has 6 months of rough, scaly lesions on both elbows, knees and scalp. They are sharply demarcated, red, raised, 3 to 8 cm, with thick silvery-white scale. Two fingernails are pitted.",
          table(["Part", "Description"], ["Noun", "Multiple plaques"], ["Adjectives", "Erythematous, sharply demarcated, thick silvery-white scale"],
                ["Arrangement", "Scattered, some linear (Koebner phenomenon)"], ["Distribution", "Symmetric extensor sites, scalp, nail pitting"], cls="plain")
          + P("Family: <strong>papulosquamous</strong>. Most likely: <strong>plaque psoriasis</strong>. Consider eczema, tinea corporis, seborrheic dermatitis, lichen planus. Ask about joint symptoms and examine the nails.")),
         ("A 68-year-old woman has 3 days of burning pain on her right flank. A band of grouped small blisters on a red base runs from mid-back toward the abdomen and stops at the midline. Some vesicles are cloudy. The skin is tender.",
          table(["Part", "Description"], ["Noun", "Grouped vesicles, some cloudy or pustular"], ["Adjectives", "Erythematous base, painful and tender"],
                ["Arrangement", "Clustered, zosteriform band"], ["Distribution", "Unilateral right flank, dermatomal, stops at midline"], cls="plain")
          + P("Family: <strong>vesiculobullous</strong>. Most likely: <strong>herpes zoster</strong>. Consider HSV, contact dermatitis, impetigo. Clue: neuropathic pain before a unilateral dermatomal eruption.")),
         ("A 45-year-old woman started a new antibiotic 9 days ago. She now has a symmetric, itchy, red rash of macules and papules on her trunk. The same spots have been there for 3 days. Her mouth and eyes are normal and she feels well.",
          P("<strong>Morbilliform drug eruption</strong>: most common drug rash, type IV, 5 to 14 days in, fixed spots, no mucosal involvement. Red herring: a viral exanthem looks the same, so the drug timeline decides. Watch for mucosal involvement or painful skin, which would point to SJS/TEN.")),
         ("A 6-year-old has red, itchy plaques in both elbow creases. One plaque on his cheek developed painful, punched-out, crusted erosions over 2 days and he has a fever.",
          P("<strong>Eczema herpeticum</strong>: HSV on pre-existing atopic dermatitis. Painful, punched-out crusted clusters. Red herring: honey-coloured crust would point to impetigo, and annular clearing to tinea. This is a severe HSV presentation.")),
         ("A 52-year-old on lisinopril has had two episodes of lip swelling that lasted 2 days each. No hives, no itch, no new foods.",
          P("<strong>Bradykinin-mediated angioedema</strong> from the ACE inhibitor. No hives argues against histamine. Rare but dangerous."))]),
    recall=[("First question in any rash?", "Is the patient sick? Fever, hypotension, mucosal involvement, painful skin, non-blanching rash."),
            ("Which family: thick-scaled well-demarcated plaques?", "Papulosquamous."),
            ("Why is history more useful than morphology for hives?", "Many unrelated causes look identical. Timing and tolerance reveal the trigger.")]))


JS = None
THEME = None


def render():
    sys.path.insert(0, str(ROOT / "scripts" / "summaries" / "block4"))
    import build_b4  # noqa: E402  (reuse its tab, search and theme scripts)
    o = ['<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
         f"<title>{TITLE}: Lecture Note</title>",
         '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;700&display=swap">',
         "<!-- Generated by scripts/notes/rashes.py. Edit that file, not this one. -->",
         f"<style>{CSS}{EXTRA_CSS}</style></head><body data-w=\"rashes\">", f"<script>{build_b4.THEME}</script>", '<div class="wrap">',
         f'<header><h1>{TITLE}</h1><p class="lede">{LEDE}</p>'
         '<div class="legend"><span><b>Highlighted</b> = high yield</span><span>Tap any photo to enlarge.</span><span>Each tab ends with cases and a quick self-test.</span></div>'
         '<details class="lectures"><summary>Lectures and sources</summary><ul class="src-list">'
         "<li>Describing the Rash: Morphology, Configuration and Distribution. Dr. Isabel Bustamante, Dermatology, LHSC</li>"
         "<li>Introduction to Allergic Rashes. Dr. Brian Lee, Clinical Immunology and Allergy, Western</li>"
         "<li>Rash from an Infectious Diseases Perspective. Dr. Mahshid Mohammadi</li>"
         "<li>Nicole's Notes, Block 4: hypersensitivity types, fever and rash emergencies, CaRS, Kawasaki, airborne precautions</li>"
         "<li>Some slide figures are AI-generated teaching illustrations, as labelled in the original deck</li></ul></details></header>",
         '<div class="bar"><div class="search"><input id="q" type="search" placeholder="Search, e.g. Koplik, Nikolsky or angioedema" aria-label="Search this note"><span class="count" id="count" aria-live="polite"></span></div>',
         '<div class="tabs" role="tablist" aria-label="Topics">' + "".join(
             f'<button role="tab" id="t-{t["key"]}" aria-controls="p-{t["key"]}" aria-selected="{str(i == 0).lower()}"{"" if i == 0 else " tabindex=\"-1\""}>{html.escape(t["label"])}</button>'
             for i, t in enumerate(TABS)) + "</div></div>"]
    for i, t in enumerate(TABS):
        k = t["key"]
        topics = [x.replace("{tab}", k) for x in t["topics"]]
        toc = "".join(f'<li><a href="#{m.group(1)}">{html.escape(html.unescape(m.group(2)))}</a></li>'
                      for m in (re.search(r'id="([^"]+)" data-title="([^"]+)"', x) for x in topics))
        o.append(f'<section class="panel" id="p-{k}" role="tabpanel" aria-labelledby="t-{k}"{"" if i == 0 else " hidden"}>')
        o.append(f'<div class="phead"><h2>{html.escape(t["label"])}</h2><p class="plede">{t["lede"]}</p><ul class="toc">{toc}</ul></div>')
        o += topics
        if t.get("cases_block"):
            o.append(cases(*t["cases_block"][:2], *t["cases_block"][2]))
        if t.get("recall"):
            o.append(cases("Quick recall", "Answer in your head, then check.", *[(html.escape(a), html.escape(b)) for a, b in t["recall"]]))
        o.append("</section>")
    o.append(f"</div><script>{build_b4.JS}</script></body></html>\n")
    return "\n".join(o)


if __name__ == "__main__":
    OUT.write_text(render())
    print("wrote", OUT.name, "tabs:", len(TABS), "topics:", sum(len(t["topics"]) for t in TABS))
