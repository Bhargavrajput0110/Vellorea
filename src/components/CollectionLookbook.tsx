import React, { useState, useMemo } from 'react';
import { 
  Eye, 
  BookmarkPlus, 
  Check, 
  Search, 
  Star, 
  MapPin, 
  Truck, 
  Sparkles
} from 'lucide-react';
import { FlowerDesign } from '../types';

interface CollectionLookbookProps {
  flowers: FlowerDesign[];
  onSelectFlower: (flower: FlowerDesign) => void;
  onAddToInquiry: (flower: FlowerDesign) => void;
  inquiryItemIds: string[];
  theme?: 'dark' | 'light';
}

// Category filter chips
const FNP_CATEGORIES = [
  { id: 'all', label: 'All Sculptures' },
  { id: 'maison-signatures', label: 'Signature Roses' },
  { id: 'haute-romance', label: 'Peonies & Romance' },
  { id: 'architectural-ikebana', label: 'Ikebana & Orchids' },
  { id: 'grand-ceremonies', label: 'Grand Urns & Boxes' },
  { id: 'preserved-forever', label: 'Everlasting Stems' },
];

// Ratings, INR pricing, and bespoke details mapping
const PRODUCT_METRICS: Record<
  string, 
  { 
    rating: number; 
    reviews: number; 
    price: number; 
    originalPrice: number; 
    discount: string; 
    deliveryTime: string;
    terroir: string;
  }
> = {
  'nocturne-opulence': { 
    rating: 4.9, 
    reviews: 142, 
    price: 2499, 
    originalPrice: 2999, 
    discount: '17% OFF', 
    deliveryTime: 'Today in 2h',
    terroir: 'Sanremo Private Reserve'
  },
  'seraphic-dawn': { 
    rating: 4.9, 
    reviews: 98, 
    price: 2199, 
    originalPrice: 2699, 
    discount: '18% OFF', 
    deliveryTime: 'Today by 18:00',
    terroir: 'Hyères & Albrighton'
  },
  'cashmere-blush': { 
    rating: 4.8, 
    reviews: 86, 
    price: 2799, 
    originalPrice: 3299, 
    discount: '15% OFF', 
    deliveryTime: 'Today in 2h',
    terroir: 'Aalsmeer Royal Silk'
  },
  'architectural-monolith': { 
    rating: 5.0, 
    reviews: 54, 
    price: 3499, 
    originalPrice: 3999, 
    discount: '12% OFF', 
    deliveryTime: 'Tomorrow',
    terroir: 'Kyoto Ikebana Rare'
  },
  'provencal-harvest-solstice': { 
    rating: 4.9, 
    reviews: 112, 
    price: 1899, 
    originalPrice: 2299, 
    discount: '17% OFF', 
    deliveryTime: 'Today in 2h',
    terroir: 'Haute Provence Gold'
  },
  'verdant-palais-greenhouse': { 
    rating: 4.8, 
    reviews: 47, 
    price: 2699, 
    originalPrice: 3199, 
    discount: '15% OFF', 
    deliveryTime: 'Tomorrow 09:00',
    terroir: 'Costa Rica & Assam'
  },
  'grand-chateau-wedding': { 
    rating: 5.0, 
    reviews: 32, 
    price: 18999, 
    originalPrice: 24999, 
    discount: 'Bespoke', 
    deliveryTime: 'Prior Booking',
    terroir: 'Loire Valley Grand'
  },
  'preserved-everlasting-noire': { 
    rating: 4.9, 
    reviews: 68, 
    price: 3299, 
    originalPrice: 3899, 
    discount: '15% OFF', 
    deliveryTime: 'Today in 2h',
    terroir: 'Tokyo Preserved Cloche'
  },
  'blue-orchid-grandeur': { 
    rating: 4.9, 
    reviews: 89, 
    price: 2899, 
    originalPrice: 3499, 
    discount: '17% OFF', 
    deliveryTime: 'Today by 19:00',
    terroir: 'Chiang Mai Royal Vanda'
  },
  'everlasting-crimson-box': { 
    rating: 5.0, 
    reviews: 176, 
    price: 2999, 
    originalPrice: 3599, 
    discount: '16% OFF', 
    deliveryTime: 'Today in 2h',
    terroir: 'Cayambe Highlands Velvet'
  },
  'sunflower-solstice-couture': { 
    rating: 4.8, 
    reviews: 64, 
    price: 1699, 
    originalPrice: 1999, 
    discount: '15% OFF', 
    deliveryTime: 'Today by 18:00',
    terroir: 'Tuscan Countryside'
  },
};

