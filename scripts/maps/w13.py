from lib import T, trunk, head, col, fork, DX, IF, jump, tree, table, panel, refs, chart

SLUG = "infection-foundations-map"
TITLE = "Infection Foundations Map"
INTRO = ("Week 13 in four charts: name the microbe, test for it, treat it, stop it spreading. "
         "Gray boxes are tests or decisions. Coloured boxes are answers, and each one starts with a line saying what it is.")

# ---------------- 1. Name the microbe ----------------
c1 = chart("microbe", 1, "Name the microbe",
    "Every infection workup starts with the kind of organism. The kind decides which test finds it and which drug kills it.",
    trunk(T("Where is the microbe, and is it causing disease?", "Same microbe, different meaning depending on the site"), open_end=True),
    fork(
        col(head("Usual site, no disease"),
            DX("Commensal", "Microbe in its usual habitat that does not cause disease.", [("Skin", "Staph, strep, <i>Propionibacterium</i>, <i>Corynebacterium</i>, <i>Candida</i>"), ("Gut", "<i>E. coli</i>, <i>Klebsiella</i>, enterococcus, <i>Bacteroides fragilis</i>")])),
        col(head("Unusual site, no disease"),
            DX("Coloniser", "Microbe in an unusual habitat or wrong compartment, not causing disease.", [("Example", "Wound colonised with <i>Pseudomonas</i>")])),
        col(head("Causing disease"),
            DX("Infection", "Microbe in a site where it causes disease. Often a compartment breach.", [("Skin", "Cellulitis, impetigo, abscess (<i>S. aureus</i>, GAS)"), ("Gut", "Peritonitis after a breach")])),
        col(head("Community changed"),
            DX("Dysbiosis", "A change in the composition, diversity or metabolites of the microbiome.", [("Examples", "Eczema, IBD, IBS, <i>C. difficile</i>, bacterial vaginosis")])),
    ),
    trunk(T("What kind of organism is it?"), open_end=True),
    fork(
        col(head("Bacteria", "Prokaryotes. Acute and chronic infections"),
            tree((T("Gram stain"), [
                IF("Purple: thick peptidoglycan, lipoteichoic acid") + DX("Gram-positive", "Thick cell wall on the surface, engages TLR2.", [("Cocci", "<i>Staphylococcus</i> (clusters), <i>Streptococcus</i> (chains), enterococcus"), ("Bacilli", "<i>Listeria</i>, <i>Clostridium</i>, <i>Corynebacterium</i>")]),
                IF("Pink: thin wall, outer membrane, LPS") + DX("Gram-negative", "Outer membrane with LPS, engages TLR4.", [("Cocci", "<i>Neisseria</i>, <i>Moraxella</i>"), ("Bacilli", "<i>E. coli</i>, <i>Klebsiella</i>, <i>Pseudomonas</i>, <i>H. influenzae</i>")]),
                IF("Not seen on Gram stain") + DX("Atypical bacteria", "Organisms the stain misses.", [("Intracellular", "<i>Rickettsia</i>, <i>Chlamydia</i>, <i>Coxiella</i>"), ("No wall", "<i>Mycoplasma</i>"), ("Spirochetes", "<i>Treponema</i>, <i>Borrelia</i>")]),
                IF("Red on acid-fast stain") + DX("Mycobacteria", "Mycolic acid wall resists acid-alcohol. Chronic infection.", [("Groups", "TB complex vs non-tuberculous (MAC)")]),
            ]))),
        col(head("Viruses", "Obligate intracellular. Acute and chronic"),
            DX("Classify by genome (Baltimore)", "The genome is the key unit that defines the virus.", [
                ("dsDNA", "Herpesviruses, adenovirus, HPV, polyomavirus"), ("ssDNA", "Parvovirus B19"),
                ("(+) ssRNA", "Coronavirus, picornavirus, flavivirus, rubella"), ("(−) ssRNA", "Influenza, measles, mumps, RSV, rabies"),
                ("Retrovirus", "HIV, HTLV-1")]),
            DX("Envelope", "Enveloped viruses bud through the host membrane. Naked viruses resist harsh conditions better.")),
        col(head("Fungi", "Eukaryotes. Ergosterol membrane"),
            DX("Yeasts", "Unicellular, bud.", [("Examples", "<i>Candida</i>, <i>Cryptococcus</i>, <i>Malassezia</i>")]),
            DX("Thermally dimorphic", "Mould at room temperature, yeast at body temperature.", [("Examples", "<i>Histoplasma</i>, <i>Blastomyces</i>, <i>Coccidioides</i>")]),
            DX("Moulds", "Multicellular with hyphae.", [("Examples", "<i>Aspergillus</i>, Mucor, dermatophytes")])),
        col(head("Parasites and prions"),
            DX("Protozoa", "Unicellular.", [("Examples", "<i>Plasmodium</i>, <i>Giardia</i>, <i>Entamoeba</i>, <i>Trichomonas</i>")]),
            DX("Helminths", "Multicellular worms.", [("Groups", "Nematodes, trematodes (flukes), cestodes (tapeworms)")]),
            DX("Ectoparasites", "Live on the skin.", [("Examples", "Scabies, lice")]),
            DX("Prions", "Misfolded proteins, not microbes.", [("Examples", "CJD, BSE, chronic wasting disease")], k="w")),
    ),
    refs(
        panel("Key bacteria", table(["Organism", "Identify", "Disease", "Key virulence"],
            ["<i>S. aureus</i>", "Gram + clusters, catalase +, coagulase +", "Cellulitis, abscess, bacteremia, endocarditis, septic arthritis", "Coagulase, clumping factor, protein A"],
            ["<i>S. pyogenes</i> (GAS)", "Gram + chains, β-hemolytic", "Pharyngitis, cellulitis, TSS, necrotizing fasciitis. Rheumatic fever, GN after", "M-protein (mimicry with heart tissue)"],
            ["<i>C. difficile</i>", "Gram + bacillus, anaerobe, spores", "Diarrhea, pseudomembranous colitis", "Toxins TcdA, TcdB"],
            ["<i>C. tetani</i>", "Same", "Tetanus: lockjaw, spasm", "Blocks GABA and glycine release"],
            ["<i>C. botulinum</i>", "Same", "Flaccid paralysis (honey in infants)", "Blocks ACh release"],
            ["<i>E. coli</i>", "Gram − bacillus", "Cystitis (FimH), pyelonephritis (PapG), colitis, sepsis", "Shiga toxin (O157:H7)"]), wide=True)),
)

