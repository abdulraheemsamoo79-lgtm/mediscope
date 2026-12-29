// MediScope — simple English guides for common medicines + official FDA label search.
// For information only. Always confirm treatment and dosage with a doctor or pharmacist.

const MEDS = [
 ["Panadol","Paracetamol","Pain & Fever","Reduces fever and relieves headache and body pain. The most common pain and fever medicine, generally considered safe when used correctly.","Panadol, Calpol, Febrol","Too much can seriously damage the liver. Never take another paracetamol medicine at the same time.",0],
 ["Brufen","Ibuprofen","Pain & Fever","Relieves pain, fever and swelling — toothache, back pain and swelling from injuries.","Brufen, Advil, Nurofen","Do not take on an empty stomach; it can cause stomach irritation or ulcers. Kidney patients should ask a doctor first.",0],
 ["Disprin","Aspirin","Pain & Fever","Used for pain and fever, and in low doses to help prevent blood clots in heart patients.","Disprin, Ascard","Can increase the risk of stomach bleeding. Do not give to children for fever without a doctor's advice.",0],
 ["Voltral","Diclofenac","Pain & Fever","Strong relief for pain and swelling — joint pain, back pain and injuries. Available as tablets, gel and injections.","Voltral, Dicloran, Cataflam (similar)","Can affect the stomach and kidneys. Take with food and avoid long-term use without medical advice.",1],
 ["Ponstan","Mefenamic Acid","Pain & Fever","Pain relief, commonly used for period pain.","Ponstan, Mefnac","Do not take on an empty stomach. People with stomach ulcers should be careful.",0],
 ["Augmentin","Amoxicillin + Clavulanic Acid","Antibiotic","Treats bacterial infections of the throat, ear, chest, urinary tract and teeth, when prescribed by a doctor.","Augmentin, Co-amoxiclav","An antibiotic — only take it when a doctor prescribes it, and finish the full course. Never take it if you are allergic to penicillin.",1],
 ["Amoxil","Amoxicillin","Antibiotic","Treats common bacterial infections of the throat, ear, chest and urinary tract.","Amoxil, Amoxycillin","Must not be taken by people with penicillin allergy. Always finish the course.",1],
 ["Velosef","Cephradine","Antibiotic","Treats bacterial infections, especially urinary tract and chest infections.","Velosef, Cefradine","Take only on medical advice and finish the full course.",1],
 ["Ciproxin","Ciprofloxacin","Antibiotic","Used for urinary tract infections, typhoid and some bacterial stomach infections.","Ciproxin, Ciprofloxacin, Novidat","Generally not for children or pregnant women. Tell your doctor if you feel joint or tendon pain.",1],
 ["Flagyl","Metronidazole","Antibiotic","Treats stomach infections, amoeba, some types of diarrhea and dental infections.","Flagyl, Metronidazole","Alcohol is strictly forbidden with this medicine. It can leave a metallic taste in the mouth.",1],
 ["Zithromax","Azithromycin","Antibiotic","Treats throat, chest and other bacterial infections — usually a 3 to 5 day course.","Zithromax, Azomax, Zetro","Heart patients should inform their doctor. Finish the full course.",1],
 ["Klaricid","Clarithromycin","Antibiotic","Treats chest and throat bacterial infections, and is also used against H. pylori stomach infection.","Klaricid, Clarithromycin","It interacts with several other medicines — tell your doctor everything you take.",1],
 ["Leflox","Levofloxacin","Antibiotic","A strong antibiotic for chest, urinary tract and other bacterial infections.","Leflox, Levofloxacin, Tavanic","Not for children or during pregnancy. Report tendon pain or swelling to a doctor immediately.",1],
 ["Doxycycline","Doxycycline","Antibiotic","Used for chest infections, acne and some fever-causing illnesses.","Vibramycin, Doxycycline","Your skin burns faster in sunlight while taking it. Not for children or pregnant women.",1],
 ["Septrin","Co-trimoxazole","Antibiotic","Used for some urinary tract and chest bacterial infections.","Septrin, Bactrim","Do not take it if you have a sulfa allergy. Drink plenty of water.",1],
 ["Risek","Omeprazole","Stomach","Treats acidity, heartburn and stomach ulcers. Usually taken in the morning before food.","Risek, Omeprazole, Losec","Long-term use should be supervised by a doctor. It is not instant relief — it takes a few days to work fully.",0],
 ["Nexum","Esomeprazole","Stomach","Treats acidity, acid reflux (GERD) and ulcers. From the same family as Risek.","Nexum, Esomeprazole","Long-term use should be on a doctor's advice.",1],
 ["Famotidine","Famotidine","Stomach","Reduces stomach acid, acidity and heartburn.","Famotidine, Pepcid","Kidney patients should confirm the dose with a doctor.",0],
 ["Motilium","Domperidone","Stomach","Helps stop vomiting and nausea, and eases a heavy, bloated stomach feeling.","Motilium, Domperidone","Heart patients should be careful and avoid high doses.",0],
 ["Maxolon","Metoclopramide","Stomach","Used for vomiting and nausea, commonly in hospitals.","Maxolon, Metoclopramide","Avoid long-term use. Tell a doctor if you feel restlessness or muscle twitching.",1],
 ["Imodium","Loperamide","Stomach","Stops diarrhea when the cause is simple and there is no blood in the stool.","Imodium, Loperamide","Do not use with bloody diarrhea or high fever — see a doctor instead. Always drink ORS as well.",0],
 ["ORS","Oral Rehydration Salts","Stomach","Replaces water and salts lost through diarrhea and vomiting. The most important treatment for children with diarrhea.","Pedialyte, ORS sachet, Electral","Mix exactly as the packet says in clean water — never make it extra strong.",0],
 ["Duphalac","Lactulose","Stomach","A gentle medicine for constipation.","Duphalac, Lactulose","Can cause gas and bloating. Diabetes patients should ask a doctor.",0],
 ["Buscopan","Hyoscine Butylbromide","Stomach","Relieves stomach cramps and abdominal pain.","Buscopan, Hyoscine","People with glaucoma should be careful.",0],
 ["Entamizole","Diloxanide + Metronidazole","Stomach","Used for diarrhea and stomach infection caused by amoeba.","Entamizole","Take on medical advice and finish the course.",1],
 ["Rigix","Cetirizine","Allergy & Cold","For allergy — sneezing, runny nose, itchy skin and hives.","Rigix, Cetirizine, Zyrtec","Can make you sleepy — be careful before driving.",0],
 ["Softin","Loratadine","Allergy & Cold","For allergy, similar to Rigix but usually causes less sleepiness.","Softin, Loratadine, Claritin","Still check how it affects you the first time you take it.",0],
 ["Fexet","Fexofenadine","Allergy & Cold","For allergy, sneezing and itching. Usually does not cause sleepiness.","Fexet, Fexofenadine, Telfast","Fruit juice can reduce its effect — take it with water.",0],
 ["Avil","Pheniramine","Allergy & Cold","An older allergy and itching medicine that causes strong sleepiness.","Avil, Pheniramine","Expect to feel very sleepy — do not drive.",0],
 ["Arinac","Ibuprofen + Pseudoephedrine","Allergy & Cold","A combination medicine for flu, blocked nose and body pain.","Arinac, Actifed (similar)","Blood pressure and heart patients should ask a doctor. It can disturb sleep at night.",0],
 ["Otrivin","Xylometazoline Nasal Drops","Allergy & Cold","Nasal drops/spray that open a blocked nose.","Otrivin, Xynosine","Never use for more than 3 days in a row, or the nose gets more blocked than before.",0],
 ["Montika","Montelukast","Breathing & Asthma","Taken daily to keep airway swelling down in asthma and allergy.","Montika, Singulair, Montelukast","This is not an emergency inhaler for attacks. Tell your doctor about any mood or sleep changes.",1],
 ["Ventolin","Salbutamol Inhaler","Breathing & Asthma","The rescue inhaler that opens the airways quickly during an asthma attack.","Ventolin, Salbutamol, Asthalin","Needing it too often means your asthma is not controlled — see your doctor.",1],
 ["Seretide","Fluticasone + Salmeterol Inhaler","Breathing & Asthma","The daily preventer inhaler that keeps asthma under control.","Seretide, Advair","Rinse your mouth with water after use. It will not help during an attack — keep Ventolin for that.",1],
 ["Losar","Losartan","Blood Pressure & Heart","A daily medicine that lowers high blood pressure.","Losar, Cozaar, Losartan","Strictly forbidden during pregnancy. Never stop blood pressure medicine on your own.",1],
 ["Norvasc","Amlodipine","Blood Pressure & Heart","A common daily medicine for high blood pressure.","Norvasc, Amlodipine, Amlocard","Can cause swelling in the feet. Take it at the same time every day.",1],
 ["Tenormin","Atenolol","Blood Pressure & Heart","Controls blood pressure and a fast heartbeat.","Tenormin, Atenolol","Never stop it suddenly. Asthma patients must tell their doctor.",1],
 ["Lasix","Furosemide","Blood Pressure & Heart","Removes extra water from the body — used for swelling and heart weakness.","Lasix, Furosemide","You will pass urine more often. Potassium can drop, so regular tests are important.",1],
 ["Plavix","Clopidogrel","Blood Pressure & Heart","Prevents blood clots, given to heart patients and after stent placement.","Plavix, Clopidogrel, Lowplat","Increases bleeding risk. Tell your doctor before any surgery or tooth extraction.",1],
 ["Lipitor","Atorvastatin","Blood Pressure & Heart","Lowers cholesterol, usually taken at night.","Lipitor, Atorvastatin, Atorva","Tell your doctor about severe muscle pain. Not to be used during pregnancy.",1],
 ["Glucophage","Metformin","Diabetes","The first and most common medicine for type 2 diabetes.","Glucophage, Metformin, Neodipar","Take with food to protect your stomach. Your doctor will monitor your kidneys with tests.",1],
 ["Amaryl","Glimepiride","Diabetes","Lowers type 2 diabetes sugar by making the body release insulin.","Amaryl, Glimepiride, Getryl","Skipping a meal can make your sugar drop too low — keep something sweet with you.",1],
 ["Januvia","Sitagliptin","Diabetes","A daily tablet that helps control type 2 diabetes.","Januvia, Sitagliptin, Sitagen","Kidney patients need their dose set by a doctor.",1],
 ["Lantus","Insulin Glargine","Diabetes","Long-acting insulin injection for diabetes, usually once a day.","Lantus, Basalog, Insulin Glargine","Store in the fridge, never freeze it. Only a doctor should set your dose.",1],
 ["Thyroxine","Levothyroxine","Hormones","Replaces the thyroid hormone when the thyroid gland is underactive. Taken daily on an empty stomach.","Thyroxine, Eltroxin, Levothyroxine","Take it at the same time every morning, and wait an hour before tea or milk.",1],
 ["Deltacortril","Prednisolone","Hormones","A steroid for severe swelling and allergy — asthma, skin and joint diseases.","Deltacortril, Prednisolone, Wysolone","Never take it without a doctor, and never stop suddenly. It can raise sugar and blood pressure.",1],
 ["CaC-1000 Plus","Calcium + Vitamin D + C","Vitamins","A fizzy calcium and vitamin D tablet for bones.","CaC-1000 Plus, Caltrate (similar)","People with kidney stones should ask a doctor first.",0],
 ["Surbex-Z","Multivitamin + Zinc","Vitamins","A multivitamin for weakness and vitamin deficiency.","Surbex-Z, Centrum, Revital (similar)","Take after food. It is not a replacement for proper treatment.",0],
 ["Fefol","Iron + Folic Acid","Vitamins","Iron tablets for anemia (low blood) and during pregnancy.","Fefol, Ferrous Sulfate, Iberet (similar)","Stomach upset and black stools are common. Do not take with tea — it blocks absorption.",0],
 ["Vitamin D3","Cholecalciferol","Vitamins","Treats vitamin D deficiency — important for bones and immunity.","Sunny D, Vitamin D3, Indrop-D","Too much is harmful. Take the dose your doctor sets after a blood test.",0],
 ["Methycobal","Mecobalamin (Vitamin B12)","Vitamins","For vitamin B12 deficiency, nerve weakness and tingling.","Methycobal, Mecobalamin, Neurobion (similar)","Finding the cause of the deficiency matters — do not rely on the tablet alone.",0],
 ["Betnovate","Betamethasone Cream","Skin","A steroid cream for skin inflammation, eczema and allergy.","Betnovate, Betamethasone","Do not use on the face or for long periods — it thins the skin. Use on medical advice.",1],
 ["Fucidin","Fusidic Acid Cream","Skin","An antibiotic cream for bacterial skin infections, boils and wounds.","Fucidin, Fusidic Acid","Apply only on the affected area and not beyond the course.",1],
 ["Canesten","Clotrimazole","Skin","Treats fungal infections — ringworm, itchy round patches and athlete's foot.","Canesten, Clotrimazole, Lotrimin","Keep applying a few days after the patch disappears, or it can come back.",0],
 ["Polyfax","Polymyxin B + Bacitracin Ointment","Skin","An ointment that prevents infection in small cuts and wounds.","Polyfax, Neosporin (similar)","See a doctor for deep wounds.",0],
 ["Tobradex","Tobramycin + Dexamethasone Eye Drops","Eye & Ear","Eye drops for eye infection and inflammation — only when a doctor prescribes them.","Tobradex, Tobramycin drops","Never use steroid eye drops on your own — they can seriously damage the eye.",1],
 ["Gravinate","Dimenhydrinate","Nausea & Dizziness","For travel sickness, vomiting, dizziness and nausea.","Gravinate, Dramamine, Dimenhydrinate","Causes strong sleepiness — do not drive.",0],
];

