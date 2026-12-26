export type ServiceCategoryId = 'hair' | 'nails' | 'makeup' | 'grooming';
export type GalleryCategoryId = 'all' | 'interior' | 'products' | 'nails';

export interface SalonService {
  id: string;
  category: ServiceCategoryId;
  name: string;
  description: string;
  priceLabel: string;
  duration: string;
}

export interface ServiceCategoryMeta {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  summary: string;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
}

export interface SalonReview {
  id: string;
  name: string;
  rating: number;
  service: string;
  text: string;
  dateLabel: string;
  isFeatured?: boolean;
  photoPlaceholder?: {
    title: string;
    caption: string;
  };
  isUserSubmitted?: boolean;
}

export const SALON_INFO = {
  name: 'Heaven Unisex Salon',
  shortCity: 'New Amritsar Colony',
  address: 'SCF - 41, B-Block Market, Upstairs Bank of Baroda, New Amritsar Colony, Amritsar, Punjab 143006',
  phoneDisplay: '+91 95306 28919',
  phoneLocal: '095306 28919',
  phoneHref: 'tel:+919530628919',
  whatsappDigits: '919530628919',
  hours: 'Mon–Sun: 10:00 AM – 8:30 PM',
  baseRating: 4.7,
  baseReviewCount: 179,
  heroImage: '/assets/aistudio/InShot_20261226_160431469_1a5ef94e.jpg',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Bank%20of%20Baroda%20B-Block%20Market%20New%20Amritsar%20Colony%20Amritsar%20Punjab%20143006&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=SCF+41+B-Block+Market+Bank+of+Baroda+New+Amritsar+Colony+Amritsar+Punjab+143006',
} as const;

export const SERVICE_CATEGORIES: ServiceCategoryMeta[] = [
  {
    id: 'hair',
    label: 'Hair Care & Styling',
    shortLabel: 'Hair Care',
    summary: 'Tailored cuts, nourishing L’Oréal hair spas, frizz-taming treatments, and luminous colour artistry.',
  },
  {
    id: 'nails',
    label: 'Nail Studio',
    shortLabel: 'Nail Studio',
    summary: 'High-gloss chrome finishes, crisp French tips, bespoke nail art, and restorative manicures & pedicures.',
  },
  {
    id: 'makeup',
    label: 'Makeup & Skin',
    shortLabel: 'Makeup & Skin',
    summary: 'Photogenic bridal and party artistry paired with Lotus Professional Goldsheen and botanical skin rituals.',
  },
  {
    id: 'grooming',
    label: 'Grooming (Unisex)',
    shortLabel: 'Grooming',
    summary: 'Sharp modern haircuts, precision beard sculpting, and revitalizing facial spas designed for every guest.',
  },
];

