export type CollectionSlug = 'skincare' | 'healthcare' | 'wellness' | 'body-care';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  mrp: number;
  inStock: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CollectionSlug;
  shortDescription: string;
  description: string;
  price: number;
  mrp: number;
  image: string;
  gallery: string[];
  /** True when the photo already contains a baked-in Figma corner tag */
  hasEmbeddedBadge?: boolean;
  badge?: 'Limited Time Deal' | 'Best Seller' | 'New Arrival';
  rating: number;
  reviewCount: number;
  skinConcerns: string[];
  keyIngredients: string[];
  howToUse: string[];
  variants: ProductVariant[];
  reviews: ProductReview[];
  featured?: boolean;
}

export interface CollectionInfo {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: 'skincare',
    title: 'Skincare',
    subtitle: 'Nourish Your Natural Glow',
    description:
      'Barrier-first serums, sunscreens, and concentrated botanical treatments formulated for lasting clarity and radiance.',
    image: '/src/assets/images/collection_skincare.jpg',
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    subtitle: 'Care Beyond Beauty',
    description:
      'Dermatologist-aligned daily essentials that support skin resilience, calm inflammation, and protect your body every day.',
    image: '/src/assets/images/collection_healthcare.jpg',
  },
  {
    slug: 'wellness',
    title: 'Wellness',
    subtitle: 'Feel Better Every Day',
    description:
      'Mindful nutritional rituals and restorative supplements curated to bring balance from within.',
    image: '/src/assets/images/collection_wellness.jpg',
  },
  {
    slug: 'body-care',
    title: 'Body Care',
    subtitle: 'Everyday Rituals, Elevated',
    description:
      'Targeted body cleansers, deeply nourishing creams, and comforting lotions designed to transform daily care.',
    image: '/src/assets/images/collection_bodycare.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-red-acne-wash',
    slug: 'red-acne-body-wash-400g',
    name: 'Red Acne Body Wash 3.0 (400g)',
    brand: 'medicube',
    category: 'body-care',
    shortDescription:
      'Deeply cleanses skin while helping reduce body acne and keeping skin fresh.',
    description:
      'Formulated with 5% Niacinamide and a balanced AHA/BHA/PHA acid complex, Red Acne Body Wash 3.0 gently clears clogged pores, calms blemish-prone areas on the back and shoulders, and leaves skin feeling smooth and hydrated without tightness.',
    price: 155,
    mrp: 1899,
    image: '/src/assets/images/product_acne_bodywash.jpg',
    gallery: [
      '/src/assets/images/product_acne_bodywash.jpg',
      '/src/assets/images/collection_bodycare.jpg',
      '/src/assets/images/about_atelier_ritual_1798708731555.jpg',
    ],
    hasEmbeddedBadge: true,
    badge: 'Limited Time Deal',
    rating: 4.8,
    reviewCount: 284,
    skinConcerns: ['Acne & Blemishes', 'Texture', 'Pores'],
    keyIngredients: ['Niacinamide 5%', 'Salicylic Acid (BHA)', 'Lactic Acid (AHA)', 'Panthenol'],
    howToUse: [
      'Dispense a generous amount onto a damp loofah or palms.',
      'Work into a rich lather and gently massage over body for 60 seconds, focusing on blemish-prone areas.',
      'Rinse thoroughly with lukewarm water and follow with a lightweight body moisturizer.',
    ],
    variants: [
      { id: 'v-200', label: '200 ml Travel', price: 155, mrp: 999, inStock: true },
      { id: 'v-400', label: '400 g Full Size', price: 1299, mrp: 1899, inStock: true },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Riya Deshmukh',
        location: 'Mumbai',
        rating: 5,
        date: '14 Oct 2026',
        title: 'Noticeably smoother shoulders in two weeks',
        body: 'I tried so many harsh washes that left my skin dry. This lathers gently and genuinely calmed down my back breakouts.',
        verified: true,
      },
      {
        id: 'r2',
        author: 'Karthik Reddy',
        location: 'Hyderabad',
        rating: 5,
        date: '29 Sep 2026',
        title: 'Refreshing without stripping',
        body: 'Subtle clean scent and rinses off easily even in humid weather. Will definitely repurchase.',
        verified: true,
      },
    ],
    featured: true,
  },
  {
    id: 'prod-nad-egf-serum',
    slug: 'medicube-nad-egf-serum',
    name: 'medicube NAD EGF Serum',
    brand: 'medicube',
    category: 'skincare',
    shortDescription:
      'Boosts skin radiance and hydration while supporting smoother, firmer-looking skin.',
    description:
      'A concentrated glass-skin treatment powered by NAD+ peptides, EGF growth factors, and hydrolyzed collagen extract. Designed to restore elasticity, refine fine texture, and impart a luminous, lit-from-within finish under moisturizer or sunscreen.',
    price: 699,
    mrp: 1869,
    image: '/src/assets/images/product_nad_serum.jpg',
    gallery: [
      '/src/assets/images/product_nad_serum.jpg',
      '/src/assets/images/collection_skincare.jpg',
      '/src/assets/images/philosophy_blossom_bottle_1798708730946.jpg',
    ],
    hasEmbeddedBadge: true,
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 412,
    skinConcerns: ['Dullness', 'Fine Lines', 'Hydration'],
    keyIngredients: ['NAD+ Complex', 'EGF Peptides', 'Collagen Extract', 'Adenosine'],
    howToUse: [
      'After cleansing and toning, apply 2–3 drops onto fingertips.',
      'Gently press into cheeks, forehead, and neck until fully absorbed.',
      'Use morning and evening before moisturizer. Always pair with SPF during the day.',
    ],
    variants: [
      { id: 'v-30', label: '30 ml Dropper', price: 699, mrp: 1869, inStock: true },
      { id: 'v-50', label: '50 ml Studio', price: 1199, mrp: 2499, inStock: true },
    ],
    reviews: [
      {
        id: 'r3',
        author: 'Ananya Rao',
        location: 'Bangalore',
        rating: 5,
        date: '22 Nov 2026',
        title: 'My daily glass-skin step',
        body: 'Sinks in instantly with zero stickiness. My skin looks noticeably bouncier and rested every morning.',
        verified: true,
      },
    ],
    featured: true,
  },
  {
    id: 'prod-clarins-sunscreen',
    slug: 'youth-protecting-sunscreen-spf50',
    name: 'Youth-protecting Sunscreen',
    brand: 'Clarins Paris',
    category: 'skincare',
    shortDescription:
      'Provides SPF 50+ protection against harmful UV rays while keeping skin comfortable.',
    description:
      'Silky, broad-spectrum SPF 50+ PA++++ sun protection crafted for daily comfort across every skin tone. Leaves zero white cast, resists humidity, and protects against both UVA/UVB damage and premature photo-aging.',
    price: 755,
    mrp: 1299,
    image: '/src/assets/images/product_clarins_sunscreen.jpg',
    gallery: [
      '/src/assets/images/product_clarins_sunscreen.jpg',
      '/src/assets/images/collection_skincare.jpg',
      '/src/assets/images/about_atelier_ritual_1798708731555.jpg',
    ],
    rating: 4.7,
    reviewCount: 198,
    skinConcerns: ['UV Protection', 'Pigmentation', 'Sensitivity'],
    keyIngredients: ['Broad-Spectrum UV Filters', 'Organic Aloe Extract', 'Vitamin E'],
    howToUse: [
      'Apply generously as the final step of your morning skincare routine.',
      'Smooth two finger-lengths evenly across face, ears, and neck 15 minutes before sun exposure.',
      'Reapply every 2–3 hours outdoors or after swimming and sweating.',
    ],
    variants: [
      { id: 'v-50', label: '50 ml Tube', price: 755, mrp: 1299, inStock: true },
      { id: 'v-100', label: '100 ml Family', price: 1399, mrp: 2199, inStock: true },
    ],
    reviews: [
      {
        id: 'r4',
        author: 'Neha Kulkarni',
        location: 'Pune',
        rating: 5,
        date: '03 Nov 2026',
        title: 'Zero white cast on medium skin',
        body: 'Feels like a weightless satin lotion rather than a thick sunscreen. Sits beautifully under light makeup.',
        verified: true,
      },
    ],
    featured: true,
  },
  {
    id: 'prod-sweet-escape-lotion',
    slug: 'sweet-escape-body-lotion',
    name: 'Sweet Escape Body Lotion',
    brand: 'mCaffeine',
    category: 'body-care',
    shortDescription:
      'Nourishes and hydrates dry skin, leaving it feeling soft, smooth, and refreshed.',
    description:
      'A velvety perfume body lotion infused with shea butter, sweet almond oil, and subtle notes of crushed peony and warm musk. Locks in 48-hour hydration while leaving skin delicately scented and luminously smooth.',
    price: 999,
    mrp: 1099,
    image: '/src/assets/images/product_sweet_escape.jpg',
    gallery: [
      '/src/assets/images/product_sweet_escape.jpg',
      '/src/assets/images/collection_bodycare.jpg',
      '/src/assets/images/journal_daisy_portrait.jpg',
    ],
    hasEmbeddedBadge: true,
    badge: 'Best Seller',
    rating: 4.8,
    reviewCount: 329,
    skinConcerns: ['Dryness', 'Body Care', 'Dullness'],
    keyIngredients: ['Shea Butter', 'Sweet Almond Oil', 'Hyaluronic Acid', 'Caffeine'],
    howToUse: [
      'Smooth generously over slightly damp skin immediately after showering.',
      'Massage in upward circular motions until fully absorbed.',
      'Layer over pulse points for a subtle, lasting floral-musk trail.',
    ],
    variants: [
      { id: 'v-250', label: '250 ml Pump', price: 649, mrp: 799, inStock: true },
      { id: 'v-400', label: '400 ml Signature', price: 999, mrp: 1099, inStock: true },
    ],
    reviews: [
      {
        id: 'r5',
        author: 'Sana Merchant',
        location: 'Delhi',
        rating: 5,
        date: '19 Nov 2026',
        title: 'Smells refined and hydrates all day',
        body: 'Not overly sweet at all—feels like a luxury boutique lotion with genuine moisture that lasts till evening.',
        verified: true,
      },
    ],
    featured: true,
  },
  {
    id: 'prod-barrier-cream',
    slug: 'ceramide-barrier-repair-cream',
    name: 'Ceramide Barrier Cream',
    brand: 'Lowkey Apothecary',
    category: 'healthcare',
    shortDescription:
      'Deeply restores compromised skin barriers with bio-identical ceramides and squalane.',
    description:
      'A rich yet breathable recovery cream housed in dark UV-protective oxblood glass. Formulated with five bio-identical ceramides, madecassoside, and plant squalane to soothe irritation and seal in overnight moisture.',
    price: 1299,
    mrp: 1699,
    image: '/src/assets/images/product_barrier_cream_1798708732353.jpg',
    gallery: [
      '/src/assets/images/product_barrier_cream_1798708732353.jpg',
      '/src/assets/images/collection_healthcare.jpg',
      '/src/assets/images/about_atelier_ritual_1798708731555.jpg',
    ],
    badge: 'New Arrival',
    rating: 4.9,
    reviewCount: 156,
    skinConcerns: ['Barrier Repair', 'Sensitivity', 'Dryness'],
    keyIngredients: ['5-Ceramide Complex', 'Madecassoside', 'Plant Squalane', 'Oat Lipid'],
    howToUse: [
      'Warm a pearl-sized amount between your palms.',
      'Press gently across dry or reactive areas morning and evening.',
      'Ideal as a comforting overnight recovery mask after active serums.',
    ],
    variants: [
      { id: 'v-50g', label: '50 g Glass Jar', price: 1299, mrp: 1699, inStock: true },
      { id: 'v-100g', label: '100 g Refill Jar', price: 2199, mrp: 2899, inStock: true },
    ],
    reviews: [
      {
        id: 'r6',
        author: 'Divya Menon',
        location: 'Chennai',
        rating: 5,
        date: '05 Dec 2026',
        title: 'Calmed my redness overnight',
        body: 'The texture feels like whipped cashmere. Easily the most soothing moisturizer on my shelf.',
        verified: true,
      },
    ],
    featured: true,
  },
  {
    id: 'prod-botanical-oil',
    slug: 'botanical-renewal-facial-oil',
    name: 'Botanical Renewal Oil',
    brand: 'Lowkey Apothecary',
    category: 'wellness',
    shortDescription:
      'Cold-pressed rosehip and bakuchiol elixir that softens, calms, and restores glow.',
    description:
      'A featherlight dry oil blend crafted with cold-pressed rosehip seed, evening primrose, and gentle bakuchiol. Crafted to turn your evening skincare into a grounding five-minute sensory ritual.',
    price: 1450,
    mrp: 1890,
    image: '/src/assets/images/product_botanical_oil_1798708731610.jpg',
    gallery: [
      '/src/assets/images/product_botanical_oil_1798708731610.jpg',
      '/src/assets/images/philosophy_blossom_bottle_1798708730946.jpg',
      '/src/assets/images/journal_wellness_ritual_1798708734294.jpg',
    ],
    badge: 'Best Seller',
    rating: 4.8,
    reviewCount: 214,
    skinConcerns: ['Dullness', 'Fine Lines', 'Dryness'],
    keyIngredients: ['Rosehip Seed Oil', 'Bakuchiol 1%', 'Evening Primrose', 'Sea Buckthorn'],
    howToUse: [
      'Warm 3 drops in your palms at the final step of your evening routine.',
      'Inhale gently, then press across cheekbones, jawline, and neck.',
      'Use alone or blend a single drop into your evening cream.',
    ],
    variants: [
      { id: 'v-30ml', label: '30 ml Dropper', price: 1450, mrp: 1890, inStock: true },
    ],
    reviews: [
      {
        id: 'r7',
        author: 'Meera Iyer',
        location: 'Kochi',
        rating: 5,
        date: '11 Nov 2026',
        title: 'Pure evening calm in a bottle',
        body: 'No heavy greasy residue—just soft, radiant skin when I wake up.',
        verified: true,
      },
    ],
    featured: true,
  },
  {
    id: 'prod-im8-daily-wellness',
    slug: 'im8-daily-ultimate-essentials',
    name: 'IM-8 Daily Essentials',
    brand: 'IM-8',
    category: 'wellness',
    shortDescription:
      'All-in-one daily nutritional ritual supporting immunity, gut balance, and radiance.',
    description:
      'Thoughtfully measured daily wellness sachets combining bioavailable vitamins, adaptogenic botanicals, prebiotics, and antioxidants for steady energy and clear, luminous skin from within.',
    price: 2199,
    mrp: 2699,
    image: '/src/assets/images/collection_wellness.jpg',
    gallery: [
      '/src/assets/images/collection_wellness.jpg',
      '/src/assets/images/journal_wellness_ritual_1798708734294.jpg',
    ],
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 143,
    skinConcerns: ['Inner Balance', 'Energy', 'Gut Health'],
    keyIngredients: ['Magnesium Bisglycinate', 'Vitamin C & Zinc', 'Prebiotic Fiber', 'Ashwagandha'],
    howToUse: [
      'Stir one measured scoop into 250 ml of chilled or room-temperature water.',
      'Enjoy each morning with breakfast as part of your daily wellness ritual.',
    ],
    variants: [
      { id: 'v-30s', label: '30-Day Supply', price: 2199, mrp: 2699, inStock: true },
      { id: 'v-60s', label: '60-Day Ritual Box', price: 3999, mrp: 5199, inStock: true },
    ],
    reviews: [],
  },
  {
    id: 'prod-firming-body-balm',
    slug: 'timexpert-lift-body-balm',
    name: 'Timexpert Lift Body Balm',
    brand: 'Germaine de Capuccini',
    category: 'body-care',
    shortDescription:
      'Restorative botanical body balm that visibly smooths and deeply softens dry skin.',
    description:
      'A sumptuous whipped balm designed to envelop skin in lasting softness, restore suppleness, and deliver spa-level nourishment right at home.',
    price: 1849,
    mrp: 2299,
    image: '/src/assets/images/collection_bodycare.jpg',
    gallery: [
      '/src/assets/images/collection_bodycare.jpg',
      '/src/assets/images/product_barrier_cream_1798708732353.jpg',
    ],
    rating: 4.8,
    reviewCount: 88,
    skinConcerns: ['Dryness', 'Body Care', 'Firmness'],
    keyIngredients: ['Botanical Collagen', 'Camellia Oil', 'Ceramide NP', 'Vitamin E'],
    howToUse: [
      'Apply liberally to clean, dry skin after bathing.',
      'Massage slowly into arms, legs, and décolleté until velvety soft.',
    ],
    variants: [
      { id: 'v-200g', label: '200 g Signature Jar', price: 1849, mrp: 2299, inStock: true },
    ],
    reviews: [],
  },
  {
    id: 'prod-clinical-recovery-kit',
    slug: 'daily-barrier-recovery-set',
    name: 'Daily Barrier Recovery Set',
    brand: 'Lowkey Healthcare',
    category: 'healthcare',
    shortDescription:
      'A complete 3-step dermatological care set curated for sensitive, reactive skin.',
    description:
      'Pairs a pH-balanced calming cleanser, redness-reducing mist, and ceramide treatment cream for simplified, clinically aligned daily care.',
    price: 1999,
    mrp: 2650,
    image: '/src/assets/images/collection_healthcare.jpg',
    gallery: [
      '/src/assets/images/collection_healthcare.jpg',
      '/src/assets/images/about_atelier_ritual_1798708731555.jpg',
    ],
    badge: 'Limited Time Deal',
    rating: 4.9,
    reviewCount: 112,
    skinConcerns: ['Sensitivity', 'Barrier Repair', 'Redness'],
    keyIngredients: ['Centella Asiatica', 'Panthenol B5', 'Allantoin', 'Ceramides'],
    howToUse: [
      'Cleanse gently morning and night with tepid water.',
      'Mist evenly over damp skin before pressing in recovery cream.',
    ],
    variants: [
      { id: 'v-kit', label: '3-Piece Full Set', price: 1999, mrp: 2650, inStock: true },
    ],
    reviews: [],
  },
  {
    id: 'prod-botanical-essence-mist',
    slug: 'blossom-hydrating-essence',
    name: 'Blossom Hydrating Essence',
    brand: 'Lowkey Apothecary',
    category: 'skincare',
    shortDescription:
      'Lightweight botanical essence mist that refreshes and primes skin for serums.',
    description:
      'Infused with spring quince blossom distillate, fermented rice water, and humectant glycerin to drench dehydrated skin in soft, luminous moisture throughout the day.',
    price: 1099,
    mrp: 1399,
    image: '/src/assets/images/philosophy_blossom_bottle_1798708730946.jpg',
    gallery: [
      '/src/assets/images/philosophy_blossom_bottle_1798708730946.jpg',
      '/src/assets/images/about_atelier_ritual_1798708731555.jpg',
    ],
    badge: 'New Arrival',
    rating: 4.8,
    reviewCount: 94,
    skinConcerns: ['Hydration', 'Dullness', 'Prep'],
    keyIngredients: ['Quince Blossom Water', 'Fermented Rice Filtrate', 'Beta-Glucan'],
    howToUse: [
      'Press 2 pumps onto freshly cleansed skin before serums.',
      'May also be patted softly over the face for an afternoon hydration refresh.',
    ],
    variants: [
      { id: 'v-120ml', label: '120 ml Frosted Bottle', price: 1099, mrp: 1399, inStock: true },
    ],
    reviews: [],
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
