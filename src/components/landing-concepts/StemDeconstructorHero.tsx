import React, { useState, useEffect, useRef } from 'react';
import { Layers, Sparkles, ArrowDown, ArrowUpRight, Scissors, RotateCcw, Check } from 'lucide-react';
import { ShimmerButton } from '../magicui/ShimmerButton';

interface StemDeconstructorHeroProps {
  onOpenInquiryDrawer: () => void;
  onExploreLookbook: () => void;
  onSelectHeroFlower: (id: string) => void;
}

interface FloatingStem {
  id: string;
  name: string;
  latin: string;
  count: number;
  origin: string;
  scent: string;
  offsetX: number; // percentage offset when deconstructed
  offsetY: number;
  scale: number;
  color: string;
  image: string;
}

const STEM_ANATOMY: FloatingStem[] = [
  {
    id: 'black-baccara',
    name: 'Black Baccara Garden Rose',
    latin: 'Rosa hybrida "Noir"',
    count: 16,
    origin: 'Royal Aalsmeer Private Lot #849',
    scent: 'Rich Damask & Cocoa Beans',
    offsetX: -140,
    offsetY: -70,
    scale: 1.05,
    color: '#8C1D30',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=90',
  },
  {
    id: 'ranunculus',
    name: 'French Ranunculus Noir',
    latin: 'Ranunculus asiaticus',
    count: 8,
    origin: 'Sanremo Riviera Terraces',
    scent: 'Subtle Green Earth & Honey',
    offsetX: 140,
    offsetY: -80,
    scale: 0.95,
    color: '#3D1520',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=90',
  },
  {
    id: 'chocolate-cosmos',
    name: 'Japanese Chocolate Cosmos',
    latin: 'Cosmos atrosanguineus',
    count: 6,
    origin: 'Nagano Alpine Greenhouse',
    scent: 'Pure Bittersweet Dark Chocolate',
    offsetX: -120,
    offsetY: 90,
    scale: 0.9,
    color: '#4A1E27',
    image: 'https://images.unsplash.com/photo-1548625361-1250325fbf5e?auto=format&fit=crop&w=600&q=90',
  },
  {
    id: 'italian-ruscus',
    name: 'Italian Trailing Ruscus',
    latin: 'Ruscus hypoglossum',
    count: 10,
    origin: 'Liguria Shaded Groves',
    scent: 'Crisp Wet Rain & Crushed Pine',
    offsetX: 130,
    offsetY: 95,
    scale: 0.9,
    color: '#2D4A3E',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=90',
  },
];