// Easy-to-edit estimated pricing & durations for Heaven Unisex Salon
export const SALON_SERVICES: SalonService[] = [
  // Hair Care & Styling
  {
    id: 'hair-cut',
    category: 'hair',
    name: 'Precision Haircut',
    description: 'Consultation-led cut, soothing wash, and signature blowout finish.',
    priceLabel: '₹600 – ₹1,200',
    duration: '45 min',
  },
  {
    id: 'hair-spa',
    category: 'hair',
    name: 'Hair Spa (L’Oréal Professionnel)',
    description: 'Deep moisture infusion, steam therapy, and relaxing scalp massage.',
    priceLabel: '₹1,200 – ₹2,200',
    duration: '60 min',
  },
  {
    id: 'hair-keratin',
    category: 'hair',
    name: 'Keratin Treatment',
    description: 'Protein smoothing system that tames frizz and boosts mirror shine.',
    priceLabel: '₹4,500+',
    duration: '2.5 hrs',
  },
  {
    id: 'hair-nanoplastia',
    category: 'hair',
    name: 'Nanoplastia (Neoplasia)',
    description: 'Formaldehyde-free amino smoothing for silky, naturally sleek hair.',
    priceLabel: '₹5,500+',
    duration: '3 hrs',
  },
  {
    id: 'hair-global-color',
    category: 'hair',
    name: 'Global Coloring',
    description: 'Rich ammonia-free Inoa and Salon Colour crème shades for full coverage.',
    priceLabel: '₹3,200+',
    duration: '2 hrs',
  },
  {
    id: 'hair-highlights',
    category: 'hair',
    name: 'Highlights & Balayage',
    description: 'Hand-placed dimension crafted with bond-protecting Smartbond care.',
    priceLabel: '₹3,800+',
    duration: '2.5 hrs',
  },
  {
    id: 'hair-blowdry',
    category: 'hair',
    name: 'Blowdry & Hairdos',
    description: 'Bouncy salon blowouts, sleek presses, waves, and occasion updos.',
    priceLabel: '₹700 – ₹1,800',
    duration: '45 min',
  },

  // Nail Studio
  {
    id: 'nail-chrome',
    category: 'nails',
    name: 'Chrome Nails',
    description: 'Mirror-sheen pearl, blue, or gold chrome finish over durable gel polish.',
    priceLabel: '₹1,400+',
    duration: '60 min',
  },
  {
    id: 'nail-french',
    category: 'nails',
    name: 'French Tips',
    description: 'Timeless sheer nude base with crisp white, metallic, or V-tip detailing.',
    priceLabel: '₹1,100+',
    duration: '55 min',
  },
  {
    id: 'nail-extensions',
    category: 'nails',
    name: 'Nail Art & Extensions',
    description: 'Custom sculpted extensions with zebra, floral, glitter, and rhinestone art.',
    priceLabel: '₹1,800 – ₹3,200',
    duration: '90 min',
  },
  {
    id: 'nail-gel',
    category: 'nails',
    name: 'Gel Polish',
    description: 'Chip-resistant high-gloss colour with gentle cuticle preparation.',
    priceLabel: '₹800+',
    duration: '40 min',
  },
  {
    id: 'nail-mani-pedi',
    category: 'nails',
    name: 'Manicure & Pedicure',
    description: 'Warm soak, exfoliation, soothing massage, and tidy polish in our lounge.',
    priceLabel: '₹1,100 – ₹1,900',
    duration: '75 min',
  },

  // Makeup & Skin
  {
    id: 'makeup-bridal',
    category: 'makeup',
    name: 'Bridal & Party Makeup',
    description: 'Long-wear editorial glam personalized to your outfit, features, and lighting.',
    priceLabel: '₹3,500 – ₹18,000',
    duration: '2 hrs',
  },
  {
    id: 'makeup-hd',
    category: 'makeup',
    name: 'HD Makeup',
    description: 'Seamless, camera-ready complexion with soft sculpting and luminous finish.',
    priceLabel: '₹4,500+',
    duration: '90 min',
  },
  {
    id: 'skin-facial',
    category: 'makeup',
    name: 'Luxury Facials (Goldsheen / Lotus Professional)',
    description: 'Radiance-boosting gold lustre therapy tailored for dull or fatigued skin.',
    priceLabel: '₹1,800 – ₹3,200',
    duration: '75 min',
  },
  {
    id: 'skin-dtan',
    category: 'makeup',
    name: 'D-Tan & Cleanup',
    description: 'Gentle sun-tan removal, pore purification, and hydrating botanical mask.',
    priceLabel: '₹800 – ₹1,500',
    duration: '45 min',
  },

  // Grooming (Unisex)
  {
    id: 'groom-beard',
    category: 'grooming',
    name: 'Beard Styling',
    description: 'Razor-crisp linework, balanced fade sculpting, and conditioning beard oil.',
    priceLabel: '₹350 – ₹550',
    duration: '25 min',
  },
  {
    id: 'groom-haircut',
    category: 'grooming',
    name: 'Men’s Haircut',
    description: 'Classic scissor cuts, modern fades, relaxing wash, and matte or gloss style.',
    priceLabel: '₹400 – ₹700',
    duration: '35 min',
  },
  {
    id: 'groom-facial',
    category: 'grooming',
    name: 'Facial & Spa',
    description: 'Active charcoal detox cleanup, neck massage, and restorative scalp spa.',
    priceLabel: '₹1,200 – ₹2,400',
    duration: '60 min',
  },
];

