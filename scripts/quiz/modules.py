"""Module for each course objective, so the answer feedback can say what to study.

Objective ids look like "W9 3.2" (week 9, module 3, objective 2). Weeks 8 and 13 to 15 also use
"O<n>" ids, numbered across the week, so those weeks list ranges instead.
Names are short topic labels written from each module's objectives, only for modules that have questions. The syllabus appendix with the
official module titles is not on file. Block 4 names follow the lecture titles in the MedNotes app
where one matches.
"""
import re

# week -> {module number: name}
BY_NUMBER = {
    1: {3: "Clinical presentations", 5: "Patient centred clinical method and the diagnostic pathway", 6: "Differential diagnosis",
        7: "Diagnostic toolkit and Choosing Wisely", 8: "Patient context, ADL and IADL",
        9: "Rational prescribing (WHO 6 steps)", 10: "Epidemiology and social determinants",
        11: "Chronic disease continuum", 12: "Prevention", 13: "Epidemiological transition", 14: "Ethics",
        15: "History of medicine", 16: "Cultural competence and refugee health"},
    2: {2: "Cell membrane and transport", 3: "Body fluids and transport", 4: "Excitable tissue: action potential, NMJ and muscle contraction",
        5: "Histology: tissues, bone, muscle and nerve", 6: "Histology: identifying tissues", 7: "Cell structure and disease",
        8: "Anatomy terms and body systems", 9: "Imaging", 10: "Evidence-based medicine and study design"},
    3: {1: "Patterns of inheritance", 2: "Family history and prenatal screening", 3: "Ontario newborn screening",
        4: "Pedigrees and inheritance", 5: "The newborn exam and congenital anomalies", 6: "Well baby: development, growth and attachment",
        7: "Developmental delay and early intervention", 8: "Cytogenetic tests and chromosome disorders",
        9: "Approach to genetic diagnosis", 11: "Infant and toddler feeding", 12: "Breastfeeding",
        13: "Infant formula", 14: "Molecular biology and protein disease"},
    4: {3: "Adolescent development and mental health",
        4: "School readiness and puberty", 5: "Childhood behaviour and school", 7: "Behaviour, function and mental health in children", 8: "Disability and giving the news",
        11: "Immunology and vaccines"},
    5: {2: "The well adult history", 3: "Mental health screening", 4: "Health equity",
        6: "Screening tests and Choosing Wisely", 7: "Lab test performance and reference intervals",
        8: "Adult screening plan", 9: "Body system integration: blood pressure, cell injury and the nervous system",
        11: "Prevention and health behaviour"},
    6: {1: "Breast mass and urgent cancer presentations", 2: "History and exam in cancer", 3: "Investigations and the pathology report",
        4: "Neoplasia terminology", 5: "Breaking bad news (SPIKES)", 6: "Cancer therapy and genetic counselling",
        7: "Cancer epidemiology, carcinogenesis and screening", 8: "Cancer risk factors and health literacy",
        9: "Ethics of cancer genetics", 10: "Cultural barriers in cancer care", 12: "Interprofessional cancer care"},
    7: {1: "Healthy aging and age-related change", 2: "Older adult screening and prevention", 3: "Comprehensive geriatric history",
        4: "Cognitive screening (MoCA)", 5: "Late-life depression", 6: "Neuroanatomy and lesion localization",
        7: "Cognitive impairment and dementia", 8: "Delirium", 9: "Frailty and falls", 10: "Interdisciplinary care and community resources"},
    9: {1: "Microcytic anemia", 2: "Hemoglobinopathies", 3: "Normocytic anemia", 4: "Macrocytic anemia", 6: "Hemolytic anemia", 7: "Treatment of anemia (iron, B12, folate, EPO)", 8: "Nutritional anemia",
        9: "CBC and the blood film", 10: "Myelodysplastic syndromes", 13: "Quality improvement"},
    10: {1: "Primary hemostasis and antiplatelets", 2: "Secondary and tertiary hemostasis", 3: "Thrombocytopenia",
         4: "Coagulopathy in adults", 5: "Bleeding in children", 6: "Venous thromboembolism", 7: "Anticoagulants",
         8: "Thromboprophylaxis", 9: "Blood transfusion", 10: "Living with a bleeding disorder", 11: "Inherited bleeding disorders"},
    11: {1: "Leukocytosis and acute leukemia", 2: "Neutropenia", 3: "The four leukemias", 4: "Childhood leukemia",
         5: "Erythrocytosis and thrombocytosis", 6: "Myeloproliferative neoplasms", 7: "Chemotherapy",
         8: "Surgery, radiation, targeted therapy and immunotherapy", 9: "Pancytopenia and bone marrow failure",
         11: "Clinical trial design"},
    12: {1: "Lymph node pathology", 2: "Lymphadenopathy in adults", 3: "Lymphadenopathy in children", 4: "Lymphoma pathology",
         5: "Lymphoma", 6: "Mediastinal mass", 7: "Monoclonal gammopathy", 8: "Multiple myeloma", 12: "Radiation therapy"},
    13: {5: "Infection control and outbreaks"},
    14: {1: "The basics of sepsis", 6: "Chronic inflammation and granulomas"},
    15: {1: "Approach to immunodeficiency", 3: "Approach to allergy"}}

