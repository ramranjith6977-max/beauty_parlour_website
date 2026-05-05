let selectedPayMethod = null;
let selectedPrice = 0;

// Inspection Process Data Directory
const processData = {
    'Wax & Glow Package Steps': `
        <img src="./assests/bodyandmaintain.png" alt="Wax & Glow Package" class="inspect-image">
        <h3>Wax & Glow Package</h3>
        <p><b>Duration:</b> 2 hours 30 minutes</p>
        <p><b>What's Included:</b> Full arms & underarms (Chocolate roll-on wax), full legs (Chocolate roll-on wax), Korean Glass hydration facial, and facial hair threading.</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Sanitization & Prep:</b> Sanitize treatment space and set up sterile equipment.</p>
        <p>2. <b>Waxing Procedure:</b> Treat arms, legs, and underarms using the roll-on technique.</p>
        <p>3. <b>Threading:</b> Eyebrow and upper lip threading with fresh thread.</p>
        <p>4. <b>Cleansing:</b> Clean the face to remove residual dust.</p>
        <p>5. <b>Hydration Mask:</b> Apply a hydrating peel-off mask for 15-20 minutes.</p>
    `,
    'Monthly Maintenance Steps': `
        <img src="./assests/monthlyplanner.png" alt="Maintenance Package" class="inspect-image">
        <h3>Monthly Maintenance Package</h3>
        <p><b>Duration:</b> 2 hours 10 minutes</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Prep:</b> Prepare single-use wax equipment.</p>
        <p>2. <b>Roll-on Waxing:</b> Gentle hair removal with single-use cartridges.</p>
        <p>3. <b>Cleanup:</b> Clear deep-rooted impurities and perform detan.</p>
        <p>4. <b>Finishing Touch:</b> Polish the nails with premium tools.</p>
    `,
    'Roll-On Waxing Steps': `
        <img src="./assests/rollon_wax.png" alt="Waxing Service" class="inspect-image">
        <h3>Roll-on Waxing</h3>
        <p><b>Price:</b> Starts at ₹1,099</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Preparation:</b> Apply pre-wax lotion to remove oils and sweat.</p>
        <p>2. <b>Heating:</b> Heat cartridge for 15 minutes to smooth consistency.</p>
        <p>3. <b>Application:</b> Roll on skin at a 45° angle in the direction of hair growth.</p>
        <p>4. <b>Stripping:</b> Press strip and pull off rapidly in the opposite direction.</p>
        <p>5. <b>Soothing:</b> Clean with soothing gel or oil.</p>
    `,
    'Spatula Waxing Steps': `
        <img src="./assests/spawax.png" alt="Spatula Waxing" class="inspect-image">
        <h3>Spatula Waxing</h3>
        <p><b>Price:</b> Starts at ₹799</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p><b>Step 1: Pre-Wax Preparation & Sanitization</b></p>
        <p style="margin-left: 10px;">• <i>Space Setup</i>: Disposable sheets are set up and equipment is sanitized.</p>
        <p style="margin-left: 10px;">• <i>Skin Cleansing</i>: Target areas are wiped with pre-wax lotion to remove oils and dirt.</p>
        <p style="margin-left: 10px;">• <i>Talcum Powder</i>: A light layer is applied to keep skin dry and protect it.</p>
        <p><b>Step 2: Heating the Wax</b></p>
        <p style="margin-left: 10px;">• <i>Selection</i>: RICA or Honey wax depending on skin type.</p>
        <p style="margin-left: 10px;">• <i>Warming</i>: Heated to a smooth, honey-like consistency.</p>
        <p><b>Step 3: Hygienic Application</b></p>
        <p style="margin-left: 10px;">• <i>Fresh Spatula</i>: A fresh, disposable spatula is used per dip to eliminate bacterial infection risk.</p>
        <p style="margin-left: 10px;">• <i>Application</i>: Spread in the direction of hair growth in a thin, even layer.</p>
        <p><b>Step 4: Removal of Hair</b></p>
        <p style="margin-left: 10px;">• <i>Strip Application</i>: Placed and rubbed firmly with the palm.</p>
        <p style="margin-left: 10px;">• <i>Pulling</i>: Skin is held taut and the strip is pulled rapidly in the opposite direction.</p>
        <p><b>Step 5: Post-Wax Care</b></p>
        <p style="margin-left: 10px;">• <i>Soothing</i>: Wiped with post-wax oil or cooling gel and discarded properly.</p>
    `,
    'RICA Brazilian Stripless Bikini Waxing Steps': `
        <img src="./assests/bigini_wax.png" alt="Bikini Waxing" class="inspect-image">
        <h3>RICA Brazilian Stripless Bikini Waxing</h3>
        <p><b>Price:</b> ₹1,399</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Set-up:</b> Maintain maximum privacy with disposable sheets.</p>
        <p>2. <b>Prep:</b> Protect skin with specialized pre-wax powder.</p>
        <p>3. <b>Application:</b> Apply heated stripless wax with a clean wooden spatula.</p>
        <p>4. <b>Removal:</b> Peel off after hardening without using strips.</p>
        <p>5. <b>Cleansing:</b> Remove residue and condition the skin.</p>
    `,
    'Korean Glass Hydration Facial Steps': `
        <img src="./assests/korean_glassskin.png" alt="Korean Facial" class="inspect-image">
        <h3>Korean Glass Hydration Facial</h3>
        <p><b>Price:</b> ₹1,749 | <b>Duration:</b> 1 hr 20 mins</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing & Toning:</b> Use a gentle cleanser for impurities.</p>
        <p>2. <b>Exfoliation:</b> Mild scrub to remove dead cells.</p>
        <p>3. <b>Serum Infusion:</b> Active peptides massaged via micro-roller.</p>
        <p>4. <b>Mask Application:</b> Apply Korean-formula hydration mask.</p>
        <p>5. <b>Finishing Touch:</b> Seal in moisture with sunscreen.</p>
    `,
    'Ashwagandha Tan Removal Facial Steps': `
        <img src="./assests/tan_removal.png" alt="Ashwagandha Facial" class="inspect-image">
        <h3>Ashwagandha Tan Removal Facial</h3>
        <p><b>Price:</b> ₹1,399 | <b>Duration:</b> 1 hr 20 mins</p>
        <p><b>Suitable for:</b> Normal to oily skin</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> Uses Ashwagandha-infused cleanser in upward strokes.</p>
        <p>2. <b>Exfoliation:</b> A gentle brightening scrub buffs away dead skin cells.</p>
        <p>3. <b>Toning:</b> Soothing tonic restores pH balance.</p>
        <p>4. <b>Massage:</b> Massage cream for 10-15 mins using lymphatic strokes.</p>
        <p>5. <b>Pack Application:</b> Ashwagandha de-tan pack applied evenly for 15-20 mins.</p>
        <p>6. <b>Sun Protection:</b> Concludes with a generous layer of SPF.</p>
    `,
    'O3+ Shine & Glow Facial Steps': `
        <img src="./assests/shine_glow.png" alt="O3+ Shine Glow Facial" class="inspect-image">
        <h3>O3+ Shine & Glow Facial</h3>
        <p><b>Price:</b> ₹1,799 | <b>Duration:</b> 1 hr 20 mins</p>
        <p><b>Suitable for:</b> Normal to oily skin</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> Milk cleanser massaged on face and neck for 2-3 minutes.</p>
        <p>2. <b>Exfoliation:</b> Clarifying scrub removes the dead-skin layer and unclogs pores.</p>
        <p>3. <b>Toning & Serum:</b> Glow serum applied and tapped into the skin for deep absorption.</p>
        <p>4. <b>Massage:</b> O3+ brightening massage cream massaged upwards for 10 minutes.</p>
        <p>5. <b>Peel-off Mask:</b> Applied to lock in nutrients and left on for 15 minutes.</p>
        <p>6. <b>Finishing Touch:</b> O3+ moisturizer and sunscreen application.</p>
    `,
    'O3+ Feel Youthful Facial Steps': `
        <img src="./assests/skin_glow2.png" alt="O3+ Youthful Facial" class="inspect-image">
        <h3>O3+ Feel Youthful Facial</h3>
        <p><b>Price:</b> ₹1,699 | <b>Duration:</b> 1 hr 20 mins</p>
        <p><b>Suitable for:</b> All skin types</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> O3+ anti-ageing cleanser massaged to gently clean the skin.</p>
        <p>2. <b>Exfoliation:</b> Micro-exfoliant scrub removes dead skin cells.</p>
        <p>3. <b>Massage:</b> Firming cream massaged for 15 minutes using lifting strokes.</p>
        <p>4. <b>Mask Application:</b> Anti-ageing, firming peel-off mask applied and removed after 15 minutes.</p>
        <p>5. <b>Moisturizing:</b> Sealed with an anti-ageing Timeless moisturizer and sunscreen.</p>
    `,
    'Kumkumadi Ubtan Hydration Facial Steps': `
        <img src="./assests/hydration_facial.png" alt="Kumkumadi Facial" class="inspect-image">
        <h3>Kumkumadi Ubtan Hydration Facial</h3>
        <p><b>Price:</b> ₹1,299 | <b>Duration:</b> 1 hr 20 mins</p>
        <p><b>Suitable for:</b> Normal to dry skin</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> Hydrating cleanser containing Aloe vera removes impurities.</p>
        <p>2. <b>Exfoliating Scrub:</b> Applied with gentle circular motions for 3 minutes.</p>
        <p>3. <b>Massage:</b> Kumkumadi oil or rich Vitamin E cream massaged for 10-15 minutes.</p>
        <p>4. <b>Calming Mask:</b> Applied for 15-20 minutes and rinsed thoroughly.</p>
        <p>5. <b>Sun Protection:</b> Lightweight botanical moisturizer and sunscreen.</p>
    `,
    'Firming Wine Glow Facial Steps': `
        <img src="./assests/wine_glow.png" alt="Wine Glow Facial" class="inspect-image">
        <h3>Firming Wine Glow Facial</h3>
        <p><b>Price:</b> ₹1,349 | <b>Duration:</b> 1 hr 15 mins</p>
        <p><b>Suitable for:</b> Normal to dry skin</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> Antioxidant-rich, wine-extract cleanser purifies the skin.</p>
        <p>2. <b>Exfoliation:</b> Gentle firming walnut/wine-derived scrub buffs the skin.</p>
        <p>3. <b>Toning:</b> Botanical toner sprayed or applied to balance moisture levels.</p>
        <p>4. <b>Massage:</b> Wine glow massage cream applied for 15 minutes to increase elasticity.</p>
        <p>5. <b>Face Pack:</b> Firming peel-off mask enriched with grape extracts left for 15 minutes.</p>
        <p>6. <b>Sun Protection:</b> Light moisturizer and sunscreen applied.</p>
    `,
    'Sara Lightening Glow Facial Steps': `
        <img src="./assests/lighting_glow.png" alt="Sara Facial" class="inspect-image">
        <h3>Sara Lightening Glow Facial</h3>
        <p><b>Price:</b> ₹1,199 | <b>Duration:</b> 1 hr 20 mins</p>
        <p><b>Suitable for:</b> Combination skin</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> Brightening, fruit-based cleanser removes surface dirt and oil.</p>
        <p>2. <b>Exfoliation:</b> Micro-beaded face scrub clears pores and blackheads.</p>
        <p>3. <b>Toning:</b> Soothing toner applied to prepare the skin.</p>
        <p>4. <b>Massage:</b> Moisturizing cream massaged for 10-15 minutes.</p>
        <p>5. <b>Face Pack:</b> Vitamin-C-enriched face mask applied for 15 minutes.</p>
        <p>6. <b>Sun Protection:</b> Sealed with moisturizer and SPF.</p>
    `,
    'Power Glow Cleanup Steps': `
        <img src="./assests/power_glow1.png" alt="Power Glow Cleanup" class="inspect-image">
        <h3>Power Glow Cleanup</h3>
        <p><b>Price:</b> ₹699 | <b>Duration:</b> 50 mins</p>
        <p><b>Suitable for:</b> All skin types</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> Removes surface-level dirt, sweat, and makeup.</p>
        <p>2. <b>Exfoliation:</b> Gentle face scrub removes dead skin cells.</p>
        <p>3. <b>Steaming & Extraction:</b> Hot towel softens skin, followed by extraction of blackheads.</p>
        <p>4. <b>Mask Application:</b> Revitalizing face mask applied for 10-15 minutes.</p>
        <p>5. <b>Toning & Moisturizing:</b> Restores pH balance and adds sun protection.</p>
    `,
    'Sara Fruit CleanupSteps': `
        <img src="./assests/fruit_facial.png" alt="Sara Fruit Cleanup" class="inspect-image">
        <h3>Sara Fruit Cleanup</h3>
        <p><b>Price:</b> ₹799 | <b>Duration:</b> 45 mins</p>
        <p><b>Suitable for:</b> All skin types</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> Orange-extract cleanser gently massaged to remove impurities.</p>
        <p>2. <b>Exfoliation:</b> Orange face scrub buffs away dead cells.</p>
        <p>3. <b>Bonus Facial Massage:</b> Citrus-based cream applied for 10 minutes to boost circulation.</p>
        <p>4. <b>Rejuvenating Face Pack:</b> Orange or vitamin-rich fruit pack applied to refine pores.</p>
        <p>5. <b>Finishing Touch:</b> Application of moisturizer and sunscreen.</p>
    `,
    'Pinacolada Cleanup Steps': `
        <img src="./assests/pinacolada_glow.png" alt="Pinacolada Cleanup" class="inspect-image">
        <h3>Pinacolada Cleanup</h3>
        <p><b>Price:</b> ₹859 | <b>Duration:</b> 45 mins</p>
        <p><b>Suitable for:</b> All skin types</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> Botanical cleanser is used to clean the face.</p>
        <p>2. <b>Exfoliation:</b> Gentle, fruit-based scrub is massaged across the face.</p>
        <p>3. <b>Massage:</b> Pinacolada cream massaged into the skin for 10 minutes.</p>
        <p>4. <b>Pack & Hydrate:</b> Pineapple and coconut oil-infused mask is applied and wiped clean.</p>
        <p>5. <b>Sun Protection:</b> Skin is sealed with a soothing cream and sunscreen.</p>
    `,
    'Anti-Tan Cleanup Steps': `
        <img src="./assests/tan_removal.png" alt="Anti-Tan Cleanup" class="inspect-image">
        <h3>Anti-Tan Cleanup</h3>
        <p><b>Price:</b> ₹999 | <b>Duration:</b> 45 mins</p>
        <p><b>Suitable for:</b> Normal to oily skin</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Cleansing:</b> Deep-cleansing de-tan wash or foam is massaged in.</p>
        <p>2. <b>Exfoliation:</b> Anti-tan scrub with gentle micro-exfoliators removes sun-damaged cells.</p>
        <p>3. <b>Steaming / Hot Towel:</b> Warm towel is applied to open the pores.</p>
        <p>4. <b>Mask Application:</b> De-tan mask applied evenly for 10-15 minutes.</p>
        <p>5. <b>Toning & Moisture:</b> Toner and SPF protective moisturizer applied.</p>
    `,
    'Basic Nail Care Steps': `
        <img src="./assests/nail_pedicure.png" alt="Basic Nail Care" class="inspect-image">
        <h3>Basic Nail Care</h3>
        <p><b>Price:</b> ₹249 | <b>Duration:</b> 15 mins</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Nail Shaping:</b> Clipping and filing to your preferred shape and length.</p>
        <p>2. <b>Buffing:</b> Surface buffed gently to smooth out ridges.</p>
        <p>3. <b>Polish Application:</b> Base coat, two coats of nail paint, and clear top coat.</p>
    `,
    'Chocolate & Vanilla Pedicure Steps': `
        <img src="./assests/vanila_pedicure.png" alt="Chocolate Pedicure" class="inspect-image">
        <h3>Chocolate & Vanilla Pedicure</h3>
        <p><b>Price:</b> Starts at ₹1,059 | <b>Duration:</b> 1 hr 15 mins</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Foot Soak:</b> Soaked in warm water basin mixed with aromatic salts.</p>
        <p>2. <b>Nail Grooming:</b> Toenails clipped, filed, and cuticles treated.</p>
        <p>3. <b>Exfoliation:</b> Vanilla and walnut-infused scrub massaged onto feet and heels.</p>
        <p>4. <b>Callus Reduction:</b> Pumice stone or metal rasp used to remove rough skin.</p>
        <p>5. <b>Moisturizing Massage:</b> Massaged with rich chocolate and vanilla-infused cream.</p>
        <p>6. <b>Polish Application:</b> Base coat, choice of nail paint, and protective top coat.</p>
    `,
    'Candle Spa Manicure Steps': `
        <img src="./assests/candle_spa_menicure.png" alt="Candle Manicure" class="inspect-image">
        <h3>Candle Spa Manicure</h3>
        <p><b>Price:</b> ₹1,149 | <b>Duration:</b> 60 mins</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Hand Soak:</b> Soaked in a bowl infused with Himalayan salt and peppermint oil.</p>
        <p>2. <b>Nail Grooming:</b> Nails clipped, filed, and cuticles gently pushed back.</p>
        <p>3. <b>Exfoliation:</b> Hydrating scrub massaged over the hands and forearms.</p>
        <p>4. <b>Moisturizing Massage:</b> Deep-tissue massage using rich candle wax or oil.</p>
        <p>5. <b>Polish Application:</b> Base coat, preferred nail paint, and top coat.</p>
    `,
    'Candle Spa Pedicure Steps': `
        <img src="./assests/candle_spa_pedicure.png" alt="Candle Spa Pedicure" class="inspect-image">
        <h3>Candle Spa Pedicure</h3>
        <p><b>Price:</b> Starts at ₹1,349 | <b>Duration:</b> 1 hr 20 mins</p>
        <br>
        <b>Step-by-Step Execution:</b>
        <p>1. <b>Foot Soak:</b> Soaked in a basin mixed with Himalayan salt and peppermint oil.</p>
        <p>2. <b>Nail Grooming:</b> Toenails clipped and cuticles tended to.</p>
        <p>3. <b>Exfoliation & Scrubbing:</b> Walnut-based foot scrub buffs the heels and soles.</p>
        <p>4. <b>Massages:</b> 15-minute foot and calf massage, plus a 10-minute shoulder and palm massage.</p>
        <p>5. <b>Polish Application:</b> Base coat, choice of nail paint, and top coat.</p>
    `
};

