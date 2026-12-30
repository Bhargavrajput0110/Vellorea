import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  Play,
  Pause,
  Sparkles,
} from 'lucide-react';
import { FLORAL_UNIVERSES, FloralUniverse, universeToFlowerDesign } from '../../data/universes';
import { FlowerDesign } from '../../types';
import { InteractivePetalEngine, PetalEngineHandle } from './InteractivePetalEngine';

interface UnifiedBloomExperienceProps {
  onSelectFlower: (flower: FlowerDesign) => void;
  onAddToInquiry: (flower: FlowerDesign) => void;
  inquiryItemIds: string[];
  onActiveUniverseChange: (universe: FloralUniverse, isDark: boolean) => void;
  onScrollToBuilder: () => void;
}

const ALL_HERO_COLORS = [
  '#9F1239',
  '#F472B6',
  '#D97706',
  '#A78BFA',
  '#E11D48',
  '#FB923C',
];

/**
 * Distinct per-universe entrance/exit choreography so every bouquet moves differently on scroll:
 * 0: Eternal Roses    — Rises majestically from the hero lineup into center stage
 * 1: Peony Dreams     — Sweeps in from the right in a soft curved arc
 * 2: Golden Solstice  — Blooms radially from center with warm sunlit rotation
 * 3: Lavender Whisper — Floats gently down from above like Provence mist
 * 4: Pure Elegance    — Serene diagonal glide from lower-left to center
 * 5: Coral Reverie    — Warm sunset zoom-in with graceful counter-rotation
 */
function getUniverseBouquetTransform(
  idx: number,
  enterT: number,
  exitT: number,
  tilt: { rx: number; ry: number; px: number; py: number },
  bloomPulse: boolean
): string {
  const pulse = bloomPulse ? 0.06 : 0;
  const invEnter = 1 - enterT; // 1 -> 0 while entering

  let x = 0;
  let y = 0;
  let scale = 1 + pulse;
  let rotZ = 0;

  switch (idx) {
    case 0: // Rise from bottom hero row
      y = invEnter * 120 - exitT * 60;
      scale = 0.72 + enterT * 0.3 - exitT * 0.08 + pulse;
      rotZ = invEnter * -4 + exitT * 4;
      break;
    case 1: // Arc sweep from right -> exits left
      x = invEnter * 150 - exitT * 130;
      y = invEnter * 35 - exitT * 25;
      scale = 0.84 + enterT * 0.18 - exitT * 0.08 + pulse;
      rotZ = invEnter * 9 - exitT * 8;
      break;
    case 2: // Radial sunlit bloom + rotation
      y = invEnter * 15 - exitT * 30;
      scale = 0.68 + enterT * 0.34 - exitT * 0.1 + pulse;
      rotZ = invEnter * -14 + exitT * 12;
      break;
    case 3: // Descend gently from above like lavender mist
      y = -invEnter * 110 + exitT * 85;
      x = invEnter * -35 + exitT * 30;
      scale = 0.82 + enterT * 0.2 - exitT * 0.08 + pulse;
      rotZ = invEnter * 6 - exitT * 5;
      break;
    case 4: // Serene diagonal glide from lower-left
      x = -invEnter * 130 + exitT * 110;
      y = invEnter * 70 - exitT * 50;
      scale = 0.85 + enterT * 0.17 - exitT * 0.07 + pulse;
      rotZ = invEnter * -7 + exitT * 6;
      break;
    case 5: // Sunset zoom-in bloom
    default:
      scale = 0.74 + enterT * 0.28 - exitT * 0.06 + pulse;
      y = invEnter * 45 - exitT * 45;
      rotZ = invEnter * 10 - exitT * 6;
      break;
  }

  return `translate3d(${x + tilt.px * -0.3}px, ${y + tilt.py * -0.3}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotateZ(${rotZ}deg) scale(${scale})`;
}

