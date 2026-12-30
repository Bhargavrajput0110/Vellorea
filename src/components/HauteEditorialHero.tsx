import React, { useState } from 'react';
import { ArrowDown, Sparkles, Clock, Truck, ShieldCheck, Star, ChevronRight, Eye } from 'lucide-react';

interface HauteEditorialHeroProps {
  onExploreLookbook: () => void;
  onOpenInquiryDrawer: () => void;
  onSelectFlower?: (id: string) => void;
}

const HERO_FEATURED_BOUQUETS = [
  {
    id: 'nocturne-opulence',
    title: 'Nocturne Opulence',
    frenchTitle: 'Opulence Nocturne au Velours',
    subtitle: 'Black Baccara Garden Roses & Japanese Cosmos',
    price: '€185',
    originalPrice: '€220',
    discount: '15% OFF',
    rating: 4.9,
    reviews: 142,
    badge: 'Maison Private Reserve',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1600&q=95',
    origin: 'Sanremo Riviera',
    stems: '14 Velvet Roses · 9 Ranunculus · Chocolate Cosmos',
    scent: 'Damask Rose Otto & Wild Cacao',
    paletteName: 'Crimson Velvet & Obsidian',
  },
  {
    id: 'seraphic-dawn',
    title: 'Seraphic Dawn',
    frenchTitle: 'L’Aurore Séraphique d’Ivoire',
    subtitle: 'French Ivory Garden Roses & Mountain Clematis',
    price: '€165',
    originalPrice: '€200',
    discount: '18% OFF',
    rating: 4.9,
    reviews: 98,
    badge: 'Atelier Signature',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1600&q=95',
    origin: 'Aalsmeer Terroir',
    stems: '12 David Austin Roses · White Anemones',
    scent: 'Powdery Orris & May Rose',
    paletteName: 'Alabaster Ivory & Morning Dew',
  },
  {
    id: 'cashmere-blush',
    title: 'Cashmere Blush',
    frenchTitle: 'Douceur Poudrée de Cachemire',
    subtitle: 'Sarah Bernhardt Peonies & Avalanche Roses',
    price: '€210',
    originalPrice: '€240',
    discount: '12% OFF',
    rating: 4.8,
    reviews: 86,
    badge: 'Haute Romance Edition',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1600&q=95',
    origin: 'Grasse Heritage',
    stems: '16 French Peonies · Avalanche Roses',
    scent: 'Crushed Peony & White Musk',
    paletteName: 'Blush Silk & Cashmere Cream',
  },
];