# ---------------- 2. Test for it ----------------
c2 = chart("test", 2, "Test for it",
    "The lab only answers the question you ask, with the specimen you send. Collect it right, then pick the test that fits what you need to know.",
    trunk(T("Collect the specimen well", "From the site of infection, <b>before antibiotics</b>, enough volume, no normal flora, labelled, sent fast"),
          T("Will the lab accept it?", "Rejected: unlabelled, too little, wrong medium or swab, leaked, wrong site, mishandled")),
    trunk(T("What do you need to know?")),
    fork(
        col(head("See it", "Direct: microscopy"),
            DX("Stains", "Quick first look at the organism.", [("Gram", "Bacteria: purple (+) or pink (−)"), ("Acid-fast", "Mycobacteria: red"), ("Calcofluor, KOH", "Fungi"), ("Giemsa", "Parasites")])),
        col(head("Grow it", "Direct: culture"),
            DX("Culture", "Multiplies the organism under controlled conditions.", [("Time", "24 h aerobes, 48 h anaerobes"), ("Gives", "Identification and susceptibility")]),
            DX("Susceptibility", "MIC or zone size against a breakpoint.", [("S", "Inhibited by usual doses"), ("I", "Works where the drug concentrates or at higher dose"), ("R", "Not inhibited by usual doses")])),
        col(head("Find its genes", "Direct: molecular"),
            DX("PCR", "Amplifies the organism's nucleic acid.", [("Pros", "Finds non-viable, slow or unculturable organisms, measures load"), ("Cons", "Finds only what the primers target, no isolate, cannot tell colonisation from infection")]),
            DX("Antigen detection", "Finds microbe proteins directly, such as ELISA or rapid tests.")),
        col(head("Find the antibodies", "Indirect: serology"),
            DX("Serology", "Looks for the host's antibody response.", [("IgM", "Acute infection"), ("IgG", "Past infection or immunity"), ("Pairs", "Fourfold rise from acute to convalescent (2 to 6 weeks)")])),
    ),
    refs(
        panel("Reading serology", table(["IgM (acute)", "IgG (2 to 6 weeks)", "Meaning"], ["−", "+", "Immunity"], ["+", "+", "Acute or recent infection"], ["+", "−", "Acute infection or non-specific reaction"])),
        panel("Which specimen", table(["Infection", "Specimen"], ["Bacteremia", "Blood by venipuncture, <b>2 sets</b>. Volume matters most"], ["Meningitis", "CSF by LP, 3 to 4 tubes, plus blood cultures"], ["UTI", "Midstream or catheter urine"], ["Skin and soft tissue", "Biopsy of the advancing edge. Never label it just \"wound\""], ["Gastroenteritis", "Stool for culture, PCR, O&amp;P, <i>C. difficile</i>"])),
        panel("Phases of testing", table([], ["Pre-analytic", "Patient ID, preparation, collection, sample integrity"], ["Analytic", "Standardized analysis, quality assurance"], ["Post-analytic", "Reporting and communicating the result"]), wide=True)),
)

