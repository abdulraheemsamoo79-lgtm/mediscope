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
function priceBox(name){
  const p = priceFor(name);
  if(p) return `<div class="pricebox"><span class="price-label">Exact price in Pakistan — ${esc(p.name)}</span><span class="price-val">${esc(p.price)}</span><span class="price-note">Exact listed price for this pack, checked 28 Dec 2026. A different strength or pack size has a different price; no pharmacy may charge above the MRP printed on the pack.</span></div>`;
  return `<div class="pricebox"><span class="price-label">Price in Pakistan</span><span class="price-val">Ask your pharmacy</span><span class="price-note">We do not have a verified price for this one yet. The MRP printed on the pack is the maximum price a pharmacy may charge.</span></div>`;
}

const categories = ["All", ...new Set(MEDS.map(m => m[2]))];
catsEl.innerHTML = categories.map(c =>
  `<button data-cat="${c}" class="${c===activeCat?'active':''}">${c}</button>`).join("");
catsEl.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  activeCat = b.dataset.cat;
  catsEl.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === b));
  render();
});

function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

function render(){
  const q = query.trim().toLowerCase();
  const list = MEDS.filter(m =>
    (activeCat === "All" || m[2] === activeCat) &&
    (!q || (m[0]+" "+m[1]+" "+m[3]+" "+m[4]).toLowerCase().includes(q))
  );
  listCount.textContent = list.length + " medicines" + (activeCat!=="All" ? " in " + activeCat : " — tap any card for full details");
  emptyEl.hidden = list.length > 0;
  grid.innerHTML = list.map(m => {
    const i = MEDS.indexOf(m);
    return `<article class="card" data-i="${i}" tabindex="0">
      <div class="card-top">
        <div class="avatar">${esc(m[0][0])}</div>
        <div><h3>${esc(m[0])}</h3><div class="generic">${esc(m[1])}</div></div>
      </div>
      <p>${esc(m[3])}</p>
      <div class="tags"><span class="tag">${esc(m[2])}</span>
      <span class="tag ${m[6]?'rx':'otc'}">${m[6]?'Prescription advised':'Usually no prescription'}</span></div>
      ${PRICES[m[0]]?`<div class="card-price">💰 ${esc(PRICES[m[0]])}</div>`:""}
      <div class="more">View details →</div>
    </article>`;
  }).join("");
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
    ${priceBox(m[0])}
    <div class="kv"><b>What it is used for</b>${esc(m[3])}</div>
    <div class="kv"><b>Common brand names</b>${esc(m[4])}</div>
    <div class="kv"><b>Important warnings</b>${esc(m[5])}</div>
    <div class="kv"><b>Dosage</b>How much and how often depends on age, weight and the illness. Always confirm your dose with a doctor or pharmacist — never decide it yourself.</div>
    <button class="bigbtn" onclick="onlineSearch('${esc(m[1])}');document.getElementById('drawer').hidden=true">Read the official medicine label</button>`;
  drawer.hidden = false;
}
grid.addEventListener("click", e => {
  const c = e.target.closest(".card"); if (c) openMed(+c.dataset.i);
});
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
  section.scrollIntoView({behavior:"smooth", block:"start"});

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
    box.innerHTML = priceBox(raw) + `<div class="online-card"><h3>No official label found</h3>
      <p>We could not find an official label for “${esc(raw)}”. Try the generic name — for example <b>paracetamol</b> for Panadol, or <b>amoxicillin</b> for Augmentin. Some local brands are not in this database; check the common medicines list below or ask a pharmacist.</p></div>`;
    return;
  }
  box.innerHTML = priceBox(raw) + results.map(r => {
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

