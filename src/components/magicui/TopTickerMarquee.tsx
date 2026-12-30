import React from 'react';
import { Sparkles, MapPin, Clock } from 'lucide-react';
import { Marquee } from './Marquee';

export const TopTickerMarquee: React.FC = () => {
  return (
    <div className="bg-[#050608] text-[#F7F5F0] border-b border-white/10 text-[11px] py-2 overflow-hidden select-none font-mono">
      <Marquee pauseOnHover duration="45s" className="py-0">
        <div className="flex items-center gap-12 text-[10px] tracking-widest uppercase text-white/80">
          
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[#C5A880] font-semibold">Live Dawn Cut Report:</span>
            <span>Dutch Velvet Roses & Peonies Cleared Aalsmeer Auction</span>
          </div>

          <span className="text-white/20">◆</span>

          <div className="flex items-center gap-2">
            <Clock className="w-3 h-3 text-[#C5A880]" />
            <span>Today's Paris Salon Hours: 09:00 — 19:30</span>
          </div>

          <span className="text-white/20">◆</span>

          <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 text-[#C5A880]" />
            <span>Atelier Address: 14 Rue Royale, Paris VIII</span>
          </div>

          <span className="text-white/20">◆</span>

          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-[#C5A880]" />
            <span>Chilled Mineral Conditioning: 12h Overnight Protocol Active</span>
          </div>

          <span className="text-white/20">◆</span>

          <div className="flex items-center gap-2">
            <span className="text-[#C5A880] font-semibold">Same-Day White Glove Courier:</span>
            <span>Orders Placed Before 14:00 Arrive By Evening</span>
          </div>

          <span className="text-white/20">◆</span>

        </div>
      </Marquee>
    </div>
  );
};
