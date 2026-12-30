import { FlowerDesign } from '../types';

export interface FloralUniverse {
  id: string;
  number: string;
  label: string;
  title: string;
  frenchTitle: string;
  headlineLines: [string, string];
  headlineItalic: string;
  subtitle: string;
  watermark: string;
  image: string;
  isDark: boolean;
  bgGradient: string;
  radialGlow: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  ribbonColor: string;
  ribbonHighlight: string;
  petalColors: string[];
  price: string;
  originalPrice: string;
  priceNum: number;
  origin: string;
  bloomLife: string;
  stems: string[];
  scentNotes: {
    top: string;
    heart: string;
    base: string;
  };
}

export const FLORAL_UNIVERSES: FloralUniverse[] = [
  {
    id: 'eternal-roses',
    number: '01',
    label: '01 — ETERNAL ROSES',
    title: 'Eternal Roses',
    frenchTitle: 'Roses Éternelles de Velours',
    headlineLines: ['LOVE', 'IN FULL'],
    headlineItalic: 'bloom.',
    subtitle: 'Some feelings are too beautiful for words.',
    watermark: 'Roses',
    image: '/bouquets/eternal-roses.webp',
    isDark: true,
    bgGradient: 'radial-gradient(circle at 52% 45%, #A3143A 0%, #6A0722 48%, #3A0212 100%)',
    radialGlow: 'rgba(244, 63, 94, 0.25)',
    textColor: '#FAF7F2',
    mutedColor: 'rgba(250, 247, 242, 0.72)',
    accentColor: '#F9C6D0',
    ribbonColor: '#E11D48',
    ribbonHighlight: '#FDA4AF',
    petalColors: ['#9F1239', '#BE123C', '#E11D48', '#4C0519', '#FB7185'],
    price: '₹3,499',
    originalPrice: '₹4,199',
    priceNum: 3499,
    origin: 'Cayambe Highlands & Sanremo',
    bloomLife: '12–14 Days',
    stems: ['Black Baccara Garden Rose', 'Velvet Freedom Rose', 'Deep Crimson Ranunculus'],
    scentNotes: {
      top: 'Crushed Pink Pepper',
      heart: 'Damask Rose Otto',
      base: 'Smoked Amber & Oud',
    },
  },
  {
    id: 'peony-dreams',
    number: '02',
    label: '02 — PEONY DREAMS',
    title: 'Peony Dreams',
    frenchTitle: 'Rêve de Pivoines Rosées',
    headlineLines: ['SOFTNESS', 'IN EVERY'],
    headlineItalic: 'petal.',
    subtitle: 'Delicate layers of blush, gathered at first light.',
    watermark: 'Peonies',
    image: '/bouquets/peony-dreams.webp',
    isDark: false,
    bgGradient: 'radial-gradient(circle at 50% 45%, #FFF4F7 0%, #FBE3EA 52%, #F4CED9 100%)',
    radialGlow: 'rgba(219, 112, 147, 0.18)',
    textColor: '#2E131D',
    mutedColor: 'rgba(46, 19, 29, 0.68)',
    accentColor: '#9D3B5A',
    ribbonColor: '#D67B97',
    ribbonHighlight: '#FBCFE8',
    petalColors: ['#F9A8D4', '#F472B6', '#FBCFE8', '#E8A5B8', '#FCE7F3'],
    price: '₹2,899',
    originalPrice: '₹3,499',
    priceNum: 2899,
    origin: 'Aalsmeer Royal Estates',
    bloomLife: '10–12 Days',
    stems: ['Sarah Bernhardt Peony', 'Blush O’Hara Rose', 'Sweet Pea Silk'],
    scentNotes: {
      top: 'White Peach & Dew',
      heart: 'French Peony Silk',
      base: 'Soft White Musk',
    },
  },
  {
    id: 'golden-solstice',
    number: '03',
    label: '03 — GOLDEN SOLSTICE',
    title: 'Golden Solstice',
    frenchTitle: 'Solstice Doré de Provence',
    headlineLines: ['WARMTH', 'IN PURE'],
    headlineItalic: 'gold.',
    subtitle: 'Radiant sun-drenched stems that brighten any room.',
    watermark: 'Solstice',
    image: '/bouquets/golden-solstice.webp',
    isDark: false,
    bgGradient: 'radial-gradient(circle at 50% 45%, #FFFBF0 0%, #F8E8C2 54%, #EED59C 100%)',
    radialGlow: 'rgba(217, 158, 38, 0.2)',
    textColor: '#2B1F0B',
    mutedColor: 'rgba(43, 31, 11, 0.68)',
    accentColor: '#9A6B16',
    ribbonColor: '#C8962E',
    ribbonHighlight: '#FDE68A',
    petalColors: ['#FBBF24', '#F59E0B', '#FDE68A', '#D97706', '#FEF3C7'],
    price: '₹2,499',
    originalPrice: '₹2,999',
    priceNum: 2499,
    origin: 'Haute-Provence Sunfields',
    bloomLife: '10–14 Days',
    stems: ['Sunrich Gold Sunflower', 'Golden Celebration Rose', 'Wild Chamomile'],
    scentNotes: {
      top: 'Sicilian Bergamot',
      heart: 'Warm Mimosa & Honey',
      base: 'Sunlit Cedarwood',
    },
  },
  {
    id: 'lavender-whisper',
    number: '04',
    label: '04 — LAVENDER WHISPER',
    title: 'Lavender Whisper',
    frenchTitle: 'Murmure de Lavande',
    headlineLines: ['BEAUTY', 'IN THE'],
    headlineItalic: 'quiet.',
    subtitle: 'A moment of calm, wrapped in fragrant blooms.',
    watermark: 'Lavender',
    image: '/bouquets/lavender-whisper.webp',
    isDark: true,
    bgGradient: 'radial-gradient(circle at 52% 45%, #9B86CC 0%, #6A569C 48%, #3F3166 100%)',
    radialGlow: 'rgba(196, 181, 253, 0.26)',
    textColor: '#FAF8FF',
    mutedColor: 'rgba(250, 248, 255, 0.74)',
    accentColor: '#DDD6FE',
    ribbonColor: '#A78BFA',
    ribbonHighlight: '#EDE9FE',
    petalColors: ['#C4B5FD', '#A78BFA', '#8B5CF6', '#DDD6FE', '#6D28D9'],
    price: '₹2,699',
    originalPrice: '₹3,299',
    priceNum: 2699,
    origin: 'Valensole Plateau, France',
    bloomLife: '14+ Days',
    stems: ['Fine Provence Lavender', 'Violet Lisianthus', 'Ocean Song Lilac Rose'],
    scentNotes: {
      top: 'Crushed Lavender Leaf',
      heart: 'Iris & Wild Violet',
      base: 'Tonka & Velvet Moss',
    },
  },
  {
    id: 'pure-elegance',
    number: '05',
    label: '05 — PURE ELEGANCE',
    title: 'Pure Elegance',
    frenchTitle: 'Élégance Pure de Lys',
    headlineLines: ['PURITY', 'IN EVERY'],
    headlineItalic: 'bloom.',
    subtitle: 'Elegance needs no explanation.',
    watermark: 'Lilies',
    image: '/bouquets/pure-elegance.webp',
    isDark: false,
    bgGradient: 'radial-gradient(circle at 50% 45%, #FAF9F5 0%, #EEECE3 54%, #E1DFD3 100%)',
    radialGlow: 'rgba(156, 163, 143, 0.2)',
    textColor: '#1E221D',
    mutedColor: 'rgba(30, 34, 29, 0.65)',
    accentColor: '#6D6857',
    ribbonColor: '#9E9583',
    ribbonHighlight: '#E7E4D9',
    petalColors: ['#FFFFFF', '#F5F5F0', '#DCE2D6', '#E5E1D6', '#C8CFC2'],
    price: '₹3,199',
    originalPrice: '₹3,799',
    priceNum: 3199,
    origin: 'Albrighton & Hyères',
    bloomLife: '12–15 Days',
    stems: ['Casablanca White Lily', 'Ivory Clooney Ranunculus', 'Silver Dollar Eucalyptus'],
    scentNotes: {
      top: 'Eucalyptus Mist',
      heart: 'White Casablanca Lily',
      base: 'Cashmere Sandalwood',
    },
  },
  {
    id: 'coral-reverie',
    number: '06',
    label: '06 — CORAL REVERIE',
    title: 'Coral Reverie',
    frenchTitle: 'Rêverie Corail au Crépuscule',
    headlineLines: ['PASSION', 'IN SOFT'],
    headlineItalic: 'glow.',
    subtitle: 'Velvet peach and coral tones kissed by sunset.',
    watermark: 'Coral',
    image: '/bouquets/coral-reverie.webp',
    isDark: false,
    bgGradient: 'radial-gradient(circle at 50% 45%, #FFF4EE 0%, #FADCD0 52%, #F1C4B2 100%)',
    radialGlow: 'rgba(234, 114, 84, 0.2)',
    textColor: '#351811',
    mutedColor: 'rgba(53, 24, 17, 0.68)',
    accentColor: '#B54B33',
    ribbonColor: '#D96B4F',
    ribbonHighlight: '#FED7AA',
    petalColors: ['#FDA4AF', '#FB923C', '#FDBA74', '#F87171', '#FFEDD5'],
    price: '₹2,999',
    originalPrice: '₹3,599',
    priceNum: 2999,
    origin: 'Ligurian Riviera Glasshouses',
    bloomLife: '10–12 Days',
    stems: ['Coral Charm Peony', 'Juliet Peach Garden Rose', 'Apricot Ranunculus'],
    scentNotes: {
      top: 'Blood Orange & Apricot',
      heart: 'Coral Peony & Tea Rose',
      base: 'Warm Vanilla Bean',
    },
  },
];

