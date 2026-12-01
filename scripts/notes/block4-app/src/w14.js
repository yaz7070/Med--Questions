/* ============ WEEK 14 — INFLAMMATION, FEVER, SEPSIS & THE HOST ============ */
B4.weeks.push({
n:14, title:"Inflammation, Fever, Sepsis & the Host",
blurb:"How the body responds (inflammation, fever), when it goes wrong (sepsis, immunodeficiency), and how to describe what you see on skin.",
groups:[
{name:"1 · Inflammation", lectures:[

/* ---------------- ACUTE INFLAMMATION ---------------- */
{id:"w14-acute", title:"Pathology of Acute Inflammation", who:"Dr. Joanna Walsh", y:2, mins:12,
big:"Acute inflammation = neutrophils + edema + vasodilation. Name the pattern: purulent, fibrinous, serous, or ulcer.",
los:["Describe the macroscopic and microscopic features of acute inflammation","List the pathologic types of acute inflammation and give clinical examples of each"],
secs:[
{t:"Cardinal signs & why they happen", lo:[1], y:"H", h:`
<p class="why">You should be able to explain each sign from the vessel changes. Exams ask for the cause of a sign, not just its name.</p>
<table class="tbl"><tr><th>Sign</th><th>Why it happens</th></tr>
<tr><td><b>Redness</b> (rubor)</td><td>Vasodilation → more blood flow</td></tr>
<tr><td><b>Heat</b> (calor)</td><td>Warm core blood reaching the skin</td></tr>
<tr><td><b>Swelling</b> (tumor)</td><td>Leaky vessels → fluid in tissue (edema)</td></tr>
<tr><td><b>Pain</b> (dolor)</td><td>Mediators (prostaglandins, bradykinin) stimulate nerve endings</td></tr>
<tr><td><b>Loss of function</b></td><td>Pain and swelling stop the part working</td></tr></table>`},
{t:"Macroscopic vs microscopic features", lo:[1], y:"M", h:`
<p>To the eye: swelling, redness, pus. Under the microscope: <span class="k">neutrophils</span> (multilobed nuclei), neutrophils lining vessel walls (margination), and edema. Neutrophils = <b>acute</b>.</p>`},
{t:"The 4 pathologic types", lo:[2], y:"H", h:`
<p class="why">Exams give an example and ask for the type. Learn one example per row.</p>
<table class="tbl"><tr><th>Type</th><th>What you see</th><th>Example to remember</th></tr>
<tr><td><b>Purulent (suppurative)</b></td><td>Pus = neutrophils from pyogenic bacteria (<i>Staph</i>). Walled-off pus = <b>abscess</b></td><td><span class="k">Acute appendicitis</span>; skin abscess</td></tr>
<tr><td><b>Fibrinous</b></td><td>Very leaky vessels → fibrin coats a serosal surface</td><td><span class="k">Pericarditis after MI</span>; uremia; lupus</td></tr>
<tr><td><b>Serous</b></td><td>Watery, cell-poor fluid</td><td>Blister, pleural effusion, ascites</td></tr>
<tr><td><b>Ulcer</b></td><td>A hole through skin or mucosa</td><td>Peptic ulcer, diabetic foot ulcer</td></tr></table>
<div class="warn"><b>Why an abscess needs draining:</b> <span class="k">its centre has no blood supply, so antibiotics can't get in → incision and drainage</span>.</div>`},
{t:"Case: appendicitis", lo:[1,2], y:"L", h:`
<div class="case">26 F: periumbilical pain moving to the RLQ, rebound tenderness, WBC 15 → appendectomy. Pathology = acute <b>purulent</b> inflammation.</div>`}
],
rr:[
"Rubor = vasodilation; calor = warm core blood; dolor = mediators on nerves; tumor = edema; functio laesa = loss of function.",
"Microscopic hallmark = neutrophils (multilobed nuclei) + margination + edema.",
"Purulent = pus, pyogenic bacteria, liquefactive necrosis, abscess (appendicitis).",
"Fibrinous = fibrin from big permeability ↑ (post-MI pericarditis, uremia, SLE).",
"Serous = cell-poor fluid (blister, effusion, ascites). Ulcer = mucosal defect (peptic, IBD, diabetic).",
"Abscess → incision & drainage (antibiotics can't penetrate)."],
cards:[
["Cause of rubor?","Vasodilation and increased blood flow."],
["Cause of tumor (swelling)?","Fluid accumulation (edema) in tissue."],
["Microscopic hallmark cell of acute inflammation?","Neutrophil (multilobed nucleus)."],
["Purulent inflammation is caused by? Causes which necrosis?","Pyogenic bacteria (e.g. Staph); liquefactive necrosis."],
["Why are abscesses treated with incision & drainage?","Walled off with avascular necrotic centre → antibiotics can't reach."],
["Fibrinous inflammation — mechanism + example?","Marked ↑ permeability lets fibrinogen leak → fibrin; pericarditis after MI (Dressler)."],
["Serous inflammation examples?","Skin blister, pleural effusion, ascites."],
["Ulcer vs erosion?","Ulcer = defect through the mucosa/epidermis; erosion = superficial loss only."]],
quiz:[
["Fibrinous pericarditis after myocardial infarction is an example of:",["Purulent inflammation","Fibrinous inflammation","Serous inflammation","Granulomatous inflammation"],1,"Large permeability increase → fibrin deposition (Dressler)."],
["A skin blister represents which type of inflammation?",["Serous","Fibrinous","Purulent","Ulcer"],0,"Cell-poor fluid exudate = serous."],
["Acute appendicitis histology shows sheets of neutrophils in the wall. Pattern:",["Serous","Purulent/suppurative","Fibrinous","Chronic granulomatous"],1,"Pus = neutrophils = purulent."],
["Why is incision and drainage the usual treatment for a skin abscess?",["Antibiotics are contraindicated","The avascular, walled-off centre prevents antibiotic penetration","Abscesses are viral","It prevents fever"],1,"No blood vessels in the necrotic centre → poor antibiotic access."]]
},

/* ---------------- CHRONIC INFLAMMATION ---------------- */
{id:"w14-chronic", title:"Pathology of Chronic Inflammation", who:"Dr. Joanna Walsh", y:2, mins:12,
big:"Chronic = weeks–months with macrophages, lymphocytes, plasma cells (± eosinophils) and repair. Granuloma = activated macrophages walled by T cells — think TB first.",
los:["Identify potential causes of chronic inflammation","Describe the pathology of granuloma formation","Create a differential for granulomas on a pathology report","List the major inflammatory cells of chronic inflammation"],
secs:[
{t:"Definition & causes", lo:[1], y:"M", h:`
<p>Inflammation lasting <b>weeks to months</b>, with tissue damage and repair happening at the same time. Causes: a persistent infection (<b>TB</b>), autoimmune or allergic disease (RA, asthma, IBD), or chronic toxins (silica, atherosclerosis).</p>`},
{t:"Chronic inflammatory cells", lo:[4], y:"H", h:`
<p class="why">Name the cell type and you know whether the inflammation is acute, chronic or allergic.</p>
<table class="tbl"><tr><th>Cell</th><th>Means</th><th>How to spot it</th></tr>
<tr><td><b>Macrophages</b></td><td><span class="k">Main cell of chronic inflammation</span></td><td>—</td></tr>
<tr><td><b>Lymphocytes</b></td><td>Chronic and immune-driven</td><td>Small, mostly nucleus</td></tr>
<tr><td><b>Plasma cells</b></td><td>Antibody-making B cells</td><td>Off-centre "clock-face" nucleus</td></tr>
<tr><td><b>Eosinophils</b></td><td><span class="k">Allergy and parasites</span></td><td>Bright red granules, two-lobed nucleus</td></tr>
<tr><td>Neutrophils</td><td>Acute (not typical of chronic)</td><td>Multilobed nucleus</td></tr></table>`},
{t:"Granulomas", lo:[2], y:"H", h:`
<p class="why">Exams ask what a granuloma is made of and what it's for.</p>
<ul><li><b>Structure:</b> <span class="k">activated macrophages (epithelioid histiocytes)</span>, often fused into <b>Langhans giant cells</b>, surrounded by a <span class="k">rim of T lymphocytes</span>.</li>
<li><b>Purpose:</b> to <b>wall off</b> something the body can't clear (TB, foreign material).</li>
<li><b>Caseating</b> (cheesy necrotic centre) = <span class="k">classic for TB</span>.</li></ul>`},
{t:"Granuloma differential", lo:[3], y:"M", h:`
<div class="cmp"><div><h5>Infectious</h5><ul><li><b>TB</b></li><li>Fungal (histoplasmosis)</li><li>Cat-scratch disease</li></ul></div>
<div><h5>Non-infectious</h5><ul><li><b>Sarcoidosis</b></li><li><b>Crohn's</b></li><li>Foreign body</li><li>Vasculitis</li></ul></div></div>
<div class="warn"><span class="k">Rule out TB before starting immunosuppression</span> for a granulomatous disease (e.g. before anti-TNF therapy).</div>`},
{t:"Case: nasal polyps (allergic chronic inflammation)", lo:[1,4], y:"M", h:`
<div class="case">28 M with long-standing allergic rhinitis (type I) develops nasal polyps.</div>
<p>Histology: pale, swollen (edematous) stroma with <b>lots of eosinophils</b> and plasma cells.</p>`}
],
rr:[
"Chronic = weeks–months + repair. Causes: persistent infection (TB), hypersensitivity (RA, asthma, IBD), toxins (silicosis, atherosclerosis).",
"Cells: macrophages (dominant), lymphocytes, plasma cells (clock-face), eosinophils (allergy/parasites). Not neutrophils.",
"Granuloma = epithelioid macrophages ± Langhans giant cells + rim of T cells.",
"Caseating = TB classic.",
"Granuloma DDx: TB, fungal, cat-scratch | sarcoid, vasculitis, Crohn's, foreign body, malignancy.",
"Exclude TB before immunosuppression."],
cards:[
["Dominant cell of chronic inflammation?","Macrophage."],
["What is an epithelioid histiocyte?","Activated macrophage with abundant cytoplasm resembling an epithelial cell."],
["What are Langhans giant cells?","Multinucleate giant cells formed by fused macrophages in granulomas."],
["What surrounds the macrophages in a granuloma?","A rim of T lymphocytes."],
["Caseating granuloma classically = ?","Tuberculosis."],
["Infectious causes of granulomas?","Mycobacteria (TB), fungi (histoplasmosis), bacteria (cat-scratch)."],
["Non-infectious causes of granulomas?","Sarcoidosis, vasculitis, Crohn's, foreign body, malignancy."],
["What must you exclude before immunosuppressing a granulomatous disease?","Tuberculosis."],
["How do you recognise a plasma cell?","Eccentric 'clock-face' nucleus."],
["Eosinophils are seen in…? Key granule protein?","Allergy and parasitic infection; major basic protein."]],
quiz:[
["A lung biopsy shows granulomas with central cheese-like necrosis. Most likely cause:",["Crohn's disease","Sarcoidosis","Tuberculosis","Staphylococcus"],2,"Caseating granulomas are classic for TB."],
["Which cell is NOT a major cell type of chronic inflammation?",["Eosinophil","Lymphocyte","Macrophage","Neutrophil"],3,"Neutrophils are the acute cell."],
["Granulomas are composed of activated macrophages surrounded by:",["Neutrophils","Eosinophils","T lymphocytes","Plasma cells only"],2,"A rim of T cells releases cytokines that sustain the granuloma."],
["Before starting a TNF inhibitor for sarcoidosis, you must:",["Check for allergies to penicillin","Rule out tuberculosis","Start antifungals","Do a skin biopsy"],1,"Exclude TB before immunosuppression."],
["Nasal polyp histology with abundant eosinophils and plasma cells reflects:",["Type I hypersensitivity (allergic)","Bacterial abscess","Viral infection","Caseating TB"],0,"Allergic rhinitis = IgE-mediated; eosinophils are prominent."]]
}
]},

{name:"2 · Fever", lectures:[
/* ---------------- THERMOREGULATION ---------------- */
{id:"w14-thermo", title:"Thermoregulation", who:"Physiology module", y:1, mins:8,
big:"Set point (37 °C) → thermoreceptors → hypothalamus → effectors (vessels, muscle, brown fat, sweat glands) — a classic negative-feedback loop.",
los:["List the organs and tissues involved in thermal regulation","Explain the role of skin, skeletal muscle, blood flow, adipose tissue and lungs in heat production and loss","Summarise the homeostatic responses to temperature changes"],
secs:[
{t:"Normal temperature", lo:[1], y:"L", h:`
<p>Core temperature ~<b>37 °C</b> (normal range 35.5–37.7). It varies between people and across the day.</p>`},
{t:"The feedback loop", lo:[1,3], y:"M", h:`
<p class="why">Mostly here as background: fever is this same loop with the set point moved up.</p>
<ol class="chain"><li><b>Set point</b> ~37 °C</li><li><b>Sensors</b>: thermoreceptors (skin, spinal cord, viscera, brain)</li><li><b>Control centre</b>: hypothalamus</li><li><b>Effectors</b>: blood vessels, muscle (shivering), brown fat, sweat glands</li></ol>
<p class="small">Feed-forward (acting before the temperature changes) and behaviour (clothes, shade) also help.</p>`},
{t:"Heat production vs heat loss", lo:[2], y:"M", h:`
<table class="tbl"><tr><th>Too cold → keep and make heat</th><th>Too hot → lose heat</th></tr>
<tr><td>Vasoconstriction, shivering, brown-fat (non-shivering) thermogenesis, seek warmth</td><td>Vasodilation, sweating (evaporation), radiation, conduction, convection, seek cool</td></tr></table>`}
],
rr:["Core 37 °C (35.5–37.7). Hypothalamus integrates; thermoreceptors sense (skin, cord, viscera, brain).","Make heat: metabolism, exercise, shivering, brown fat. Lose heat: radiation, conduction, convection, evaporation.","Cold → vasoconstrict + shiver. Hot → vasodilate + sweat."],
cards:[
["Thermoregulatory integrating centre?","Hypothalamus (preoptic area)."],
["Name the 4 effectors of thermoregulation.","Blood vessels, skeletal muscle, brown adipose tissue, sweat glands."],
["Two ways muscle generates heat?","Exercise and shivering."],
["What is non-shivering thermogenesis?","Heat generated by brown adipose tissue."],
["4 routes of heat loss?","Radiation, conduction, convection, evaporation."],
["Normal core temperature range?","35.5–37.7 °C (core ~37 °C)."]],
quiz:[
["Which structure is the integrating centre for temperature control?",["Thalamus","Hypothalamus","Medulla","Skin"],1,"Hypothalamus integrates input from thermoreceptors."],
["Brown adipose tissue contributes to body temperature through:",["Evaporation","Non-shivering thermogenesis","Vasodilation","Radiation"],1,"BAT generates heat without shivering."],
["In a hot environment, which response increases heat loss?",["Vasoconstriction","Shivering","Cutaneous vasodilation and sweating","Increased thyroid hormone"],2,"Vasodilation + sweating promote heat loss."]]
},

/* ---------------- FEVER ---------------- */
{id:"w14-fever", title:"Fever & Hyperthermia: Approach", who:"Dr. Mahshid Mohammadi", y:3, mins:25,
big:"Fever = raised hypothalamic set point (PGE₂); hyperthermia = set point unchanged but heat overwhelms loss. Approach every febrile patient: safety → stable? (sepsis screen) → focused history/exam → targeted tests → treat.",
los:["Differentiate fever from hyperthermia by mechanism","Describe the pathophysiology of fever and how antipyretics work","Identify infectious and non-infectious causes of fever, incl. factitious","Apply a systematic approach: history, exposures, exam, sepsis screen, investigations, initial management","Recognise red flags/life-threatening causes (sepsis, meningitis) needing urgent action","Apply these to cases to build a differential"],
secs:[
{t:"Fever vs hyperthermia", lo:[1], y:"H", h:`
<p class="why">Commonly tested because it changes management: antipyretics treat fever, but you have to cool someone with hyperthermia.</p>
<table class="tbl"><tr><th></th><th>Fever</th><th>Hyperthermia</th></tr>
<tr><td>Set point</td><td><span class="k">Raised</span> (by PGE₂)</td><td><span class="k">Unchanged</span>: heat gain outpaces heat loss</td></tr>
<tr><td>Causes</td><td>Infection, inflammation, cancer, drugs</td><td>Heat stroke, exertion, some drugs</td></tr>
<tr><td>Antipyretics</td><td><b>Work</b></td><td><b>Don't work</b> → cool the patient</td></tr></table>
<p>Fever ≈ <b>≥38 °C</b>. The number alone can't tell fever from hyperthermia; the history does. <span class="k">Older adults may have a serious infection with little or no fever.</span></p>`},
{t:"Pathogenesis of fever", lo:[2], y:"M", h:`
<ol class="chain"><li>Infection or inflammation</li><li>Cytokines <b>IL-1, IL-6, TNF</b></li><li>COX-2 → <span class="k">PGE₂</span> in the hypothalamus</li><li>Set point rises</li><li>Vasoconstriction + shivering → fever</li></ol>
<div class="mn">PGE₂ is the <b>direct</b> mediator, which is why COX inhibitors bring fever down.</div>`},
{t:"How antipyretics work & safety", lo:[2], y:"H", h:`
<table class="tbl"><tr><th>Drug</th><th>How</th><th>Main risk</th></tr>
<tr><td><b>Acetaminophen</b></td><td>↓ prostaglandins in the brain</td><td>Liver toxicity in overdose</td></tr>
<tr><td><b>Ibuprofen</b> (NSAID)</td><td>Blocks COX → ↓ PGE₂ (also anti-inflammatory)</td><td>GI irritation, bleeding</td></tr></table>
<p>Treat for <b>comfort</b>, and always look for the cause. Don't routinely alternate drugs (dosing errors). Steroids aren't used for fever.</p>`},
{t:"Causes of fever & hyperthermia", lo:[3], y:"M", h:`
<p>Infection (most common), inflammatory disease (SLE), malignancy (lymphoma), drugs, heat stroke, and factitious (made-up) fever.</p>`},
{t:"Systematic approach", lo:[4,5], y:"H", h:`
<p class="why">Questions ask what to do <i>first</i>. Work through the steps in this order.</p>
<ol class="steps">
<li><b>Safety:</b> PPE for the likely pathogen; ABCs</li>
<li><b>Stable?</b> Full vitals + <span class="k">qSOFA (RR &gt;22, SBP &lt;100, altered mentation)</span>. If unstable: fluids, lactate, cultures, antibiotics</li>
<li><b>History:</b> localising symptoms; host factors (immunocompromise, splenectomy, devices/lines); <b>exposures</b> (travel → malaria, sex, work, animals, sick contacts); <b>MRSA risks</b> (prior MRSA, PWID, recent hospitalisation, dialysis)</li>
<li><b>Exam head to toe:</b> skin (rash, <b>petechiae</b>), meningism, murmur, lungs, abdomen, joints, line sites</li>
<li><b>Tests:</b> CBC, creatinine, LFTs, CRP, lactate, <span class="k">2 sets of blood cultures</span>, urinalysis + culture, CXR if respiratory</li>
<li><b>Targeted:</b> LP if altered mentation or meningism; imaging for a focus</li>
<li><b>Treat:</b> if septic, fluids + empiric antibiotics after cultures; narrow once a source is found</li></ol>`},
{t:"Differential by pattern", lo:[3,6], y:"M", h:`
<div class="warn"><b>Fever + rash emergencies:</b> <span class="k">meningococcemia, necrotising fasciitis, toxic shock syndrome, endocarditis</span> (also RMSF). These can't wait.</div>
<table class="tbl"><tr><th>Fever +</th><th>Think</th></tr>
<tr><td>Travel</td><td><b>Malaria</b> first, then dengue, typhoid</td></tr>
<tr><td>Line, catheter or prosthesis</td><td>Line infection, CAUTI, prosthetic joint infection, endocarditis</td></tr>
<tr><td>Immunocompromised</td><td>Neutropenic fever, CMV, PJP, <i>Candida</i></td></tr>
<tr><td>No source for weeks (FUO)</td><td>Hidden infection, lymphoma/leukemia, connective tissue disease</td></tr></table>`},
{t:"Red flag case: meningitis", lo:[5,6], y:"H", h:`
<div class="case">13 M, a week of fever and frontal headache, not better on amoxicillin for "sinusitis". T 38.4 °C, <b>positive jolt sign</b>.</div>
<p>Suspect <b>meningitis</b> → LP (CT first if indicated), blood cultures, and <b>start empiric meningitis antibiotics without delay</b>.</p>`}
],
rr:[
"Fever = ↑ set point via IL-1/IL-6/TNF → COX-2 → PGE₂. PGE₂ is the direct mediator.",
"Hyperthermia = set point unchanged; antipyretics don't work → cool.",
"Acetaminophen: hepatotoxic in overdose. NSAIDs: GI bleed. Don't routinely alternate. Sponge only after meds.",
"Causes: infection, inflammatory/malignant, drugs (bleomycin, interferon), heat stroke, ↓ dissipation, factitious.",
"Approach: safety/PPE → ABCs → qSOFA (RR >22, SBP <100, ↓LOC) → history/exposures → exam → CBC, Cr, LFT, CRP, lactate, BC×2, UA/UC, CXR → LP if meningismus/↓LOC.",
"Septic → fluids + empiric antibiotics after cultures.",
"Older adults can be seriously infected without a high temperature."],
cards:[
["Mediator that directly raises the hypothalamic set point?","Prostaglandin E₂ (PGE₂)."],
["Pyrogenic cytokines upstream of PGE₂?","IL-1, IL-6, TNF."],
["Fever vs hyperthermia mechanism?","Fever: ↑ set point (PGE₂). Hyperthermia: set point unchanged, heat gain > heat loss."],
["Do antipyretics help hyperthermia?","No — cooling is needed."],
["How do NSAIDs lower fever?","Inhibit COX → ↓ PGE₂."],
["Acetaminophen key toxicity?","Hepatotoxicity in overdose."],
["qSOFA criteria (per slides)?","RR >22, SBP <100, altered mental status."],
["Basic fever investigations?","CBC, Cr, LFTs, CRP/ESR, lactate, blood cultures ×2, UA + culture, CXR if respiratory."],
["Indication for LP in a febrile patient?","Altered level of consciousness or meningismus."],
["Drugs that cause fever (slide examples)?","Bleomycin, interferon."],
["Fever + travel: top diagnosis not to miss?","Malaria (also dengue, typhoid)."],
["Initial management of septic febrile patient?","IV fluids + empiric antibiotics after cultures."]],
quiz:[
["Which mediator directly raises the hypothalamic set point?",["IL-1","TNF","PGE₂","IFN-γ"],2,"PGE₂ acts on the hypothalamus; cytokines act upstream. (Slide Q.)"],
["Which best distinguishes fever from hyperthermia?",["Fever is due to external heat","Fever is a raised set point (PGE₂); hyperthermia is heat gain exceeding loss","Fever is metabolic, hyperthermia infectious","Fever requires mitochondrial disease"],1,"(Slide Q.)"],
["A marathon runner collapses with T 41 °C. Acetaminophen is unlikely to help because:",["It is hepatotoxic","The hypothalamic set point is unchanged","It increases heat production","It only works in children"],1,"Hyperthermia doesn't involve a raised set point → cool the patient."],
["A febrile patient has RR 26, SBP 92 and new confusion. Next step:",["Oral antibiotics and discharge","Sepsis pathway: fluids, lactate, blood cultures, prompt empiric antibiotics","Await culture results","Antipyretics only"],1,"qSOFA positive → treat as sepsis."],
["A 13-year-old with a week of fever, headache and a positive jolt sign. Next best step:",["Change to a different oral antibiotic","LP, CT, and start meningitis antibiotics","Reassure","Influenza swab only"],1,"Suspect meningitis — don't delay. (Slide case.)"],
["Which antipyretic statement is correct?",["Routinely alternate acetaminophen and ibuprofen","Sponge before giving medications","Corticosteroids are first-line for fever","NSAIDs can cause GI bleeding"],3,"NSAIDs: GI irritation/bleeding. Avoid alternating; sponge after meds; steroids not routine."]]
},

/* ---------------- PAEDIATRIC FEVER ---------------- */
{id:"w14-peds", title:"Paediatric Fever", who:"Dr. Natalie Sirizzotti", y:3, mins:25,
big:"Kids are not little adults: safety check, age-based vitals, a history that includes birth and vaccines, and a low threshold for a full septic work-up in infants (think LEG: Listeria, E. coli, GBS).",
los:["Perform a safety assessment for myself and the patient","Perform an appropriate history and physical for a child with fever","Formulate a differential diagnosis for a child with fever","Select appropriate investigations for a child with fever"],
secs:[
{t:"Fever basics in kids", lo:[2], y:"H", h:`
<ul><li>Fever = <span class="k">≥38.0 °C</span>. It's a symptom, not a diagnosis. Rectal is the gold standard, so ask parents how they measured it.</li>
<li><span class="k">Antipyretics only if the child is uncomfortable</span>. They don't prevent febrile seizures.</li></ul>
<div class="warn"><b>Worry if:</b> looks septic · <b>young infant</b> · neutropenic or immunocompromised · <b>fever ≥5 days</b> (think Kawasaki).</div>`},
{t:"Step 1: safety check", lo:[1], y:"H", h:`
<ol class="steps"><li><b>Safe for staff?</b> PPE for measles, varicella, TB, COVID.</li><li><b>Stable?</b> Use age-specific vitals. If septic → cultures, antibiotics, fluids now.</li></ol>`},
{t:"Paediatric history", lo:[2], y:"M", h:`
<p class="why">The history points to a source. In infants, the birth history raises or lowers the risk of GBS.</p>
<ul><li><b>Fever:</b> how high, how measured, how long, responds to antipyretics?</li>
<li><b>Localising symptoms:</b> cough, ear tugging, vomiting/diarrhea, rash, limp, neck stiffness.</li>
<li><b>Exposures:</b> daycare, travel, animals, unpasteurised milk, MRSA risks.</li>
<li><b>Birth (infants):</b> <span class="k">maternal fever, rupture of membranes &gt;18 h, chorioamnionitis, GBS status</span>.</li>
<li><b>Immunisations</b>; immunocompromised children get no live vaccines; asplenia/sickle cell → at risk from encapsulated bacteria.</li></ul>`},
{t:"Paediatric exam", lo:[2], y:"L", h:`
<p>Vitals vary by age, and fever itself raises heart rate. Observe from a distance first, listen to the heart while the child is quiet, and do the ears last. Reassess after an antipyretic.</p>`},
{t:"Differential diagnosis", lo:[3], y:"M", h:`
<p>Infection is most common: viral illness, otitis, pharyngitis, pneumonia, <b>UTI/pyelonephritis</b>, bacteremia, meningitis, septic arthritis, osteomyelitis. If the fever is prolonged, also consider Kawasaki, MIS-C, JIA, leukemia or lymphoma.</p>`},
{t:"Kawasaki disease & MIS-C", lo:[3], y:"H", h:`
<p class="why">A favourite multiple-choice question: four criteria plus one distractor that isn't a criterion.</p>
<p><b>Fever ≥5 days + 4 of 5:</b></p>
<div class="mn"><b>CRASH & Burn</b>: <b>C</b>onjunctivitis (bilateral, no pus) · <b>R</b>ash · <b>A</b>denopathy (cervical) · <b>S</b>trawberry tongue / cracked lips · <b>H</b>ands and feet red and swollen · <b>Burn</b> = fever</div>
<p><span class="k">Hepatosplenomegaly is NOT a criterion.</span> The danger is <b>coronary artery aneurysm</b>.</p>
<p class="small">MIS-C: an inflammatory syndrome after COVID. Fever is the hallmark; it can look like Kawasaki or present as shock.</p>`},
{t:"Investigations & full septic work-up", lo:[4], y:"H", h:`
<p>Young infants can't localise infection, so the threshold for a <b>full septic work-up</b> is low.</p>
<div class="box"><b>Full septic work-up</b> = <b>blood</b> culture + CBC, <b>urine</b> culture + urinalysis, <b>CSF</b> (LP), ± CXR. Not a throat swab.<br>Then empiric antibiotics for <span class="k">LEG: <i>Listeria</i>, <i>E. coli</i>, Group B strep</span>.</div>
<p class="small">Risk scores (Rochester, AAP) use age, appearance, urinalysis, WBC, CRP and procalcitonin to decide on the LP.</p>`},
{t:"UTI in children", lo:[4], y:"H", h:`
<ul><li><span class="k">A febrile UTI = pyelonephritis.</span></li>
<li>Check urine in any child under 3 with fever and no source.</li>
<li>Not toilet-trained → <b>catheter or suprapubic aspiration</b> (bags contaminate).</li></ul>`},
{t:"Case: Skye (infant)", lo:[1,2,3,4], y:"M", h:`
<div class="case">Febrile infant who looks well; mother GBS-positive. Full septic work-up → blood and CSF grow <b>GBS</b>.<br>Lesson: <b>a well-looking infant can still have invasive bacterial infection.</b></div>`}
],
rr:[
"Fever ≥38.0 °C; rectal = gold standard; ask how it was measured.",
"Worry: septic-looking, infant, neutropenic/immunocompromised, constitutional sx, fever ≥5 days.",
"Safety check: PPE for me, stability (age-based vitals) for patient.",
"Infant history: maternal fever, ROM >18 h, chorioamnionitis, GBS status. Immunocompromised = no live vaccines; asplenia/sickle cell = encapsulated coverage.",
"Kawasaki: fever ≥5 d + 4/5 CRASH → coronary aneurysm risk.",
"FSWU = blood (culture + CBC), CSF (culture, cells, glucose, protein ± HSV/entero PCR), urine (UA + culture) ± CXR → empiric antibiotics for Listeria, E. coli, GBS.",
"Febrile UTI = pyelonephritis; UA + culture in <3 y with no source; catheter/SPA if not toilet-trained."],
cards:[
["Gold-standard temperature route in children?","Rectal."],
["General fever threshold?","38.0 °C."],
["List 4 'when to worry' features of paediatric fever.","Septic-looking, infant, neutropenic/immunocompromised, constitutional symptoms, fever ≥5 days."],
["Birth-history risk factors for neonatal sepsis?","Maternal fever, ROM >18 h, chorioamnionitis, GBS status."],
["Kawasaki criteria?","Fever ≥5 days + 4 of 5: conjunctivitis, rash, adenopathy, strawberry tongue/oral changes, hand/foot changes."],
["Major complication of Kawasaki?","Coronary artery aneurysm."],
["Components of a full septic work-up?","Blood culture + CBC; CSF culture/cells/glucose/protein ± viral PCR; urine culture + UA; ± CXR."],
["Empiric antibiotics in infants cover which organisms?","LEG: Listeria, E. coli, Group B Strep."],
["Febrile UTI in a child = ?","Pyelonephritis."],
["Urine collection in a non-toilet-trained child?","Urethral catheterisation or suprapubic aspiration."],
["Vaccine rule in immunocompromised children?","No live vaccines."],
["Why do asplenic/sickle cell children need extra vaccines?","Higher risk from encapsulated bacteria."],
["Exam order tip for a crying child?","Observe from afar; listen to heart first; ears last."]],
quiz:[
["Which febrile child does NOT need immediate attention if otherwise well?",["5-year-old with runny nose and cough","3-year-old in leukemia induction","6-year-old with 7 days of fever, conjunctivitis, node, rash, strawberry tongue","21-day-old feeding poorly"],0,"Neutropenia, Kawasaki and neonates all need urgent care. (Slide Q.)"],
["Least relevant in a focused history for an older child with fever:",["Exposure history","Prenatal history","Immunization status","Past medical history"],1,"Prenatal history matters most in infants. (Slide Q.)"],
["Which is NOT part of the full septic work-up?",["Blood culture","Urine culture","CSF culture","Throat swab"],3,"(Slide Q.)"],
["Empiric antibiotics in a febrile neonate must cover:",["S. pneumoniae and N. meningitidis","Listeria, E. coli and GBS","Pseudomonas and MRSA","Mycoplasma"],1,"LEG organisms."],
["A 2-year-old with fever and no source. Which test should be done?",["Bagged urine culture","Catheter urinalysis + culture","Throat swab only","Chest CT"],1,"<3 y with fever and no source → UA + culture by catheter/SPA."],
["Fever for 6 days, bilateral non-purulent conjunctivitis, cracked red lips, swollen hands, unilateral cervical node. Key complication to screen for:",["Coronary artery aneurysm","Renal failure","Hearing loss","Septic arthritis"],0,"Kawasaki → coronary aneurysms."]]
},

/* ---------------- OLDER ADULTS ---------------- */
{id:"w14-older", title:"Fever in Older Adults", who:"Drs. Diachun & Burrell", y:1, mins:5,
big:"Older adults get more infections and show fewer signs — a ‘normal’ temperature does not rule out serious infection.",
los:["Explain why older adults are at higher risk of infection","Recognise that fever and infection present differently in older adults"],
secs:[
{t:"Why older adults are at higher risk", lo:[1], y:"M", h:`
<p>Weaker barriers (skin, lungs, gut), fewer cytokines, poorer antibody and vaccine responses, plus a shorter urethra and vaginal atrophy, which make UTIs common.</p>`},
{t:"Different presentation", lo:[2], y:"H", h:`
<p class="why">Exams test the atypical presentation: an older patient with confusion and no fever can still have sepsis.</p>
<ul><li><span class="k">Lower baseline temperature and a blunted fever response</span>, so serious infection can occur without a high temperature.</li>
<li>Infection may show up as <b>delirium, falls or a drop in function</b>.</li>
<li>Asymptomatic bacteriuria is common: don't blame confusion on a positive urine culture without looking for another cause.</li></ul>`}
],
rr:["Aging: weaker barriers, ↓ cytokines, ↓ vaccine response, impaired Ig, urethral shortening/vaginal atrophy.","Lower baseline temp + blunted fever → serious infection without high fever."],
cards:[["Why can older adults be seriously infected without fever?","Lower baseline temperature and reduced ability to mount a fever (↓ cytokine production)."],["Two GU changes that raise UTI risk in older adults?","Urethral shortening and vaginal mucosal atrophy."],["Effect of aging on vaccines?","Decreased antibody response."]],
quiz:[["An 85-year-old with pneumonia has T 37.4 °C. This means:",["Infection is unlikely","Older adults may have serious infection without high fever","She cannot have sepsis","Antibiotics are not indicated"],1,"Blunted febrile response in older adults."]]
},

/* ---------------- IMMUNOCOMPROMISED ---------------- */
{id:"w14-immcomp", title:"Fever in the Immunocompromised Host", who:"Dr. Mahshid Mohammadi", y:3, mins:15,
big:"Neutropenic fever is an emergency: draw cultures and give broad IV antipseudomonal antibiotics immediately. The immune defect predicts the bugs.",
los:["Diagnose the cause, severity and complications of fever in immunocompromised patients","Initiate appropriate management","Identify the immune defect and likely pathogens","Order relevant investigations","Tailor management to the severity of immunosuppression"],
secs:[
{t:"Immune defect → cause", lo:[3], y:"H", h:`
<p class="why">Name the immune defect and you can predict the organisms. That's how these questions are built.</p>
<table class="tbl"><tr><th>Defect</th><th>Typical cause</th><th>Think of</th></tr>
<tr><td><b>Neutropenia</b></td><td>Chemotherapy, drugs</td><td>GN rods incl. <i>Pseudomonas</i>, <i>S. aureus</i>; <i>Candida</i>, <i>Aspergillus</i></td></tr>
<tr><td><b>T-cell</b></td><td>HIV, steroids, transplant drugs</td><td>Viruses (CMV, HSV), PJP, <i>Cryptococcus</i>, TB</td></tr>
<tr><td><b>Antibody</b></td><td>Congenital (CVID)</td><td>Encapsulated bacteria</td></tr>
<tr><td><b>No spleen</b></td><td>Splenectomy, sickle cell</td><td><b>Encapsulated bacteria</b> (pneumococcus, meningococcus, Hib)</td></tr>
<tr><td>Broken barriers</td><td>Surgery, burns, lines</td><td>Skin flora, <i>S. aureus</i>, <i>Pseudomonas</i></td></tr></table>`},
{t:"Neutropenic fever: red flags", lo:[1], y:"H", h:`
<div class="warn"><b>Neutropenic fever is an emergency.</b> Patients can look fine and then deteriorate fast, and every hour of delay raises mortality. Example: on chemotherapy, ANC 0.3, T 38.5 °C.</div>`},
{t:"Step-by-step management", lo:[2,4,5], y:"H", h:`
<ol class="steps">
<li><b>Recognise it</b>; check vitals and perfusion</li>
<li><b>Cultures</b>: ≥2 blood culture sets (one from the central line if present), urine, CXR</li>
<li><span class="k">Start IV antipseudomonal β-lactam promptly</span> (don't wait for results): <span class="k">pip-tazo, cefepime or meropenem</span></li>
<li><b>Add vancomycin</b> if MRSA is a concern: line or skin infection, pneumonia, unstable</li>
<li><b>Add an antifungal</b> if fever persists after 4–7 days of antibiotics while still neutropenic</li>
<li>Narrow based on cultures; supportive care</li></ol>`},
{t:"Likely organisms", lo:[3], y:"M", h:`
<p>GN rods (<span class="k"><i>Pseudomonas</i></span>, <i>E. coli</i>, <i>Klebsiella</i>), gram-positives (<i>S. aureus</i>, strep), and with prolonged neutropenia, fungi (<i>Candida</i>, <b><i>Aspergillus</i></b>). HSV/CMV in transplant patients.</p>`},
{t:"Prevention: asplenia", lo:[5], y:"M", h:`
<p>No spleen → vaccinate against the encapsulated bacteria: <span class="k">pneumococcus, meningococcus, <i>H. influenzae</i> type b</span>.</p>`}
],
rr:[
"Defects: cellular (HIV, steroids), humoral (congenital), neutropenia (chemo), barriers (surgery, burns), other (splenectomy, diabetes).",
"Neutropenic fever = emergency → empiric broad IV antibiotics immediately (don't wait for cultures).",
"Investigate: CBC/diff, blood cultures ≥2 sets incl. central line, urine culture, CXR (CT if needed).",
"Antibiotics: pip-tazo, cefepime or meropenem; add vanco for MRSA risk (line, skin, pneumonia, instability).",
"Fever persisting 4–7 days while neutropenic → empiric antifungal (echinocandin, voriconazole, liposomal ampho).",
"Organisms: Pseudomonas/E. coli/Klebsiella, S. aureus/strep, Candida/Aspergillus, HSV/CMV.",
"Splenectomy → pneumococcal, meningococcal, Hib vaccines."],
cards:[
["First step in suspected neutropenic fever?","Recognise it, assess stability, and start empiric broad-spectrum IV antibiotics promptly."],
["Essential investigation at presentation of neutropenic fever?","Blood cultures ≥2 sets, including from the central line if present."],
["3 empiric antibiotic options for neutropenic fever?","Piperacillin-tazobactam, cefepime, meropenem."],
["When to add vancomycin in neutropenic fever?","MRSA concern: catheter infection, skin infection, pneumonia, hemodynamic instability."],
["When to add empiric antifungal?","Fever persisting after 4–7 days of antibiotics in a still-neutropenic patient (or fungal evidence)."],
["Antifungal options for neutropenic fever?","Echinocandin, voriconazole, liposomal amphotericin B."],
["Key Gram-negative to cover in neutropenic fever?","Pseudomonas aeruginosa."],
["Fungus associated with prolonged neutropenia?","Aspergillus."],
["Vaccines after splenectomy?","Pneumococcal, meningococcal, Haemophilus influenzae type b."]],
quiz:[
["Lymphoma on chemo, T 38.5 °C, ANC 300/µL. Most appropriate first step:",["Wait for blood cultures","Start empiric broad-spectrum IV antibiotics immediately","CT chest/abdomen first","Start antifungals immediately"],1,"(Slide Q.)"],
["Essential investigation at presentation of neutropenic fever:",["Blood cultures ≥2 sets incl. central line","Serum antibody panel","HSV/CMV PCR","Bone marrow biopsy"],0,"(Slide Q.)"],
["Persistent fever after 6 days of broad-spectrum antibiotics in neutropenia. Next step:",["Start empiric antifungal therapy","Switch to oral antibiotics","Stop antibiotics","Add steroids"],0,"(Slide Q.)"],
["30-year-old post-splenectomy. Most important vaccines:",["Influenza","Pneumococcal, meningococcal and Hib","Hepatitis B","Varicella"],1,"(Slide Q.)"],
["Which is NOT an appropriate empiric monotherapy for neutropenic fever per this lecture?",["Piperacillin–tazobactam","Cefepime","Meropenem","Ceftriaxone"],3,"Ceftriaxone lacks Pseudomonas coverage."]]
}
]},

{name:"3 · Sepsis", lectures:[
/* ---------------- SEPSIS ---------------- */
{id:"w14-sepsis", title:"The Basics of Sepsis", who:"Drs. Lois Champion & Rob Leeper", y:3, mins:25,
big:"Sepsis = life-threatening organ dysfunction from a dysregulated host response to infection. Save lives with 4 links: early recognition, early antibiotics, source control, life support.",
los:["State a definition of sepsis","Explain the criteria used to recognise and grade sepsis severity","Understand the basic principles of managing suspected sepsis","Describe common archetypal septic presentations and their management"],
secs:[
{t:"Definition (Sepsis-3)", lo:[1], y:"H", h:`
<div class="box"><b>Sepsis</b> = <span class="k">life-threatening organ dysfunction caused by a dysregulated host response to infection</span>.</div>
<p class="why">The key words are <b>organ dysfunction</b> and <b>host response</b>. It's the body's own runaway reaction that damages organs, and the microcirculation is where that damage comes together.</p>
<table class="tbl"><tr><th>Organ</th><th>How it fails</th></tr>
<tr><td>Circulation</td><td>Hypotension, tachycardia</td></tr><tr><td>Lungs</td><td>Hypoxemia, ARDS</td></tr>
<tr><td>Brain</td><td>Confusion, delirium</td></tr><tr><td>Kidney / liver</td><td>AKI, low urine output; liver dysfunction</td></tr>
<tr><td>Blood</td><td>Low platelets, DIC</td></tr></table>
<p class="small">Measured with SOFA. Several failing organs = MODS.</p>`},
{t:"Septic shock", lo:[2], y:"H", h:`
<ul><li><span class="k">Hypotension that doesn't respond to fluids</span>, so the patient needs vasopressors.</li>
<li>Mechanism: <b>vasodilation + capillary leak</b> = distributive shock.</li>
<li>Mortality is 30–40%+. No targeted drug has worked; treatment is antibiotics, source control and support.</li></ul>`},
{t:"Recognising sepsis", lo:[2], y:"H", h:`
<p class="why">qSOFA vignettes are common: count the criteria. ≥2 = positive.</p>
<div class="box"><b>qSOFA</b>, 1 point each: <b>RR &gt;22</b> · <b>altered mentation</b> · <b>SBP &lt;100</b></div>
<p class="small">These are the slide cut-offs; Sepsis-3 uses ≥22 and ≤100.</p>
<table class="tbl"><tr><th>Physiology</th><th>Symptoms</th><th>High-risk patients</th></tr>
<tr><td>Fast breathing, low O₂, fast heart, low BP, low urine output</td><td>Rapid decline, new confusion, <b>family is worried</b>, looks very unwell</td><td>Recent surgery or chemo, immunosuppressed, elderly</td></tr></table>
<p>Then <b>find the source</b>: lungs, abdomen, urine, skin, lines.</p>`},
{t:"The 4 links in the chain of survival", lo:[3], y:"H", h:`
<p class="why">Exams give an action and ask which link it is.</p>
<table class="tbl"><tr><th>Link</th><th>Actions that belong here</th></tr>
<tr><td><b>1. Early recognition</b></td><td>Screening, qSOFA, listening to concerned family</td></tr>
<tr><td><b>2. Early treatment</b></td><td><span class="k">Early appropriate antibiotics</span>: nothing saves more lives. Draw cultures first only if it won't delay them. <span class="k">~8% more mortality per hour of delay</span> once hypotensive</td></tr>
<tr><td><b>3. Source control</b></td><td>Drain the abscess, remove the infected line, debride, resect</td></tr>
<tr><td><b>4. Life support</b></td><td>Fluids, <b>vasopressors</b>, ventilation, dialysis</td></tr></table>
<div class="mn"><b>R-A-S-L:</b> Recognise → Antibiotics → Source → Life support.</div>`},
{t:"Archetypal cases", lo:[4], y:"M", h:`
<table class="tbl"><tr><th>Case</th><th>Source control</th></tr>
<tr><td>Rapidly spreading, very painful red leg + tachycardia → <b>necrotising fasciitis (GAS)</b>. Vanco + pip-tazo + <b>clindamycin</b></td><td><b>Emergency surgical debridement</b></td></tr>
<tr><td>After aortic surgery: LLQ pain, bloody stool, hypotension → <b>ischemic colitis</b>. Pip-tazo</td><td>Emergency resection</td></tr>
<tr><td>Smoker with fever, RR 36, SpO₂ 85% → <b>severe CAP</b>. Ceftriaxone + azithromycin</td><td>None needed unless empyema</td></tr></table>`}
],
rr:[
"Sepsis-3: life-threatening organ dysfunction caused by a dysregulated host response to infection.",
"Septic shock = hypotension not responsive to fluids (vasodilation + capillary leak); mortality 30–40%+.",
"qSOFA: RR >22, altered mentation, SBP <100.",
"Detection pillars: physiology, symptoms (family concerned!), high-risk groups (post-op, chemo, immunosuppressed, elderly).",
"Antibiotics ASAP — ~8% ↑ mortality per hour delay. Cultures only if they don't delay antibiotics.",
"Source control: surgery, drainage, remove infected device. Life support: pressors, ventilation, CRRT.",
"Nec fasc (iGAS): vanc + pip-tazo + clinda + IVIG + emergent debridement."],
cards:[
["Sepsis-3 definition?","Life-threatening organ dysfunction caused by a dysregulated host response to infection."],
["Septic shock definition (per lecture)?","Hypotension that does not respond to fluids."],
["Two mechanisms of hypotension in septic shock?","Arteriolar vasodilation and capillary leak (fluid loss to interstitium)."],
["qSOFA components?","RR >22, altered mentation, SBP <100 mmHg."],
["Score used to measure organ dysfunction in sepsis?","SOFA (Sequential Organ Failure Assessment)."],
["Mortality increase per hour of antibiotic delay in septic shock?","~8% per hour (Kumar 2006)."],
["When should cultures be drawn before antibiotics in sepsis?","Only if it will NOT delay antibiotic administration."],
["4 links in the sepsis chain of survival?","Early recognition, early antibiotics, source control, life support."],
["3 methods of source control?","Surgery, drainage (IR/I&D), removal of infected foreign body."],
["Antibiotics for necrotising fasciitis (iGAS) in the case?","Vancomycin + piperacillin-tazobactam + clindamycin + IVIG (plus debridement)."],
["3 high-risk populations for sepsis?","Recent surgery, recent chemotherapy, immunosuppressed, elderly."],
["Septic shock mortality?","30–40% or more."]],
quiz:[
["Which defines sepsis (Sepsis-3)?",["SIRS + suspected infection","Life-threatening organ dysfunction caused by a dysregulated host response to infection","Positive blood culture","Fever + tachycardia"],1,"Sepsis-3 focuses on organ dysfunction."],
["Which is NOT a qSOFA criterion?",["RR >22","Altered mentation","SBP <100","Temperature >38.3 °C"],3,"Temperature is not part of qSOFA."],
["In septic shock, the single intervention most associated with survival is:",["Early appropriate antibiotics","Anti-TNF antibodies","Activated protein C","Vitamin C"],0,"Nothing saves lives in sepsis like early, appropriate antibiotics; the others failed."],
["A febrile, hypotensive patient: blood cultures will take 45 minutes to draw. You should:",["Wait for cultures","Give antibiotics now; draw cultures when possible","Give antipyretics and reassess","Get a CT first"],1,"Cultures only if they don't delay antibiotics."],
["Rapidly spreading painful erythema after a minor leg scratch, HR 101. Besides antibiotics, the key treatment is:",["Elevation and oral antibiotics","Emergent surgical debridement","Antifungals","Topical mupirocin"],1,"Necrotising infection needs source control: debridement."],
["An infected central line in a septic patient. Source control means:",["Adding a second antibiotic","Removing the infected catheter","Flushing the line","Starting vasopressors"],1,"Remove infected foreign bodies."]]
}
]},

{name:"4 · The host: immunodeficiency", lectures:[
/* ---------------- IMMUNODEFICIENCY ---------------- */
{id:"w14-immdef", title:"Approach to Immunodeficiency", who:"Dr. Mark Kuprowski", y:3, mins:30,
big:"Too many infections for age? Use the 10 warning signs, then let the bug and age of onset point to the broken arm of immunity: phagocyte, complement, T cell, or B cell. Secondary causes are far more common.",
los:["Review basic immunology relevant to immunodeficiency","Distinguish primary vs secondary immunodeficiency","Use history (10 warning signs) to screen for immunodeficiency","Link infection pattern and age of onset to innate vs adaptive defects","Describe HIV pathogenesis and secondary causes incl. immunosuppressive drugs"],
secs:[
{t:"Primary vs secondary", lo:[1,2], y:"M", h:`
<div class="cmp"><div><h5>Primary</h5><p>Genetic. The most common primary type is <b>antibody (humoral)</b> deficiency.</p></div>
<div><h5>Secondary</h5><p>Caused by something else: HIV, drugs (steroids, rituximab, chemo), cancer, diabetes, asplenia, malnutrition. <span class="k">The most common overall.</span></p></div></div>`},
{t:"10 warning signs (need ≥2)", lo:[3], y:"H", h:`
<p class="why">Exams ask whether a history counts as a warning sign. The adult and child cut-offs differ. ≥2 signs → investigate.</p>
<table class="tbl"><tr><th>Children</th><th>Adults</th></tr>
<tr><td><span class="k">≥4 ear infections/yr</span></td><td><span class="k">≥2 ear infections/yr</span></td></tr>
<tr><td>≥2 serious sinus infections/yr</td><td>≥2 sinus infections/yr without allergy</td></tr>
<tr><td>≥2 pneumonias/yr</td><td>1 pneumonia/yr for &gt;1 yr</td></tr>
<tr><td>≥2 months of antibiotics with little effect; needing IV antibiotics</td><td>Recurrent need for IV antibiotics</td></tr>
<tr><td>Failure to thrive</td><td>Chronic diarrhea with weight loss</td></tr>
<tr><td>Deep abscesses; persistent thrush</td><td>Deep abscesses; persistent thrush; recurrent viral infections</td></tr>
<tr><td colspan="2" style="text-align:center"><b>Family history of primary immunodeficiency</b> (both)</td></tr></table>`},
{t:"Innate immunity & phagocyte disorders", lo:[4], y:"M", h:`
<p><b>Phagocyte disorders</b> start in infancy, with abscesses, poor wound healing and granulomas from common bugs (<i>S. aureus</i>, <i>Aspergillus</i>).</p>
<div class="box"><b>Chronic granulomatous disease (CGD)</b>: <span class="k">NADPH oxidase defect</span> → phagocytes can't kill what they swallow → infections with <span class="k">catalase-positive organisms</span> (<i>S. aureus</i>, <i>Serratia</i>, <i>Aspergillus</i>). Test: DHR assay. Mostly X-linked.</div>`},
{t:"Complement deficiencies", lo:[4], y:"M", h:`
<ul><li><b>Terminal complement (C5–C9, MAC)</b> → <span class="k">recurrent <i>Neisseria</i></span> (meningococcus).</li>
<li><b>Early components</b> → milder infections with encapsulated bacteria, and <b>autoimmunity (SLE)</b>.</li></ul>
<div class="case">A 19-year-old in residence with a second meningococcal meningitis → check terminal complement.</div>`},
{t:"T-cell defects: SCID", lo:[4], y:"M", h:`
<p><span class="k">No functional T cells = the most severe immunodeficiency (SCID)</span>.</p>
<ul><li>Presents in the <b>first 6 months</b>: failure to thrive, thrush, opportunists (PJP, CMV), disseminated infection after a live vaccine (BCG).</li>
<li>Caught on <b>newborn screening (low TRECs)</b>. Fatal without a <b>stem cell transplant</b>.</li></ul>`},
{t:"B-cell (humoral) defects", lo:[4], y:"H", h:`
<p class="why">Antibody defects show up after 6 months, once maternal IgG wears off, as recurrent sinus, ear and chest infections.</p>
<ul><li>Bugs: <span class="k">encapsulated bacteria</span> (pneumococcus, <i>H. influenzae</i>), <i>Giardia</i>.</li></ul>
<table class="tbl"><tr><th></th><th>Selective IgA deficiency</th><th>CVID</th></tr>
<tr><td>How common</td><td><span class="k">Most common immunodeficiency</span></td><td>Most common <i>symptomatic</i> primary ID</td></tr>
<tr><td>Picture</td><td><span class="k">Usually asymptomatic</span>, found by chance</td><td>Recurrent sinopulmonary infections ± diarrhea; child or adult onset</td></tr>
<tr><td>Treatment</td><td>Treat infections early</td><td><b>IgG replacement</b></td></tr></table>`},
{t:"Quick pattern table", lo:[4], y:"H", h:`
<table class="tbl"><tr><th>Defect</th><th>Starts</th><th>Bugs</th><th>Clue</th></tr>
<tr><td>Phagocyte (CGD)</td><td>Infancy</td><td>Catalase-positive (<i>S. aureus</i>, <i>Aspergillus</i>)</td><td>Abscesses, granulomas</td></tr>
<tr><td>Complement</td><td>Any age</td><td><i>Neisseria</i></td><td>Autoimmunity</td></tr>
<tr><td>T cell (SCID)</td><td>&lt;6 months</td><td>Opportunists (PJP, CMV, <i>Candida</i>)</td><td>Failure to thrive, live-vaccine infection</td></tr>
<tr><td>Antibody</td><td>&gt;6 months / adult</td><td>Encapsulated bacteria, <i>Giardia</i></td><td>Sinus/ear/chest infections</td></tr></table>`},
{t:"Secondary immunodeficiency & drugs", lo:[2,5], y:"M", h:`
<p>Drugs to recognise: steroids; anti-TNF (infliximab: screen for latent TB first); <b>rituximab</b> (anti-CD20, wipes out B cells); calcineurin inhibitors (tacrolimus); azathioprine/mycophenolate; JAK inhibitors. Each has its own monitoring and prophylaxis; look them up when needed.</p>`},
{t:"HIV", lo:[5], y:"H", h:`
<ul><li>A <b>retrovirus</b> that destroys <span class="k">CD4 T cells</span>.</li>
<li><b>Acute:</b> mono-like illness ~1 month after exposure → <b>latency</b> (~8 years, CD4 slowly falls) → <b>AIDS</b> (opportunistic infections, Kaposi sarcoma).</li></ul>
<table class="tbl"><tr><th>CD4 count</th><th>Watch for</th></tr>
<tr><td>Any</td><td><span class="k">TB</span> (can occur at any CD4)</td></tr>
<tr><td>&lt;200</td><td><b>PJP</b> → TMP-SMX prophylaxis</td></tr>
<tr><td>&lt;100</td><td>Toxoplasma, <i>Cryptococcus</i></td></tr>
<tr><td>&lt;50</td><td>MAC, CMV</td></tr></table>
<p><i>Cryptococcus</i> found anywhere → <span class="k">HIV test + LP for CSF cryptococcal antigen</span>. Treatment is combination ART (high mutation rate).</p>
<p class="small">The CD4 thresholds come from past exams and are standard references, not these slides.</p>`}
],
rr:[
"Secondary immunodeficiency is most common overall. Most common primary = humoral.",
"10 warning signs: need ≥2. Kids ≥4 ear infections/yr; adults ≥2 ear and ≥2 sinus (no allergy), 1 pneumonia/yr >1 yr.",
"Phagocyte/CGD: infancy, catalase + bugs, abscesses, granulomas; NADPH oxidase; DHR test.",
"Complement: any age, Neisseria, autoimmunity. Terminal (MAC) = recurrent Neisseria; C9 most common.",
"SCID (T cell): <6 mo, opportunists (PJP, CMV, Candida), FTT, thrush, GVHD, BCG dissemination; TRECs newborn screen; BMT.",
"B cell: >6 mo, encapsulated bugs, sinopulmonary, Giardia. IgA deficiency = most common, mildest. CVID = most common symptomatic; IgG replacement.",
"HIV: CD4 T cells; acute mono-like at ~1 mo → latency ~8 y → AIDS (PJP, Kaposi)."],
cards:[
["Most common type of immunodeficiency overall?","Secondary immunodeficiency."],
["How many warning signs suggest immunodeficiency?","2 or more."],
["Ear infection threshold: child vs adult?","Child ≥4 new/yr; adult ≥2 new/yr."],
["Adult sinus warning sign has which caveat?","≥2 sinus infections/yr in the absence of allergy."],
["3 arms of innate immunity?","Phagocytes, complement, NK cells."],
["CGD defect?","NADPH oxidase — phagocytes can't kill ingested bacteria."],
["CGD infecting organisms?","Catalase-positive organisms (S. aureus, Serratia, Klebsiella, Aspergillus, Nocardia)."],
["Diagnostic test for CGD?","Dihydrorhodamine (DHR) 123 assay (+ genetics)."],
["Complement deficiency signature organism + association?","Neisseria; autoimmunity (SLE, RA, scleroderma)."],
["Most severe complement deficiency phenotype?","Terminal (MAC) deficiency — recurrent systemic Neisseria; C9 most common."],
["Which cell deficiency causes the most severe immunodeficiency?","T cells (SCID)."],
["SCID onset and organisms?","First 6 months; opportunists — PJP, CMV, EBV, VZV, Candida, mycobacteria."],
["SCID newborn screening test?","TRECs (T-cell receptor excision circles)."],
["Treatment of SCID?","Bone marrow/stem cell transplant."],
["Why do B-cell defects present after 6 months?","Maternal IgG wanes."],
["Most common immunodeficiency? Phenotype?","Selective IgA deficiency (~1/400); mild, usually asymptomatic."],
["Most common symptomatic primary immunodeficiency? Treatment?","CVID; immunoglobulin (IgG) replacement IV or SC."],
["HIV infects which cell?","CD4 T cells."],
["HIV clinical latency median length?","~8 years."],
["Example AIDS-defining infection and malignancy?","PJP; Kaposi sarcoma."]],
quiz:[
["Which is NOT an adult warning sign?",["1 pneumonia/yr for >1 yr","Chronic diarrhea with weight loss","Infection with normally harmless bacteria","Two or more serious sinus infections within 1 year (regardless of allergy)","Family history of PID"],3,"Adult version requires sinus infections in the absence of allergy. (Slide Q.)"],
["Most common innate immunodeficiency (per lecture)?",["Chronic granulomatous disease","Complement deficiency","Antibody deficiency","T-cell deficiency"],0,"CGD is the most common primary phagocytic (innate) disorder. (Slide Q.)"],
["Which has the mildest phenotype?",["Selective IgA deficiency","CVID","SCID","T-cell deficiency"],0,"Usually asymptomatic. (Slide Q.)"],
["Deficiency of which cell gives the most severe phenotype?",["B cells","NK cells","Macrophages","T cells"],3,"(Slide Q.)"],
["Why does HIV cause significant infections?",["Infects all WBCs","Infects CD8 T cells","Infects CD4 T cells","Infects B cells"],2,"(Slide Q.)"],
["A 19-year-old has a second episode of meningococcal meningitis. Suspect:",["CGD","Terminal complement deficiency","SCID","Selective IgA deficiency"],1,"Recurrent Neisseria = terminal complement (MAC) deficiency."],
["A 4-month-old with failure to thrive, persistent thrush and PJP pneumonia. Most likely:",["CVID","SCID","CGD","C9 deficiency"],1,"Onset <6 months with opportunists = T-cell defect (SCID)."],
["A 2-year-old with recurrent S. aureus liver and skin abscesses and Aspergillus pneumonia. Best test:",["TRECs","DHR 123 assay","IgA level","CH50"],1,"Catalase + organisms + abscesses = CGD → DHR assay."],
["A 30-year-old with recurrent sinusitis, pneumonia and chronic diarrhea (Giardia), low IgG. Treatment:",["Bone marrow transplant","Immunoglobulin replacement","Interferon-γ","Splenectomy"],1,"CVID → IgG replacement."]]
}
]},

{name:"5 · Skin", lectures:[
/* ---------------- RASH ---------------- */
{id:"w14-rash", title:"Describing the Rash", who:"Dr. Isabel Bustamante", y:2, mins:20,
big:"Describe before you diagnose, in one sentence: NOUN (primary/secondary lesion) → ADJECTIVES → ARRANGEMENT → DISTRIBUTION. Always check mucosae, palms and soles.",
los:["Look systematically: perform a structured visual assessment (Derm Lens); localised vs generalised, symmetric vs asymmetric","Say it clearly: describe by morphology, colour, configuration, distribution in one consistent sequence","Name what you see: primary lesions (macule → wheal) and secondary changes (scale → excoriation)","Think in patterns: mucosal/palm/sole involvement; build a morphology-based differential"],
secs:[
{t:"The one-sentence framework", lo:[2], y:"M", h:`
<p class="why">This lecture teaches a skill: describing a rash so someone else can picture it. Build the sentence in this order.</p>
<ol class="chain"><li><b>Lesion</b> (macule, papule, plaque, vesicle…)</li><li><b>Descriptors</b>: size, colour, border, surface (scale, crust)</li><li><b>Arrangement</b>: grouped, annular, linear, dermatomal</li><li><b>Distribution</b>: where, symmetric or not</li></ol>
<div class="case">"Multiple pink, well-demarcated <b>plaques</b> with silvery scale, scattered on both extensor forearms" → psoriasis.</div>
<p>Look at <b>all</b> the skin, including scalp, nails, mouth, palms and soles. <b>Touch</b> it: is it raised, warm, tender? Measure.</p>`},
{t:"Primary lesions", lo:[3], y:"H", h:`
<div class="mn"><b>First question: can you feel it?</b> No → macule/patch. Yes → papule/plaque/nodule. Fluid → vesicle/bulla/pustule.</div>
<table class="tbl"><tr><th>Lesion</th><th>Small (&lt;1 cm) / large</th><th>Example</th></tr>
<tr><td>Flat colour change</td><td><b>Macule</b> / patch</td><td>Freckle, viral exanthem</td></tr>
<tr><td>Raised, solid</td><td><b>Papule</b> / plaque</td><td>Wart / psoriasis</td></tr>
<tr><td>Deep, solid</td><td><b>Nodule</b></td><td>Lipoma, dermatofibroma</td></tr>
<tr><td>Clear fluid</td><td><b>Vesicle</b> / bulla</td><td>HSV / bullous pemphigoid, burn</td></tr>
<tr><td>Pus</td><td><b>Pustule</b></td><td>Folliculitis, acne</td></tr>
<tr><td>Itchy, swollen, fleeting</td><td><b>Wheal</b>: <span class="k">each lasts &lt;24 h</span></td><td>Urticaria</td></tr></table>
<p class="small">Also recognise: cyst, comedo (acne), burrow (scabies), telangiectasia. Textbooks disagree on the size cut-off (0.5 vs 1 cm), so give the measurement.</p>`},
{t:"Secondary lesions", lo:[3], y:"M", h:`
<p>Changes on top of the primary lesion: <b>scale</b> (psoriasis), <b>crust</b> (impetigo: honey-coloured), <b>erosion</b> (superficial, heals without a scar) vs <b>ulcer</b> (into the dermis, may scar), <b>excoriation</b> (scratching), <b>lichenification</b> (thickened from chronic rubbing).</p>`},
{t:"Arrangement (configuration)", lo:[2], y:"M", h:`
<p>Pairs to know: <b>annular</b> → tinea · <b>grouped</b> → HSV · <b>dermatomal (zosteriform)</b> → shingles · <b>target</b> → erythema multiforme · <b>linear</b> → contact dermatitis or Koebner.</p>`},
{t:"Distribution & classic patterns", lo:[1,4], y:"M", h:`
<table class="tbl"><tr><th>Where</th><th>Think</th></tr>
<tr><td>Extensor elbows/knees, scalp, nails</td><td><b>Psoriasis</b></td></tr>
<tr><td>Flexures (inside elbows, behind knees)</td><td><b>Atopic dermatitis</b></td></tr>
<tr><td>One dermatome, stops at the midline</td><td><b>Herpes zoster</b></td></tr>
<tr><td>Sun-exposed face</td><td>Lupus</td></tr></table>`},
{t:"Don't skip mucosae, palms, soles", lo:[4], y:"H", h:`
<p class="why">These sites narrow the differential a lot, and they can reveal something dangerous.</p>
<table class="tbl"><tr><th>Site</th><th>Think</th></tr>
<tr><td><b>Palms and soles</b></td><td><span class="k">Secondary syphilis</span>, erythema multiforme, hand-foot-mouth, RMSF, scabies (finger webs)</td></tr>
<tr><td><b>Mouth, eyes, genitals</b></td><td><b>SJS/TEN</b>, pemphigus, erythema multiforme, lichen planus</td></tr></table>
<div class="warn"><span class="k">Rash + mucosal involvement → think SJS/TEN</span> (a severe drug reaction).</div>`},
{t:"Provocation signs & traps", lo:[4], y:"L", h:`
<p><b>Koebner</b> = new lesions at sites of trauma (psoriasis). <b>Nikolsky</b> = skin shears off with pressure (TEN, pemphigus). <b>Non-blanching</b> = petechiae/purpura; palpable purpura = vasculitis.</p>
<p class="small">Traps: calling it "maculopapular", naming without describing, not touching, skipping the mouth, palms and soles.</p>`},
{t:"Practice cases", lo:[1,2,3,4], y:"M", h:`
<div class="case"><b>34 M:</b> sharply demarcated red plaques with silvery scale on elbows, knees and scalp; nail pitting → <b>plaque psoriasis</b>. Ask about joints.</div>
<div class="case"><b>68 F:</b> burning flank pain, then grouped vesicles on a red base in a band that stops at the midline → <b>herpes zoster</b>.</div>`}
],
rr:[
"Sentence: NOUN → ADJECTIVE → ARRANGEMENT → DISTRIBUTION. Describe before diagnosing.",
"Flat = macule (<1 cm)/patch. Raised = papule (<1 cm)/plaque. Deep = nodule. Fluid = vesicle (<1 cm)/bulla. Pus = pustule. Wheal <24 h.",
"Erosion heals without scar; ulcer goes into dermis and may scar. Excoriation = scratch. Lichenification = chronic rubbing.",
"Annular = tinea. Grouped = HSV. Zosteriform = zoster (unilateral, stops at midline). Target = erythema multiforme.",
"Psoriasis = extensors/scalp. Atopic (adult) = flexures.",
"Palms/soles: secondary syphilis, EM, lichen planus, scabies. Mucosal involvement → SJS/blistering disease.",
"Koebner (psoriasis, LP, vitiligo); Nikolsky (TEN, pemphigus); palpable purpura = leukocytoclastic vasculitis."],
cards:[
["4 parts of a rash description?","Noun (lesion), adjective (size/colour/surface), arrangement, distribution."],
["Macule vs papule?","Macule = flat, non-palpable. Papule = raised, palpable (<1 cm)."],
["Papule vs plaque?","Both raised; plaque is >1 cm and broad/flat-topped."],
["Vesicle vs bulla?","Fluid-filled blister <1 cm vs >1 cm."],
["Key feature of a wheal?","Transient edematous lesion; each lasts <24 h (urticaria)."],
["Erosion vs ulcer?","Erosion = superficial epidermal loss, no scar. Ulcer = into dermis, may scar."],
["What is lichenification?","Thickened skin with exaggerated markings from chronic rubbing."],
["Annular lesion example?","Tinea corporis (also granuloma annulare)."],
["Zosteriform eruption features?","Grouped vesicles in a single dermatome, unilateral, stops at midline."],
["Target (iris) lesions = ?","Erythema multiforme."],
["Distribution of psoriasis?","Scalp, extensor elbows/knees, umbilicus, gluteal cleft (+ nail pitting)."],
["Distribution of adult atopic dermatitis?","Flexural — antecubital and popliteal fossae."],
["Rash on palms and soles — classic cause?","Secondary syphilis (also EM, lichen planus, scabies)."],
["Koebner phenomenon?","New lesions at sites of trauma — psoriasis, lichen planus, vitiligo."],
["Nikolsky sign?","Lateral pressure shears off epidermis — TEN, pemphigus."],
["Palpable purpura is the hallmark of?","Leukocytoclastic vasculitis."]],
quiz:[
["A flat, non-palpable 4 mm brown spot is a:",["Papule","Macule","Patch","Nodule"],1,"Flat <1 cm = macule. (Slide rapid-fire.)"],
["Itchy raised lesions that appear, move and fade within hours:",["Plaques","Wheals","Bullae","Nodules"],1,"Wheals (urticaria) last <24 h each."],
["A 3 cm tense blister on an older adult's thigh:",["Vesicle","Bulla","Pustule","Cyst"],1,"Blister >1 cm = bulla; tense bullae in older adults suggest pemphigoid."],
["Non-blanching pinpoint red-purple dots on the shins:",["Telangiectasia","Petechiae","Macules","Wheals"],1,"Petechiae = non-blanching punctate hemorrhage."],
["A ring-shaped lesion with central clearing:",["Target","Annular","Serpiginous","Reticulated"],1,"Annular → tinea, granuloma annulare."],
["Grouped vesicles in a band on one side of the trunk stopping at the midline:",["Herpes simplex","Herpes zoster","Contact dermatitis","Impetigo"],1,"Zosteriform, dermatomal, unilateral."],
["Rash involving palms and soles plus grey mucous patches suggests:",["Psoriasis","Secondary syphilis","Atopic dermatitis","Vitiligo"],1,"Secondary syphilis involves palms, soles and mucosa."],
["Why avoid the term 'maculopapular'?",["It is too specific","It is vague and often misused — say exactly which lesions you feel","It means vesicular","It only applies to children"],1,"One of the six traps."]]
}
]}
]});
