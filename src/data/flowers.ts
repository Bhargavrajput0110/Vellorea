import { FlowerDesign } from '../types';

export const FLOWER_COLLECTIONS: FlowerDesign[] = [
  {
    id: 'nocturne-opulence',
    title: 'Nocturne Opulence',
    frenchTitle: 'Opulence Nocturne au Velours',
    category: 'maison-signatures',
    palette: 'crimson-noir',
    tagline: 'A dramatic, velvety symphony of midnight crimson, deep wine garden roses, and Japanese chocolate cosmos.',
    story: 'Conceived for grand candlelit evenings and dramatic interiors. This signature sculptural arrangement is built upon a foundation of rare Black Baccara Ecuadorian roses, accented with velvety crimson Ranunculus Cloni and trailing Italian ruscus conditioned in cold mineral water.',
    priceEstimate: 'Signature Reserve · ₹2,499',
    tier: 'Maison Private Reserve',
    image: 'https://images.unsplash.com/photo-1710505235775-fe00c617d95a?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1710505235775-fe00c617d95a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1676868198934-ef67ee2c808c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '65 cm',
      width: '50 cm'
    },
    vessel: 'Handcrafted Vellorea Suede Box in Midnight Onyx with 24k Gold Foil Stamp',
    scentProfile: {
      top: ['Crushed Pink Pepper', 'Black Plum'],
      heart: ['Damask Rose Otto', 'Burgundy Peony', 'Wild Cacao'],
      base: ['Smoked Agarwood', 'Dark Patchouli', 'Amber Honey'],
      intensity: 'Intoxicating & Rich'
    },
    stems: [
      { stemName: 'Black Baccara Garden Rose', variety: 'Rosa Grandiflora', origin: 'Cayambe Highlands, Ecuador', count: 14, conditionHours: 12, colorHex: '#4A1525' },
      { stemName: 'Ranunculus Cloni Hanoi Noir', variety: 'Ranunculus Asiaticus', origin: 'Sanremo, Riviera dei Fiori', count: 9, conditionHours: 8, colorHex: '#681D33' },
      { stemName: 'Japanese Chocolate Cosmos', variety: 'Cosmos Atrosanguineus', origin: 'Nagano Prefecture, Japan', count: 11, conditionHours: 6, colorHex: '#38161E' },
      { stemName: 'Double Dark Purple Sweet Pea', variety: 'Lathyrus Odoratus', origin: 'West Sussex, UK', count: 8, conditionHours: 6, colorHex: '#552140' },
      { stemName: 'Cascading Jasmine Vine', variety: 'Jasminum Polyanthum', origin: 'Grasse, France', count: 4, conditionHours: 10, colorHex: '#2B3D34' }
    ],
    occasionTags: ['Romantic Anniversary', 'Black-Tie Private Dinner', 'Architectural Statement'],
    inStockToday: true,
    featuredInPress: 'Featured in Architectural Digest · "Top 5 Botanical Centerpieces for Haute Living"',
    curatorNote: 'Our master florists select each Black Baccara at first morning crack to guarantee maximum velvety bloom fullness.'
  },
  {
    id: 'seraphic-dawn',
    title: 'Seraphic Dawn',
    frenchTitle: 'L’Aurore Séraphique d’Ivoire',
    category: 'maison-signatures',
    palette: 'ivory-seraphic',
    tagline: 'An ethereal cloud of French White Anemones, fragrant David Austin Patience roses, and pale trailing clematis.',
    story: 'Inspired by morning light filtering through the high archways of a Parisian loft. Seraphic Dawn uses solely alabaster, ivory, and faint parchment blooms, offering a meditative and serene sculptural presence.',
    priceEstimate: 'Signature Reserve · ₹2,199',
    tier: 'Atelier Signature',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '55 cm',
      width: '45 cm'
    },
    vessel: 'Florentine Ribbed Matte Porcelain Urn',
    scentProfile: {
      top: ['Morning Dew', 'Green Lemon Blossom'],
      heart: ['White Garden Rose', 'French Lilac', 'Ethereal Sweet Pea'],
      base: ['White Sandalwood', 'Clean Musks'],
      intensity: 'Delicate'
    },
    stems: [
      { stemName: 'David Austin Patience Rose', variety: 'English Garden Rose', origin: 'Albrighton, UK', count: 12, conditionHours: 14, colorHex: '#FBF8F0' },
      { stemName: 'French White Anemone Coronaria', variety: 'Anemone de Caen', origin: 'Hyères, France', count: 10, conditionHours: 8, colorHex: '#F4EFE6' },
      { stemName: 'Estonian White Astrantia', variety: 'Astrantia Major', origin: 'Tartu, Estonia', count: 8, conditionHours: 6, colorHex: '#EAE5DB' },
      { stemName: 'Alabaster Sweet Peas', variety: 'Lathyrus Odoratus', origin: 'Chiba, Japan', count: 12, conditionHours: 6, colorHex: '#FAF7F2' }
    ],
    occasionTags: ['Luxury Gifting', 'New Beginnings', 'Elegance & Sympathy'],
    inStockToday: true,
    curatorNote: 'Conditioned using chilled mineral water with botanical electrolytes to keep petals translucent and crisp.'
  },
  {
    id: 'cashmere-blush',
    title: 'Cashmere & Whispering Petals',
    frenchTitle: 'Pétales de Cachemire et Poudré',
    category: 'haute-romance',
    palette: 'blush-silk',
    tagline: 'Layers upon layers of Sarah Bernhardt peonies, vintage café roses, and trailing blush astilbe plumes.',
    story: 'Romanticism elevated to couture art. Each bloom is selected at half-open stage so that the lucky recipient experiences the blooming performance over 7 to 10 days in their sanctuary.',
    priceEstimate: 'Haute Couture · ₹2,799',
    tier: 'Haute Couture Edition',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1710505235775-fe00c617d95a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1676868198934-ef67ee2c808c?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '50 cm',
      width: '48 cm'
    },
    vessel: 'Handmade Smoked Quartz Glass Vase with Raw Silk Ribbon Wrap',
    scentProfile: {
      top: ['Bergamot Blossom', 'White Peach'],
      heart: ['Pink Peony', 'May Rose Grasse', 'Powdery Orris'],
      base: ['Bourbon Vanilla', 'Cashmere Musk'],
      intensity: 'Subtle & Powdery'
    },
    stems: [
      { stemName: 'Sarah Bernhardt Peony', variety: 'Paeonia Lactiflora', origin: 'Aalsmeer, Netherlands', count: 8, conditionHours: 12, colorHex: '#E8C5BC' },
      { stemName: 'Koko Loko Garden Rose', variety: 'Floribunda', origin: 'Oregon Valley, USA', count: 10, conditionHours: 10, colorHex: '#D1ADA3' },
      { stemName: 'Blush Astilbe Plumes', variety: 'Astilbe Arendsii', origin: 'Westland, Netherlands', count: 12, conditionHours: 8, colorHex: '#E8D4D0' },
      { stemName: 'Japanese Campanula', variety: 'Campanula Medium', origin: 'Nagano, Japan', count: 6, conditionHours: 7, colorHex: '#E2BFB7' }
    ],
    occasionTags: ['Romantic Declaration', 'Milestone Anniversary', 'Bridal Suite'],
    inStockToday: true,
    featuredInPress: 'Vogue France Wedding Edit',
    curatorNote: 'Tied with 4 meters of double-faced Italian velvet ribbon, sealed with hot gold wax stamped with the Vellorea monogram.'
  },
  {
    id: 'architectural-monolith',
    title: 'The Ikebana Monolith',
    frenchTitle: 'Le Monolithe Botanique Ikebana',
    category: 'architectural-ikebana',
    palette: 'earthy-terracotta',
    tagline: 'Sculptural Anthuriums, chocolate cymbidium orchids, and twisted kiwi branches arranged in avant-garde tension.',
    story: 'For the design connoisseur and modern gallery space. Stripped of traditional floral filler, every stem is positioned with strict architectural intent, honoring the Japanese philosophy of negative space and botanical lines.',
    priceEstimate: 'Sculptural Rare · ₹3,499',
    tier: 'Sculptural Rare',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1676868198934-ef67ee2c808c?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '75 cm',
      width: '38 cm'
    },
    vessel: 'Hand-thrown Terracotta & Volcanic Basalt Pedestal Dish',
    scentProfile: {
      top: ['Crushed Green Stem', 'Wild Fig Leaf'],
      heart: ['Dark Orchid', 'Smoked Vetiver'],
      base: ['Cedarwood Bark', 'Damp Earth'],
      intensity: 'Fresh & Green'
    },
    stems: [
      { stemName: 'Chocolate Cymbidium Orchid', variety: 'Cymbidium Hybrid', origin: 'Kyoto Highlands, Japan', count: 3, conditionHours: 12, colorHex: '#643928' },
      { stemName: 'Caramel Giant Anthurium', variety: 'Anthurium Andreanum', origin: 'Antioquia, Colombia', count: 5, conditionHours: 14, colorHex: '#B26F52' },
      { stemName: 'Sculpted Kiwi Vine Stems', variety: 'Actinidia Chinensis', origin: 'Marlborough, New Zealand', count: 4, conditionHours: 24, colorHex: '#4C3B2F' },
      { stemName: 'Velvet Calla Lily', variety: 'Zantedeschia Aethiopica', origin: 'Bloemfontein, South Africa', count: 6, conditionHours: 10, colorHex: '#8C4638' }
    ],
    occasionTags: ['Private Art Collectors', 'Executive Boardrooms', 'Architectural Residences'],
    inStockToday: true,
    curatorNote: 'Positioned using heavy bronze kenzan pins; holds water in a concealed volcanic basin for up to two weeks.'
  },
  {
    id: 'provencal-harvest-solstice',
    title: 'Provençal Solstice',
    frenchTitle: 'Solstice Doré de Haute Provence',
    category: 'maison-signatures',
    palette: 'earthy-terracotta',
    tagline: 'Sun-drenched honey dahlias, golden French garden roses, dried wheat sheaves, and Tuscan rosemary branches.',
    story: 'Warmth, generosity, and the golden hour over southern French hillsides. A lavish burst of butter-yellow garden roses, terra cotta dinnerplate dahlias, and wild herbs that fill any room with aromatic joy.',
    priceEstimate: 'Atelier Signature · ₹1,899',
    tier: 'Atelier Signature',
    image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '60 cm',
      width: '50 cm'
    },
    vessel: 'Aged Raw Terracotta Jar with Hand-Etched Laurel Wreath',
    scentProfile: {
      top: ['Bergamot Rind', 'Wild Tuscan Rosemary'],
      heart: ['Honeyed Garden Rose', 'Linden Blossom'],
      base: ['Dried Hay', 'Warm Terracotta', 'Beeswax'],
      intensity: 'Intoxicating & Rich'
    },
    stems: [
      { stemName: 'Café au Lait Dahlia', variety: 'Dahlia Pinnata', origin: 'Gironde, France', count: 7, conditionHours: 10, colorHex: '#E2BA9D' },
      { stemName: 'Golden Celebration Rose', variety: 'David Austin Shrub', origin: 'Wiltshire, UK', count: 9, conditionHours: 12, colorHex: '#D89E5A' },
      { stemName: 'Wild Tuscany Rosemary Stems', variety: 'Salvia Rosmarinus', origin: 'Florence, Italy', count: 8, conditionHours: 6, colorHex: '#4E5A44' },
      { stemName: 'Dried Organic Golden Rye', variety: 'Secale Cereale', origin: 'Bavaria, Germany', count: 14, conditionHours: 0, colorHex: '#C5A880' }
    ],
    occasionTags: ['Harvest Celebrations', 'Warm Hospitality', 'Country Estate Styling'],
    inStockToday: true,
    curatorNote: 'Infused with organic rosemary sprigs directly imported from small-batch herb farms in Chianti.'
  },
  {
    id: 'verdant-palais-greenhouse',
    title: 'Le Jardin Botanique Privé',
    frenchTitle: 'Le Jardin d’Hiver du Palais',
    category: 'architectural-ikebana',
    palette: 'verdant-emerald',
    tagline: 'Sculptural emerald monsteras, rare green lady slipper orchids, bells of Ireland, and forest maidenhair ferns.',
    story: 'A tribute to the majestic historic glasshouses of Paris and Kew Gardens. Pure verdure and chlorophyll poetry. For spaces that desire lush, vibrant nature without conventional floral pastels.',
    priceEstimate: 'Sculptural Rare · ₹2,699',
    tier: 'Sculptural Rare',
    image: 'https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '70 cm',
      width: '45 cm'
    },
    vessel: 'Dark Antiqued Bronze Goblet with Patina Finish',
    scentProfile: {
      top: ['Crushed Mint Leaf', 'Rain on Moss'],
      heart: ['Green Bellflower', 'Wet Fern Fronds'],
      base: ['Oakmoss', 'Cedar Needle'],
      intensity: 'Fresh & Green'
    },
    stems: [
      { stemName: 'Green Lady Slipper Orchid', variety: 'Paphiopedilum Insigne', origin: 'Assam, India', count: 4, conditionHours: 16, colorHex: '#738C61' },
      { stemName: 'Bells of Ireland', variety: 'Moluccella Laevis', origin: 'Leiden, Netherlands', count: 8, conditionHours: 8, colorHex: '#587A4F' },
      { stemName: 'Emerald Maidenhair Fern', variety: 'Adiantum Raddianum', origin: 'Black Forest, Germany', count: 6, conditionHours: 10, colorHex: '#3D5E3B' },
      { stemName: 'Miniature Monstera Deliciosa', variety: 'Araceae Stems', origin: 'Costa Rica Rainforest Reserve', count: 5, conditionHours: 12, colorHex: '#254427' }
    ],
    occasionTags: ['Minimalist Modern Living', 'Spa & Wellness Sanctuaries', 'Interior Design Statements'],
    inStockToday: true,
    curatorNote: 'Maintains radiant emerald vitality for over 18 days with gentle weekly misting.'
  },
  {
    id: 'grand-chateau-wedding',
    title: 'The Grand Château Gala Arch',
    frenchTitle: 'L’Arche Royale du Grand Château',
    category: 'grand-ceremonies',
    palette: 'blush-silk',
    tagline: 'Cascading floral installations of thousand-stem garden roses, cascading wisteria, and trailing jasmine vines.',
    story: 'For monumental matrimonial ceremonies, galas, and runway showcases. Our atelier transforms ballroom facades, estate pergolas, and tablescapes into living, breathing botanical wonderlands.',
    priceEstimate: 'Custom Atelier Project · From ₹18,999',
    tier: 'Haute Couture Edition',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '320 cm',
      width: '280 cm'
    },
    vessel: 'Custom Architectural Steel Rigging with Concealed Water Reservoirs',
    scentProfile: {
      top: ['Neroli Orange Blossom', 'Morning Magnolia'],
      heart: ['Heirloom Damask Rose', 'White Wisteria', 'Gardenia'],
      base: ['Precious Amber', 'Virginian Cedar'],
      intensity: 'Intoxicating & Rich'
    },
    stems: [
      { stemName: 'David Austin Keira & Constance', variety: 'English Garden Roses', origin: 'Shropshire, UK', count: 350, conditionHours: 24, colorHex: '#ECC8C0' },
      { stemName: 'White French Delphinium', variety: 'Delphinium Elatum', origin: 'Normandy, France', count: 120, conditionHours: 12, colorHex: '#F6F3EE' },
      { stemName: 'Trailing White Wisteria Sprays', variety: 'Wisteria Sinensis', origin: 'Loire Valley, France', count: 80, conditionHours: 18, colorHex: '#F0EBE3' },
      { stemName: 'Italian Silver Dollar Eucalyptus', variety: 'Eucalyptus Cinerea', origin: 'Sanremo, Italy', count: 180, conditionHours: 12, colorHex: '#7B8E85' }
    ],
    occasionTags: ['Luxury Weddings', 'Haute Couture Galas', 'Fashion Week Runways'],
    inStockToday: false,
    featuredInPress: 'Harper’s Bazaar Weddings · "Most Enchanting Ceremonial Florals"',
    curatorNote: 'Requires a 4-person senior floral team for 6 hours of on-site architectural styling.'
  },
  {
    id: 'preserved-everlasting-noire',
    title: 'The Eternal Relic',
    frenchTitle: 'La Relique Éternelle Sous Cloche',
    category: 'preserved-forever',
    palette: 'crimson-noir',
    tagline: 'Preserved Japanese black garden roses and gilded eucalyptus enclosed in a handcrafted blown glass cloche.',
    story: 'Botanical beauty paused in time. Treated through natural vegetable glycerin preservation, these stems require no water or sunlight, maintaining their supple velvety texture and deep plum-crimson hue for over three years.',
    priceEstimate: 'Maison Preserved · ₹3,299',
    tier: 'Maison Private Reserve',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1676868198934-ef67ee2c808c?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '38 cm',
      width: '24 cm'
    },
    vessel: 'Handblown Belgian Glass Cloche atop Turned Walnut Base with Brass Plaque',
    scentProfile: {
      top: ['Infused Dry Violet Leaf'],
      heart: ['Dark Preserved Rose Petal'],
      base: ['Warm Walnut Wood', 'Beeswax Polish'],
      intensity: 'Delicate'
    },
    stems: [
      { stemName: 'Glycerin-Preserved Black Rose', variety: 'Preserved Rosa Floribunda', origin: 'Tokyo Botanical Preservation Lab', count: 3, conditionHours: 0, colorHex: '#3D1520' },
      { stemName: '24K Gilded Eucalyptus Leaves', variety: 'Eucalyptus Populus', origin: 'Provence, France', count: 6, conditionHours: 0, colorHex: '#C5A880' },
      { stemName: 'Everlasting Lunaria Pods (Honesty)', variety: 'Lunaria Annua', origin: 'Sussex, UK', count: 5, conditionHours: 0, colorHex: '#EAE1D5' },
      { stemName: 'Cushion Forest Moss', variety: 'Leucobryum Glaucum', origin: 'Ardennes Forest, Belgium', count: 1, conditionHours: 0, colorHex: '#4A5B42' }
    ],
    occasionTags: ['Heirloom Gifting', 'Private Library Display', 'Luxury Corporate Keepsake'],
    inStockToday: true,
    curatorNote: 'Will endure indefinitely in dry interior ambient conditions. Never requires water or conditioning.'
  },
  {
    id: 'blue-orchid-grandeur',
    title: 'Blue Orchid & White Lily Cascade',
    frenchTitle: 'Cascade d’Orchidées Bleues et Lys Blancs',
    category: 'maison-signatures',
    palette: 'verdant-emerald',
    tagline: 'Exquisite rare blue Vanda orchids paired with fragrant Casablanca lilies in a couture wrap.',
    story: 'An extraordinary union of royal indigo orchids and pristine white lilies. Each stem is hydrated in chilled mineral spring water to ensure breathtaking longevity and pure sculptural contrast.',
    priceEstimate: 'Atelier Signature · ₹2,899',
    tier: 'Atelier Signature',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '62 cm',
      width: '45 cm'
    },
    vessel: 'Midnight Suede Wrap with 24k Gold Foil Stamp',
    scentProfile: {
      top: ['Oceanic Dew', 'White Freesia'],
      heart: ['Casablanca Lily', 'Royal Orchid'],
      base: ['Clean Amber', 'White Cedar'],
      intensity: 'Intoxicating & Rich'
    },
    stems: [
      { stemName: 'Blue Vanda Orchid', variety: 'Vanda Coerulea', origin: 'Chiang Mai, Thailand', count: 6, conditionHours: 12, colorHex: '#2B4C7E' },
      { stemName: 'Casablanca White Lily', variety: 'Lilium Orientalis', origin: 'Aalsmeer, Netherlands', count: 5, conditionHours: 10, colorHex: '#F7F5F0' },
      { stemName: 'Italian Silver Ruscus', variety: 'Ruscus Hypoglossum', origin: 'Liguria, Italy', count: 8, conditionHours: 8, colorHex: '#7B8E85' }
    ],
    occasionTags: ['Milestone Birthday', 'Congratulations', 'Executive Gifting'],
    inStockToday: true,
    curatorNote: 'Conditioned in pH 7.2 volcanic water for 14-day guaranteed freshness.'
  },
  {
    id: 'everlasting-crimson-box',
    title: 'Everlasting Love Red Rose Box',
    frenchTitle: 'Coffret Écrin de Roses Éternelles',
    category: 'haute-romance',
    palette: 'crimson-noir',
    tagline: '24 Dutch Black Baccara garden roses presented in our signature velvet round box.',
    story: 'The definitive romantic gesture. 24 hand-selected crimson roses conditioned in chilled mineral baths, arranged with precision in our Parisian black velvet hatbox with gold embossing.',
    priceEstimate: 'Haute Edition · ₹2,999',
    tier: 'Haute Couture Edition',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1710505235775-fe00c617d95a?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '35 cm',
      width: '32 cm'
    },
    vessel: 'Signature Vellorea Charcoal Velvet Hatbox',
    scentProfile: {
      top: ['Damask Rose Oil', 'Pink Peppercorn'],
      heart: ['Velvet Rose Petal', 'Wild Honey'],
      base: ['Smoked Oak', 'French Amber'],
      intensity: 'Intoxicating & Rich'
    },
    stems: [
      { stemName: 'Black Baccara Garden Rose', variety: 'Rosa Grandiflora', origin: 'Cayambe Highlands, Ecuador', count: 24, conditionHours: 12, colorHex: '#4A1525' }
    ],
    occasionTags: ['Romantic Anniversary', 'Proposals', 'Valentine’s Day'],
    inStockToday: true,
    curatorNote: 'Arrives in our custom insulated velvet travel box with ribbon seal.'
  },
  {
    id: 'sunflower-solstice-couture',
    title: 'Yellow Muse Sunflower Couture Box',
    frenchTitle: 'Écrin Solaire aux Tournesols de Toscane',
    category: 'maison-signatures',
    palette: 'earthy-terracotta',
    tagline: 'Radiant golden Tuscan sunflowers, peach English roses, and fragrant garden herbs.',
    story: 'A sunlit burst of pure warmth and joy. Inspired by the golden light of Tuscan summers, this arrangement combines organic sunflowers with soft peach English shrub roses.',
    priceEstimate: 'Atelier Signature · ₹1,699',
    tier: 'Atelier Signature',
    image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1200&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1200&q=85'
    ],
    dimensions: {
      height: '42 cm',
      width: '36 cm'
    },
    vessel: 'Handcrafted Terracotta Ceramic Jar',
    scentProfile: {
      top: ['Sunlit Honey', 'Bergamot'],
      heart: ['Sunflower Pollen', 'Peach Shrub Rose'],
      base: ['Wild Thyme', 'Cedar'],
      intensity: 'Fresh & Green'
    },
    stems: [
      { stemName: 'Tuscan Sunflower', variety: 'Helianthus Annuus', origin: 'Siena, Italy', count: 6, conditionHours: 8, colorHex: '#E5A93C' },
      { stemName: 'Peach Shrub Rose', variety: 'David Austin Roald Dahl', origin: 'Wiltshire, UK', count: 8, conditionHours: 10, colorHex: '#F2B988' },
      { stemName: 'Garden Herbarium', variety: 'Salvia & Rosemary', origin: 'Provence, France', count: 6, conditionHours: 6, colorHex: '#526947' }
    ],
    occasionTags: ['Birthday Celebration', 'Get Well Soon', 'Housewarming'],
    inStockToday: true,
    curatorNote: 'Picked at first dawn to ensure optimal petal hydration and vibrant golden petals.'
  }
];