# ---------------- 3. Treat it ----------------
c3 = chart("treat", 3, "Treat it",
    "Pick the narrowest drug that covers the likely organism at the site, start it at the right time, then narrow it when results return.",
    trunk(T("Four questions", "1. What syndrome am I treating? 2. Which bug matters most? 3. What is the narrowest empiric drug? 4. Do I adjust when results return?"),
          T("How urgent is it?")),
    fork(
        col(head("Life-threatening"),
            DX("Start now", "Give antimicrobials right after, or with, the diagnostic specimens.", [("Examples", "Septic shock, bacterial meningitis, febrile neutropenia")], k="w")),
        col(head("Subacute and stable"),
            DX("Sample first", "Hold antibiotics until the right specimens are collected.", [("Examples", "Osteomyelitis, discitis, subacute endocarditis")])),
        col(head("Mild, otherwise healthy"),
            DX("Hold", "No antibiotics unless the diagnosis is sure and the cause is likely bacterial.")),
    ),
    trunk(T("Which drug class? Match the target"), open_end=True),
    fork(
        col(head("Cell wall"),
            DX("β-lactams", "Bind penicillin-binding proteins. Bactericidal. Safest in pregnancy.", [("Penicillins", "Amoxicillin, cloxacillin (staph), pip-tazo (pseudomonas)"), ("Cephalosporins", "1st cefazolin, cephalexin. 3rd ceftriaxone. No enterococcus"), ("Carbapenems", "Broadest. Reserve for serious or resistant infection")]),
            DX("Vancomycin", "Blocks cross-linking. Gram-positives incl. MRSA. Oral for <i>C. difficile</i>.", [("Watch", "Nephrotoxic")])),
        col(head("Nucleic acid"),
            DX("Fluoroquinolones", "Block DNA gyrase. Bactericidal.", [("Cipro", "Gram −, incl. <i>Pseudomonas</i>"), ("Levo, moxi", "Respiratory"), ("Warn", "Tendon rupture, aortic aneurysm, <i>C. diff</i>, glucose, CNS")], alert="Avoid if another good option exists.")),
        col(head("Protein synthesis"),
            DX("50S", "Bacteriostatic.", [("Macrolides", "Azithro: respiratory, chlamydia, atypicals"), ("Clindamycin", "Gram + and anaerobes")]),
            DX("30S", "Aminoglycosides kill. Tetracyclines stop growth.", [("Aminoglycosides", "Gram − aerobes. Nephro- and ototoxic"), ("Tetracyclines", "Doxycycline. Oral only")])),
        col(head("Folate"),
            DX("TMP-SMX", "Bactericidal in combination.", [("Covers", "<i>H. influenzae</i>, <i>S. pneumoniae</i>, <i>S. aureus</i> incl. some MRSA, <i>Pneumocystis</i>")])),
    ),
    refs(
        panel("Classic empiric choices", table(["Infection", "Likely bugs", "Choice"],
            ["Soft tissue, no MRSA risk", "<i>S. pyogenes</i>, <i>S. aureus</i>", "Cephalexin or cloxacillin. IV cefazolin"],
            ["Soft tissue, MRSA risk", "Same plus MRSA", "TMP-SMX, doxycycline, clindamycin. IV vancomycin"],
            ["UTI", "KEEPS: <i>Klebsiella</i>, <i>E. coli</i>, enterococcus, <i>Proteus</i>, <i>S. saprophyticus</i>", "Nitrofurantoin, TMP-SMX, amoxicillin"],
            ["Intra-abdominal", "Gram −, anaerobes, enterococcus", "Ceftriaxone + metronidazole, or pip-tazo"],
            ["CAP, admitted", "<i>S. pneumoniae</i>, <i>H. influenzae</i>, <i>Moraxella</i>, atypicals", "Ceftriaxone + azithromycin"]), wide=True),
        panel("Resistance", table(["Mechanism", "Example"], ["Change the target", "MRSA (<i>mecA</i>, PBP2a), VRE (D-Ala-D-Lac)"], ["Destroy the drug", "β-lactamase, ESBL, carbapenemase (CPE)"], ["Block entry", "Porin loss: <i>Pseudomonas</i>, <i>Klebsiella</i>"], ["Pump it out", "Efflux: <i>Pseudomonas</i>, <i>Acinetobacter</i>"])),
        panel("β-lactam allergy", table([], ["Reported", "Over 90% are not truly allergic"], ["Cost of the label", "Broader drugs, <i>C. diff</i>, MRSA, more surgical site infection"], ["Test", "Skin prick (&gt;95% NPV), then oral challenge"], ["Never", "Challenge after a severe type II, III or IV reaction"])),
        panel("Antivirals and antifungals", table(["Drug", "Target", "Use"],
            ["Acyclovir, valacyclovir", "Viral DNA polymerase", "HSV, VZV"], ["Ganciclovir, valganciclovir", "Viral DNA polymerase", "CMV"],
            ["Oseltamivir", "Neuraminidase", "Influenza (about 1 day shorter)"], ["Azoles", "Ergosterol synthesis", "CYP450 interactions, QT, liver"],
            ["Echinocandins", "β-glucan cell wall", "Reliable for <i>Candida</i>. IV"], ["Amphotericin B", "Holes in membrane", "Broadest. Nephrotoxic"]), wide=True)),
)

