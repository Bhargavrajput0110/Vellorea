import React, { useState } from 'react';
import { 
  ArrowDown, 
  ArrowUpRight, 
  Sparkles, 
  Truck, 
  Star, 
  Clock, 
  ShieldCheck, 
  Check, 
  HeartHandshake, 
  ChevronRight 
} from 'lucide-react';
import { ShimmerButton } from './magicui/ShimmerButton';

interface LuxuryHeroProps {
  onOpenInquiryDrawer: () => void;
  onExploreLookbook: () => void;
  onSelectHeroFlower: (id: string) => void;
}

interface HeroFeaturedItem {
  id: string;
  number: string;
  name: string;
  french: string;
  price: string;
  originalPrice: string;
  stems: string;
  image: string;
  tag: string;
}

const FEATURED_HERO_ITEMS: HeroFeaturedItem[] = [
  {
    id: 'nocturne-opulence',
    number: '01',
    name: 'Velvet Noir Grand Bouquet',
    french: 'Nocturne Opulence · Crimson & Wine',
    price: '€185',
    originalPrice: '€220',
    stems: '16 French Red Garden Roses, Ranunculus, Chocolate Cosmos',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1200&q=95',
    tag: '#1 BESTSELLER · SAME-DAY DISPATCH',
  },
  {
    id: 'seraphic-dawn',
    number: '02',
    name: 'Seraphic White Peonies',
    french: 'Aube Sereine · Ivory & Morning Dew',
    price: '€165',
    originalPrice: '€200',
    stems: '14 Dutch White Sarah Bernhardt Peonies, Anemones, Sweet Peas',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=95',
    tag: 'SANREMO TERROIR · LIMITED DAWN CUT',
  },
  {
    id: 'provencal-harvest-solstice',
    number: '03',
    name: 'Solstice Peach Dahlias',
    french: 'Solstice Doré · Terracotta & Amber',
    price: '€145',
    originalPrice: '€175',
    stems: '15 Provençal Dahlias, English Shrub Roses, Garden Sage',
    image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1200&q=95',
    tag: 'PROVENCE HARVEST · HIGH FRAGRANCE',
  },
];