const ALIAS = {
  panadol:"acetaminophen", paracetamol:"acetaminophen", calpol:"acetaminophen",
  brufen:"ibuprofen", augmentin:"amoxicillin and clavulanate potassium",
  "amoxicillin + clavulanic acid":"amoxicillin and clavulanate potassium", amoxil:"amoxicillin",
  "salbutamol inhaler":"albuterol", salbutamol:"albuterol", ventolin:"albuterol",
  "fluticasone + salmeterol inhaler":"fluticasone salmeterol",
  "co-trimoxazole":"sulfamethoxazole trimethoprim", "hyoscine butylbromide":"hyoscine",
  "diloxanide + metronidazole":"metronidazole", "ibuprofen + pseudoephedrine":"ibuprofen pseudoephedrine",
  "xylometazoline nasal drops":"xylometazoline",
  "calcium + vitamin d + c":"calcium carbonate", "multivitamin + zinc":"multivitamin",
  "iron + folic acid":"ferrous sulfate folic acid",
  "mecobalamin (vitamin b12)":"cyanocobalamin", "betamethasone cream":"betamethasone",
  "fusidic acid cream":"fusidic acid", "polymyxin b + bacitracin ointment":"polymyxin b bacitracin",
  "tobramycin + dexamethasone eye drops":"tobramycin dexamethasone",
  "oral rehydration salts":"oral rehydration",
  flagyl:"metronidazole", risek:"omeprazole", nexum:"esomeprazole", rigix:"cetirizine",
  softin:"loratadine", voltral:"diclofenac", ponstan:"mefenamic acid", disprin:"aspirin",
  motilium:"domperidone", maxolon:"metoclopramide", imodium:"loperamide", duphalac:"lactulose",
  buscopan:"hyoscine", zithromax:"azithromycin", klaricid:"clarithromycin", ciproxin:"ciprofloxacin",
  velosef:"cephradine", septrin:"sulfamethoxazole trimethoprim", glucophage:"metformin",
  amaryl:"glimepiride", januvia:"sitagliptin", lantus:"insulin glargine", losar:"losartan",
  norvasc:"amlodipine", tenormin:"atenolol", lasix:"furosemide", plavix:"clopidogrel",
  lipitor:"atorvastatin", thyroxine:"levothyroxine", deltacortril:"prednisolone",
  betnovate:"betamethasone", fucidin:"fusidic acid", canesten:"clotrimazole", avil:"pheniramine",
  gravinate:"dimenhydrinate", montika:"montelukast", fexet:"fexofenadine", otrivin:"xylometazoline",
  methycobal:"cyanocobalamin", leflox:"levofloxacin"
};

let showAll = false;
const grid = document.getElementById("grid");
const catsEl = document.getElementById("cats");
const emptyEl = document.getElementById("empty");
const listCount = document.getElementById("listCount");
const statCount=document.getElementById("statCount"); if(statCount) statCount.textContent=MEDS.length;
let activeCat = "All";
let query = "";


