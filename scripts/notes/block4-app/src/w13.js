/* ============ WEEK 13 — MICROBIOLOGY FOUNDATIONS ============ */
B4.weeks.push({
n:13, title:"Microbes, Transmission & Antimicrobials",
blurb:"Who the bugs are, how they spread, how the lab finds them, and what kills them.",
groups:[
{name:"1 · The microbes", lectures:[

/* ---------------- CLASSIFICATION ---------------- */
{id:"w13-class", title:"Classifying Microbes", who:"Drs. AlMutawa, Troyer & Devlin", y:3, mins:35,
big:"Classify the bug (bacteria → Gram/shape/O₂; virus → genome; fungus → yeast/mould) and you already know how to test for it and treat it.",
los:[
"Describe the classification and basic biology of bacteria; differentiate important Gram-positive vs Gram-negative bacteria",
"Describe virus structure, genome classification (Baltimore) and the replication cycle",
"Describe the classification and biology of fungi, mycobacteria, parasites (and prions)",
"Use microbe classification to build a differential, choose diagnostics and therapy"],
secs:[
{t:"Why you're learning bugs at all", lo:[1], y:"H", h:`
<p class="why">You won't be asked to recite a family tree. You'll be told what the lab saw, or given a patient story, and asked for the likely organism and what to do next. Learn each organism as <b>where it shows up → how the lab tells it apart → what treats it</b>.</p>
<div class="cmp"><div><h5>Gram-positive (purple)</h5><ul><li>Thick peptidoglycan wall holds the violet stain</li><li>No outer membrane, so most β-lactams and vancomycin get in</li></ul></div>
<div><h5>Gram-negative (pink)</h5><ul><li>Thin peptidoglycan plus an <span class="k">outer membrane with LPS</span></li><li>The outer membrane keeps out penicillin G and vancomycin. LPS drives septic shock.</li></ul></div></div>
<p class="small">Some organisms don't show up on Gram stain at all: <i>Mycoplasma</i> (no cell wall), <i>Chlamydia</i> (lives inside cells), spirochetes like <i>Treponema</i>, and mycobacteria (need an acid-fast stain).</p>`},
{t:"The lab calls with a Gram stain: what is it, and what do you do?", lo:[1,4], y:"H", h:`
<p class="why">This is the most-tested idea in the lecture. Read across each row: the stain result, the bug it usually is, and your next move.</p>
<table class="tbl"><tr><th>The stain shows</th><th>Think</th><th>Clinical move</th></tr>
<tr><td><b>Gram-positive cocci in clusters</b></td><td>Staphylococcus. Coagulase splits it: <span class="k">coagulase + = <i>S. aureus</i></span>; coagulase − = CoNS (e.g. <i>S. epidermidis</i>)</td><td><i>S. aureus</i> in blood is always real; treat it. <span class="k">CoNS in 1 of several blood culture sets = contaminant</span>. PWID with GPC in clusters in blood → <span class="k">vancomycin</span> until susceptibilities are back (cover MRSA).</td></tr>
<tr><td><b>Gram-positive cocci in chains or pairs</b></td><td>Streptococcus or Enterococcus (strep are <span class="k">catalase −</span>, staph are catalase +)</td><td>See the strep table below. Each one has a classic setting.</td></tr>
<tr><td><b>Gram-positive bacilli</b></td><td><i>Clostridium</i> (anaerobic, forms spores), <i>Listeria</i></td><td><i>Listeria</i>: meningitis in newborns, pregnancy, elderly, immunocompromised. <i>Clostridium</i>: see the toxin table below.</td></tr>
<tr><td><b>Gram-negative cocci</b></td><td><i>Neisseria meningitidis</i> / <i>gonorrhoeae</i></td><td>Fever + petechial rash + meningism = meningococcus, an emergency.</td></tr>
<tr><td><b>Gram-negative bacilli</b></td><td><span class="k"><i>E. coli</i></span>, <i>Klebsiella</i> (both lactose +), <i>Proteus</i>, <span class="k"><i>Pseudomonas</i></span></td><td><i>E. coli</i> = #1 cause of UTI. <i>Pseudomonas</i>: think hospital, burns, CF, neutropenia. It is resistant to many drugs.</td></tr>
<tr><td><b>Gram-negative anaerobes</b></td><td><i>Bacteroides</i> (gut)</td><td>Any intra-abdominal infection needs anaerobe cover (<b>metronidazole</b>).</td></tr></table>
<div class="mn"><b>Lab shortcut:</b> clusters → catalase + → coagulase + = <i>S. aureus</i>. Chains → catalase − = strep.</div>`},
{t:"The strep and enterococci you'll actually meet", lo:[1], y:"H", h:`
<table class="tbl"><tr><th>Organism</th><th>Classic patient</th><th>Worth knowing</th></tr>
<tr><td><b>Group A strep</b> (<i>S. pyogenes</i>)</td><td>Strep throat, cellulitis, necrotising fasciitis, toxic shock</td><td><span class="k">Always penicillin-susceptible</span>, so the lab doesn't test it. Later complications: rheumatic fever, glomerulonephritis.</td></tr>
<tr><td><b>Group B strep</b> (<i>S. agalactiae</i>)</td><td>Newborn, pregnant patient</td><td><span class="k">Top cause of neonatal sepsis and meningitis</span>. Mothers are screened in pregnancy.</td></tr>
<tr><td><b><i>S. pneumoniae</i></b> (pairs, "diplococci")</td><td>Lobar pneumonia, meningitis, otitis, sinusitis</td><td><span class="k">#1 cause of community-acquired pneumonia</span></td></tr>
<tr><td><b>Viridans strep</b></td><td>Mouth flora; endocarditis after dental work</td><td>A commensal that causes disease when it ends up in the wrong place</td></tr>
<tr><td><b><i>Enterococcus</i></b></td><td>UTI, intra-abdominal, hospital infections</td><td><b>Cephalosporins don't cover it</b>; amoxicillin does (for <i>E. faecalis</i>). VRE resist vancomycin through D-Ala-D-Lac.</td></tr></table>
<p class="small">Lab detail (recognise, don't memorise): strep are sub-sorted by hemolysis on blood agar. β = complete (GAS, GBS), α = partial/green (<i>S. pneumoniae</i>, viridans), γ = none (Enterococcus).</p>`},
{t:"S. aureus vs Group A strep: the two skin bugs", lo:[1], y:"M", h:`
<p class="why">Both cause cellulitis, so exams compare them. Know the lab test and the disease pattern. Virulence-factor names are recognise-only.</p>
<table class="tbl"><tr><th></th><th><i>S. aureus</i></th><th><i>S. pyogenes</i> (GAS)</th></tr>
<tr><td>Gram stain / lab</td><td>GPC in <b>clusters</b>, <b>catalase +, coagulase +</b></td><td>GPC in <b>chains</b>, <b>catalase −</b>, β-hemolytic</td></tr>
<tr><td>Skin</td><td><b>Abscess</b> (pus that needs draining), cellulitis</td><td>Cellulitis, impetigo, erysipelas, <b>necrotising fasciitis</b></td></tr>
<tr><td>Invasive</td><td>Bacteremia, <b>endocarditis</b>, septic arthritis, osteomyelitis, surgical-site infection</td><td>Bacteremia, toxic shock, nec fasc</td></tr>
<tr><td>After the infection</td><td>—</td><td>Rheumatic fever (M-protein antibodies cross-react with heart), post-strep glomerulonephritis</td></tr>
<tr><td>Lives in</td><td>Nostrils, armpits, groin; forms biofilms on devices</td><td>Nasopharynx</td></tr>
<tr><td>Treat</td><td>MSSA: cefazolin / cloxacillin / cephalexin. MRSA: vancomycin (IV), TMP-SMX or doxycycline (PO)</td><td>Penicillin (no resistance)</td></tr></table>
<p class="small">Virulence factors (recognise only): <i>S. aureus</i> has coagulase, clumping factor and Protein A (binds IgG the wrong way round so phagocytes can't grab it). GAS has M-protein (blocks phagocytosis) and SpyCEP (degrades chemokines).</p>`},
{t:"Clostridium: four species, four diseases", lo:[1], y:"M", h:`
<p class="why">These are Gram-positive bacilli that are anaerobic, form spores and make toxins. Past exams ask you to match species to disease.</p>
<table class="tbl"><tr><th>Species</th><th>Disease</th><th>One-line hook</th></tr>
<tr><td><i>C. difficile</i></td><td><span class="k">Diarrhea → pseudomembranous colitis</span></td><td>After antibiotics. Spores survive alcohol, so use <b>soap and water</b> plus contact precautions. Treat with <b>oral vancomycin</b>.</td></tr>
<tr><td><i>C. tetani</i></td><td><span class="k">Tetanus = spastic paralysis</span></td><td>Lockjaw. The toxin blocks inhibitory GABA/glycine release.</td></tr>
<tr><td><i>C. botulinum</i></td><td><span class="k">Botulism = flaccid paralysis</span></td><td>The toxin blocks ACh release. Infants: <b>no honey under 1 year</b>. Adults: home-canned food.</td></tr>
<tr><td><i>C. perfringens</i></td><td>Gas gangrene</td><td>Dead tissue that turns greenish-black</td></tr></table>`},
{t:"Bacterial syndromes: who causes what", lo:[1,4], y:"M", h:`
<p class="why">Vignettes give the syndrome first. Name the usual suspects, and you know what your empiric antibiotic has to cover.</p>
<table class="tbl"><tr><th>Syndrome</th><th>Usual suspects</th></tr>
<tr><td>Meningitis</td><td>Adults: <i>S. pneumoniae</i>, <i>N. meningitidis</i>. Newborns: GBS, <i>E. coli</i>, <i>Listeria</i></td></tr>
<tr><td>Community pneumonia</td><td><i>S. pneumoniae</i>, <i>H. influenzae</i>, <i>S. aureus</i>; atypicals: <i>Mycoplasma</i>, <i>Chlamydia</i>, <i>Legionella</i></td></tr>
<tr><td>Pharyngitis</td><td>Mostly viral; bacterial = GAS</td></tr>
<tr><td>Skin and soft tissue</td><td><i>S. aureus</i>, GAS</td></tr>
<tr><td>UTI</td><td>KEEPS: <i>Klebsiella</i>, <i>E. coli</i> (most), Enterococcus, <i>Proteus</i>, <i>S. saprophyticus</i> (young women)</td></tr>
<tr><td>Intra-abdominal</td><td>Gut GNB + anaerobes (<i>Bacteroides</i>) + Enterococcus</td></tr>
<tr><td>STI</td><td><i>C. trachomatis</i>, <i>N. gonorrhoeae</i>, <i>T. pallidum</i> (syphilis)</td></tr></table>`},
{t:"Virus structure", lo:[2], y:"H", h:`
<ul><li>A virus is an <span class="k">obligate intracellular parasite</span>: a DNA <i>or</i> RNA genome in a protein capsid (capsid + genome = nucleocapsid).</li>
<li><b>Enveloped</b> viruses wrap themselves in host membrane when they bud out. That envelope dries out easily, so alcohol kills them.</li>
<li><b>Naked</b> viruses (<span class="k">norovirus, rotavirus</span>) are <span class="k">much harder to kill</span>. That's why norovirus spreads through wards and needs soap and water.</li>
<li>Envelope <b>glycoproteins</b> are what the virus attaches with, and they are the <span class="k">targets of antibodies and vaccines</span> (e.g. the influenza HA).</li></ul>`},
{t:"Viral genomes: Baltimore classification", lo:[2], y:"M", h:`
<p class="why">Don't memorise all seven groups. Know the handful of viruses below, and know that mRNA is always the (+) strand.</p>
<table class="tbl"><tr><th>Genome</th><th>Examples you'll see</th><th>Why it matters</th></tr>
<tr><td>dsDNA</td><td>Herpesviruses (HSV, VZV, CMV, EBV)</td><td>Viral DNA polymerase = acyclovir target</td></tr>
<tr><td>(+) ssRNA</td><td>SARS-CoV-2, HCV, enteroviruses</td><td>Genome can be read directly like mRNA</td></tr>
<tr><td>(−) ssRNA</td><td>Influenza, measles, RSV</td><td>Must bring its own RNA polymerase</td></tr>
<tr><td>dsRNA</td><td>Rotavirus</td><td>—</td></tr>
<tr><td>Retrovirus (RNA → DNA)</td><td><b>HIV</b></td><td>Reverse transcriptase = drug target</td></tr>
<tr><td>dsDNA-RT</td><td>Hepatitis B</td><td>—</td></tr></table>`},
{t:"Viral replication cycle (7 steps)", lo:[2], y:"M", h:`
<p class="why">Learn the cycle so you can hang drug targets on it.</p>
<ol class="steps"><li>Attachment</li><li>Entry</li><li>Uncoating</li><li>Protein synthesis</li><li>Genome replication</li><li>Assembly</li><li>Release</li></ol>
<ul><li><b>Influenza</b> attaches to sialic acid and needs neuraminidase to get out → <b>oseltamivir</b> blocks release.</li>
<li><b>HIV</b> attaches to CD4 + a co-receptor. Every step is a drug class: fusion, co-receptor, reverse transcriptase, integrase, protease inhibitors.</li></ul>`},
{t:"Fungi", lo:[3], y:"H", h:`
<ul><li>The membrane contains <span class="k">ergosterol</span> and the wall contains β-glucan and chitin. Both are <b>drug targets</b>; β-glucan and galactomannan are also <b>blood tests</b>.</li></ul>
<table class="tbl"><tr><th>Form</th><th>Looks like</th><th>Clinical examples</th></tr>
<tr><td><b>Yeast</b></td><td>Single budding cells</td><td><i>Candida</i> (thrush, line infections); <i>Cryptococcus</i> (meningitis in HIV)</td></tr>
<tr><td><b>Mould</b></td><td><span class="k">Hyphae</span></td><td><i>Aspergillus</i> (lung infection in neutropenia); dermatophytes (tinea)</td></tr>
<tr><td><b>Dimorphic</b></td><td>Mould in soil, yeast in the body</td><td><i>Histoplasma</i>, <i>Blastomyces</i></td></tr></table>
<p>Superficial infections are diagnosed by looking (± skin scraping). Invasive infections need tissue culture.</p>`},
{t:"Mycobacteria", lo:[3], y:"H", h:`
<ul><li>Mycolic acid in the wall → <span class="k">acid-fast bacilli (AFB)</span>. They don't show up on Gram stain, so you have to order an AFB stain (Ziehl-Neelsen, auramine).</li>
<li>They grow <b>slowly</b> (weeks), cause <b>chronic</b> disease (TB), and need <b>months</b> of combination therapy.</li>
<li>Tests: AFB smear → mycobacterial culture → susceptibility; TB PCR for speed.</li>
<li>TB complex (<i>M. tuberculosis</i>) vs non-tuberculous mycobacteria (MAC, <i>M. abscessus</i>).</li></ul>`},
{t:"Parasites & prions", lo:[3], y:"M", h:`
<ul><li>Protozoa (malaria, <i>Giardia</i>), helminths (worms), ectoparasites (scabies).</li>
<li><span class="k">Parasites can't be cultured</span>. Diagnose malaria with <b>thick and thin blood smears</b>, rapid antigen test, or PCR; gut parasites with stool ova and parasites.</li>
<li><b>Prions</b> are misfolded proteins, not microbes (CJD).</li></ul>`},
{t:"Using classification for a differential", lo:[4], y:"M", h:`
<p class="why">Use the patient's risk factors to decide which groups of microbes to add to your differential.</p>
<table class="tbl"><tr><th>Patient</th><th>Add to your differential</th></tr>
<tr><td>Anyone</td><td>Typical bacteria (GP and GN), viruses, non-infectious causes</td></tr>
<tr><td>Immunocompromised</td><td>+ <b>fungi, mycobacteria</b></td></tr>
<tr><td>Travel, immigration, exposures</td><td>+ <b>parasites, mycobacteria, fungi</b></td></tr>
<tr><td>Rash on palms and soles</td><td>Atypicals: <b>syphilis</b>, rickettsia; HIV</td></tr></table>
<div class="case">88-year-old with fever and <b>lobar</b> consolidation → typical bacteria, above all <b><i>S. pneumoniae</i></b>. Atypicals and viruses rarely cause a lobar pattern; fungi only if immunocompromised.</div>`}
],
rr:[
"Gram + = thick peptidoglycan, purple. Gram − = thin peptidoglycan + LPS outer membrane, pink.",
"GPC clusters = Staph: coagulase + = S. aureus (always real in blood); CoNS in 1 of several sets = contaminant. PWID + GPC clusters in blood → vancomycin.",
"Strep are catalase −. GAS: throat/skin/nec fasc, always penicillin-sensitive. GBS: neonatal sepsis/meningitis. S. pneumoniae: #1 CAP. Enterococcus: cephalosporins miss it.",
"GNB: E. coli = #1 UTI; Klebsiella lactose +; Pseudomonas = resistant hospital bug. Intra-abdominal = add anaerobe cover (metronidazole for Bacteroides).",
"Clostridium: difficile → colitis (oral vanco, soap & water); tetani → spastic; botulinum → flaccid (no honey <1 y); perfringens → gangrene.",
"Not on Gram stain: Mycoplasma (no wall → β-lactams useless), Chlamydia (intracellular), Treponema, mycobacteria (acid-fast).",
"Virus = obligate intracellular parasite; envelope from host membrane by budding; naked viruses (norovirus, rotavirus) survive harsh conditions; glycoproteins = vaccine targets.",
"Baltimore: I dsDNA HSV · II ssDNA parvo B19 · III dsRNA rotavirus · IV +RNA HCV · V −RNA influenza · VI RT HIV · VII dsDNA-RT HBV.",
"Replication: attach → enter → uncoat → translate → replicate genome → assemble → release.",
"Fungi: ergosterol membrane + chitin/β-glucan wall. Yeast (Candida, Crypto), mould (Aspergillus), dimorphic (Histo, Blasto).",
"Mycobacteria: acid-fast (mycolic acid), ZN/auramine, slow, chronic, months-years of Rx.",
"Parasites: diagnose by microscopy, PCR, antigen — not culture."],
cards:[
["Why do Gram-positive bacteria stain purple?","Thick peptidoglycan wall retains crystal violet."],
["What structure do Gram-negatives have that Gram-positives lack?","Outer membrane containing lipopolysaccharide (LPS)."],
["GPC in clusters, catalase +, coagulase + = ?","Staphylococcus aureus"],
["Coagulase-negative staph grows in 1 of 4 blood culture bottles. Meaning?","Probable skin contaminant — not a true bacteremia."],
["Which test separates S. aureus from S. epidermidis?","Coagulase (S. aureus +)."],
["Catalase separates which two genera?","Staphylococcus (+) vs Streptococcus (−)."],
["Top cause of neonatal meningitis?","Group B strep (S. agalactiae); also E. coli, Listeria."],
["Why doesn't the lab test GAS susceptibility to penicillin?","GAS is universally penicillin-susceptible."],
["Which common GPC do cephalosporins NOT cover?","Enterococcus"],
["Motile, non-lactose-fermenting GNB with blue-green pigment, highly resistant?","Pseudomonas aeruginosa"],
["Lactose-fermenting GNB besides E. coli?","Klebsiella"],
["Match: C. tetani / C. botulinum / C. perfringens / C. difficile","Spastic paralysis / flaccid paralysis / gas gangrene / pseudomembranous colitis."],
["Why don't β-lactams work on Mycoplasma?","No cell wall (no peptidoglycan)."],
["What is a nucleocapsid?","Capsid (protein shell) + viral genome."],
["Where does a viral envelope come from?","Host cell membrane, acquired by budding."],
["Why are norovirus and rotavirus hardy?","They are naked (non-enveloped) — more resistant to harsh conditions."],
["Baltimore group of HIV? Of HBV?","HIV = VI (ssRNA-RT). HBV = VII (dsDNA-RT)."],
["Influenza genome type?","Negative-sense ssRNA (Group V) — needs RNA-dependent RNA polymerase."],
["7 steps of viral replication","Attachment, entry, uncoating, protein synthesis, genome replication, assembly, release."],
["Influenza cellular receptor?","Sialic acid"],
["Fungal membrane sterol (drug target)?","Ergosterol"],
["Yeast vs mould?","Yeast = unicellular budding (Candida). Mould = multicellular with hyphae (Aspergillus)."],
["Why are mycobacteria acid-fast?","Mycolic acid in the cell wall; seen with Ziehl-Neelsen or auramine."],
["How are parasites usually diagnosed?","Microscopy (blood smears, stool O&P), PCR, antigen tests — culture usually not possible."]],
quiz:[
["A blood culture grows Gram-positive cocci in clusters that are catalase-positive and coagulase-positive. The organism is:",["Streptococcus pyogenes","Staphylococcus aureus","Staphylococcus epidermidis","Enterococcus faecalis"],1,"Clusters + catalase + = Staph; coagulase + identifies S. aureus. CoNS (e.g., S. epidermidis) are coagulase −."],
["Which structure is unique to Gram-negative bacteria?",["Teichoic acid","Thick peptidoglycan","Outer membrane with LPS","Lipoteichoic acid"],2,"Gram-negatives have thin peptidoglycan plus an outer membrane containing LPS."],
["A naked (non-enveloped) virus is MOST likely to:",["Be easily killed by drying and detergents","Survive harsh environmental conditions","Acquire glycoproteins by budding","Be a retrovirus"],1,"Naked viruses such as norovirus and rotavirus are generally more resistant to harsh conditions."],
["Which virus belongs to Baltimore Group V (negative-sense ssRNA)?",["Hepatitis C","Rotavirus","Influenza","Parvovirus B19"],2,"Influenza (also measles, mumps, rabies, Ebola) is (−)ssRNA. HCV is (+)ssRNA, rotavirus dsRNA, parvovirus ssDNA."],
["An HIV integrase inhibitor blocks which step?",["Attachment","Insertion of viral DNA into the host genome","Reverse transcription","Cleavage of viral polyproteins"],1,"Integrase inserts reverse-transcribed viral DNA into host DNA. Protease inhibitors block polyprotein cleavage; RT inhibitors block RNA→DNA."],
["Which fungus is thermally dimorphic?",["Candida albicans","Aspergillus fumigatus","Histoplasma","Cryptococcus"],2,"Thermally dimorphic fungi (Histoplasma, Blastomyces) are moulds in the environment and yeasts in tissue."],
["An 88-year-old has a lobar consolidation and fever. The single most likely organism is:",["Mycoplasma pneumoniae","Streptococcus pneumoniae","Aspergillus","Influenza"],1,"Typical bacteria—especially S. pneumoniae—cause lobar pneumonia; atypicals and viruses are less likely to, and fungi need immunocompromise."],
["The Ziehl-Neelsen stain detects organisms because of:",["Ergosterol","Mycolic acid","LPS","Chitin"],1,"Mycobacterial walls contain mycolic acid → acid-fast."]]
},

/* ---------------- MICROBIOME ---------------- */
{id:"w13-microbiome", title:"The Human Microbiome", who:"Dr. Megan Devlin", y:2, mins:15,
big:"Each body compartment has its own normal flora. Disease = a microbe in the wrong place (breach), an outsider invading, or the community shifting (dysbiosis).",
los:[
"Recognise that different body compartments have different microbiomes",
"Define commensal vs colonisation vs infection vs dysbiosis",
"Explain how normal flora cause disease when outside their usual compartment",
"Distinguish sterile vs non-sterile sites (and that this is evolving)"],
secs:[
{t:"Definitions", lo:[2], y:"H", h:`
<p class="why">These four words decide whether you treat. You'll get a short scenario and have to label it.</p>
<table class="tbl"><tr><th>Term</th><th>What it means</th><th>Example</th><th>Treat?</th></tr>
<tr><td><b>Commensal</b></td><td>Normal resident in its usual place</td><td><i>Staph</i> in the nose</td><td>No</td></tr>
<tr><td><b>Coloniser</b></td><td>Living somewhere unusual, but causing no disease</td><td><i>Pseudomonas</i> on a chronic wound; E. coli in the urine of an elderly woman with no symptoms</td><td><span class="k">No: colonisation isn't treated</span></td></tr>
<tr><td><b>Infection</b></td><td>Causing disease: a commensal in the wrong place, or an outsider invading</td><td><i>S. aureus</i> through broken skin → cellulitis</td><td>Yes</td></tr>
<tr><td><b>Dysbiosis</b></td><td>The whole community shifts toward a disease pattern</td><td>Bacterial vaginosis, <i>C. difficile</i> after antibiotics, eczema</td><td>Depends</td></tr></table>
<p class="small">Microbiota = the organisms; microbiome = their collective genomes. Studied by 16S rRNA or metagenomic sequencing (recognise only).</p>`},
{t:"Compartments: normal flora → disease", lo:[1,3], y:"H", h:`
<p class="why">Know the main resident of each site and how it causes disease when it ends up somewhere else. That predicts the organisms in a vignette.</p>
<table class="tbl"><tr><th>Site</th><th>Main residents</th><th>When it goes wrong</th></tr>
<tr><td><b>Skin</b></td><td>CoNS, <i>S. aureus</i>, strep</td><td>Skin is breached → cellulitis, impetigo, erysipelas, abscess (<i>S. aureus</i>, GAS)</td></tr>
<tr><td><b>Gut</b></td><td>GN rods (<i>E. coli</i>, <i>Klebsiella</i>), anaerobes (<i>Bacteroides</i>), Enterococcus</td><td>Perforation → peritonitis (GN + anaerobes, so cover both). Antibiotics → <i>C. difficile</i></td></tr>
<tr><td><b>Mouth</b></td><td>Viridans strep, oral anaerobes</td><td><span class="k">Viridans strep → endocarditis</span> after dental work; dental abscess</td></tr>
<tr><td><b>Nasopharynx</b></td><td>Can carry <i>S. pneumoniae</i>, <i>H. influenzae</i>, <i>Moraxella</i></td><td>Otitis, sinusitis, pneumonia</td></tr>
<tr><td><b>Vagina</b></td><td><span class="k"><i>Lactobacillus</i></span> (keeps pH low)</td><td>Lactobacilli drop → bacterial vaginosis, candidiasis. Outsiders: gonorrhea, chlamydia</td></tr></table>`},
{t:"Sterile vs non-sterile sites", lo:[4], y:"H", h:`
<p class="why">Growth from a sterile site is taken seriously; growth from a non-sterile site needs context before you act.</p>
<p>Sterile: <span class="k">blood, CSF, lower airways, bladder</span>. An organism there usually means infection (bacteremia, meningitis, pneumonia). The exceptions are the skin contaminant in one blood culture bottle and asymptomatic bacteriuria.</p>
<p class="small">"Urobiome" research suggests the bladder may not be truly sterile.</p>`},
{t:"Why microbiome research matters", lo:[1], y:"L", h:`
<p>Fecal microbiota transplant is proven for <b>recurrent <i>C. difficile</i></b>. Other uses (IBD, obesity, melanoma) are still being studied.</p>`}
],
rr:[
"Commensal = usual site. Coloniser = unusual site, no disease. Infection = disease. Dysbiosis = community shift toward disease.",
"Skin: CoNS, Corynebacterium, Cutibacterium, S. aureus → breach gives cellulitis/abscess (S. aureus, GAS).",
"Gut: E. coli, Klebsiella, Bacteroides, Enterococcus → perforation gives polymicrobial peritonitis.",
"Mouth: viridans strep (endocarditis), oral anaerobes. Vagina: Lactobacillus; BV & candidiasis = dysbiosis.",
"Sterile sites: blood, CSF, lower airway, bladder (bladder now debated)."],
cards:[
["Microbiome vs microbiota?","Microbiota = the organisms. Microbiome = their collective genomes."],
["Define colonisation (with example).","Microbe in an unusual habitat without causing disease — Pseudomonas in a chronic wound."],
["Define dysbiosis (2 examples).","Change in microbiome composition/diversity toward a disease pattern — bacterial vaginosis, eczema."],
["Dominant vaginal flora?","Lactobacillus"],
["Which mouth flora cause infective endocarditis?","Viridans group streptococci"],
["Organisms in peritonitis after bowel perforation?","Gram-negatives (E. coli, Klebsiella, Enterobacter) + anaerobes (Bacteroides)."],
["Name the classic sterile sites.","Blood, CSF, lower respiratory tract/alveoli, bladder (debated)."],
["Proven indication for fecal transplant?","Recurrent C. difficile infection."]],
quiz:[
["Pseudomonas grows from a chronic leg ulcer with no signs of infection. This is best described as:",["Commensalism","Colonisation","Infection","Dysbiosis"],1,"Microbe in an unusual habitat without disease = colonisation."],
["Bacterial vaginosis is an example of:",["Compartment breach","Outsider infection","Dysbiosis","Colonisation"],2,"BV (and vulvovaginal candidiasis) reflect a shift in vaginal flora away from Lactobacillus = dysbiosis."],
["Which anaerobe is a dominant normal gut organism and a key cause of peritonitis after perforation?",["Bacteroides","Fusobacterium","Clostridium tetani","Cutibacterium"],0,"Bacteroides is the classic gut GN anaerobe; perforation → GNs + Bacteroides."],
["Which site is traditionally considered sterile?",["Nasopharynx","Vagina","CSF","Skin"],2,"Blood, CSF, lower airways and bladder are classic sterile sites."]]
}
]},

{name:"2 · Transmission & prevention", lectures:[
/* ---------------- TRANSMISSION ---------------- */
{id:"w13-transmission", title:"Principles of Transmission", who:"Dr. Fatimah AlMutawa", y:3, mins:15,
big:"Infection needs all 6 links of the chain. Break any one link (usually the mode of transmission) and you stop spread.",
los:["Understand the chain of infection","List the routes of transmission of infectious agents","Describe the outcomes of transmission of an infectious agent"],
secs:[
{t:"Chain of infection (6 links)", lo:[1], y:"H", h:`
<p class="why">Questions name an intervention and ask which link it breaks. Learn the links in order, with one intervention for each.</p>
<table class="tbl"><tr><th>Link</th><th>Example</th><th>How you break it</th></tr>
<tr><td>1. Infectious agent</td><td>The bug</td><td>Antimicrobials, sterilisation</td></tr>
<tr><td>2. Reservoir</td><td>Patients, animals, water, equipment</td><td>Environmental cleaning, treat carriers</td></tr>
<tr><td>3. Portal of exit</td><td>Cough (TB), feces (cholera), skin lesions</td><td>Masking the patient, covering wounds</td></tr>
<tr><td>4. Mode of transmission</td><td>Hands, droplets, air</td><td><span class="k">Hand hygiene</span>, PPE, isolation</td></tr>
<tr><td>5. Portal of entry</td><td>Lines, catheters, broken skin</td><td>Aseptic technique, remove devices early</td></tr>
<tr><td>6. Susceptible host</td><td>Unvaccinated, immunocompromised</td><td><span class="k">Vaccination</span></td></tr></table>
<div class="mn"><b>Mnemonic:</b> "<b>A</b>ll <b>R</b>oads <b>E</b>xit <b>M</b>any <b>E</b>ntries to <b>S</b>usceptibles."</div>`},
{t:"Modes of transmission", lo:[2], y:"H", h:`
<p class="why">The route decides the precautions. Exams name a disease and ask which PPE or room it needs.</p>
<table class="tbl"><tr><th>Route</th><th>How to recognise it</th><th>Classic diseases</th></tr>
<tr><td><b>Contact</b> (most common)</td><td>Hands, surfaces, equipment</td><td><i>C. difficile</i>, MRSA, norovirus, RSV</td></tr>
<tr><td><b>Droplet</b></td><td><span class="k">Large particles (≥5 µm), fall within 2 m</span></td><td>Influenza, pertussis, meningococcus, mumps</td></tr>
<tr><td><b>Airborne</b></td><td><span class="k">Small particles (&lt;5 µm), stay suspended</span>; need N95 + negative-pressure room</td><td><span class="k">TB, measles, varicella</span></td></tr>
<tr><td><b>Common vehicle</b></td><td>One contaminated source → many people at once</td><td>Food, IV fluid, medication</td></tr>
<tr><td><b>Vector</b></td><td>Insects or ticks</td><td>West Nile, Lyme, malaria</td></tr></table>
<p class="small">Measles can still infect people up to 90 minutes after the patient has left the room.</p>`},
{t:"Aerosol-generating medical procedures (AGMPs)", lo:[2], y:"L", h:`
<p>Intubation, CPR, bronchoscopy, nebulisers and CPAP/BiPAP turn droplets into aerosols, so staff need an <b>N95</b> even for droplet diseases.</p>`},
{t:"Will exposure become infection?", lo:[2,3], y:"M", h:`
<p>Not every exposure infects. The odds depend on <b>host susceptibility, dose (inoculum), how virulent the bug is, and whether control measures were used</b>. Devices (lines, catheters, tubes) and broken skin open portals of entry.</p>`},
{t:"Outcomes of transmission", lo:[3], y:"H", h:`
<p class="why">Expect definition questions: these terms sound similar but mean different things.</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th></tr>
<tr><td><b>Pathogenicity</b></td><td>Whether a bug <i>can</i> cause disease</td></tr>
<tr><td><b>Virulence</b></td><td>How <i>severe</i> the disease is (toxins, capsule, adherence)</td></tr>
<tr><td><b>Invasiveness</b></td><td>Ability to enter and spread through tissue</td></tr>
<tr><td><b>Colonisation</b></td><td>Growth <span class="k">without tissue invasion or injury</span></td></tr>
<tr><td><b>Herd immunity</b></td><td>Enough people are immune that the bug can't reach the few who aren't</td></tr></table>`}
],
rr:[
"Chain: agent → reservoir → portal of exit → mode → portal of entry → susceptible host.",
"Droplet ≥5 µm, <2 m (pertussis, meningococcus). Airborne <5 µm, suspended (TB, measles, varicella).",
"Contact is the most common mode (C. diff, MRSA, CPE, GI & resp viruses).",
"Common vehicle → large outbreaks (food, IV fluid). Vector-borne not seen in Canadian hospitals.",
"Colonisation = growth without invasion/injury. Virulence: toxin, invasion, capsule, adherence, intracellular survival."],
cards:[
["List the 6 links of the chain of infection.","Agent, reservoir, portal of exit, mode of transmission, portal of entry, susceptible host."],
["Droplet particle size and distance?","≥5 µm; travel <2 m."],
["Airborne particle size?","<5 µm; remain suspended and spread on air currents."],
["3 classic airborne infections?","Tuberculosis, measles, varicella (chickenpox)."],
["2 classic droplet infections from this lecture?","Pertussis and meningococcal infection."],
["How long can measles linger after the patient leaves?","Up to 90 minutes."],
["Most common mode of transmission?","Contact (direct and indirect)."],
["Define colonisation.","Microbes grow and multiply on/in host without tissue invasion or cellular injury."],
["Portal of exit for cholera? Schistosomes?","Cholera: feces. Schistosomes: urine."],
["Name 4 AGMPs.","Intubation, CPR, bronchoscopy, nebulised therapy (also sputum induction, autopsy, CPAP/BiPAP)."]],
quiz:[
["Which organism is spread by the airborne route?",["Bordetella pertussis","Neisseria meningitidis","Measles virus","C. difficile"],2,"Measles, TB and varicella are airborne (<5 µm). Pertussis and meningococcus are droplet. C. diff is contact."],
["A contaminated batch of IV fluid infects patients across several wards. The mode is:",["Indirect contact","Common vehicle","Droplet","Vector-borne"],1,"One contaminated source (food, meds, IV fluid) affecting many hosts = common vehicle."],
["Hookworm larvae entering through the feet illustrates which link?",["Reservoir","Portal of exit","Portal of entry","Mode"],2,"Skin is the portal of entry for hookworm."],
["Bacteria multiplying on skin without tissue invasion is:",["Colonisation","Asymptomatic infection","Clinical disease","Dysbiosis"],0,"Colonisation = growth without invasion or cellular injury."],
["Which is hardest to control in hospital because it requires special ventilation?",["Contact","Droplet","Airborne","Common vehicle"],2,"Airborne particles stay suspended and travel; control needs airflow management (negative pressure)."]]
},

/* ---------------- INFECTION CONTROL ---------------- */
{id:"w13-ipac", title:"Introduction to Infection Control", who:"Dr. Michael Payne", y:3, mins:20,
big:"Routine practices for everyone (risk assessment + hand hygiene), additional precautions matched to the route, and a hospital IPAC team that watches for outbreaks.",
los:["Understand the structure and function of a hospital infection control (IPAC) program","Describe the tiered approach to IPAC control measures","Describe routes of transmission and their associated additional precautions"],
secs:[
{t:"Why it matters: healthcare-associated infections", lo:[1], y:"L", h:`
<p>About 1 in 31 hospital patients has a hospital-acquired infection on any given day, and 35–55% are preventable. Line infections (CLABSI) and catheter infections (CAUTI) are the most preventable.</p>`},
{t:"The IPAC program", lo:[1], y:"L", h:`
<p>A hospital IPAC team (physician, infection control practitioners, epidemiologist) runs surveillance, hand-hygiene audits, education and outbreak response. Recognise only.</p>`},
{t:"Tiered (hierarchy of) controls", lo:[2], y:"M", h:`
<p class="why">If asked which control is most or least effective: engineering controls are the most effective, and PPE is the last line of defence.</p>
<div class="pyr"><div class="p1"><b>PPE</b>: last line, least effective</div><div class="p2"><b>Administrative</b>: staff vaccination, policies, screening at triage, education</div><div class="p3"><b>Engineering</b>: most effective. Single rooms, sinks and hand-rub dispensers, ventilation, safety syringes</div></div>`},
{t:"Routine practices (every patient, every time)", lo:[2], y:"H", h:`
<p class="why">Before every patient interaction, do a quick risk check. Choose PPE by what could touch you, not by the diagnosis.</p>
<table class="tbl"><tr><th>Ask yourself</th><th>Then wear</th></tr>
<tr><td>Could my <b>hands</b> touch blood, secretions or broken skin?</td><td>Gloves (+ hand hygiene)</td></tr>
<tr><td>Could my <b>face</b> be splashed or coughed on?</td><td>Mask + eye protection</td></tr>
<tr><td>Could my <b>clothes</b> be splashed?</td><td>Gown</td></tr></table>`},
{t:"Hand hygiene", lo:[2], y:"H", h:`
<p><span class="k">Hand hygiene is the single most important IPAC measure.</span></p>
<table class="tbl"><tr><th>Use</th><th>When</th></tr>
<tr><td><b>Alcohol hand rub</b> (default)</td><td>Hands not visibly dirty. It kills organisms and is faster and gentler.</td></tr>
<tr><td><b>Soap and water</b></td><td>Hands visibly soiled or contaminated with body fluids, and <span class="k"><i>C. difficile</i> or norovirus</span> (alcohol doesn't kill spores or naked viruses).</td></tr></table>
<p><b>4 moments:</b> before touching the patient, before a clean/aseptic procedure, after body-fluid exposure, after touching the patient or their surroundings.</p>`},
{t:"Donning & doffing order", lo:[2], y:"H", h:`
<div class="cmp"><div><h5>On</h5><ol><li>Hand hygiene</li><li>Gown</li><li>Mask/respirator</li><li>Eye protection</li><li>Gloves</li></ol></div>
<div><h5>Off</h5><ol><li>Gloves</li><li>Gown</li><li>Hand hygiene</li><li>Eye protection</li><li>Mask/respirator</li><li>Hand hygiene</li></ol></div></div>
<div class="mn"><span class="k">Gloves on last, off first</span> (they're the dirtiest). The mask comes off last because it protects your airway.</div>`},
{t:"Additional precautions by route", lo:[3], y:"H", h:`
<p class="why">The most common question in this lecture: "a patient has X, which precautions?"</p>
<table class="tbl"><tr><th>Patient has</th><th>Precautions</th><th>What you wear</th></tr>
<tr><td>MRSA, <i>C. difficile</i>, diarrhea, draining wounds</td><td><b>Contact</b></td><td>Gloves + gown</td></tr>
<tr><td>Mumps, pertussis, meningococcal meningitis, rubella</td><td><b>Droplet</b></td><td>Mask + eye protection within 2 m</td></tr>
<tr><td>Influenza or undiagnosed respiratory illness</td><td><b>Droplet + contact</b></td><td>Gloves, gown, mask, eye protection</td></tr>
<tr><td>COVID-19 <b>during an AGMP</b> (e.g. intubation)</td><td>Enhanced droplet/contact</td><td><b>N95</b>, face shield, gown, gloves</td></tr>
<tr><td><span class="k">TB, measles, chickenpox</span></td><td><b>Airborne</b></td><td><b>N95</b> + negative-pressure room</td></tr></table>`},
{t:"Case: C. difficile on the ward", lo:[3], y:"H", h:`
<div class="case">An 88-year-old, 10 days after hip surgery, got cefazolin and now has 6 loose stools a day.</div>
<ul><li>Think <b><i>C. diff</i></b>: older, in hospital, <b>recent antibiotics</b>.</li>
<li>Start <span class="k">contact precautions as soon as the test is ordered</span>. Clean hands with <b>soap and water</b>.</li>
<li>Test: GDH antigen + toxin. Treat with <span class="k">oral vancomycin</span>.</li>
<li>Precautions stop after <b>48 h without diarrhea</b>. Don't give loperamide before excluding <i>C. diff</i>.</li></ul>`},
{t:"Case: Norovirus outbreak & outbreak levels", lo:[3], y:"M", h:`
<div class="case">A ward patient starts vomiting; the next day 3 contacts and 2 staff are sick.</div>
<ul><li>Norovirus: incubation 24–48 h, very infectious, lots of vomiting, staff get sick. Use <b>soap and water</b>.</li>
<li><b>GI outbreak = ≥3 cases in 4 days.</b> Contact precautions, call IPAC, stop group activities, clean aggressively.</li>
<li>Sick staff stay off until 48 h after symptoms stop. The outbreak is over 48 h after the last case resolves.</li></ul>
<p class="small">Alert levels (recognise): Level 1 = suspected; Level 2 = confirmed outbreak, public health involved, admissions usually stopped.</p>`}
],
rr:[
"Hierarchy: engineering (most effective) > administrative > PPE (least).",
"Hand hygiene = most important measure. ABHR unless hands visibly soiled or blood/body fluid → soap & water.",
"Don: HH, gown, mask, eyes, gloves. Doff: gloves, gown, HH, eyes, mask, HH.",
"Contact = gloves+gown (MRSA, C. diff). Droplet = mask+eyes (meningitis, pertussis, rubella). Airborne = N95 + negative pressure (TB, measles, varicella). COVID + AGMP = N95 + face shield + gown + gloves.",
"C. diff: contact precautions when test ordered; GDH + toxin; PO vanco 125 mg q6h ×10 d; off precautions after 48 h without diarrhea.",
"GI outbreak = ≥3 cases in 4 days. Over 48 h after last case resolves; ill staff off 48 h after resolution."],
cards:[
["Single most important infection-control measure?","Hand hygiene."],
["When must you use soap & water instead of ABHR?","Hands visibly soiled or contaminated with blood/body fluids."],
["Order for donning PPE?","Hand hygiene → gown → mask/respirator → eye protection → gloves."],
["Order for doffing PPE?","Gloves → gown → hand hygiene → eye protection → mask → hand hygiene."],
["Which control tier is most effective?","Engineering controls (PPE is least)."],
["PPE for contact precautions? Indications?","Gloves + gown. MRSA, MDROs, C. difficile, uncontained drainage/diarrhea."],
["PPE for droplet precautions? Indications?","Mask + eye protection within 2 m. Meningitis, pertussis, rubella."],
["PPE for airborne precautions? Indications?","N95 + negative-pressure room. TB, measles, chickenpox."],
["When is enhanced droplet/contact used?","Suspected/confirmed COVID-19 undergoing an AGMP: N95, face shield, gown, gloves."],
["C. difficile test used here?","GDH antigen + toxin EIA."],
["When can C. diff contact precautions stop?","After 48 h without diarrhea (back to baseline)."],
["Threshold for a level 2 GI outbreak?","≥3 cases of GI illness within a 4-day period."],
["When is a norovirus outbreak declared over?","48 h after symptoms resolve in the last case."],
["Which HAIs are most preventable?","CLABSI and CAUTI."]],
quiz:[
["A patient with suspected pulmonary TB needs:",["Contact precautions","Droplet precautions","Airborne precautions with N95 and a negative-pressure room","Routine practices only"],2,"TB, measles and varicella require airborne precautions."],
["Which is the correct FIRST item removed when doffing?",["Mask","Gown","Gloves","Eye protection"],2,"Gloves come off first (most contaminated); mask comes off last."],
["You just examined a patient with C. difficile and your hands look clean. Per this lecture, ABHR is preferred EXCEPT when:",["Hands are visibly soiled or contaminated with blood/body fluids","Before an aseptic procedure","After touching bed rails","Before patient contact"],0,"The slide's rule: soap & water when visibly soiled or contaminated with blood/body fluids."],
["An 88-year-old on POD 10 develops diarrhea after cefazolin. The best immediate IPAC step is:",["Start loperamide and reassess","Place on contact precautions and order C. difficile testing","Wait for a positive test before isolating","Droplet precautions"],1,"Isolate when the test is ordered; IPAC removes precautions."],
["Which control is an ENGINEERING control?",["Staff vaccination policy","ABHR dispensers at point of care","N95 respirator","Education sessions"],1,"Engineering = built environment/equipment (single rooms, ABHR dispensers, safety syringes). Vaccines/education = administrative; N95 = PPE."],
["A ward has 3 patients with vomiting/diarrhea within 4 days. This meets:",["Alert level 1","Level 2 GI outbreak","Sporadic cases only","Pandemic"],1,"≥3 GI cases within 4 days = level 2 outbreak."]]
},

/* ---------------- OUTBREAK ---------------- */
{id:"w13-outbreak", title:"Outbreak Management & Epi Terms", who:"Dr. Alex Summers (MLHU)", y:2, mins:25,
big:"Know the words (endemic vs epidemic, isolation vs quarantine), the 10-step outbreak approach, why reportable diseases matter, and how to read an epi curve.",
los:["Define important epidemiologic terms in outbreak management","Describe an approach to outbreak management","Define a reportable disease and give examples","List components of an effective public-health infection control strategy"],
secs:[
{t:"Levels of disease", lo:[1], y:"H", h:`
<p class="why">You'll get a scenario and have to label it. The key is comparing the number of cases with what's <i>expected</i>.</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Sporadic</b></td><td>Occasional, irregular cases</td><td>Occasional <i>Salmonella</i></td></tr>
<tr><td><b>Endemic</b></td><td>Always present at the usual level, even if that level is high</td><td>Seasonal influenza; <span class="k">persistently high TB on a reserve</span></td></tr>
<tr><td><b>Epidemic / outbreak</b></td><td><span class="k">More cases than expected</span> (outbreak = smaller area)</td><td>SARS (2003); a ward norovirus cluster</td></tr>
<tr><td><b>Pandemic</b></td><td>Epidemic across countries or continents</td><td>COVID-19</td></tr></table>`},
{t:"Time words & separation words", lo:[1], y:"H", h:`
<div class="cmp"><div><h5>Isolation</h5><p>Separates <b>sick</b> people.</p></div><div><h5>Quarantine</h5><p>Restricts <b>exposed but well</b> people until the incubation period passes.</p></div></div>
<p><b>Incubation period</b> = exposure → symptoms. <b>Period of communicability</b> = the time someone can spread it (for COVID: 48 h before symptoms to 10 days after).</p>`},
{t:"10 steps of outbreak management", lo:[2], y:"M", h:`
<p class="why">Know the order loosely, and know what a case definition and a line list are.</p>
<ol class="steps"><li>Verify the outbreak</li><li>Confirm the diagnosis</li><li>Assemble the team</li><li>Define and find cases</li><li>Describe by person, place, time</li><li>Generate hypotheses</li><li>Test them</li><li>Control and prevent</li><li>Communicate</li><li>Debrief</li></ol>
<ul><li><b>Case definition</b> = the clinical and lab criteria that make someone count as a case.</li>
<li><b>Line list</b> = running table of cases, updated daily. It shows whether the outbreak is under control.</li></ul>`},
{t:"Reportable diseases", lo:[3], y:"M", h:`
<p>Diseases the <b>law requires</b> clinicians and labs to report to public health (e.g. hepatitis A, measles, TB). Reporting allows contact tracing and gives the Medical Officer of Health legal authority to act.</p>`},
{t:"Epidemic curves", lo:[1,2], y:"H", h:`
<p class="why">Questions show a curve and ask which kind of outbreak it is. Look at the shape.</p>
<table class="tbl"><tr><th>Curve looks like</th><th>Means</th><th>Example</th></tr>
<tr><td>One sharp peak, all cases within one incubation period</td><td><span class="k">Point common source</span></td><td>Wedding buffet</td></tr>
<tr><td>Wide plateau</td><td>Continuous common source</td><td>Contaminated water supply</td></tr>
<tr><td>Irregular spikes</td><td>Intermittent common source</td><td><i>Legionella</i> from a cooling tower</td></tr>
<tr><td>Rising successive waves over several incubation periods</td><td><span class="k">Propagated</span> (person to person)</td><td>London hepatitis A outbreak 2018–19</td></tr></table>`},
{t:"Case study: Hepatitis A in London", lo:[2,4], y:"L", h:`
<p>Hep A spreads by the fecal-oral route. The 2018–19 London outbreak was propagated among people experiencing homelessness, people who use drugs and MSM. The response was vaccination, outreach and harm reduction. The vaccine is publicly funded for people who inject drugs, people with chronic liver disease, and MSM. Post-exposure: vaccine ± immunoglobulin.</p>`},
{t:"Public health control strategy", lo:[4], y:"M", h:`
<p>Tools: isolation and quarantine, enhanced precautions, cleaning, prophylaxis for exposed people, vector control. Epidemics happen when the agent becomes more abundant or virulent, enters a new setting, spreads more easily, or the population becomes more susceptible.</p>`}
],
rr:[
"Endemic = usual level. Epidemic/outbreak = above expected. Pandemic = multi-country.",
"Incubation = exposure → symptoms. Communicability = time you can transmit.",
"Isolation = separate the SICK. Quarantine = restrict the EXPOSED.",
"10 steps: verify, confirm, team, define/find cases, person-place-time, hypothesise, test, control, communicate, debrief.",
"Reportable disease = legally required report; enables contact tracing and triggers MOH authority.",
"Point source = one sharp peak within one incubation period. Propagated = person-to-person waves over >1 incubation period."],
cards:[
["Endemic vs epidemic?","Endemic = constant/usual presence. Epidemic = increase above what is expected."],
["Isolation vs quarantine?","Isolation separates sick people; quarantine restricts movement of exposed, well people."],
["Incubation period definition?","Time from exposure to the first symptoms."],
["Period of communicability (definition + SARS-CoV-2)?","Time a person can transmit; COVID: 48 h before symptoms to 10 days after."],
["First 2 steps of outbreak management?","Verify the outbreak, confirm the diagnosis."],
["What is a line list?","Daily-updated list of cases in an outbreak."],
["What is a reportable disease?","A disease that legislation requires clinicians/labs/institutions to report to public health."],
["Epi curve of a point common-source outbreak?","Single sharp peak, all cases within one incubation period."],
["Epi curve of a propagated outbreak?","Successive waves over more than one incubation period (person-to-person)."],
["Intermittent common-source example?","Legionella from a cooling tower."],
["Hepatitis A transmission route?","Fecal-oral."],
["Who gets publicly funded Hep A vaccine in Ontario?","IV drug users, chronic liver disease (incl. HBV/HCV), MSM."]],
quiz:[
["People exposed to measles but currently well are asked to stay home for the incubation period. This is:",["Isolation","Quarantine","Contact precautions","Herd immunity"],1,"Quarantine restricts exposed, well people; isolation separates the sick."],
["Cases rise in waves spanning several incubation periods, spread person-to-person. The epi curve is:",["Point common-source","Continuous common-source","Intermittent common-source","Propagated"],3,"Propagated outbreaks show successive waves over >1 incubation period."],
["Why is making a disease 'reportable' important?",["It guarantees free treatment","It triggers public health authority and enables contact tracing","It replaces the need for lab confirmation","It is only for international travel"],1,"Reportability enables surveillance, contact tracing and triggers the MOH's legislative authority."],
["What is the FIRST step in outbreak management?",["Implement control measures","Assemble the team","Verify the outbreak","Generate hypotheses"],2,"Verify the outbreak → confirm diagnosis → assemble team…"],
["A case definition includes:",["Only lab criteria","Clinical signs/symptoms plus laboratory criteria","Only exposure history","The epi curve"],1,"Case definitions combine clinical and lab criteria and vary by jurisdiction."]]
}
]},

{name:"3 · Diagnosis: the micro lab", lectures:[
/* ---------------- MICRO LAB UTILIZATION ---------------- */
{id:"w13-lab", title:"Utilizing the Microbiology Lab", who:"Dr. Fatimah AlMutawa", y:2, mins:20,
big:"The right specimen, collected before antibiotics, decides the result. Choose microscopy, culture, molecular or serology by what each can and can't tell you.",
los:["Understand the role of the micro lab in the healthcare system","Identify appropriate specimens for common suspected infections","Explain the role of microscopy","Explain how culture and antimicrobial susceptibility testing are used","Explain molecular testing and its advantages/disadvantages","Explain the principle of serologic testing"],
secs:[
{t:"Role & phases of testing", lo:[1], y:"L", h:`
<p>The lab supports diagnosis, treatment, infection control and public health. Most errors happen <b>before</b> the test is run (pre-analytic): the wrong patient, wrong specimen or poor collection.</p>`},
{t:"Specimen rules & rejection criteria", lo:[2], y:"H", h:`
<p class="why">Exams ask why a specimen was rejected or which specimen is best. Remember: a bad specimen gives a misleading result.</p>
<div class="cmp"><div><h5>A good specimen</h5><ul><li>Comes from the <b>actual site</b> of infection</li><li>Is collected <span class="k">before antibiotics</span> (when that won't delay urgent treatment)</li><li>Has enough volume</li><li>Avoids normal flora: <span class="k">tissue or aspirate, not a superficial swab</span></li><li>Is labelled with <span class="k">2 patient identifiers</span></li></ul></div>
<div><h5>The lab rejects it if</h5><ul><li>Unlabelled or mislabelled</li><li>Too little volume</li><li>Wrong container or transport medium</li><li>Leaking</li><li>Delayed or stored wrongly</li></ul></div></div>
<table class="tbl"><tr><th>Suspect</th><th>Send</th></tr>
<tr><td>Bacteremia</td><td>2 sets of blood cultures</td></tr><tr><td>Meningitis</td><td>CSF (LP) + blood cultures</td></tr>
<tr><td>Pneumonia</td><td>Sputum (or BAL); NP swab for viruses</td></tr><tr><td>Diarrhea</td><td>Stool</td></tr>
<tr><td>UTI</td><td>Midstream or catheter urine</td></tr><tr><td>Deep wound or osteomyelitis</td><td>Tissue or bone</td></tr></table>`},
{t:"Direct vs indirect tests", lo:[3,4,5,6], y:"M", h:`
<p><b>Direct</b> tests find the bug itself: microscopy, culture, PCR, antigen. <b>Indirect</b> tests find the patient's antibody response: <b>serology</b>.</p>`},
{t:"Microscopy & stains", lo:[3], y:"M", h:`
<table class="tbl"><tr><th>Looking for</th><th>Stain</th></tr>
<tr><td>Bacteria; is the specimen good quality?</td><td><b>Gram</b> (positive = purple, negative = pink)</td></tr>
<tr><td>TB and other mycobacteria</td><td><span class="k">Acid-fast</span> (Ziehl-Neelsen: red rods)</td></tr>
<tr><td>Fungi</td><td>Calcofluor white / KOH</td></tr>
<tr><td>Malaria</td><td><span class="k">Thick and thin blood smears</span> (Giemsa)</td></tr></table>`},
{t:"Culture & susceptibility", lo:[4], y:"M", h:`
<p class="why">Culture is the only test that gives you a living isolate, so it's the only one that gives <b>susceptibilities</b>.</p>
<p>Most bacteria grow by 24–48 h; ID by MALDI-TOF. <span class="k">Parasites can't be cultured</span>, and mycobacteria take weeks.</p>
<p class="small">Media types (selective, differential, enrichment) and incubation conditions: recognise only.</p>`},
{t:"Molecular testing (PCR)", lo:[5], y:"M", h:`
<div class="cmp"><div><h5>Use PCR when</h5><ul><li>The bug is slow or hard to grow</li><li>You need it fast</li><li>Antibiotics already given (detects dead organisms)</li><li>You need a viral load</li></ul></div>
<div><h5>Limits</h5><ul><li>Only finds what it's designed to look for</li><li><b>No isolate, so no susceptibilities</b></li><li>A positive result can come from dead organisms</li></ul></div></div>`},
{t:"Serology & antigen detection", lo:[6], y:"H", h:`
<p class="why">Serology questions give you an IgM/IgG pattern and ask what it means.</p>
<table class="tbl"><tr><th>IgM</th><th>IgG</th><th>Meaning</th></tr>
<tr><td>+</td><td>−/+</td><td><span class="k">Acute or recent infection</span></td></tr>
<tr><td>−</td><td>+</td><td><span class="k">Past infection or vaccination = immune</span></td></tr></table>
<p>If you only have IgG: take <b>acute and convalescent sera</b> 2–4 weeks apart. A <span class="k">fourfold rise</span> = recent infection. Too early → false negative; cross-reacting antibodies → false positive.</p>
<p><b>Antigen tests</b> (ELISA, rapid antigen) detect parts of the bug, e.g. malaria rapid antigen, <i>C. diff</i> GDH.</p>`},
{t:"Summary: culture vs serology vs molecular", lo:[4,5,6], y:"M", h:`
<table class="tbl"><tr><th></th><th>Culture</th><th>Serology</th><th>PCR</th></tr>
<tr><td>Detects</td><td>Living bug</td><td>Your antibodies</td><td>Bug DNA/RNA</td></tr>
<tr><td>Speed</td><td>Slow</td><td>Moderate</td><td>Fast</td></tr>
<tr><td>Susceptibility?</td><td><b>Yes</b></td><td>No</td><td>No</td></tr>
<tr><td>Main pitfall</td><td>Poor specimen</td><td>Timing</td><td>Only finds its target</td></tr></table>`}
],
rr:[
"Collect from the infection site, enough volume, BEFORE antibiotics, labelled with 2 identifiers, delivered ASAP.",
"Rejected: unlabelled/mislabelled, too little, wrong medium/swab, wrong temp/time, leaking.",
"Direct = microscopy, culture, PCR, antigen. Indirect = serology.",
"Only culture gives susceptibility and proves a living organism.",
"PCR: fast, detects dead or unculturable organisms, quantifies — but only finds targeted organisms and gives no isolate.",
"Serology: fourfold rise between acute & convalescent sera; cross-reactions cause false positives."],
cards:[
["Most important timing rule for culture specimens?","Collect before antibiotics are given."],
["List 4 specimen rejection criteria.","Unlabelled/mislabelled, insufficient quantity, wrong transport medium/swab, leaking (also wrong temp/timing, wrong site)."],
["Which test types are direct vs indirect?","Direct: microscopy, culture, molecular, antigen. Indirect: serology."],
["Which method gives antimicrobial susceptibility?","Culture."],
["2 advantages of PCR.","Detects non-viable/unculturable organisms; rapid; can quantify load."],
["2 disadvantages of PCR.","Finds only targeted organisms; no isolate for susceptibility testing."],
["What serologic change confirms acute infection?","Fourfold rise in titre between acute and convalescent sera (e.g. 1:8 → 1:32)."],
["Stain for mycobacteria? For fungi? For malaria?","Acid-fast (ZN, auramine-rhodamine); calcofluor white/KOH; Wright-Giemsa."],
["What is MALDI-TOF used for?","Rapid identification of cultured organisms by mass spectrometry."]],
quiz:[
["Which test can tell you which antibiotic will work?",["PCR","Serology","Culture with susceptibility testing","Antigen ELISA"],2,"Only culture yields an isolate for AST."],
["A patient's antibody titre goes from 1:8 to 1:32 over 3 weeks. This indicates:",["Past immunity only","Acute/recent infection (fourfold rise)","Cross-reaction","Lab error"],1,"A fourfold rise between acute and convalescent sera indicates recent infection."],
["A key DISADVANTAGE of PCR is that it:",["Cannot detect dead organisms","Is slower than culture","Only detects organisms its primers target","Requires a living organism"],2,"PCR only finds what it's designed to find and gives no isolate."],
["Which specimen would be rejected?",["Midstream urine labelled with two identifiers","Leaking stool container","CSF delivered immediately","Blood cultures drawn before antibiotics"],1,"Leakage is a rejection criterion."],
["Serology is an example of a(n):",["Direct test","Indirect test","Molecular test","Culture method"],1,"Serology measures the host antibody response = indirect."]]
},

/* ---------------- INTERPRETING MICRO TESTS ---------------- */
{id:"w13-interp", title:"Interpreting Micro Test Results", who:"Dr. Fatimah AlMutawa", y:3, mins:40,
big:"Every result is interpreted against normal flora and the clinical picture: is this a true pathogen, a contaminant, or a coloniser?",
los:["Interpret a Gram stain","Decide if blood culture isolates are true pathogens or probable contaminants","List common causes of meningitis by age group","List the most prevalent cause of CAP in adults and interpret respiratory cultures","Name organisms that colonise the urethra (normal flora)","Correlate symptoms with lab results to diagnose UTI","List common gastroenteritis organisms and how each is detected","Define susceptible, intermediate and resistant (AST)","Interpret PCR and serology"],
secs:[
{t:"Ground rules", lo:[1], y:"M", h:`
<p class="why">Don't treat normal flora. Before acting on a result, ask: was the specimen good, and does this organism belong at this site?</p>
<ul><li>Send <b>tissue or fluid, not a swab</b>, when you can. Collect <b>before antibiotics</b>.</li>
<li>Susceptibilities are only run on clinically significant isolates.</li>
<li>Usually flora (don't over-call): CoNS and diphtheroids on skin; viridans strep and <i>Candida</i> in sputum; <i>Lactobacillus</i> in the genital tract.</li></ul>`},
{t:"Reading a Gram stain", lo:[1], y:"H", h:`
<table class="tbl"><tr><th>The stain shows</th><th>Think</th></tr>
<tr><td>GP cocci in <b>clusters</b></td><td><i>Staphylococcus</i> (<i>S. aureus</i> vs CoNS)</td></tr>
<tr><td>GP cocci in <b>chains or pairs</b></td><td>Strep or Enterococcus. Lancet-shaped pairs = <i>S. pneumoniae</i></td></tr>
<tr><td>GN <b>rods</b></td><td><i>E. coli</i>, <i>Klebsiella</i>, <i>Pseudomonas</i></td></tr>
<tr><td>GN <b>diplococci</b></td><td><i>Neisseria</i></td></tr>
<tr><td>Budding <b>yeast</b></td><td><i>Candida</i></td></tr>
<tr><td>Lots of squamous epithelial cells</td><td><span class="k">Poor specimen (saliva)</span>: reject it</td></tr></table>`},
{t:"Blood cultures: pathogen or contaminant?", lo:[2], y:"H", h:`
<p class="why">A classic exam question: one bottle grows skin flora. Do you treat?</p>
<p>Collection: <span class="k">volume matters most</span>, take ≥2 sets from separate venipunctures, disinfect the skin, draw before antibiotics. Never send a catheter tip without a peripheral blood culture.</p>
<div class="cmp"><div><h5>Probably a CONTAMINANT</h5><ul><li><span class="k">Skin flora (CoNS, <i>Corynebacterium</i>, <i>Cutibacterium</i>, <i>Bacillus</i>) in only ONE of several sets</span></li><li>Patient doesn't look septic</li><li>Long time to positivity</li></ul></div>
<div><h5>Probably REAL</h5><ul><li><span class="k">Same organism in repeated sets</span></li><li>Organisms that are never contaminants: <i>S. aureus</i>, <i>E. coli</i> and other GN rods, <i>S. pneumoniae</i></li><li>Skin flora in several sets in a patient with a prosthetic valve, line or immunocompromise</li></ul></div></div>`},
{t:"CSF & meningitis", lo:[3], y:"H", h:`
<p class="why">Two exam skills: read the CSF pattern, and name the likely bug for the patient's age.</p>
<table class="tbl"><tr><th></th><th>WBC</th><th>Cells</th><th>Glucose</th><th>Protein</th></tr>
<tr><td><b>Bacterial</b></td><td>Very high (1000s)</td><td><b>Neutrophils</b></td><td><b>Low</b></td><td><b>High</b></td></tr>
<tr><td>Viral</td><td>Moderate</td><td>Lymphocytes</td><td>Normal</td><td>Mildly ↑</td></tr>
<tr><td>TB / fungal</td><td>Moderate</td><td>Lymphocytes</td><td>Low</td><td>High</td></tr></table>
<table class="tbl"><tr><th>Patient</th><th>Likely bacteria</th></tr>
<tr><td>Newborn (&lt;1 month)</td><td><span class="k">GBS, <i>E. coli</i>, <i>Listeria</i></span></td></tr>
<tr><td>Child or adult</td><td><span class="k"><i>S. pneumoniae</i>, <i>N. meningitidis</i></span></td></tr>
<tr><td>&gt;50, or immunocompromised</td><td>Add <i>Listeria</i> (and GN rods)</td></tr>
<tr><td>After neurosurgery or head trauma</td><td><i>S. aureus</i>, CoNS, GN rods incl. <i>Pseudomonas</i></td></tr></table>
<p class="small">Send tube #2 or #3 for culture, plus blood cultures. Viral: enterovirus, HSV (PCR). Fungal: <i>Cryptococcus</i> (CSF antigen).</p>`},
{t:"Respiratory: CAP, HAP & sputum", lo:[4], y:"M", h:`
<table class="tbl"><tr><th></th><th>Community-acquired (CAP)</th><th>Hospital-acquired (HAP)</th></tr>
<tr><td>Main bugs</td><td><span class="k"><i>S. pneumoniae</i> (#1)</span>, <i>H. influenzae</i>, <i>Moraxella</i>, atypicals (<i>Mycoplasma</i>, <i>Legionella</i>, <i>Chlamydia</i>), viruses</td><td><b>GN rods</b> (incl. <i>Pseudomonas</i>) and <i>S. aureus</i></td></tr>
<tr><td>Risk</td><td>Age, chronic lung/heart disease, recent flu, alcohol</td><td>ICU, ventilation, aspiration</td></tr></table>
<p><b>Sputum quality:</b> many squamous cells = saliva, so the lab rejects it. Neutrophils with few squamous cells = a good sample. <i>Candida</i> and viridans strep in sputum are flora.</p>`},
{t:"Urine & UTI", lo:[5,6], y:"H", h:`
<p class="why">Most commonly tested: asymptomatic bacteriuria. Don't treat it unless the patient is in an exception group.</p>
<p><span class="k">Asymptomatic bacteriuria → NOT treated</span>, <b>except</b>: <span class="k">pregnancy</span>, before an invasive urologic procedure, children with reflux. This is common in elderly and catheterised patients.</p>
<p><b>Real uropathogens</b> (KEEPS): <i>Klebsiella</i>, <i>E. coli</i>, Enterococcus, <i>Proteus</i>, <span class="k"><i>S. saprophyticus</i></span> (the one CoNS that counts in urine).</p>
<p>Collect midstream or by catheter; <span class="k">never from the collection bag</span>. Always interpret with symptoms.</p>`},
{t:"Gastroenteritis", lo:[7], y:"H", h:`
<p class="why">Most diarrhea needs no test and no antibiotics. Test when it's bloody, severe, prolonged, or follows antibiotics.</p>
<table class="tbl"><tr><th>Scenario</th><th>Do</th></tr>
<tr><td>Mild watery diarrhea, incl. traveller's</td><td><span class="k">Supportive care (fluids)</span></td></tr>
<tr><td>Diarrhea after antibiotics or in hospital</td><td><i>C. difficile</i>: GDH antigen + toxin</td></tr>
<tr><td>Bloody or severe</td><td>Stool culture (<i>Salmonella</i>, <i>Shigella</i>, <i>Campylobacter</i>, <i>E. coli</i> O157)</td></tr>
<tr><td>Outbreak, vomiting</td><td>Viral PCR (norovirus)</td></tr>
<tr><td>Prolonged, travel</td><td>Ova and parasites (<i>Giardia</i>)</td></tr></table>`},
{t:"Skin & soft tissue / wounds", lo:[1], y:"M", h:`
<p>Cellulitis and impetigo are <b>clinical diagnoses</b> (<i>S. aureus</i> ± GAS), so swabs usually aren't needed. If sampling, take tissue from the advancing margin. Superficial swabs of chronic wounds grow colonisers.</p>`},
{t:"Susceptibility: S, I, R", lo:[8], y:"H", h:`
<p><b>MIC</b> = the lowest drug concentration that stops growth. <b>Breakpoint</b> = the MIC (or zone size) cut-off used to call the result S, I or R.</p>
<table class="tbl"><tr><th>Result</th><th>What to do</th></tr>
<tr><td><b>Susceptible</b></td><td>Normal dosing works</td></tr>
<tr><td><b>Intermediate</b></td><td>May work at higher doses or where the drug concentrates (e.g. urine)</td></tr>
<tr><td><b>Resistant</b></td><td>Don't use</td></tr></table>
<div class="mn">MIC: <b>lower = more susceptible</b>. Disk diffusion: <b>bigger zone = more susceptible</b>.</div>`},
{t:"Serology & PCR interpretation", lo:[9], y:"H", h:`
<table class="tbl"><tr><th>IgM</th><th>IgG</th><th>Meaning</th></tr>
<tr><td>−</td><td>+</td><td><span class="k">Immune</span> (past infection or vaccine)</td></tr>
<tr><td>+</td><td>+</td><td>Acute or recent infection</td></tr>
<tr><td>+</td><td>−</td><td>Very early infection, or a false positive</td></tr></table>
<div class="mn"><b>IgM = "iMmediate"</b> · <b>IgG = "Gone / Got it"</b>.</div>
<p>A positive PCR shows DNA/RNA is present, not that the bug is alive or causing the illness.</p>`}
],
rr:[
"Blood cultures: volume is most critical. Skin flora (CoNS, Bacillus, Corynebacterium, Cutibacterium) in 1 of several sets = likely contaminant; same organism in repeated sets = true pathogen.",
"Never send a catheter tip without a peripheral blood culture.",
"CSF tube #2 or #3 for culture. Bacterial: neutrophils 1000–5000, glucose <40, protein 100–500.",
"Meningitis <1 mo: GBS, E. coli, Listeria. 2–50 y: S. pneumoniae, N. meningitidis. >50 y: add Listeria + GNB.",
"Most common CAP cause in adults: S. pneumoniae. HAP: Gram-negatives. Sputum with many SECs = saliva → reject.",
"Uropathogens: GNB, S. aureus, S. saprophyticus, Enterococcus, large-colony β-hemolytic strep. CoNS (except saprophyticus), Lactobacillus, diphtheroids = flora.",
"Treat asymptomatic bacteriuria only in pregnancy, before urologic procedures, kids with VUR. Never culture from the bag.",
"GI: culture for Salmonella/Shigella/Campylobacter/Yersinia/E. coli O157; GDH+toxin for C. diff; PCR for noro/rota/adeno; O&P for Giardia/Crypto.",
"S = works at usual doses; I = works if concentrated at site or higher dose; R = won't work. Bigger zone/lower MIC = more susceptible.",
"IgM+ = acute. IgG+ IgM− = immune."],
cards:[
["Most critical factor in blood culture collection?","Volume of blood collected."],
["CoNS in 1 of 4 blood culture sets — interpretation?","Probable contaminant (skin flora in one of several sets)."],
["4 skin organisms that are typical blood-culture contaminants?","CoNS, Bacillus (not anthracis), Corynebacterium, Cutibacterium (P. acnes)."],
["Rule for catheter tips?","Never submit a catheter tip without an accompanying peripheral (venipuncture) blood culture."],
["Which CSF tube goes for bacterial culture?","Tube #2 or #3, not #1."],
["Classic bacterial meningitis CSF?","WBC 1000–5000 neutrophils, glucose <40 mg/dL, protein 100–500 mg/dL."],
["Neonatal (<1 month) meningitis causes?","GBS, E. coli, Listeria monocytogenes."],
["Meningitis causes ages 2–50?","S. pneumoniae, N. meningitidis."],
["What organism is added to empiric thinking for meningitis >50 y?","Listeria monocytogenes (+ aerobic GNB)."],
["Most prevalent cause of CAP in adults?","Streptococcus pneumoniae."],
["Main HAP organisms?","Gram-negative bacilli (± S. aureus)."],
["Sputum with many squamous epithelial cells means?","Saliva contamination → reject."],
["Is Candida in sputum usually significant?","No — classified as a non-pathogen (flora) in sputum."],
["Which CoNS is a uropathogen?","Staphylococcus saprophyticus."],
["3 situations to treat asymptomatic bacteriuria?","Pregnancy, before invasive urologic procedure, children with vesicoureteral reflux."],
["Where should you NEVER collect urine from?","The catheter collection bag."],
["How is C. difficile detected?","GDH antigen + toxin test."],
["How are norovirus/rotavirus detected?","Viral PCR."],
["Best specimen for a skin/soft tissue infection?","Biopsy of the advancing margin."],
["Define 'intermediate' susceptibility.","MIC near attainable levels; may work where the drug concentrates or with higher-than-normal doses."],
["Hep A IgM −, IgG + means?","Immunity (past infection or vaccination)."]],
quiz:[
["One of four blood culture sets grows coagulase-negative staphylococci in a well patient. Most likely:",["True bacteremia","Contaminant","Endocarditis","Catheter infection requiring removal"],1,"Skin flora in one of several sets with an inconsistent clinical picture = probable contaminant."],
["CSF: WBC 2500 (90% neutrophils), glucose 25 mg/dL, protein 300 mg/dL. Most likely:",["Viral meningitis","Bacterial meningitis","Tuberculous meningitis","Normal"],1,"High neutrophils, low glucose, high protein = bacterial."],
["The most likely bacterial causes of meningitis in a 2-week-old are:",["S. pneumoniae and N. meningitidis","GBS, E. coli and Listeria","H. influenzae and S. aureus","Pseudomonas and CoNS"],1,"Neonates: GBS, E. coli, Listeria."],
["A sputum Gram stain shows >25 squamous epithelial cells per LPF and few neutrophils. You should:",["Report all organisms","Reject the specimen as saliva","Start antifungals","Request susceptibility on all isolates"],1,"Many SECs = oral contamination → reject and recollect."],
["Which organism in urine is considered a uropathogen rather than flora?",["Lactobacillus","Staphylococcus saprophyticus","Diphtheroids","Gardnerella"],1,"S. saprophyticus is a uropathogen; other CoNS and Lactobacillus are flora."],
["Asymptomatic bacteriuria should be treated in a:",["75-year-old with a chronic catheter","Pregnant woman","Healthy 30-year-old man","Diabetic with no symptoms"],1,"Treat only in pregnancy, before invasive urologic procedures, and children with VUR."],
["An isolate is 'intermediate' to an antibiotic. This means:",["It will never work","It may work at sites where the drug concentrates or at higher doses","It is fully susceptible","The test failed"],1,"Intermediate implies efficacy where concentrated (e.g. urine) or with higher dosing."],
["Hepatitis A IgM positive, IgG positive. Interpretation:",["Immunity from vaccine","Acute/recent infection","Never exposed","Chronic carrier"],1,"IgM+ indicates acute/recent infection."],
["Which gastroenteritis pathogen is detected by GDH antigen + toxin testing?",["Norovirus","Campylobacter","C. difficile","Giardia"],2,"C. diff uses GDH + toxin; Campylobacter by culture; noro by PCR; Giardia by O&P."]]
}
]},

{name:"4 · Treatment", lectures:[
/* ---------------- ANTIBIOTICS ---------------- */
{id:"w13-abx", title:"Choosing Antibiotics Wisely", who:"Dr. Mahshid Mohammadi", y:3, mins:40,
big:"Is it bacterial? → start empiric therapy aimed at the likely bug → culture → de-escalate to the narrowest drug. Know each class by target, spectrum and signature toxicity.",
los:["Describe the principles of appropriate antibiotic selection and use","Recognise major antibiotic classes: mechanism, spectrum and important adverse effects","Explain common mechanisms of antimicrobial resistance","Apply antibiotic principles to common clinical scenarios","Explain how stewardship protects patients and the community"],
secs:[
{t:"The 4 principles", lo:[1], y:"H", h:`
<p class="why">Every antibiotic question follows this sequence: is it bacterial, what's the likely bug, what's the narrowest drug that covers it, and can you narrow it later?</p>
<ol class="steps"><li><b>Are antibiotics indicated?</b> Is this bacterial at all?</li><li><b>Pick the empiric drug</b> for the likely bug, the severity and the patient</li><li><b>Right dose, route and duration</b></li><li><b>Reassess:</b> check cultures, then <b>narrow or stop</b></li></ol>
<table class="tbl"><tr><th>Syndrome</th><th>Antibiotics?</th></tr>
<tr><td>Cold, flu, COVID, viral sore throat, bronchitis in a healthy adult</td><td><b>No</b></td></tr>
<tr><td>Strep throat (GAS)</td><td><b>Yes</b></td></tr>
<tr><td>Otitis media, sinusitis</td><td>Sometimes</td></tr></table>`},
{t:"Choosing & timing", lo:[1,4], y:"H", h:`
<p class="why">Timing questions come as cases. The patient's stability decides whether you culture first or treat first.</p>
<table class="tbl"><tr><th>Situation</th><th>Example</th><th>Timing</th></tr>
<tr><td><b>Urgent</b></td><td>Septic shock, meningitis, febrile neutropenia</td><td><span class="k">Treat immediately</span>, at the same time as cultures</td></tr>
<tr><td><b>Subacute and stable</b></td><td>Osteomyelitis, discitis, subacute endocarditis</td><td><span class="k">Get cultures/biopsy first</span>, then treat</td></tr>
<tr><td><b>Mild, healthy patient</b></td><td>Probably viral infection</td><td>Hold off unless you're confident it's bacterial</td></tr></table>
<p>Also weigh: allergy, pregnancy (<b>β-lactams are safest</b>), kidney/liver function, whether the drug reaches the site (CSF, bone), interactions.</p>`},
{t:"Empiric choices that get asked", lo:[4], y:"H", h:`
<p class="why">This table was bolded on last year's exam, and the QBank keeps testing it. Know the first-line drug for each row.</p>
<table class="tbl"><tr><th>Infection</th><th>Bugs to cover</th><th>Choose</th></tr>
<tr><td><b>Cellulitis, no MRSA risk</b></td><td>GAS, MSSA</td><td>Oral: <span class="k">cephalexin</span> or cloxacillin. IV: <span class="k">cefazolin</span></td></tr>
<tr><td><b>Skin infection with MRSA risk</b> (PWID, prior MRSA)</td><td>+ MRSA</td><td>Oral: TMP-SMX or doxycycline. IV: <span class="k">vancomycin</span></td></tr>
<tr><td><b>Cystitis</b></td><td>KEEPS (mostly <i>E. coli</i>)</td><td>Nitrofurantoin, TMP-SMX, amoxicillin if susceptible. Avoid ciprofloxacin when possible</td></tr>
<tr><td><b>Intra-abdominal</b></td><td>Gut GN rods + <b>anaerobes</b></td><td><span class="k">Ceftriaxone + metronidazole</span> (or pip-tazo)</td></tr>
<tr><td><b>CAP, admitted</b></td><td><i>S. pneumoniae</i>, <i>H. flu</i>, atypicals</td><td><span class="k">Ceftriaxone + azithromycin</span></td></tr>
<tr><td><b><i>C. difficile</i></b></td><td><i>C. diff</i></td><td><span class="k">Oral vancomycin</span></td></tr>
<tr><td><b>MRSA bacteremia</b></td><td>MRSA</td><td>IV vancomycin</td></tr></table>`},
{t:"Spectrum, de-escalation & combinations", lo:[1,5], y:"M", h:`
<ul><li>Start <b>broad</b> when the patient is sick and the bug is unknown, then <b>de-escalate</b> to the narrowest drug once cultures are back (e.g. MSSA → cefazolin/cloxacillin).</li>
<li><b>Bactericidal</b> drugs kill (β-lactams, aminoglycosides, FQs). <b>Bacteriostatic</b> drugs stop growth (macrolides, clindamycin, tetracyclines).</li>
<li>Combinations prevent resistance or widen coverage. Example: TB is treated with RIPE (rifampin, isoniazid, pyrazinamide, ethambutol).</li>
<li>Overuse → resistance, side effects, <span class="k"><i>C. difficile</i></span>.</li></ul>`},
{t:"Classes by target", lo:[2], y:"H", h:`
<p class="why">Mechanism questions are one-liners: drug → target.</p>
<table class="tbl"><tr><th>Target</th><th>Drugs</th><th>One line</th></tr>
<tr><td><b>Cell wall</b></td><td>β-lactams; vancomycin</td><td>β-lactams <span class="k">bind PBPs</span> and block cross-linking. Vancomycin binds D-Ala-D-Ala.</td></tr>
<tr><td><b>Ribosome 30S</b></td><td>Aminoglycosides, tetracyclines (doxycycline)</td><td>"buy AT 30"</td></tr>
<tr><td><b>Ribosome 50S</b></td><td>Macrolides (azithromycin), clindamycin, linezolid</td><td>"CELL at 50"</td></tr>
<tr><td><b>DNA</b></td><td>Fluoroquinolones (cipro); metronidazole</td><td>FQ inhibit <span class="k">DNA gyrase</span>. Metronidazole damages DNA (anaerobes).</td></tr>
<tr><td><b>Folate</b></td><td>TMP-SMX</td><td>Blocks folate synthesis</td></tr></table>`},
{t:"β-lactam spectrum ladder", lo:[2,4], y:"H", h:`
<p class="why">The QBank asks this backwards: "which drug does NOT cover X?" Learn the gaps.</p>
<table class="tbl"><tr><th>Drug</th><th>Covers</th><th>Gap to remember</th></tr>
<tr><td>Penicillin G</td><td>Strep (GAS, GBS, viridans), syphilis</td><td><span class="k">Not <i>S. aureus</i></span></td></tr>
<tr><td>Amoxicillin</td><td>Strep, Enterococcus, some GN</td><td>Not <i>Pseudomonas</i>, not most <i>S. aureus</i></td></tr>
<tr><td>Cloxacillin; cefazolin / cephalexin</td><td><b>MSSA</b> + strep</td><td>Not MRSA, not Enterococcus</td></tr>
<tr><td>Ceftriaxone</td><td><i>S. pneumoniae</i> + most GN</td><td><span class="k">Not <i>Pseudomonas</i>, not Enterococcus</span>, not anaerobes</td></tr>
<tr><td>Ceftazidime</td><td>GN <b>incl. <i>Pseudomonas</i></b></td><td>Weak on gram-positives</td></tr>
<tr><td>Amox-clavulanate</td><td>+ anaerobes</td><td>Not <i>Pseudomonas</i></td></tr>
<tr><td>Pip-tazo</td><td>Broad + <i>Pseudomonas</i> + anaerobes</td><td>Not MRSA</td></tr>
<tr><td>Meropenem</td><td><b>Broadest</b>: + <i>Pseudomonas</i> + anaerobes</td><td>Not MRSA. <b>Reserve</b> for serious or resistant infections</td></tr></table>
<p class="small">Ertapenem lacks <i>Pseudomonas</i>; aztreonam is GN-only. Neither is a priority.</p>`},
{t:"Resistance", lo:[3], y:"H", h:`
<p class="why">Expect matching questions: organism ↔ mechanism.</p>
<table class="tbl"><tr><th>Organism</th><th>Mechanism</th><th>Consequence</th></tr>
<tr><td><b>MRSA</b></td><td><span class="k"><i>mecA</i> → altered PBP2a</span></td><td>Cloxacillin/cefazolin fail → vancomycin</td></tr>
<tr><td><b>ESBL</b> <i>E. coli</i>, <i>Klebsiella</i></td><td><span class="k">Plasmid β-lactamase</span> that destroys ceftriaxone</td><td>Use a carbapenem</td></tr>
<tr><td><b>VRE</b></td><td><span class="k">D-Ala-D-Ala → D-Ala-D-Lac</span></td><td>Vancomycin can't bind</td></tr>
<tr><td><b><i>Pseudomonas</i></b></td><td><span class="k">Porin loss, efflux pumps</span></td><td>Intrinsically resistant to many drugs</td></tr>
<tr><td><i>S. pneumoniae</i></td><td>Mutated PBP (PBP2x)</td><td>Penicillin resistance</td></tr>
<tr><td>CPE</td><td>Carbapenemase</td><td>Very few options left</td></tr></table>
<p class="small">GAS has never become penicillin-resistant, so its susceptibility isn't tested. Resistance genes on plasmids spread between bacteria.</p>`},
{t:"Adverse effects (signature toxicities)", lo:[2], y:"H", h:`
<table class="tbl"><tr><th>Drug</th><th>Signature toxicity</th></tr>
<tr><td><b>Aminoglycosides</b> (gentamicin, tobramycin)</td><td><span class="k">Nephrotoxicity + ototoxicity</span></td></tr>
<tr><td><b>Vancomycin</b></td><td>Nephrotoxicity</td></tr>
<tr><td><b>Fluoroquinolones</b></td><td><span class="k">Tendon rupture</span>, QT prolongation, CNS effects, <i>C. diff</i>. "Avoid if other options exist"</td></tr>
<tr><td><b>Clindamycin</b></td><td><i>C. difficile</i>. Avoid if other options exist</td></tr>
<tr><td>TMP-SMX</td><td>Hyperkalemia, rash/SJS, ↑ creatinine</td></tr>
<tr><td>β-lactams</td><td>Allergy, interstitial nephritis, seizures at high levels</td></tr>
<tr><td>Any antibiotic</td><td><i>C. difficile</i>, allergy</td></tr></table>`}
],
rr:[
"No antibiotics for colds, flu, COVID, viral pharyngitis, most bronchitis. Yes for strep pharyngitis.",
"Sick + unknown bug → broad empiric now. Stable subacute (osteo, discitis, subacute IE) → culture first.",
"De-escalate to the narrowest effective drug once cultures return.",
"β-lactams bind PBPs → block cross-linking. Doxy/aminoglycosides 30S; macrolides/clinda 50S; FQ DNA gyrase; TMP-SMX folate; metronidazole DNA damage.",
"Anti-Pseudomonal: pip-tazo, ceftazidime, mero/imipenem, aztreonam. NOT ceftriaxone, NOT ertapenem.",
"Cloxacillin/cefazolin = MSSA. Aztreonam = aerobic GN only.",
"ESBL (E. coli/Klebsiella) destroys 3rd-gen cephalosporins; plasmid-borne. MRSA = altered PBP.",
"Aminoglycoside = nephro + ototoxic. FQ = tendon, QT, CNS. TMP-SMX = SJS, ↑K. β-lactam = AIN, seizures."],
cards:[
["4 principles of anti-infective therapy?","Confirm indication; choose empiric drug; right dose/route/duration; reassess & de-escalate."],
["When should cultures be taken before antibiotics in a stable patient?","Subacute infections — osteomyelitis, discitis, subacute endocarditis."],
["What is de-escalation?","Switching to the narrowest effective antibiotic once culture/susceptibility results return."],
["Mechanism of β-lactams?","Bind penicillin-binding proteins → inhibit transpeptidase → prevent peptidoglycan cross-linking."],
["Mechanism of doxycycline?","Binds 30S ribosomal subunit, blocking aminoacyl-tRNA attachment."],
["Which classes bind the 50S subunit?","Macrolides and clindamycin."],
["Fluoroquinolone target?","DNA gyrase (DNA synthesis)."],
["Drug for MSSA (narrow)?","Cloxacillin (or cefazolin)."],
["Does ceftriaxone cover Pseudomonas?","No. Ceftazidime does."],
["Does ertapenem cover Pseudomonas?","No (meropenem/imipenem do)."],
["Aztreonam spectrum?","Aerobic Gram-negatives only (incl. some Pseudomonas); no GP or anaerobes."],
["4 antipseudomonal β-lactam options?","Piperacillin-tazobactam, ceftazidime, meropenem/imipenem, aztreonam."],
["What is ESBL and which bugs?","Plasmid-encoded β-lactamases (mainly E. coli, Klebsiella) inactivating 3rd-gen cephalosporins."],
["Aminoglycoside toxicities?","Nephrotoxicity and ototoxicity."],
["Fluoroquinolone toxicities?","Tendinopathy/rupture, QT prolongation, CNS effects."],
["TMP-SMX toxicities?","Rash, SJS, hyperkalemia, ↑ creatinine."],
["β-lactam toxicities?","Rash/allergy, interstitial nephritis, neutropenia, seizures at high levels."],
["Standard initial 4-drug TB regimen?","Isoniazid, rifampin, pyrazinamide, ethambutol."]],
quiz:[
["A 65-year-old with CAP gets ceftriaxone + doxycycline. Doxycycline works by:",["Inhibiting DNA gyrase","Inhibiting DHFR","Binding 30S and preventing aminoacyl-tRNA attachment","Binding 50S"],2,"Tetracyclines bind 30S. (Slide Q1.)"],
["Ceftriaxone's mechanism:",["30S inhibition","DNA gyrase inhibition","Binding PBPs to prevent peptidoglycan cross-linking","DHFR inhibition"],2,"All β-lactams bind PBPs. (Slide Q2.)"],
["Sputum grows Pseudomonas in HAP. Which covers it?",["Amoxicillin","Ceftriaxone","Piperacillin–tazobactam","Vancomycin"],2,"Pip-tazo covers Pseudomonas; ceftriaxone does not. (Slide Q3.)"],
["Klebsiella resistant to multiple β-lactams in a patient with recurrent UTIs. Most likely mechanism:",["Ribosomal mutation","β-lactamase production in the periplasm","Loss of teichoic acid","Altered dihydropteroate synthase"],1,"ESBL = periplasmic β-lactamases. (Slide Q4.)"],
["Day 5 of gentamicin: rising creatinine and hearing loss. Cause:",["Sulfonamide marrow suppression","Aminoglycoside nephro/ototoxicity","β-lactam interstitial nephritis","TMP-SMX SJS"],1,"Aminoglycosides cause nephrotoxicity and ototoxicity. (Slide Q5.)"],
["A stable patient with suspected vertebral osteomyelitis. Best approach:",["Start broad antibiotics immediately","Obtain cultures/biopsy before antibiotics","No workup needed","Start antifungals"],1,"Stable subacute infections → specimens first to guide months of therapy."],
["Blood cultures grow MSSA. The best narrow option:",["Meropenem","Cloxacillin","Ceftazidime","Aztreonam"],1,"Cloxacillin (or cefazolin) is narrow anti-MSSA therapy; de-escalate."],
["A 70-year-old on ciprofloxacin develops heel pain. Likely cause:",["Tendinopathy from fluoroquinolone","Hyperkalemia","Ototoxicity","Interstitial nephritis"],0,"FQ: tendinopathy/rupture, QT prolongation, CNS effects."]]
},

/* ---------------- ANTIFUNGALS / ANTIVIRALS ---------------- */
{id:"w13-afav", title:"Antifungals & Antivirals", who:"Dr. Mahshid Mohammadi", y:2, mins:12,
big:"Antifungals hit what humans lack: ergosterol (azoles, polyenes, terbinafine) and β-glucan (echinocandins). Antivirals hit viral enzymes: DNA polymerase (acyclovir) and neuraminidase (oseltamivir).",
los:["Describe the targets of antifungal and antiviral therapy","Recognise common agents and their main clinical uses","Explain mechanisms and important adverse effects","Relate fungal and viral biology to drug targets","Apply principles to common cases"],
secs:[
{t:"Antifungal targets", lo:[1,4], y:"H", h:`
<p class="why">Fungi have ergosterol (not cholesterol) in their membrane and β-glucan in their wall. Every antifungal hits one of these.</p>
<table class="tbl"><tr><th>Drug class</th><th>Target</th></tr>
<tr><td><b>Azoles</b> (fluconazole)</td><td>Block ergosterol synthesis (lanosterol 14-α-demethylase)</td></tr>
<tr><td><b>Terbinafine</b></td><td>Block ergosterol synthesis earlier (<span class="k">squalene epoxidase</span>)</td></tr>
<tr><td><b>Amphotericin B</b></td><td>Binds ergosterol → pores in the membrane</td></tr>
<tr><td><b>Echinocandins</b> (micafungin)</td><td>Block <span class="k">β-glucan</span> wall synthesis</td></tr></table>`},
{t:"Antifungal drugs", lo:[2,3,5], y:"H", h:`
<table class="tbl"><tr><th>Drug</th><th>Use it for</th><th>Watch out for</th></tr>
<tr><td>Fluconazole (azole)</td><td><i>Candida</i> (thrush, vaginal)</td><td><span class="k">CYP450 interactions (warfarin → bleeding)</span>, liver toxicity</td></tr>
<tr><td>Micafungin (echinocandin)</td><td>Invasive <i>Candida</i>, candidemia</td><td><span class="k">Poor penetration into the CNS, eye and urine</span></td></tr>
<tr><td>Amphotericin B</td><td>Severe invasive fungal infection (e.g. cryptococcal meningitis)</td><td><span class="k">Nephrotoxicity</span></td></tr>
<tr><td>Terbinafine</td><td>Dermatophytes: skin and nails</td><td>Liver toxicity</td></tr></table>
<div class="mn"><b>Ampho-terrible</b> → kidneys. <b>Azoles</b> → liver + interactions. <b>Echino</b>candins → the wall, but they can't reach the eye or brain.</div>`},
{t:"Antivirals", lo:[2,3,4,5], y:"H", h:`
<table class="tbl"><tr><th>Virus</th><th>Drug</th><th>Key fact</th></tr>
<tr><td><b>HSV, VZV</b></td><td>Acyclovir; valacyclovir</td><td>Guanosine analogue → <span class="k">inhibits viral DNA polymerase</span>. IV acyclovir → <span class="k">nephrotoxicity</span> (hydrate). <span class="k">Valacyclovir = prodrug with better oral absorption</span></td></tr>
<tr><td><b>CMV</b></td><td>Ganciclovir (IV); valganciclovir (oral)</td><td><span class="k">Valganciclovir = oral option for CMV</span>. Foscarnet if resistant (nephrotoxic)</td></tr>
<tr><td><b>Influenza</b></td><td><span class="k">Oseltamivir</span> (or zanamivir); baloxavir</td><td>Neuraminidase inhibitors stop virions from <b>budding/release</b>. Start early</td></tr></table>
<p class="small">HIV drugs map onto the replication cycle (fusion, RT, integrase, protease). Covered later.</p>`}
],
rr:[
"Azoles (fluconazole) block ergosterol synthesis → hepatotoxic, many interactions; used for Candida/thrush.",
"Amphotericin B binds ergosterol → nephrotoxic; for severe invasive fungal infection.",
"Echinocandins (micafungin) block β-D-glucan synthesis → invasive Candida; well tolerated.",
"Terbinafine → dermatophytes (skin/nails), hepatotoxic. Flucytosine → marrow suppression.",
"Acyclovir/valacyclovir: HSV/VZV, inhibit viral DNA polymerase; acyclovir nephrotoxic; valacyclovir = oral prodrug.",
"Oseltamivir: influenza A/B neuraminidase inhibitor; start early; N/V."],
cards:[
["Fluconazole target?","Fungal ergosterol synthesis."],
["Amphotericin B mechanism + key toxicity?","Binds ergosterol; nephrotoxicity."],
["Echinocandin target? Example?","β-D-glucan synthesis (cell wall); micafungin."],
["Terbinafine is used for?","Dermatophyte skin and nail infections (hepatotoxic)."],
["Flucytosine key adverse effect?","Bone marrow suppression."],
["Acyclovir mechanism?","Inhibits viral DNA polymerase (activated preferentially in infected cells)."],
["Why use valacyclovir over acyclovir orally?","Prodrug with better oral bioavailability → less frequent dosing."],
["Acyclovir key toxicity?","Nephrotoxicity (especially IV/high exposure)."],
["Oseltamivir mechanism?","Neuraminidase inhibitor — prevents release of new influenza virions."],
["When is oseltamivir most beneficial?","When started early."]],
quiz:[
["Oral thrush after broad-spectrum antibiotics; fluconazole is prescribed. Its main target:",["Bacterial cell wall","Fungal ergosterol synthesis","Viral DNA polymerase","β-D-glucan synthesis"],1,"Azoles inhibit ergosterol synthesis. (Slide case 1.)"],
["Patient on amphotericin B. Most important adverse effect to monitor:",["Nephrotoxicity","Tendon rupture","Hyperkalemia","Marrow suppression"],0,"Ampho = nephrotoxic. (Slide case 2.)"],
["Micafungin works by:",["Inhibiting fungal DNA synthesis","Inhibiting β-D-glucan synthesis","Binding ergosterol","Inhibiting viral protein synthesis"],1,"Echinocandins block β-D-glucan (cell wall). (Slide case 3.)"],
["Acyclovir inhibits HSV primarily by:",["Inhibiting viral DNA synthesis","Inhibiting neuraminidase","Disrupting the envelope","Inhibiting ergosterol synthesis"],0,"Inhibits viral DNA polymerase. (Slide case 4.)"],
["Oseltamivir's mechanism:",["Viral DNA polymerase inhibition","Bacterial protein synthesis block","Fungal wall inhibition","Neuraminidase inhibition"],3,"Neuraminidase inhibitor. (Slide case 5.)"],
["Toenail dermatophyte infection is best treated with:",["Micafungin","Terbinafine","Amphotericin B","Oseltamivir"],1,"Allylamines (terbinafine) for dermatophyte skin/nail infections."]]
}
]}
]});
