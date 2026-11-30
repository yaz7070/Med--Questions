from lib import T, trunk, head, col, fork, DX, IF, jump, tree, table, panel, refs, chart

SLUG = "fever-workup-map"
TITLE = "Fever Workup Map"
INTRO = ("Week 14 in five charts: confirm the fever, work it up, catch sepsis, read the inflammation, and think about the immune system. "
         "Gray boxes are tests or decisions. Coloured boxes are answers, and each one starts with a line saying what it is.")

# ---------------- 1. Is it fever? ----------------
c1 = chart("fever", 1, "Is it fever?",
    "Fever is a regulated rise in the hypothalamic set point. Hyperthermia is heat the body cannot get rid of. They look alike but behave differently.",
    trunk(T("Measure it the right way for the age"), T("Has the hypothalamic set point moved?")),
    fork(
        col(head("Yes: set point raised"),
            DX("Fever", "A raised core temperature, often part of the defence against infection.", [
                ("How", "Pyrogen (LPS) → IL-1, IL-6, TNF-α → <b>PGE2</b> → set point rises → heat seeking, shivering"),
                ("Ceiling", "Rarely above 41 °C"), ("Antipyretics", "Work: they block COX and PGE2"),
                ("Causes", "Infection, inflammation, trauma, cancer, cell death")])),
        col(head("No: set point normal"),
            DX("Hyperthermia", "Heat production outruns heat loss with a normal set point.", [
                ("Ceiling", "Sometimes passes 41 °C"), ("Antipyretics", "Do not work"), ("Rhythm", "No normal daily swing"),
                ("Causes", "Drugs, exercise, heat exposure")], k="w")),
    ),
    refs(
        panel("Fever cutoffs by age", table(["Who", "Site", "Fever"],
            ["Children", "Rectal is the gold standard", "38 °C"], ["Adults", "Oral or tympanic", "≥37.2 °C at 6 AM or ≥37.8 °C any time"],
            ["Frail older adults", "Oral or tympanic", "Single ≥37.8, persistent ≥37.2, or ≥1.1 °C above baseline"])),
        panel("By duration", table([], ["Acute &lt;7 days", "Viral: viral infections. Bacterial: skin and soft tissue infections. Either: UTI, pneumonia"], ["Subacute 1 to 2 weeks", "Intra-abdominal abscess"], ["Chronic &gt;2 weeks", "TB, HIV, cancer, connective tissue disease"])),
        panel("Temperature control", table([], ["Sensors", "Thermoreceptors in skin, cord, viscera, brain"], ["Integrator", "Hypothalamus: anterior loses heat, posterior keeps it"], ["Make heat", "Shiver, vasoconstrict, brown fat"], ["Lose heat", "Sweat, vasodilate, pant"], ["Heart rate", "Up about 4.4 bpm per 1 °C"]), wide=True)),
)

