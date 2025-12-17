import type { MediaCollection, ServiceTier, DurationConfig, Experience, ServicesMenu, OutfitCategory, LockedAlbum } from '@/types';

// ============================================
// MEDIA COLLECTIONS (Sample Data Structure)
// ============================================

export const mediaCollections: MediaCollection[] = [
  {
    theme: 'editorial',
    title: 'Editorial',
    description: 'High-fashion editorial shoots and magazine features',
    items: [
      {
        id: 'ed-001',
        type: 'image',
        src: '/media/editorial/shot-01.jpg',
        alt: 'Editorial fashion shoot',
        theme: 'editorial',
        aspectRatio: 3 / 4,
        featured: true,
      },
      {
        id: 'ed-002',
        type: 'image',
        src: '/media/editorial/shot-02.jpg',
        alt: 'Magazine cover shoot',
        theme: 'editorial',
        aspectRatio: 1,
      },
      {
        id: 'ed-003',
        type: 'video',
        src: '/media/editorial/bts-01.mp4',
        thumbnail: '/media/editorial/bts-01-thumb.jpg',
        alt: 'Behind the scenes',
        theme: 'editorial',
        aspectRatio: 16 / 9,
      },
    ],
  },
  {
    theme: 'evening',
    title: 'Evening & Events',
    description: 'Formal events, galas, and evening appearances',
    items: [
      {
        id: 'ev-001',
        type: 'image',
        src: '/media/evening/gala-01.jpg',
        alt: 'Gala appearance',
        theme: 'evening',
        aspectRatio: 2 / 3,
        featured: true,
      },
      {
        id: 'ev-002',
        type: 'image',
        src: '/media/evening/event-02.jpg',
        alt: 'Red carpet event',
        theme: 'evening',
        aspectRatio: 4 / 5,
      },
    ],
  },
  {
    theme: 'fitness',
    title: 'Fitness & Wellness',
    description: 'Athletic and wellness focused content',
    items: [
      {
        id: 'fit-001',
        type: 'image',
        src: '/media/fitness/workout-01.jpg',
        alt: 'Fitness shoot',
        theme: 'fitness',
        aspectRatio: 1,
      },
      {
        id: 'fit-002',
        type: 'video',
        src: '/media/fitness/training-01.mp4',
        thumbnail: '/media/fitness/training-01-thumb.jpg',
        alt: 'Training session',
        theme: 'fitness',
        aspectRatio: 16 / 9,
      },
    ],
  },
  {
    theme: 'lifestyle',
    title: 'Lifestyle',
    description: 'Day-to-day lifestyle and brand collaborations',
    items: [
      {
        id: 'life-001',
        type: 'image',
        src: '/media/lifestyle/brand-01.jpg',
        alt: 'Brand collaboration',
        theme: 'lifestyle',
        aspectRatio: 4 / 5,
      },
    ],
  },
  {
    theme: 'travel',
    title: 'Travel',
    description: 'International appearances and destination shoots',
    items: [
      {
        id: 'tr-001',
        type: 'image',
        src: '/media/travel/destination-01.jpg',
        alt: 'Travel shoot',
        theme: 'travel',
        aspectRatio: 16 / 9,
      },
    ],
  },
];

// ============================================
// SERVICE TIERS CONFIGURATION
// ============================================

export const serviceTiers: ServiceTier[] = [
  {
    id: 'companion',
    name: 'Social Companion',
    description: 'Professional companionship for events and dinners',
    priceMultiplier: 1.0,
  },
  {
    id: 'vip-event',
    name: 'VIP Event Attendance',
    description: 'Red carpet, galas, and exclusive events',
    priceMultiplier: 1.5,
    popular: true,
  },
  {
    id: 'brand-collab',
    name: 'Brand Collaboration',
    description: 'Product placement and promotional appearances',
    priceMultiplier: 2.0,
  },
  {
    id: 'photoshoot',
    name: 'Professional Photoshoot',
    description: 'Editorial and commercial photography sessions',
    priceMultiplier: 2.5,
  },
  {
    id: 'travel',
    name: 'Travel Companion',
    description: 'Domestic and international travel engagements',
    priceMultiplier: 3.0,
  },
];

// ============================================
// EXPERIENCES CONFIGURATION
// ============================================

