/* ============ WEEK 15 — ALLERGY, AUTOIMMUNITY & VACCINES ============ */
B4.weeks.push({
n:15, title:"Allergy, Autoimmunity & Vaccines",
blurb:"When the immune system over-reacts (allergy), attacks self (autoimmunity), and how we handle vaccine reactions and hesitancy.",
groups:[
{name:"1 · Allergy", lectures:[

/* ---------------- APPROACH TO ALLERGY ---------------- */
{id:"w15-allergy", title:"Approach to Allergy", who:"Dr. Mark Kuprowski", y:3, mins:45,
big:"Classify every reaction by timing (immediate vs delayed) and Gell-Coombs type. Anaphylaxis = IM epinephrine first, always. Then: rhinitis, food, drug and venom each have their own approach.",
los:["Describe the 4 Gell-Coombs hypersensitivity reactions with a clinical example of each","Define anaphylaxis, how to recognise it, and how it is treated","Explain an approach to the atopic patient with common allergy issues","Describe the pathogenesis of food allergy","Treat allergic rhinitis, food allergy, drug allergy and venom allergy"],
secs:[
{t:"Gell & Coombs hypersensitivity", lo:[1], y:"H", h:`
<p class="why">You'll get a reaction (SJS, hemolytic anemia, serum sickness, anaphylaxis) and have to give its type. Learn the example in each row.</p>
<table class="tbl"><tr><th>Type</th><th>Mechanism</th><th>Example to remember</th></tr>
<tr><td><b>I</b> (immediate)</td><td><span class="k">IgE</span> → mast cells degranulate</td><td><b>Anaphylaxis</b>, hives, allergic rhinitis, peanut allergy</td></tr>
<tr><td><b>II</b></td><td><span class="k">IgG/IgM against cells</span></td><td><b>Drug-induced hemolytic anemia</b>, thrombocytopenia</td></tr>
<tr><td><b>III</b></td><td><span class="k">Immune complexes</span></td><td><b>Serum sickness</b>, drug fever, vasculitis</td></tr>
<tr><td><b>IV</b> (delayed)</td><td><span class="k">T cells</span></td><td><b>SJS/TEN</b>, contact dermatitis, morbilliform drug rash</td></tr></table>
<div class="mn"><b>ACID:</b> <b>A</b>naphylactic · <b>C</b>ytotoxic · <b>I</b>mmune complex · <b>D</b>elayed.</div>`},
{t:"Anaphylaxis: recognise it", lo:[2], y:"H", h:`
<ul><li><span class="k">Fast onset: minutes, almost always within 1 h.</span> Symptoms starting more than an hour after exposure probably aren't anaphylaxis from that trigger.</li>
<li><b>Rule of thumb: ≥2 organ systems</b> (skin, breathing, BP, GI).</li></ul>
<div class="box"><b>Anaphylaxis if any 1 of these:</b><ol>
<li>Skin/mucosal symptoms <b>+</b> breathing trouble <b>or</b> low BP</li>
<li>After a <b>likely</b> allergen: <b>≥2</b> of skin, breathing, low BP, persistent GI symptoms</li>
<li>After a <b>known</b> allergen: <b>low BP alone</b></li></ol></div>`},
{t:"Anaphylaxis: treat it", lo:[2], y:"H", h:`
<p class="why">Order questions are common. Epinephrine comes before anything else.</p>
<ol class="steps"><li><b>Remove the trigger</b></li>
<li><span class="k">IM epinephrine 1 mg/mL (1:1000), anterolateral thigh, 0.01 mg/kg</span>: adult max <b>0.5 mg</b>; child &lt;30 kg max 0.3 mg</li>
<li><b>Repeat every 5–15 min</b> if needed</li>
<li><b>Then</b> supportive care: lie them down, O₂, IV fluids, salbutamol, antihistamine</li></ol>
<div class="warn">Antihistamines and steroids don't replace epinephrine. Only 14% of people who died of anaphylaxis got epinephrine before arrest. 1:10,000 is the cardiac-arrest concentration; anaphylaxis uses <b>1:1000 IM</b>.</div>
<table class="tbl"><tr><th>Auto-injector</th><th>Dose</th><th>Weight</th></tr>
<tr><td>EpiPen Jr</td><td>0.15 mg</td><td>Up to ~25–30 kg</td></tr><tr><td>EpiPen</td><td>0.3 mg</td><td>≥ ~25–30 kg</td></tr></table>
<p class="small">How to use: fist grip, orange tip down, remove cap, press into the outer thigh until it clicks, hold 5 s, then go to the ED.</p>`},
{t:"Hygiene hypothesis", lo:[3], y:"L", h:`
<p>Fewer early-childhood infections → the immune system stays in an allergy-promoting <b>Th2</b> state instead of shifting to the allergy-protective <b>Th1</b> state.</p>`},
{t:"Allergic rhinitis", lo:[3,5], y:"H", h:`
<p class="why">Vignettes give the timing and setting of symptoms and ask for the allergen, or the next treatment step.</p>
<ul><li><span class="k">Itch (nose, palate, eyes) means allergic.</span> Itch is rare in viral or vasomotor rhinitis. Often comes with conjunctivitis and asthma.</li></ul>
<table class="tbl"><tr><th>Pattern</th><th>Likely allergen</th></tr>
<tr><td><b>Year-round, indoors, worse in bed</b></td><td><span class="k">Dust mite</span> (or pets)</td></tr>
<tr><td>April–May</td><td>Trees</td></tr><tr><td>May–June</td><td>Grass</td></tr><tr><td>August–September</td><td>Ragweed</td></tr>
<tr><td>Around a cat, with wheeze</td><td>Cat dander (can trigger asthma)</td></tr></table>
<div class="box"><b>Treatment ladder</b><ol>
<li><b>Avoid triggers</b> (mite: hot-wash bedding weekly, mattress covers; pollen: windows closed, A/C)</li>
<li><span class="k">Daily 2nd-generation antihistamine</span> (cetirizine, loratadine). Avoid 1st-generation (Benadryl), which is sedating</li>
<li><span class="k">Intranasal steroid = foundation</span>, used daily</li>
<li><b>No decongestant nasal sprays</b> (rebound congestion)</li>
<li><b>Immunotherapy</b> (subcutaneous or sublingual)</li></ol></div>`},
{t:"Food reactions & food allergy pathogenesis", lo:[4], y:"H", h:`
<p><b>Allergy</b> = immune mechanism. <b>Intolerance</b> = non-immune (lactose). <b>Aversion</b> = not reproducible when blinded.</p>
<div class="box"><b>Dual-antigen hypothesis</b> (tested):<ol><li><span class="k">Sensitisation happens through the skin</span>, especially eczematous skin (e.g. peanut oil rubbed on a baby's eczema)</li><li><span class="k">Tolerance happens through the gut</span>, by eating the food early</li></ol>→ <span class="k">Introduce allergenic foods early (4–6 months)</span>. Delaying them or avoiding them in pregnancy is outdated.</div>
<p class="small">Evidence: LEAP (early peanut in high-risk infants ↓ peanut allergy; LEAP-ON showed the effect persisted); EAT (general population; benefit per-protocol). Honey is still off-limits under 1 year (botulism).</p>`},
{t:"Immediate food allergy: diagnose & treat", lo:[3,5], y:"H", h:`
<ul><li><b>History:</b> a specific food, reproducible, starts within minutes (never &gt;1 h), skin symptoms most common.</li>
<li><b>Tests:</b> skin prick or serum IgE support the history. <span class="k">Oral food challenge = gold standard.</span></li>
<li><b>Treatment:</b> avoidance + epinephrine auto-injector. Oral immunotherapy protects against accidental exposure but isn't a cure.</li>
<li><b>Prognosis:</b> <span class="k">milk and egg are usually outgrown</span>; peanut, tree nut, fish and shellfish usually aren't.</li></ul>
<p class="small">Eczema is a risk factor for food allergy, but foods don't cause eczema flares.</p>`},
{t:"Adverse drug reactions", lo:[3,5], y:"M", h:`
<div class="cmp"><div><h5>Type A: predictable, dose-related</h5><p>Toxicity, side effects, interactions (most ADRs).</p></div><div><h5>Type B: unpredictable</h5><p>Intolerance, idiosyncrasy (G6PD), <b>allergy</b>, pseudoallergy (morphine hives).</p></div></div>
<p><span class="k">Immediate allergy fades: 80% are no longer allergic after 10 years.</span> Delayed reactions last for life.</p>`},
{t:"Drug allergy approach & penicillin", lo:[3,5], y:"H", h:`
<p class="why">The key decision is whether you can give the drug again. That depends on when the reaction happened and how bad it was.</p>
<table class="tbl"><tr><th>Past reaction</th><th>Decision</th></tr>
<tr><td>Immediate, type I (hives, wheeze, low BP)</td><td><b>Avoid</b>; skin test or desensitise if needed</td></tr>
<tr><td>Delayed, mild rash</td><td>Can usually re-challenge</td></tr>
<tr><td><b>Delayed and severe</b> (blistering, mucosal, SJS, cytopenia, serum sickness)</td><td><span class="k">Never re-challenge</span></td></tr>
<tr><td>Low risk (GI upset only, family history only, vague and &gt;10 years ago)</td><td>Direct oral challenge</td></tr></table>
<ul><li><span class="k">&gt;90% of people labelled penicillin-allergic aren't allergic.</span> The label leads to broader antibiotics, more <i>C. diff</i> and MRSA, and more surgical-site infections (no cefazolin).</li>
<li><b>Skin testing</b> is reliable for <b>immediate</b> reactions only (NPV &gt;95%). Graded challenge = 10% then 90% of a dose.</li></ul>`},
{t:"Venom (stinging insect) allergy", lo:[3,5], y:"H", h:`
<p class="why">Sting vignettes: classify the reaction, then decide on an EpiPen and venom immunotherapy (VIT).</p>
<table class="tbl"><tr><th>Reaction</th><th>Looks like</th><th>Management</th></tr>
<tr><td>Normal local</td><td>Pain and swelling at the site</td><td>Ice, analgesia</td></tr>
<tr><td><span class="k">Large local</span></td><td>Swelling <b>&gt;10 cm, continuous with the sting</b>, over 1–2 days</td><td>Antihistamine, cold compress. <span class="k">No testing or VIT</span> (low risk)</td></tr>
<tr><td>Systemic, skin only</td><td>Hives or flushing <b>away from</b> the sting site</td><td>EpiPen; VIT can be considered at any age</td></tr>
<tr><td><b>Systemic, beyond the skin</b></td><td>Wheeze, airway swelling, low BP</td><td><b>Epinephrine</b> + <span class="k">VIT</span> (cuts future risk to &lt;5%)</td></tr></table>
<p class="small">Yellow jackets are the usual culprit. Higher risk of a severe reaction: β-blockers, ACE inhibitors, older age, mast cell disorder. Avoiding perfume or colours doesn't help.</p>`}
],
rr:[
"Gell-Coombs: I IgE (anaphylaxis, rhinitis) · II antibody vs cells (drug cytopenia) · III immune complex (serum sickness) · IV T cell (SJS/TEN, contact dermatitis).",
"Anaphylaxis = minutes to <1 h, usually ≥2 systems. IM epinephrine 1:1000 0.01 mg/kg (adult 0.3–0.5 mg) mid-outer thigh, repeat q5–15 min. Other drugs only after.",
"EpiPen Jr 0.15 mg (<30 kg, switch ~25 kg); EpiPen 0.3 mg. Hold 5 s, then 911.",
"AR: itch is pathognomonic. Intranasal steroid = foundation; 2nd-gen antihistamine; avoid Benadryl and decongestant sprays; immunotherapy.",
"Dual-antigen: skin sensitises, gut tolerises → introduce allergens at 4–6 months (LEAP).",
"Oral food challenge = gold standard. Milk/egg usually outgrown; peanut/nuts/fish rarely.",
"Type A ADR predictable; type B unpredictable (allergy). Immediate allergy wanes (80% gone at 10 y); delayed lasts for life.",
">90% with a penicillin label aren't allergic. Skin test only for immediate reactions. Never re-challenge severe type II–IV (SJS).",
"Venom: large local >10 cm contiguous; VIT for systemic extracutaneous reactions (risk → <5%)."],
cards:[
["Gell-Coombs type I mechanism + example?","IgE-mediated; anaphylaxis, allergic rhinitis."],
["Type II mechanism + example?","Antibody (IgG/IgM) against cells; drug-induced hemolytic anemia/thrombocytopenia."],
["Type III mechanism + example?","Immune complexes; serum sickness(-like) reaction."],
["Type IV mechanism + example?","T-cell mediated (delayed); SJS/TEN, contact dermatitis."],
["Timing of anaphylaxis onset?","Minutes; almost always within 1 hour."],
["First-line treatment of anaphylaxis?","IM epinephrine (1:1000) in the mid-outer thigh."],
["Epinephrine dose for anaphylaxis?","0.01 mg/kg IM of 1 mg/mL (1:1000); adult 0.3 mg, max 0.5 mg; repeat every 5–15 min."],
["EpiPen Jr vs EpiPen dose?","0.15 mg (up to ~30 kg; switch at 25 kg) vs 0.3 mg."],
["Mean time to arrest: iatrogenic, sting, food?","5, 15, 30 minutes."],
["Pathognomonic symptom of allergic rhinitis?","Itching."],
["Foundational treatment for allergic rhinitis?","Intranasal corticosteroid (daily)."],
["Why avoid decongestant nasal sprays?","Rebound congestion (rhinitis medicamentosa)."],
["Seasons: tree, grass, ragweed?","Trees Apr–May, grass May–Jun, ragweed Aug–Sep."],
["Dual-antigen hypothesis?","Sensitisation via skin; tolerance via oral ingestion → introduce allergenic foods early."],
["What did LEAP show?","Early peanut introduction in high-risk infants reduces peanut allergy."],
["Gold-standard test for food allergy?","Oral food challenge."],
["Which food allergies are usually outgrown?","Milk and egg."],
["Type A vs type B ADR?","A = predictable, dose-related (toxicity, side effects). B = unpredictable (intolerance, idiosyncrasy, allergy, pseudoallergy)."],
["Natural history of immediate drug allergy?","Wanes — ~80% not allergic after 10 years of avoidance."],
["What % of penicillin-labelled patients are truly allergic?","<10% (>90% are not)."],
["Penicillin skin testing is valid for which reactions?","Immediate (IgE, type I) only."],
["Graded drug challenge?","10% of dose, wait, then remaining 90%."],
["Who should never be re-challenged?","Patients with severe type II, III or IV reactions (e.g. SJS with mucosal blistering)."],
["Define large local sting reaction.","Swelling >10 cm, contiguous with the sting, over 1–2 days."],
["Who gets venom immunotherapy?","Patients with moderate–severe systemic (extracutaneous) reactions."],
["Risk factors for severe sting reactions?","β-blockers, ACE inhibitors, elderly, frequent stings, mast cell disorder."]],
quiz:[
["Fever, rash and joint pain 10 days into amoxicillin. Most likely mechanism:",["Type I","Type II","Type III (immune complex)","Type IV"],2,"Serum sickness-like reaction = immune complex."],
["Within 10 minutes of IV antibiotic: hives, wheeze, BP 80/40. First drug:",["IV diphenhydramine","IV methylprednisolone","IM epinephrine 0.3–0.5 mg (1:1000)","Nebulised salbutamol"],2,"Epinephrine first; others only after."],
["Which concentration of epinephrine is used IM for anaphylaxis?",["1:10,000","1:1000","1:100","1:100,000"],1,"1:1000 (1 mg/mL). 1:10,000 is for cardiac arrest."],
["A 20 kg child with peanut allergy should be prescribed:",["EpiPen 0.3 mg","EpiPen Jr 0.15 mg","Oral antihistamine only","No auto-injector"],1,"EpiPen Jr up to ~30 kg (switch around 25 kg)."],
["Pathognomonic feature distinguishing allergic from other rhinitis:",["Congestion","Itching","Anosmia","Fever"],1,"Itch = allergic. Anosmia = polyps. Fever = infectious."],
["Most appropriate foundational treatment for persistent allergic rhinitis:",["Oxymetazoline spray daily","Diphenhydramine nightly","Daily intranasal corticosteroid","Oral steroids"],2,"Nasal steroid is foundational; avoid decongestant sprays and 1st-gen antihistamines."],
["According to the dual-antigen hypothesis, food allergy develops from:",["Early oral exposure","Sensitisation through inflamed skin","Maternal diet","Breastfeeding"],1,"Skin sensitises; gut tolerises → introduce early."],
["A child with egg allergy asks about prognosis. You say:",["Egg allergy is lifelong","Likely to outgrow egg allergy","Must avoid baked egg forever","Will develop peanut allergy"],1,"Milk and egg are likely outgrown."],
["Morphine causes hives without an immune mechanism. This is:",["Type A side effect","Pseudoallergic (type B)","IgE allergy","Idiosyncrasy"],1,"Pseudoallergic reaction."],
["A patient had SJS with mucosal blistering on TMP-SMX. Re-challenge?",["Graded challenge","Single-dose challenge","Never — hard contraindication","Skin test first"],2,"Never challenge severe delayed reactions."],
["Reported penicillin allergy 15 years ago, vague rash. Best action:",["Lifelong avoidance","Consider skin testing/oral challenge — most are not allergic","Give vancomycin forever","Desensitise immediately"],1,">90% aren't allergic; remote low-risk histories can often be challenged."],
["A 40-year-old had urticaria + throat tightness + hypotension after a wasp sting. Long-term plan:",["Reassure","Epinephrine + venom immunotherapy referral","Antihistamine only","Avoid bright clothes only"],1,"Systemic extracutaneous → VIT + epinephrine."]]
},

/* ---------------- ALLERGY TESTING ---------------- */
{id:"w15-testing", title:"Understanding Allergy Testing", who:"Dr. Mark Kuprowski", y:2, mins:20,
big:"History is the best allergy test. Skin prick and serum IgE only confirm or refute IgE (type I) allergy and must be read against pre-test probability; challenges are the gold standard.",
los:["Describe the tools allergists use to diagnose type I allergy","Explain indications, limitations and interpretation of skin and serum IgE testing","Interpret test results in clinical context (pre-/post-test probability, likelihood ratios)","Describe oral and drug challenges"],
secs:[
{t:"History first, tests second", lo:[1,3], y:"H", h:`
<p class="why">This is the main message of the lecture, and questions test it: a test result can't overrule a convincing history.</p>
<ul><li><span class="k">The best allergy test is the clinical history</span>: which food, how fast (minutes), what symptoms, what treatment was needed.</li>
<li>Tests only check for <b>IgE (type I)</b> allergy. Use them to confirm or rule out what the history suggests. Don't test without suspicion.</li>
<li><b>Sensitisation ≠ allergy:</b> a positive test in someone who eats the food without symptoms means they should keep eating it.</li></ul>
<div class="case">Convincing: hives in minutes after yogurt → vomiting and wheeze → EMS gives epinephrine. Not convincing: redness around the mouth that faded, nothing else.</div>`},
{t:"Likelihood ratios (concept, not calculation)", lo:[3], y:"M", h:`
<p>The concept you need: <b>post-test probability depends on pre-test probability</b>. A very convincing history plus a negative test still leaves a high chance of allergy.</p>
<div class="case">Milk anaphylaxis history (~95% pre-test) + negative skin test (−LR ≈ 0.2) → still ~75–80% likely allergic. Don't reassure; test further.</div>
<p class="small">+LR = Sn/(1−Sp); −LR = (1−Sn)/Sp. No calculations are expected.</p>`},
{t:"Skin testing", lo:[1,2], y:"H", h:`
<ul><li><b>Skin prick test:</b> <span class="k">positive = wheal ≥3 mm bigger than the negative control</span>. Always run a positive (histamine) and a negative (saline) control. Stop antihistamines beforehand.</li>
<li><b>Intradermal</b> tests are used for <b>drugs and venom</b>.</li>
<li>Drug skin testing is standardised only for <b>penicillin</b>, and only for <b>immediate</b> reactions.</li></ul>`},
{t:"Serum-specific IgE (RAST/ImmunoCAP) & components", lo:[1,2], y:"M", h:`
<p>A blood test for allergen-specific IgE. Use it when skin testing isn't possible (eczema, can't stop antihistamines). False positives come from <b>cross-reactivity</b> (~70% protein similarity).</p>
<p><b>Component testing</b> asks about one protein: peanut <span class="k">Ara h 2</span> predicts true peanut allergy much better than whole-peanut tests.</p>`},
{t:"Challenges: the gold standard", lo:[4], y:"H", h:`
<ul><li><span class="k">An oral challenge is the gold standard</span> when the history and tests don't agree.</li>
<li><b>Food:</b> increasing doses every 15–30 min up to a normal serving. <b>Drug:</b> one full dose, or 10% then 90%.</li>
<li><b>Double-blind placebo-controlled</b> challenges are the research gold standard when symptoms are subjective.</li>
<li>Do it under supervision; extra care with asthma, β-blockers or pregnancy.</li></ul>`}
],
rr:[
"Clinical history = best allergy test. Tests only for type I (IgE) allergy; they confirm/refute in context.",
"A negative test does not rule out allergy after a convincing anaphylaxis history (post-test still ~75%).",
"SPT positive = wheal ≥3 mm above negative control; needs + and − controls.",
"Intradermal = drugs & venom. Only penicillin skin testing is standardised; skin tests only for immediate drug reactions.",
"Serum IgE (RAST/ImmunoCAP): use when SPT not possible. Ara h 2 component best predicts peanut allergy.",
"False + from cross-reactivity (~70% homology) or spiked extracts; false − from low antigen, missing protein, age <2.",
"Challenges are the gold standard; DBPCFC for subjective symptoms."],
cards:[
["Best allergy 'test'?","The clinical history."],
["Allergy testing detects which hypersensitivity type?","Type I (IgE-mediated)."],
["Positive skin prick test threshold?","Wheal ≥3 mm larger than the negative control."],
["Why include positive and negative controls in SPT?","To ensure the test is valid (skin reacts to histamine, not to saline)."],
["Intradermal testing is mainly used for?","Drugs and venom."],
["Only drug with a standardised skin-test protocol?","Penicillin."],
["Formula for +LR and −LR?","+LR = Sn/(1−Sp); −LR = (1−Sn)/Sp."],
["Convincing anaphylaxis history but negative SPT — next?","Still likely allergic (~75%); further testing (serum IgE), consider other triggers."],
["Best component test for peanut allergy?","Ara h 2 sIgE."],
["Cross-reactivity typically requires ~what homology?","~70% protein homology."],
["Two causes of false-negative food tests?","Insufficient/degraded antigen in extract; relevant protein missing; young age (<2)."],
["Gold standard for food allergy diagnosis? For subjective symptoms?","Oral food challenge; double-blind placebo-controlled challenge."],
["Two-step drug challenge?","10% of dose, wait, then the remaining 90%."]],
quiz:[
["A convincing milk anaphylaxis history with a negative skin prick test means:",["Milk allergy ruled out","Allergy still likely; do further testing","Test proves intolerance","Start milk at home"],1,"Post-test probability remains high (~75%)."],
["A positive skin prick test is defined as a wheal:",["Any size","≥3 mm larger than the negative control","≥10 mm","Equal to histamine control"],1,"≥3 mm over negative control."],
["Which testing is preferred for venom and drug allergy?",["Skin prick","Intradermal","Patch","Serum IgG"],1,"Intradermal performs better for venom/drugs."],
["Which component best predicts clinical peanut allergy?",["Bet v 1","Ara h 2","Cor a 1","Gal d 1"],1,"Ara h 2 PPV ~75%."],
["Gold standard for diagnosing food allergy with subjective symptoms:",["Open challenge","Serum IgE","Double-blind placebo-controlled food challenge","Skin prick"],2,"DBPCFC."],
["Skin testing for drug allergy is useful for:",["Delayed rashes","SJS","Immediate (IgE) reactions only","Serum sickness"],2,"Only immediate reactions."]]
},

/* ---------------- ALLERGY THROUGH DIFFERENT LENSES ---------------- */
{id:"w15-lenses", title:"Allergy Through Different Lenses", who:"Dr. Mark Kuprowski", y:1, mins:10,
big:"Pharmacist (advice & OTC treatment, no diagnosis) → family physician (presumptive diagnosis, plan, referral) → allergist (testing, confirmation, challenges, immunotherapy).",
los:["Walk through common allergy cases from the patient's perspective","Describe the role of each health professional along the pathway"],
secs:[
{t:"Who does what", lo:[2], y:"M", h:`
<table class="tbl"><tr><th>Provider</th><th>Role</th></tr>
<tr><td><b>Pharmacist</b></td><td>First contact for mild reactions; recommends non-sedating antihistamines; <b>doesn't diagnose</b></td></tr>
<tr><td><b>Family physician</b></td><td>Working diagnosis, epinephrine prescription, <b>referral</b></td></tr>
<tr><td><b>Allergist</b></td><td>Testing, challenges, immunotherapy</td></tr></table>`},
{t:"Case 1: Jax, 5-month-old, egg", lo:[1], y:"L", h:`
<div class="case">Hives minutes after first egg, gone in 1 h → possible egg allergy: epinephrine auto-injector, avoid egg, <b>keep eating foods he already tolerates</b>, refer. Allergist confirms; a baked-egg challenge leads to an egg ladder. Usually outgrown.</div>`},
{t:"Case 2: Alex, med student, rhinoconjunctivitis", lo:[1], y:"L", h:`
<div class="case">Spring itchy eyes and brain fog while taking Benadryl daily.</div>
<ul><li>The brain fog comes from the <b>sedating</b> antihistamine → switch to cetirizine + nasal steroid. Decongestant sprays cause rebound congestion.</li>
<li>Itchy mouth only with <b>raw</b> fruit or vegetables (cooked is fine) = <span class="k">oral allergy (food–pollen) syndrome</span>. Very low anaphylaxis risk, so <b>no epinephrine needed</b>.</li></ul>`}
],
rr:["Pharmacist: advice + OTC, no diagnosis. FP: presumptive diagnosis, epinephrine, referral. Allergist: testing, confirmation, challenges, immunotherapy.","Egg allergy: avoid egg, keep other foods, epinephrine, refer; baked egg → egg ladder; usually outgrown.","Sedating antihistamines cause brain fog; decongestant sprays cause rebound.","Food-pollen syndrome: itchy mouth with raw fruit/veg, cooked is fine, no epinephrine needed."],
cards:[["Which provider does NOT make a diagnosis in the allergy pathway?","Pharmacist."],["What is food-pollen (oral allergy) syndrome?","Oral itch from raw fruits/vegetables in pollen-allergic patients (e.g. birch); cooked foods tolerated."],["Does food-pollen syndrome need an epinephrine auto-injector?","No — anaphylaxis risk is very low."],["Why can most egg-allergic kids eat muffins?","Baking breaks down egg protein, making it less allergenic."],["What is rhinitis medicamentosa?","Rebound congestion from daily decongestant nasal spray."]],
quiz:[["A 5-month-old develops perioral hives after first egg. The FP should:",["Stop introducing all new foods","Advise egg avoidance, prescribe epinephrine, continue tolerated foods, refer to allergist","Order no follow-up","Start oral immunotherapy"],1,"Keep feeding tolerated foods; refer."],["Itchy mouth with raw apples and carrots but not cooked ones, in a birch-allergic patient:",["Anaphylaxis risk — needs EpiPen","Food-pollen syndrome","Lactose intolerance","Celiac disease"],1,"Food-pollen syndrome; low risk."]]
}
]},

{name:"2 · Autoimmunity", lectures:[
/* ---------------- MECHANISMS OF AUTOIMMUNITY ---------------- */
{id:"w15-autoimm", title:"Mechanisms of Autoimmunity & Clinical Autoimmunity", who:"Dr. Lillian Barra", y:3, mins:30,
big:"Tolerance is enforced centrally (deletion in thymus/marrow) and peripherally (anergy, deletion, Treg suppression). Autoimmunity = tolerance breaks — via genes (HLA class II), infections (mimicry, superantigens), injury, modified self-antigens, or dysregulation.",
los:["Define tolerance and autoimmunity","Describe central and peripheral tolerance of B and T cells","Explain mechanisms by which tolerance breaks down (incl. infections)","Describe genetic and other risk factors for autoimmune disease","Classify autoimmune diseases (organ-specific vs systemic; antibody vs T-cell vs mixed) and describe RA pathogenesis"],
secs:[
{t:"Tolerance", lo:[1,2], y:"H", h:`
<p class="why">Exams ask which option is a tolerance mechanism. The trap answer is molecular mimicry, which is how tolerance <i>breaks</i>.</p>
<p><b>Tolerance</b> = <span class="k">antigen-specific unresponsiveness to self</span>. Autoimmunity = tolerance failing.</p>
<table class="tbl"><tr><th>Level</th><th>Where</th><th>How</th></tr>
<tr><td><b>Central</b></td><td>Thymus (T cells), bone marrow (B cells)</td><td>Strongly self-reactive cells are <b>deleted</b> (apoptosis)</td></tr>
<tr><td><b>Peripheral</b></td><td>Lymph nodes, spleen</td><td><b>Anergy</b> (no signal 2), deletion, <b>Tregs</b> suppress</td></tr></table>
<p><b>T cells need 2 signals:</b> signal 1 = TCR + peptide-MHC; signal 2 = <b>CD28 ↔ B7</b>. <span class="k">CTLA-4</span> binds B7 and blocks signal 2 → anergy.</p>
<div class="mn"><span class="k">Abatacept = CTLA-4-Ig</span>. It mimics CTLA-4 to block signal 2, and is used in RA. (From past exams.)</div>`},
{t:"5 ways tolerance breaks down", lo:[3], y:"H", h:`
<p class="why">Expect matching questions: example → mechanism.</p>
<table class="tbl"><tr><th>Mechanism</th><th>Example</th></tr>
<tr><td><b>Defective deletion</b></td><td><b>Fas/Fas ligand</b> mutations (apoptosis fails)</td></tr>
<tr><td><b>Infection</b>: superantigens (polyclonal activation)</td><td>Kawasaki disease</td></tr>
<tr><td><b>Infection</b>: <span class="k">molecular mimicry</span></td><td>Microbe antigen resembles self (see table below)</td></tr>
<tr><td><b>Release of sequestered antigen</b></td><td>Eye trauma or surgery → <b>uveitis</b></td></tr>
<tr><td><b>Modified self-antigen</b></td><td><span class="k">Citrullination → RA</span>; drug-induced lupus</td></tr>
<tr><td><b>Defective regulation</b></td><td>CD28 signalling outweighs CTLA-4; too few Tregs</td></tr></table>`},
{t:"Molecular mimicry examples", lo:[3], y:"M", h:`
<table class="tbl"><tr><th>Microbe</th><th>Self target</th><th>Disease</th></tr>
<tr><td>HSV glycoprotein</td><td>ACh receptor</td><td>Myasthenia gravis</td></tr>
<tr><td><i>P. gingivalis</i> enolase</td><td>Enolase</td><td>RA</td></tr>
<tr><td><i>Klebsiella</i></td><td>HLA-B27</td><td>Ankylosing spondylitis</td></tr>
<tr><td>Coxsackie B</td><td>Myocardium</td><td>Myocarditis</td></tr>
<tr><td>HBV</td><td>Myelin basic protein</td><td>MS</td></tr></table>`},
{t:"Clinical autoimmunity: who gets it", lo:[4], y:"H", h:`
<ul><li>About 1 in 30 people; <b>genes + environment</b>.</li>
<li>Strongest genetic link: <span class="k">MHC class II (HLA)</span>.</li>
<li>Mostly <b>female</b>; age, smoking, infection and diet also matter.</li></ul>`},
{t:"Classifying autoimmune disease", lo:[5], y:"M", h:`
<table class="tbl"><tr><th>Mechanism</th><th>Disease → target</th></tr>
<tr><td><b>Antibody</b></td><td>Myasthenia gravis → <b>ACh receptor</b> · Graves' → <b>TSH receptor</b> · SLE → <b>dsDNA</b> · autoimmune hemolytic anemia → RBCs</td></tr>
<tr><td><b>T cell</b></td><td>Type 1 diabetes → β cells · MS → myelin</td></tr>
<tr><td><b>Mixed</b></td><td><b>Rheumatoid arthritis</b></td></tr></table>
<p class="small">Organ-specific (MS, Graves', T1DM, MG) vs systemic (SLE, RA).</p>`},
{t:"Rheumatoid arthritis pathogenesis", lo:[5], y:"H", h:`
<p class="why">RA risk-factor questions come up every year. The pathway explains each risk factor.</p>
<ol class="chain"><li><b>Genes:</b> HLA-DRB1 <span class="k">"shared epitope"</span></li><li><b>Environment:</b> <span class="k">smoking</span> and <span class="k">periodontal disease</span> (<i>P. gingivalis</i>) → <b>citrullinated</b> proteins</li><li>The shared epitope presents citrullinated peptides to T cells</li><li>B cells make <span class="k">ACPA</span> (specific for RA)</li><li>Joint destruction</li></ol>
<p><b>Risk factors:</b> female (3:1), family history / shared epitope, smoking, periodontal disease.</p>`}
],
rr:[
"Tolerance = antigen-specific unresponsiveness to self. Central: high-affinity self-reactive cells deleted in thymus/marrow. Peripheral: anergy, deletion, Treg suppression.",
"T-cell activation: signal 1 (TCR–MHC) + signal 2 (CD28–B7). CTLA-4 blocks signal 2 → anergy.",
"Breakdown: defective deletion (Fas), infection (superantigen → Kawasaki; mimicry), sequestered antigen (uveitis), modified antigen (citrullination → RA; drug-induced SLE), dysregulation.",
"Strongest genetic link = HLA class II. AS–B27 (90×, M>F). SLE–DR3 (F 10–20:1). T1D–DR3/DR4. MS–DR2. RA–DRB1.",
"Antibody: AIHA, MG (AChR), Graves (TSHR), SLE (dsDNA). T cell: T1D, MS. Mixed: RA.",
"RA: shared epitope + smoking/P. gingivalis → citrullination → ACPA."],
cards:[
["Define immune tolerance.","Antigen-specific immunological unresponsiveness to self antigens."],
["Central tolerance: fate of high-affinity self-reactive lymphocytes?","Deleted by apoptosis (thymus for T, bone marrow for B)."],
["3 mechanisms of peripheral tolerance?","Anergy, deletion, suppression (Tregs)."],
["Signal 1 and signal 2 for T-cell activation?","1: TCR binds peptide–MHC. 2: CD28 binds B7 (CD80/86)."],
["Role of CTLA-4 (CD152)?","Binds B7, blocks co-stimulation → anergy."],
["Disease linked to superantigens?","Kawasaki disease."],
["What is molecular mimicry?","Microbial antigens resemble self antigens → cross-reactive autoimmunity."],
["Autoimmunity from release of sequestered antigen — example?","Uveitis (often transient)."],
["Post-translational modification central to RA?","Citrullination."],
["Strongest genetic association in autoimmunity?","MHC class II (HLA) genes."],
["HLA-B27 disease and relative risk?","Ankylosing spondylitis, ~90×."],
["Which autoimmune disease is more common in men?","Ankylosing spondylitis (F:M 0.3)."],
["F:M ratio in SLE?","10–20:1."],
["HLA associated with type 1 diabetes?","DR3/DR4."],
["Antibody targets: MG, Graves, SLE?","MG: acetylcholine receptor. Graves: TSH receptor. SLE: dsDNA."],
["T-cell-mediated autoimmune diseases?","Type 1 diabetes, multiple sclerosis."],
["Mixed antibody + T-cell autoimmune disease?","Rheumatoid arthritis."],
["RA-specific autoantibody?","ACPA (anti-citrullinated peptide antibodies)."],
["Environmental triggers of RA?","Smoking; Porphyromonas gingivalis (periodontal disease)."]],
quiz:[
["Which molecule delivers an inhibitory signal leading to T-cell anergy?",["CD28","CTLA-4 (CD152)","CD3","MHC II"],1,"CTLA-4 binds B7 and blocks co-stimulation."],
["Kawasaki disease illustrates which tolerance breakdown?",["Molecular mimicry","Superantigen-driven polyclonal activation","Sequestered antigen release","Fas mutation"],1,"Superantigens activate many T cells non-specifically."],
["Smoking and P. gingivalis promote RA mainly through:",["Superantigens","Citrullination of self proteins","Fas mutations","Th2 skewing"],1,"Citrullinated peptides bind the shared epitope → ACPA."],
["Which HLA has the strongest disease association?",["DR3 – SLE","B27 – ankylosing spondylitis","DR2 – MS","DRB1 – RA"],1,"HLA-B27 ~90× for AS."],
["Which is a T-cell-mediated autoimmune disease?",["Graves' disease","Myasthenia gravis","Type 1 diabetes","Autoimmune hemolytic anemia"],2,"T1D and MS are T-cell mediated; the others are antibody-mediated."],
["Antibodies against the TSH receptor cause:",["Hashimoto's","Graves' disease","Type 1 diabetes","MS"],1,"Graves' = stimulating anti-TSHR antibodies."],
["Uveitis after eye trauma is explained by:",["Molecular mimicry","Release of sequestered self-antigens","Modified self-antigen","Superantigens"],1,"Hidden antigens exposed by injury activate ignorant T cells."],
["Drug-induced lupus is an example of:",["Modification of self-antigen","Defective Fas","Superantigen","Treg excess"],0,"Drug modifies self-antigen → autoantibodies with T-cell help."]]
},

/* ---------------- APPROACH TO AUTOIMMUNE DISEASE ---------------- */
{id:"w15-autoapproach", title:"Approach to Autoimmune Disease", who:"Dr. Mark Kuprowski", y:1, mins:8,
big:"Autoimmunity appears in every specialty. Keep it on your differential, look for the pattern (joints, duration, serology, response), confirm with antibodies/biopsy, then replace what's lost or suppress the immune response.",
los:["Define autoimmunity","Describe a general approach to suspecting and diagnosing autoimmune disease","Outline general treatment strategies"],
secs:[
{t:"Approach", lo:[1,2], y:"M", h:`
<p class="why">The point of this lecture: keep autoimmune disease on your differential, because it shows up in every specialty.</p>
<ul><li>Over 80 diseases: type 1 diabetes, thyroid disease, Addison's, IBD, autoimmune hepatitis, RA, autoimmune hemolytic anemia.</li>
<li>To separate autoimmune from other causes (e.g. of joint pain), look at the <b>pattern</b>, <b>serology</b> (RF, autoantibodies), <b>duration</b> and <b>response to treatment</b>. If treatment fails, rethink the diagnosis.</li>
<li><span class="k">Females &gt; males.</span></li></ul>`},
{t:"Diagnosis & treatment", lo:[2,3], y:"M", h:`
<div class="cmp"><div><h5>Diagnose</h5><p>Clinical suspicion → autoantibodies → biopsy ± genetics.</p></div>
<div><h5>Treat</h5><p><b>Replace</b> what's lost (thyroxine, insulin) or <b>suppress</b> the immune response: DMARDs, biologics such as <span class="k">rituximab (anti-CD20, B cells) for RA</span>.</p></div></div>`}
],
rr:["Keep autoimmunity on the differential; use pattern, serology, duration, treatment response.","Females > males.","Diagnose: autoantibodies, biopsy, ± genetics.","Treat: replace (thyroxine, insulin) or suppress (DMARDs, biologics like rituximab anti-CD20)."],
cards:[["Two broad treatment strategies in autoimmunity?","Replace what is missing (L-thyroxine, insulin) or suppress the immune response (DMARDs, biologics)."],["Rituximab target?","CD20 (B cells) — used in RA."],["How is autoimmunity usually confirmed?","Autoantibodies in blood and/or biopsy."]],
quiz:[["Treatment of autoimmune hypothyroidism is:",["Rituximab","L-thyroxine replacement","Methotrexate","Steroids"],1,"Replace what's missing."],["Rituximab acts on:",["T cells (CD3)","B cells (CD20)","TNF","IL-6"],1,"Anti-CD20 monoclonal antibody."]]
}
]},

{name:"3 · Vaccines", lectures:[
/* ---------------- AEFI ---------------- */
{id:"w15-aefi", title:"Vaccine Side Effects & AEFIs", who:"Dr. Mahshid Mohammadi", y:3, mins:15,
big:"Most post-vaccine symptoms are expected and mild. Know the timing of the dangerous ones (minutes = anaphylaxis; days = myocarditis; week = intussusception, febrile seizure), treat first, then report serious/unexpected events.",
los:["Recognise common side effects and important adverse events of common vaccines","Differentiate expected reactions from serious AEFIs and other conditions","Assess a post-vaccination patient using timing, features and history","Recognise and manage urgent AEFIs, especially anaphylaxis","Identify when an AEFI needs investigation, documentation and public-health reporting"],
secs:[
{t:"What is an AEFI?", lo:[1,2], y:"H", h:`
<ul><li>An AEFI is any medical event after immunisation. <span class="k">Timing alone does not prove the vaccine caused it.</span></li>
<li><b>Assess and treat the patient first</b>, then think about reporting.</li>
<li>Expected effects (sore arm, mild fever, aches for 1–2 days) need reassurance only.</li></ul>`},
{t:"Vaccine-specific effects & timing", lo:[1,2], y:"M", h:`
<table class="tbl"><tr><th>Vaccine</th><th>Expect</th><th>When</th></tr>
<tr><td>Influenza, COVID-19</td><td>Sore arm, brief aches or fever</td><td>1–2 days</td></tr>
<tr><td>MMR / MMRV</td><td>Fever or rash</td><td><span class="k">~1 week (7–10 days)</span></td></tr>
<tr><td>First MMRV, young child</td><td>Small ↑ febrile seizure risk</td><td>7–10 days</td></tr></table>
<div class="warn"><b>Needs urgent assessment:</b> minutes after any vaccine → hives, wheeze, collapse = <b>anaphylaxis</b>. Days after an mRNA COVID vaccine → chest pain = <b>myocarditis</b>. Within a week of rotavirus vaccine → intermittent severe abdominal pain or bloody stool = <b>intussusception</b>.</div>`},
{t:"Assessment", lo:[3], y:"L", h:`
<p>Record the vaccine, dose, site, and time of symptom onset; check vitals and ABCs; ask about prior reactions and other possible causes.</p>`},
{t:"Fainting or anaphylaxis?", lo:[2,4], y:"H", h:`
<p class="why">A classic vignette. Use the heart rate and the response to lying down.</p>
<table class="tbl"><tr><th></th><th>Vasovagal syncope</th><th>Anaphylaxis</th></tr>
<tr><td>Onset</td><td>Seconds to minutes, around the needle</td><td>Minutes</td></tr>
<tr><td>Heart rate</td><td><span class="k">Slow</span></td><td><span class="k">Fast</span>, with low BP</td></tr>
<tr><td>Skin</td><td>Pale, clammy</td><td>Hives or angioedema (can be absent)</td></tr>
<tr><td>Airway</td><td>Normal</td><td>Wheeze, hoarse voice</td></tr>
<tr><td>Lying flat</td><td><b>Recovers quickly</b></td><td>Doesn't fix it</td></tr></table>
<p class="warn">If unsure and anaphylaxis is plausible → <b>give epinephrine</b>.</p>`},
{t:"Anaphylaxis management", lo:[4], y:"H", h:`
<ol class="steps"><li>Call for help; ABCs</li>
<li><span class="k">IM epinephrine 1 mg/mL, 0.01 mg/kg, max 0.5 mg, anterolateral thigh</span></li>
<li>Repeat every 5 min if needed (slides also say 5–15 min); lie the patient down, monitor, transfer</li>
<li><b>Antihistamines don't replace epinephrine</b></li></ol>`},
{t:"Investigation, documentation & reporting", lo:[5], y:"M", h:`
<ul><li><b>Document:</b> product, dose, <b>lot number</b>, timing, findings, treatment, outcome.</li>
<li><b>Report</b> serious or unexpected events that follow vaccination without another clear cause. <span class="k">Proof of causation is not required.</span> In Ontario, report to the local public health unit. Routine mild effects don't need reporting.</li></ul>
<div class="case">9 days after a first MMRV: fever + brief seizure → assess, then consider reporting the AEFI.</div>`}
],
rr:[
"AEFI = event after vaccination; timing ≠ causation. Treat first, then decide on reporting.",
"Expected: sore arm, redness, fatigue, headache, myalgia, low fever.",
"MMR/MMRV fever/rash ~1 week; MMRV dose 1 febrile seizure 7–10 days.",
"Minutes → anaphylaxis. Days after COVID vaccine → myocarditis/pericarditis. ≤1 week after rotavirus → intussusception.",
"Syncope: bradycardia, pale, better supine. Anaphylaxis: hives, wheeze, hypotension (skin may be absent). Unsure → epinephrine.",
"Epi 1 mg/mL 0.01 mg/kg IM (max 0.5 mg) anterolateral thigh, repeat q5 min. Antihistamines don't replace it.",
"Report serious/unexpected events with temporal link, no alternative cause — causation proof not required — to the local PHU (Ontario)."],
cards:[
["Does a temporal link prove a vaccine caused an event?","No — timing alone does not establish causation."],
["When does fever/rash typically follow MMR/MMRV?","About 1 week after vaccination."],
["MMRV first dose: febrile seizure window?","7–10 days after vaccination."],
["Serious AEFI to consider after rotavirus vaccine?","Intussusception (within a week): episodic abdominal pain, vomiting, bloody stool."],
["Chest pain days after COVID-19 mRNA vaccine → consider?","Myocarditis/pericarditis."],
["Syncope vs anaphylaxis: heart rate clue?","Syncope → bradycardia, improves supine; anaphylaxis → hypotension with tachycardia, hives/wheeze."],
["Epinephrine dose for vaccine anaphylaxis?","1 mg/mL IM 0.01 mg/kg (max 0.5 mg) mid anterolateral thigh; repeat every 5 min."],
["Can antihistamines replace epinephrine?","No."],
["Reporting threshold for AEFIs?","Serious or unexpected events with a temporal link and no clear alternative cause (proof of causation not required)."],
["In Ontario, clinicians report AEFIs to?","The local public health unit."],
["What must be documented for an AEFI?","Product, dose, lot, time, symptoms, objective findings, treatment, outcome."]],
quiz:[
["Within minutes of a vaccine: airway swelling, hypotension, urticaria. First-line:",["IV steroids","IM epinephrine 0.01 mg/kg (max 0.5 mg)","IV fluids and O₂ only","Oral antihistamines"],1,"(Slide case.)"],
["A teen faints 1 minute after vaccination: pale, clammy, HR 48, recovers lying down, no hives or wheeze. Most likely:",["Anaphylaxis","Vasovagal syncope","Myocarditis","Seizure"],1,"Bradycardia + improvement supine = vasovagal."],
["A 4-month-old has episodic inconsolable crying and bloody stool 5 days after rotavirus vaccine. Evaluate for:",["Febrile seizure","Intussusception","Myocarditis","Anaphylaxis"],1,"Rotavirus → intussusception within a week."],
["Which AEFI generally does NOT need public health reporting?",["Anaphylaxis","Myocarditis","Sore arm and low-grade fever","Intussusception"],2,"Mild expected effects aren't reported."],
["To report an AEFI in Ontario, you need:",["Proof the vaccine caused it","A serious/unexpected event with temporal link and no clear alternative cause","Parent permission only","A positive lab test"],1,"Proof of causation is not required."],
["Fever and a brief seizure 9 days after first MMRV dose most likely reflects:",["Vaccine anaphylaxis","A recognised febrile seizure risk 7–10 days after MMRV","Intussusception","Myocarditis"],1,"Assess urgently, then consider reporting."]]
},

/* ---------------- HESITANCY ---------------- */
{id:"w15-hesitancy", title:"Vaccine Hesitancy: Case Application", who:"Dr. Michelle Barton", y:2, mins:20,
big:"Hesitancy ≠ refusal. Prepare, LISTEN to every concern, then answer honestly (never hide known adverse effects) with relatable risk comparisons, culturally appropriate language, and teach-back.",
los:["Identify factors contributing to vaccine hesitancy","Counsel vaccine-hesitant families (COVID-19 case)"],
secs:[
{t:"Definition & spectrum", lo:[1], y:"M", h:`
<p>WHO: <span class="k">delay in accepting, or refusing, vaccines despite their availability</span>. It's a spectrum: accept all → hesitant → refuse. Only ~3% of parents refuse; ~19% are hesitant, and those are the people you can reach.</p>
<div class="case">Simba, 13, with sickle cell disease. His pregnant aunt took an unpaid day off to come → <b>hesitant, not refusing</b>.</div>`},
{t:"Factors driving hesitancy", lo:[1], y:"M", h:`
<p><b>Distrust</b> (past experiences, mixed messages, historical racism like Tuskegee) · <b>fear of harm</b> ("made too fast") · <b>no perceived personal risk</b> · <b>belief the disease isn't real or serious</b>. Plus practical barriers: language, misinformation.</p>`},
{t:"Counselling approach", lo:[2], y:"H", h:`
<p class="why">Questions ask for the <i>best</i> response to a hesitant parent. It's almost always: listen first, then answer honestly.</p>
<ol class="steps"><li><b>Prepare:</b> immunisation history, risk factors, an <b>interpreter</b>, the facts</li>
<li><b>Listen</b> to all their concerns first</li>
<li><b>Ask what they know</b></li>
<li><b>Respond</b> at their level, in a culturally appropriate way. <span class="k">Be honest, and never minimise or hide known side effects.</span> Make their personal risk clear</li>
<li><b>Check understanding</b> with teach-back</li></ol>
<div class="warn">Wrong: leaving out the myocarditis risk in case they refuse. Right: say side effects happen, are rare, and that the benefit outweighs the risk.</div>`},
{t:"Facts for the conversation", lo:[2], y:"L", h:`
<ul><li><b>mRNA myocarditis:</b> rare, mostly young males, within ~2 weeks of dose 2, usually mild. Past myocarditis doesn't raise the risk.</li>
<li><b>Viral-vector clots:</b> ~10 per million; COVID itself causes far more clots.</li>
<li>Serious allergic reaction ≤11 per million. No magnets; menstruation and breastfeeding aren't reasons to delay.</li></ul>`}
],
rr:[
"Hesitancy = delay/refusal despite availability. ~3% refuse, ~19% hesitant.",
"Drivers: distrust (Tuskegee, mixed messages), fear of harm (too fast, not like me), no perceived risk, disease not real.",
"Counsel: prepare (interpreter, facts), LISTEN first, assess knowledge, respond honestly and culturally, check understanding, teach-back.",
"Never hide known AEs — admit, say rare, compare, show benefit > risk.",
"mRNA myocarditis: rare, males, within 2 weeks of dose 2, mostly mild, hold further doses. Prior myocarditis doesn't raise risk.",
"Physicians and parents can both report AEFIs."],
cards:[
["WHO definition of vaccine hesitancy?","Delay in acceptance or refusal of vaccines despite availability of vaccination services."],
["Proportion of parents who are refusers vs hesitant?","~3% refusers; ~19% hesitant."],
["Four drivers of COVID-19 vaccine hesitancy?","Distrust, fear of vaccine harm, no perceived disease risk, belief the disease isn't real."],
["First step in the counselling conversation?","Let them speak and LISTEN to all their concerns."],
["Should you hide the myocarditis association to avoid refusal?","No — be honest; explain it's rare, compare risks, show benefit outweighs risk."],
["Post-mRNA myocarditis: who, when?","Mostly young males, within ~2 weeks after dose 2."],
["What to do with further doses after vaccine myocarditis?","Hold further COVID-19 vaccine doses."],
["Does prior myocarditis increase post-vaccine myocarditis risk?","No."],
["Who can report an AEFI?","Physicians and parents (both)."],
["Technique to confirm understanding?","Pause, check understanding, have them summarise (teach-back)."]],
quiz:[
["A guardian takes unpaid leave to attend a vaccine-counselling visit but has many fears. She is best described as:",["Vaccine refuser","Vaccine hesitant","Fully accepting","Anti-science"],1,"Attending despite cost suggests hesitancy, not refusal."],
["Which statement is TRUE?",["COVID vaccines contain magnetic material","Don't vaccinate during menstruation","Breastfeeding mothers must wait a month","Prior myocarditis does not increase post-vaccine myocarditis risk"],3,"(Slide Q.)"],
["When addressing clot/myocarditis fears, which should you NOT do?",["Admit adverse events can happen","Explain they're rare","Compare to something relatable","Avoid mentioning the myocarditis association to prevent refusal","Use post-licensure benefit-risk data"],3,"(Slide quiz.)"],
["A 14-year-old has mild myocarditis 10 days after dose 2 of Pfizer. Who can report?",["Physician only","Parents only","Both physician and parents","No one — it's expected"],2,"Both can report; IMPACT also does passive surveillance."],
["What can you tell the parents about this AEFI?",["Bad vaccine batch","Wrong route","Interval too short","Recognised rare AE after mRNA vaccine","Unrelated"],3,"(Slide Q2.)"]]
}
]}
]});
