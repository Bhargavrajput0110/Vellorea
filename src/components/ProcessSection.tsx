import React from 'react';
import { Droplets, Sparkles, Truck, Sun } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-24 sm:py-32 bg-[#F5EFEB] dark:bg-[#160B12] text-[#151413] dark:text-white border-b border-[#151413]/10 dark:border-white/10 relative overflow-hidden transition-colors duration-500">
      
      {/* Ambient Radial Backlight */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[500px] bg-[#E8A5B8]/[0.05] blur-[170px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#151413]/10 dark:border-white/10 pb-8 mb-14 gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#8C6E45] dark:text-[#E8A5B8] font-sans font-semibold block">
              Method & Protocol · Savoir-Faire
            </span>
            <h2 className="font-display text-4xl sm:text-6xl text-[#151413] dark:text-white font-normal tracking-wide">
              The 4-Stage Bento Process
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-serif italic text-base sm:text-lg text-[#666059] dark:text-white/70 leading-relaxed font-light">
              « From morning dew harvest to white-glove dining table arrival, discover our uncompromising cold-chain floral protocol. »
            </p>
          </div>
        </div>

        {/* ─── ARCHITECTURAL PROCESS BENTO GRID ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          
          {/* Bento Card 1: Wide Span (lg:col-span-7) - 05:00 AM Dawn Harvest */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-white/[0.03] border border-[#151413]/10 dark:border-white/10 p-8 sm:p-10 flex flex-col justify-between backdrop-blur-xl shadow-lg dark:shadow-2xl hover:border-[#8C6E45]/60 dark:hover:border-[#E8A5B8]/60 transition-all duration-300 relative overflow-hidden group">
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-[#151413]/5 dark:bg-white/10 border border-[#151413]/10 dark:border-white/15 text-xs text-[#8C6E45] dark:text-[#E8A5B8] font-semibold font-sans flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5" />
                <span>Cold Chain 4°C Maintained</span>
              </span>
              <span className="font-display text-4xl text-[#8C6E45] dark:text-[#E8A5B8]">01</span>
            </div>

            <div className="relative z-10 my-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-6 aspect-[4/3] rounded-2xl overflow-hidden bg-black/10 dark:bg-black/40 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1548625361-1250325fbf5e?auto=format&fit=crop&w=800&q=90"
                  alt="Dawn Terroir Harvest"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="sm:col-span-6 space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-[#8C6E45] dark:text-[#E8A5B8] font-semibold block font-sans">
                  05:00 AM Royal Cut
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#151413] dark:text-white font-normal">
                  Dawn Terroir Harvest
                </h3>
                <p className="text-xs text-[#666059] dark:text-white/70 font-sans leading-relaxed">
                  We reject warehouse dry storage. At sunrise, our stems are cut while morning dew naturally seals the petal pores, locking in moisture before first sunlight touches the fields.
                </p>
              </div>
            </div>

            <div className="relative z-10 pt-4 border-t border-[#151413]/10 dark:border-white/10 flex items-center justify-between text-xs text-current/60 font-sans">
              <span>Sanremo & Aalsmeer Family Growers</span>
              <span className="text-[#8C6E45] dark:text-[#E8A5B8] font-semibold">100% Direct From Soil</span>
            </div>
          </div>

          {/* Bento Card 2: Vertical Span (lg:col-span-5) - Chilled Mineral Hydration */}
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-white/[0.03] border border-[#151413]/10 dark:border-white/10 p-8 sm:p-10 flex flex-col justify-between backdrop-blur-xl shadow-lg dark:shadow-2xl hover:border-[#8C6E45]/60 dark:hover:border-[#E8A5B8]/60 transition-all duration-300 relative overflow-hidden group">
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-[#151413]/5 dark:bg-white/10 text-[#8C6E45] dark:text-[#E8A5B8] text-xs font-semibold font-sans flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5" />
                <span>pH 7.2 Volcanic Mineral Protocol</span>
              </span>
              <span className="font-display text-4xl text-[#8C6E45] dark:text-[#E8A5B8]">02</span>
            </div>

            <div className="relative z-10 my-8 space-y-4">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-black/10 dark:bg-black/40">
                <img
                  src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=90"
                  alt="Chilled Mineral Hydration"
                  className="w-full h-full object-cover object-center opacity-90 group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-[#8C6E45] dark:text-[#E8A5B8] font-semibold block font-sans">
                  12-Hour Overnight Cure
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#151413] dark:text-white font-normal">
                  Chilled Mineral Hydration
                </h3>
                <p className="text-xs text-[#666059] dark:text-white/70 font-sans leading-relaxed">
                  Every stem rests overnight in chilled volcanic water enriched with natural calcium and electrolytes, guaranteeing 14 days of radiant bloom in your home.
                </p>
              </div>
            </div>

            <div className="relative z-10 pt-4 border-t border-[#151413]/10 dark:border-white/10 flex items-center justify-between text-xs text-current/60 font-sans">
              <span>Vascular Strength</span>
              <span className="text-current font-semibold">14-Day Guaranteed Bloom</span>
            </div>
          </div>

          {/* Bento Card 3: Vertical Span (lg:col-span-5) - Haute Floristry Dressing */}
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-white/[0.03] border border-[#151413]/10 dark:border-white/10 p-8 sm:p-10 flex flex-col justify-between backdrop-blur-xl shadow-lg dark:shadow-2xl hover:border-[#8C6E45]/60 dark:hover:border-[#E8A5B8]/60 transition-all duration-300 relative overflow-hidden group">
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-[#151413]/5 dark:bg-white/10 border border-[#151413]/10 dark:border-white/15 text-xs text-[#8C6E45] dark:text-[#E8A5B8] font-semibold font-sans flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>100% Fine Art Floral Dressing</span>
              </span>
              <span className="font-display text-4xl text-[#8C6E45] dark:text-[#E8A5B8]">03</span>
            </div>

            <div className="relative z-10 my-8 space-y-4">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-black/10 dark:bg-black/40">
                <img
                  src="https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800&q=90"
                  alt="Haute Architectural Floristry"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-[#8C6E45] dark:text-[#E8A5B8] font-semibold block font-sans">
                  Paris Atelier Dressing
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#151413] dark:text-white font-normal">
                  Haute Couture Spiral Floristry
                </h3>
                <p className="text-xs text-[#666059] dark:text-white/70 font-sans leading-relaxed">
                  Sculpted by master florists using golden-ratio silhouettes. Hand-tied with Italian charcoal silk ribbon and sealed with our 24k gold wax insignia.
                </p>
              </div>
            </div>

            <div className="relative z-10 pt-4 border-t border-[#151413]/10 dark:border-white/10 flex items-center justify-between text-xs text-current/60 font-sans">
              <span>Artisan Insignia</span>
              <span className="text-[#8C6E45] dark:text-[#E8A5B8] font-semibold">24k Gold Wax Seal</span>
            </div>
          </div>

          {/* Bento Card 4: Wide Span (lg:col-span-7) - White-Glove Hand Courier */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-white/[0.03] border border-[#151413]/10 dark:border-white/10 p-8 sm:p-10 flex flex-col justify-between backdrop-blur-xl shadow-lg dark:shadow-2xl hover:border-[#8C6E45]/60 dark:hover:border-[#E8A5B8]/60 transition-all duration-300 relative overflow-hidden group">
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-[#151413]/5 dark:bg-white/10 border border-[#151413]/10 dark:border-white/15 text-xs text-emerald-600 dark:text-emerald-300 font-semibold font-sans flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Paris VIII Same-Day Dispatch</span>
              </span>
              <span className="font-display text-4xl text-[#8C6E45] dark:text-[#E8A5B8]">04</span>
            </div>

            <div className="relative z-10 my-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-6 aspect-[4/3] rounded-2xl overflow-hidden bg-black/10 dark:bg-black/40 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=800&q=90"
                  alt="White-Glove Hand Courier"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="sm:col-span-6 space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-[#8C6E45] dark:text-[#E8A5B8] font-semibold block font-sans">
                  Climate-Chilled Delivery
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#151413] dark:text-white font-normal">
                  White-Glove Courier Delivery
                </h3>
                <p className="text-xs text-[#666059] dark:text-white/70 font-sans leading-relaxed">
                  Delivered by uniformed couriers in specialized climate-chilled vehicles. Arrives with chilled mineral replenishment and a handwritten wax-sealed letter.
                </p>
              </div>
            </div>

            <div className="relative z-10 pt-4 border-t border-[#151413]/10 dark:border-white/10 flex items-center justify-between text-xs text-current/60 font-sans">
              <span>Delivery Promise</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">⚡ Arrives Today in 2 Hours</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
