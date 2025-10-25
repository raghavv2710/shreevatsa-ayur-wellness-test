
import type { Product } from './types';

const productsData: Omit<Product, 'slug'>[] = [
  {
    id: 'prod_001',
    name: 'AB ADVANCE STOMACH KARE LIQUID',
    description: 'A complete Ayurvedic solution for digestive wellness, constipation relief, and natural detoxification.',
    price: 15.99,
    imageIds: ['stomach_kare_liquid_1', 'stomach_kare_liquid_2'],
    imageHints: ['herbal syrup', 'digestive wellness'],
    longDescription: "Rediscover digestive harmony with AB Advance Stomach Kare Liquid. This potent Ayurvedic tonic is expertly formulated with powerful herbs known for their laxative, hepatoprotective, and detoxifying properties. It's more than just a remedy; it's your daily partner for achieving holistic gut health, boosting your immunity, and purifying your system from the inside out. Say goodbye to chronic constipation, indigestion, and skin issues, and hello to a revitalized, healthier you.",
    additionalInfo: 'Natural Blood Purifier:Cleanses your system to promote clear, radiant skin and enhanced immunity.\nDigestive Reset:Alleviates chronic constipation, indigestion, and stomach discomfort by flushing out toxins (aama).\nGentle Relief:Softens stools to provide gentle and effective relief from the pain associated with piles, fissures, and fistulas.',
    benefitIcon: 'digestive health',
    usageDirections: 'Consult Physician:Consume as directed by your physician to align with your body\'s unique needs.\nStandard Dose:A typical starting point is 10-15ml with lukewarm water after meals.',
    suitability: 'Individuals seeking a natural solution for chronic constipation, indigestion, bloating, and related skin issues.'
  },
  {
    id: 'prod_002',
    name: 'GASTRO QR X PLUS LIQUID',
    description: 'A fast-acting 18-herb Ayurvedic blend for rapid relief from acid reflux, hyperacidity, and bloating.',
    price: 18.50,
    imageIds: ['gastro_qr_liquid_1', 'gastro_qr_liquid_2'],
    imageHints: ['herbal medicine', 'acid reflux relief'],
    longDescription: 'Find immediate comfort with Gastro QR X Plus Liquid, your go-to solution for digestive distress. This powerful formulation brings together 18 potent Ayurvedic herbs to quickly neutralize hyperacidity and calm acid reflux. It effectively tackles uncomfortable symptoms like sour belching, bloating, abdominal heaviness, and the burning sensation in your chest and stomach, restoring balance to your digestive system.',
    additionalInfo: 'Calms Acidity & Reflux:Quickly neutralizes stomach acid to reduce sour belching, heartburn, and discomfort.\nAlleviates Bloating:Eases the feeling of fullness and pressure in the abdomen.\nReduces Gastric Pain:Soothes pain in the chest, shoulders, and flanks associated with gastritis.',
    benefitIcon: 'digestive health',
    usageDirections: 'Measure Dose:Take 10-15ml.\nConsume:Drink with water after meals for immediate and lasting relief.\nConsult Physician:Or as directed by your physician.',
    suitability: 'Anyone experiencing hyperacidity, acid reflux, heartburn, bloating, and gastric discomfort.'
  },
  {
    id: 'prod_003',
    name: 'AB ADVANCE EYE CARE',
    description: 'A soothing Ayurvedic eye drop to relieve digital eye strain, irritation, and dryness naturally.',
    price: 9.99,
    imageIds: ['eye_care_drops_1', 'eye_care_drops_2'],
    imageHints: ['eye drops', 'natural eye care'],
    longDescription: 'In a world of screens and environmental stressors, give your eyes the care they deserve with AB Advance Eye Care. This natural Ayurvedic formula is a sanctuary for tired eyes. Crafted from time-tested herbs, it provides instant relief from irritation, redness, and dryness while strengthening your optic nerves. It\'s the perfect daily ritual for maintaining clear vision and pristine ocular hygiene.',
    additionalInfo: 'Strengthens Optic Nerves:Fortifies your eyes against damage from blue light and environmental pollutants.\nSoothes Irritation:Provides cooling relief from itching, watery discharge, and redness.\nRelieves Eye Strain:Reduces pain and headaches caused by high intraocular pressure.',
    benefitIcon: 'default',
    usageDirections: 'Instill Drops:Gently instill 1-2 drops in each eye.\nFrequency:Use twice daily, ideally in the morning and before bed.\nSpread Evenly:Blink a few times to allow the solution to spread.',
    suitability: 'People experiencing digital eye strain, dryness, redness, or general eye irritation from environmental factors.'
  },
  {
    id: 'prod_004',
    name: 'AB ADVANCE SF FAT BURN POWDER',
    description: 'A potent, all-natural Ayurvedic powder designed to melt stubborn belly fat and boost your metabolism.',
    price: 25.00,
    imageIds: ['fat_burn_powder_1', 'fat_burn_powder_2'],
    imageHints: ['slimming powder', 'weight loss'],
    longDescription: 'Ignite your weight loss journey with AB Advance SF Fat Burn Powder. This powerful, all-natural Ayurvedic blend is your secret weapon against stubborn belly fat. It works by stimulating your body\'s innate biological activities, enhancing digestion, and preventing new fat accumulation. By improving gastric function and boosting your metabolism, it not only helps you shed pounds but also keeps your mind and body active and energized.',
    additionalInfo: 'Targets Belly Fat:Specifically formulated to help melt away visceral fat for a slimmer waistline.\nBoosts Metabolism:Revs up your digestive fire to burn calories more efficiently.\nPrevents Fat Accumulation:Helps inhibit the storage of new fat cells.',
    benefitIcon: 'digestive health',
    usageDirections: 'Mix:Combine one scoop of powder with warm water.\nConsume:Drink on an empty stomach first thing in the morning.\nConsistency:Use daily to kickstart your metabolism.',
    suitability: 'Individuals looking to support their weight loss journey, boost metabolism, and reduce stubborn belly fat naturally.'
  },
  {
    id: 'prod_005',
    name: 'AB ADVANCE ANTI SMOKING + HERBAL TEA',
    description: 'A calming herbal tea blend that naturally reduces nicotine cravings and supports your journey to quit smoking.',
    price: 12.49,
    imageIds: ['anti_smoking_tea_1', 'anti_smoking_tea_2'],
    imageHints: ['herbal tea', 'quit smoking'],
    longDescription: 'Take control of your health with AB Advance Anti-Smoking Herbal Tea. This unique formulation, featuring powerful herbs like Triphala and Maricha, is designed to be your trusted companion on the path to a smoke-free life. It works by calming the mind, reducing the psychological urge to smoke, and cleansing the body of nicotine toxins—all without side effects. Reclaim your well-being, one soothing cup at a time.',
    additionalInfo: 'Reduces Cravings:Naturally diminishes the desire for cigarettes, gutka, and tobacco.\nStrengthens Willpower:Calms the nervous system to help you resist urges.\nNatural Detoxification:Helps cleanse the respiratory system and flush nicotine toxins.',
    benefitIcon: 'brain health',
    usageDirections: 'Prepare:Dip one tea bag in a cup of hot water when you feel the urge to smoke.\nSteep:Let it steep for 3-5 minutes.\nEnjoy:Use 2-3 times daily or as needed for calming relief.',
    suitability: 'Anyone looking for a natural, supportive aid to help them quit smoking and detoxify from nicotine.'
  },
  {
    id: 'prod_006',
    name: 'AB ADVANCE ORTHO KARE POWDER & ORTHO KARE TABLET',
    description: 'A powerful Ayurvedic duo for comprehensive relief from joint pain, swelling, and muscle stiffness.',
    price: 28.99,
    imageIds: ['ortho_kare_1', 'ortho_kare_2'],
    imageHints: ['joint pain relief', 'ayurvedic remedy'],
    longDescription: 'Move freely and live pain-free with the AB Advance Ortho Kare Combo. This super-effective two-part Ayurvedic treatment, featuring a powder and tablet, combines over 10 powerful herbs like Nirgundi and Raasna to tackle joint and muscle pain at its source. It reduces inflammation, alleviates swelling, and lubricates the joints to restore mobility. It is the ultimate solution for managing all types of Vata-related disorders (Vatavyadhis).',
    additionalInfo: 'Reduces Pain & Inflammation:Quickly alleviates swelling and pain in major and minor joints.\nImproves Mobility:Reduces dryness and stiffness to help you move with ease.\nBalances Vata Dosha:Addresses the root cause of joint issues by pacifying excess Vata.',
    benefitIcon: 'joint health',
    usageDirections: 'Combine:Mix one tablet and one scoop of powder with warm water.\nConsume:Take twice daily after meals.\nConsistency:Use regularly for comprehensive and lasting joint support.',
    suitability: 'Those suffering from joint pain, arthritis, muscle stiffness, swelling, and other Vata-related mobility issues.'
  },
  {
    id: 'prod_007',
    name: 'AB ADVANCE PILES KARE X PLUS CAPSULE & PILES KARE POWDER',
    description: 'An advanced Ayurvedic two-part formula for fast, effective, and lasting relief from piles, fissures, and fistulas.',
    price: 22.75,
    imageIds: ['piles_kare_1', 'piles_kare_2'],
    imageHints: ['piles treatment', 'hemorrhoid relief'],
    longDescription: 'Experience gentle and effective relief with the AB Advance Piles Kare X Plus Combo. This advanced two-part formula, featuring a capsule and powder, is made with potent herbs like Haritaki and Surana to cure piles and related conditions. It addresses the root cause by regulating bowel movements and softening stools, while also providing immediate relief from bleeding, itching, and pain during defecation.',
    additionalInfo: 'Soothes Pain & Itching:Provides immediate relief from the burning sensation and itching in the anal region.\nStops Bleeding:Improves blood circulation and helps stop bleeding associated with hemorrhoids.\nPromotes Healing:Softens hard stools, allowing fissures and wounds to heal naturally.',
    benefitIcon: 'digestive health',
    usageDirections: 'Combine:Take one capsule and one scoop of powder.\nConsume:Use with warm water twice a day.\nFor Best Results:Consistency is key to long-term relief and healing.',
    suitability: 'Individuals seeking a natural and effective solution for the discomfort, pain, and bleeding associated with piles, fissures, and fistulas.'
  },
  {
    id: 'prod_008',
    name: 'AB ADVANCE SHWAS KARE LIQUID',
    description: 'A revitalizing Ayurvedic respiratory tonic to help you breathe freely and combat cold, cough, and congestion.',
    price: 19.50,
    imageIds: ['shwas_kare_liquid_1', 'shwas_kare_liquid_2'],
    imageHints: ['respiratory syrup', 'cough relief'],
    longDescription: 'Breathe freely and deeply with AB Advance Shwas Kare Liquid. This advanced respiratory tonic is formulated with powerful herbs like Tulasi, Ashwagandha, and Vasa to support and revitalize your entire respiratory system. Whether you are dealing with chronic breathing difficulties or an acute cold and cough, this liquid helps decrease inflammation, relax lung muscles, and reduce mucus formation for clear, effortless breathing.',
    additionalInfo: 'Eases Breathing:Reduces inflammation in the airways for easy airflow.\nRelaxes Lung Muscles:Helps to calm bronchial muscles, making breathing easier.\nReduces Congestion:Decreases mucus formation to relieve breathlessness and chest tightness.',
    benefitIcon: 'default',
    usageDirections: 'Measure Dose:Take 10-15ml twice a day.\nFrequency:Use regularly to maintain clear and healthy lungs.\nConsult Physician:Or as directed by your physician.',
    suitability: 'Anyone dealing with respiratory issues like cough, cold, congestion, or chronic breathing difficulties.'
  },
  {
    id: 'prod_009',
    name: 'AB ADVANCE STOMACH KARE DS LIQUID',
    description: 'A double-strength Ayurvedic blend for a deep digestive cleanse and total body detoxification.',
    price: 16.50,
    imageIds: ['stomach_kare_ds_liquid_1', 'stomach_kare_ds_liquid_2'],
    imageHints: ['digestive tonic', 'detox blend'],
    longDescription: 'Experience the ultimate internal cleanse with AB Advance Stomach Kare DS (Double Strength) Liquid. This powerful blend of Ayurvedic herbs, including Aragvadha and Yashtimadhu, is carefully crafted to aid the healthy functioning of your digestive system. It works as a natural purgative to remove accumulated toxins and waste, leading to healthier digestion, purified blood, and visibly glowing skin by pacifying Pitta dosha.',
    additionalInfo: 'Deep Detoxification:Flushes toxins from the body through natural purgation.\nPromotes Glowing Skin:Purifies the blood to reveal a healthier, more radiant complexion.\nRelieves Digestive Issues:Effectively relieves constipation, bloating, and indigestion.',
    benefitIcon: 'digestive health',
    usageDirections: 'Strict Guidance:Due to its potent formula, it is essential to consume this liquid exactly as directed by your physician.\nPurpose:For a safe and effective detoxification.',
    suitability: 'Those looking for a powerful, periodic digestive cleanse under the guidance of a healthcare professional.'
  },
  {
    id: 'prod_010',
    name: 'AB ADVANCE R-MEHA POWDER & R-MEHA LIQUID',
    description: 'A comprehensive Ayurvedic system to naturally manage blood sugar levels and boost overall metabolic health.',
    price: 32.00,
    imageIds: ['r_meha_1', 'r_meha_2'],
    imageHints: ['diabetes care', 'blood sugar'],
    longDescription: 'Take control of your metabolic health with the AB Advance R-Meha combo. This two-part system, featuring a powder and liquid, is prepared with powerful herbs like Madhu Nashini (Gymnema), Jambu, and Bilva to naturally improve carbohydrate metabolism and regulate blood sugar levels. It effectively combats common symptoms like frequent urination, burning sensations in the feet, and general weakness, boosting your overall vitality.',
    additionalInfo: 'Regulates Blood Sugar:Helps normalize insulin resistance and improve glucose management.\nEnhances Metabolism:Improves digestion to ensure carbohydrates are processed efficiently.\nSupports Overall Health:Promotes endocrine and heart health while combating weakness.',
    benefitIcon: 'heart',
    usageDirections: 'Physician-Led:Follow the directions provided by your physician.\nPurpose:For optimal blood sugar management and safe integration into your daily routine.',
    suitability: 'Individuals seeking a natural, holistic approach to managing blood sugar levels and improving metabolic health.'
  },
  {
    id: 'prod_011',
    name: 'AB ADVANCE GUTS KARE & CLEAR LIQUID',
    description: 'A gentle yet effective Ayurvedic digestive cleanse to detoxify your gut and boost your immunity.',
    price: 21.00,
    imageIds: ['guts_kare_clear_liquid_1', 'guts_kare_clear_liquid_2'],
    imageHints: ['detox drink', 'gut health'],
    longDescription: 'Revitalize your body from the core with Guts Kare & Clear Liquid. This all-natural Ayurvedic formulation is designed to provide a gentle but thorough digestive cleanse, flushing out accumulated waste and toxins. Featuring the goodness of Triphala, it improves digestion, boosts metabolism, and acts as a natural blood purifier. The result is a stronger immune system, complete nutrition absorption, and a healthier, more balanced gut.',
    additionalInfo: 'Complete Gut Cleanse:Pushes toxins out of the gut through gentle purgation.\nRelieves Bloating & Gas:Effectively tackles bloating, gas, and constipation for immediate comfort.\nBoosts Immunity:Improves gut health, which is central to a strong immune system.',
    benefitIcon: 'digestive health',
    usageDirections: 'Nightly Ritual:Drink 60ml before bedtime.\nFollow Up:Chase with a glass of warm water.\nPurpose:For a gentle, effective overnight cleanse.',
    suitability: 'Anyone wanting to perform a gentle digestive cleanse to improve gut health, boost immunity, and relieve bloating.'
  },
  {
    id: 'prod_012',
    name: 'AB ADVANCE SKIN KARE POWDER',
    description: 'A holistic Ayurvedic skin purification formula that restores natural glow and combats chronic skin conditions from within.',
    price: 20.75,
    imageIds: ['skin_kare_powder_1', 'skin_kare_powder_2'],
    imageHints: ['skin care powder', 'ayurvedic detox'],
    longDescription: 'Reveal your skin’s true radiance with AB Advance Skin Kare Powder — a powerful Ayurvedic blend crafted to purify the blood, balance Pitta dosha, and correct digestive imbalances that often manifest as skin issues. This formulation works from the inside out, helping to reduce psoriasis lesions, control oiliness, and soothe dryness and irritation. By harmonizing internal metabolism and improving skin health naturally, it supports clear, balanced, and glowing skin.',
    additionalInfo: 'Reduces Psoriasis & Dryness:Helps minimize lesions and dryness while balancing excess Pitta.\nImproves Skin Health:Detoxifies from within to reduce oiliness and restore natural glow.\nRelieves Itching & Acne:Soothes irritated, itchy skin and combats acne linked to hormonal imbalance.',
    benefitIcon: 'skin health',
    usageDirections: 'Mix:Combine one scoop of powder with lukewarm water or milk.\nConsume:Take once or twice daily after meals.\nConsult Physician:Or as directed by your healthcare provider.',
    suitability: 'Ideal for individuals suffering from psoriasis, acne, or skin imbalances caused by excess Pitta and hormonal irregularities.'
  }  
];

function createSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // remove special characters
    .trim()
    .replace(/\s+/g, '-') // replace spaces with hyphens
    .replace(/-+/g, '-');
}

export const products: Product[] = productsData.map(product => ({
  ...product,
  slug: createSlug(product.name),
}));
