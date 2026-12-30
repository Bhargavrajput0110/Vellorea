import React, { useState } from 'react';
import { Droplets, Sparkles, MapPin, ArrowUpRight, Compass, ShieldCheck, Clock, Check } from 'lucide-react';
import { NumberTicker } from '../magicui/NumberTicker';
import { BorderBeam } from '../magicui/BorderBeam';
import { TiltCard } from '../unlumen/TiltCard';

interface MorphoChaptersProps {
  onOpenConsultation: () => void;
  onOpenInquiry: () => void;
  onSelectFlower: (id: string) => void;
}

export const MorphoChapters: React.FC<MorphoChaptersProps> = ({
  onOpenConsultation,
  onOpenInquiry,
  onSelectFlower,
}) => {
  const [activeTab, setActiveTab] = useState<'origin' | 'mineral' | 'craft'>('origin');

  return (
    <div className="w-full bg-[#080A0D] text-[#F7F5F0] overflow-hidden">
      
      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 01: THE DAWN ORIGIN
          Inspired by Morpho Water's "The Beginning" chapter
      ───────────────────────────────────────────────────────────── */}
      <section id="origin" className="py-28 sm:py-36 border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          
          {/* Chapter Metadata Tag */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 mb-16 font-mono text-xs text-[#C5A880] tracking-widest uppercase">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-pulse" />
              <span>[ CHAPTER 01 // THE DAWN ORIGIN ]</span>
            </div>
            <div className="text-white/50">
              [ 48.8698° N, 2.3217° E · 05:00 AM CUT ]
            </div>
          </div>

          {/* Main 2-Column Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] uppercase font-mono tracking-mega-wide text-[#C5A880] block">
                Source & Terroir
              </span>
              <h2 className="font-display text-4xl sm:text-6xl text-white font-normal leading-[1.08] tracking-tight">
                Gathered at 05:00 AM <br />
                Before The First Sunlight.
              </h2>
              <p className="font-serif italic text-base sm:text-xl text-white/70 leading-relaxed font-light">
                « We reject warehouse storage and commercial dry logistics. Like pristine spring water emerging from volcanic stone, every Vellorea bloom is hand-selected at dawn from Dutch family auctions and private Sanremo glasshouses. »
              </p>

              {/* Coordinates & Terroir Matrix */}
              <div className="grid grid-cols-2 gap-4 pt-4 font-mono text-xs">
                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
                  <div className="text-[#C5A880] text-[10px] uppercase tracking-wider">Dutch Auction Terroir</div>
                  <div className="text-white font-semibold">Aalsmeer Royal Lot #89</div>
                  <div className="text-white/50 text-[11px]">Cold Chain: 4°C Maintained</div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
                  <div className="text-[#C5A880] text-[10px] uppercase tracking-wider">Italian Riviera Terroir</div>
                  <div className="text-white font-semibold">Sanremo Glasshouse #412</div>
                  <div className="text-white/50 text-[11px]">Organic Volcanic Soil</div>
                </div>
              </div>

              {/* Live Terroir Metrics */}
              <div className="pt-6 border-t border-white/10 flex items-center gap-10">
                <div>
                  <div className="font-display text-3xl sm:text-4xl text-white">
                    <NumberTicker value={100} />%
                  </div>
                  <div className="text-[10px] uppercase font-mono tracking-widest text-[#C5A880] mt-0.5">
                    Dawn Fresh Cut
                  </div>
                </div>

                <div className="w-[1px] h-10 bg-white/10" />

                <div>
                  <div className="font-display text-3xl sm:text-4xl text-white">
                    Top 2%
                  </div>
                  <div className="text-[10px] uppercase font-mono tracking-widest text-[#C5A880] mt-0.5">
                    Auction Lot Grade
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Frame */}
            <div className="lg:col-span-6">
              <TiltCard glare className="w-full">
                <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] w-full rounded-3xl overflow-hidden bg-black/60 border border-white/15 shadow-2xl group">
                  <img
                    src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=90"
                    alt="Dawn flower harvest"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-transparent to-black/30 pointer-events-none" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/90 z-10">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20">
                      [ LOT RECORD: AMS-2026 ]
                    </span>
                    <span className="text-[#C5A880]">05:14 AM CLEARED</span>
                  </div>

                  {/* Bottom Caption */}
                  <div className="absolute bottom-6 left-6 right-6 z-10 space-y-1">
                    <div className="text-[11px] font-mono text-[#C5A880] uppercase tracking-wider">
                      Terroir 01 · Sarah Bernhardt Peonies
                    </div>
                    <p className="font-serif italic text-white/90 text-sm">
                      Gathered while the dew is still sealed upon the petals.
                    </p>
                  </div>

                  <BorderBeam size={220} duration={14} colorFrom="#C5A880" colorTo="#080A0D" />
                </div>
              </TiltCard>
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 02: PURITY & THE COLD MINERAL FLOW
          Inspired by Morpho Water's "The Nicoya Way & Purity" chapter
      ───────────────────────────────────────────────────────────── */}
      <section id="process" className="py-28 sm:py-36 border-t border-white/10 bg-[#0B0D12] relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          
          {/* Chapter Metadata Tag */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 mb-16 font-mono text-xs text-[#C5A880] tracking-widest uppercase">
            <div className="flex items-center gap-3">
              <Droplets className="w-4 h-4 text-[#C5A880]" />
              <span>[ CHAPTER 02 // PURITY & COLD MINERAL FLOW ]</span>
            </div>
            <div className="text-white/50">
              [ 12-HOUR CHILLED HYDRATION PROTOCOL ]
            </div>
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-[10px] uppercase font-mono tracking-mega-wide text-[#C5A880] block">
              Hydration Science
            </span>
            <h2 className="font-display text-4xl sm:text-6xl text-white font-normal leading-[1.08]">
              Conditioned in Chilled Mineral Water. <br />
              Vase Life Doubled.
            </h2>
            <p className="font-serif italic text-base sm:text-lg text-white/75 leading-relaxed font-light">
              « Most flowers dehydrate in dry cardboard transit. We recut every stem underwater and immerse them in electrolyte mineral water for 12 hours before arrangement. »
            </p>
          </div>

          {/* Morpho-Style 3-Card Technical Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4 hover:border-white/25 transition-all">
              <div className="w-10 h-10 rounded-full bg-[#C5A880]/10 border border-[#C5A880]/30 flex items-center justify-center text-[#C5A880]">
                <Clock className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880]">Phase 01</span>
                <h3 className="font-display text-2xl text-white">12-Hour Cold Rest</h3>
              </div>
              <p className="font-serif text-sm text-white/70 leading-relaxed font-light">
                Stems rest undisturbed in 4°C dark humidity chambers, allowing vascular vessels to draw maximum hydration to the bloom tips.
              </p>
              <div className="pt-4 border-t border-white/10 font-mono text-xs text-[#C5A880]">
                Vascular Pressure: Optimal
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4 hover:border-white/25 transition-all">
              <div className="w-10 h-10 rounded-full bg-[#C5A880]/10 border border-[#C5A880]/30 flex items-center justify-center text-[#C5A880]">
                <Droplets className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880]">Phase 02</span>
                <h3 className="font-display text-2xl text-white">pH 7.2 Mineral Bath</h3>
              </div>
              <p className="font-serif text-sm text-white/70 leading-relaxed font-light">
                Enriched with natural calcium, magnesium, and organic citric acid to inhibit bacterial decay and prevent premature stem bending.
              </p>
              <div className="pt-4 border-t border-white/10 font-mono text-xs text-[#C5A880]">
                Mineral Purity: 100%
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4 hover:border-white/25 transition-all">
              <div className="w-10 h-10 rounded-full bg-[#C5A880]/10 border border-[#C5A880]/30 flex items-center justify-center text-[#C5A880]">
                <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880]">Phase 03</span>
                <h3 className="font-display text-2xl text-white">10–14 Day Longevity</h3>
              </div>
              <p className="font-serif text-sm text-white/70 leading-relaxed font-light">
                Your flowers arrive fully charged with hydration. When placed in clean water, petals stay firm, vibrant, and fragrant for up to two weeks.
              </p>
              <div className="pt-4 border-t border-white/10 font-mono text-xs text-[#C5A880]">
                Longevity Guaranteed
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          CHAPTER 03: THE PHYSICAL ATELIER & SALON
          Inspired by Morpho's "The Experience & Contact"
      ───────────────────────────────────────────────────────────── */}
      <section id="salon" className="py-28 sm:py-36 border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          
          {/* Chapter Metadata Tag */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 mb-16 font-mono text-xs text-[#C5A880] tracking-widest uppercase">
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#C5A880]" />
              <span>[ CHAPTER 04 // THE PARIS VIII ATELIER ]</span>
            </div>
            <div className="text-white/50">
              [ 14 RUE ROYALE · PRIVATE CONSULTATIONS ]
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] uppercase font-mono tracking-mega-wide text-[#C5A880] block">
                Offline Salon & Private Salon
              </span>
              <h2 className="font-display text-4xl sm:text-6xl text-white font-normal leading-[1.08]">
                Breathe The Fragrance. <br />
                Touch The Velvet Stems.
              </h2>
              <p className="font-serif italic text-base sm:text-xl text-white/75 leading-relaxed font-light">
                « While our digital gallery brings our creations to your screen, our true heart beats in Paris VIII. Visit our botanical salon to select stems directly from our chilled morning harvest or reserve a private table. »
              </p>

              {/* Practical Salon Info */}
              <div className="space-y-3 font-mono text-xs text-white/80 pt-2">
                <div className="flex items-center gap-3">
                  <span className="text-[#C5A880]">Address:</span>
                  <span>14 Rue Royale, 75008 Paris, France</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#C5A880]">Hours:</span>
                  <span>Tuesday – Sunday // 09:00 — 19:30</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#C5A880]">Courier:</span>
                  <span>Same-Day White-Glove Hand Courier Across Paris</span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenConsultation}
                  className="px-8 py-4 rounded-full bg-[#C5A880] hover:bg-[#DFCCA6] text-[#080A0D] text-xs uppercase tracking-[0.22em] font-mono font-semibold transition-all shadow-xl"
                >
                  Book Private Salon Table
                </button>

                <a
                  href="https://maps.google.com/?q=14+Rue+Royale+75008+Paris+France"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/20 text-xs uppercase tracking-[0.2em] font-mono transition-all flex items-center gap-2"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A880]" />
                </a>
              </div>
            </div>

            {/* Atelier Visual Frame */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-black/60 border border-white/15 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85"
                  alt="Vellorea Paris Atelier Salon"
                  className="w-full h-full object-cover object-center opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-white z-10">
                  <span className="text-[#C5A880]">Paris VIII Private Salon</span>
                  <span>Reservations Open</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};

