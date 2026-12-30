import React from 'react';
import { Marquee } from './Marquee';

export const PressMarquee: React.FC = () => {
  const reviews = [
    { source: 'VOGUE LIVING', quote: 'The most poetic floral designs in Paris.' },
    { source: 'ARCHITECTURAL DIGEST', quote: 'Living sculptures that redefine interior beauty.' },
    { source: 'HARPER’S BAZAAR', quote: 'The secret atelier for dream weddings.' },
    { source: 'ELLE DECORATION', quote: 'Fresh stems sourced at dawn, arranged as fine art.' },
    { source: 'VANITY FAIR', quote: 'Uncompromising luxury and exquisite natural fragrance.' },
  ];

  return (
    <div className="py-6 bg-[#0B0D11] text-[#F7F5F0] border-b border-white/10 overflow-hidden select-none">
      <Marquee pauseOnHover duration="35s" gap="3rem">
        {reviews.map((r, i) => (
          <div key={i} className="flex items-center gap-6 font-mono text-xs">
            <span className="tracking-[0.25em] text-[#C5A880] uppercase whitespace-nowrap font-semibold">
              [ {r.source} ]
            </span>
            <span className="text-white/30 text-xs">•</span>
            <span className="font-serif italic text-xs sm:text-sm text-white/80 whitespace-nowrap">
              « {r.quote} »
            </span>
            <span className="text-white/20 text-xs ml-4">/</span>
          </div>
        ))}
      </Marquee>
    </div>
  );
};
