import React, { useRef, useState } from 'react';
import { Sparkles, Play } from 'lucide-react';
import { FLORAL_UNIVERSES, FloralUniverse } from '../../data/universes';
import { InteractivePetalEngine, PetalEngineHandle } from './InteractivePetalEngine';

interface BloomOpeningHeroProps {
  onSelectUniverse: (index: number, autoPlay?: boolean) => void;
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

export const BloomOpeningHero: React.FC<BloomOpeningHeroProps> = ({
  onSelectUniverse,
  onScrollToBuilder,
}) => {
  const petalRef = useRef<PetalEngineHandle>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleHeroClick = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    petalRef.current?.triggerBurst(ALL_HERO_COLORS, e.clientX, e.clientY, 12);
  };

  return (
    <section
      id="top"
      onClick={handleHeroClick}
      className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-24 sm:pt-28 pb-[max(1.5rem,env(safe-area-inset-bottom))] px-5 sm:px-10 lg:px-14"
      style={{
        background:
          'radial-gradient(ellipse at 50% 24%, #FFFFFF 0%, #FAF7F2 58%, #F3EDE3 100%)',
      }}
    >
      {/* Subtle Airy Floating Petals */}
      <InteractivePetalEngine
        ref={petalRef}
        colors={
          hoveredIndex !== null
            ? FLORAL_UNIVERSES[hoveredIndex].petalColors
            : ALL_HERO_COLORS
        }
        petalCount={18}
        className="z-[5] opacity-75"
      />

      {/* Upper Half: Clean Apple-Editorial Typography */}
      <div className="relative z-10 max-w-3xl mx-auto text-center pt-4 sm:pt-6 space-y-4">
        <p className="text-[11px] font-sans font-medium uppercase tracking-[0.28em] text-[#7A1C33]/65">
          Vellorea · Maison Botanique
        </p>

        <h1 className="font-serif text-[#7A1C33] leading-[0.9] tracking-[-0.025em] select-none">
          <span className="block text-[clamp(2.4rem,6.4vw,5.4rem)] font-light uppercase tracking-[0.04em]">
            LET YOUR FEELINGS
          </span>
          <span className="block text-[clamp(3.3rem,8.4vw,7.2rem)] italic font-normal -mt-1 sm:-mt-2">
            bloom.
          </span>
        </h1>

        <p className="font-sans text-sm sm:text-[15px] text-[#4A3B3E]/70 max-w-md mx-auto leading-relaxed">
          Six living floral universes crafted for every emotion.
        </p>

        {/* Clean iOS Pill Action Pair */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onSelectUniverse(0, true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#151413] text-[#FAF7F2] hover:bg-[#7A1C33] active:scale-95 transition-all text-[13px] font-sans font-medium shadow-[0_10px_28px_rgba(21,20,19,0.16)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Play Film</span>
          </button>

          <button
            onClick={onScrollToBuilder}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/75 backdrop-blur-xl border border-black/[0.08] text-[#151413] hover:bg-white active:scale-95 transition-all text-[13px] font-sans font-medium shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#7A1C33]" />
            <span>Build Bouquet</span>
          </button>
        </div>
      </div>

      {/* Lower Half: Clean 6-Bouquet Row (Horizontal Snap on iPhone, 6-Col on Desktop) */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto mt-6 sm:mt-8">
        <div className="flex md:grid md:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 -mx-2 px-2 md:mx-0 md:px-0 items-end [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FLORAL_UNIVERSES.map((universe: FloralUniverse, index: number) => {
            const isHovered = hoveredIndex === index;

            return (
              <button
                key={universe.id}
                onMouseEnter={(e) => {
                  setHoveredIndex(index);
                  const r = e.currentTarget.getBoundingClientRect();
                  petalRef.current?.triggerBurst(
                    universe.petalColors,
                    r.left + r.width / 2,
                    r.top + r.height * 0.4,
                    8
                  );
                }}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => onSelectUniverse(index, false)}
                className={`snap-center shrink-0 w-[132px] sm:w-[156px] md:w-auto group relative flex flex-col items-center focus:outline-none transition-all duration-500 ease-out active:scale-95 ${
                  isHovered
                    ? '-translate-y-4 scale-[1.06] z-20'
                    : hoveredIndex !== null
                    ? 'opacity-75 scale-[0.97]'
                    : ''
                }`}
              >
                <div className="relative w-full aspect-[3/4] max-h-[210px] sm:max-h-[265px] flex items-end justify-center">
                  <img
                    src={universe.image}
                    alt={universe.title}
                    className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(35,18,22,0.14)] group-hover:drop-shadow-[0_24px_32px_rgba(35,18,22,0.24)] transition-all duration-500"
                    draggable={false}
                  />
                </div>

                <div className="mt-2.5 text-center space-y-0.5">
                  <span className="block text-[11px] font-sans font-medium text-[#151413]/85 group-hover:text-[#7A1C33] transition-colors">
                    {universe.title}
                  </span>
                  <span className="block font-price text-[11px] text-[#4A3B3E]/65">
                    {universe.price}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
