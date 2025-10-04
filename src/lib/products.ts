import type { Product } from './types';

export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'Triphala Churna',
    description: 'A classic Ayurvedic formula for detoxification and rejuvenation. Supports healthy digestion and absorption.',
    price: 12.99,
    imageId: 'triphala_churna',
    imageHint: 'herbal powder',
    longDescription: 'Our Triphala Churna is a balanced blend of three powerful fruits that work synergistically to cleanse your system and support overall digestive health. It is a cornerstone of Ayurvedic wellness.',
    additionalInfo: 'Key Benefits: Supports healthy digestion, promotes regular bowel movements, and aids in natural detoxification. Made with certified organic ingredients.',
    usageDirections: 'Mix 1 teaspoon with warm water and consume before bedtime. For best results, use daily.'
  },
  {
    id: 'prod_002',
    name: 'Ashwagandha Capsules',
    description: 'A powerful adaptogen to help the body manage stress. Promotes vitality and boosts immune function.',
    price: 18.50,
    imageId: 'ashwagandha_capsules',
    imageHint: 'herbal capsules',
    longDescription: 'Sourced from the finest Ashwagandha roots, our capsules are designed to help you combat stress, improve energy levels, and enhance mental clarity. A must-have for a modern, hectic lifestyle.',
    additionalInfo: 'Key Benefits: Reduces stress and anxiety, improves strength and stamina, and supports a healthy immune system. 60 vegetarian capsules per bottle.',
    usageDirections: 'Take one capsule twice a day with water, preferably after meals.'
  },
  {
    id: 'prod_003',
    name: 'Herbal Chyawanprash',
    description: 'A delicious nutritive jam known for its immune-boosting and anti-aging properties. Rich in Vitamin C.',
    price: 22.00,
    imageId: 'chyawanprash',
    imageHint: 'herbal jam',
    longDescription: 'A timeless Ayurvedic recipe, our Chyawanprash is a potent blend of herbs, amla fruit, and spices. It revitalizes the body, strengthens the immune system, and promotes longevity.',
    additionalInfo: 'Key Benefits: Boosts immunity, rejuvenates all tissues in the body, and supports heart health. Made with over 40 authentic Ayurvedic ingredients.',
    usageDirections: 'Enjoy 1-2 teaspoons daily, either on its own or followed by warm milk.'
  },
  {
    id: 'prod_004',
    name: 'Bhringraj Hair Oil',
    description: 'An ancient remedy for hair fall and premature graying. Nourishes the scalp for strong, lustrous hair.',
    price: 15.75,
    imageId: 'bhringraj_oil',
    imageHint: 'hair oil',
    longDescription: 'Our Bhringraj Hair Oil is a traditional Ayurvedic preparation for complete hair and scalp care. It penetrates deep to nourish the roots, preventing hair fall and promoting thick, healthy growth.',
    additionalInfo: 'Key Benefits: Controls hair fall, prevents dandruff, and promotes new hair growth. Infused with a blend of carrier oils for maximum absorption.',
    usageDirections: 'Gently massage into the scalp and hair. Leave it on for at least an hour or overnight before washing with a mild shampoo.'
  },
  {
    id: 'prod_005',
    name: 'Neem Purifying Tablets',
    description: 'Harnesses the purifying power of Neem for clear, healthy skin. Supports the body\'s natural cleansing processes.',
    price: 14.25,
    imageId: 'neem_tablets',
    imageHint: 'herbal tablets',
    longDescription: 'Experience the natural detoxifying benefits of Neem. These tablets help purify the blood, support a healthy inflammatory response, and promote clear, radiant skin from within.',
    additionalInfo: 'Key Benefits: Purifies blood, promotes healthy skin, and supports liver function. 100% pure Neem leaf powder in a convenient tablet form.',
    usageDirections: 'Take 1-2 tablets twice daily with water.'
  },
  {
    id: 'prod_006',
    name: 'Golden Turmeric Latte Mix',
    description: 'A comforting and anti-inflammatory blend of turmeric and spices. Perfect for a soothing evening beverage.',
    price: 9.99,
    imageId: 'turmeric_latte_mix',
    imageHint: 'drink mix',
    longDescription: 'A warm and inviting blend of turmeric, ginger, cinnamon, and black pepper. Our Golden Latte Mix is the perfect way to unwind and support your body\'s natural anti-inflammatory response.',
    additionalInfo: 'Key Benefits: Anti-inflammatory, aids digestion, and boosts immunity. Caffeine-free and made with organic ingredients.',
    usageDirections: 'Mix one teaspoon with your favorite warm milk (dairy or non-dairy). Sweeten to taste.'
  },
  {
    id: 'prod_007',
    name: 'Himalayan Rose Water',
    description: 'Pure, steam-distilled rose water to tone and refresh your skin. Balances pH and hydrates naturally.',
    price: 11.50,
    imageId: 'rose_water',
    imageHint: 'facial toner',
    longDescription: 'Made from the finest roses of the Himalayas, our steam-distilled rose water is a pure and natural facial toner. It hydrates, soothes, and helps maintain the skin\'s natural pH balance.',
    additionalInfo: 'Key Benefits: Hydrates and tones skin, soothes skin irritation, and can be used as a makeup setting spray. Free from alcohol and artificial fragrances.',
    usageDirections: 'Spray directly onto your face after cleansing, or apply with a cotton pad. Use throughout the day to refresh your skin.'
  },
  {
    id: 'prod_008',
    name: 'Sandalwood & Saffron Soap',
    description: 'A luxurious, handcrafted soap that cleanses and brightens the skin. The calming aroma soothes the senses.',
    price: 8.00,
    imageId: 'sandalwood_soap',
    imageHint: 'handmade soap',
    longDescription: 'Indulge in a bathing experience that is both cleansing and aromatic. Made with real sandalwood and saffron, this soap helps to even out skin tone and leaves you with a radiant glow.',
    additionalInfo: 'Key Benefits: Brightens complexion, soothes the skin, and provides a calming, woody aroma. Cold-pressed and handmade with natural ingredients.',
    usageDirections: 'Use daily in the bath or shower. Lather and rinse thoroughly.'
  }
];
