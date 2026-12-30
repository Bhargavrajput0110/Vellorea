import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { ShimmerButton } from '../magicui/ShimmerButton';

interface MorphoScrollHeroProps {
  onOpenInquiryDrawer: () => void;
  onExploreLookbook: () => void;
  onSelectHeroFlower: (id: string) => void;
}

const CHAPTERS = [
  { num: '01', title: 'The Beginning' },
  { num: '02', title: 'The Dawn Cut' },
  { num: '03', title: 'Mineral Flow' },
  { num: '04', title: 'Living Art' },
];

export const MorphoScrollHero: React.FC<MorphoScrollHeroProps> = ({
  onOpenInquiryDrawer,
  onExploreLookbook,
  onSelectHeroFlower,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoMistRef = useRef<HTMLVideoElement>(null);
  const videoWaterRef = useRef<HTMLVideoElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Track scroll position inside pinned container (0 to 1)
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;
      const current = -rect.top;
      const progress = Math.min(Math.max(current / totalScrollable, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse parallax for subtle organic 3D movement
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = ((clientX / innerWidth) - 0.5) * 12; // subtle -6 to +6 deg
    const y = ((clientY / innerHeight) - 0.5) * -10;
    setMousePos({ x, y });
  };

  // Determine active chapter based on scroll
  const currentChapterIdx = Math.min(Math.floor(scrollProgress * 4), 3);

  // Smooth camera dolly & scale
  // As user scrolls: scales up from 1 to 1.18, gently floats and rotates
  const bouquetScale = 1 + scrollProgress * 0.16;
  const bouquetRotateY = mousePos.x + (scrollProgress > 0.5 ? (scrollProgress - 0.5) * 16 : -scrollProgress * 12);
  const bouquetRotateX = mousePos.y;

  // Jump to chapter
  const scrollToChapter = (index: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const containerTop = rect.top + scrollTop;
    const target = containerTop + (index / 3) * (rect.height - window.innerHeight);
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full bg-[#050608] text-[#F7F5F0] min-h-[400vh] select-none"
    >
      {/* ─────────────────────────────────────────────────────────────
          STICKY 100VH FULL-BLEED CINEMATIC STAGE (EXACT MORPHO WATER)
          NO BOXES · NO CARDS · NO BORDERS · PURE ATMOSPHERE
      ───────────────────────────────────────────────────────────── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        
        {/* ─── FULL-SCREEN CINEMATIC BACKGROUND VIDEO 01: DAWN MIST ─── */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <video
            ref={videoMistRef}
            src="https://morphowater.com/assets/blue-zone/mist.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center opacity-30 mix-blend-screen scale-105 transition-opacity duration-1000"
          />
          {/* Edge vignette & luxury obsidian falloff */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-[#050608]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050608]/90 via-transparent to-[#050608]/90" />
        </div>

        {/* ─── FULL-SCREEN CINEMATIC BACKGROUND VIDEO 02: LIQUID FLOW (FADES IN ON SCROLL) ─── */}
        <div
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none transition-opacity duration-1000"
          style={{ opacity: scrollProgress > 0.45 ? 0.35 : 0 }}
        >
          <video
            ref={videoWaterRef}
            src="https://morphowater.com/assets/costa-pacific.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center mix-blend-screen scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-[#050608]" />
        </div>

        {/* Dynamic Warm Ambient Halos */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[700px] bg-[#C5A880]/[0.05] blur-[180px] pointer-events-none rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[500px] bg-[#8C1D30]/[0.06] blur-[170px] pointer-events-none rounded-full" />

        {/* ─── MORPHO WATER JOURNEY RAIL (RIGHT SIDE) ─── */}
        <div className="hidden md:flex flex-col items-end justify-center absolute right-8 sm:right-14 top-1/2 -translate-y-1/2 z-30 pointer-events-auto">
          <div className="flex flex-col items-end space-y-4 font-mono text-[10px] tracking-widest uppercase">
            <span className="text-[#C5A880] font-semibold">
              0{currentChapterIdx + 1} / 04
            </span>

            {/* Vertical timeline line */}
            <div className="relative w-[1px] h-32 bg-white/10 rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 w-full bg-[#C5A880] transition-all duration-200"
                style={{ height: `${scrollProgress * 100}%` }}
              />
            </div>

            {/* Chapter names */}
            <div className="flex flex-col items-end space-y-3">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.num}
                  onClick={() => scrollToChapter(idx)}
                  className="group flex items-center gap-3 transition-all"
                >
                  <span
                    className={`text-[9px] uppercase tracking-wider transition-all hidden lg:inline ${
                      currentChapterIdx === idx
                        ? 'text-white font-bold opacity-100 translate-x-0'
                        : 'text-white/30 opacity-0 group-hover:opacity-80 translate-x-1'
                    }`}
                  >
                    {ch.title}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      currentChapterIdx === idx
                        ? 'bg-[#C5A880] scale-150 shadow-[0_0_8px_#C5A880]'
                        : 'bg-white/20 group-hover:bg-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ─── CENTERSTAGE: THE LIVING BOUQUET SCULPTURE ─── */}
        {/* Floating organically in zero-gravity with organic mask blend */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none overflow-hidden">
          <div
            style={{
              transform: `perspective(1200px) scale(${bouquetScale}) rotateX(${bouquetRotateX}deg) rotateY(${bouquetRotateY}deg)`,
              transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="relative w-[340px] sm:w-[460px] lg:w-[540px] aspect-[4/5] flex items-center justify-center pointer-events-auto group"
          >
            {/* Deep Ambient Shadow Under Bouquet */}
            <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 w-4/5 h-24 bg-black/95 blur-3xl rounded-full pointer-events-none" />

            {/* Seamless Organic Radial Mask (No rectangular edges!) */}
            <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center [mask-image:radial-gradient(circle_at_center,black_64%,transparent_96%)] [-webkit-mask-image:radial-gradient(circle_at_center,black_64%,transparent_96%)]">
              <img
                src="https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1400&q=95"
                alt="Vellorea Living Velvet Red Roses"
                className="w-full h-full object-cover object-center scale-105 drop-shadow-2xl transition-transform duration-1000 group-hover:scale-110"
                draggable={false}
              />
              
              {/* Soft atmospheric gradient sheen */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050608]/70 via-transparent to-[#050608]/30 pointer-events-none" />
            </div>

            {/* Quiet Luxury Price Tag Floating Below */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap z-20 font-mono text-[10px] tracking-widest uppercase text-white/50">
              [ NOCTURNE OPULENCE · €185 ]
            </div>
          </div>
        </div>

        {/* ─── NARRATIVE CHAPTERS: PURE EDITORIAL TYPOGRAPHY ─── */}
        {/* NO BOXES · NO CARDS · LARGE QUIET-LUXURY TYPE THAT BREATHES */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-16 flex-1 flex flex-col justify-center pointer-events-none">
          
          {/* ─── CHAPTER 01: HERO // "A WORLD WITHIN." (Scroll 0% – 25%) ─── */}
          <div
            className={`transition-all duration-700 max-w-xl space-y-6 ${
              scrollProgress < 0.25
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 -translate-y-12 pointer-events-none'
            }`}
          >
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-mega-wide uppercase text-[#C5A880] block">
                VELLOREA · MAISON BOTANIQUE
              </span>

              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-normal text-white leading-[0.92] tracking-tight">
                A world <br />
                <span className="font-serif italic text-[#C5A880]">within.</span>
              </h1>
            </div>

            <p className="font-serif italic text-base sm:text-xl text-white/70 leading-relaxed font-light max-w-md">
              « Pure botanical artistry. Born in dawn mist, conditioned in chilled mineral water, arranged as fine art. »
            </p>

            <div className="pt-2 flex items-center gap-6 font-mono text-xs">
              <button
                onClick={onOpenInquiryDrawer}
                className="px-8 py-3.5 rounded-full bg-[#C5A880] text-[#050608] hover:bg-[#E0CDA8] transition-all font-bold tracking-[0.2em] uppercase shadow-2xl"
              >
                Inquire Bouquet
              </button>

              <button
                onClick={onExploreLookbook}
                className="text-white/50 hover:text-white transition-colors tracking-widest uppercase flex items-center gap-2"
              >
                <span>Scroll Down</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#C5A880] animate-bounce" />
              </button>
            </div>
          </div>

          {/* ─── CHAPTER 02: "A SMALL CLICK. A WORLD OPENS." (Scroll 25% – 50%) ─── */}
          <div
            className={`transition-all duration-700 max-w-xl space-y-6 ${
              scrollProgress >= 0.25 && scrollProgress < 0.50
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-12 pointer-events-none'
            }`}
          >
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A880] block">
                01 — THE FIRST MOMENT
              </span>

              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-normal text-white leading-[0.96]">
                Cut before <br />
                <span className="font-serif italic text-[#C5A880]">first light.</span>
              </h2>
            </div>

            <p className="font-serif italic text-base sm:text-xl text-white/70 leading-relaxed font-light max-w-md">
              « Sourced at 05:00 AM from private Dutch auctions and Sanremo volcanic glasshouses. Every stem cut while morning dew hermetically seals the petal pores. »
            </p>

            <div className="font-mono text-xs text-white/50 uppercase tracking-widest">
              ROYAL AALSMEER LOT #849 · 4°C COLD CHAIN
            </div>
          </div>

          {/* ─── CHAPTER 03: "LET THE OUTSIDE IN." (Scroll 50% – 75%) ─── */}
          <div
            className={`transition-all duration-700 max-w-xl ml-auto text-right space-y-6 ${
              scrollProgress >= 0.50 && scrollProgress < 0.75
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-12 pointer-events-none'
            }`}
          >
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A880] block">
                02 — STEP INSIDE
              </span>

              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-normal text-white leading-[0.96]">
                Chilled volcanic <br />
                <span className="font-serif italic text-[#C5A880]">mineral cure.</span>
              </h2>
            </div>

            <p className="font-serif italic text-base sm:text-xl text-white/70 leading-relaxed font-light max-w-md ml-auto">
              « Conditioned in pH 7.2 pure mineral water enriched with natural calcium and magnesium. Vascular tension is locked for 14 days of guaranteed life. »
            </p>

            <div className="font-mono text-xs text-white/50 uppercase tracking-widest">
              PH 7.2 BALANCED · 14-DAY LIVING BLOOM
            </div>
          </div>

          {/* ─── CHAPTER 04: "BACK TO WHAT MATTERS." (Scroll 75% – 100%) ─── */}
          <div
            className={`transition-all duration-700 max-w-2xl mx-auto text-center space-y-6 ${
              scrollProgress >= 0.75
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-12 pointer-events-none'
            }`}
          >
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A880] block">
                03 — NATURE, UNFILTERED
              </span>

              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-normal text-white leading-[0.96]">
                Living art for your <br />
                <span className="font-serif italic text-[#C5A880]">rarest moments.</span>
              </h2>
            </div>

            <p className="font-serif italic text-base sm:text-lg text-white/70 leading-relaxed font-light max-w-md mx-auto">
              « Hand-tied with Italian charcoal silk ribbon and sealed with the 24k gold wax insignia. Ready for grand dinner tables. »
            </p>

            <div className="pt-2 flex items-center justify-center gap-4 font-mono text-xs">
              <ShimmerButton
                onClick={onOpenInquiryDrawer}
                shimmerColor="#C5A880"
                className="shadow-2xl px-8 py-3.5 bg-[#C5A880] text-[#050608]"
              >
                <span className="uppercase tracking-[0.2em] font-bold">
                  Inquire Signature Edition (€185)
                </span>
              </ShimmerButton>

              <button
                onClick={onExploreLookbook}
                className="px-6 py-3 rounded-full text-white/60 hover:text-white uppercase tracking-widest transition-colors"
              >
                Explore Collection ↓
              </button>
            </div>
          </div>

        </div>

        {/* ─── BOTTOM MINIMALIST TICKER (EXACT MORPHO WATER STYLE) ─── */}
        <div className="relative z-30 pb-6 px-6 sm:px-12 lg:px-16 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/40 border-t border-white/[0.06] pt-4">
          <div>PARIS VIII · 14 RUE ROYALE</div>
          <div className="text-[#C5A880] hidden sm:block">SCROLL TO EXPLORE</div>
          <div>EST. 2026</div>
        </div>

      </div>
    </div>
  );
};