# ---------------- 2. Work it up ----------------
c2 = chart("workup", 2, "Work up the fever",
    "Two rules: not every fever is an infection, and not every infection has a fever. Stay safe, check stability, then find the source.",
    trunk(T("Safety check", "Do I need PPE? COVID, varicella, measles, TB"), T("Is the patient stable?", "Vitals, looks unwell, sepsis screen: qSOFA in adults, SIRS in children")),
    fork(
        col(head("Unstable or septic"),
            DX("Treat while you assess", "Cultures, source assessment, early antibiotics and fluids.", k="w"),
            jump("Go to Sepsis", "sepsis", 3)),
        col(head("Stable"),
            tree((T("History", "Fever details, localizing symptoms by system, exposures (pets, travel, sex, drugs, work, sick contacts, season), TB risk, immune status, meds, vaccines"), [
                (T("Head-to-toe exam", "Finish at the suspected source"), [
                    (T("Differential", "Infectious vs non-infectious. Site → syndrome → likely organism"), [
                        IF("Localizing source") + DX("Common infections", "Most fevers come from a handful of syndromes. Sort each one as viral, bacterial or fungal.", [("Viral", "URTI (rhinovirus, coronavirus), influenza A and B, RSV"), ("Bacterial", "UTI (KEEPS), cellulitis and soft tissue abscess (<i>S. aureus</i>, GAS), intra-abdominal infection"), ("Either", "Pneumonia: <i>S. pneumoniae</i>, <i>H. influenzae</i>, <i>Mycoplasma</i> vs influenza, RSV. Gastroenteritis: <i>Salmonella</i>, <i>Campylobacter</i>, <i>C. difficile</i> vs norovirus, rotavirus. Otitis media, pharyngitis"), ("Fungal", "Think of it with immunocompromise or soil exposure (gardening). Pneumonia: <i>Histoplasma</i>, <i>Coccidioides</i>, <i>Cryptococcus</i>, <i>Aspergillus</i>. Skin and folds: <i>Candida</i>, dermatophytes (tinea)"), ("CBC clue <sup>†</sup>", "Bacterial: neutrophilia. Viral: lymphocytosis or lymphopenia")]),
                        IF("Fever and rash") + DX("Emergencies first", "Rule out the rashes that kill.", [("List", "Meningococcemia, RMSF, necrotizing fasciitis, TSS, endocarditis")], k="w"),
                        IF("No infection fits") + DX("Non-infectious", "Inflammation, drugs, cancer, clots, endocrine.", [("Test", "RF, ANA, ANCA, TSH, Doppler or CTPA, toxidromes")]),
                    ])])]))),
    ),
    trunk(T("Investigate only if it changes management", "Sometimes none are needed. CBC, electrolytes, creatinine, liver enzymes, CRP, lactate. Cultures from the site. <b>Two sets of blood cultures</b> for bacteremia or sepsis. \"Tissue is the issue\""), open_end=False),
    refs(
        panel("Fever by age", table(["", "Children", "Older adults"],
            ["Extra history", "Prenatal (TORCH), birth (GBS, ROM &gt;18 h), vaccines, development", "Collateral if delirium, function (ADLs), vaccines"],
            ["Presentation", "Not little adults: age-based vitals", "No fever in 30 to 50% of frail adults. Delirium, falls, decline"],
            ["Worry", "Infant, looks septic, neutropenic, fever ≥5 days", "Any sudden change from baseline"],
            ["Watch for", "Kawasaki (CRASH and Burn): coronary aneurysm", "Do not treat asymptomatic bacteriuria"]), wide=True),
        panel("Young infant", table([], ["Full septic work-up", "Blood, CSF, urine, CXR"], ["Empiric cover", "<i>Listeria</i>, <i>E. coli</i>, GBS while cultures grow"])),
        panel("Palms and soles", table([], ["CaRS", "Coxsackie, Rocky Mountain spotted fever, syphilis"]))),
)

# ---------------- 3. Sepsis ----------------
c3 = chart("sepsis", 3, "Sepsis",
    "Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection. Mortality is 30 to 40%.",
    trunk(T("Suspected infection + new organ dysfunction", "Fast breathing, low O2, fast HR, low BP, low urine output, confusion. High risk: post-op, chemo, immunosuppressed, elderly"),
          T("Does the blood pressure respond to fluids?")),
    fork(
        col(head("Yes"),
            DX("Sepsis", "Inflammation is no longer local. Microcirculation fails and organs follow.", [("Organs", "Heart, lungs (ARDS), brain, kidneys, liver, clotting (DIC)")])),
        col(head("No"),
            DX("Septic shock", "Low BP that does not respond to fluids. Vessels dilate and leak.", [("Add", "Vasopressors")], k="w")),
    ),
    trunk(T("Four steps, all at once"), open_end=True),
    fork(
        col(head("1. Recognize"), DX("Early recognition", "Have a plan to not miss sepsis.", [("Clues", "Rapid decline, family worried, new confusion, looks severely unwell")])),
        col(head("2. Antibiotics"), DX("Early antibiotics", "Nothing saves lives like them.", [("Delay", "About 8% more mortality per hour"), ("Cultures", "First, only if they do not delay the drug")], k="w")),
        col(head("3. Source"), DX("Source control", "Find it and remove it.", [("How", "Drain, debride, remove infected lines or devices")])),
        col(head("4. Support"), DX("Life support", "Buys time. Does not fix the cause.", [("Tools", "Pressors, ventilation, dialysis, sedation")])),
    ),
)

# ---------------- 4. Inflammation ----------------
c4 = chart("inflammation", 4, "Read the inflammation",
    "Each cardinal sign has a reason: redness from vasodilation, heat from core blood, pain from mediators, swelling from fluid, then loss of function.",
    trunk(T("How long has it been there?")),
    fork(
        col(head("Acute", "Hours to days. Neutrophils"),
            tree((T("What does the exudate look like?"), [
                IF("Pus") + DX("Purulent", "Pyogenic bacteria (staph) cause liquefactive necrosis. Pus walled off is an abscess.", [("Treat", "Incision and drainage. Antibiotics reach it poorly")]),
                IF("Fibrin") + DX("Fibrinous", "Highly leaky vessels let fibrinogen out.", [("Example", "Pericarditis after MI (Dressler), uremia, SLE")]),
                IF("Thin, cell-poor fluid") + DX("Serous", "Fluid in a body space.", [("Names", "Effusion, ascites, blister")]),
                IF("Hole in a mucosa") + DX("Ulcer", "Local defect through a mucosal surface.", [("Example", "Peptic ulcer, IBD, canker sore")]),
            ]))),
        col(head("Chronic", "Weeks to months, with repair"),
            DX("Chronic inflammation", "Ongoing inflammation with attempts at repair.", [("Causes", "Persistent infection (TB), autoimmunity, toxins (silica)"), ("Cells", "Macrophages (dominant), lymphocytes, plasma cells (clock-face), eosinophils")]),
            tree((T("Macrophages walling something off?"), [
                IF("Yes") + DX("Granuloma", "Epithelioid macrophages ringed by T cells, sometimes giant cells.", [("Caseating", "TB"), ("Others", "Fungi, cat scratch, sarcoidosis, Crohn, foreign body")], alert="Rule out TB before starting immunosuppression."),
            ]))),
    ),
)

