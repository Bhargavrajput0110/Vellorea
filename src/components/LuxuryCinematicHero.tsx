import React, { useRef, useState, useEffect } from 'react';
import { ArrowDown, Sparkles, ChevronRight, Play, Pause } from 'lucide-react';
import { ShimmerButton } from './magicui/ShimmerButton';

interface LuxuryCinematicHeroProps {
  onExploreLookbook: () => void;
  onOpenInquiryDrawer: () => void;
}

// 3 Curated Haute Horlogerie / Haute Floristry Campaigns
const CAMPAIGNS = [
  {
    id: 'nocturne',
    num: '01',
    name: 'Nocturne Opulence',
    subtitle: 'Black Baccara Velvet Roses & Japanese Chocolate Cosmos',
    tagline: 'Private Gala & Candlelit Evenings',
    image: 'https://images.unsplash.com/photo-1710505235775-fe00c617d95a?auto=format&fit=crop&w=2400&q=95',
    moodColor: '#8C1D30',
    origin: 'Sanremo & Cayambe Highlands',
  },
  {
    id: 'seraphic',
    num: '02',
    name: 'Seraphic Dawn',
    subtitle: 'French Ivory Garden Roses & Trailing Mountain Clematis',
    tagline: 'Morning Alabaster Serenity',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=2400&q=95',
    moodColor: '#C5A880',
    origin: 'Aalsmeer Royal Terroir',
  },
  {
    id: 'ikebana',
    num: '03',
    name: 'Architectural Ikebana',
    subtitle: 'Midnight Calla Lilies & Sculptural Vanda Orchids',
    tagline: 'Minimalist Spatial Sculpture',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=2400&q=95',
    moodColor: '#2B3D34',
    origin: 'Kyoto & Grasse Reserve',
  },
];

export const LuxuryCinematicHero: React.FC<LuxuryCinematicHeroProps> = ({
  onExploreLookbook,
  onOpenInquiryDrawer,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, rawX: 0, rawY: 0 });
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance campaigns every 7 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CAMPAIGNS.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const activeCampaign = CAMPAIGNS[activeIdx];

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    setMousePos({
      x: ((clientX / innerWidth) - 0.5) * 8,
      y: ((clientY / innerHeight) - 0.5) * -6,
      rawX: clientX,
      rawY: clientY,
    });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen min-h-[720px] max-h-[1050px] bg-[#050608] text-[#F7F5F0] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* ─────────────────────────────────────────────────────────────
          1. FULL-BLEED HIGH-FASHION BACKGROUND CAMPAIGN LAYERS
      ───────────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {CAMPAIGNS.map((camp, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={camp.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Cinematic Visual with subtle Ken Burns scale animation */}
              <img
                src={camp.image}
                alt={camp.name}
                className={`w-full h-full object-cover object-center scale-105 transition-transform duration-[10000ms] ease-out ${
                  isActive ? 'scale-110' : 'scale-100'
                }`}
                style={{
                  transform: `scale(${isActive ? 1.08 : 1.0}) translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
                }}
              />

              {/* Obsidian Vignette & Couture Fog Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/50 to-[#050608]/85" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050608]/95 via-[#050608]/40 to-[#050608]/95" />
              <div className="absolute inset-0 bg-black/35" />
            </div>
          );
        })}

        {/* Ambient Warm Golden Halos & Mood Glow */}
        <div
          className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(circle 600px at ${mousePos.rawX || '50%'}px ${mousePos.rawY || '50%'}px, rgba(197, 168, 128, 0.09) 0%, transparent 75%)`,
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[700px] blur-[200px] rounded-full pointer-events-none transition-colors duration-1000 opacity-20"
          style={{ backgroundColor: activeCampaign.moodColor }}
        />
      </div>

      {/* Top spacing below header */}
      <div className="relative z-20 pt-8 px-6 sm:px-12 lg:px-16" />

      {/* ─────────────────────────────────────────────────────────────
          2. DIOR / CHANEL HAUTE EDITORIAL TYPOGRAPHY
          Quiet Luxury · Monumental Proportion · Pure Sophistication
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-16 flex-1 flex flex-col justify-center">
        
        <div className="max-w-3xl space-y-7">
          
          {/* Haute Pill & Campaign Indicator */}
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-pulse" />
            <span className="text-[10px] font-mono tracking-mega-wide uppercase text-[#C5A880]">
              MAISON BOTANIQUE · PARIS VIII
            </span>
            <span className="text-white/30 text-xs">|</span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/70">
              CAMPAGNE {activeCampaign.num} // {activeCampaign.name}
            </span>
          </div>

          {/* Monumental Headline */}
          <div className="space-y-1">
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-normal text-white leading-[0.92] tracking-tight">
              Poetry in <br />
              <span className="font-serif italic text-[#C5A880] font-light">Motion.</span>
            </h1>
          </div>

          {/* Poetic Editorial Micro-copy */}
          <p className="font-serif italic text-lg sm:text-2xl text-white/80 leading-relaxed font-light max-w-2xl">
            « Real living botanical sculptures, cut at dawn from family estates in Sanremo and Aalsmeer. Conditioned in volcanic mineral cures. Composed as fine art. »
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-5 font-mono text-xs">
            <ShimmerButton
              onClick={onExploreLookbook}
              shimmerColor="#C5A880"
              className="shadow-2xl px-9 py-4 bg-[#C5A880] text-[#050608] hover:bg-[#DFCCA6]"
            >
              <span className="uppercase tracking-[0.24em] font-bold flex items-center gap-2.5">
                <span>Explore Collection</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </span>
            </ShimmerButton>

            <button
              onClick={onOpenInquiryDrawer}
              className="px-7 py-4 rounded-full text-white/80 hover:text-white uppercase tracking-[0.2em] transition-all border border-white/20 hover:border-white/50 hover:bg-white/[0.04] backdrop-blur-sm"
            >
              Bespoke Concierge
            </button>
          </div>

        </div>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. BOTTOM EDITORIAL STATUS BAR & CAMPAIGN CONTROLLER
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-20 pb-7 px-6 sm:px-12 lg:px-16 border-t border-white/[0.08] pt-5 bg-gradient-to-t from-[#050608] to-transparent">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-widest text-white/60">
          
          {/* Provenance Coordinates */}
          <div className="flex items-center gap-4">
            <span className="text-white/40">ATELIER:</span>
            <span className="text-white/80">14 RUE ROYALE, 75008 PARIS</span>
            <span className="text-white/20 hidden sm:inline">•</span>
            <span className="text-[#C5A880] hidden sm:inline">{activeCampaign.origin}</span>
          </div>

          {/* Haute Campaign Selector Chips */}
          <div className="flex items-center gap-2">
            {CAMPAIGNS.map((camp, idx) => {
              const isCur = idx === activeIdx;
              return (
                <button
                  key={camp.id}
                  onClick={() => {
                    setActiveIdx(idx);
                    setIsAutoPlaying(false);
                  }}
                  className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-2 border ${
                    isCur
                      ? 'bg-white/10 text-white border-[#C5A880]/60'
                      : 'text-white/40 border-white/5 hover:text-white/70 hover:border-white/20'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isCur ? 'bg-[#C5A880]' : 'bg-white/30'}`} />
                  <span>{camp.num} {camp.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* White-Glove Guarantee */}
          <div className="flex items-center gap-2 text-right">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white/70">WHITE-GLOVE SAME-DAY DISPATCH ACTIVE</span>
          </div>

        </div>
      </div>

    </section>
  );
};
