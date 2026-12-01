/* ============ EXAM CALIBRATION LAYER ============
   Built from the Block 4 QBank + last year's notes (bold = what was examined).
   exam: how it's asked / know cold / recognise only / skip
   q:    vignette-style questions added to the front of the quiz              */
B4.cal={
"w13-class":{
 exam:{ask:"Lab-result or patient vignettes: ‘blood culture shows GPC in clusters…’, ‘a newborn with meningitis…’, ‘a motile non-fermenter with blue-green pigment…’. You name the bug or the next step.",
  know:["Gram stain result → likely organism → next step (the big table)","Coagulase: S. aureus (+) vs CoNS (−). Catalase: Staph (+) vs Strep (−)","CoNS in 1 bottle = contaminant; S. aureus in blood = always treat","GBS = neonatal meningitis; S. pneumoniae = #1 CAP; E. coli = #1 UTI","Clostridium species → disease; Mycoplasma has no wall; mycobacteria are acid-fast","Fungi: ergosterol membrane (drug target); Aspergillus = hyphae (mould)"],
  recog:["Hemolysis patterns (α/β/γ)","Virulence factor names (Protein A, M-protein, SpyCEP)","Baltimore groups (know HIV = retrovirus, influenza = (−)RNA)"],
  skip:"The long lists of rare genera (Nocardia, Actinomyces, Cutibacterium, Bordetella, Vibrio…) and peptidoglycan chemistry."},
 q:[
 ["A 32-year-old who injects drugs has fever and a new murmur. Blood cultures grow Gram-positive cocci in clusters. Best empiric antibiotic?",["Cefazolin","Vancomycin","Penicillin G","Ceftriaxone"],1,"GPC in clusters = Staph. In a PWID, MRSA must be covered until susceptibilities return → vancomycin. Narrow to cefazolin/cloxacillin if MSSA."],
 ["A well-looking inpatient has 1 of 4 blood culture bottles growing coagulase-negative staphylococci. Most appropriate interpretation?",["True bacteremia — start vancomycin","Likely skin contaminant","Endocarditis until proven otherwise","Catheter must be removed"],1,"CoNS is skin flora. In a single bottle of several, it is usually a contaminant. Same organism in repeated sets suggests a true pathogen."],
 ["A 6-day-old has fever, poor feeding and a bulging fontanelle. CSF Gram stain shows Gram-positive cocci in chains. Most likely organism?",["Streptococcus pneumoniae","Group B Streptococcus","Neisseria meningitidis","Staphylococcus aureus"],1,"GBS (S. agalactiae) is the leading cause of neonatal sepsis/meningitis (with E. coli and Listeria)."],
 ["A 4-month-old fed honey develops constipation, a weak cry and floppy limbs. Which organism?",["Clostridium tetani","Clostridium botulinum","Clostridium difficile","Clostridium perfringens"],1,"Botulinum toxin blocks ACh release → flaccid paralysis. Honey can carry spores; avoid under 1 year. Tetanus causes spastic paralysis."],
 ["A burn-unit patient grows a motile, non-lactose-fermenting Gram-negative rod with blue-green pigment that is resistant to many drugs. Organism?",["Klebsiella pneumoniae","Escherichia coli","Pseudomonas aeruginosa","Proteus mirabilis"],2,"Classic Pseudomonas description. E. coli and Klebsiella ferment lactose."],
 ["A student's pneumonia fails to improve on amoxicillin. The likely organism lacks peptidoglycan. Which one?",["Streptococcus pneumoniae","Mycoplasma pneumoniae","Haemophilus influenzae","Staphylococcus aureus"],1,"Mycoplasma has no cell wall, so β-lactams can't work. Use a macrolide or doxycycline."],
 ["Bronchoscopy in a neutropenic patient shows branching septate hyphae. Most likely?",["Candida","Cryptococcus","Aspergillus","Histoplasma"],2,"Hyphae = mould. Aspergillus is the classic invasive mould in neutropenia. Candida and Cryptococcus are yeasts."]]},

"w13-microbiome":{
 exam:{ask:"Scenario labelling: ‘an elderly woman with no symptoms grows E. coli in urine — colonisation or infection?’; ‘viridans strep from the mouth causes endocarditis’.",
  know:["Commensal vs coloniser vs infection vs dysbiosis (apply to a case)","Sterile sites: blood, CSF, lower airways, bladder — any growth matters","Commensals cause disease when they reach the wrong place (viridans → endocarditis)"],
  recog:["Major gut phyla, Lactobacillus in vagina"],
  skip:"Microbiome research methods."},
 q:[
 ["An 84-year-old nursing-home resident with no urinary symptoms has a urine culture growing E. coli. This is best described as:",["Infection — treat","Colonisation (asymptomatic bacteriuria) — don't treat","Dysbiosis","Contamination from the collection bag"],1,"Bacteria without symptoms = asymptomatic bacteriuria = colonisation. Not treated except in pregnancy, before urologic procedures, or children with reflux."],
 ["Viridans streptococci from the mouth cause endocarditis after dental work. This illustrates:",["A coloniser becoming normal flora","A commensal causing infection in an unusual site","Dysbiosis","An outsider pathogen"],1,"Normal flora in the wrong compartment (the heart valve) causing disease."]]},

"w13-transmission":{
 exam:{ask:"Match an intervention to the chain link it breaks; pick droplet vs airborne for a named disease; define virulence/pathogenicity/herd immunity.",
  know:["6 chain links + an intervention for each (hand hygiene → mode of transmission; vaccination → susceptible host)","Droplet ≥5 µm, <2 m vs airborne <5 µm, stays suspended (TB, measles, varicella)","Pathogenicity (can it cause disease) vs virulence (how severe) vs invasiveness"],
  recog:["Common vehicle vs vector transmission","AGMP list"],
  skip:"Detailed AGMP lists."},
 q:[
 ["Hand hygiene prevents spread mainly by breaking which link of the chain of infection?",["Reservoir","Portal of exit","Mode of transmission","Susceptible host"],2,"Hands carry organisms between people. Cleaning them interrupts transmission."],
 ["A child with suspected measles arrives in the ED. The most appropriate precautions?",["Droplet: surgical mask within 2 m","Contact only","Airborne: N95 and negative-pressure room","Routine practices only"],2,"Measles, TB and varicella are airborne (<5 µm particles that stay suspended)."],
 ["Vaccinating the population so that unvaccinated infants are protected is an example of:",["Herd immunity","Passive immunity","Quarantine","Endemicity"],0,"Enough immune hosts break chains of transmission and protect the susceptible."]]},

"w13-ipac":{
 exam:{ask:"‘What PPE for a patient with X?’ (mumps, C. diff, TB, norovirus) and donning/doffing order.",
  know:["Hand hygiene = single most important measure","Precautions by disease: droplet (mumps, influenza), contact (C. diff, MRSA), airborne (TB, measles, varicella)","C. diff and norovirus: soap and water (spores/naked virus resist alcohol)","Gloves on last, off first"],
  recog:["Hierarchy of controls","Outbreak alert levels"],
  skip:"IPAC program structure and HAI statistics."},
 q:[
 ["A child admitted with mumps. Which PPE is required on entering the room?",["N95 respirator and negative-pressure room","Surgical mask and eye protection (droplet)","Gloves only","No additional precautions"],1,"Mumps spreads by droplets → droplet precautions (mask + eye protection within 2 m) plus routine practices."],
 ["A patient on the ward has C. difficile diarrhea. Which is correct?",["Alcohol hand rub is sufficient","Wash with soap and water; contact precautions","Airborne isolation","No isolation needed once on treatment"],1,"C. difficile spores are not killed by alcohol. Soap-and-water handwashing removes them mechanically."],
 ["When removing PPE, which comes off first?",["Mask","Eye protection","Gloves","Gown"],2,"Gloves are the most contaminated, so they come off first. The mask comes off last."]]},

"w13-outbreak":{
 exam:{ask:"Label a scenario (endemic vs epidemic vs outbreak), read an epi curve, and pick isolation vs quarantine.",
  know:["Sporadic / endemic / epidemic / outbreak / pandemic (e.g. persistently high TB on a reserve = endemic)","Isolation = sick people; quarantine = exposed but well","Epi curve: one sharp peak = common point source; successive peaks = propagated"],
  recog:["Case definition, line list","Reportable disease concept"],
  skip:"Full 10-step outbreak list and the Hep A case details."},
 q:[
 ["Rates of TB in a northern First Nations community have been consistently higher than the national average for decades. This is best described as:",["Sporadic","Endemic","Epidemic","Pandemic"],1,"Endemic = constant presence at a usual (even if high) level in a population."],
 ["A healthy contact of a measles case is asked to stay home during the incubation period. This is:",["Isolation","Quarantine","Surveillance","Contact tracing"],1,"Quarantine restricts exposed but well people. Isolation separates people who are sick."],
 ["An epi curve shows a single sharp peak of cases over 2 days after a wedding buffet. Likely pattern?",["Propagated","Common point source","Endemic","Continuous common source"],1,"A tight single peak means everyone was exposed at the same time from one source."]]},

"w13-lab":{
 exam:{ask:"Specimen-handling vignettes: why was it rejected, which specimen is best, what does this serology mean.",
  know:["Collect before antibiotics (when it won't delay urgent care)","2 patient identifiers; unlabelled or leaking samples are rejected","Superficial swabs of ulcers/wounds aren't useful → deep tissue or aspirate","IgM = acute; IgG = past/immunity (paired sera: fourfold rise)","Parasites can't be cultured"],
  recog:["Culture media names","ELISA vs PCR principles"],
  skip:"Lab workflow phases."},
 q:[
 ["A specimen arrives labelled with only the patient's name. The lab will:",["Process it normally","Reject it — two identifiers are required","Process it but flag it","Call the ward to verbally confirm and process"],1,"At least two patient identifiers are required; mislabelled samples are rejected."],
 ["Best specimen for a chronic diabetic foot ulcer with suspected osteomyelitis?",["Superficial swab of the ulcer base","Deep tissue or bone biopsy","Blood culture only","Urine culture"],1,"Superficial swabs grow colonisers. Deep tissue reflects the true pathogen."],
 ["A pregnant patient's rubella serology: IgG positive, IgM negative. Interpretation?",["Acute infection","Past infection or vaccination — immune","Not immune","False positive"],1,"IgG without IgM = previous exposure or vaccination → immunity."]]},

"w13-interp":{
 exam:{ask:"‘The result came back — what does it mean and do you treat?’ Contaminant vs pathogen, asymptomatic bacteriuria, mild diarrhea, CSF patterns.",
  know:["Blood cultures: volume matters most; ≥2 sets; CoNS in 1 set = contaminant","Asymptomatic bacteriuria: don't treat except pregnancy, urologic procedure, kids with reflux","Mild watery diarrhea (incl. traveller's) → supportive care; C. diff → test/treat if after antibiotics","Neonatal meningitis = GBS, E. coli, Listeria; adults = S. pneumoniae, N. meningitidis","S / I / R categories from MIC/breakpoint"],
  recog:["CSF tube numbers","Lists of urethral flora"],
  skip:"Sputum grading details."},
 q:[
 ["A pregnant woman at 14 weeks has no symptoms; urine culture grows >10⁸ CFU/L E. coli. Next step?",["No treatment — asymptomatic bacteriuria","Treat with an appropriate antibiotic","Repeat after delivery","Renal ultrasound only"],1,"Asymptomatic bacteriuria is NOT treated — except in pregnancy (and before urologic procedures)."],
 ["A healthy traveller has 3 days of mild watery diarrhea, no fever or blood. Best management?",["Stool culture and ciprofloxacin","Supportive care with fluids","C. difficile testing","Admit for IV antibiotics"],1,"Mild watery diarrhea is usually self-limited; supportive care and hydration."],
 ["Which factor most improves the yield of blood cultures?",["Drawing them during a fever spike","Adequate blood volume","Using a single bottle","Drawing them after antibiotics"],1,"Volume is the most critical factor. Draw 2 sets, before antibiotics."]]},

"w13-abx":{
 exam:{ask:"The heaviest-tested lecture. Pick the empiric drug for a vignette, spot the drug that does NOT cover a bug, match a resistance mechanism, name a toxicity.",
  know:["Empiric choices table (cellulitis, MRSA risk, UTI, intra-abdominal, CAP)","Ceftriaxone: no Pseudomonas, no Enterococcus. Penicillin: no S. aureus","Anaerobe cover = metronidazole (intra-abdominal)","C. diff → oral vancomycin; MRSA → vancomycin","Mechanisms: β-lactams bind PBPs; FQ = DNA gyrase; macrolides/clindamycin 50S; aminoglycosides/doxy 30S; TMP-SMX folate","Toxicities: aminoglycosides nephro/oto; vancomycin nephro; FQ tendons; clindamycin → C. diff","Resistance: MRSA mecA/PBP2a; ESBL; VRE D-Ala-D-Lac; Pseudomonas porins/efflux"],
  recog:["Generations of cephalosporins beyond the named drugs","Rifamycins"],
  skip:"Drug chemistry (ring structures)."},
 q:[
 ["A healthy 40-year-old has spreading leg cellulitis, no MRSA risk factors, and needs IV therapy. Best choice?",["Vancomycin","Cefazolin","Meropenem","Ciprofloxacin"],1,"No MRSA risk → anti-staphylococcal β-lactam. IV = cefazolin. Oral options: cephalexin or cloxacillin."],
 ["Which drug is used to treat C. difficile infection?",["IV vancomycin","Oral vancomycin","Clindamycin","Ceftriaxone"],1,"Oral vancomycin stays in the gut lumen. IV vancomycin doesn't reach the colon. Clindamycin is a classic cause of C. diff."],
 ["A patient has a perforated appendix. The team starts vancomycin + ceftriaxone. What is missing?",["MRSA coverage","Anaerobic coverage (e.g., metronidazole)","Atypical coverage","Antifungal coverage"],1,"Intra-abdominal infection needs gut GNB plus anaerobes (Bacteroides): ceftriaxone + metronidazole."],
 ["Penicillin would be expected to treat all of the following EXCEPT:",["Syphilis","Group A strep pharyngitis","Group B strep","Staphylococcus aureus bacteremia"],3,"Most S. aureus make penicillinase, so penicillin G doesn't cover it."],
 ["Which antibiotic is LEAST appropriate for an E. coli cystitis?",["Nitrofurantoin","TMP-SMX","Metronidazole","Amoxicillin (if susceptible)"],2,"Metronidazole covers anaerobes and some parasites, not E. coli."],
 ["Which agent is NOT active against Pseudomonas aeruginosa?",["Piperacillin-tazobactam","Ceftazidime","Ciprofloxacin","Amoxicillin"],3,"Antipseudomonal options: pip-tazo, ceftazidime, cefepime, meropenem, ciprofloxacin. Amoxicillin and ceftriaxone don't cover it."],
 ["An adult is admitted with community-acquired pneumonia. Standard empiric regimen?",["Ceftriaxone + azithromycin","Vancomycin alone","Metronidazole","Cephalexin"],0,"Covers S. pneumoniae and H. influenzae (ceftriaxone) plus atypicals (azithromycin)."],
 ["Vancomycin-resistant Enterococcus resists vancomycin by:",["Producing β-lactamase","Changing D-Ala-D-Ala to D-Ala-D-Lac","Efflux pumps","Altered porins"],1,"The binding target changes so vancomycin can't attach."],
 ["A patient on gentamicin should be monitored for:",["Tendon rupture","Nephrotoxicity and ototoxicity","QT prolongation only","Red man syndrome"],1,"Aminoglycosides are nephrotoxic and ototoxic."]]},

"w13-afav":{
 exam:{ask:"One-fact recalls in a clinical frame: ‘drug for influenza’, ‘toxicity of IV acyclovir’, ‘why valacyclovir over acyclovir’, ‘azole + warfarin’.",
  know:["Influenza: oseltamivir (neuraminidase inhibitor, blocks release) or baloxavir","Acyclovir: guanosine analogue → viral DNA polymerase; IV can cause nephrotoxicity (hydrate)","Valacyclovir = prodrug with better oral bioavailability; valganciclovir = oral drug for CMV","Azoles inhibit CYP450 → ↑ warfarin effect (bleeding)","Terbinafine: squalene epoxidase. Echinocandins: β-glucan wall; poor CNS/eye/urine penetration. Amphotericin: nephrotoxic"],
  recog:["Foscarnet (pyrophosphate analogue, for resistant CMV/HSV)"],
  skip:"Dosing."},
 q:[
 ["A 70-year-old has confirmed influenza A within 48 h of symptom onset. Appropriate antiviral?",["Acyclovir","Oseltamivir","Valganciclovir","Fluconazole"],1,"Neuraminidase inhibitor (oseltamivir; zanamivir) or baloxavir."],
 ["A patient on IV acyclovir for HSV encephalitis should be monitored mainly for:",["Hepatotoxicity","Nephrotoxicity","Ototoxicity","Hyperkalemia"],1,"Acyclovir crystals can injure the kidneys. Keep the patient well hydrated."],
 ["A patient on warfarin starts fluconazole. Expected effect?",["INR falls","INR rises — bleeding risk","No interaction","Hyperkalemia"],1,"Azoles inhibit CYP450 enzymes, so warfarin levels rise."],
 ["Why is valacyclovir often chosen over oral acyclovir?",["Broader spectrum","Prodrug with better oral bioavailability","No renal adjustment","Covers CMV better"],1,"Valacyclovir is converted to acyclovir and is absorbed much better, so dosing is less frequent."],
 ["Echinocandins are a poor choice for which infection?",["Candidemia","Candida endophthalmitis or meningitis","Esophageal candidiasis","Invasive candidiasis in ICU"],1,"Echinocandins penetrate poorly into the CNS, eye and urine."]]},

"w14-acute":{
 exam:{ask:"Cardinal signs and why; match inflammation type to example; why an abscess needs draining.",
  know:["5 cardinal signs and their causes","Serous / fibrinous / suppurative / ulcer + one example each (fibrinous pericarditis after MI; abscess)","Abscess → incision & drainage: the avascular centre stops antibiotics reaching it"],
  recog:["Microscopic features"],
  skip:"Appendicitis case details."},
 q:[
 ["A large skin abscess is best treated by incision and drainage because:",["Antibiotics are always contraindicated","The avascular centre limits antibiotic delivery","Abscesses are usually viral","Drainage prevents fever"],1,"Pus is walled off with no blood supply in the middle, so antibiotics can't reach it well. Source control is needed."],
 ["Pericarditis 3 days after an MI with a ‘bread and butter’ surface is which type of inflammation?",["Serous","Fibrinous","Suppurative","Ulcerative"],1,"Fibrin exudate on serosal surfaces = fibrinous inflammation."]]},

"w14-chronic":{
 exam:{ask:"Granuloma structure and purpose, the key cells, and the polyps/eosinophil case.",
  know:["Granuloma = activated (epithelioid) macrophages ± Langhans giant cells, ringed by T cells; purpose = wall off what can't be cleared","Caseating granuloma = TB; rule out TB before immunosuppression","Eosinophils in allergic chronic inflammation (nasal polyps)"],
  recog:["Full granuloma differential"],
  skip:"Lists of rare causes."},
 q:[
 ["What is the main purpose of a granuloma?",["Produce antibodies","Wall off a persistent agent that can't be cleared","Promote angiogenesis","Recruit neutrophils"],1,"Macrophages and T cells contain something the body can't eliminate, such as mycobacteria or foreign material."],
 ["Before starting a TNF inhibitor, which infection must be screened for?",["Influenza","Latent tuberculosis","C. difficile","Strep pharyngitis"],1,"TNF keeps granulomas intact. Blocking it can reactivate latent TB."]]},

"w14-thermo":{
 exam:{ask:"Rarely tested on its own. Shows up as the background to fever vs hyperthermia.",
  know:["Hypothalamus sets the set point; core vs shell","Normal ~37 °C (range 35.5–37.7)"],
  recog:["Heat production vs loss mechanisms"],
  skip:"Receptor physiology details."},
 q:[]},

"w14-fever":{
 exam:{ask:"Fever vs hyperthermia; fever + rash emergencies; the approach to a febrile adult (qSOFA, 2 blood culture sets).",
  know:["Fever = raised set point (antipyretics work); hyperthermia = set point unchanged (they don't)","Fever + rash emergencies: necrotising fasciitis, meningococcemia, toxic shock, endocarditis","Approach: PPE → vitals/stable? → qSOFA → history/exam → 2 sets of blood cultures","Older adults may not mount a fever"],
  recog:["FUO definition","Degree classification"],
  skip:"Exhaustive DDx lists."},
 q:[
 ["Which feature distinguishes hyperthermia from fever?",["Higher temperature","Hypothalamic set point is unchanged","Responds to acetaminophen","Always infectious"],1,"In hyperthermia the body overheats without the set point moving, so antipyretics don't help. Cool the patient."],
 ["Which of the following is a fever-and-rash emergency?",["Pityriasis rosea","Meningococcemia","Contact dermatitis","Erythema toxicum"],1,"Also necrotising fasciitis, toxic shock syndrome and endocarditis."],
 ["Before giving antibiotics to a febrile adult with suspected bacteremia, you should send:",["One blood culture","Two sets of blood cultures","Only a CBC","Procalcitonin only"],1,"Always send 2 sets of blood cultures (from separate sites), ideally before antibiotics."]]},

"w14-peds":{
 exam:{ask:"Kawasaki features (one distractor isn't a feature); when to give antipyretics; febrile young infant workup; febrile UTI.",
  know:["Kawasaki = fever ≥5 days + CRASH (Conjunctivitis, Rash, Adenopathy, Strawberry tongue, Hands/feet). Hepatosplenomegaly is NOT a criterion","Antipyretics are for comfort only; they don't prevent febrile seizures","Young febrile infant → full septic work-up; LEG organisms","Febrile UTI in a child = pyelonephritis"],
  recog:["MIS-C","Paediatric exam details"],
  skip:"Skye case specifics."},
 q:[
 ["A 3-year-old has had 6 days of fever. Which finding is NOT a diagnostic criterion for Kawasaki disease?",["Bilateral non-purulent conjunctivitis","Strawberry tongue","Hepatosplenomegaly","Swelling of hands and feet"],2,"Criteria: conjunctivitis, rash, cervical adenopathy, oral changes, extremity changes (CRASH) + fever ≥5 days."],
 ["A 2-year-old with fever of 38.9 °C is playful and drinking well. Parents ask about acetaminophen. Best advice?",["Give it regularly to prevent seizures","Only if the child is uncomfortable","Never use antipyretics","Alternate with ibuprofen every 2 h"],1,"Antipyretics treat discomfort, not the number, and don't prevent febrile seizures."]]},

"w14-older":{
 exam:{ask:"Atypical presentation of infection in the elderly.",
  know:["Lower baseline temperature, blunted fever","Infection may present as delirium, falls or functional decline","Asymptomatic bacteriuria is common: don't treat"],
  recog:["Immunosenescence details"],
  skip:"—"},
 q:[
 ["An 89-year-old becomes acutely confused, temperature 37.4 °C. Most appropriate thinking?",["No fever, so infection is excluded","Atypical presentation — look for infection","Start antipsychotics","Urinalysis positive = treat for UTI regardless"],1,"Older adults often have blunted fevers. Delirium may be the only sign of infection."]]},

"w14-immcomp":{
 exam:{ask:"Neutropenic fever management; which organism goes with which immune defect.",
  know:["Neutropenic fever = emergency → cultures + antipseudomonal β-lactam (pip-tazo, cefepime, meropenem) promptly","Defect → organism: neutropenia → Pseudomonas/GNB + fungi; asplenia → encapsulated bacteria; T-cell/HIV → opportunists","Asplenia: pneumococcal, meningococcal, Hib vaccines"],
  recog:["Detailed organism lists"],
  skip:"—"},
 q:[
 ["A patient on chemotherapy has T 38.5 °C and ANC 0.3. After cultures, the best next step?",["Wait for cultures","Oral amoxicillin","Prompt IV antipseudomonal β-lactam (e.g., pip-tazo)","Start antifungal only"],2,"Febrile neutropenia is an emergency. Start broad IV therapy that covers Pseudomonas."]]},

"w14-sepsis":{
 exam:{ask:"qSOFA vignettes (does this patient meet criteria?), septic shock definition, and which step of the chain of survival an action belongs to.",
  know:["Sepsis = life-threatening organ dysfunction from a dysregulated host response to infection","qSOFA ≥2 of: RR >22, SBP <100, altered mentation (slide wording)","Septic shock = hypotension that doesn't respond to fluids (needs vasopressors)","Chain: early recognition → early treatment (antibiotics) → source control → life support","Microcirculation dysfunction is the common pathway; high-risk groups"],
  recog:["Failed targeted therapies"],
  skip:"Archetypal case details."},
 q:[
 ["A 70-year-old with pneumonia: RR 24, BP 96/60, GCS 15, HR 110. qSOFA?",["0 — does not meet","1 — does not meet","2 — meets qSOFA","3 — meets qSOFA"],2,"RR ≥22 (1) + SBP ≤100 (1) + mentation normal (0) = 2 → positive."],
 ["Removing an infected central line in a septic patient is an example of:",["Early recognition","Early treatment","Source control","Life support"],2,"Removing or draining the source of infection is source control."],
 ["Starting norepinephrine for persistent hypotension belongs to which link?",["Early recognition","Antibiotics","Source control","Life support"],3,"Fluids, vasopressors and ventilation are life support. They buy time while antibiotics and source control work."],
 ["Septic shock is defined by sepsis plus:",["Fever >39 °C","Hypotension that persists despite adequate fluids","WBC >12","Positive blood cultures"],1,"Distributive shock from vasodilation and capillary leak. Patients need vasopressors (Sepsis-3 adds MAP ≥65 and lactate >2)."]]},

"w14-immdef":{
 exam:{ask:"Warning signs (adult vs child counts), defect ↔ infection pattern matching, HIV CD4 thresholds.",
  know:["Warning signs: adults ≥2 ear infections/yr; children ≥4 (need ≥2 signs)","Antibody defects → encapsulated bacteria, sinopulmonary; T-cell → viral/fungal/opportunistic","Selective IgA deficiency = most common, usually asymptomatic; CVID; SCID (TRECs on newborn screen)","CGD: NADPH oxidase → catalase-positive organisms; terminal complement → Neisseria","HIV: opportunists by CD4 (<200 PJP; <50 MAC/CMV); TB at any CD4; cryptococcus → HIV test + CSF CrAg"],
  recog:["Drug-induced immunodeficiency table"],
  skip:"Rare syndromes."},
 q:[
 ["Which history in an adult is a warning sign of primary immunodeficiency?",["1 cold per year","2 new ear infections in one year","Seasonal allergies","A single UTI"],1,"Adults: ≥2 ear infections/yr. Children: ≥4."],
 ["A 30-year-old has a second episode of meningococcal meningitis. Suspect:",["Selective IgA deficiency","Terminal complement (C5–C9) deficiency","CGD","SCID"],1,"Defects in the membrane attack complex predispose to Neisseria."],
 ["A patient with HIV has cryptococcal antigen in blood. Next step?",["Start azithromycin","Lumbar puncture for CSF CrAg","Repeat in 6 months","No action"],1,"Cryptococcus causes meningitis. Check CSF before deciding on treatment."]]},

"w14-rash":{
 exam:{ask:"Describe a lesion correctly and spot the patterns where location gives the diagnosis.",
  know:["Primary lesions by size: macule/patch, papule/plaque, vesicle/bulla, pustule, nodule; wheal lasts <24 h","Always check mucosae, palms and soles (secondary syphilis, hand-foot-mouth, etc.)"],
  recog:["Secondary lesions, configurations"],
  skip:"Provocation signs."},
 q:[]},

"w15-allergy":{
 exam:{ask:"Type a reaction (SJS, hemolytic anemia, serum sickness); order the anaphylaxis steps; sting-reaction vignettes; food introduction; rhinitis management.",
  know:["Gell–Coombs: I IgE (anaphylaxis) · II antibody vs cells (hemolytic anemia) · III immune complex (serum sickness) · IV T cell (SJS, contact dermatitis)","Anaphylaxis: remove trigger → IM epinephrine (anterolateral thigh) → position/supportive care","Large local sting reaction (>10 cm, contiguous) → no testing or VIT needed. Systemic extracutaneous → epinephrine + VIT","Early introduction of peanut/egg at 4–6 months; sensitisation through skin, tolerance through gut","Perennial rhinitis → dust mite; daily 2nd-generation antihistamine / intranasal steroid","Never re-challenge a severe type II–IV reaction; >90% labelled penicillin-allergic aren't"],
  recog:["Hygiene hypothesis","Venom reaction risk percentages"],
  skip:"Hygiene hypothesis detail.",
  note:"Epinephrine max dose: these slides (and the AEFI lecture) give 0.5 mg IM for adults. Last year's notes say 0.3 mg, which is the adult auto-injector dose. If asked for the max IM dose, answer 0.5 mg."},
 q:[
 ["A patient develops Stevens-Johnson syndrome 10 days after starting a drug. Which hypersensitivity type?",["Type I","Type II","Type III","Type IV"],3,"Delayed T-cell–mediated (type IV)."],
 ["Drug-induced hemolytic anemia is which type?",["Type I","Type II","Type III","Type IV"],1,"Antibody (IgG/IgM) directed against cell-surface antigens = type II."],
 ["A child stung on the hand develops swelling up to the elbow over 2 days, nothing elsewhere. Management?",["Venom immunotherapy","Epinephrine auto-injector and venom testing","Reassure; antihistamine/cold compress — large local reaction","Admit for observation"],2,"Large local reactions (>10 cm, contiguous with the sting) carry a low risk of future systemic reaction. No testing or VIT."],
 ["A man stung by a wasp has hives over his whole body and wheeze. After IM epinephrine, which long-term step reduces future risk most?",["Avoid bright clothing","Venom immunotherapy","Daily antihistamine","Oral steroids"],1,"Systemic extracutaneous reaction → VIT cuts recurrence risk to <5%."],
 ["Correct order for anaphylaxis?",["Antihistamine → epinephrine → remove trigger","Remove trigger → IM epinephrine → supportive care","Steroids → epinephrine → observe","IV epinephrine first"],1,"Stop the exposure, give IM epinephrine immediately, then position, oxygen and fluids."],
 ["A 25-year-old has year-round congestion and sneezing, worse in the bedroom. Most likely allergen?",["Tree pollen","Ragweed","House dust mite","Grass pollen"],2,"Perennial symptoms indoors point to dust mite. Pollen allergies are seasonal."],
 ["Parents of a 4-month-old ask about starting foods. Which is unsafe?",["Peanut butter thinned in purée","Egg","Honey","Iron-fortified cereal"],2,"Honey can carry botulism spores, so avoid it under 1 year. Early allergen introduction is encouraged."]]},

"w15-testing":{
 exam:{ask:"Testing logic: history first, what a positive SPT means, oral challenge as gold standard.",
  know:["The history is the best test. Only test when there is pre-test suspicion","SPT positive = wheal ≥3 mm above negative control; sensitisation ≠ allergy","Oral challenge = gold standard"],
  recog:["Likelihood ratio concept","Component testing (Ara h 2)"],
  skip:"LR calculations."},
 q:[
 ["A child eats peanut regularly without symptoms but has a positive peanut SPT. Interpretation?",["Peanut allergy — avoid","Sensitisation without clinical allergy — keep eating it","Repeat with IgE","Needs EpiPen"],1,"A positive test without symptoms shows sensitisation, not allergy. Tolerated foods stay in the diet."]]},

"w15-lenses":{
 exam:{ask:"Rarely tested directly; supports the allergy cases.",know:["Oral allergy (food–pollen) syndrome"],recog:["Provider roles"],skip:"Case details."},q:[]},

"w15-autoimm":{
 exam:{ask:"Tolerance mechanisms (one distractor isn't a tolerance mechanism), matching breakdown mechanisms to examples, RA risk factors, abatacept.",
  know:["Tolerance: central deletion (thymus/AIRE), peripheral anergy (no signal 2), Tregs. Molecular mimicry is a way tolerance BREAKS, not a tolerance mechanism","Breakdown examples: sequestered antigen release, modified self (citrullination → RA), defective deletion (Fas), molecular mimicry","RA risk: female, family history/HLA-DRB1 shared epitope, smoking, periodontal disease; ACPA","Abatacept = CTLA-4-Ig → blocks CD28–B7 (signal 2)"],
  recog:["Individual mimicry pairs (HSV glycoprotein ↔ AChR, etc.)"],
  skip:"—"},
 q:[
 ["Which is NOT a mechanism that maintains self-tolerance?",["Clonal deletion in the thymus","Anergy from lack of costimulation","Regulatory T cells","Molecular mimicry"],3,"Molecular mimicry is a way tolerance breaks down."],
 ["Which is NOT a recognised risk factor for rheumatoid arthritis?",["Smoking","Periodontal disease","Female sex","Regular aerobic exercise"],3,"Smoking and P. gingivalis drive citrullination. HLA-DRB1 shared epitope and female sex also raise risk."],
 ["Abatacept works by:",["Depleting B cells","Blocking TNF","Blocking CD28–B7 costimulation (signal 2)","Inhibiting IL-6"],2,"CTLA-4-Ig binds B7 so T cells don't get signal 2."],
 ["Citrullination of self-proteins producing ACPA in RA is an example of:",["Sequestered antigen release","Modified self-antigen","Defective Fas-mediated deletion","Superantigen activation"],1,"Altered self-proteins look foreign to the immune system."]]},

"w15-autoapproach":{
 exam:{ask:"Lightly tested.",know:["Autoimmune disease is more common in females","Treatment ladder concept (e.g. rituximab anti-CD20)"],recog:["—"],skip:"—"},q:[]},

"w15-aefi":{
 exam:{ask:"Fainting vs anaphylaxis after a vaccine; epinephrine route and dose; what must be reported.",
  know:["Vasovagal: pale, bradycardic, quick recovery when lying down. Anaphylaxis: hives, wheeze, tachycardia, hypotension","IM epinephrine 1 mg/mL, 0.01 mg/kg, max 0.5 mg, anterolateral thigh","Report AEFIs without needing proof of causation; timing alone doesn't prove causation","MMR fever/rash ~7–10 days later"],
  recog:["Assessment frameworks"],
  skip:"—"},
 q:[
 ["2 minutes after a vaccine, a teen becomes pale and sweaty, HR 50, with no rash or wheeze, and improves lying flat. Diagnosis?",["Anaphylaxis","Vasovagal syncope","Seizure","Serum sickness"],1,"Bradycardia, pallor and quick recovery with lying flat = vasovagal. Anaphylaxis causes tachycardia, hives and wheeze."],
 ["Which AEFI should be reported?",["Only those with proven causation","Any clinically significant event temporally associated, without proof of causation","Only deaths","Only local reactions"],1,"Proof of causation is not required to report."]]},

"w15-hesitancy":{
 exam:{ask:"Counselling stems: the best response to a hesitant parent.",
  know:["Hesitancy = delay or refusal despite availability (a spectrum)","Be honest about side effects; listen; use a presumptive, non-judgemental approach"],
  recog:["Factors driving hesitancy"],
  skip:"Statistics."},
 q:[]}
};
