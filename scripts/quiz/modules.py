"""Official module for each course objective, so the answer feedback can say what to study.

Objective ids look like "W9 3.2" (week 9, objective group 3, objective 2). Weeks 8 and 13 to 15 also
use "O<n>" ids, numbered across the week, so those weeks list ranges instead.

Names are the online module titles on each Elentra week page (read 2026-12-13, list kept in
project files at syllabus/elentra-modules.md). The syllabus on file has no module appendix, so each
objective group was matched to the module that teaches it by reading the objectives. Objective
numbers do not follow the module order on Elentra.

A value can be a name (a module in the objective's own week) or a (week, name) pair when the module
sits in another week. Groups taught only in class sessions, with no online module, say so in brackets.
"""
import re

CLASS = " (class session)"

# week -> {objective group number: module}
BY_NUMBER = {
    1: {3: "Introduction to MCC Clinical Presentations",
        5: "Tasks of a Physician 1: Patient Centered Approach",
        6: "Tasks of a Physician 2: Approach to Diagnostics",
        7: "Tasks of a Physician 2: Approach to Diagnostics",
        8: "Tasks of a Physician 3: Approach to Psychological and Socioeconomic Factors",
        9: "Tasks of a Physician 4: Rational, Effective and Evidence-based Management Planning",
        10: "Introduction to Population Health and SDH", 11: "Introduction to Population Health and SDH",
        12: "Introduction to Population Health and SDH", 13: "Introduction to Population Health and SDH",
        14: "Introduction to Ethics",
        15: "Physicians and the Practice of Medicine: Challenges and Changes in History",
        16: "Introduction to Cultural Competence"},
    2: {2: "Homeostasis", 3: "Homeostasis",
        4: "Cellular Communication 1 and 2",
        5: "Histology of Cells and Epithelia", 6: "Histology of Cells and Epithelia",
        7: "Histology of Cells and Epithelia",
        8: "Foundations in Anatomy",
        9: "Introduction to Reading Radiologic Images and Ultrasound",
        10: "Introduction to Evidence Based Medicine"},
    3: {1: "Introduction to Medical Genetics", 2: "Family History", 3: "Genetic Screening", 4: "Family History",
        5: "Nurturing Futures: A Physician's Guide to Childhood Development",
        6: "Nurturing Futures: A Physician's Guide to Childhood Development",
        7: "Developmental Milestones",
        8: "Approach to Genetic Testing", 9: "Approach to Genetic Testing",
        11: "Fundamentals of Infant Feeding", 12: "Fundamentals of Infant Feeding", 13: "Fundamentals of Infant Feeding",
        14: "Introduction to Medical Genetics"},
    4: {3: "Adolescent Development", 4: "Adolescent Development", 5: "Common Childhood Behaviours",
        7: "ADHD Primer", 8: "The Child with a (Dis)Ability", 11: "Introduction to Vaccines"},
    5: {2: "Adult Screening: Diagnostic Pathway", 3: "Approach to Anxiety and Stress",
        4: "Social Determinants of Health and Health Equity", 6: "Diagnostics and Choosing Wisely",
        7: "Introduction to Laboratory Medicine", 8: "Adult Screening and Preventative Care Principles",
        9: "Body Systems Integration", 11: "Adult Screening and Preventative Care Principles"},
    6: {1: "Introduction to Lumps and Bumps", 2: "Introduction to Lumps and Bumps",
        3: "Approach to Diagnostic Pathway", 4: "Approach to Neoplasia",
        5: "Communication of Pathology Report to Patient", 6: "Cancer: From Macro to Molecular",
        7: "Cancer: From Macro to Molecular", 8: "Well Person Care and Screening for Cancer",
        9: "Cancer Genetics", 10: "Well Person Care and Screening for Cancer",
        12: "Interprofessional cancer care" + CLASS},
    7: {1: "Growing Older: Normal Aging to Disease", 2: "Periodic Health Encounter for Older Adults",
        3: "Comprehensive Geriatric History Explained", 4: "Approach to Cognitive Testing",
        5: "Mental Health Through Aging", 6: "Introduction to Neurofunction", 7: "Approach to Cognitive Decline",
        8: "Introduction to Delirium", 9: "Frailty and Falls",
        10: "Interdisciplinary Teams and Community Resources for Older Adults"},
    9: {1: "Approach to Microcytic Anemia", 2: "Hemoglobinopathy", 3: "Approach to Normocytic Anemia",
        4: "Approach to Macrocytic Anemia", 6: "Approach to Hemolytic Anemia",
        7: "Pharmacological Treatment of Anemias", 8: "Approach to Macrocytic Anemia",
        9: "Approach to Fatigue: The \"Bloody\" Online Lab", 10: "Myelodysplastic Syndrome",
        13: "Introduction to Quality Improvement"},
    10: {1: "Hemostasis", 2: "Hemostasis", 3: "Approach to Thrombocytopenia", 4: "Approach to Coagulopathy in Adults",
         5: "Coagulopathy in Children", 6: "Thrombosis", 7: "Pharmacology and Reversal of Anticoagulant",
         8: "Thrombosis", 9: "Approach to Massively Bleeding Patient", 10: "Coagulopathy in Children",
         11: "Coagulopathy in Children"},
    11: {1: "Approach to Leukocytosis", 2: "Approach to Leukopenia", 3: "Approach to Leukemia",
         4: "Leukemia in Pediatrics", 5: "Approach to Erythrocytosis and Approach to Thrombocytosis",
         6: "Myeloproliferative Neoplasm", 7: (12, "Pharmacological Treatment of Hematological Cancer"),
         8: (12, "Pharmacological Treatment of Hematological Cancer"),
         9: "Specialized Testing for Hematological Malignancies",
         11: (10, "Clinical Epidemiology: Critical Appraisal")},
    12: {1: "Classification and Diagnostic Testing for Lymphoma", 2: "Approach to Lymphadenopathy",
         3: "Approach to Lymphadenopathy", 4: "Classification and Diagnostic Testing for Lymphoma",
         5: "Approach to Lymphoma", 6: "Approach to Mediastinal Mass", 7: "Multiple Myeloma", 8: "Multiple Myeloma",
         12: "Principles of Radiation Oncology"},
    13: {5: "Approach to Public Health and Outbreak Investigation"},
    14: {1: "Introduction to Sepsis", 6: "Pathology of Chronic Inflammation"},
    15: {1: (14, "A Generalist's Approach to Immunodeficiency"),
         3: "Approach to Allergy (diagnostic pathway and management)"}}