export const StemDeconstructorHero: React.FC<StemDeconstructorHeroProps> = ({
  onOpenInquiryDrawer,
  onExploreLookbook,
  onSelectHeroFlower,
}) => {
  const [isDeconstructed, setIsDeconstructed] = useState(false);
  const [deconstructRatio, setDeconstructRatio] = useState(0); // 0 (assembled) to 1 (fully exploded)
  const [activeStem, setActiveStem] = useState<FloatingStem | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle smooth toggle
  const toggleDeconstruct = () => {
    const nextState = !isDeconstructed;
    setIsDeconstructed(nextState);
    setDeconstructRatio(nextState ? 1 : 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    setMousePos({
      x: ((clientX / innerWidth) - 0.5) * 16,
      y: ((clientY / innerHeight) - 0.5) * -14,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen bg-[#06080B] text-[#F7F5F0] overflow-hidden flex flex-col justify-between py-8 select-none"
    >
      {/* Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[600px] bg-[#C5A880]/[0.05] blur-[180px] pointer-events-none rounded-full" />

      {/* ─── TOP STATUS & DECONSTRUCTION CONTROLLER ─── */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 font-mono text-xs uppercase tracking-widest text-white/60">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-pulse" />
            <span className="text-white font-semibold">BOTANICAL ARCHITECTURE ATELIER</span>
            <span className="text-white/30">•</span>
            <span className="text-[#C5A880]">ZERO-GRAVITY EXPLODED VIEW</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Interactive Explode / Assemble Toggle */}
            <button
              onClick={toggleDeconstruct}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full border transition-all text-xs font-mono tracking-widest ${
                isDeconstructed
                  ? 'bg-[#C5A880] text-[#080A0D] font-bold border-[#C5A880] shadow-lg'
                  : 'bg-white/[0.05] hover:bg-white/[0.1] text-white border-white/20'
              }`}
            >
              {isDeconstructed ? <RotateCcw className="w-3.5 h-3.5" /> : <Scissors className="w-3.5 h-3.5 text-[#C5A880]" />}
              <span>{isDeconstructed ? 'Assemble Bouquet' : 'Deconstruct Stems (40 Stems)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ─── MAIN STAGE: DECONSTRUCTION ARCHITECTURE ─── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 my-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Architectural Dossier */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-mega-wide uppercase text-[#C5A880] block">
                HAUTE STEM RECIPE · 40 FRESH STEMS
              </span>
              <h1 className="font-display text-4xl sm:text-6xl text-white font-normal leading-[1.02]">
                Deconstructed <br />
                <span className="font-serif italic text-[#C5A880]">Haute Floriculture.</span>
              </h1>
            </div>

            <p className="font-serif italic text-base sm:text-lg text-white/70 leading-relaxed font-light">
              « Every Vellorea composition is an architectural sculpture composed of 40 individual dawn-cut stems. Click "Deconstruct Stems" to explode the bouquet in zero gravity and inspect each specimen's pedigree. »
            </p>

            {/* Stem Ingredients List */}
            <div className="space-y-2.5 font-mono text-xs">
              {STEM_ANATOMY.map((stem) => (
                <div
                  key={stem.id}
                  onMouseEnter={() => {
                    setActiveStem(stem);
                    if (!isDeconstructed) setIsDeconstructed(true);
                  }}
                  onMouseLeave={() => setActiveStem(null)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    activeStem?.id === stem.id
                      ? 'bg-white/[0.12] border-[#C5A880] shadow-lg'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/25 text-white/80'
                  }`}
                >
                  <div>
                    <span className="font-semibold text-white block">{stem.name}</span>
                    <span className="text-[10px] text-white/50 italic">{stem.latin} · {stem.origin}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#C5A880] font-bold">{stem.count} Stems</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <ShimmerButton
                onClick={onOpenInquiryDrawer}
                shimmerColor="#C5A880"
                className="shadow-2xl px-7 py-3.5 bg-[#C5A880] text-[#080A0D]"
              >
                <span className="text-xs uppercase tracking-[0.2em] font-mono font-bold">
                  Inquire Full Recipe (€185)
                </span>
              </ShimmerButton>

              <button
                onClick={onExploreLookbook}
                className="px-5 py-3 rounded-full text-white/50 hover:text-white text-xs uppercase tracking-widest font-mono transition-colors flex items-center gap-2"
              >
                <span>Lookbook</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#C5A880]" />
              </button>
            </div>
          </div>

          {/* Right Column: Zero-Gravity Exploded Interactive Canvas */}
          <div className="lg:col-span-7 flex items-center justify-center relative min-h-[460px] sm:min-h-[520px]">
            
            {/* The Central Master Bouquet */}
            <div
              style={{
                transform: `perspective(1200px) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg) scale(${isDeconstructed ? 0.78 : 1})`,
                transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative w-[300px] sm:w-[380px] aspect-[4/5] rounded-[36px] overflow-hidden border border-white/15 bg-black shadow-[0_30px_90px_rgba(0,0,0,0.85)] z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1200&q=95"
                alt="Vellorea Assembled Bouquet"
                className="w-full h-full object-cover object-center scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-white/90 bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15">
                <span>{isDeconstructed ? 'CORE ARRANGEMENT' : 'SIGNATURE BOUQUET'}</span>
                <span className="text-[#C5A880]">€185</span>
              </div>
            </div>

            {/* Floating Deconstructed Satellite Cards */}
            {STEM_ANATOMY.map((stem) => {
              const isActive = activeStem?.id === stem.id;
              const xPos = isDeconstructed ? stem.offsetX : 0;
              const yPos = isDeconstructed ? stem.offsetY : 0;
              const opacity = isDeconstructed ? 1 : 0;
              const pointerEvents = isDeconstructed ? 'auto' : 'none';

              return (
                <div
                  key={stem.id}
                  style={{
                    transform: `translate3d(${xPos}px, ${yPos}px, 0px) scale(${isDeconstructed ? stem.scale : 0.4})`,
                    opacity: opacity,
                    pointerEvents: pointerEvents as any,
                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  onMouseEnter={() => setActiveStem(stem)}
                  onMouseLeave={() => setActiveStem(null)}
                  className={`absolute z-20 w-48 sm:w-56 p-3 rounded-2xl bg-black/85 backdrop-blur-xl border shadow-2xl font-mono text-xs transition-all ${
                    isActive ? 'border-[#C5A880] scale-105' : 'border-white/20'
                  }`}
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-2 bg-neutral-900 border border-white/10">
                    <img src={stem.image} alt={stem.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-[10px] text-[#C5A880] font-bold">{stem.count} STEMS</div>
                  <div className="font-serif text-xs text-white truncate font-semibold">{stem.name}</div>
                  <div className="text-[9px] text-white/50 italic truncate">{stem.latin}</div>
                  <div className="text-[9px] text-white/70 mt-1 border-t border-white/10 pt-1">
                    {stem.origin}
                  </div>
                </div>
              );
            })}

          </div>

        </div>
      </div>

      {/* ─── BOTTOM HAUTE ATELIER NOTE ─── */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 font-mono text-xs text-white/50">
          <div>TOTAL VASCULAR STEMS: 40 DAWN CUTS · HAND-TIED IN CHARCOAL SILK</div>
          <div className="text-[#C5A880]">[ CLICK TOGGLE ABOVE TO EXPLODE / ASSEMBLE ]</div>
        </div>
      </div>

    </div>
  );
};