// Exact Pakistan price database (checked 28 Dec 2026): DRAP PharmaPrice MRP where listed, otherwise a named pharmacy listed price for that exact pack
// by strength, pack size and pharmacy. Always check the MRP printed on the pack.
const PRICES = {
  "Panadol": "Rs 762.93 \u2014 pack of 200 tablets (500mg) \u00b7 DRAP MRP",
  "Brufen": "Rs 420.84 \u2014 pack of 100 tablets (400mg) \u00b7 DRAP MRP",
  "Disprin": "Rs 334.13 \u2014 pack of 100 tablets (300mg) \u00b7 DRAP MRP",
  "Voltral": "Rs 285.27 \u2014 20 tablets (50mg) \u00b7 pharmacy price",
  "Ponstan": "Rs 651 \u2014 100 tablets (250mg Flash) \u00b7 pharmacy price",
  "Augmentin": "Rs 301.78 \u2014 6 tablets (625mg) \u00b7 DRAP MRP",
  "Amoxil": "Rs 407.66 \u2014 20 capsules (500mg) \u00b7 DRAP MRP",
  "Velosef": "Rs 613.70 \u2014 suspension 90ml (250mg) \u00b7 pharmacy price",
  "Ciproxin": "Rs 761.97 \u2014 10 tablets (500mg) \u00b7 DRAP MRP",
  "Flagyl": "Rs 999.45 \u2014 200 tablets (400mg) \u00b7 DRAP MRP",
  "Zithromax": "Rs 532.01 \u2014 6 tablets (500mg) \u00b7 DRAP MRP",
  "Klaricid": "Rs 740.65 \u2014 10 tablets (250mg) \u00b7 DRAP MRP",
  "Leflox": "Rs 669.17 \u2014 10 tablets (500mg) \u00b7 DRAP MRP",
  "Doxycycline": "Rs 649.26 \u2014 100 capsules (100mg) \u00b7 DRAP MRP",
  "Septrin": "Rs 93 \u2014 strip of 10 tablets (DS 160/800mg) \u00b7 pharmacy price",
  "Risek": "Rs 991.14 \u2014 14 capsules (20mg) \u00b7 DRAP MRP",
  "Nexum": "Rs 395 \u2014 14 capsules (20mg) \u00b7 pharmacy price",
  "Famotidine": "Rs 285 \u2014 10 tablets (Famot 40mg) \u00b7 pharmacy price",
  "Motilium": "Rs 599 \u2014 60 tablets \u00b7 pharmacy price",
  "Maxolon": "Rs 267.40 \u2014 100 tablets (10mg) \u00b7 DRAP MRP",
  "Imodium": "Rs 397.83 \u2014 60 capsules (2mg) \u00b7 DRAP MRP",
  "ORS": "Rs 408.36 \u2014 20 sachets (Osmolar ORS) \u00b7 pharmacy price",
  "Duphalac": "Rs 331.83 \u2014 syrup 120ml \u00b7 DRAP MRP",
  "Buscopan": "Rs 320.88 \u2014 injection 30 x 1ml \u00b7 DRAP MRP",
  "Entamizole": "Rs 300 \u2014 30 tablets \u00b7 pharmacy price",
  "Rigix": "Rs 450 \u2014 30 tablets (10mg) \u00b7 pharmacy price",
  "Softin": "Rs 109.69 \u2014 10 tablets (10mg) \u00b7 DRAP MRP",
  "Fexet": "Rs 640 \u2014 20 tablets (120mg) \u00b7 pharmacy price",
  "Avil": "Rs 90 \u2014 30 tablets (25mg) \u00b7 pharmacy price",
  "Arinac": "Rs 80 \u2014 strip of 10 tablets (200/30mg) \u00b7 pharmacy MRP",
  "Otrivin": "Rs 162.80 \u2014 nasal drops 10ml (0.1%) \u00b7 pharmacy price",
  "Montika": "Rs 535 \u2014 14 tablets (10mg) \u00b7 pharmacy price",
  "Ventolin": "Rs 413.07 \u2014 inhaler 200 doses \u00b7 DRAP MRP",
  "Seretide": "Rs 1,829.90 \u2014 Diskus 50/100mcg \u00b7 pharmacy price",
  "Losar": "Rs 599.30 \u2014 20 tablets (Losar Plus 50mg) \u00b7 DRAP MRP",
  "Norvasc": "Rs 387.47 \u2014 20 tablets (5mg) \u00b7 DRAP MRP",
  "Tenormin": "Rs 458 \u2014 21 tablets (50mg) \u00b7 pharmacy price",
  "Lasix": "Rs 458.20 \u2014 100 tablets (40mg) \u00b7 DRAP MRP",
  "Plavix": "Rs 1,465.70 \u2014 28 tablets (75mg) \u00b7 DRAP MRP",
  "Lipitor": "Rs 426.93 \u2014 10 tablets (10mg) \u00b7 DRAP MRP",
  "Glucophage": "Rs 221.45 \u2014 50 tablets (500mg) \u00b7 DRAP MRP",
  "Amaryl": "Rs 1,590 \u2014 30 tablets (4mg) \u00b7 pharmacy price",
  "Januvia": "Rs 3,099.88 \u2014 28 tablets (100mg) \u00b7 pharmacy MRP",
  "Lantus": "Rs 6,369.74 \u2014 vial 10ml \u00b7 DRAP MRP",
  "Thyroxine": "Rs 267.40 \u2014 100 tablets (50mcg) \u00b7 DRAP MRP",
  "Deltacortril": "Rs 350.14 \u2014 100 tablets (5mg) \u00b7 DRAP MRP",
  "CaC-1000 Plus": "Rs 357 \u2014 10 tablets \u00b7 pharmacy price",
  "Surbex-Z": "Rs 510 \u2014 30 tablets \u00b7 pharmacy price",
  "Fefol": "Rs 148.47 \u2014 30 capsules \u00b7 DRAP MRP",
  "Vitamin D3": "Rs 110 \u2014 injection 5mg/ml, 1 vial \u00b7 DRAP MRP",
  "Methycobal": "Rs 1,920 \u2014 10 injection vials \u00b7 pharmacy price",
  "Betnovate": "Rs 157.36 \u2014 cream 30g \u00b7 DRAP MRP",
  "Fucidin": "Rs 387.20 \u2014 cream 15g \u00b7 pharmacy price",
  "Canesten": "Rs 195.08 \u2014 cream 20g \u00b7 DRAP MRP",
  "Polyfax": "Rs 223.57 \u2014 skin ointment 20g \u00b7 pharmacy MRP",
  "Tobradex": "Rs 1,500 \u2014 eye drops 5ml \u00b7 pharmacy price",
  "Gravinate": "Rs 350 \u2014 100 tablets \u00b7 pharmacy price"
};
function priceFor(name){
  if(!name) return null;
  const n = String(name).trim().toLowerCase();
  for(const k in PRICES) if(n === k.toLowerCase() || n.startsWith(k.toLowerCase())) return {name:k, price:PRICES[k]};
  const med = MEDS.find(m => m[1].toLowerCase().includes(n) || n.includes(m[1].toLowerCase().split(" ")[0]));
  if(med && PRICES[med[0]]) return {name:med[0], price:PRICES[med[0]]};
  return null;
}

