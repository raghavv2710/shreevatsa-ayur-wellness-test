
import type { Product } from './types';

const productsData: Omit<Product, 'slug'>[] = [
  {
    id: 'prod_001',
    name: 'AB ADVANCE STOMACH KARE LIQUID',
    description: 'A complete Ayurvedic solution for digestive wellness, constipation relief, and natural detoxification.',
    price: 15.99,
    imageIds: ['stomach_kare_liquid_1', 'stomach_kare_liquid_2', 'stomach_kare_liquid_3'],
    imageHints: ['herbal syrup', 'digestive wellness', 'ayurvedic medicine'],
    longDescription: "Rediscover digestive harmony with AB Advance Stomach Kare Liquid. This potent Ayurvedic tonic is expertly formulated with powerful herbs known for their laxative, hepatoprotective, and detoxifying properties. It's more than just a remedy; it's your daily partner for achieving holistic gut health, boosting your immunity, and purifying your system from the inside out. Say goodbye to chronic constipation, indigestion, and skin issues, and hello to a revitalized, healthier you.",
    additionalInfo: 'Experience the ancient wisdom of Ayurveda with these transformative benefits:\n* Natural Blood Purifier: Cleanses your system to promote clear, radiant skin and enhanced immunity.\n* Digestive Reset: Alleviates chronic constipation, indigestion, and stomach discomfort by flushing out toxins (aama).\n* Gentle Relief: Softens stools to provide gentle and effective relief from the pain associated with piles, fissures, and fistulas.',
    usageDirections: 'For optimal results, consume as directed by your physician to align with your body\'s unique needs. A typical starting point is 10-15ml with lukewarm water after meals.'
  },
  {
    id: 'prod_002',
    name: 'GASTRO QR X PLUS LIQUID',
    description: 'A fast-acting 18-herb Ayurvedic blend for rapid relief from acid reflux, hyperacidity, and bloating.',
    price: 18.50,
    imageIds: ['gastro_qr_liquid_1', 'gastro_qr_liquid_2', 'gastro_qr_liquid_3'],
    imageHints: ['herbal medicine', 'acid reflux relief', 'digestive aid'],
    longDescription: 'Find immediate comfort with Gastro QR X Plus Liquid, your go-to solution for digestive distress. This powerful formulation brings together 18 potent Ayurvedic herbs to quickly neutralize hyperacidity and calm acid reflux. It effectively tackles uncomfortable symptoms like sour belching, bloating, abdominal heaviness, and the burning sensation in your chest and stomach, restoring balance to your digestive system.',
    additionalInfo: 'Unlock soothing relief and digestive comfort with these targeted benefits:\n* Calms Acidity & Reflux: Quickly neutralizes stomach acid to reduce sour belching, heartburn, and discomfort.\n* Alleviates Bloating: Eases the feeling of fullness and pressure in the abdomen.\n* Reduces Gastric Pain: Soothes pain in the chest, shoulders, and flanks associated with gastritis.',
    usageDirections: 'Take 10-15ml with water after meals, or as directed by your physician for immediate and lasting relief.'
  },
  {
    id: 'prod_003',
    name: 'AB ADVANCE EYE CARE',
    description: 'A soothing Ayurvedic eye drop to relieve digital eye strain, irritation, and dryness naturally.',
    price: 9.99,
    imageIds: ['eye_care_drops_1', 'eye_care_drops_2', 'eye_care_drops_3'],
    imageHints: ['eye drops', 'natural eye care', 'vision health'],
    longDescription: 'In a world of screens and environmental stressors, give your eyes the care they deserve with AB Advance Eye Care. This natural Ayurvedic formula is a sanctuary for tired eyes. Crafted from time-tested herbs, it provides instant relief from irritation, redness, and dryness while strengthening your optic nerves. It\'s the perfect daily ritual for maintaining clear vision and pristine ocular hygiene.',
    additionalInfo: 'Protect and rejuvenate your vision with these key benefits:\n* Strengthens Optic Nerves: Fortifies your eyes against damage from blue light and environmental pollutants.\n* Soothes All-Day Irritation: Provides cooling relief from itching, watery discharge, and redness.\n* Relieves Eye Strain: Reduces pain around the eyeballs and alleviates headaches caused by high intraocular pressure.\n* Balances Doshas: Pacifies Pitta and Kapha imbalances related to common eye conditions.',
    usageDirections: 'Gently instill 1-2 drops in each eye twice daily. Blink a few times to allow the solution to spread evenly. Ideal for use in the morning and before bed.'
  },
  {
    id: 'prod_004',
    name: 'AB ADVANCE SF FAT BURN POWDER',
    description: 'A potent, all-natural Ayurvedic powder designed to melt stubborn belly fat and boost your metabolism.',
    price: 25.00,
    imageIds: ['fat_burn_powder_1', 'fat_burn_powder_2', 'fat_burn_powder_3'],
    imageHints: ['slimming powder', 'weight loss', 'metabolism booster'],
    longDescription: 'Ignite your weight loss journey with AB Advance SF Fat Burn Powder. This powerful, all-natural Ayurvedic blend is your secret weapon against stubborn belly fat. It works by stimulating your body\'s innate biological activities, enhancing digestion, and preventing new fat accumulation. By improving gastric function and boosting your metabolism, it not only helps you shed pounds but also keeps your mind and body active and energized.',
    additionalInfo: 'Achieve your fitness goals with these powerful benefits:\n* Targets Belly Fat: Specifically formulated to help melt away visceral fat for a slimmer waistline.\n* Boosts Metabolism: Revs up your digestive fire to burn calories more efficiently.\n* Prevents Fat Accumulation: Helps inhibit the storage of new fat cells.\n* Enhances Energy: Keeps you feeling active and fit throughout the day.',
    usageDirections: 'For best results, mix one scoop with warm water and drink on an empty stomach first thing in the morning to kickstart your metabolism for the day.'
  },
  {
    id: 'prod_005',
    name: 'AB ADVANCE ANTI SMOKING + HERBAL TEA',
    description: 'A calming herbal tea blend that naturally reduces nicotine cravings and supports your journey to quit smoking.',
    price: 12.49,
    imageIds: ['anti_smoking_tea_1', 'anti_smoking_tea_2', 'anti_smoking_tea_3'],
    imageHints: ['herbal tea', 'quit smoking', 'nicotine detox'],
    longDescription: 'Take control of your health with AB Advance Anti-Smoking Herbal Tea. This unique formulation, featuring powerful herbs like Triphala and Maricha, is designed to be your trusted companion on the path to a smoke-free life. It works by calming the mind, reducing the psychological urge to smoke, and cleansing the body of nicotine toxins—all without side effects. Reclaim your well-being, one soothing cup at a time.',
    additionalInfo: 'Embrace a healthier lifestyle with these supportive benefits:\n* Reduces Cravings: Naturally diminishes the desire for cigarettes, gutka, and tobacco.\n* Strengthens Willpower: Calms the nervous system to help you resist urges and build new, healthy habits.\n* Natural Detoxification: Helps cleanse the respiratory system and flush nicotine toxins from your body.',
    usageDirections: 'Whenever you feel the urge to smoke, dip one tea bag in a cup of hot water for 3-5 minutes. Enjoy its calming aroma and flavor. Use 2-3 times daily or as needed.'
  },
  {
    id: 'prod_006',
    name: 'AB ADVANCE ORTHO KARE POWDER & ORTHO KARE TABLET',
    description: 'A powerful Ayurvedic duo for comprehensive relief from joint pain, swelling, and muscle stiffness.',
    price: 28.99,
    imageIds: ['ortho_kare_combo_1', 'ortho_kare_combo_2', 'ortho_kare_combo_3'],
    imageHints: ['joint pain relief', 'ayurvedic remedy', 'muscle care'],
    longDescription: 'Move freely and live pain-free with the AB Advance Ortho Kare Combo. This super-effective two-part Ayurvedic treatment, featuring a powder and tablet, combines over 10 powerful herbs like Nirgundi and Raasna to tackle joint and muscle pain at its source. It reduces inflammation, alleviates swelling, and lubricates the joints to restore mobility. It is the ultimate solution for managing all types of Vata-related disorders (Vatavyadhis).',
    additionalInfo: 'Regain your mobility with these profound benefits:\n* Reduces Pain & Inflammation: Quickly alleviates swelling and pain in major and minor joints.\n* Improves Joint Mobility: Reduces dryness and stiffness to help you move with ease.\n* Balances Vata Dosha: Addresses the root cause of joint issues by pacifying excess Vata.',
    usageDirections: 'Combine one tablet and one scoop of powder with warm water. Take twice daily after meals for comprehensive and lasting joint support.'
  },
  {
    id: 'prod_007',
    name: 'AB ADVANCE PILES KARE X PLUS CAPSULE & PILES KARE POWDER',
    description: 'An advanced Ayurvedic two-part formula for fast, effective, and lasting relief from piles, fissures, and fistulas.',
    price: 22.75,
    imageIds: ['piles_kare_combo_1', 'piles_kare_combo_2', 'piles_kare_combo_3'],
    imageHints: ['piles treatment', 'hemorrhoid relief', 'digestive health'],
    longDescription: 'Experience gentle and effective relief with the AB Advance Piles Kare X Plus Combo. This advanced two-part formula, featuring a capsule and powder, is made with potent herbs like Haritaki and Surana to cure piles and related conditions. It addresses the root cause by regulating bowel movements and softening stools, while also providing immediate relief from bleeding, itching, and pain during defecation.',
    additionalInfo: 'Find comfort and healing with these targeted benefits:\n* Soothes Pain & Itching: Provides immediate relief from the burning sensation and itching in the anal region.\n* Stops Bleeding: Improves blood circulation and helps stop bleeding associated with hemorrhoids.\n* Promotes Natural Healing: Softens hard stools, making bowel movements smoother and allowing fissures and wounds to heal naturally.',
    usageDirections: 'For complete care, take one capsule and one scoop of powder with warm water twice a day. Consistency is key to long-term relief.'
  },
  {
    id: 'prod_008',
    name: 'AB ADVANCE SHWAS KARE LIQUID',
    description: 'A revitalizing Ayurvedic respiratory tonic to help you breathe freely and combat cold, cough, and congestion.',
    price: 19.50,
    imageIds: ['shwas_kare_liquid_1', 'shwas_kare_liquid_2', 'shwas_kare_liquid_3'],
    imageHints: ['respiratory syrup', 'cough relief', 'breath support'],
    longDescription: 'Breathe freely and deeply with AB Advance Shwas Kare Liquid. This advanced respiratory tonic is formulated with powerful herbs like Tulasi, Ashwagandha, and Vasa to support and revitalize your entire respiratory system. Whether you are dealing with chronic breathing difficulties or an acute cold and cough, this liquid helps decrease inflammation, relax lung muscles, and reduce mucus formation for clear, effortless breathing.',
    additionalInfo: 'Support your respiratory health with these key benefits:\n* Eases Breathing: Reduces inflammation in the airways to allow for easy airflow in and out of the lungs.\n* Relaxes Lung Muscles: Helps to calm bronchial muscles, making breathing easier and more normal.\n* Reduces Mucus & Congestion: Helps decrease mucus formation to relieve breathlessness and chest tightness.\n* Prevents Recurrence: Helps manage and prevent the re-occurrence of cough, cold, and other respiratory issues.',
    usageDirections: 'Take 10-15ml twice a day, or as directed by your physician, to maintain clear and healthy lungs.'
  },
  {
    id: 'prod_009',
    name: 'AB ADVANCE STOMACH KARE DS LIQUID',
    description: 'A double-strength Ayurvedic blend for a deep digestive cleanse and total body detoxification.',
    price: 16.50,
    imageIds: ['stomach_kare_ds_liquid_1', 'stomach_kare_ds_liquid_2', 'stomach_kare_ds_liquid_3'],
    imageHints: ['digestive tonic', 'detox blend', 'gut cleanse'],
    longDescription: 'Experience the ultimate internal cleanse with AB Advance Stomach Kare DS (Double Strength) Liquid. This powerful blend of Ayurvedic herbs, including Aragvadha and Yashtimadhu, is carefully crafted to aid the healthy functioning of your digestive system. It works as a natural purgative to remove accumulated toxins and waste, leading to healthier digestion, purified blood, and visibly glowing skin by pacifying Pitta dosha.',
    additionalInfo: 'Achieve a full-body reset with these powerful benefits:\n* Deep Detoxification: Flushes toxins from the body through natural purgation, promoting a feeling of lightness.\n* Promotes Glowing Skin: Purifies the blood to reveal a healthier, more radiant complexion.\n* Relieves Digestive Issues: Effectively relieves constipation, bloating, indigestion, and provides support for piles and fissures.',
    usageDirections: 'Due to its potent formula, it is essential to consume this liquid exactly as directed by your physician for a safe and effective detoxification.'
  },
  {
    id: 'prod_010',
    name: 'AB ADVANCE R-MEHA POWDER & R-MEHA LIQUID',
    description: 'A comprehensive Ayurvedic system to naturally manage blood sugar levels and boost overall metabolic health.',
    price: 32.00,
    imageIds: ['r_meha_combo_1', 'r_meha_combo_2', 'r_meha_combo_3'],
    imageHints: ['diabetes care', 'blood sugar', 'metabolic health'],
    longDescription: 'Take control of your metabolic health with the AB Advance R-Meha combo. This two-part system, featuring a powder and liquid, is prepared with powerful herbs like Madhu Nashini (Gymnema), Jambu, and Bilva to naturally improve carbohydrate metabolism and regulate blood sugar levels. It effectively combats common symptoms like frequent urination, burning sensations in the feet, and general weakness, boosting your overall vitality.',
    additionalInfo: 'Support balanced blood sugar and endocrine health with these benefits:\n* Regulates Blood Sugar: Helps normalize insulin resistance and improve the body\'s ability to manage glucose.\n* Enhances Carbohydrate Metabolism: Improves digestion to ensure carbohydrates are processed efficiently.\n* Supports Overall Health: Promotes endocrine and heart health while combating weakness and fatigue.',
    usageDirections: 'Follow the directions provided by your physician for optimal blood sugar management and to integrate this system safely into your daily routine.'
  },
  {
    id: 'prod_011',
    name: 'AB ADVANCE GUTS KARE & CLEAR LIQUID',
    description: 'A gentle yet effective Ayurvedic digestive cleanse to detoxify your gut and boost your immunity.',
    price: 21.00,
    imageIds: ['guts_kare_clear_liquid_1', 'guts_kare_clear_liquid_2', 'guts_kare_clear_liquid_3'],
    imageHints: ['detox drink', 'gut health', 'immunity booster'],
    longDescription: 'Revitalize your body from the core with Guts Kare & Clear Liquid. This all-natural Ayurvedic formulation is designed to provide a gentle but thorough digestive cleanse, flushing out accumulated waste and toxins. Featuring the goodness of Triphala, it improves digestion, boosts metabolism, and acts as a natural blood purifier. The result is a stronger immune system, complete nutrition absorption, and a healthier, more balanced gut.',
    additionalInfo: 'Rejuvenate your digestive system with these cleansing benefits:\n* Complete Gut Cleanse: Pushes toxins out of the gut through gentle purgation.\n* Relieves Bloating & Gas: Effectively tackles bloating, gas, and constipation for immediate comfort.\n* Boosts Immunity & Metabolism: Improves gut health, which is central to a strong immune system and efficient metabolism.',
    usageDirections: 'For a gentle overnight cleanse, drink 60ml before bedtime, followed by a glass of warm water.'
  }
];

function createSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // remove special characters
    .trim()
    .replace(/\s+/g, '-') // replace spaces with hyphens
    .replace(/-+/g, '-'); // remove consecutive hyphens
}

export const products: Product[] = productsData.map(product => ({
  ...product,
  slug: createSlug(product.name),
}));