// Experience tiers determine which services are available
// tier 1 = social only, tier 2-5 = progressively more services, tier 6 = luxury (all included)
export const experiences: Experience[] = [
  {
    id: 'dinner_date',
    name: 'The Trophy Arm Candy',
    description: 'Dinner, drinks, or social events. I\'m charming, intelligent, and dressed to kill. Strictly social, no intimacy.',
    pricePerHour: 150,
    mood: 'Sophisticated, Social, Elegant',
  },
  {
    id: 'gfe_classic',
    name: 'The Girlfriend Experience (GFE)',
    description: 'Passionate, unhurried intimacy. Lots of kissing, cuddling, and conversation. Feels like we\'ve been dating for months. No clock-watching.',
    pricePerHour: 300,
    mood: 'Romantic, Attentive, Authentic',
  },
  {
    id: 'pse_star',
    name: 'Porn Star Experience (PSE)',
    description: 'High energy, performative, and dirty. Less talking, more action. Focus on visual pleasure, loud vocalization, and aggressive positions.',
    pricePerHour: 350,
    mood: 'Lustful, Intense, Objectifying',
  },
  {
    id: 'domme_light',
    name: 'Sensual Domination',
    description: 'I take the lead. You submit. Light bondage, teasing, denial, and worship. Perfect for stressed executives who want to lose control.',
    pricePerHour: 400,
    mood: 'Commanding, Strict, Playful',
  },
  {
    id: 'degenerate_weekend',
    name: 'The Gutter Slut',
    description: 'Leave your dignity at the door. We explore your darkest, filthiest fantasies with zero judgment. Sweat, fluids, and degradation.',
    pricePerHour: 450,
    mood: 'Filthy, Taboo, Primal',
  },
  {
    id: 'luxury_companion',
    name: 'Luxury Companion',
    description: 'Fly me to your destination for an unforgettable multi-day experience. All services included. You cover flights, accommodation, meals, and expenses. Minimum 2 days.',
    pricePerHour: 2000,
    mood: 'Exclusive, All-Inclusive, Elite',
  },
];

// ============================================
// A LA CARTE SERVICES MENU
// ============================================

// minTier: 1=dinner_date, 2=gfe, 3=pse, 4=domme, 5=gutter_slut
export const servicesMenu: ServicesMenu = {
  basics: [
    { id: 'cob', service: 'COB (Cum on Body/Face)', price: 0, notes: 'Standard', minTier: 2 },
    { id: 'daty', service: 'DATY (Dinner at the Y)', price: 0, notes: 'Giving', minTier: 2 },
    { id: 'cim', service: 'CIM (Cum in Mouth)', price: 0, notes: 'Swallow optional', minTier: 3 },
    { id: 'bbbj', service: 'BBBJ (Bareback Blowjob)', price: 0, notes: 'Clean test required', minTier: 3 },
    { id: 'greek', service: 'Greek (Anal)', price: 0, notes: 'Prep required', minTier: 3 },
    { id: 'creampie', service: 'Creampie (Breeding)', price: 0, notes: 'Clean test required', minTier: 4 },
  ],
  kinksAndFetish: [
    { id: 'foot_worship', service: 'Foot Worship', price: 0, notes: 'Pedicured perfection', minTier: 2 },
    { id: 'facesitting', service: 'Facesitting', price: 0, notes: 'Smothering allowed', minTier: 3 },
    { id: 'spanking', service: 'Spanking / Impact Play', price: 0, notes: 'Light to medium', minTier: 3 },
    { id: 'gs_giving', service: 'Golden Shower (Giving)', price: 0, notes: 'Watersports', minTier: 4 },
    { id: 'pegging', service: 'Pegging', price: 0, notes: 'Strap-on play', minTier: 4 },
    { id: 'snowballing', service: 'Snowballing', price: 0, notes: 'Sharing fluids', minTier: 4 },
    { id: 'gs_receiving', service: 'Golden Shower (Receiving)', price: 0, notes: 'You on me', minTier: 5 },
    { id: 'felching', service: 'Felching', price: 0, notes: 'Retrieving fluids', minTier: 5 },
    { id: 'scat', service: 'Scat / Brown Shower', price: 0, notes: 'Extreme fetish, heavy prep', minTier: 5 },
  ],
  roleplay: [
    { id: 'step_fantasy', service: 'Step-Fantasy', price: 0, notes: 'Stuck in the dryer vibes', minTier: 2 },
    { id: 'medical', service: 'Medical Play', price: 0, notes: 'Exams, nurse outfit', minTier: 3 },
    { id: 'cuckold', service: 'Cuckold / Humiliation', price: 0, notes: 'Verbal degradation', minTier: 4 },
    { id: 'forced_bi', service: 'Forced Bi', price: 0, notes: 'Instructional', minTier: 5 },
  ],
};