// All variants of each medicine with exact pack price (DRAP MRP / pharmacy, checked 28 Dec 2026)
const VARIANTS = {
 "Amoxil": [
  "Amoxil Capsule 250 mg \u2014 100's \u00b7 Rs 1,129.16",
  "Amoxil Capsule 250 mg \u2014 150's \u00b7 Rs 1,037.30",
  "Amoxil Capsule 250 mg \u2014 20's \u00b7 Rs 225.83",
  "Amoxil Capsule 500mg \u2014 100's \u00b7 Rs 1,995.43",
  "Amoxil Capsule 500mg \u2014 20's \u00b7 Rs 407.66",
  "Amoxil Forte Oral Suspension \u2014 60ml \u00b7 Rs 119.93",
  "Amoxil Forte Oral Suspension \u2014 90ml \u00b7 Rs 202.67",
  "Amoxil Oral Suspension \u2014 60ml \u00b7 Rs 91.43",
  "Amoxil Oral Suspension \u2014 90ml \u00b7 Rs 136.66",
  "Amoxilite 125mg Susp.USP Spec. Amoxicillin (as Trihydrate) USP \u2026. 125 mg/5 ml \u2014 60 ml Bottle \u00b7 Rs 91.49"
 ],
 "Augmentin": [
  "Augmentin DS Suspension 312.5mg \u2014 75ml \u00b7 Rs 302.19",
  "Augmentin DS Suspension 312.5mg \u2014 90ml \u00b7 Rs 625.38",
  "Augmentin DS Suspension 312.5mg \u2014 60ml \u00b7 Rs 312.51",
  "Augmentin suspension 156.25mg \u2014 60ml \u00b7 Rs 196.89",
  "Augmentin suspension 156.25mg \u2014 75ml \u00b7 Rs 195.83",
  "Augmentin suspension 156.25mg \u2014 90ml \u00b7 Rs 398.39",
  "Augmentin Tablets 625mg \u2014 10's \u00b7 Rs 460.89",
  "Augmentin Tablets 625mg \u2014 12's \u00b7 Rs 591.49",
  "Augmentin Tablets 625mg \u2014 15's \u00b7 Rs 678.67",
  "Augmentin Tablets 625mg \u2014 6's \u00b7 Rs 301.78"
 ],
 "Betnovate": [
  "Betnovate cream \u2014 30g \u00b7 Rs 157.36",
  "Betnovate cream \u2014 5g \u00b7 Rs 32.33",
  "Betnovate lotion \u2014 20ml \u00b7 Rs 125.90",
  "Betnovate lotion \u2014 60ml \u00b7 Rs 359.90",
  "Betnovate ointment \u2014 30g \u00b7 Rs 157.36",
  "Betnovate ointment \u2014 5g \u00b7 Rs 32.33"
 ],
 "Brufen": [
  "BRUFEN DS SUSPENSION \u2014 120ML \u00b7 Rs 135.06",
  "BRUFEN DS SUSPENSION \u2014 60ML \u00b7 Rs 71.83",
  "BRUFEN DS SUSPENSION \u2014 90ML \u00b7 Rs 123.91",
  "Brufen I.V.400mg/4ml Injection \u2014 4mlx1's \u00b7 Rs 194.15",
  "Brufen I.V.400mg/4ml Injection \u2014 4mlx10's \u00b7 Rs 1,863.80",
  "BRUFEN RETARD TABLET 800MG \u2014 2 X 12's \u00b7 Rs 254.14",
  "BRUFEN SUSPENSION \u2014 120ML \u00b7 Rs 135.50",
  "BRUFEN SUSPENSION \u2014 90ML \u00b7 Rs 81.37",
  "BRUFEN TABLETS 200MG \u2014 10X10S \u00b7 Rs 459.48",
  "BRUFEN TABLETS 200MG \u2014 50X10S (For Export Purpose only) \u00b7 Rs 1,333.25"
 ],
 "Buscopan": [
  "Buscopan Injection \u2014 30x1 ml \u00b7 Rs 320.88"
 ],
 "Canesten": [
  "Canesten 1 Vaginal 0.5g Tablet \u2014 1 x 1's \u00b7 Rs 188.80",
  "Canesten 1 Vaginal Cream 5 g vaginal cream \u2014 1 x 5g \u00b7 Rs 164.38",
  "Canesten 6 Vaginal 0.1g Tablet \u2014 1 x 6's \u00b7 Rs 216.24",
  "Canesten Clotrimazole Cream 1 g cream \u2014 1 x 10g \u00b7 Rs 106.12",
  "Canesten Clotrimazole Cream 1 g cream \u2014 1 x 20g \u00b7 Rs 195.08"
 ],
 "Ciproxin": [
  "Ciproxin 250 mg tab \u2014 10's \u00b7 Rs 432.93",
  "Ciproxin 250/5ml Dry Powder Suspension \u2014 60ml \u00b7 Rs 330.46",
  "Ciproxin 250/5ml Dry Powder Suspension \u2014 90ml \u00b7 Rs 495.68",
  "Ciproxin 500 mg tab \u2014 10's \u00b7 Rs 761.97",
  "Ciproxin Infusion 0.2gm \u2014 1 x 100 ml \u00b7 Rs 1,243.01"
 ],
 "Deltacortril": [
  "Deltacortril \u2014 100's \u00b7 Rs 477.58",
  "Deltacortril Tablets \u2014 100's \u00b7 Rs 350.14",
  "Deltacortril Tablets \u2014 1000's \u00b7 Rs 3,501.41"
 ],
 "Disprin": [
  "DISPRIN CV tablet \u2014 30'S \u00b7 Rs 85.05",
  "DISPRIN TABLET \u2014 100'S \u00b7 Rs 334.13",
  "DISPRIN TABLET \u2014 600'S \u00b7 Rs 2,005.44"
 ],
 "Doxycycline": [
  "Doxycycline 100 mg capsule \u2014 1's \u00b7 Rs 10.49",
  "Doxycycline 100 mg capsule \u2014 100's \u00b7 Rs 1,007.18",
  "Doxycycline 100mg Capsule \u2014 10x10's \u00b7 Rs 390.00",
  "Doxycycline 100mg Capsule \u2014 8x10's \u00b7 Rs 312.00",
  "Doxycycline capsule \u2014 10\u00d710's \u00b7 Rs 390.00",
  "Doxycycline capsule \u2014 10x8's \u00b7 Rs 312.00",
  "DOXYCYCLINE CAPSULE \u2014 100's \u00b7 Rs 649.26",
  "Doxycycline Capsule 100mg \u2014 8x10's \u00b7 Rs 614.04",
  "Doxycycline Capsule 100mg \u2014 10x10's \u00b7 Rs 767.55",
  "Doxycycline Capsules (Doxycycline Hyclate) 100mg \u2014 10 x 10s \u00b7 Rs 565.07"
 ],
 "Duphalac": [
  "DUPHALAC SYRUP 100ml Duphalac \u2014 120ML \u00b7 Rs 331.83",
  "DUPHALAC SYRUP 100ml Duphalac \u2014 240ML \u00b7 Rs 626.55"
 ],
 "Fefol": [
  "Fefol Spansule Capsule \u2014 30's \u00b7 Rs 148.47",
  "Fefol Spansule Capsule \u2014 56's \u00b7 Rs 264.28"
 ],
 "Flagyl": [
  "Flagyl Infusion \u2014 100ml \u00b7 Rs 217.15",
  "Flagyl Plus Suspension Benzoyl \u2014 60ml Bottle \u00b7 Rs 83.95",
  "Flagyl Plus Suspension Benzoyl \u2014 90ml Bottle \u00b7 Rs 124.74",
  "Flagyl Plus Tablets \u2014 15's \u00b7 Rs 158.30",
  "Flagyl Suspension \u2014 120ml Bottle \u00b7 Rs 162.67",
  "Flagyl Suspension \u2014 60ml Bottle \u00b7 Rs 82.81",
  "Flagyl Suspension \u2014 90ml Bottle \u00b7 Rs 124.20",
  "Flagyl Tablet \u2014 20x10 \u00b7 Rs 999.45",
  "Flagyl Tablet \u2014 300's \u00b7 Rs 1,080.73",
  "Flagyl Tablets \u2014 20 x 10 \u00b7 Rs 534.80"
 ],
 "Glucophage": [
  "Glucophage Tablets \u2014 5x10's \u00b7 Rs 221.45",
  "Glucophage Tablets \u2014 5x10's \u00b7 Rs 409.97",
  "Glucophage Tablets \u2014 5x10's \u00b7 Rs 130.42",
  "Glucophage Tablets \u2014 3x10's \u00b7 Rs 213.09",
  "Glucophage XR Tablets \u2014 30's \u00b7 Rs 568.63",
  "Glucophage XR Tablets \u2014 50's \u00b7 Rs 697.86",
  "Glucophage XR Tablets \u2014 30's \u00b7 Rs 312.69",
  "Glucophage XR Tablets \u2014 50's \u00b7 Rs 418.15",
  "Glucophage XR Tablets \u2014 30's \u00b7 Rs 430.82"
 ],
 "Imodium": [
  "Imodium Capsules 2mg \u2014 6x10's \u00b7 Rs 397.83"
 ],
 "Klaricid": [
  "KLARICID 250MG TABLETS \u2014 10's \u00b7 Rs 740.65",
  "KLARICID 500MG TABLETS \u2014 10's \u00b7 Rs 1,339.39",
  "KLARICID 500MG TABLETS \u2014 2 X 7's \u00b7 Rs 1,875.26",
  "KLARICID DS - GRANULES When mixed as directed, \u2014 60ML \u00b7 Rs 1,082.20",
  "KLARICID GRANULES When mixed as directed, \u2014 30ML \u00b7 Rs 325.47",
  "KLARICID GRANULES When mixed as directed, \u2014 60ML \u00b7 Rs 649.63",
  "KLARICID I.V. \u2014 1 X 0.5 GM VIAL \u00b7 Rs 520.77",
  "KLARICID XL TABLETS \u2014 2 X 7's \u00b7 Rs 1,722.43",
  "KLARICID XL TABLETS \u2014 5's \u00b7 Rs 668.55"
 ],
 "Lantus": [
  "Lantus SoloStar Solution for Injection \u2014 5x3ml \u00b7 Rs 9,342.30",
  "Lantus Solution For Injection \u2014 1x10ml vial \u00b7 Rs 6,369.74"
 ],
 "Lasix": [
  "Lasix Injection \u2014 50x2 mL \u00b7 Rs 702.48",
  "Lasix Tablet \u2014 2x50 \u00b7 Rs 283.16",
  "Lasix Tablet \u2014 2x50 \u00b7 Rs 458.20"
 ],
 "Leflox": [
  "Leflox IV Infusion 500mg/100ml \u2014 1 x 100 ml \u00b7 Rs 1,377.68",
  "Leflox IV Infusion 750mg/150ml \u2014 1 x 150 ml \u00b7 Rs 541.23",
  "Leflox Tablets 250mg \u2014 1 x 10's \u00b7 Rs 640.77",
  "Leflox Tablets 250mg \u2014 2 x 10's \u00b7 Rs 1,255.91",
  "Leflox Tablets 250mg \u2014 5 x 10's \u00b7 Rs 3,075.71",
  "Leflox Tablets 500mg \u2014 1 x 10's \u00b7 Rs 669.17",
  "Leflox Tablets 500mg \u2014 2 x 10's \u00b7 Rs 1,311.57",
  "Leflox Tablets 500mg \u2014 5 x 10's \u00b7 Rs 3,212.01",
  "Leflox Tablets 750mg \u2014 1 x 10's \u00b7 Rs 1,032.68"
 ],
 "Lipitor": [
  "Lipitor Tablets \u2014 10's \u00b7 Rs 426.93",
  "Lipitor Tablets \u2014 10's \u00b7 Rs 670.89",
  "Lipitor Tablets \u2014 10's \u00b7 Rs 914.85"
 ],
 "Losar": [
  "LOSAR PLUS TABLET \u2014 10'S \u00b7 Rs 299.65",
  "LOSAR PLUS TABLET \u2014 20'S \u00b7 Rs 599.30",
  "LOSAR-K TABLET 50MG \u2014 20'S \u00b7 Rs 1,686.52",
  "Losartec Tablets \u2014 20's \u00b7 Rs 571.84"
 ],
 "Maxolon": [
  "Maxolon 10mg tablets \u2014 100's \u00b7 Rs 267.40",
  "Maxolon 10mg tablets \u2014 200's \u00b7 Rs 504.34",
  "Maxolon Injection \u2014 10's \u00b7 Rs 413.07"
 ],
 "Norvasc": [
  "Norvasc Tablet 10mg \u2014 20's \u00b7 Rs 757.86",
  "Norvasc Tablet 10mg \u2014 30's \u00b7 Rs 1,136.81",
  "Norvasc Tablet 5mg \u2014 20's \u00b7 Rs 387.47",
  "Norvasc Tablet 5mg \u2014 30's \u00b7 Rs 581.20"
 ],
 "Panadol": [
  "Children's Panadol Liquid \u2014 60ml \u00b7 Rs 77.63",
  "Children's Panadol Drops \u2014 20ml \u00b7 Rs 68.09",
  "Panadol Extend Tablets \u2014 20's \u00b7 Rs 160.57",
  "Panadol Forte Suspension \u2014 60ml \u00b7 Rs 94.97",
  "Panadol Forte Suspension \u2014 90ml \u00b7 Rs 142.45",
  "Panadol Junior Suspension \u2014 120ml \u00b7 Rs 113.82",
  "Panadol Junior Suspension \u2014 60ml \u00b7 Rs 66.01",
  "Panadol Tablets \u2014 200's \u00b7 Rs 762.93",
  "Panadol Extra \u2014 100 tablets \u00b7 Rs 700 (pharmacy)",
  "Panadol CF \u2014 100 tablets \u00b7 Rs 600 (pharmacy)"
 ],
 "Plavix": [
  "Plavix Tablets \u2014 10's \u00b7 Rs 711.92",
  "Plavix Tablets \u2014 4's \u00b7 Rs 284.77",
  "Plavix Tablets \u2014 28's \u00b7 Rs 1,465.70"
 ],
 "Risek": [
  "Risek Capsules 20mg \u2014 2 x 7's \u00b7 Rs 991.14",
  "Risek Capsules 20mg \u2014 20x7's \u00b7 Rs 8,956.90",
  "Risek Capsules 20mg \u2014 3x7's \u00b7 Rs 1,399.50",
  "Risek Capsules 20mg \u2014 4x7's \u00b7 Rs 1,828.70",
  "Risek Capsules 20mg \u2014 5x7's \u00b7 Rs 2,332.49",
  "Risek Capsules 40mg \u2014 2 x 7's \u00b7 Rs 1,658.47",
  "Risek Capsules 40mg \u2014 20x7's \u00b7 Rs 14,987.63",
  "Risek Capsules 40mg \u2014 3x7's \u00b7 Rs 2,341.81",
  "Risek Capsules 40mg \u2014 4x7's \u00b7 Rs 3,059.84",
  "Risek Insta Sachet 20mg + 1680mg \u2014 10's \u00b7 Rs 244.09"
 ],
 "Softin": [
  "Softin Syrup \u2014 60ml \u00b7 Rs 90.84",
  "Softin Tablets 10mg \u2014 1x10's \u00b7 Rs 109.69",
  "Softin Tablets 10mg \u2014 3x10's \u00b7 Rs 315.89"
 ],
 "Thyroxine": [
  "Thyroxine Tablet (50 mcg) \u2014 10 x 10's \u00b7 Rs 233.05",
  "Thyroxine tablets Thyroxine sodium 50mcg \u2014 100's \u00b7 Rs 267.40"
 ],
 "Ventolin": [
  "Ventolin Evohaler \u2014 200 doses \u00b7 Rs 413.07",
  "Ventolin Injection \u2014 5's \u00b7 Rs 195.69",
  "Ventolin respirator solution \u2014 20ml \u00b7 Rs 72.29"
 ],
 "Vitamin D3": [
  "Vitamin D3 5mg/ml Injection Oral/IM \u2014 1's \u00b7 Rs 110.00"
 ],
 "Zithromax": [
  "Zithromax Capsules \u2014 6's \u00b7 Rs 367.59",
  "Zithromax Tablets \u2014 6's \u00b7 Rs 532.01",
  "Zithromax Powder Oral Suspension \u2014 1's \u00b7 Rs 444.97",
  "Zithromax Tablets \u2014 6's \u00b7 Rs 272.52"
 ],
 "Voltral": [
  "Voltral 50mg Tablet \u2014 20 Tablets \u00b7 Rs 285.27",
  "Voltral 100mg SR Tablet \u2014 30 Tablets \u00b7 Rs 837.39"
 ],
 "Ponstan": [
  "Ponstan Forte Tablet 200s \u2014 200 Tablets \u00b7 Rs 1,460",
  "Ponstan Flash 250mg Tablet 100s \u2014 100 Tablets \u00b7 Rs 651",
  "Ponstan 250mg Tablet \u2014 600 Tablets \u00b7 Rs 2,694"
 ],
 "Velosef": [
  "Velosef 500mg Injection \u2014 1 Vial \u00b7 Rs 356.2",
  "Velosef 250mg Injection \u2014 1 Vial \u00b7 Rs 257.17",
  "Velosef 250mg 90ml Suspension \u2014 90 ml \u00b7 Rs 613.7",
  "Velosef 125mg 90ml Suspension \u2014 90 ml \u00b7 Rs 410.93",
  "Velosef 500mg Capsule \u2014 12 Capsules \u00b7 Rs 709.61",
  "Velosef 250mg Capsule \u2014 12 Capsules \u00b7 Rs 361.25"
 ],
 "Nexum": [
  "Nexum 40mg IV Injection \u2014 1 Vial \u00b7 Rs 650",
  "Nexum 40mg Capsule \u2014 14 Capsules \u00b7 Rs 644",
  "Nexum 20mg Capsule \u2014 14 Capsules \u00b7 Rs 395"
 ],
 "Famotidine": [
  "Famotidine \u2014 60 ml \u00b7 Rs 175",
  "Famotidine \u2014 10 Tablets \u00b7 Rs 285",
  "Famotidine \u2014 60 ml \u00b7 Rs 149",
  "Famotidine \u2014 20 Tablets \u00b7 Rs 292",
  "Famotidine \u2014 10 Tablets \u00b7 Rs 445",
  "Famotidine \u2014 10 Tablets \u00b7 Rs 145"
 ],
 "Motilium": [
  "Motilium V Tablet 100s \u2014 100 Tablets \u00b7 Rs 1,199",
  "Motilium Tablet 60s \u2014 60 Tablets \u00b7 Rs 599",
  "Motilium 120ml Suspension \u2014 120 ml \u00b7 Rs 199"
 ],
 "Entamizole": [
  "Entamizole Suspension 90ml \u2014 90 ml \u00b7 Rs 150",
  "Entamizole DS Tablet \u2014 15 Tablets \u00b7 Rs 280",
  "Entamizole Tablet \u2014 30 Tablets \u00b7 Rs 300"
 ],
 "Rigix": [
  "Rigix \u2014 30 tablets (10mg) \u00b7 Rs 450",
  "Rigix Syrup \u2014 120ml \u00b7 Rs 220",
  "Rigix Drops \u2014 15ml \u00b7 Rs 150",
  "Rigix Eye Drops \u2014 Rs 397"
 ],
 "Fexet": [
  "Fexet D Tablet 10s \u2014 10 Tablets \u00b7 Rs 300",
  "20 \u2014 20 Tablets \u00b7 Rs 400",
  "Fexet 120mg Tablet \u2014 20 Tablets \u00b7 Rs 640"
 ],
 "Montika": [
  "Montika 4mg Tablet \u2014 14 Tablets \u00b7 Rs 310",
  "Montika 4mg Satch \u2014 14 Tablets \u00b7 Rs 450",
  "Montika 10mg Tablet \u2014 14 Tablets \u00b7 Rs 535"
 ],
 "Seretide": [
  "Seretide Diskus 50/100mcg \u2014 1 Piece \u00b7 Rs 1,829.9"
 ],
 "Tenormin": [
  "Tenormin 50mg Tablet (21S) New \u2014 21 Tablets \u00b7 Rs 458",
  "Tenormin 25mg Tablet (21S) New \u2014 21 Tablets \u00b7 Rs 236.5"
 ],
 "Amaryl": [
  "Amaryl Msr 2/500mg Tablet \u2014 30 Tablets \u00b7 Rs 1,170",
  "Amaryl Msr 1/500mg Tablet \u2014 30 Tablets \u00b7 Rs 650",
  "Amaryl 4mg Tablet \u2014 30 Tablets \u00b7 Rs 1,590",
  "Amaryl 3mg Tablet (30 S) \u2014 30 Tablets \u00b7 Rs 1,145",
  "Amaryl 2mg Tablet \u2014 30 Tablets \u00b7 Rs 760",
  "Amaryl 1mg Tablet \u2014 30 Tablets \u00b7 Rs 400"
 ],
 "Methycobal": [
  "Methycobal Injection (Imported) 10s \u2014 10 Vials \u00b7 Rs 8,950",
  "Methycobal Injection \u2014 10 Vials \u00b7 Rs 1,920"
 ],
 "Tobradex": [
  "Tobradex Ointment \u2014 1 Piece \u00b7 Rs 1,500",
  "Tobradex Eye Drop 5ml \u2014 5 ml \u00b7 Rs 1,500"
 ],
 "Gravinate": [
  "Gravinate Tablet \u2014 100 Tablets \u00b7 Rs 350",
  "Gravinate Liq 60ml \u2014 60 ml \u00b7 Rs 113",
  "Gravinate Injection \u2014 25 Vials \u00b7 Rs 750"
 ],
 "Arinac": [
  "Arinac \u2014 strip of 10 tablets (200/30mg) \u00b7 Rs 80",
  "Arinac Forte \u2014 strip of 10 tablets (400/60mg) \u00b7 Rs 150",
  "Arinac Forte \u2014 pack of 100 tablets \u00b7 Rs 1,500",
  "Arinac Syrup \u2014 120ml \u00b7 Rs 180"
 ],
 "Avil": [
  "Avil \u2014 30 tablets (25mg) \u00b7 Rs 90 (pharmacy)"
 ],
 "ORS": [
  "Osmolar ORS \u2014 20 sachets \u00b7 Rs 408.36 (pharmacy)"
 ],
 "CaC-1000 Plus": [
  "CaC-1000 Plus \u2014 10 tablets \u00b7 Rs 357",
  "CaC-1000 Plus \u2014 20 tablets \u00b7 Rs 656"
 ],
 "Surbex-Z": [
  "Surbex-Z \u2014 30 tablets \u00b7 Rs 510",
  "Surbex-Z \u2014 60 tablets \u00b7 Rs 880"
 ],
 "Septrin": [
  "Septrin DS \u2014 strip of 10 tablets (160/800mg) \u00b7 Rs 93"
 ],
 "Januvia": [
  "Januvia \u2014 28 tablets (100mg) \u00b7 Rs 3,099.88"
 ],
 "Otrivin": [
  "Otrivin 0.1% Drops \u2014 10ml \u00b7 Rs 162.80",
  "Otrivin Paediatric 0.05% Drops \u2014 10ml \u00b7 Rs 145.20"
 ],
 "Fucidin": [
  "Fucidin Cream 2% \u2014 15g \u00b7 Rs 387.20"
 ],
 "Polyfax": [
  "Polyfax Skin Ointment \u2014 20g \u00b7 Rs 223.57",
  "Polyfax Eye Ointment \u2014 6g \u00b7 Rs 148"
 ]
};