export const LuxuryHero: React.FC<LuxuryHeroProps> = ({
  onOpenInquiryDrawer,
  onExploreLookbook,
  onSelectHeroFlower,
}) => {
  const [activeItemIdx, setActiveItemIdx] = useState(0);
  const activeItem = FEATURED_HERO_ITEMS[activeItemIdx];

  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-screen bg-[#07090C] text-[#F7F5F0] overflow-hidden flex flex-col justify-between select-none pt-4 pb-8 sm:pb-12">
      
      {/* Ambient Radial Backlights */}
      <div className="absolute top-1/4 left-1/4 w-[700px] h-[600px] bg-[#C5A880]/[0.05] blur-[180px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[550px] bg-[#581825]/[0.07] blur-[180px] pointer-events-none rounded-full" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 w-full my-auto py-8 lg:py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* ─── LEFT COLUMN: EDITORIAL BRAND HEADLINE & CONVERSION ─── */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Top Provenance Badge */}
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-white/70">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/15 text-[#C5A880]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] tracking-widest uppercase">Live Dawn Cut Report</span>
              </span>
              <span className="text-white/40 hidden sm:inline">•</span>
              <span className="text-white/60 text-[11px] hidden sm:inline">14 RUE ROYALE, PARIS VIII</span>
            </div>

            {/* Monumental Headline */}
            <div className="space-y-3">
              <h1 className="font-display text-5xl sm:text-7xl xl:text-8xl font-normal text-white leading-[0.96] tracking-tight">
                Fresh Living Flowers, <br />
                <span className="font-serif italic text-[#C5A880]">Delivered in 2 Hours.</span>
              </h1>
              <p className="font-serif italic text-base sm:text-xl text-white/75 font-light leading-relaxed max-w-xl pt-2">
                « Hand-selected at 05:00 AM from private Dutch and Italian growers. Conditioned in chilled volcanic mineral water and hand-delivered with white-glove care. »
              </p>
            </div>

            {/* Conversion CTA Group */}
            <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
              <ShimmerButton
                onClick={onExploreLookbook}
                shimmerColor="#C5A880"
                className="shadow-2xl px-8 py-4 bg-[#C5A880] text-[#07090C]"
              >
                <span className="uppercase tracking-[0.2em] font-bold flex items-center gap-2">
                  <span>Shop Today's Collection</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </span>
              </ShimmerButton>

              <button
                onClick={onOpenInquiryDrawer}
                className="px-6 py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/15 uppercase tracking-widest transition-all hover:border-[#C5A880]"
              >
                Bespoke Concierge
              </button>
            </div>

            {/* FNP-Style Trust Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 font-mono text-xs">
              <div>
                <div className="flex items-center gap-1.5 text-white font-semibold">
                  <Star className="w-3.5 h-3.5 fill-[#C5A880] text-[#C5A880]" />
                  <span className="text-sm">4.9 / 5</span>
                </div>
                <span className="text-[10px] text-white/50 uppercase tracking-wider block mt-0.5">
                  1,200+ Reviews
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <Truck className="w-3.5 h-3.5" />
                  <span className="text-sm">In 2 Hours</span>
                </div>
                <span className="text-[10px] text-white/50 uppercase tracking-wider block mt-0.5">
                  Same-Day Delivery
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[#C5A880] font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-sm">14 Days</span>
                </div>
                <span className="text-[10px] text-white/50 uppercase tracking-wider block mt-0.5">
                  Living Longevity
                </span>
              </div>
            </div>

          </div>

          {/* ─── RIGHT COLUMN: INTERACTIVE BESTSELLER SHOWCASE ─── */}
          <div className="lg:col-span-5 relative">
            
            {/* Top Arrangement Selector Tabs */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10 font-mono text-xs">
              <span className="text-[10px] uppercase text-[#C5A880] tracking-widest">
                Featured Edition
              </span>
              <div className="flex items-center gap-2">
                {FEATURED_HERO_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveItemIdx(idx)}
                    className={`w-7 h-7 rounded-full text-[10px] font-mono transition-all flex items-center justify-center border ${
                      activeItemIdx === idx
                        ? 'bg-[#C5A880] text-[#07090C] font-bold border-[#C5A880]'
                        : 'bg-white/[0.04] text-white/60 border-white/10 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Showcase Card */}
            <div className="relative rounded-3xl overflow-hidden bg-[#0E1015] border border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.85)] group">
              
              {/* Product Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-black">
                <img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.name}
                  className="w-full h-full object-cover object-center scale-102 group-hover:scale-106 transition-transform duration-700 opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1015] via-transparent to-black/25 pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10 font-mono text-[9px] uppercase tracking-wider">
                  <span className="px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-emerald-500/30 text-emerald-300 font-semibold shadow-lg">
                    {activeItem.tag}
                  </span>
                </div>

                {/* Direct Action Overlay Button */}
                <div className="absolute bottom-4 inset-x-4 z-10 flex gap-2 font-mono text-xs">
                  <button
                    onClick={onExploreLookbook}
                    className="flex-1 py-3 px-4 rounded-2xl bg-white text-[#07090C] hover:bg-[#C5A880] text-xs font-bold uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2"
                  >
                    <span>Order This Bouquet ({activeItem.price})</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Bottom Details Strip */}
              <div className="p-5 font-mono space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#C5A880] uppercase tracking-widest">
                    {activeItem.french}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-bold text-white">{activeItem.price}</span>
                    <span className="text-xs text-white/40 line-through">{activeItem.originalPrice}</span>
                  </div>
                </div>

                <h3 className="font-display text-xl text-white font-normal truncate">
                  {activeItem.name}
                </h3>

                <p className="text-[11px] text-white/50 truncate font-sans">
                  {activeItem.stems}
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* ─── BOTTOM VALUE PROPOSITION TICKER RIBBON (FNP LUXE STYLE) ─── */}
      <div className="relative z-10 w-full border-t border-white/10 pt-4 px-6 sm:px-10 lg:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs text-white/70">
          
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#C5A880]/15 text-[#C5A880] flex items-center justify-center shrink-0">
              <Truck className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-white font-semibold block text-[11px]">Same-Day Delivery</span>
              <span className="text-[10px] text-white/40">Within 2 hours in Paris VIII</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#C5A880]/15 text-[#C5A880] flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-white font-semibold block text-[11px]">05:00 AM Dawn Harvest</span>
              <span className="text-[10px] text-white/40">Top 2% auction lot grade</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#C5A880]/15 text-[#C5A880] flex items-center justify-center shrink-0">
              <Clock className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-white font-semibold block text-[11px]">12h Mineral Protocol</span>
              <span className="text-[10px] text-white/40">Guaranteed 14-day bloom</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#C5A880]/15 text-[#C5A880] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-white font-semibold block text-[11px]">White-Glove Guarantee</span>
              <span className="text-[10px] text-white/40">Silk packaging & 24k seal</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
