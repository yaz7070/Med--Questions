from lib import T, trunk, head, col, fork, DX, IF, jump, tree, table, panel, refs, chart

SLUG = "immune-dysfunction-map"
TITLE = "Immune Dysfunction Map"
INTRO = ("Week 15 in four charts: sort the reaction, work up an allergy, approach autoimmunity, and handle vaccine safety. "
         "Gray boxes are tests or decisions. Coloured boxes are answers, and each one starts with a line saying what it is.")

# ---------------- 1. Sort the reaction ----------------
c1 = chart("reaction", 1, "Sort the reaction",
    "Hypersensitivity is an overreaction to a harmless antigen. Gell and Coombs sorts it by the effector, and timing is the biggest clue.",
    trunk(T("Reaction after an exposure"), T("What drives it, and how fast?")),
    fork(
        col(head("Type I", "Minutes to an hour"),
            DX("IgE mediated", "Allergen cross-links IgE on mast cells, which release mediators.", [("Cells", "Th2, IgE, mast cells, eosinophils"), ("Examples", "Allergic rhinitis, food, immediate drug, venom, anaphylaxis")])),
        col(head("Type II"),
            DX("Antibody against cells", "IgG or IgM bind cell surfaces, then complement and phagocytes destroy them.", [("Examples", "Drug-induced cytopenia, hemolytic anemia")])),
        col(head("Type III"),
            DX("Immune complexes", "Antigen-antibody complexes lodge in vessel walls.", [("Examples", "Serum sickness: fever, rash, arthritis. Common in autoimmunity")])),
        col(head("Type IV", "Days"),
            DX("T cell mediated", "CD4 cells drive inflammation, CD8 cells kill target cells.", [("Examples", "Contact dermatitis, morbilliform rash, SJS/TEN")], alert="SJS/TEN: life-threatening drug reaction.")),
    ),
    trunk(T("Is it anaphylaxis?", "Sudden, systemic mast cell and basophil release. Any one of three criteria"), open_end=True),
    fork(
        col(head("Criterion 1"), DX("Skin or mucosa + one more", "Hives, flushing, swollen lips or tongue, plus breathing trouble or low BP.")),
        col(head("Criterion 2"), DX("Two systems after a likely allergen", "Any two: skin or mucosa, breathing, low BP, GI cramps or vomiting.")),
        col(head("Criterion 3"), DX("Low BP after a known allergen", "Adults: systolic &lt;90 or &gt;30% drop. Children: low for age or &gt;30% drop.")),
    ),
    trunk(T("Treat now", "Remove the trigger. <b>IM epinephrine</b> 0.01 mg/kg (max 0.3 mg), repeat every 5 to 15 min. Then O2, fluids, antihistamine, salbutamol, steroids"), open_end=False),
    refs(panel("Time to arrest", table([], ["Drug (iatrogenic)", "5 min"], ["Insect sting", "15 min"], ["Food", "30 min"])),
         panel("Hygiene hypothesis", '<p>Fewer early childhood infections push the immune system toward Th2, which promotes allergy. A Th1 state protects.</p>')),
)

# ---------------- 2. Work up an allergy ----------------
c2 = chart("allergy", 2, "Work up an allergy",
    "The history is the best allergy test. Testing confirms a Type I allergy you already suspect, and only makes sense with a pre-test probability.",
    trunk(T("History", "What, when, how fast, which symptoms, what treatment, has it happened before"), T("Which kind of allergy?")),
    fork(
        col(head("Allergic rhinitis", "Common, onset before 30"),
            DX("Allergic rhinitis", "IgE reaction in the nose and eyes.", [("Clue", "Itch is the giveaway. Sneezing, congestion, watery eyes"), ("Triggers", "Intermittent: pollen, mold. Persistent: dust mites, pets"), ("Treat", "Avoid, 2nd-gen antihistamine, nasal steroid, immunotherapy")])),
        col(head("Food", "Mostly childhood"),
            DX("Food allergy", "Immune reaction to a food protein.", [("Top foods", "Peanut, tree nut, milk, egg, wheat, soy, fish"), ("Not allergy", "Intolerance has a known mechanism. Aversion has none"), ("Treat", "Avoid, epinephrine auto-injector, oral immunotherapy"), ("Prevent", "Introduce allergens early, 4 to 6 months (LEAP)")])),
        col(head("Drug"),
            DX("Drug allergy", "Type B, unpredictable reaction to a drug.", [("Penicillin", "Most reported, over 90% not truly allergic"), ("Avoid", "If Type I or severe Type IV"), ("Outlook", "Immediate reactions often fade. Delayed ones persist")])),
        col(head("Venom"),
            DX("Venom allergy", "Reaction to an insect sting.", [("Grades", "Normal local → large local (&gt;10 cm) → systemic"), ("Treat", "Systemic reactions: epinephrine, venom immunotherapy")])),
    ),
    trunk(T("Test, if it changes the plan"), open_end=True),
    fork(
        col(head("Skin prick"), DX("Skin prick test", "Allergens pricked into the skin with histamine and saline controls.", [("For", "Foods, environment, penicillin"), ("Positive", "Wheal ≥3 mm over the saline control"), ("Errors", "Too close, bleeding, too shallow")])),
        col(head("Intradermal"), DX("Intradermal test", "Antigen injected under the epidermis.", [("For", "Drugs, venom")])),
        col(head("Blood"), DX("Specific IgE", "RAST or component testing measures allergen-specific IgE.", [("Component", "Predicts reactions and cross-reactivity")])),
        col(head("Challenge"), DX("Oral challenge", "The gold standard.", [("Food", "5 to 7 rising doses, 15 to 30 min apart"), ("Drug", "Single full dose, or 10% then 90%")])),
    ),
    refs(panel("Who does what", table([], ["Pharmacist", "First contact. Advises on antihistamines and follow-up. No diagnosis"], ["Family doctor", "Presumptive diagnosis, plan, referral"], ["Allergist", "Confirms the allergy, counsels, builds the plan"])),
         panel("Cross-reactivity", '<p>Needs about 70% protein homology. Birch pollen allergy causes an itchy mouth with almond.</p>')),
)