function variantsBox(name){
  const p = priceFor(name); const key = p ? p.name : name;
  const list = VARIANTS[key];
  if(!list || !list.length) return "";
  return `<div class="variants"><div class="kv-label">All variants of ${esc(key)} (${list.length})</div>`+
    list.map(v=>`<div class="variant-row">${esc(v)}</div>`).join("")+`</div>`;
}

function priceBox(name){
  const p = priceFor(name);
  if(p) return `<div class="pricebox"><span class="price-label">Exact price in Pakistan — ${esc(p.name)}</span><span class="price-val">${esc(p.price)}</span><span class="price-note">Exact listed price for this pack, checked 28 Dec 2026. A different strength or pack size has a different price; no pharmacy may charge above the MRP printed on the pack.</span></div>`;
  return `<div class="pricebox"><span class="price-label">Price in Pakistan</span><span class="price-val">Ask your pharmacy</span><span class="price-note">We do not have a verified price for this one yet. The MRP printed on the pack is the maximum price a pharmacy may charge.</span></div>`;
}

const categories = ["All", ...new Set(MEDS.map(m => m[2]))];
const CHIP_COLORS=["#cfd9ee","#ffc4ba","#bcd6ff","#ffe08a","#c8ecd9","#e3d4ff","#ffd9ec"];
catsEl.innerHTML = categories.map((c,i) =>
  `<button data-cat="${c}" style="--p:${CHIP_COLORS[i%CHIP_COLORS.length]}" class="${c===activeCat?'active':''}">${c}</button>`).join("");