# week -> [(first O number, last O number, module)] for the "O<n>" ids
BY_RANGE = {
    8: [(1, 6, "Pharmacodynamics: How Drugs Work"), (7, 9, "Pharmacokinetics: How Our Body Deals with Drugs"),
        (10, 15, "Prescribing 1: Patient-Centered Management Planning"),
        (16, 25, "Introduction to Basic and Clinical Pharmacology"),
        (26, 34, "Principles of Clinical Pharmacology"),
        (35, 36, "Prescribing 3: Individual Variability in Drug Response"),
        (37, 39, "Therapeutics Across Lifespan (Paeds, Geriatics, Adult)"),
        (40, 50, "Prescribing 2: Principles of Adverse Drug Event and Patient Safety"),
        (51, 55, "Prescribing 4: Safety, Effectiveness and Adherence to Prescribed Medications"),
        (56, 59, "Prescribing 1: Patient-Centered Management Planning")],
    13: [(1, 3, "Classification of Different Microbes"),
         (4, 10, "Staph aureus, Group A strep and E. coli" + CLASS),
         (11, 19, "Respiratory viruses: SARS-CoV-2, influenza and RSV" + CLASS),
         (20, 25, (12, "OPTIONAL - Innate Immunity: Function of White Blood Cells")),
         (26, 32, "Utilizing the Microbiology Lab"), (33, 38, "Interpreting Microbiologic Investigations"),
         (39, 43, "Infection Foundations: Antibiotics"), (44, 48, "Antiviral and Antifungal Treatments"),
         (49, 49, "Basics of Transmission of Infectious Agents")],
    14: [(1, 2, "Thermoregulation: A Physiological Perspective"), (3, 7, "Approach to a Patient with Fever"),
         (8, 12, "Describing the rash" + CLASS), (13, 13, "Respiratory infections" + CLASS),
         (14, 19, "Pathology of Acute Inflammation Refresher (Abscess)"),
         (20, 20, "Thermoregulation: A Physiological Perspective")],
    15: [(1, 5, "Vaccine Adverse Events"), (6, 7, "Vaccine Hesitancy"),
         (8, 12, (14, "Approach to Fever in the Immunocompromised Patient"))]}