export const UnifiedBloomExperience: React.FC<UnifiedBloomExperienceProps> = ({
  onSelectFlower,
  onAddToInquiry,
  inquiryItemIds,
  onActiveUniverseChange,
  onScrollToBuilder,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const petalEngineRef = useRef<PetalEngineHandle>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Timeline: 0..1 = Opening Hero morphing into Universe 0; 1..7 = Universes 0..5
  const [timeline, setTimeline] = useState(0);
  const [hoveredHeroIdx, setHoveredHeroIdx] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [bloomPulse, setBloomPulse] = useState(false);
  const [isCinemaPlaying, setIsCinemaPlaying] = useState(false);

  const prevUniverseIdxRef = useRef<number>(-1);
  const prevDarkRef = useRef<boolean>(false);
  const cinemaRafRef = useRef<number>(0);

  const totalStages = FLORAL_UNIVERSES.length + 1; // 1 Hero + 6 Universes = 7 stages

  // Derived states from continuous timeline
  const heroSplitProgress = Math.max(0, Math.min(1, timeline)); // 0 = full hero, 1 = fully in Universe 0
  const inUniverseMode = timeline >= 0.55;
  const universeFloat = Math.max(0, timeline - 0.85); // 0..6
  const activeIndex = Math.min(
    FLORAL_UNIVERSES.length - 1,
    Math.floor(universeFloat)
  );
  const localProgress = Math.max(0, Math.min(1, universeFloat - activeIndex));
  const activeUniverse = FLORAL_UNIVERSES[activeIndex];
  const isAdded = inquiryItemIds.includes(activeUniverse.id);

  // Scroll smoothly to any universe (0..5) or back to hero (-1)
  const scrollToStage = useCallback(
    (universeIdx: number, startAutoPlay = false) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);

      let targetTimeline = 0;
      if (universeIdx >= 0) {
        const clamped = Math.max(0, Math.min(FLORAL_UNIVERSES.length - 1, universeIdx));
        targetTimeline = 0.85 + clamped + 0.35;
      }

      const targetY = sectionTop + (targetTimeline / totalStages) * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });

      if (startAutoPlay) {
        setTimeout(() => setIsCinemaPlaying(true), 550);
      }
    },
    [totalStages]
  );

  // Continuous Cinema Auto-Play Mode
  useEffect(() => {
    if (!isCinemaPlaying) {
      if (cinemaRafRef.current) cancelAnimationFrame(cinemaRafRef.current);
      return;
    }

    const stopOnUserInput = () => setIsCinemaPlaying(false);
    window.addEventListener('wheel', stopOnUserInput, { passive: true });
    window.addEventListener('touchstart', stopOnUserInput, { passive: true });

    let lastTime = performance.now();
    const step = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const maxScroll = window.scrollY + rect.bottom - window.innerHeight;
      if (window.scrollY >= maxScroll - 4) {
        setIsCinemaPlaying(false);
        return;
      }

      window.scrollBy(0, (dt / 1000) * 230);
      cinemaRafRef.current = requestAnimationFrame(step);
    };

    cinemaRafRef.current = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(cinemaRafRef.current);
      window.removeEventListener('wheel', stopOnUserInput);
      window.removeEventListener('touchstart', stopOnUserInput);
    };
  }, [isCinemaPlaying]);

  // Single RAF-throttled scroll listener
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = Math.max(1, el.offsetHeight - vh);
      const isInView = rect.top <= 40 && rect.bottom >= vh * 0.5;

      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      const t = raw * totalStages;
      setTimeline(t);

      const uFloat = Math.max(0, t - 0.85);
      const uIdx = Math.min(FLORAL_UNIVERSES.length - 1, Math.floor(uFloat));
      const inUni = t >= 0.55;
      const isDarkNow = isInView && inUni && FLORAL_UNIVERSES[uIdx].isDark;

      if (uIdx !== prevUniverseIdxRef.current || isDarkNow !== prevDarkRef.current) {
        const changedUniverse = inUni && uIdx !== prevUniverseIdxRef.current;
        prevUniverseIdxRef.current = uIdx;
        prevDarkRef.current = isDarkNow;
        onActiveUniverseChange(FLORAL_UNIVERSES[uIdx], isDarkNow);

        if (changedUniverse && isInView && petalEngineRef.current) {
          petalEngineRef.current.triggerBurst(
            FLORAL_UNIVERSES[uIdx].petalColors,
            window.innerWidth * 0.5,
            window.innerHeight * 0.48,
            18
          );
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [onActiveUniverseChange, totalStages]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setTilt({
      rx: -ny * 11,
      ry: nx * 13,
      px: nx * 18,
      py: ny * 14,
    });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || !inUniverseMode) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0 && activeIndex < FLORAL_UNIVERSES.length - 1) {
        scrollToStage(activeIndex + 1);
      } else if (dx > 0 && activeIndex > 0) {
        scrollToStage(activeIndex - 1);
      } else if (dx > 0 && activeIndex === 0) {
        scrollToStage(-1);
      }
    }
  };

  const handleBouquetBloomPulse = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBloomPulse(true);
    petalEngineRef.current?.triggerBurst(
      activeUniverse.petalColors,
      e.clientX,
      e.clientY,
      20
    );
    setTimeout(() => setBloomPulse(false), 560);
  };

  // Smooth fade-in of Universe 0..5 panels & backdrops as Hero splits
  const universeStageOpacity = Math.max(0, Math.min(1, (timeline - 0.42) / 0.42));
  const heroHeadlineOpacity = Math.max(0, 1 - heroSplitProgress * 1.9);
  const heroRowOpacity = Math.max(0, 1 - Math.max(0, heroSplitProgress - 0.35) * 2.1);

  const enterT = Math.min(1, localProgress / 0.25);
  const exitT = Math.max(0, (localProgress - 0.78) / 0.22);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full"
      style={{ height: `${totalStages * 105}vh` }}
    >
      {/* Anchor for #universes navbar link */}
      <div id="universes" className="absolute top-[14%] left-0 w-px h-px pointer-events-none" />

      {/* Unified Full-Viewport Sticky Stage */}
      <div
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse at 50% 24%, #FFFFFF 0%, #FAF7F2 58%, #F3EDE3 100%)',
        }}
      >
        {/* 1. Universe Backdrops (smoothly cross-fade in as the hero bouquets separate) */}
        {FLORAL_UNIVERSES.map((u, idx) => (
          <div
            key={u.id}
            className="absolute inset-0 transition-opacity duration-700 ease-out pointer-events-none"
            style={{
              background: u.bgGradient,
              opacity: idx === activeIndex ? universeStageOpacity : 0,
            }}
          />
        ))}

        {/* 2. Subtle Editorial Watermark (only visible in universe phase) */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none transition-opacity duration-500"
          style={{
            opacity: universeStageOpacity,
            transform: `translate3d(${tilt.px * -0.4}px, ${tilt.py * -0.3}px, 0)`,
          }}
        >
          <span
            key={`wm-${activeUniverse.id}`}
            className="font-serif italic text-[24vw] sm:text-[17vw] leading-none whitespace-nowrap tracking-tight animate-slide-up-fade"
            style={{
              color: activeUniverse.textColor,
              opacity: activeUniverse.isDark ? 0.055 : 0.045,
            }}
          >
            {activeUniverse.watermark}
          </span>
        </div>

        {/* 3. Shared Airy 60fps Petals */}
        <InteractivePetalEngine
          ref={petalEngineRef}
          colors={
            inUniverseMode
              ? activeUniverse.petalColors
              : hoveredHeroIdx !== null
              ? FLORAL_UNIVERSES[hoveredHeroIdx].petalColors
              : ALL_HERO_COLORS
          }
          petalCount={18}
          className="z-[15] opacity-80"
        />

        {/* ─── LAYER A: OPENING HERO (All 6 Bouquets Clustered Together -> Separate on Scroll) ─── */}
        <div
          className="absolute inset-0 z-20 flex flex-col justify-between pt-20 sm:pt-22 pb-[max(1.25rem,env(safe-area-inset-bottom))] px-4 sm:px-8 lg:px-12"
          style={{
            pointerEvents: heroSplitProgress < 0.45 ? 'auto' : 'none',
          }}
        >
          {/* Upper Headline — Compact 2-line editorial layout so bouquets never clip */}
          <div
            className="max-w-4xl mx-auto text-center pt-1 sm:pt-2 space-y-2.5 will-change-transform"
            style={{
              opacity: heroHeadlineOpacity,
              transform: `translate3d(0, ${-heroSplitProgress * 75}px, 0) scale(${1 - heroSplitProgress * 0.05})`,
            }}
          >
            <p className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.28em] text-[#7A1C33]/65">
              Vellorea · Fresh Flowers
            </p>

            <h1 className="font-serif text-[#7A1C33] leading-[0.92] tracking-[-0.02em] select-none">
              <span className="block text-[clamp(1.65rem,4.3vw,3.85rem)] font-light uppercase tracking-[0.06em] whitespace-nowrap">
                LET YOUR FEELINGS
              </span>
              <span className="block text-[clamp(2.6rem,6.4vw,5.4rem)] italic font-normal -mt-1">
                bloom.
              </span>
            </h1>

            <p className="font-sans text-xs sm:text-sm text-[#4A3B3E]/70 max-w-md mx-auto">
              Six fresh bouquets — scroll to explore each one.
            </p>

            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                onClick={() => scrollToStage(0, true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#151413] text-[#FAF7F2] hover:bg-[#7A1C33] active:scale-95 transition-all text-[12px] font-sans font-medium shadow-[0_10px_28px_rgba(21,20,19,0.16)]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Auto Play</span>
              </button>

              <button
                onClick={onScrollToBuilder}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/75 backdrop-blur-xl border border-black/[0.08] text-[#151413] hover:bg-white active:scale-95 transition-all text-[12px] font-sans font-medium shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#7A1C33]" />
                <span>Build Yours</span>
              </button>
            </div>
          </div>

          {/* Lower Unified 6-Bouquet Cluster — Tightly grouped together, 100% visible, fans apart on scroll */}
          <div
            className="w-full max-w-[1160px] mx-auto flex-1 flex items-end justify-center pb-2 sm:pb-4 min-h-0"
            style={{ opacity: heroRowOpacity }}
          >
            <div className="flex items-end justify-center -space-x-6 sm:-space-x-10 md:-space-x-12 lg:-space-x-14 w-full max-w-5xl">
              {FLORAL_UNIVERSES.map((universe, idx) => {
                const isHovered = hoveredHeroIdx === idx;
                // Arched bouquet cluster: center two slightly larger/taller, outer ones nestled in
                const distFromCenter = Math.abs(idx - 2.5); // 0.5, 1.5, 2.5
                const archScale = 1.06 - distFromCenter * 0.055;
                const archY = distFromCenter * 8;
                const baseZ = 10 + Math.round((3 - distFromCenter) * 4);

                // Distinct parting vectors as heroSplitProgress goes 0 -> 1
                const spreadX =
                  idx === 0
                    ? heroSplitProgress * 220
                    : (idx - 2.5) * heroSplitProgress * 190;
                const spreadY =
                  idx === 0
                    ? -heroSplitProgress * 140
                    : heroSplitProgress * (65 + idx * 14);
                const spreadScale =
                  idx === 0
                    ? archScale + heroSplitProgress * 0.28
                    : Math.max(0.7, archScale - heroSplitProgress * 0.24);
                const spreadRot =
                  idx === 0
                    ? 0
                    : (idx - 2.5) * heroSplitProgress * 8;

                return (
                  <button
                    key={universe.id}
                    onMouseEnter={(e) => {
                      setHoveredHeroIdx(idx);
                      const r = e.currentTarget.getBoundingClientRect();
                      petalEngineRef.current?.triggerBurst(
                        universe.petalColors,
                        r.left + r.width / 2,
                        r.top + r.height * 0.4,
                        8
                      );
                    }}
                    onMouseLeave={() => setHoveredHeroIdx(null)}
                    onClick={() => scrollToStage(idx, false)}
                    className="group relative flex flex-col items-center focus:outline-none will-change-transform w-[22%] sm:w-[21%] md:w-[20%] max-w-[230px]"
                    style={{
                      zIndex: isHovered ? 40 : baseZ,
                      transform: `translate3d(${spreadX}px, ${
                        archY + spreadY + (isHovered && heroSplitProgress < 0.1 ? -18 : 0)
                      }px, 0) rotate(${spreadRot}deg) scale(${
                        isHovered && heroSplitProgress < 0.1 ? archScale * 1.09 : spreadScale
                      })`,
                      transition:
                        heroSplitProgress < 0.05
                          ? 'transform 0.4s cubic-bezier(0.22,1,0.36,1)'
                          : 'none',
                    }}
                  >
                    <div className="relative w-full h-[26dvh] sm:h-[32dvh] md:h-[36dvh] max-h-[300px] flex items-end justify-center">
                      <img
                        src={universe.image}
                        alt={universe.title}
                        className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(35,18,22,0.16)] group-hover:drop-shadow-[0_24px_34px_rgba(35,18,22,0.28)]"
                        draggable={false}
                      />
                    </div>

                    {/* Clean hover tooltip label so cluster stays crisp & unclipped */}
                    <div
                      className="mt-1 text-center transition-all duration-300"
                      style={{
                        opacity:
                          heroSplitProgress > 0.1
                            ? 0
                            : isHovered
                            ? 1
                            : 0.72,
                      }}
                    >
                      <span className="block text-[10px] sm:text-[11px] font-sans font-medium text-[#151413] whitespace-nowrap">
                        {universe.title}
                      </span>
                      <span className="block font-price text-[10px] text-[#7A1C33] font-medium">
                        {universe.price}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ─── LAYER B: 6 INDIVIDUAL FLORAL UNIVERSES (Each with Unique Scroll Motion) ─── */}
        <div
          className="absolute inset-0 z-10 flex flex-col justify-between transition-opacity duration-500"
          style={{
            opacity: universeStageOpacity,
            pointerEvents: inUniverseMode ? 'auto' : 'none',
          }}
        >
          {/* Main 3-Column Editorial Stage */}
          <div
            className="flex-1 w-full max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-14 pt-20 sm:pt-24 pb-2 grid grid-cols-1 lg:grid-cols-12 items-center gap-3 lg:gap-8"
            style={{ color: activeUniverse.textColor }}
          >
            {/* LEFT COLUMN: Editorial Headline, Price & iOS Actions */}
            <div
              key={`left-${activeUniverse.id}`}
              className="lg:col-span-4 space-y-3 sm:space-y-4 animate-slide-up-fade order-2 lg:order-1 text-center lg:text-left"
            >
              <p
                className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.26em] font-medium"
                style={{ color: activeUniverse.accentColor }}
              >
                {activeUniverse.label}
              </p>

              <h2 className="font-serif leading-[0.94] tracking-[-0.02em]">
                <span className="block text-3xl sm:text-5xl xl:text-[58px] font-light uppercase tracking-[0.03em]">
                  {activeUniverse.headlineLines[0]} {activeUniverse.headlineLines[1]}
                </span>
                <span
                  className="block text-4xl sm:text-6xl xl:text-[72px] italic font-normal -mt-1"
                  style={{ color: activeUniverse.accentColor }}
                >
                  {activeUniverse.headlineItalic}
                </span>
              </h2>

              <p
                className="font-sans text-xs sm:text-sm max-w-xs mx-auto lg:mx-0 leading-relaxed"
                style={{ color: activeUniverse.mutedColor }}
              >
                {activeUniverse.subtitle}
              </p>

              <div className="flex items-baseline justify-center lg:justify-start gap-2.5">
                <span className="font-price text-xl sm:text-2xl font-medium tracking-tight">
                  {activeUniverse.price}
                </span>
                <span
                  className="font-price text-xs sm:text-sm line-through opacity-45"
                  style={{ color: activeUniverse.mutedColor }}
                >
                  {activeUniverse.originalPrice}
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-1">
                <button
                  onClick={() => onAddToInquiry(universeToFlowerDesign(activeUniverse))}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[12px] font-sans font-medium transition-all duration-300 active:scale-95 shadow-sm"
                  style={{
                    backgroundColor: activeUniverse.isDark ? '#FAF7F2' : '#151413',
                    color: activeUniverse.isDark ? '#151413' : '#FAF7F2',
                  }}
                >
                  {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  <span>{isAdded ? 'Added' : 'Add to Bag'}</span>
                </button>

                <button
                  onClick={() => onSelectFlower(universeToFlowerDesign(activeUniverse))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[12px] font-sans font-medium backdrop-blur-xl transition-all duration-300 active:scale-95"
                  style={{
                    backgroundColor: activeUniverse.isDark
                      ? 'rgba(255,255,255,0.12)'
                      : 'rgba(21,20,19,0.06)',
                    border: `1px solid ${
                      activeUniverse.isDark ? 'rgba(255,255,255,0.18)' : 'rgba(21,20,19,0.1)'
                    }`,
                  }}
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* CENTER STAGE: Distinctly Choreographed Couture Bouquets */}
            <div
              className="lg:col-span-5 relative flex items-center justify-center order-1 lg:order-2 h-[34dvh] sm:h-[46dvh] lg:h-[68dvh]"
              style={{ perspective: '1200px' }}
            >
              <div
                className="absolute w-64 h-64 sm:w-96 sm:h-96 rounded-full blur-3xl pointer-events-none transition-all duration-700"
                style={{
                  backgroundColor: activeUniverse.radialGlow,
                  transform: `scale(${bloomPulse ? 1.2 : 1})`,
                }}
              />

              {FLORAL_UNIVERSES.map((u, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <div
                    key={u.id}
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      opacity: isCurrent ? 1 : 0,
                      transform: isCurrent
                        ? getUniverseBouquetTransform(idx, enterT, exitT, tilt, bloomPulse)
                        : 'translate3d(0, 40px, 0) scale(0.8)',
                      transition: isCurrent
                        ? 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease-out'
                        : 'transform 0.6s ease-out, opacity 0.5s ease-out',
                      pointerEvents: isCurrent ? 'auto' : 'none',
                    }}
                  >
                    <img
                      src={u.image}
                      alt={u.title}
                      onClick={handleBouquetBloomPulse}
                      className="max-h-[32dvh] sm:max-h-[44dvh] lg:max-h-[64dvh] w-auto object-contain cursor-pointer select-none bloom-gentle-breathe"
                      style={{
                        filter: u.isDark
                          ? 'drop-shadow(0 32px 46px rgba(0, 0, 0, 0.52))'
                          : 'drop-shadow(0 26px 36px rgba(35, 18, 22, 0.2))',
                      }}
                      draggable={false}
                    />
                  </div>
                );
              })}
            </div>

            {/* RIGHT COLUMN: Minimal Frosted Spec Card */}
            <div
              key={`right-${activeUniverse.id}`}
              className="hidden lg:block lg:col-span-3 animate-slide-up-fade order-3"
            >
              <div
                className="rounded-[24px] p-6 backdrop-blur-2xl space-y-5"
                style={{
                  backgroundColor: activeUniverse.isDark
                    ? 'rgba(0, 0, 0, 0.2)'
                    : 'rgba(255, 255, 255, 0.48)',
                  border: `1px solid ${
                    activeUniverse.isDark ? 'rgba(255,255,255,0.12)' : 'rgba(21,20,19,0.08)'
                  }`,
                }}
              >
                <div>
                  <span
                    className="text-[10px] font-sans uppercase tracking-[0.22em] block mb-1"
                    style={{ color: activeUniverse.accentColor }}
                  >
                    Grown In
                  </span>
                  <p className="font-sans text-xs font-medium">{activeUniverse.origin}</p>
                </div>

                <div>
                  <span
                    className="text-[10px] font-sans uppercase tracking-[0.22em] block mb-1.5"
                    style={{ color: activeUniverse.accentColor }}
                  >
                    Includes
                  </span>
                  <ul className="space-y-1 text-xs font-sans" style={{ color: activeUniverse.mutedColor }}>
                    {activeUniverse.stems.map((stem) => (
                      <li key={stem}>{stem}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-current/10 flex items-center justify-between text-xs">
                  <span style={{ color: activeUniverse.mutedColor }}>Stays Fresh</span>
                  <span className="font-price font-medium">{activeUniverse.bloomLife}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Single iOS Liquid Glass Floating Control Pill */}
          <div className="w-full flex justify-center px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2">
            <div
              className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500"
              style={{
                backgroundColor: activeUniverse.isDark
                  ? 'rgba(0, 0, 0, 0.34)'
                  : 'rgba(255, 255, 255, 0.72)',
                border: `1px solid ${
                  activeUniverse.isDark ? 'rgba(255,255,255,0.16)' : 'rgba(21,20,19,0.09)'
                }`,
                color: activeUniverse.textColor,
                boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
              }}
            >
              <button
                onClick={() => scrollToStage(activeIndex === 0 ? -1 : activeIndex - 1)}
                aria-label="Previous"
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-current/10 active:scale-90 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 px-1">
                {FLORAL_UNIVERSES.map((u, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={u.id}
                      onClick={() => scrollToStage(idx)}
                      aria-label={`View ${u.title}`}
                      className="h-1.5 rounded-full transition-all duration-500"
                      style={{
                        width: isActive ? 22 : 6,
                        backgroundColor: activeUniverse.textColor,
                        opacity: isActive ? 0.95 : 0.28,
                      }}
                    />
                  );
                })}
              </div>

              <button
                onClick={() => scrollToStage(activeIndex + 1)}
                disabled={activeIndex === FLORAL_UNIVERSES.length - 1}
                aria-label="Next"
                className="w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-25 hover:bg-current/10 active:scale-90 transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <span className="w-px h-4 bg-current opacity-15 mx-0.5" />

              <button
                onClick={() => setIsCinemaPlaying((prev) => !prev)}
                aria-label={isCinemaPlaying ? 'Pause Film' : 'Play Film'}
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-current/10 active:scale-90 transition-all"
              >
                {isCinemaPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