catsEl.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  activeCat = b.dataset.cat;
  catsEl.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === b));
  render();
});

function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

const CAT_COLORS={"Pain & Fever":"#d9534f","Antibiotic":"#3b7dd8","Stomach":"#e0a100","Allergy & Cold":"#7c5cd6","Breathing & Asthma":"#0e9f8a","Blood Pressure & Heart":"#d64570","Diabetes":"#2f9e44","Hormones":"#b5651d","Vitamins":"#e8590c","Skin":"#c2255c","Eye & Ear":"#1971c2","Nausea & Dizziness":"#6741d9"};

function pack3d(m){
  const c = CAT_COLORS[m[2]] || '#3b7dd8';
  const form = /Inhaler/.test(m[1]) ? 'INHALER' : /Cream|Ointment/.test(m[1]) ? 'CREAM' : /Drops|Spray/.test(m[1]) ? 'DROPS' : /Syrup|Suspension/.test(m[1]) ? 'SYRUP' : /Capsule/.test(m[1]) ? 'CAPSULES' : 'TABLETS';
  return `<div class="pack-scene" aria-hidden="true"><div class="pack3d" style="--c:${c}">
    <div class="pack-front"><div class="pack-band">${form}</div><div class="pack-name">${esc(m[0])}</div>
    <div class="pack-generic">${esc(m[1])}</div><div class="pack-cat">${esc(m[2])}</div>
    <div class="pack-cross">+</div></div>
    <div class="pack-side"><span>${esc(m[0])}</span></div>
    <div class="pack-top"></div>
  </div><div class="pack-shadow"></div></div>`;
}