function selectService(serviceName, price) {
    document.getElementById('service').value = serviceName;
    selectedPrice = price;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

function openInspectionPanel(stepKey) {
    const modal = document.getElementById('inspectionModal');
    const content = document.getElementById('inspectContent');
    
    // Check if the exact key exists, otherwise format it
    if (processData[stepKey]) {
        content.innerHTML = processData[stepKey];
    } else if (processData[stepKey + 'Steps']) {
        content.innerHTML = processData[stepKey + 'Steps'];
    } else {
        content.innerHTML = `<p>No inspection data found for this item.</p>`;
    }

    modal.style.display = 'flex';
}

function closeInspectionPanel() {
    const modal = document.getElementById('inspectionModal');
    modal.style.display = 'none';
}

function proceedToPayment(event) {
    event.preventDefault();
    const serviceName = document.getElementById('service').value;
    
    if (!serviceName) {
        alert("Please select a service from the menu above first.");
        return;
    }

    document.getElementById('bookingForm').style.display = 'none';
    document.getElementById('paymentSelectionArea').style.display = 'flex';

    const payableAmount = document.getElementById('payableAmount');
    if (payableAmount) {
        payableAmount.innerText = '₹' + selectedPrice.toLocaleString('en-IN');
    }
}

function goBackToForm() {
    document.getElementById('bookingForm').style.display = 'flex';
    document.getElementById('paymentSelectionArea').style.display = 'none';
}

function selectPayOption(method) {
    document.querySelectorAll('.pay-option').forEach(opt => opt.classList.remove('active'));
    
    document.getElementById('submitBtn').disabled = false;
    const formArea = document.getElementById('paymentFormArea');
    const upiForm = document.getElementById('upiForm');
    
    formArea.style.display = 'block';
    selectedPayMethod = method;

    if (method === 'upi') {
        document.getElementById('optUpi').classList.add('active');
        upiForm.style.display = 'flex';
    }
}

function handleBooking(event) {
    event.preventDefault(); 
    const selectElement = document.getElementById('service');
    
    if (selectElement.value) {
        const modal = document.getElementById('confirmationModal');
        modal.style.display = 'flex';

        document.getElementById('bookingForm').reset();
        document.getElementById('service').value = '';
        document.getElementById('paymentFormArea').style.display = 'none';
        document.getElementById('paymentSelectionArea').style.display = 'none';
        document.getElementById('bookingForm').style.display = 'flex';

        document.querySelectorAll('.pay-option').forEach(opt => opt.classList.remove('active'));
        document.getElementById('submitBtn').disabled = true;
        selectedPayMethod = null;
        selectedPrice = 0;
    }
}

function closeModal() {
    const modal = document.getElementById('confirmationModal');
    modal.style.display = 'none';
}