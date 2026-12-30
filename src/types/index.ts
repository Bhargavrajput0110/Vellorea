export interface StemRecipeItem {
  stemName: string;
  variety: string;
  origin: string;
  count: number;
  conditionHours: number;
  colorHex: string;
}

export interface ScentPyramid {
  top: string[];
  heart: string[];
  base: string[];
  intensity: 'Delicate' | 'Subtle & Powdery' | 'Intoxicating & Rich' | 'Fresh & Green';
}

export type CategoryType = 
  | 'all'
  | 'maison-signatures'
  | 'haute-romance'
  | 'architectural-ikebana'
  | 'grand-ceremonies'
  | 'preserved-forever';

export type PaletteFilter = 
  | 'all'
  | 'crimson-noir'
  | 'blush-silk'
  | 'ivory-seraphic'
  | 'earthy-terracotta'
  | 'verdant-emerald';

export interface FlowerDesign {
  id: string;
  title: string;
  frenchTitle: string;
  category: CategoryType;
  palette: PaletteFilter;
  tagline: string;
  story: string;
  priceEstimate: string; // e.g. "Bespoke tier · From $280"
  tier: 'Maison Private Reserve' | 'Atelier Signature' | 'Haute Couture Edition' | 'Sculptural Rare';
  image: string;
  galleryImages: string[];
  dimensions: {
    height: string;
    width: string;
  };
  vessel: string;
  scentProfile: ScentPyramid;
  stems: StemRecipeItem[];
  occasionTags: string[];
  inStockToday: boolean;
  featuredInPress?: string;
  curatorNote: string;
}

export interface MoodboardSelection {
  moodId: string;
  moodName: string;
  moodSubtitle: string;
  paletteColors: string[];
  suggestedStems: string[];
  scentNotes: string;
  occasion: string;
  vesselStyle: string;
  customNotes?: string;
  dateNeeded?: string;
}

export interface InquiryItem {
  design: FlowerDesign;
  customizationNotes?: string;
  scale?: 'Grand' | 'Majestic' | 'Intimate' | 'Signature';
  vesselChoice?: string;
}

export interface SalonBooking {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  consultationType: 'Bespoke Wedding & Gala' | 'Private Residence Curation' | 'Corporate Floral Styling' | 'Personal Signature Bouquet';
  preferredDate: string;
  preferredTime: string;
  guestCount: number;
  notes: string;
}