export function universeToFlowerDesign(u: FloralUniverse): FlowerDesign {
  return {
    id: u.id,
    title: u.title,
    frenchTitle: u.frenchTitle,
    category: 'maison-signatures',
    palette: u.isDark ? 'crimson-noir' : 'blush-silk',
    tagline: u.subtitle,
    story: `From our ${u.label} universe — ${u.subtitle} Harvested at dawn from ${u.origin} and conditioned 12 hours in chilled mineral water.`,
    priceEstimate: u.price,
    tier: 'Haute Couture Edition',
    image: u.image,
    galleryImages: [u.image],
    dimensions: { height: '55 cm', width: '42 cm' },
    vessel: `Hand-tied with ${u.title} couture satin ribbon & Vellorea wax seal`,
    scentProfile: {
      top: [u.scentNotes.top],
      heart: [u.scentNotes.heart],
      base: [u.scentNotes.base],
      intensity: 'Delicate',
    },
    stems: u.stems.map((s, idx) => ({
      stemName: s,
      variety: 'Couture Reserve',
      origin: u.origin,
      count: 6 + idx * 2,
      conditionHours: 12,
      colorHex: u.petalColors[idx % u.petalColors.length],
    })),
    occasionTags: ['Signature Gift', 'Bespoke Atelier', 'Same-Day Delivery'],
    inStockToday: true,
    curatorNote: `Curated from our ${u.label} universe. Conditioned 12 hours in chilled mineral water.`,
  };
}