export const GALLERY_FILTERS: { id: GalleryCategoryId; label: string }[] = [
  { id: 'all', label: 'All Spaces' },
  { id: 'interior', label: 'Salon Interior' },
  { id: 'products', label: 'Products' },
  { id: 'nails', label: 'Nail Art' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'styling-floor',
    category: 'interior',
    categoryLabel: 'Main Styling Floor',
    title: 'Main Styling Floor',
    subtitle: 'Spacious brown & cream styling chairs, full-height mirrors, and L’Oréal Professionnel Paris hair spa ambiance.',
    imageUrl: '/assets/aistudio/InShot_20261226_160431469_1a5ef94e.jpg',
    alt: 'Main styling floor inside Heaven Unisex Salon featuring brown and cream chairs, tall mirrors, and L’Oréal Professionnel hair spa display.',
    orientation: 'landscape',
  },
  {
    id: 'wash-lounge',
    category: 'interior',
    categoryLabel: 'Wash & Pedicure Lounge',
    title: 'Wash & Pedicure Lounge',
    subtitle: 'Relaxing botanical green grass wall, warm Edison pendant lights, dark grey wash station, and plush pedicure chairs.',
    imageUrl: '/assets/aistudio/InShot_20261226_160403963_1cf91ec7.jpg',
    alt: 'Wash and pedicure lounge with botanical green wall, warm Edison pendant lights, dark grey reclining shampoo stations, and pedicure chair.',
    orientation: 'portrait',
  },
  {
    id: 'product-bar',
    category: 'products',
    categoryLabel: 'Premium Product Bar',
    title: 'Premium Product Bar',
    subtitle: 'Authentic professional brands on display: Lotus Professional Goldsheen, L’Oréal Smartbond, and Salon Colour & Care.',
    imageUrl: '/assets/aistudio/InShot_20261226_160456178_fcb5cde4.jpg',
    alt: 'Retail and treatment shelf displaying Lotus Professional Goldsheen facial kits, L’Oréal Smartbond, Salon Hair Colour crème, and Argan oil.',
    orientation: 'portrait',
  },
  {
    id: 'nail-art',
    category: 'nails',
    categoryLabel: 'Signature Nail Art',
    title: 'Signature Nail Art',
    subtitle: 'Intricate French tip, fine glitter, rhinestone, and zebra-print nail extensions crafted in-house.',
    imageUrl: '/assets/aistudio/InShot_20261226_160339412_1c2af739.jpg',
    alt: 'Close-up of custom nail extensions featuring crisp white French tips, glitter swoosh accents, and zebra-print feature nails.',
    orientation: 'portrait',
  },
];

export const TIME_SLOTS: string[] = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
  '08:00 PM',
];

export const FEATURED_REVIEWS: SalonReview[] = [
  {
    id: 'rev-gania',
    name: 'Gania Bedi',
    rating: 5,
    service: 'Nanoplastia (Neoplasia) & Nails',
    text: 'I had two services at the salon, for my hair and nails and the results were fantastic. They did neoplasia for my hair and the results were amazing.',
    dateLabel: 'Google Review',
    isFeatured: true,
  },
  {
    id: 'rev-rimpy',
    name: 'Rimpy Aulakh',
    rating: 5,
    service: 'Chrome Nails',
    text: 'I had a good experience. The girl got talent. She did great chrome on my nails. She recommended me a good shade as well.',
    dateLabel: 'Google Review',
    isFeatured: true,
    photoPlaceholder: {
      title: 'Blue Chrome Nails · Floral Accent',
      caption: 'Client look photo slot',
    },
  },
  {
    id: 'rev-neeraj',
    name: 'Neeraj Verma',
    rating: 5,
    service: 'Hairdo & Makeup',
    text: 'Wonderful hairdo and makeup and everyone is very kind. They will suggest you everything according to you—like I was very confused but they helped me beautifully.',
    dateLabel: 'Google Review',
    isFeatured: true,
  },
];

export const REVIEWS_STORAGE_KEY = 'heaven_salon_user_reviews_v1';
