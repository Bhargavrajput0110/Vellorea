import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Droplets, Compass, Volume2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { ShimmerButton } from '../magicui/ShimmerButton';

interface HauteRunwayHeroProps {
  onOpenInquiryDrawer: () => void;
  onExploreLookbook: () => void;
  onSelectHeroFlower: (id: string) => void;
}

interface RunwayPedestal {
  id: string;
  number: string;
  name: string;
  french: string;
  price: string;
  tier: string;
  scent: {
    top: string;
    heart: string;
    base: string;
  };
  stems: string[];
  dimensions: string;
  image: string;
  accent: string;
}

const PEDESTALS: RunwayPedestal[] = [
  {
    id: 'nocturne-opulence',
    number: 'LOOK 01',
    name: 'Velvet Noir Grand Bouquet',
    french: 'Nocturne Opulence · Crimson & Wine',
    price: '€185',
    tier: 'Signature Haute Edition',
    scent: {
      top: 'Morning Dew & Crushed Green Leaves',
      heart: 'Midnight Damask Rose & Dark Cocoa',
      base: 'Smoked French Oak & Aged Amber',
    },
    stems: ['16 Dutch Black Baccara Roses', '8 Crimson Ranunculus', '6 Chocolate Cosmos', 'Italian Ruscus'],
    dimensions: 'H: 65cm · Ø: 48cm · 2.4kg',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1400&q=95',
    accent: '#8C1D30',
  },
  {
    id: 'seraphic-dawn',
    number: 'LOOK 02',
    name: 'Seraphic Ivory Peonies',
    french: 'Aube Sereine · Ivory & Morning Dew',
    price: '€165',
    tier: 'Private Salon Edition',
    scent: {
      top: 'Chilled Spring Water & Green Pear',
      heart: 'Double White Peonies & White Gardenia',
      base: 'White Musk & Clean Vetiver',
    },
    stems: ['14 Dutch White Sarah Bernhardt Peonies', '10 French Anemones', 'Grasse Jasmine Vine'],
    dimensions: 'H: 58cm · Ø: 44cm · 2.1kg',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1400&q=95',
    accent: '#C5A880',
  },
  {
    id: 'solstice-dore',
    number: 'LOOK 03',
    name: 'Solstice Terracotta Dahlias',
    french: 'Solstice Doré · Terracotta & Ochre',
    price: '€145',
    tier: 'Seasonal Harvest Edition',
    scent: {
      top: 'Sunlit Wild Honey & Mandarin Peel',
      heart: 'Provençal Dahlias & Shrub Rose',
      base: 'Warm Cedarwood & Dried Lavender',
    },
    stems: ['15 Provençal Café-au-Lait Dahlias', '8 English Garden Roses', 'Fresh Silver Sage'],
    dimensions: 'H: 62cm · Ø: 46cm · 2.2kg',
    image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1400&q=95',
    accent: '#D48C46',
  },
];