// ============================================
// OUTFIT OPTIONS
// ============================================

export const outfitOptions: OutfitCategory[] = [
  {
    category: 'lingerie',
    title: 'Lingerie',
    items: [
      { id: 'lace_bodysuit', name: 'Lace Bodysuit', category: 'lingerie', description: 'Delicate floral lace, open back' },
      { id: 'strappy_set', name: 'Strappy Set', category: 'lingerie', description: 'Bra & thong with criss-cross straps' },
      { id: 'sheer_teddy', name: 'Sheer Teddy', category: 'lingerie', description: 'See-through mesh, plunging neckline' },
      { id: 'corset_set', name: 'Corset & Garter Set', category: 'lingerie', description: 'Satin corset with matching garters' },
      { id: 'crotchless', name: 'Crotchless Panties', category: 'lingerie', description: 'Easy access, lace trim' },
      { id: 'harness_set', name: 'Body Harness', category: 'lingerie', description: 'Leather-look strappy harness' },
    ],
  },
  {
    category: 'nightwear',
    title: 'Nightwear',
    items: [
      { id: 'silk_robe', name: 'Silk Robe', category: 'nightwear', description: 'Short kimono style, satin finish' },
      { id: 'babydoll', name: 'Babydoll', category: 'nightwear', description: 'Flowy sheer with matching panties' },
      { id: 'chemise', name: 'Lace Chemise', category: 'nightwear', description: 'Elegant slip dress style' },
      { id: 'satin_pjs', name: 'Satin PJ Set', category: 'nightwear', description: 'Shorts & cami, silky soft' },
      { id: 'mesh_gown', name: 'Sheer Mesh Gown', category: 'nightwear', description: 'Floor-length, completely see-through' },
    ],
  },
  {
    category: 'clothing',
    title: 'Sexy Outfits',
    items: [
      { id: 'mini_skirt', name: 'Mini Skirt', category: 'clothing', description: 'Tight, barely there length' },
      { id: 'bodycon_dress', name: 'Bodycon Dress', category: 'clothing', description: 'Figure-hugging, low cut' },
      { id: 'crop_top', name: 'Crop Top', category: 'clothing', description: 'Cropped, shows midriff' },
      { id: 'sheer_blouse', name: 'Sheer Blouse', category: 'clothing', description: 'See-through button-up' },
      { id: 'latex_dress', name: 'Latex Mini Dress', category: 'clothing', description: 'Skin-tight, glossy finish' },
      { id: 'schoolgirl', name: 'Schoolgirl Outfit', category: 'clothing', description: 'Plaid skirt, tied blouse' },
      { id: 'secretary', name: 'Naughty Secretary', category: 'clothing', description: 'Pencil skirt, glasses, heels' },
      { id: 'nurse', name: 'Nurse Costume', category: 'clothing', description: 'Short white dress, hat included' },
    ],
  },
];

// ============================================
// DURATION OPTIONS CONFIGURATION
// ============================================

export const durationOptions: DurationConfig[] = [
  { id: '1h', label: '1 Hour', hours: 1, multiplier: 1.0 },
  { id: '2h', label: '2 Hours', hours: 2, multiplier: 1.8 },
  { id: '4h', label: '4 Hours', hours: 4, multiplier: 3.2 },
  { id: 'half-day', label: 'Half Day (6h)', hours: 6, multiplier: 4.5 },
  { id: 'full-day', label: 'Full Day (12h)', hours: 12, multiplier: 8.0 },
  { id: 'overnight', label: 'Overnight (14h)', hours: 14, multiplier: 10.0 },
];

// ============================================
// PRICING CONFIGURATION
// ============================================

export const pricingConfig = {
  baseHourlyRate: 500, // Base USD rate per hour
  serviceFeePercent: 0.15, // 15% service fee
  minimumBookingHours: 1,
  advanceBookingDays: 3, // Minimum days in advance
  maxBookingDays: 90, // Maximum days in advance
};

// ============================================
// LOCKED ALBUMS - PREMIUM CONTENT
// ============================================

