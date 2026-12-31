export type JournalCategory = 'Skincare' | 'Wellness' | 'Beauty';

export interface JournalArticle {
  slug: string;
  title: string;
  category: JournalCategory;
  summary: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  content: string[];
  featuredProductSlugs: string[];
}

export const JOURNAL_CATEGORIES: {
  category: JournalCategory;
  description: string;
}[] = [
  {
    category: 'Skincare',
    description:
      "The Art of Building a Better Skincare Routine. Discover products and practices that bring out your skin's natural radiance.",
  },
  {
    category: 'Wellness',
    description:
      'Everyday Rituals for a More Balanced Life. Nurture your mind and body through thoughtful daily essentials.',
  },
  {
    category: 'Beauty',
    description:
      'Understanding What Your Skin Really Needs. Explore beauty essentials designed to celebrate your natural glow.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'art-of-building-a-better-skincare-routine',
    title: 'The Art of Building a Better Skincare Routine',
    category: 'Skincare',
    summary:
      "Discover gentle layering, barrier-first ingredients, and daily rhythms that bring out your skin's natural radiance.",
    readTime: '5 min read',
    date: '18 November 2026',
    author: 'Dr. Kavya Nair',
    image: '/src/assets/images/journal_daisy_portrait.jpg',
    content: [
      'A thoughtful skincare routine rarely requires ten complicated steps. The most radiant skin consistently responds to restraint: a pH-balanced cleanse, one well-formulated treatment serum, barrier-supporting hydration, and dependable daily sun protection.',
      'Start by listening to how your skin feels ten minutes after washing. If it feels tight or squeaky, switch to a gentler cleanser that respects your natural lipid barrier. Apply watery essences and serums like NAD EGF while your skin is still slightly damp to maximize absorption.',
      'Finally, treat sunscreen not as a beach-day accessory, but as the cornerstone of every morning ritual. Consistent SPF 50+ protection does more for long-term clarity, firmness, and tone than any intensive overnight treatment alone.',
    ],
    featuredProductSlugs: ['medicube-nad-egf-serum', 'youth-protecting-sunscreen-spf50'],
  },
  {
    slug: 'everyday-rituals-for-a-more-balanced-life',
    title: 'Everyday Rituals for a More Balanced Life',
    category: 'Wellness',
    summary:
      'Small morning and evening anchors that quiet the nervous system and support lasting skin vitality from within.',
    readTime: '4 min read',
    date: '04 November 2026',
    author: 'Meera Sundaram',
    image: '/src/assets/images/journal_wellness_ritual_1798708734294.jpg',
    content: [
      'Wellness does not have to mean dramatic overhauls. Often, the quietest habits—a glass of warm water by a sunlit window, three slow breaths before applying facial oil, or replacing late-night scrolling with herbal tea—have the most enduring effect on how we look and feel.',
      'Because skin is deeply connected to sleep quality, hydration, and stress hormones, nurturing your internal equilibrium always shows up on the surface. Build one calm anchor into your morning and one into your evening, and let consistency do the heavy lifting.',
    ],
    featuredProductSlugs: ['im8-daily-ultimate-essentials', 'botanical-renewal-facial-oil'],
  },
  {
    slug: 'understanding-what-your-skin-really-needs',
    title: 'Understanding What Your Skin Really Needs',
    category: 'Beauty',
    summary:
      'How to decode seasonal shifts, sensitivity signals, and ingredient pairings so every bottle earns its place on your shelf.',
    readTime: '6 min read',
    date: '21 October 2026',
    author: 'Aisha Kapoor',
    image: '/src/assets/images/about_atelier_ritual_1798708731555.jpg',
    content: [
      'Your skin is not static—it shifts with humidity, travel, stress, and age. Instead of chasing every viral launch, evaluate your shelf by asking a simple question: is this product calming, protecting, or nourishing what my skin is asking for right now?',
      'Pair active ingredients thoughtfully. If you use gentle exfoliating acids in your body wash or evening routine, balance them with replenishing ceramides and humectants so your barrier remains resilient and luminous year-round.',
    ],
    featuredProductSlugs: ['ceramide-barrier-repair-cream', 'sweet-escape-body-lotion'],
  },
  {
    slug: 'evening-body-care-as-self-restoration',
    title: 'Why Evening Body Care Deserves the Same Intention',
    category: 'Beauty',
    summary:
      'Extending your facial skincare mindset from shoulders to heels for softer, clearer skin all season.',
    readTime: '4 min read',
    date: '09 October 2026',
    author: 'Rhea Verma',
    image: '/src/assets/images/collection_bodycare.jpg',
    content: [
      'We spend careful minutes curating serums for our faces while overlooking the rest of our skin. Yet gentle acid cleansers and ceramide-rich body lotions deliver remarkably quick improvements in smoothness and comfort.',
      'Apply body moisturizer within three minutes of stepping out of the shower to lock in hydration while your pores are freshly cleansed and receptive.',
    ],
    featuredProductSlugs: ['red-acne-body-wash-400g', 'timexpert-lift-body-balm'],
  },
];
