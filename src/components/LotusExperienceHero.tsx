import React, { useState, useEffect } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface LotusExperienceHeroProps {
  onExploreLookbook: () => void;
  onOpenInquiryDrawer: () => void;
  theme?: 'dark' | 'light';
}

// 4 Narrative Chapters directly from HorizonX Lotus Perfume (Daylight Alba & Midnight Noir)
const CHAPTERS = [
  {
    id: 'bloom',
    label: 'THE BLOOM',
    number: '01',
    category: 'EAU DE PARFUM · MAISON VELLOREA',
    headline: 'Bloom is not a season.',
    headlineItalic: 'It’s living art.',
    description:
      'Pink lotus, velvet garden roses and white musk, kept in a living sculptural jewel that opens like the flower it came from.',
    imageDark: '/lotus/cover.webp',
    imageLight: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=2400&q=95',
  },
  {
    id: 'ritual',
    label: 'THE RITUAL',
    number: '02',
    category: 'THE ATELIER PROTOCOL',
    headline: 'Lift the jewel, slowly.',
    headlineItalic: 'Let the petals breathe.',
    description:
      'Harvested at 05:00 AM while morning dew seals the petal pores. Resting in chilled volcanic mineral water before Paris styling.',
    imageDark: '/lotus/lift.webp',
    imageLight: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=2400&q=95',
  },
  {
    id: 'mist',
    label: 'THE MIST',
    number: '03',
    category: 'DAWN MINERAL CONDITIONING',
    headline: 'Three breaths of rose,',
    headlineItalic: 'one soft velvet veil.',
    description:
      'A fine rose-tinted mist settles on the petals, bright at first touch and richer as the living floral oils warm into the salon.',
    imageDark: '/lotus/breaths.webp',
    imageLight: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=2400&q=95',
  },
  {
    id: 'showroom',
    label: 'THE SHOWROOM',
    number: '04',
    category: 'PRIVATE SALON · 14 RUE ROYALE',
    headline: 'A sunken sanctuary,',
    headlineItalic: 'sculpted under stone.',
    description:
      'Under the grand classical arches of Paris VIII, each bespoke arrangement rests upon stone plinths awaiting white-glove courier dispatch.',
    imageDark: '/lotus/showroom.webp',
    imageLight: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=95',
  },
];