export const lockedAlbums: LockedAlbum[] = [
  // PHOTO ALBUMS - $20 each
  {
    id: 'boudoir-silk',
    title: 'Silk & Shadows',
    description: 'Elegant boudoir shoot in silk lingerie. Soft lighting, sensual poses.',
    category: 'photoshoot',
    coverImage: '/media/albums/boudoir-silk/cover.jpg',
    previewImages: ['/media/albums/boudoir-silk/preview-1.jpg', '/media/albums/boudoir-silk/preview-2.jpg'],
    itemCount: 45,
    price: 20,
    tags: ['boudoir', 'lingerie', 'elegant'],
    featured: true,
  },
  {
    id: 'shower-steam',
    title: 'Steam & Glass',
    description: 'Wet and wild shower photoshoot. Water droplets, steamy glass, full exposure.',
    category: 'photoshoot',
    coverImage: '/media/albums/shower-steam/cover.jpg',
    previewImages: ['/media/albums/shower-steam/preview-1.jpg', '/media/albums/shower-steam/preview-2.jpg'],
    itemCount: 38,
    price: 20,
    tags: ['shower', 'wet', 'nude'],
  },
  {
    id: 'latex-dreams',
    title: 'Latex Dreams',
    description: 'Glossy latex and leather. Fetish-inspired editorial with attitude.',
    category: 'photoshoot',
    coverImage: '/media/albums/latex-dreams/cover.jpg',
    previewImages: ['/media/albums/latex-dreams/preview-1.jpg', '/media/albums/latex-dreams/preview-2.jpg'],
    itemCount: 52,
    price: 20,
    tags: ['latex', 'fetish', 'editorial'],
  },
  {
    id: 'bedroom-eyes',
    title: 'Bedroom Eyes',
    description: 'Intimate bedroom shoot. POV style, like I\'m waiting for you.',
    category: 'photoshoot',
    coverImage: '/media/albums/bedroom-eyes/cover.jpg',
    previewImages: ['/media/albums/bedroom-eyes/preview-1.jpg', '/media/albums/bedroom-eyes/preview-2.jpg'],
    itemCount: 60,
    price: 20,
    tags: ['pov', 'intimate', 'bedroom'],
    featured: true,
  },

  // SHORT SEXTAPES - $30 each (10-20 min)
  {
    id: 'solo-pleasure',
    title: 'Solo Pleasure',
    description: 'Watch me play with myself. Toys, fingers, and multiple orgasms.',
    category: 'sextape_short',
    coverImage: '/media/albums/solo-pleasure/cover.jpg',
    previewImages: ['/media/albums/solo-pleasure/preview-1.jpg', '/media/albums/solo-pleasure/preview-2.jpg'],
    itemCount: 1,
    duration: '18 min',
    price: 30,
    tags: ['solo', 'masturbation', 'toys'],
  },
  {
    id: 'morning-quickie',
    title: 'Morning Quickie',
    description: 'Lazy Sunday morning sex. Natural, unscripted passion.',
    category: 'sextape_short',
    coverImage: '/media/albums/morning-quickie/cover.jpg',
    previewImages: ['/media/albums/morning-quickie/preview-1.jpg', '/media/albums/morning-quickie/preview-2.jpg'],
    itemCount: 1,
    duration: '14 min',
    price: 30,
    tags: ['couple', 'natural', 'intimate'],
    featured: true,
  },
  {
    id: 'blowjob-queen',
    title: 'Blowjob Queen',
    description: 'POV oral worship. Deepthroat, eye contact, messy finish.',
    category: 'sextape_short',
    coverImage: '/media/albums/blowjob-queen/cover.jpg',
    previewImages: ['/media/albums/blowjob-queen/preview-1.jpg', '/media/albums/blowjob-queen/preview-2.jpg'],
    itemCount: 1,
    duration: '12 min',
    price: 30,
    tags: ['pov', 'oral', 'deepthroat'],
  },
  {
    id: 'anal-first-time',
    title: 'First Time Anal',
    description: 'My first time on camera. Nervous, slow, and incredibly hot.',
    category: 'sextape_short',
    coverImage: '/media/albums/anal-first-time/cover.jpg',
    previewImages: ['/media/albums/anal-first-time/preview-1.jpg', '/media/albums/anal-first-time/preview-2.jpg'],
    itemCount: 1,
    duration: '16 min',
    price: 30,
    tags: ['anal', 'first time', 'amateur'],
  },

  // LONG SEXTAPES - $80 each (1h+)
  {
    id: 'hotel-hookup',
    title: 'Hotel Hookup Marathon',
    description: 'Full evening session in a luxury suite. Multiple positions, multiple rounds.',
    category: 'sextape_long',
    coverImage: '/media/albums/hotel-hookup/cover.jpg',
    previewImages: ['/media/albums/hotel-hookup/preview-1.jpg', '/media/albums/hotel-hookup/preview-2.jpg'],
    itemCount: 1,
    duration: '1h 15min',
    price: 80,
    tags: ['hotel', 'marathon', 'luxury'],
    featured: true,
  },
  {
    id: 'dom-session',
    title: 'Domination Session',
    description: 'Full femdom experience. Bondage, pegging, worship, and humiliation.',
    category: 'sextape_long',
    coverImage: '/media/albums/dom-session/cover.jpg',
    previewImages: ['/media/albums/dom-session/preview-1.jpg', '/media/albums/dom-session/preview-2.jpg'],
    itemCount: 1,
    duration: '1h 05min',
    price: 80,
    tags: ['femdom', 'bondage', 'pegging'],
  },
  {
    id: 'all-holes-filled',
    title: 'All Holes Filled',
    description: 'Extended session covering every hole. Oral, vaginal, anal - all in one.',
    category: 'sextape_long',
    coverImage: '/media/albums/all-holes-filled/cover.jpg',
    previewImages: ['/media/albums/all-holes-filled/preview-1.jpg', '/media/albums/all-holes-filled/preview-2.jpg'],
    itemCount: 1,
    duration: '1h 30min',
    price: 80,
    tags: ['hardcore', 'anal', 'marathon'],
  },

  // SPECIALTY CONTENT - Variable pricing
  {
    id: 'gangbang-party',
    title: 'Birthday Gangbang',
    description: 'My birthday treat - 5 guys, one night. Raw, uncut footage of the whole event.',
    category: 'specialty',
    coverImage: '/media/albums/gangbang-party/cover.jpg',
    previewImages: ['/media/albums/gangbang-party/preview-1.jpg', '/media/albums/gangbang-party/preview-2.jpg'],
    itemCount: 1,
    duration: '2h 10min',
    price: 150,
    tags: ['gangbang', 'group', 'extreme'],
    featured: true,
  },
  {
    id: 'cnc-fantasy',
    title: 'CNC Fantasy Roleplay',
    description: 'Consensual non-consent scenario. Rough, intense, fully negotiated fantasy.',
    category: 'specialty',
    coverImage: '/media/albums/cnc-fantasy/cover.jpg',
    previewImages: ['/media/albums/cnc-fantasy/preview-1.jpg', '/media/albums/cnc-fantasy/preview-2.jpg'],
    itemCount: 1,
    duration: '45 min',
    price: 100,
    tags: ['cnc', 'roleplay', 'rough'],
  },
  {
    id: 'threesome-ffm',
    title: 'Girl-on-Girl-on-Guy',
    description: 'FFM threesome with my best friend. Lots of girl-on-girl action.',
    category: 'specialty',
    coverImage: '/media/albums/threesome-ffm/cover.jpg',
    previewImages: ['/media/albums/threesome-ffm/preview-1.jpg', '/media/albums/threesome-ffm/preview-2.jpg'],
    itemCount: 1,
    duration: '1h 45min',
    price: 120,
    tags: ['threesome', 'ffm', 'lesbian'],
  },
  {
    id: 'bdsm-dungeon',
    title: 'Dungeon Night',
    description: 'Professional dungeon session. Suspension, whips, chains, and safe words.',
    category: 'specialty',
    coverImage: '/media/albums/bdsm-dungeon/cover.jpg',
    previewImages: ['/media/albums/bdsm-dungeon/preview-1.jpg', '/media/albums/bdsm-dungeon/preview-2.jpg'],
    itemCount: 1,
    duration: '1h 20min',
    price: 100,
    tags: ['bdsm', 'dungeon', 'extreme'],
  },
];

// Album pricing tiers for reference
export const albumPricing = {
  photoshoot: 20,
  sextape_short: 30,
  sextape_long: 80,
  specialty: 'varies', // 100-150 depending on content
};
