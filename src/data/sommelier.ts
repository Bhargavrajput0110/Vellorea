export interface AtelierMood {
  id: string;
  name: string;
  frenchTitle: string;
  tagline: string;
  vibeDescription: string;
  heroImage: string;
  paletteColors: { name: string; hex: string }[];
  scentNotes: {
    top: string;
    heart: string;
    base: string;
  };
  keyStems: string[];
  recommendedVessel: string;
  tierRange: string;
  soundscapeVibe: string;
}

export const ATELIER_MOODS: AtelierMood[] = [
  {
    id: 'velours-nocturne',
    name: 'Velours Nocturne',
    frenchTitle: 'Le Mystère du Rouge Noir',
    tagline: 'Deep crimson garden roses, Japanese chocolate cosmos, and midnight plum velvet ribbons.',
    vibeDescription: 'Designed for intimate candlelit salons, grand architectural spaces, and unapologetic declarations of passion. Rich, brooding, and deeply fragrant with crushed damask rose and agarwood.',
    heroImage: 'https://images.unsplash.com/photo-1710505235775-fe00c617d95a?auto=format&fit=crop&w=800&q=80',
    paletteColors: [
      { name: 'Onyx Velvet', hex: '#161917' },
      { name: 'Black Baccara', hex: '#441421' },
      { name: 'Burgundy Plum', hex: '#631B30' },
      { name: 'Antique Gold', hex: '#C5A880' }
    ],
    scentNotes: {
      top: 'Pink Pepper & Dark Currant',
      heart: 'Damascena Rose Otto & Black Orchid',
      base: 'Smoked Agarwood & Honey Amber'
    },
    keyStems: ['Black Baccara Roses', 'Ranunculus Cloni Hanoi Noir', 'Chocolate Cosmos', 'Cascading Jasmine'],
    recommendedVessel: 'Vellorea Hand-Stitched Midnight Suede Hatbox with 24k Gold Seal',
    tierRange: 'Bespoke Consultation · From $340',
    soundscapeVibe: 'Chopin Nocturnes in minor keys, soft rain against tall Parisian French windows'
  },
  {
    id: 'aurore-etheree',
    name: 'L’Aurore Éthérée',
    frenchTitle: 'Douceur d’Ivoire et de Rosée',
    tagline: 'Alabaster peonies, translucent French anemones, and pale sweet peas reflecting dawn light.',
    vibeDescription: 'Quiet luxury embodied. A meditative cloud of pristine whites, creams, and whispered linen tones. Ideal for peaceful sanctuaries, modern gallery penthouses, and reverent celebrations.',
    heroImage: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80',
    paletteColors: [
      { name: 'Parchment Silk', hex: '#FAF7F2' },
      { name: 'Champagne Cream', hex: '#F0E7D8' },
      { name: 'Whispering Ash', hex: '#C7C2BA' },
      { name: 'Olive Leaf', hex: '#728075' }
    ],
    scentNotes: {
      top: 'Morning Dew & Crisp Pear',
      heart: 'David Austin White Rose & French Lilac',
      base: 'White Sandalwood & Clean Linen'
    },
    keyStems: ['David Austin Patience Roses', 'White Anemone de Caen', 'Sweet Pea Alabaster', 'Clematis Montana'],
    recommendedVessel: 'Florentine Ribbed Matte Porcelain Flacon',
    tierRange: 'Bespoke Consultation · From $290',
    soundscapeVibe: 'Claude Debussy Clair de Lune, gentle morning light filtering through linen curtains'
  },
  {
    id: 'jardin-provencal',
    name: 'Jardin Provençal',
    frenchTitle: 'Chaleur Dorée & Herbes Sauvages',
    tagline: 'Café au Lait dahlias, honeyed garden roses, Tuscan rosemary, and dried golden rye.',
    vibeDescription: 'Evoking the late summer golden hour over the limestone hills of Luberon. Generous, architectural, and aromatic with crushed culinary herbs and honeyed petals.',
    heroImage: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=800&q=80',
    paletteColors: [
      { name: 'Tuscan Terracotta', hex: '#B86A4C' },
      { name: 'Warm Honey Gold', hex: '#D6A35E' },
      { name: 'Café Silk', hex: '#E2BA9D' },
      { name: 'Olive Verdure', hex: '#5E6B56' }
    ],
    scentNotes: {
      top: 'Bergamot Rind & Wild Rosemary',
      heart: 'Honeyed Shrub Rose & Linden Blossom',
      base: 'Sun-warmed Terracotta & Dry Hay'
    },
    keyStems: ['Café au Lait Dahlias', 'Golden Celebration Rose', 'Wild Chianti Rosemary', 'Dried Golden Rye Sheaves'],
    recommendedVessel: 'Handmade Italian Raw Terracotta Jar with Laurel Relief',
    tierRange: 'Bespoke Consultation · From $275',
    soundscapeVibe: 'Acoustic nylon guitar, chirping cicadas in ancient olive groves'
  },
  {
    id: 'architectural-ikebana',
    name: 'Avant-Garde Ikebana',
    frenchTitle: 'L’Art de l’Espace et de la Ligne',
    tagline: 'Caramel giant anthuriums, twisted kiwi vines, and sculptural chocolate cymbidium orchids.',
    vibeDescription: 'For connoisseurs who view floristry as fine sculpture. Rejecting decorative clutter in favor of dramatic angles, negative space, and botanical silhouettes.',
    heroImage: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=800&q=80',
    paletteColors: [
      { name: 'Volcanic Basalt', hex: '#212423' },
      { name: 'Caramel Rust', hex: '#9E5B3E' },
      { name: 'Deep Ochre', hex: '#C28448' },
      { name: 'Bronze Patina', hex: '#636E58' }
    ],
    scentNotes: {
      top: 'Crushed Fig Leaf & Green Sap',
      heart: 'Dark Terrestrial Orchid & Smoked Vetiver',
      base: 'Cedar Bark & Damp River Stone'
    },
    keyStems: ['Chocolate Cymbidium Orchids', 'Giant Caramel Anthuriums', 'Sculpted Kiwi Vine', 'Calla Lily Noir'],
    recommendedVessel: 'Heavy Volcanic Basalt Pedestal Dish with Bronze Kenzan Pins',
    tierRange: 'Bespoke Consultation · From $380',
    soundscapeVibe: 'Minimalist ambient drone, water dripping in an authentic Kyoto temple garden'
  },
  {
    id: 'chateau-grandeur',
    name: 'Château Grandeur',
    frenchTitle: 'La Galerie des Glaces Royale',
    tagline: 'Monumental installations of David Austin Keira roses, French wisteria, and cascading jasmine.',
    vibeDescription: 'Bespoke architectural florals designed for grand estates, galas, and matrimonial ceremonies that demand breathtaking theatrical scale and unforgettable fragrance.',
    heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    paletteColors: [
      { name: 'Royal Ivory', hex: '#FAF8F4' },
      { name: 'Petale Blush', hex: '#E5C0BA' },
      { name: 'Gilded Brass', hex: '#C5A880' },
      { name: 'Italian Sage', hex: '#77887E' }
    ],
    scentNotes: {
      top: 'Neroli Blossom & Magnolia Dew',
      heart: 'English Damask Rose & Wisteria Bloom',
      base: 'Precious Amber & Virginian Cedar'
    },
    keyStems: ['David Austin Keira Roses', 'French Delphinium Blanc', 'Cascading Wisteria', 'Italian Silver Eucalyptus'],
    recommendedVessel: 'Architectural Urns and Grand Table Runners with Gilded Candelabras',
    tierRange: 'Custom Atelier Project · From $4,500',
    soundscapeVibe: 'Vivaldi Four Seasons (Spring) played by a live chamber string quartet'
  }
];

export const DAWN_ARRIVALS = [
  { stem: 'David Austin Juliet Garden Roses', origin: 'Shropshire, UK', status: 'Conditioned at 4:30 AM', stemsAvailable: 48 },
  { stem: 'Ranunculus Cloni Hanoi Noir', origin: 'Sanremo, Italy', status: 'Arrived via Direct Chilled Courier', stemsAvailable: 35 },
  { stem: 'French White Anemone de Caen', origin: 'Hyères, France', status: 'Mineral Water Hydration Active', stemsAvailable: 60 },
  { stem: 'Japanese Chocolate Cosmos', origin: 'Nagano, Japan', status: 'Rare Auction Lot · 18 Stems Reserved', stemsAvailable: 18 },
  { stem: 'Café au Lait Dinnerplate Dahlias', origin: 'Gironde, France', status: 'Peak Bloom Selected', stemsAvailable: 42 }
];