# week -> [(first O number, last O number, name)] for the "O<n>" ids
BY_RANGE = {
    8: [(1, 9, "Pharmacodynamics and pharmacokinetics"), (10, 15, "Rational prescribing"),
        (16, 25, "Drug funding, access and regulation in Canada"), (26, 34, "Clinical pharmacology"),
        (35, 39, "Variable drug response across the lifespan"), (40, 50, "Adverse drug reactions and interactions"),
        (51, 55, "Deprescribing and adherence"), (56, 59, "Approach to therapeutics")],
    13: [(1, 3, "Classifying microbes"), (4, 10, "Staph aureus, Group A strep and E. coli"),
         (11, 19, "Respiratory viruses: SARS-CoV-2, influenza and RSV"), (20, 25, "Innate and adaptive immunity"),
         (26, 32, "Utilizing the microbiology lab"), (33, 38, "Interpreting micro test results"),
         (39, 43, "Choosing antibiotics wisely"), (44, 48, "Antifungals and antivirals"), (49, 49, "Principles of transmission")],
    14: [(1, 6, "Fever and hyperthermia"), (7, 7, "Fever and hyperthermia"), (8, 12, "Describing the rash"),
         (13, 13, "Respiratory infections"), (14, 19, "Skin and soft tissue infections"), (20, 20, "Fever and hyperthermia")],
    15: [(1, 5, "Vaccine side effects and AEFIs"), (6, 7, "Vaccine hesitancy"), (8, 12, "Fever in the immunocompromised host")]}
# W15 M1 to M5 come from the module slides.
BY_ID = {"W4 A": "Well child assessment", "W4 B": "Well child assessment", "W4 C": "Well child assessment",
         "W15 M1": "Approach to allergy", "W15 M2": "Approach to allergy", "W15 M3": "Approach to allergy",
         "W15 M4": "Mechanisms of autoimmunity", "W15 M5": "Mechanisms of autoimmunity"}


def module(oid):
    """Module name for one objective id, or "" when it is not known."""
    if oid in BY_ID:
        return BY_ID[oid]
    m = re.match(r"W(\d+) (.+)$", oid)
    if not m:
        return ""
    w, rest = int(m.group(1)), m.group(2)
    o = re.match(r"O(\d+)$", rest)
    if o:
        n = int(o.group(1))
        for a, b, name in BY_RANGE.get(w, []):
            if a <= n <= b:
                return name
        return ""
    n = re.match(r"(\d+)\.", rest)
    return BY_NUMBER.get(w, {}).get(int(n.group(1)), "") if n else ""