export const CollectionLookbook: React.FC<CollectionLookbookProps> = ({
  flowers,
  onSelectFlower,
  onAddToInquiry,
  inquiryItemIds,
  theme = 'dark',
}) => {
  const isDark = theme === 'dark';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [selectedSort, setSelectedSort] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [pincode, setPincode] = useState('390001');
  const [isEditingPincode, setIsEditingPincode] = useState(false);

  // Filter and sort items
  const filteredFlowers = useMemo(() => {
    return flowers
      .filter((flower) => {
        const matchesCategory = selectedCategory === 'all' || flower.category === selectedCategory;
        
        const matchesSearch =
          searchQuery === '' ||
          flower.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          flower.frenchTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          flower.stems.some((s) => s.stemName.toLowerCase().includes(searchQuery.toLowerCase()));

        const metric = PRODUCT_METRICS[flower.id] || { price: 2499 };
        const price = metric.price;
        let matchesPrice = true;
        if (selectedPriceRange === 'under-2000') matchesPrice = price < 2000;
        if (selectedPriceRange === '2000-3000') matchesPrice = price >= 2000 && price <= 3000;
        if (selectedPriceRange === 'above-3000') matchesPrice = price > 3000;

        return matchesCategory && matchesSearch && matchesPrice;
      })
      .sort((a, b) => {
        const metricA = PRODUCT_METRICS[a.id] || { price: 2499, rating: 4.8, reviews: 50 };
        const metricB = PRODUCT_METRICS[b.id] || { price: 2499, rating: 4.8, reviews: 50 };

        if (selectedSort === 'price-asc') return metricA.price - metricB.price;
        if (selectedSort === 'price-desc') return metricB.price - metricA.price;
        if (selectedSort === 'rating') return metricB.rating - metricA.rating;
        return metricB.reviews - metricA.reviews;
      });
  }, [flowers, selectedCategory, selectedPriceRange, selectedSort, searchQuery]);

  return (
    <section
      id="collection"
      className="py-20 sm:py-28 bg-[#FAF7F2] dark:bg-[#12080D] text-[#151413] dark:text-white border-b border-[#151413]/10 dark:border-white/10 relative overflow-hidden transition-colors duration-500"
    >
      {/* ─── AMBIENT GLOW ─── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-[#E8A5B8]/30 to-transparent" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#E8A5B8]/[0.04] blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* ─── MINIMALIST SECTION HEADER ─── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#151413]/10 dark:border-white/10 pb-8 mb-8 gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C6E45] dark:text-[#E8A5B8] font-sans font-semibold block">
              Maison Catalog
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-[#151413] dark:text-white font-normal tracking-wide">
              Curated Floral Sculptures
            </h2>
            <p className="font-serif italic text-sm sm:text-base text-[#666059] dark:text-white/60 font-light">
              Living blooms cut at dawn, conditioned in volcanic baths, hand-tied in Paris.
            </p>
          </div>

          {/* Minimalist Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 text-current/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search botanical stems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white dark:bg-white/[0.04] border border-[#151413]/15 dark:border-white/10 focus:border-[#BFA175] dark:focus:border-[#E8A5B8] focus:outline-none text-xs text-[#151413] dark:text-white font-sans placeholder:text-current/35 transition-colors shadow-sm"
            />
          </div>
        </div>

        {/* ─── MINIMALIST PINCODE & DELIVERY STRIP ─── */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-white/[0.02] border border-[#151413]/10 dark:border-white/10 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans shadow-sm">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#8C6E45] dark:text-[#E8A5B8] shrink-0" />
            <span className="text-current/50 text-[11px]">Deliver To:</span>
            {isEditingPincode ? (
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-20 px-2 py-0.5 rounded bg-black/10 dark:bg-black/60 border border-[#8C6E45] dark:border-[#E8A5B8] text-current text-xs font-semibold focus:outline-none"
                  autoFocus
                />
                <button
                  onClick={() => setIsEditingPincode(false)}
                  className="text-[10px] text-[#8C6E45] dark:text-[#E8A5B8] uppercase font-bold hover:underline"
                >
                  OK
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <span className="text-current font-medium text-xs">
                  Vadodara & Major Cities ({pincode})
                </span>
                <button
                  onClick={() => setIsEditingPincode(true)}
                  className="text-[10px] text-[#8C6E45] dark:text-[#E8A5B8] hover:underline uppercase ml-1"
                >
                  Change
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 text-[11px] text-emerald-600 dark:text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <Truck className="w-3.5 h-3.5" />
            <span className="text-current/80">Same-Day Express Active · Earliest in 2 Hours</span>
          </div>
        </div>

        {/* ─── MINIMALIST CATEGORY PILLS ─── */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-3 mb-6 text-xs font-sans">
          {FNP_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 border text-xs ${
                  isSelected
                    ? 'bg-[#151413] dark:bg-white text-white dark:text-[#12080D] font-semibold border-[#151413] dark:border-white shadow-md'
                    : 'bg-white dark:bg-white/[0.03] text-[#151413]/70 dark:text-white/60 border-[#151413]/10 dark:border-white/10 hover:border-[#151413]/30 dark:hover:border-white/25'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* ─── MINIMALIST FILTER & SORT BAR ─── */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-3.5 border-y border-[#151413]/10 dark:border-white/10 mb-10 text-xs font-sans">
          
          <div className="text-current/60 text-xs">
            <strong className="text-current font-medium">{filteredFlowers.length}</strong> Floral Creations
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Price Filter Chips */}
            <div className="flex items-center gap-1.5 font-price">
              <span className="text-[10px] text-current/50 uppercase mr-1 font-sans">Price:</span>
              <button
                onClick={() => setSelectedPriceRange('all')}
                className={`px-2.5 py-1 rounded-lg border text-xs transition-all ${
                  selectedPriceRange === 'all'
                    ? 'bg-[#151413] dark:bg-white text-white dark:text-[#12080D] border-[#151413] dark:border-white font-medium'
                    : 'bg-white dark:bg-white/[0.03] text-[#151413]/70 dark:text-white/60 border-[#151413]/10 dark:border-white/10 hover:text-current'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedPriceRange('under-2000')}
                className={`px-2.5 py-1 rounded-lg border text-xs transition-all ${
                  selectedPriceRange === 'under-2000'
                    ? 'bg-[#151413] dark:bg-white text-white dark:text-[#12080D] border-[#151413] dark:border-white font-medium'
                    : 'bg-white dark:bg-white/[0.03] text-[#151413]/70 dark:text-white/60 border-[#151413]/10 dark:border-white/10 hover:text-current'
                }`}
              >
                &lt; ₹2,000
              </button>
              <button
                onClick={() => setSelectedPriceRange('2000-3000')}
                className={`px-2.5 py-1 rounded-lg border text-xs transition-all ${
                  selectedPriceRange === '2000-3000'
                    ? 'bg-[#151413] dark:bg-white text-white dark:text-[#12080D] border-[#151413] dark:border-white font-medium'
                    : 'bg-white dark:bg-white/[0.03] text-[#151413]/70 dark:text-white/60 border-[#151413]/10 dark:border-white/10 hover:text-current'
                }`}
              >
                ₹2,000 – ₹3,000
              </button>
              <button
                onClick={() => setSelectedPriceRange('above-3000')}
                className={`px-2.5 py-1 rounded-lg border text-xs transition-all ${
                  selectedPriceRange === 'above-3000'
                    ? 'bg-[#151413] dark:bg-white text-white dark:text-[#12080D] border-[#151413] dark:border-white font-medium'
                    : 'bg-white dark:bg-white/[0.03] text-[#151413]/70 dark:text-white/60 border-[#151413]/10 dark:border-white/10 hover:text-current'
                }`}
              >
                ₹3,000+
              </button>
            </div>

            {/* Sort Selector */}
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value as any)}
              className="bg-white dark:bg-[#1A0E15] text-[#151413] dark:text-white border border-[#151413]/15 dark:border-white/15 rounded-lg px-2.5 py-1 text-[11px] focus:outline-none focus:border-[#BFA175] dark:focus:border-[#E8A5B8]"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated (4.9 ★)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

        </div>

        {/* ─── MINIMALIST FULL-BLEED EDITORIAL CARDS (3-COLUMN SPACIOUS, NON-OVERLAPPING) ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {filteredFlowers.map((flower) => {
            const isPinned = inquiryItemIds.includes(flower.id);
            const metrics = PRODUCT_METRICS[flower.id] || {
              rating: 4.9,
              reviews: 82,
              price: 2499,
              originalPrice: 2999,
              discount: '15% OFF',
              deliveryTime: 'Today in 2h',
              terroir: 'Sanremo Private Reserve',
            };

            return (
              <div
                key={flower.id}
                onClick={() => onSelectFlower(flower)}
                className="group relative rounded-[24px] overflow-hidden border border-[#151413]/10 dark:border-white/10 bg-white dark:bg-[#160B12] shadow-md dark:shadow-2xl hover:shadow-xl dark:hover:shadow-[0_20px_50px_rgba(232,165,184,0.15)] transition-all duration-500 flex flex-col justify-between cursor-pointer"
              >
                {/* 1. High-Res Image Container (100% Natural, Vibrant, ZERO White Fog) */}
                <div className="relative aspect-[4/3] sm:aspect-square w-full overflow-hidden bg-[#F5EFEB] dark:bg-black/40">
                  <img
                    src={flower.image}
                    alt={flower.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out will-change-transform"
                    loading="lazy"
                  />

                  {/* Top Right: Bookmark Pin */}
                  <div className="absolute top-4 right-4 z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToInquiry(flower);
                      }}
                      className={`w-7 h-7 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 shadow-md ${
                        isDark
                          ? isPinned
                            ? 'bg-white text-[#12080D] border-white scale-105'
                            : 'bg-black/50 text-white/90 border-white/20 hover:bg-white hover:text-[#12080D]'
                          : isPinned
                            ? 'bg-[#151413] text-white border-[#151413] scale-105'
                            : 'bg-white/90 text-[#151413] border-[#151413]/15 hover:bg-[#151413] hover:text-white'
                      }`}
                      title={isPinned ? 'Inquiry Added' : 'Pin to Inquiry'}
                    >
                      {isPinned ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Hover Center: Inspect Pill */}
                  <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="px-4 py-2 rounded-full bg-white/95 text-[#12080D] text-[10px] font-sans font-semibold uppercase tracking-wider shadow-xl backdrop-blur-md flex items-center gap-1.5">
                      <Eye className="w-3 h-3 text-[#3D1520]" />
                      <span>Inspect Stem Recipe</span>
                    </span>
                  </div>
                </div>

                {/* 2. Clean Typography & Pricing Footer (Solid, Breathable, High Contrast) */}
                <div className="p-5 sm:p-6 space-y-2.5 bg-white dark:bg-[#160B12] transition-colors duration-500">
                  {/* Terroir & Rating Row */}
                  <div className="flex items-center justify-between gap-2 text-[10px] font-sans">
                    <span className="uppercase tracking-widest font-semibold text-[#8C6E45] dark:text-[#E8A5B8] truncate block">
                      {metrics.terroir}
                    </span>

                    <div className="inline-flex items-center gap-1 text-[#BFA175] dark:text-[#F5D0A9] font-medium shrink-0">
                      <Star className="w-3 h-3 fill-[#BFA175] dark:fill-[#F5D0A9] text-current" />
                      <span>{metrics.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Title & French Subtitle */}
                  <div className="min-w-0">
                    <h3 className="font-display text-xl sm:text-2xl text-[#151413] dark:text-white font-normal group-hover:text-[#8C6E45] dark:group-hover:text-[#FDE2EC] transition-colors leading-snug truncate">
                      {flower.title}
                    </h3>
                    <p className="font-serif italic text-xs text-[#666059] dark:text-white/60 truncate mt-0.5">
                      {flower.frenchTitle}
                    </p>
                  </div>

                  {/* Price & Action Row */}
                  <div className="pt-3 border-t border-[#151413]/10 dark:border-white/10 flex items-center justify-between gap-3">
                    <div className="min-w-0 flex items-baseline gap-2">
                      <span className="font-price font-medium text-2xl text-[#151413] dark:text-white tracking-tight shrink-0">
                        ₹{metrics.price.toLocaleString('en-IN')}
                      </span>
                      <span className="font-price font-normal text-xs text-[#8C6E45]/70 dark:text-white/40 line-through shrink-0">
                        ₹{metrics.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToInquiry(flower);
                      }}
                      className={`px-4.5 py-2 rounded-full text-xs uppercase tracking-wider font-sans font-semibold transition-all duration-300 shadow-sm shrink-0 ${
                        isPinned
                          ? 'bg-emerald-600 text-white'
                          : isDark
                            ? 'bg-white hover:bg-[#FDE2EC] text-[#12080D] active:scale-95'
                            : 'bg-[#151413] hover:bg-[#3D1520] text-white active:scale-95'
                      }`}
                    >
                      {isPinned ? 'Added' : 'Inquire'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── MINIMALIST TRUST STRIP ─── */}
        <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-white dark:bg-white/[0.02] border border-[#151413]/10 dark:border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center sm:text-left shadow-sm">
          <div className="space-y-1">
            <span className="text-[#8C6E45] dark:text-[#E8A5B8] text-base font-display font-medium block">Dawn-Cut Sourcing</span>
            <p className="text-xs text-[#666059] dark:text-white/55 font-sans leading-relaxed">
              Harvested at 05:00 AM; conditioned in volcanic mineral baths within 6 hours.
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-[#8C6E45] dark:text-[#E8A5B8] text-base font-display font-medium block">14-Day Freshness</span>
            <p className="text-xs text-[#666059] dark:text-white/55 font-sans leading-relaxed">
              Vascular hydration protocol guarantees twice the living bloom life.
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-[#8C6E45] dark:text-[#E8A5B8] text-base font-display font-medium block">White-Glove Courier</span>
            <p className="text-xs text-[#666059] dark:text-white/55 font-sans leading-relaxed">
              Climate-controlled hand delivery with wax-sealed calligraphy card.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