export const LotusExperienceHero: React.FC<LotusExperienceHeroProps> = ({
  onExploreLookbook,
  onOpenInquiryDrawer,
  theme = 'dark',
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const isDark = theme === 'dark';
  const activeChapter = CHAPTERS[activeIdx];

  // Graceful auto-advance loop (6 seconds per narrative chapter)
  useEffect(() => {
    if (isPaused) return;

    const intervalTime = 6500;
    const stepTime = 50;
    const increment = (stepTime / intervalTime) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIdx((curr) => (curr + 1) % CHAPTERS.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, [isPaused, activeIdx]);

  const handleSelectChapter = (idx: number) => {
    setActiveIdx(idx);
    setProgress(0);
    soundEngine.playScentChime();
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? CHAPTERS.length - 1 : prev - 1));
    setProgress(0);
    soundEngine.playScentChime();
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev + 1) % CHAPTERS.length);
    setProgress(0);
    soundEngine.playScentChime();
  };

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative w-full h-[calc(100vh-74px)] min-h-[580px] max-h-[880px] overflow-hidden flex flex-col justify-between select-none transition-colors duration-500 ${
        isDark ? 'bg-[#1E0D14]' : 'bg-[#FAF7F2]'
      }`}
    >
      {/* ─────────────────────────────────────────────────────────────
          1. 4K CINEMATIC SCENE IMAGES (FULL BLEED, NO SHAKING, NO WHITE OVERLAYS)
      ───────────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {CHAPTERS.map((chap, idx) => {
          const isActive = idx === activeIdx;

          return (
            <div
              key={chap.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out will-change-opacity ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={isDark ? chap.imageDark : chap.imageLight}
                alt={chap.headline}
                className="w-full h-full object-cover object-center scale-100"
              />

              {/* Natural Lighting Scrims - ZERO WHITE FOG */}
              {isDark ? (
                <>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/45 pointer-events-none" />
                </>
              ) : (
                <>
                  {/* Clean daylight atmosphere with subtle bottom shadow for text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />
                </>
              )}
            </div>
          );
        })}

        {/* Ambient Subtle Radial Glow */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] blur-[160px] rounded-full pointer-events-none ${
            isDark ? 'bg-[#E8A5B8]/[0.08]' : 'bg-[#BFA175]/[0.10]'
          }`}
        />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. TOP STATUS BAR (PERFECTLY FRAMED)
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 pt-4 sm:pt-5 flex items-center justify-between">
        <div
          className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full backdrop-blur-md border text-[11px] font-sans tracking-widest uppercase shadow-md transition-all ${
            isDark
              ? 'bg-black/50 border-white/20 text-white/90'
              : 'bg-white/90 border-[#151413]/15 text-[#151413]'
          }`}
        >
          <span className={`w-2 h-2 rounded-full animate-pulse ${isDark ? 'bg-[#E8A5B8]' : 'bg-[#8C6E45]'}`} />
          <span className={`font-semibold ${isDark ? 'text-[#E8A5B8]' : 'text-[#8C6E45]'}`}>
            SCENE {activeChapter.number}
          </span>
          <span className={isDark ? 'text-white/40' : 'text-[#151413]/30'}>/</span>
          <span className={isDark ? 'text-white/90' : 'text-[#151413]/85'}>{activeChapter.label}</span>
        </div>

        <div
          className={`text-[10px] sm:text-[11px] font-sans tracking-widest uppercase hidden sm:block ${
            isDark ? 'text-white/70' : 'text-[#151413]/70 font-medium'
          }`}
        >
          14 RUE ROYALE, 75008 PARIS
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. MAIN CONTENT LAYER (FITS 100% IN THIS SCREEN FRAME)
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 flex-1 flex flex-col justify-end pb-4 sm:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          
          {/* Left: Refined Proportioned Narrative Card (Zero Overlapping, Zero Cutoff) */}
          <div className="lg:col-span-8 relative">
            <div
              key={activeChapter.id}
              className={`space-y-3.5 max-w-xl p-5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl backdrop-blur-xl border transition-all duration-500 shadow-2xl animate-fade-in ${
                isDark
                  ? 'bg-black/55 border-white/15 text-white shadow-[0_20px_50px_rgba(0,0,0,0.6)]'
                  : 'bg-white/90 border-[#151413]/10 text-[#151413] shadow-[0_20px_50px_rgba(0,0,0,0.08)]'
              }`}
            >
              {/* Category Line with horizontal rule */}
              <div className="flex items-center gap-2.5">
                <span className={`w-6 h-[1px] ${isDark ? 'bg-white/60' : 'bg-[#151413]/40'}`} />
                <span
                  className={`text-[10px] sm:text-[11px] font-sans tracking-widest uppercase font-semibold ${
                    isDark ? 'text-white/80' : 'text-[#8C6E45]'
                  }`}
                >
                  {activeChapter.category}
                </span>
              </div>

              {/* Monumental Headline (Scaled to Fit Beautifully Inside Viewport) */}
              <h1
                className={`font-display text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.04] tracking-tight ${
                  isDark ? 'text-white' : 'text-[#151413]'
                }`}
              >
                {activeChapter.headline} <br />
                <span className={`font-serif italic font-light ${isDark ? 'text-[#F7D5DF]' : 'text-[#3D1520]'}`}>
                  {activeChapter.headlineItalic}
                </span>
              </h1>

              {/* Poetic Subtitle */}
              <p
                className={`font-serif italic text-xs sm:text-sm lg:text-[15px] leading-relaxed font-light max-w-lg line-clamp-2 sm:line-clamp-none ${
                  isDark ? 'text-white/85' : 'text-[#4A443E]'
                }`}
              >
                « {activeChapter.description} »
              </p>

              {/* Action Buttons Bar */}
              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-sans tracking-wider">
                <button
                  onClick={onExploreLookbook}
                  className={`px-6 sm:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-300 font-semibold uppercase tracking-[0.16em] flex items-center gap-2 shadow-xl hover:scale-102 active:scale-95 text-[11px] sm:text-xs ${
                    isDark
                      ? 'bg-white text-[#151413] hover:bg-[#F7D5DF]'
                      : 'bg-[#151413] text-[#FAF7F2] hover:bg-[#3D1520]'
                  }`}
                >
                  <span>Discover The Collection</span>
                  <ArrowDown className={`w-3.5 h-3.5 ${isDark ? 'text-[#3D1520]' : 'text-[#BFA175]'}`} />
                </button>

                <button
                  onClick={onOpenInquiryDrawer}
                  className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-full backdrop-blur-md border transition-all uppercase tracking-[0.14em] font-medium text-[11px] sm:text-xs ${
                    isDark
                      ? 'bg-black/40 hover:bg-black/70 border-white/30 hover:border-white text-white'
                      : 'bg-white/80 hover:bg-white border-[#151413]/20 hover:border-[#151413] text-[#151413] shadow-sm'
                  }`}
                >
                  Bespoke Inquiries
                </button>
              </div>
            </div>
          </div>

          {/* Right: Chapter Navigation & Down Scroll Prompt */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end space-y-3">
            
            {/* Interactive Chapter Selector Box */}
            <div
              className={`p-3 sm:p-3.5 rounded-2xl backdrop-blur-xl border flex flex-col gap-2 font-sans transition-all shadow-lg ${
                isDark
                  ? 'bg-black/55 border-white/15 text-white/90'
                  : 'bg-white/90 border-[#151413]/10 text-[#151413]'
              }`}
            >
              <div className="flex items-center justify-between gap-4 text-[10px] tracking-widest uppercase pb-1.5 border-b border-current/10">
                <span className="font-semibold">CHAPTERS</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={handlePrev}
                    className="p-1 rounded-full hover:bg-current/10 transition-colors"
                    title="Previous Scene"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-1 rounded-full hover:bg-current/10 transition-colors"
                    title="Next Scene"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 4 Clickable Chapter Tabs */}
              <div className="flex flex-col gap-1.5 text-xs">
                {CHAPTERS.map((chap, idx) => {
                  const isCurrent = idx === activeIdx;

                  return (
                    <button
                      key={chap.id}
                      onClick={() => handleSelectChapter(idx)}
                      className={`text-left px-3 py-1.5 rounded-lg text-[11px] tracking-wider uppercase transition-all flex items-center justify-between gap-3 relative overflow-hidden ${
                        isCurrent
                          ? isDark
                            ? 'bg-white/15 text-[#E8A5B8] font-bold'
                            : 'bg-[#151413]/10 text-[#8C6E45] font-bold'
                          : 'text-current/60 hover:text-current hover:bg-current/5'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[9px] opacity-60">{chap.number}</span>
                        <span>{chap.label}</span>
                      </span>

                      {/* Active Scene Mini Timer Line */}
                      {isCurrent && (
                        <span
                          className={`absolute bottom-0 left-0 h-[2px] ${
                            isDark ? 'bg-[#E8A5B8]' : 'bg-[#8C6E45]'
                          }`}
                          style={{ width: `${progress}%` }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scroll Down Prompt (Smooth One-Click / Wheel Down to Collection) */}
            <div
              onClick={onExploreLookbook}
              className={`flex items-center gap-2 text-[10px] font-sans tracking-widest uppercase cursor-pointer transition-colors pt-1 ${
                isDark ? 'text-white/70 hover:text-white' : 'text-[#151413]/70 hover:text-[#151413]'
              }`}
            >
              <span>SCROLL TO EXPLORE</span>
              <span className="animate-bounce">↓</span>
            </div>

          </div>

        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. BOTTOM PROVENANCE MICRO-HAIRLINE (FULLY VISIBLE INSIDE FRAME)
      ───────────────────────────────────────────────────────────── */}
      <div
        className={`relative z-10 py-2.5 px-6 sm:px-10 lg:px-14 border-t backdrop-blur-md flex items-center justify-between text-[10px] font-sans uppercase tracking-widest ${
          isDark
            ? 'border-white/15 bg-black/40 text-white/60'
            : 'border-[#151413]/10 bg-[#FAF7F2]/90 text-[#151413]/70'
        }`}
      >
        <div>14 RUE ROYALE, 75008 PARIS</div>
        <div className={`hidden sm:inline ${isDark ? 'text-[#E8A5B8]' : 'text-[#8C6E45] font-semibold'}`}>
          MAISON BOTANIQUE · PARIS VIII
        </div>
        <div>WHITE-GLOVE DISPATCH ACTIVE</div>
      </div>
    </section>
  );
};
