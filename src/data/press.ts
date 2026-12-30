export interface PressQuote {
  publication: string;
  quote: string;
  city: string;
  year: string;
}

export const PRESS_ACCLAIM: PressQuote[] = [
  {
    publication: 'Architectural Digest',
    quote: 'Vellorea treats floriculture not as fleeting decorative accessory, but as monumental living sculpture worthy of the world’s most refined private residences.',
    city: 'Paris & New York',
    year: '2026'
  },
  {
    publication: 'Vogue Living',
    quote: 'The floral sommelier experience at Vellorea bridges the gap between high perfume art and haute botanical curation. Utterly intoxicating.',
    city: 'Milan',
    year: '2026'
  },
  {
    publication: 'Harper’s Bazaar Weddings',
    quote: 'For discerning couples seeking ceremonial florals that rival royal European estates, Vellorea is the clandestine atelier everyone whispers about.',
    city: 'London',
    year: '2025'
  },
  {
    publication: 'Elle Décoration',
    quote: 'Uncompromising stem provenance, 12-hour cold mineral conditioning, and velvet-bound vessels. Vellorea is redefining botanical luxury for the 21st century.',
    city: 'Geneva',
    year: '2026'
  }
];

export const CLIENT_LETTERS = [
  {
    author: 'Countess Élise de Montmirail',
    occasion: 'Private Château Gala & Salon Dinner',
    city: 'Bordeaux, France',
    text: 'The Nocturne Opulence centerpieces transformed our grand salon. Guests were captivated by both the velvety dark roses and the intoxicating scent of crushed pepper and damask roses throughout the night.'
  },
  {
    author: 'Julian & Marcella Sterling',
    occasion: 'Lake Como Villa Matrimony',
    city: 'Lake Como, Italy',
    text: 'Every single stem looked as if it had been hand-selected by an Old Master oil painter. The white wisteria arch and garden roses were completely surreal. We could not have envisioned anything more divine.'
  },
  {
    author: 'Aria Vane (Architectural Director)',
    occasion: 'Penthouse Art Installation',
    city: 'Mayfair, London',
    text: 'The Ikebana Monolith is a masterpiece of tension and negative space. It elevated our marble foyer into an authentic modern gallery. The cold courier delivery was flawlessly executed.'
  }
];