export const HauteRunwayHero: React.FC<HauteRunwayHeroProps> = ({
  onOpenInquiryDrawer,
  onExploreLookbook,
  onSelectHeroFlower,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const activeLook = PEDESTALS[activeIdx];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % PEDESTALS.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + PEDESTALS.length) % PEDESTALS.length);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    setMousePos({
      x: ((clientX / innerWidth) - 0.5) * 14,
      y: ((clientY / innerHeight) - 0.5) * -12,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen bg-[#060709] text-[#F7F5F0] overflow-hidden flex flex-col justify-between py-10 select-none"
    >
      {/* High-Gloss Architectural Runway Floor Reflection */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(197,168,128,0.06),transparent)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />

      {/* ─── TOP ARCHITECTURAL RUNWAY MASTHEAD ─── */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 font-mono text-xs uppercase tracking-widest text-white/60">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-pulse" />
            <span className="text-white font-semibold">HAUTE BOTANICAL RUNWAY</span>
            <span className="text-white/30">•</span>
            <span className="text-[#C5A880]">COLLECTION VOL. 2026</span>
          </div>

          <div className="flex items-center gap-6">
            <span>INDEX 0{activeIdx + 1} / 0{PEDESTALS.length}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-8 h-8 rounded-full border border-white/20 hover:border-white text-white flex items-center justify-center transition-all"
                aria-label="Previous Look"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleNext}
                className="w-8 h-8 rounded-full border border-white/20 hover:border-white text-white flex items-center justify-center transition-all"
                aria-label="Next Look"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ─── RUNWAY CAROUSEL: 3 ELEVATED OBSIDIAN PEDESTALS ─── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 my-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Scent Pyramid & Haute Specifications */}
          <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-mega-wide uppercase text-[#C5A880] block">
                {activeLook.number} · {activeLook.tier}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl text-white font-normal leading-[1.05]">
                {activeLook.name}
              </h1>
              <div className="font-serif italic text-white/70 text-base">
                {activeLook.french}
              </div>
            </div>

            {/* Olfactory Scent Pyramid */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5 font-mono text-xs">
              <div className="text-[10px] uppercase text-[#C5A880] tracking-widest border-b border-white/10 pb-1.5 flex items-center justify-between">
                <span>Olfactory Architecture</span>
                <span>Eau De Parfum Grade</span>
              </div>
              <div className="space-y-1.5 text-[11px]">
                <div className="text-white/60"><strong className="text-white font-semibold">Top:</strong> {activeLook.scent.top}</div>
                <div className="text-white/60"><strong className="text-white font-semibold">Heart:</strong> {activeLook.scent.heart}</div>
                <div className="text-white/60"><strong className="text-white font-semibold">Base:</strong> {activeLook.scent.base}</div>
              </div>
            </div>

            {/* Stem Ingredients */}
            <div className="space-y-1.5 font-mono text-xs text-white/70">
              <div className="text-[10px] uppercase tracking-wider text-[#C5A880]">Stem Composition:</div>
              <ul className="list-disc list-inside space-y-1 text-[11px] text-white/80">
                {activeLook.stems.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <ShimmerButton
                onClick={onOpenInquiryDrawer}
                shimmerColor="#C5A880"
                className="shadow-2xl px-7 py-3.5 bg-[#C5A880] text-[#080A0D]"
              >
                <span className="text-xs uppercase tracking-[0.2em] font-mono font-bold">
                  Inquire This Look ({activeLook.price})
                </span>
              </ShimmerButton>

              <button
                onClick={() => onSelectHeroFlower(activeLook.id)}
                className="px-5 py-3 rounded-full border border-white/20 hover:border-white text-xs uppercase tracking-widest font-mono text-white/80 hover:text-white transition-all flex items-center gap-2"
              >
                <span>Stem Specs</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A880]" />
              </button>
            </div>
          </div>

          {/* Right Column: 3D Tilting Runway Pedestal */}
          <div className="lg:col-span-8 flex items-center justify-center relative order-1 lg:order-2">
            
            {/* Top Dramatic Downlight Spotlight */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#C5A880]/15 blur-3xl rounded-full pointer-events-none" />

            {/* Central Pedestal Display */}
            <div
              style={{
                transform: `perspective(1400px) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`,
                transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative w-full max-w-[480px] sm:max-w-[540px] aspect-[4/5] flex items-center justify-center group"
            >
              {/* Floor Shadow on Runway */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-4/5 h-20 bg-black/90 blur-3xl rounded-full pointer-events-none" />

              {/* The Master Visual Artwork */}
              <div className="relative w-full h-full rounded-[44px] overflow-hidden border border-white/15 bg-[#0A0C10] shadow-[0_35px_100px_rgba(0,0,0,0.9)]">
                <img
                  key={activeLook.id}
                  src={activeLook.image}
                  alt={activeLook.name}
                  className="w-full h-full object-cover object-center scale-105 transition-all duration-700 group-hover:scale-110"
                />

                {/* Soft Architectural Rim Glass Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25 pointer-events-none" />

                {/* Pedestal Dimension Label */}
                <div className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-widest bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/80">
                  {activeLook.dimensions}
                </div>

                {/* Pedestal Price Badge */}
                <div className="absolute bottom-6 right-6 font-mono text-xs uppercase tracking-widest bg-[#C5A880] text-[#080A0D] font-bold px-4 py-1.5 rounded-full shadow-lg">
                  {activeLook.price}
                </div>
              </div>

              {/* Pedestal Base Ring (High-gloss dark marble stand effect) */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[70%] h-5 rounded-full bg-gradient-to-r from-white/5 via-white/15 to-white/5 border-t border-white/20 blur-[1px]" />
            </div>

          </div>

        </div>
      </div>

      {/* ─── BOTTOM RUNWAY CAROUSEL PREVIEW THUMBNAILS ─── */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 font-mono text-xs">
          {PEDESTALS.map((ped, idx) => (
            <button
              key={ped.id}
              onClick={() => setActiveIdx(idx)}
              className={`p-3 rounded-2xl text-left transition-all border flex items-center gap-3.5 ${
                activeIdx === idx
                  ? 'bg-white/[0.1] border-[#C5A880] shadow-lg scale-102'
                  : 'bg-white/[0.02] hover:bg-white/[0.05] border-white/10 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={ped.image}
                alt={ped.name}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div className="truncate">
                <div className="text-[10px] text-[#C5A880]">{ped.number}</div>
                <div className="font-serif text-xs text-white truncate">{ped.name}</div>
                <div className="text-[10px] text-white/60">{ped.price}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