# Single objectives whose module differs from the rest of their group.
BY_ID = {
    "W2 4.1": "Cellular Communication 1",
    "W2 5.4": "Histology of Cells and Epithelia",
    "W2 5.5": "Histology of Connective Tissue", "W2 5.10": "Histology of Connective Tissue",
    "W2 5.6": "Histology of Cartilage & Bone", "W2 5.7": "Histology of Cartilage & Bone",
    "W2 5.9": "Histology of Cartilage & Bone",
    "W2 5.12": "Histology of Muscle Tissue", "W2 5.13": "Histology of Muscle Tissue",
    "W2 6.3": "Histology of Muscle Tissue",
    "W2 5.14": "Histology of Nerves & Supporting Cells", "W2 6.4": "Histology of Nerves & Supporting Cells",
    "W2 7.3": "Histology of Connective Tissue",
    "W2 8.4": "Introduction to the Body Systems",
    "W4 4.4": "School Age Development",
    "W4 A": "Periodic Health Encounter: Approach to the Well Child and Adolescent",
    "W4 B": "Periodic Health Encounter: Approach to the Well Child and Adolescent",
    "W4 C": "Periodic Health Encounter: Approach to the Well Child and Adolescent",
    "W4 11.2": "Introduction to Immunology", "W4 11.4": "Vaccine Preventable Disease in Canada",
    "W4 11.5": "Introduction to Immunology", "W4 11.6": "Introduction to Immunology",
    "W4 11.7": "Introduction to Immunology",
    "W5 7.2.1": "Approach to Abnormal Tests: Lab", "W5 7.2.3": "Approach to Abnormal Tests: Lab",
    "W5 7.2.5": "Approach to Abnormal Tests: Lab", "W5 7.2.6": "Approach to Abnormal Tests: Lab",
    "W5 7.4": "Approach to Abnormal Tests: Lab",
    "W5 9.2": "An Introduction to Blood Pressure Regulation", "W5 9.3": "An Introduction to Blood Pressure Regulation",
    "W5 9.4": "An Introduction to Body Fluids Regulation",
    "W5 9.5": "Introduction to the Nervous System", "W5 9.7": "Introduction to the Nervous System",
    "W5 9.8": "Cellular Stress, Inflammation and Repair", "W5 9.9": "Cellular Stress, Inflammation and Repair",
    "W5 9.10": "Cellular Stress, Inflammation and Repair", "W5 9.11": "Cellular Stress, Inflammation and Repair",
    "W5 9.12": "Cellular Stress, Inflammation and Repair",
    "W5 9.14": "Approach to Abnormal Tests: Clinical",
    "W6 3.5": "Communication of Pathology Report to Patient", "W6 3.6": "Communication of Pathology Report to Patient",
    "W6 6.3": "Cancer Genetics",
    "W6 7.1": "Well Person Care and Screening for Cancer", "W6 7.5": "Well Person Care and Screening for Cancer",
    "W6 7.11": "Well Person Care and Screening for Cancer", "W6 7.10": "Approach to Neoplasia",
    "W10 11.3": "Coagulopathy in Children",
    "W11 8.2": (12, "Principles of Radiation Oncology"),
    "W11 9.5": "Approach to Leukemia",
    "W13 5.1": "Basics of Transmission of Infectious Agents", "W13 5.7": "Basics of Transmission of Infectious Agents",
    "W13 5.2": "Infection Prevention in Hospitals",
    "W15 M1": "Approach to Allergic Reactions & Atopy from Multiple Lenses",
    "W15 M2": "Approach to Allergy (diagnostic pathway and management)",
    "W15 M3": "Approach to Allergy (diagnostic pathway and management)",
    "W15 M4": "Introduction to Autoimmunity", "W15 M5": "A Generalist's Approach to Autoimmunity"}


def _find(oid, w):
    if oid in BY_ID:
        return BY_ID[oid]
    m = re.match(r"W\d+ (.+)$", oid)
    rest = m.group(1) if m else ""
    o = re.match(r"O(\d+)$", rest)
    if o:
        n = int(o.group(1))
        for a, b, name in BY_RANGE.get(w, []):
            if a <= n <= b:
                return name
        return ""
    n = re.match(r"(\d+)\.", rest)
    return BY_NUMBER.get(w, {}).get(int(n.group(1)), "") if n else ""


def module_at(oid):
    """(week, module) for one objective id, or None when it is not known."""
    m = re.match(r"W(\d+) ", oid)
    if not m:
        return None
    w = int(m.group(1))
    v = _find(oid, w)
    if not v:
        return None
    return v if isinstance(v, tuple) else (w, v)


def module(oid):
    """Module name for one objective id, or "" when it is not known."""
    v = module_at(oid)
    return v[1] if v else ""


# The "Study this" box names one module: the one for the question's first (main) objective. A second
# objective often pointed at a loosely related module, so it is no longer shown (audit, 2026-12-14).
# Questions whose main objective still points at the wrong module are fixed here, by "<slug>#<n>".
STUDY = {
    "block-1-test-2#8": (1, "Tasks of a Physician 2: Approach to Diagnostics"),
    "summative-practice-exam-1#8": (3, "Introduction to Medical Genetics"),
    "block-1-test-2#39": (4, "Common Childhood Behaviours"),
    "week-4-bank#25": (4, "Common Childhood Behaviours"),
    "week-4-bank#17": (4, "Social Pediatrics"),
    "week-7-bank#30": (7, "Frailty and Falls"),
    "summative-practice-exam-1#65": (4, "Introduction to Vaccines"),
    "summative-practice-exam-1#119": (11, "Myeloproliferative Neoplasm"),
    "week-9-question-bank#5": (9, "Approach to Hemolytic Anemia"),
    "week-15-question-bank#19": (13, "Antiviral and Antifungal Treatments"),
    "block-4-practice-test-1#1": (13, "Staph aureus, Group A strep and E. coli" + CLASS),
    "block-2-test-2#10": (5, "Cellular Stress, Inflammation and Repair"),
    "week-5-bank#26": (5, "Cellular Stress, Inflammation and Repair"),
    "block-2-test-2#6": (5, "Body Systems Integration"),
    "block-1-test-2#13": (2, "Introduction to Evidence Based Medicine"),
}