function render(){
  const q = query.trim().toLowerCase();
  const list = MEDS.filter(m =>
    (activeCat === "All" || m[2] === activeCat) &&
    (!q || (m[0]+" "+m[1]+" "+m[2]+" "+m[3]+" "+m[4]).toLowerCase().includes(q))
  );
  const shown = (showAll || q || activeCat!=="All") ? list : list.slice(0,12);
  listCount.textContent = list.length ? (shown.length < list.length ? "Showing " + shown.length + " of " + list.length + " medicines" : list.length + (list.length===1 ? " medicine" : " medicines")) : "";
  emptyEl.hidden = list.length > 0;
  grid.innerHTML = shown.map(m => `<details class="card" style="--c:${CAT_COLORS[m[2]]||'#3b7dd8'}">
    <summary><i></i><span><b>${esc(m[0])}</b><small>${esc(m[1])} · ${esc(m[2])}</small><span class="price card-price">${esc(PRICES[m[0]]||"")}</span></span><em>+</em></summary>
    <div class="body">${pack3d(m)}
      ${priceBox(m[0])}${variantsBox(m[0])}
      <h2>Used for</h2><p>${esc(m[3])}</p>
      <h2>Common brand names</h2><p>${esc(m[4])}</p>
      <h2>Warning</h2><p class="warn">${esc(m[5])}</p>
      <h2>Prescription</h2><p>${m[6] ? "Take only on medical advice." : "Usually available without prescription."} Dosage depends on age, weight and the illness — always confirm yours with a doctor or pharmacist.</p>
      <button class="bigbtn" onclick="onlineSearch('${esc(m[1])}')">Read the official medicine label</button>
    </div></details>`).join("") + (shown.length < list.length ? `<button class="bigbtn" id="showAllBtn">Show all ${list.length} medicines</button>` : "");
  const sab = document.getElementById("showAllBtn");
  if (sab) sab.onclick = () => { showAll = true; render(); };
}
render();

const drawer = document.getElementById("drawer");
const drawerBody = document.getElementById("drawerBody");
function openMed(i){
  const m = MEDS[i];
  drawerBody.innerHTML = `
    <div class="card-top">
      <div class="avatar">${esc(m[0][0])}</div>
      <div><h3>${esc(m[0])}</h3><div class="generic">${esc(m[1])}</div></div>
    </div>
    <div class="tags"><span class="tag">${esc(m[2])}</span>
    <span class="tag ${m[6]?'rx':'otc'}">${m[6]?'Take only on medical advice':'Usually available without prescription'}</span></div>
    ${priceBox(m[0])}${variantsBox(m[0])}
    <div class="kv"><b>What it is used for</b>${esc(m[3])}</div>
    <div class="kv"><b>Common brand names</b>${esc(m[4])}</div>
    <div class="kv"><b>Important warnings</b>${esc(m[5])}</div>
    <div class="kv"><b>Dosage</b>How much and how often depends on age, weight and the illness. Always confirm your dose with a doctor or pharmacist — never decide it yourself.</div>
    <button class="bigbtn" onclick="onlineSearch('${esc(m[1])}');document.getElementById('drawer').hidden=true">Read the official medicine label</button>`;
  drawer.hidden = false;
}
/* cards ab expandable rows hain; purana drawer click handler hata diya (data-i nahi raha) */
document.getElementById("drawerClose").onclick = () => drawer.hidden = true;
drawer.addEventListener("click", e => { if (e.target === drawer) drawer.hidden = true; });

const input = document.getElementById("searchInput");
input.addEventListener("input", () => { query = input.value; render(); });

document.querySelectorAll(".quick button").forEach(b =>
  b.addEventListener("click", () => {
    input.value = b.dataset.q; query = b.dataset.q; render();
    onlineSearch(b.dataset.q);
  }));

document.getElementById("searchForm").addEventListener("submit", e => {
  e.preventDefault();
  query = input.value; render();
  if (input.value.trim()) onlineSearch(input.value.trim());
});

function cleanText(t, max=1400){
  t = String(t||"").replace(/\s+/g," ").trim();
  return t.length > max ? t.slice(0, max) + " …" : t;
}

async function onlineSearch(raw){
  const section = document.getElementById("onlineSection");
  const box = document.getElementById("onlineResults");
  const title = document.getElementById("onlineTitle");
  section.hidden = false;
  title.textContent = "Full information — " + raw;
  box.innerHTML = `<div class="loading">Searching the official medicine database…</div>`;

  const key = raw.trim().toLowerCase();
  const term = ALIAS[key] || raw.trim();
  const tries = [
    `openfda.generic_name:"${term}"`,
    `openfda.brand_name:"${term}"`,
    `openfda.generic_name:${term.split(" ")[0]}`,
    `openfda.brand_name:${term.split(" ")[0]}`
  ];
  let results = null;
  for (const t of tries){
    try{
      const url = "https://api.fda.gov/drug/label.json?limit=4&search=" + encodeURIComponent(t);
      const r = await fetch(url);
      if (!r.ok) continue;
      const j = await r.json();
      if (j.results && j.results.length){ results = j.results; break; }
    }catch(e){ /* try next */ }
  }
  if (!results){
    box.innerHTML = priceBox(raw) + variantsBox(raw) + `<div class="online-card"><h3>No official label found</h3>
      <p>We could not find an official label for “${esc(raw)}”. Try the generic name — for example <b>paracetamol</b> for Panadol, or <b>amoxicillin</b> for Augmentin. Some local brands are not in this database; check the common medicines list below or ask a pharmacist.</p></div>`;
    return;
  }
  const storeRe = /walmart|walgreens|cvs|target|rite aid|kroger|costco|amazon|dollar/i;
  results = results.slice().sort((a,b) =>
    (storeRe.test(((a.openfda||{}).manufacturer_name||[])[0]||"") ? 1 : 0) -
    (storeRe.test(((b.openfda||{}).manufacturer_name||[])[0]||"") ? 1 : 0));
  box.innerHTML = priceBox(raw) + variantsBox(raw) + results.map(r => {
    const o = r.openfda || {};
    const brand = (o.brand_name||[])[0] || raw;
    const generic = (o.generic_name||[])[0] || "";
    const maker = (o.manufacturer_name||[])[0] || "";
    const form = (o.dosage_form||[])[0] || "";
    const sec = (label, val) => val && val[0]
      ? `<details><summary>${label}</summary><p>${esc(cleanText(val[0]))}</p></details>` : "";
    return `<article class="online-card">
      <h3>${esc(brand)}</h3>
      <div class="generic">${esc(generic)}${form ? " • " + esc(form) : ""}</div>
      ${maker ? `<p class="maker">Manufacturer: ${esc(maker)}</p>` : ""}
      ${sec("What it is used for", r.indications_and_usage || r.purpose)}
      ${sec("Warnings & precautions", r.warnings || r.boxed_warning)}
      ${sec("Side effects", r.adverse_reactions)}
      ${sec("Who should not take it", r.contraindications)}
      ${sec("Interactions with other medicines", r.drug_interactions)}
      ${sec("How it is taken (official label)", r.dosage_and_administration)}
      ${sec("Pregnancy & breastfeeding", r.pregnancy || r.nursing_mothers)}
      ${sec("If too much is taken (overdose)", r.overdosage)}
    </article>`;
  }).join("") + `<p class="source">Source: official U.S. FDA medicine labels (openFDA). This information helps you understand a medicine — your treatment and dose must be decided by a doctor.</p>`;
}

const shareBtn=document.getElementById("shareBtn"); if(shareBtn) shareBtn.onclick = () => {
  const text = "MediScope — every medicine, explained clearly: " + location.href;
  window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
};


