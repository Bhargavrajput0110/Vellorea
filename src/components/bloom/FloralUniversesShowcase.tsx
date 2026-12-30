import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Plus, Check, Play, Pause } from 'lucide-react';
import { FLORAL_UNIVERSES, FloralUniverse, universeToFlowerDesign } from '../../data/universes';
import { FlowerDesign } from '../../types';
import { InteractivePetalEngine, PetalEngineHandle } from './InteractivePetalEngine';

interface FloralUniversesShowcaseProps {
  onSelectFlower: (flower: FlowerDesign) => void;
  onAddToInquiry: (flower: FlowerDesign) => void;
  inquiryItemIds: string[];
  onActiveUniverseChange: (universe: FloralUniverse, isInView: boolean) => void;
  jumpToUniverseRef: React.MutableRefObject<((index: number, autoPlay?: boolean) => void) | null>;
}

export const FloralUniversesShowcase: React.FC<FloralUniversesShowcaseProps> = ({
  onSelectFlower,
  onAddToInquiry,
  inquiryItemIds,
  onActiveUniverseChange,
  jumpToUniverseRef,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const petalEngineRef = useRef<PetalEngineHandle>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [localProgress, setLocalProgress] = useState(0.5);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [bloomPulse, setBloomPulse] = useState(false);
  const [isCinemaPlaying, setIsCinemaPlaying] = useState(false);

  const activeIndexRef = useRef(0);
  const inViewRef = useRef(false);
  const cinemaRafRef = useRef<number>(0);

  const activeUniverse = FLORAL_UNIVERSES[activeIndex];
  const isAdded = inquiryItemIds.includes(activeUniverse.id);

  // Smoothly scroll to a specific universe index
  const scrollToUniverse = useCallback((index: number, startAutoPlay = false) => {
    const el = sectionRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(FLORAL_UNIVERSES.length - 1, index));
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableHeight = el.offsetHeight - window.innerHeight;
    const targetY =
      sectionTop + (scrollableHeight * (clamped + 0.35)) / FLORAL_UNIVERSES.length;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    if (startAutoPlay) {
      setTimeout(() => setIsCinemaPlaying(true), 700);
    }
  }, []);

  useEffect(() => {
    jumpToUniverseRef.current = scrollToUniverse;
    return () => {
      jumpToUniverseRef.current = null;
    };
  }, [jumpToUniverseRef, scrollToUniverse]);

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

      window.scrollBy(0, (dt / 1000) * 235);
      cinemaRafRef.current = requestAnimationFrame(step);
    };

    cinemaRafRef.current = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(cinemaRafRef.current);
      window.removeEventListener('wheel', stopOnUserInput);
      window.removeEventListener('touchstart', stopOnUserInput);
    };
  }, [isCinemaPlaying]);

  // Single RAF-throttled scroll handler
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

      const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollable));
      const exactSlide = progress * FLORAL_UNIVERSES.length;
      const idx = Math.min(FLORAL_UNIVERSES.length - 1, Math.floor(exactSlide));
      const local = exactSlide - idx;

      setLocalProgress(local);

      if (idx !== activeIndexRef.current || isInView !== inViewRef.current) {
        const universeChanged = idx !== activeIndexRef.current;
        activeIndexRef.current = idx;
        inViewRef.current = isInView;
        setActiveIndex(idx);
        onActiveUniverseChange(FLORAL_UNIVERSES[idx], isInView);

        if (universeChanged && isInView && petalEngineRef.current) {
          petalEngineRef.current.triggerBurst(
            FLORAL_UNIVERSES[idx].petalColors,
            window.innerWidth * 0.5,
            window.innerHeight * 0.48,
            18
          );
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [onActiveUniverseChange]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setTilt({
      rx: -ny * 12,
      ry: nx * 14,
      px: nx * 18,
      py: ny * 14,
    });
  };

  // Native iOS horizontal swipe between universes
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0 && activeIndex < FLORAL_UNIVERSES.length - 1) {
        scrollToUniverse(activeIndex + 1);
      } else if (dx > 0 && activeIndex > 0) {
        scrollToUniverse(activeIndex - 1);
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
    setTimeout(() => setBloomPulse(false), 580);
  };

  const enterT = Math.min(1, localProgress / 0.22);
  const exitT = Math.max(0, (localProgress - 0.78) / 0.22);
  const smoothScale = 0.88 + enterT * 0.16 - exitT * 0.06 + (bloomPulse ? 0.06 : 0);
  const smoothY = (1 - enterT) * 26 - exitT * 22;
  const smoothRot = (1 - enterT) * -4 + exitT * 4;

  return (
    <section
      id="universes"
      ref={sectionRef}
      className="relative w-full"
      style={{ height: `${FLORAL_UNIVERSES.length * 105}vh` }}
    >
      {/* Sticky Full-Viewport Stage (100dvh for iPhone Safari) */}
      <div
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between"
      >
        {/* 1. Smooth GPU-Composited Universe Backdrops */}
        {FLORAL_UNIVERSES.map((u, idx) => (
          <div
            key={u.id}
            className="absolute inset-0 transition-opacity duration-700 ease-out pointer-events-none"
            style={{
              background: u.bgGradient,
              opacity: idx === activeIndex ? 1 : 0,
            }}
          />
        ))}

        {/* 2. Subtle Editorial Watermark */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
          style={{
            transform: `translate3d(${tilt.px * -0.4}px, ${tilt.py * -0.3}px, 0)`,
            transition: 'transform 0.35s ease-out',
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

        {/* 3. Refined Airy 60fps Petals */}
        <InteractivePetalEngine
          ref={petalEngineRef}
          colors={activeUniverse.petalColors}
          petalCount={18}
          className="z-[15] opacity-80"
        />

        {/* 5. Clean 3-Column Editorial Stage */}
        <div
          className="relative z-10 flex-1 w-full max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-14 pt-20 sm:pt-24 pb-2 grid grid-cols-1 lg:grid-cols-12 items-center gap-3 lg:gap-8"
          style={{ color: activeUniverse.textColor }}
        >
          {/* LEFT COLUMN: Clean Headline, Price & Tactile iOS Actions */}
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

            {/* Price in crisp Outfit */}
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

            {/* Clean iOS Pill Action Pair */}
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

          {/* CENTER STAGE: Clean 3D Interactive Bouquet */}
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
                  className="absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-out"
                  style={{
                    opacity: isCurrent ? 1 : 0,
                    transform: isCurrent
                      ? `translate3d(${tilt.px * -0.3}px, ${smoothY + tilt.py * -0.3}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotateZ(${smoothRot}deg) scale(${smoothScale})`
                      : 'translate3d(0, 36px, 0) scale(0.84)',
                    transition: isCurrent
                      ? 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease-out'
                      : 'transform 0.55s ease-out, opacity 0.55s ease-out',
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

          {/* RIGHT COLUMN: Minimal Glass Spec Card (Desktop only for clean mobile) */}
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
                  Origin
                </span>
                <p className="font-sans text-xs font-medium">{activeUniverse.origin}</p>
              </div>

              <div>
                <span
                  className="text-[10px] font-sans uppercase tracking-[0.22em] block mb-1.5"
                  style={{ color: activeUniverse.accentColor }}
                >
                  Stems
                </span>
                <ul className="space-y-1 text-xs font-sans" style={{ color: activeUniverse.mutedColor }}>
                  {activeUniverse.stems.map((stem) => (
                    <li key={stem}>{stem}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-current/10 flex items-center justify-between text-xs">
                <span style={{ color: activeUniverse.mutedColor }}>Vase Life</span>
                <span className="font-price font-medium">{activeUniverse.bloomLife}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Single iOS Liquid Glass Floating Control Pill (Bottom Center) */}
        <div className="relative z-20 w-full flex justify-center px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2">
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
            {/* Prev */}
            <button
              onClick={() => scrollToUniverse(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous Universe"
              className="w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-25 hover:bg-current/10 active:scale-90 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* 6 Sleek Pagination Dots */}
            <div className="flex items-center gap-1.5 px-1">
              {FLORAL_UNIVERSES.map((u, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={u.id}
                    onClick={() => scrollToUniverse(idx)}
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

            {/* Next */}
            <button
              onClick={() => scrollToUniverse(activeIndex + 1)}
              disabled={activeIndex === FLORAL_UNIVERSES.length - 1}
              aria-label="Next Universe"
              className="w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-25 hover:bg-current/10 active:scale-90 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Hairline Divider */}
            <span className="w-px h-4 bg-current opacity-15 mx-0.5" />

            {/* Play / Pause Cinema Film */}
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
    </section>
  );
};