export const HauteEditorialHero: React.FC<HauteEditorialHeroProps> = ({
  onExploreLookbook,
  onOpenInquiryDrawer,
  onSelectFlower,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const activeBouquet = HERO_FEATURED_BOUQUETS[activeIdx];

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    setMousePos({
      x: ((clientX / innerWidth) - 0.5) * 8,
      y: ((clientY / innerHeight) - 0.5) * -6,
    });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full lg:h-[calc(100vh-74px)] lg:min-h-[580px] lg:max-h-[840px] bg-[#FAF8F5] text-[#151413] overflow-hidden flex flex-col justify-between py-4 sm:py-6 lg:py-4 border-b border-[#151413]/10 select-none"
    >
      {/* Subtle Warm Background Grain & Radial Halos */}
      <div className="absolute top-1/4 right-1/4 w-[550px] h-[550px] bg-[#BFA175]/[0.08] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[450px] h-[450px] bg-[#3D1520]/[0.04] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 relative z-10 flex-1 flex flex-col justify-between">
        
        {/* Top Provenance Micro-Bar (Compact) */}
        <div className="flex items-center justify-between gap-4 pb-2 text-[11px] font-sans tracking-widest uppercase text-[#7F7972] border-b border-[#151413]/10">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#BFA175] animate-pulse" />
            <span className="text-[#151413] font-medium tracking-[0.18em]">
              Maison Botanique Paris VIII · 14 Rue Royale
            </span>
          </div>

          <div className="flex items-center gap-4 text-[10px]">
            <span className="flex items-center gap-1.5 text-emerald-800 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>Same-Day Paris Dispatch Active</span>
            </span>
            <span className="hidden sm:inline text-[#151413]/20">•</span>
            <span className="hidden sm:inline">14-Day Bloom Guarantee</span>
          </div>
        </div>

        {/* Main 2-Column Grid (Fits 100% within the screen height) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-1 py-2 sm:py-4">
          
          {/* Left Column: Monumental Parisian Editorial Typography */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            
            <div className="space-y-2">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#BFA175]/15 border border-[#BFA175]/30 text-[#8C6E45] text-[10px] tracking-widest uppercase font-sans font-medium">
                <Sparkles className="w-3 h-3 text-[#BFA175]" />
                <span>Fresh Dawn Harvest · 05:00 AM Royal Cut</span>
              </div>

              {/* Main Headline (Perfect height to fit in 1 screen) */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] text-[#151413] font-normal leading-[1.02] tracking-tight">
                Living Stems, <br />
                Sourced at Dawn. <br />
                <span className="font-serif italic text-[#3D1520] font-light">
                  Arranged as Art.
                </span>
              </h1>
            </div>

            {/* Poetic Narrative */}
            <p className="font-serif italic text-base sm:text-lg lg:text-xl text-[#151413]/80 leading-relaxed font-light max-w-lg">
              « Sourced at sunrise from family growers in Sanremo and Aalsmeer, conditioned in volcanic mineral cures, and hand-tied by Paris master florists. »
            </p>

            {/* Compact FNP-Grade Value Promises Bar */}
            <div className="grid grid-cols-3 gap-3 py-3 border-y border-[#151413]/10 text-xs text-[#151413]/80">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#BFA175]/15 flex items-center justify-center text-[#8C6E45] shrink-0">
                  <Clock className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold block text-[10px] sm:text-[11px] text-[#151413] leading-tight">Today in 2 Hours</span>
                  <span className="text-[9px] text-[#7F7972] hidden sm:block">Paris VIII express</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#BFA175]/15 flex items-center justify-center text-[#8C6E45] shrink-0">
                  <ShieldCheck className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold block text-[10px] sm:text-[11px] text-[#151413] leading-tight">14-Day Guarantee</span>
                  <span className="text-[9px] text-[#7F7972] hidden sm:block">Mineral cold cure</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#BFA175]/15 flex items-center justify-center text-[#8C6E45] shrink-0">
                  <Truck className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold block text-[10px] sm:text-[11px] text-[#151413] leading-tight">White-Glove Fleet</span>
                  <span className="text-[9px] text-[#7F7972] hidden sm:block">Wax-sealed letter</span>
                </div>
              </div>
            </div>

            {/* High-Fashion Action Buttons (Fully visible on-screen!) */}
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreLookbook}
                className="px-7 py-3.5 rounded-full bg-[#151413] text-[#FBF9F5] hover:bg-[#3D1520] transition-all duration-300 text-xs tracking-[0.18em] uppercase font-sans font-semibold flex items-center gap-2.5 shadow-md hover:shadow-lg hover:scale-102"
              >
                <span>Explore The Collection</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#BFA175]" />
              </button>

              <button
                onClick={onOpenInquiryDrawer}
                className="px-6 py-3.5 rounded-full border border-[#151413]/25 hover:border-[#151413] text-[#151413] text-xs tracking-[0.16em] uppercase font-sans font-medium hover:bg-[#151413]/5 transition-all"
              >
                Bespoke Commissions
              </button>
            </div>

          </div>

          {/* Right Column: Heroic Bouquet Showcase Card (Fitted to viewport) */}
          <div className="lg:col-span-6 relative flex justify-center">
            
            {/* Ambient Shadow & Glow */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-[#BFA175]/20 to-[#3D1520]/10 rounded-3xl blur-xl pointer-events-none" />

            <div
              style={{
                transform: `perspective(1000px) rotateX(${mousePos.y * 0.4}deg) rotateY(${mousePos.x * 0.4}deg)`,
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative w-full max-w-[480px] bg-white rounded-3xl border border-[#151413]/10 shadow-[0_15px_40px_rgba(0,0,0,0.1)] overflow-hidden"
            >
              
              {/* Product Visual Container (Aspect ratio adjusted to prevent overflow) */}
              <div className="relative aspect-[4/3.8] sm:aspect-[4/3.6] overflow-hidden bg-[#F4F0E8] group">
                <img
                  src={activeBouquet.image}
                  alt={activeBouquet.title}
                  className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700"
                />

                {/* Subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 pointer-events-none" />

                {/* Top Floating Badge Row */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 text-[10px]">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#151413] tracking-widest uppercase font-semibold shadow-sm">
                    {activeBouquet.badge}
                  </span>

                  <span className="px-2.5 py-1 rounded-full bg-[#3D1520] text-[#FBF9F5] tracking-wider uppercase font-bold shadow-md">
                    {activeBouquet.discount}
                  </span>
                </div>

                {/* Bottom Overlay with Stem Details */}
                <div className="absolute inset-x-3 bottom-3 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-[#151413]/10 shadow-md text-[#151413] space-y-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-display text-lg sm:text-xl text-[#151413] font-normal">
                          {activeBouquet.title}
                        </h3>
                        <span className="text-[10px] font-serif italic text-[#7F7972] hidden sm:inline">
                          ({activeBouquet.frenchTitle})
                        </span>
                      </div>
                      <p className="text-[10px] text-[#7F7972] font-sans truncate max-w-[240px]">
                        {activeBouquet.stems}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="flex items-baseline gap-1 justify-end">
                        <span className="font-display text-xl sm:text-2xl font-normal text-[#151413]">
                          {activeBouquet.price}
                        </span>
                        <span className="text-[10px] text-[#7F7972] line-through">
                          {activeBouquet.originalPrice}
                        </span>
                      </div>
                      <span className="text-[9px] text-emerald-700 font-semibold flex items-center gap-0.5 justify-end">
                        <Truck className="w-2.5 h-2.5" /> Same-day 2h
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bouquet Switcher Tabs (Fully visible inside the card!) */}
              <div className="p-2.5 bg-[#FAF8F5] border-t border-[#151413]/10 grid grid-cols-3 gap-2 text-center text-xs">
                {HERO_FEATURED_BOUQUETS.map((item, idx) => {
                  const isSel = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveIdx(idx)}
                      className={`py-1.5 px-2 rounded-xl transition-all font-sans ${
                        isSel
                          ? 'bg-[#151413] text-[#FBF9F5] font-semibold shadow-sm'
                          : 'text-[#7F7972] hover:text-[#151413] hover:bg-white'
                      }`}
                    >
                      <span className="block text-[9px] tracking-wider uppercase opacity-75">
                        0{idx + 1}
                      </span>
                      <span className="text-xs truncate block font-medium">
                        {item.title.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Provenance Strip (Compact Hairline) */}
        <div className="pt-2 border-t border-[#151413]/10 flex items-center justify-between text-[10px] font-sans uppercase tracking-widest text-[#7F7972]">
          <span>14 RUE ROYALE, 75008 PARIS</span>
          <span className="text-[#8C6E45] hidden sm:inline">SCROLL FOR COLLECTION ↓</span>
          <span>HAUTE FLORICULTURE 2026</span>
        </div>

      </div>

    </section>
  );
};