/* ---- Full Pakistan medicine database (DRAP PharmaPrice MRP list) ---- */
/* Lazy-loaded only when the user searches, so the home page stays fast. */
let DB = null, dbLoading = null, dbShown = 30, dbMatches = [], dbQuery = "";
const DB_COLORS = ["#d9534f","#3b7dd8","#e0a100","#7c5cd6","#0e9f8a","#d64570","#2f9e44","#b5651d"];
function loadDB(){
  if (DB) return Promise.resolve(DB);
  if (window.MEDS_DB){ DB = window.MEDS_DB; return Promise.resolve(DB); }
  if (!dbLoading) dbLoading = new Promise((resolve, reject) => {
    const sc = document.createElement("script");
    sc.src = "meds-db.js";
    sc.onload = () => { if (window.MEDS_DB){ DB = window.MEDS_DB; resolve(DB); } else { dbLoading = null; reject(new Error("db empty")); } };
    sc.onerror = () => { dbLoading = null; reject(new Error("db load failed")); };
    document.head.appendChild(sc);
  });
  return dbLoading;
}
function fmtRs(n){
  return "Rs " + Number(n).toLocaleString("en-PK", {minimumFractionDigits: 2, maximumFractionDigits: 2});
}
function dbPack3d(row){
  const brand = row[0], generic = row[1];
  let hash = 0; for (const ch of brand) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const c = DB_COLORS[hash % DB_COLORS.length];
  const text = (brand + " " + generic + " " + row[3]).toLowerCase();
  const form = /inhaler/.test(text) ? "INHALER" : /cream|ointment|gel/.test(text) ? "CREAM"
    : /drops|spray/.test(text) ? "DROPS" : /syrup|suspension|solution|liquid/.test(text) ? "SYRUP"
    : /capsule/.test(text) ? "CAPSULES" : /injection|vial|ampoule/.test(text) ? "INJECTION" : "TABLETS";
  const short = brand.length > 22 ? brand.slice(0, 22) + "…" : brand;
  return `<div class="pack-scene" aria-hidden="true"><div class="pack3d" style="--c:${c}">
    <div class="pack-front"><div class="pack-band">${form}</div><div class="pack-name">${esc(short)}</div>
    <div class="pack-generic">${esc(generic)}</div><div class="pack-cat">${esc(row[3])}</div>
    <div class="pack-cross">+</div></div>
    <div class="pack-side"><span>${esc(short)}</span></div>
    <div class="pack-top"></div>
  </div><div class="pack-shadow"></div></div>`;
}
function renderDB(){
  const section = document.getElementById("dbSection");
  const box = document.getElementById("dbResults");
  const count = document.getElementById("dbCount");
  const title = document.getElementById("dbTitle");
  if (!dbQuery || dbQuery.length < 3){ section.hidden = true; return; }
  section.hidden = false;
  title.textContent = "Pakistan medicine database — “" + dbQuery + "”";
  if (!dbMatches.length){
    count.textContent = "";
    box.innerHTML = `<div class="online-card"><h3>Not in the official price list</h3>
      <p>No pack matching “${esc(dbQuery)}” is in the DRAP PharmaPrice list (essential and low-priced medicines). Press Enter for the official medicine label, or check the spelling on the pack.</p></div>`;
    return;
  }
  const shown = dbMatches.slice(0, dbShown);
  count.textContent = dbMatches.length + (dbMatches.length === 1 ? " pack" : " packs") +
    " found — exact DRAP MRP price for every pack";
  box.innerHTML = shown.map(row => {
    let hash = 0; for (const ch of row[0]) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    const c = DB_COLORS[hash % DB_COLORS.length];
    return `<details class="card db-card" style="--c:${c}">
    <summary><i></i><span><b>${esc(row[0])}</b><small>${esc(row[1])} · ${esc(row[3])}</small><span class="price card-price">${fmtRs(row[4])} · DRAP MRP</span></span><em>+</em></summary>
    <div class="body">${dbPack3d(row)}
      <div class="pricebox"><span class="price-label">Exact price in Pakistan — DRAP MRP</span>
      <span class="price-val">${fmtRs(row[4])}</span>
      <span class="price-note">Official maximum retail price (MRP) from the DRAP PharmaPrice list for this exact pack. No pharmacy may charge above the MRP printed on the pack.</span></div>
      <h2>Generic name</h2><p>${esc(row[1] || "—")}</p>
      <h2>Pack size</h2><p>${esc(row[3] || "—")}</p>
      <h2>Manufacturer</h2><p>${esc(DB.makers[row[2]] || "—")}</p>
      <button class="bigbtn" onclick="onlineSearch('${esc(row[1].split(" ")[0] || row[0])}')">Read the official medicine label</button>
    </div></details>`;
  }).join("") + (dbMatches.length > dbShown
    ? `<button class="bigbtn" id="dbMoreBtn">Show more packs (${dbMatches.length - dbShown} remaining)</button>` : "");
  const more = document.getElementById("dbMoreBtn");
  if (more) more.onclick = () => { dbShown += 30; renderDB(); };
}
async function dbSearch(raw){
  if (raw.trim() === dbQuery && dbMatches.length) return;
  dbQuery = raw.trim();
  dbShown = 30;
  if (dbQuery.length < 3){ dbMatches = []; renderDB(); return; }
  const section = document.getElementById("dbSection");
  section.hidden = false;
  document.getElementById("dbTitle").textContent = "Pakistan medicine database — “" + dbQuery + "”";
  document.getElementById("dbCount").textContent = "Loading the full medicine database…";
  try {
    const db = await loadDB();
    const q = dbQuery.toLowerCase();
    const starts = [], contains = [];
    for (const row of db.rows){
      const brand = row[0].toLowerCase(), generic = row[1].toLowerCase();
      if (brand.startsWith(q) || generic.startsWith(q)) starts.push(row);
      else if (brand.includes(q) || generic.includes(q)) contains.push(row);
    }
    dbMatches = starts.concat(contains);
  } catch(e){ dbMatches = []; }
  renderDB();
}
let dbTimer = null;
input.addEventListener("input", () => {
  clearTimeout(dbTimer);
  dbTimer = setTimeout(() => dbSearch(input.value), 350);
});
document.getElementById("searchForm").addEventListener("submit", () => {
  if (input.value.trim()) dbSearch(input.value.trim());
});

/* Live suggestions: type -> results appear, tap one -> full info */
const suggestBox = document.getElementById("suggest");
let sugTimer = null;
async function showSuggest(){
  const q = input.value.trim().toLowerCase();
  if (q.length < 2){ suggestBox.hidden = true; return; }
  const items = [];
  for (const m of MEDS){
    if ((m[0]+" "+m[1]).toLowerCase().includes(q))
      items.push({name:m[0], sub:m[1]+" · "+m[2], price:PRICES[m[0]]||""});
    if (items.length >= 4) break;
  }
  try {
    const db = await loadDB();
    if (input.value.trim().toLowerCase() !== q) return;
    const seen = new Set(items.map(i=>i.name.toLowerCase()));
    for (const row of db.rows){
      if (items.length >= 9) break;
      const brand = row[0];
      if (seen.has(brand.toLowerCase())) continue;
      if (brand.toLowerCase().startsWith(q) || row[1].toLowerCase().startsWith(q)){
        seen.add(brand.toLowerCase());
        items.push({name:brand, sub:row[1]+" · "+row[3], price:fmtRs(row[4])+" · DRAP MRP"});
      }
    }
  } catch(e){}
  if (!items.length){ suggestBox.hidden = true; return; }
  suggestBox.innerHTML = items.map(i =>
    `<button type="button" class="sug-item" data-name="${esc(i.name)}"><span><b>${esc(i.name)}</b><small>${esc(i.sub)}</small></span><span class="sug-price">${esc(i.price)}</span></button>`).join("");
  suggestBox.hidden = false;
  suggestBox.querySelectorAll(".sug-item").forEach(b => b.onclick = () => pickMedicine(b.dataset.name));
}
async function pickMedicine(name){
  clearTimeout(dbTimer); clearTimeout(sugTimer);
  suggestBox.hidden = true;
  input.value = name; query = name; render();
  input.blur();
  await dbSearch(name);
  const first = document.querySelector("#dbResults details.db-card") || document.querySelector("#grid details.card");
  if (first){ first.open = true; first.scrollIntoView({behavior:"smooth", block:"start"}); }
  const med = MEDS.find(m => m[0].toLowerCase() === name.toLowerCase());
  onlineSearch(med ? med[1] : name);
}
input.addEventListener("input", () => { clearTimeout(sugTimer); sugTimer = setTimeout(showSuggest, 200); });
input.addEventListener("focus", showSuggest);
document.addEventListener("click", e => { if (!e.target.closest(".search-wrap")) suggestBox.hidden = true; });
