import React, { useState, useEffect, useRef } from 'react';
import { Clock, Sparkles, Droplets, ArrowDown, ArrowUpRight, Play, Pause, Sun, Moon } from 'lucide-react';
import { ShimmerButton } from '../magicui/ShimmerButton';

interface TimeLapseBloomHeroProps {
  onOpenInquiryDrawer: () => void;
  onExploreLookbook: () => void;
  onSelectHeroFlower: (id: string) => void;
}

interface BloomStage {
  time: string;
  phase: string;
  title: string;
  subtitle: string;
  story: string;
  temperature: string;
  hydration: string;
  lightLevel: string;
  // High quality images representing bud -> opening -> peak bloom -> dressed
  image: string;
}

const BLOOM_STAGES: BloomStage[] = [
  {
    time: '05:00 AM',
    phase: 'DAWN HARVEST',
    title: 'The Closed Bud Awakening',
    subtitle: 'Royal Aalsmeer Cut · Zero Sunlight',
    story: 'Cut in total darkness while morning dew hermetically seals the petal pores. The bud holds all its future fragrance in tight reserve.',
    temperature: '4.2°C Cold Chain',
    hydration: '100% Dew Sealed',
    lightLevel: '12% Soft Dawn',
    image: 'https://images.unsplash.com/photo-1548625361-1250325fbf5e?auto=format&fit=crop&w=1400&q=95',
  },
  {
    time: '10:30 AM',
    phase: 'FIRST LIGHT',
    title: 'The Outer Petals Unfurl',
    subtitle: 'Cold Spring Mineral Infusion',
    story: 'As ambient room temperature touches the outer guard petals, they breathe open. Chilled mineral water surges through the vascular stems.',
    temperature: '8.5°C Ambient',
    hydration: '98% Hydrated',
    lightLevel: '45% Natural Diffused',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1400&q=95',
  },
  {
    time: '03:00 PM',
    phase: 'VELVET FULL BLOOM',
    title: 'Peak Sculptural Grandeur',
    subtitle: 'Scent Sillage at Maximum Intensity',
    story: 'Sixteen layers of velvety crimson damask petals achieve geometric harmony. Notes of dark blackberry, wild honey, and rich cocoa radiate.',
    temperature: '18°C Atelier Climate',
    hydration: '96% Cell Turgor',
    lightLevel: '85% Golden Amber',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1400&q=95',
  },
  {
    time: '07:30 PM',
    phase: 'HAUTE PRESENTATION',
    title: 'Dressed in Charcoal Silk',
    subtitle: 'Paris VIII Salon Courier Ready',
    story: 'Hand-tied with double-faced Italian silk ribbon and sealed with the Vellorea Paris 24k gold wax insignia. Ready for grand dinner tables.',
    temperature: '16°C Cellar Rest',
    hydration: '14-Day Guaranteed Life',
    lightLevel: '35% Candlelight',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1400&q=95',
  },
];