# ---------------- 5. Immune system ----------------
c5 = chart("immune", 5, "Is the immune system working?",
    "Recurrent, severe or unusual infections point to an immune defect. The kind of infection tells you which part failed.",
    trunk(T("Red flags", "Recurrent ear, sinus or lung infections, need for IV antibiotics, failure to thrive, persistent thrush, deep abscesses, family history"),
          T("Born with it, or acquired?")),
    fork(
        col(head("Primary", "Germline defect"),
            tree((T("Which infections?"), [
                IF("Abscesses, catalase + bugs, <i>Aspergillus</i>") + DX("Phagocyte defect", "Neutrophils cannot kill what they eat.", [("Classic", "Chronic granulomatous disease (NADPH oxidase)"), ("Test", "DHR assay")]),
                IF("<i>Neisseria</i>, encapsulated bacteria") + DX("Complement defect", "Missing opsonins or MAC. Any age.", [("Clue", "Autoimmunity (early), recurrent <i>Neisseria</i> (terminal)")]),
                IF("First 6 months, opportunistic infections") + DX("T cell defect", "The most severe immunodeficiency.", [("Classic", "SCID: newborn screen (TRECs)"), ("Treat", "Bone marrow transplant")], k="w"),
                IF("After 6 months, sinopulmonary, <i>Giardia</i>") + DX("Antibody defect", "Maternal antibody has waned.", [("Common", "IgA deficiency: mild, most common"), ("CVID", "Most common symptomatic. IgG replacement")]),
            ]))),
        col(head("Secondary", "Most common in practice"),
            DX("Acquired causes", "Something suppresses a normal system.", [("Causes", "Cancer, drugs, HIV, asplenia, malnutrition, age"), ("Drugs", "Steroids, anti-TNF, rituximab, calcineurin and JAK inhibitors")]),
            DX("HIV", "Kills CD4 T cells.", [("Course", "Acute illness → about 8 years latent → AIDS"), ("AIDS", "PJP, Kaposi sarcoma, wasting")])),
    ),
    trunk(T("Febrile and immunocompromised?", "Same differential + opportunistic infections + timing. Fever is sometimes absent on cytokine blockers"), open_end=False),
    refs(
        panel("Defect → infection", table(["Defect", "Think of"], ["Neutropenia", "Bacteria, moulds"], ["CD4 &lt;200", "PJP"], ["CD4 &lt;50", "MAC, CMV retinitis"], ["Diabetes", "Poor neutrophil chemotaxis and killing"], ["Stem cell transplant", "Neutropenia → NK recovery → CD4 recovery"])),
        panel("Prevention", table([], ["Vaccines", "Give before immunosuppression"], ["Live vaccines", "Generally unsafe once immunosuppressed"], ["Prophylaxis", "TMP-SMX for PJP in HIV and transplant"])),
        panel("Opportunistic infections", table(["Organism", "Who", "Key point"],
            ["TB", "Foreign born, contacts, prison, HIV", "Cough &gt;3 weeks. 3 sputum samples. 4-drug therapy"],
            ["MAC", "CD4 &lt;50, lung disease", "Azithromycin + rifampin + ethambutol"],
            ["CMV", "Transplant, HIV", "Colitis, retinitis, pneumonia. Ganciclovir"],
            ["<i>Cryptococcus</i>", "HIV", "Meningitis. Amphotericin B + flucytosine"],
            ["<i>Pneumocystis</i> (PJP)", "CD4 &lt;200, transplant, steroids", "Fever, dyspnea, hypoxemia. TMP-SMX"]), wide=True)),
)

CHARTS = [("fever", 1, "Is it fever?", c1), ("workup", 2, "Work up the fever", c2), ("sepsis", 3, "Sepsis", c3),
          ("inflammation", 4, "Inflammation", c4), ("immune", 5, "Immune defects", c5)]
FOOTER = "Built from Nicole's Notes and the Week 14 lectures. Rashes have their own lecture note. <sup>†</sup> Added from standard teaching. Not in Nicole's Notes or the Week 14 slides."