# ---------------- 3. Autoimmunity ----------------
c3 = chart("autoimmunity", 3, "Approach autoimmunity",
    "Autoimmunity is the immune system failing to recognize self and destroying self cells. The best approach is to keep it on the differential.",
    trunk(T("Clinical suspicion from history and exam", "More common in women. Symptoms follow the organ involved"), T("One organ or the whole body?")),
    fork(
        col(head("Organ-specific"),
            DX("Organ-specific", "The attack targets one organ.", [("Examples", "Type 1 diabetes, Graves, myasthenia gravis, MS")])),
        col(head("Systemic"),
            DX("Systemic", "The attack spans many organs.", [("Examples", "SLE, rheumatoid arthritis")])),
    ),
    trunk(T("What does the damage?")),
    fork(
        col(head("Antibodies"), DX("Antibody mediated", "Autoantibodies bind a self target.", [("Targets", "TSH receptor (Graves), ACh receptor (myasthenia), dsDNA (SLE), RBCs (AIHA)")])),
        col(head("T cells"), DX("T cell mediated", "T cells attack the tissue.", [("Targets", "Myelin (MS), β cells (type 1 diabetes)")])),
        col(head("Both"), DX("Rheumatoid arthritis", "Mixed antibody and T cell disease.", [("Mechanism", "Citrullinated proteins bind HLA shared epitope → ACPA"), ("Risks", "Smoking, periodontal disease")])),
    ),
    trunk(T("Confirm and treat", "Test: autoantibodies, biopsy, imaging, genetics. Treat: replace what is lost (insulin, thyroxine) or suppress (DMARDs, rituximab)"), open_end=False),
    refs(panel("How tolerance breaks", table(["Mechanism", "Example"],
            ["Self-reactive cells not deleted (Fas)", "MS, RA, lupus"], ["Infection: mimicry, superantigens", "RA and <i>P. gingivalis</i>"],
            ["Hidden antigen released by injury", "Uveitis"], ["Self-antigen modified", "Citrullination in RA"],
            ["Too much activation, too few Tregs", "MS, RA, type 1 diabetes, IBD"]), wide=True),
         panel("Normal tolerance", table([], ["Central", "Delete self-reactive cells in thymus and marrow"], ["Peripheral", "Ignorance, anergy, deletion, regulatory T cells"])),
         panel("Generalist approach", '<p>Compare an autoimmune cause with the rest of the differential for a common complaint, such as joint pain: pattern, duration, serology and response to treatment.</p>')),
)

# ---------------- 4. Vaccine safety ----------------
c4 = chart("vaccines", 4, "Vaccine safety and hesitancy",
    "An adverse event following immunization (AEFI) is any unwanted health effect within 6 weeks of a vaccine, whether or not the vaccine caused it.",
    trunk(T("Unwanted event within 6 weeks"), T("What caused it?")),
    fork(
        col(head("Vaccine component"), DX("Component reaction", "A reaction to an ingredient.", [("Example", "Anaphylaxis to PEG after an mRNA vaccine")])),
        col(head("Vaccine defect"), DX("Defective product", "A manufacturing problem.", [("Example", "Paralysis after poorly inactivated polio vaccine")])),
        col(head("Process"), DX("Error or anxiety", "How it was given, not what was given.", [("Example", "Abscess from a contaminated vial, fainting")])),
        col(head("Coincidence"), DX("Unrelated", "Would have happened anyway.", [("Example", "UTI, fracture")])),
    ),
    trunk(T("Report it", "Mandatory for providers: local public health → province → PHAC → WHO. Vaccine Injury Support Program for serious permanent injury"), open_end=False),
    refs(panel("Frequency words", table([], ["Very common", "≥10%"], ["Common", "1 to 10%"], ["Uncommon", "0.1 to 1%"], ["Rare", "1 to 10 per 10 000"], ["Very rare", "&lt;1 per 10 000"])),
         panel("Classic events", table(["Vaccine", "Event"], ["Rotavirus (live)", "Intussusception"], ["MMR (live)", "Febrile seizure, low platelets"], ["Tetanus (toxoid)", "Brachial neuritis"], ["Acellular pertussis", "Swollen limb"], ["Hepatitis B", "Anaphylaxis, very rare"])),
         panel("Talking with a hesitant parent", table([], ["Prepare", "History, barriers, interpreter, handouts"], ["Recommend", "Presumptive recommendation, then motivational interviewing"], ["Explain", "Plain language: disease risk vs vaccine risk"], ["Respect", "Extra time. Address pain. Do not dismiss refusers"], ["Remember", "Most hesitant parents under-immunize. Only 3% refuse"]), wide=True)),
)

CHARTS = [("reaction", 1, "Sort the reaction", c1), ("allergy", 2, "Allergy workup", c2), ("autoimmunity", 3, "Autoimmunity", c3), ("vaccines", 4, "Vaccine safety", c4)]
FOOTER = "Built from Nicole's Notes and the Week 15 lectures."