export const TimeLapseBloomHero: React.FC<TimeLapseBloomHeroProps> = ({
  onOpenInquiryDrawer,
  onExploreLookbook,
  onSelectHeroFlower,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  // Scroll tracker inside pinned container (0 to 1)
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;
      const current = -rect.top;
      const progress = Math.min(Math.max(current / totalScrollable, 0), 1);
      setScrollProgress(progress);
      
      // Map progress to stage index
      const stage = Math.min(Math.floor(progress * BLOOM_STAGES.length), BLOOM_STAGES.length - 1);
      setActiveStageIdx(stage);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-play time-lapse if user toggles play
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % BLOOM_STAGES.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    setMousePos({
      x: ((clientX / innerWidth) - 0.5) * 16,
      y: ((clientY / innerHeight) - 0.5) * -14,
    });
  };

  const currentStage = BLOOM_STAGES[activeStageIdx];

  const handleManualScrub = (idx: number) => {
    setIsAutoPlaying(false);
    setActiveStageIdx(idx);
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const containerTop = rect.top + scrollTop;
    const target = containerTop + (idx / (BLOOM_STAGES.length - 1)) * (rect.height - window.innerHeight);
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full bg-[#07090C] text-[#F7F5F0] min-h-[350vh] select-none"
    >
      {/* ─────────────────────────────────────────────────────────────
          PINNED FULL-VIEWPORT STAGE
      ───────────────────────────────────────────────────────────── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        
        {/* Atmospheric Backlights */}
        <div className="absolute top-1/3 left-1/4 w-[650px] h-[550px] bg-[#C5A880]/[0.05] blur-[160px] pointer-events-none rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[550px] h-[500px] bg-[#8C1D30]/[0.08] blur-[170px] pointer-events-none rounded-full" />

        {/* ─── TOP STATUS BAR: REAL-TIME TIME-LAPSE TELEMETRY ─── */}
        <div className="relative z-30 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10 font-mono text-[11px] uppercase tracking-widest text-white/60">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-semibold">TIME-LAPSE BOTANICAL LAB</span>
              <span className="text-white/30">•</span>
              <span className="text-[#C5A880]">{currentStage.time} ({currentStage.phase})</span>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white/80 hover:text-white transition-all text-[10px]"
              >
                {isAutoPlaying ? <Pause className="w-3 h-3 text-[#C5A880]" /> : <Play className="w-3 h-3 text-[#C5A880]" />}
                <span>{isAutoPlaying ? 'Pause Time' : 'Auto-Bloom'}</span>
              </button>

              <span className="text-white/40 hidden sm:inline">[ SCROLL TO SCRUB TIME ]</span>
            </div>
          </div>
        </div>

        {/* ─── MAIN STAGE: EDITORIAL LEFT + CENTRAL MACRO BLOOM ─── */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Stage Details & Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C5A880]" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A880]">
                  {currentStage.time} · STAGE 0{activeStageIdx + 1} OF 04
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl text-white font-normal leading-[1.02] tracking-tight">
                {currentStage.title}
              </h1>

              <div className="font-serif italic text-[#C5A880] text-lg sm:text-xl font-light">
                « {currentStage.subtitle} »
              </div>
            </div>

            <p className="font-serif italic text-base text-white/70 leading-relaxed font-light max-w-md">
              {currentStage.story}
            </p>

            {/* Live Environmental Telemetry Pills */}
            <div className="grid grid-cols-3 gap-2.5 pt-2 font-mono text-[10px]">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="text-white/40 block text-[9px] uppercase">Temp</span>
                <span className="text-[#C5A880] font-semibold block mt-0.5">{currentStage.temperature}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="text-white/40 block text-[9px] uppercase">Cell Hydration</span>
                <span className="text-white font-semibold block mt-0.5">{currentStage.hydration}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="text-white/40 block text-[9px] uppercase">Sunlight</span>
                <span className="text-white font-semibold block mt-0.5">{currentStage.lightLevel}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <ShimmerButton
                onClick={onOpenInquiryDrawer}
                shimmerColor="#C5A880"
                className="shadow-2xl px-7 py-3 bg-[#C5A880] text-[#080A0D]"
              >
                <span className="text-xs uppercase tracking-[0.2em] font-mono font-bold">
                  Inquire This Bloom (€185)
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

          {/* Right Column: Macro Living Time-Lapse Sculpture with 3D Tilt */}
          <div className="lg:col-span-7 flex items-center justify-center relative">
            
            {/* Ambient Radial Spotlight */}
            <div className="absolute inset-0 bg-radial from-[#C5A880]/10 via-transparent to-transparent blur-2xl pointer-events-none" />

            <div
              style={{
                transform: `perspective(1200px) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`,
                transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative w-full max-w-[480px] aspect-[4/5] rounded-[36px] overflow-hidden border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.85)] bg-black group"
            >
              {/* Dynamic Image Cross-Fade representing time-lapse bloom */}
              {BLOOM_STAGES.map((stage, idx) => (
                <img
                  key={stage.time}
                  src={stage.image}
                  alt={stage.title}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ${
                    activeStageIdx === idx
                      ? 'opacity-100 scale-100 filter-none'
                      : 'opacity-0 scale-105 filter blur-sm pointer-events-none'
                  }`}
                />
              ))}

              {/* Cinematic Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Time Stamp Watermark */}
              <div className="absolute top-6 left-6 font-mono text-xs uppercase tracking-widest bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90">
                <span className="text-[#C5A880] mr-2">●</span>
                <span>{currentStage.time}</span>
              </div>

              {/* Bottom Tag */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-white/80 bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15">
                <span className="text-white text-xs">{currentStage.phase}</span>
                <span className="text-[#C5A880] font-semibold">{currentStage.temperature}</span>
              </div>
            </div>

          </div>

        </div>

        {/* ─── BOTTOM SCRUBBER BAR: INTERACTIVE TIMELINE ─── */}
        <div className="relative z-30 pb-8 px-6 sm:px-10 lg:px-14 max-w-7xl mx-auto w-full">
          <div className="p-2 sm:p-2.5 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/15 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Scrubber Steps */}
            <div className="grid grid-cols-4 gap-2 w-full sm:w-auto flex-1 font-mono text-xs">
              {BLOOM_STAGES.map((stage, idx) => (
                <button
                  key={stage.time}
                  onClick={() => handleManualScrub(idx)}
                  className={`px-3 py-2.5 rounded-xl text-left transition-all border ${
                    activeStageIdx === idx
                      ? 'bg-white/[0.1] text-white border-[#C5A880] shadow-lg'
                      : 'bg-white/[0.02] hover:bg-white/[0.05] text-white/50 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={activeStageIdx === idx ? 'text-[#C5A880] font-bold' : 'text-white/40'}>
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] text-white/60">{stage.time}</span>
                  </div>
                  <div className="font-serif text-xs truncate mt-0.5">{stage.phase}</div>
                </button>
              ))}
            </div>

            {/* Overall time progress indicator */}
            <div className="hidden lg:flex items-center gap-4 px-4 font-mono text-[11px] text-white/60">
              <span>DAWN 05:00</span>
              <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C5A880] transition-all duration-300"
                  style={{ width: `${((activeStageIdx + 1) / BLOOM_STAGES.length) * 100}%` }}
                />
              </div>
              <span>NIGHT 20:00</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