# ---------------- 4. Stop the spread ----------------
c4 = chart("spread", 4, "Stop the spread",
    "Infection needs every link in the chain. Break the weakest link: hand hygiene, the right precautions, and fast outbreak control.",
    trunk(T("Chain of infection", "Infectious agent → reservoir → portal of exit → mode of transmission → portal of entry → susceptible host"),
          T("How does it spread?")),
    fork(
        col(head("Contact", "Direct touch or a contaminated object"),
            DX("Contact precautions", "Gown and gloves. Dedicated equipment.", [("Examples", "<i>C. difficile</i>, MRSA, CPE, gastroenteritis viruses")])),
        col(head("Droplet", "Large drops ≥5 µm, within 2 m"),
            DX("Droplet precautions", "Mask and eye protection within 2 m. Patient masks for transport.", [("Examples", "Meningococcus, pertussis, rubella"), ("+ Contact", "Influenza, undiagnosed respiratory illness")])),
        col(head("Airborne", "Small particles &lt;5 µm, travel far"),
            DX("Airborne precautions", "Fit-tested N95 and a negative pressure room, door closed.", [("Examples", "TB, measles, varicella")], alert="Hardest route to control.")),
        col(head("Vehicle or vector"),
            DX("Common vehicle", "One contaminated source, large outbreaks.", [("Examples", "Food, IV fluid, botulism")]),
            DX("Vector", "Spread by mosquitoes, fleas, ticks.", [("Examples", "West Nile, dengue")])),
    ),
    trunk(T("Is it an outbreak?", "Cases above what is expected. Sporadic → endemic → epidemic (outbreak) → pandemic")),
    fork(
        col(head("Outbreak steps"),
            '<div class="panel"><ol class="steps"><li>Verify the outbreak</li><li>Confirm the diagnosis</li><li>Assemble the team</li><li>Case definition and line list</li><li>Person, place, time: epidemic curve</li><li>Generate hypotheses: common source vs propagated</li><li>Test hypotheses</li><li>Control: isolation, quarantine, PEP, cleaning</li><li>Communicate findings</li><li>Debrief</li></ol></div>'),
        col(head("Control tools"),
            DX("Isolation", "Separates sick people from people who are not sick."),
            DX("Quarantine", "Restricts exposed people to see if they get sick."),
            DX("Post-exposure prophylaxis", "Vaccine or IVIg for contacts at risk.")),
    ),
    refs(
        panel("Hand hygiene", table([], ["Why", "Single most important infection-control measure"], ["When", "Before patient contact, before aseptic procedure, after body fluid risk, after patient contact"], ["Alcohol rub", "Preferred unless hands are visibly soiled"], ["Soap and water", "When hands are visibly soiled"])),
        panel("PPE order", table([], ["Don", "Hands → gown → mask → eye protection → gloves"], ["Doff", "Gloves → gown → hands → eye protection → mask → hands"])),
        panel("Epidemiology terms", table([], ["R0", "Secondary cases from one case in a fully susceptible population"], ["R", "&gt;1 grows, =1 endemic, &lt;1 declines"], ["Drift vs shift", "Point mutations (epidemic) vs reassortment (pandemic)"], ["Herd immunity", "Resistant majority protects the few susceptible"]), wide=True)),
)

CHARTS = [("microbe", 1, "Name the microbe", c1), ("test", 2, "Test for it", c2), ("treat", 3, "Treat it", c3), ("spread", 4, "Stop the spread", c4)]
FOOTER = "Built from Nicole's Notes and the Week 13 lectures."
