import React, { useEffect, useState } from 'react';
import { FLORAL_UNIVERSES } from '../../data/universes';

interface BloomPreloaderProps {
  onComplete: () => void;
}

const LETTERS = ['V', 'E', 'L', 'L', 'O', 'R', 'E', 'A'];

export const BloomPreloader: React.FC<BloomPreloaderProps> = ({ onComplete }) => {
  const [entered, setEntered] = useState(false);
  const [lineProgress, setLineProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Silently warm cache for the 6 bouquet cutouts
    FLORAL_UNIVERSES.forEach((u) => {
      const img = new Image();
      img.src = u.image;
    });

    // Trigger letter-by-letter unveil on next frame
    const tEnter = requestAnimationFrame(() => {
      setEntered(true);
    });

    // Smooth 1px hairline sweep
    const tLine = setTimeout(() => {
      setLineProgress(1);
    }, 180);

    // Begin serene dissolve into the hero
    const tExit = setTimeout(() => {
      setIsExiting(true);
    }, 1450);

    // Unmount cleanly after fade completes
    const tDone = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete();
    }, 2150);

    return () => {
      cancelAnimationFrame(tEnter);
      clearTimeout(tLine);
      clearTimeout(tExit);
      clearTimeout(tDone);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#FAF7F2] select-none transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className={`flex flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExiting ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'
        }`}
      >
        {/* Letter-by-Letter Masked Editorial Wordmark */}
        <div
          className="flex items-center justify-center pl-[0.38em]"
          aria-label="VELLOREA"
        >
          {LETTERS.map((char, idx) => (
            <span key={idx} className="overflow-hidden inline-block">
              <span
                className="inline-block font-serif text-[26px] sm:text-[34px] font-light tracking-[0.38em] text-[#151413] transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transitionDelay: `${idx * 55}ms`,
                  transform: entered ? 'translateY(0%)' : 'translateY(115%)',
                  opacity: entered ? 1 : 0,
                }}
              >
                {char}
              </span>
            </span>
          ))}
        </div>

        {/* Single Razor-Thin Hairline Sweep */}
        <div className="mt-5 w-28 sm:w-36 h-px bg-[#151413]/10 overflow-hidden">
          <div
            className="w-full h-full bg-[#7A1C33]/75 origin-left transition-transform duration-[1150ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={{
              transform: `scaleX(${lineProgress})`,
            }}
          />
        </div>

        {/* Whisper Subtitle */}
        <p
          className="mt-4 text-[9px] sm:text-[10px] font-sans uppercase tracking-[0.34em] text-[#151413]/45 transition-all duration-700 ease-out"
          style={{
            transitionDelay: '480ms',
            opacity: entered ? 1 : 0,
            transform: entered ? 'translateY(0px)' : 'translateY(6px)',
          }}
        >
          Fresh Flowers
        </p>
      </div>
    </div>
  );
};
