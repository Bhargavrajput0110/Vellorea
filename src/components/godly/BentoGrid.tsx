import React from 'react';
import { Sun, Droplets, Gem, Truck, ArrowUpRight } from 'lucide-react';
import { BorderBeam } from '../magicui/BorderBeam';
import { NumberTicker } from '../magicui/NumberTicker';

export const BentoGrid: React.FC = () => {
  return (
    <section id="our-story" className="py-24 bg-[#FBF9F5] border-b border-[#151413]/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#151413]/15 pb-8 mb-14 gap-6">
          <div className="space-y-2">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#BFA175] font-sans font-medium block">
              Our Craft & Promise · The Vellorea Standard
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#151413] font-normal tracking-wide">
              The Art of Fresh Flowers
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="font-serif italic text-base text-[#151413]/70 leading-relaxed">
              « We reject fast-flower grocery bouquets. Here is how we care for every stem so it stays fresh in your home. »
            </p>
          </div>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Large Span 2 - Dawn Auction Sourcing */}
          <div className="md:col-span-2 relative rounded-3xl overflow-hidden bg-[#151413] text-[#FBF9F5] p-8 sm:p-10 flex flex-col justify-between min-h-[380px] shadow-editorial group">
            <img
              src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85"
              alt="Fresh Morning Flower Harvest"
              className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs text-[#D8C3A3] font-sans">
                Direct Auction Lot Sourcing
              </span>
              <span className="font-display text-3xl text-[#BFA175]">01</span>
            </div>

            <div className="relative z-10 space-y-2 max-w-lg">
              <span className="text-[11px] uppercase tracking-widest text-[#BFA175] font-sans font-medium block">
                Fresh Every Morning at Dawn
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-white font-normal">
                Sourced at 05:00 AM from Aalsmeer & Sanremo
              </h3>
              <p className="font-serif text-sm text-white/80 leading-relaxed">
                We accept only the top 2% of harvest lots. Stems are selected for thick petal density, firm calyxes, and vibrant vascular strength.
              </p>
              
              <div className="pt-3 flex items-center gap-6 text-xs text-[#D8C3A3]">
                <div>
                  <span className="block text-2xl font-display text-white">
                    <NumberTicker value={100} suffix="%" />
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-white/60">Fresh Market Selection</span>
                </div>
                <div className="w-[1px] h-8 bg-white/20" />
                <div>
                  <span className="block text-2xl font-display text-white">
                    <NumberTicker value={12} suffix="h" />
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-white/60">Cold Water Conditioned</span>
                </div>
              </div>
            </div>

            {/* Magic UI Border Beam Animation */}
            <BorderBeam size={250} duration={14} colorFrom="#BFA175" colorTo="#FBF9F5" />
          </div>

          {/* Card 2: 12-Hour Cold Hydration */}
          <div className="relative rounded-3xl bg-white border border-[#151413]/10 p-8 flex flex-col justify-between shadow-sm hover:shadow-editorial hover:border-[#151413]/30 transition-all duration-500 group">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#151413] text-[#BFA175] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Droplets className="w-5 h-5 text-[#BFA175]" />
              </div>
              <span className="font-display text-3xl text-[#7F7972]">02</span>
            </div>

            <div className="space-y-2 mt-8">
              <span className="text-[10px] uppercase tracking-widest text-[#BFA175] font-sans font-semibold block">
                Hydration Protocol
              </span>
              <h4 className="font-display text-2xl text-[#151413] font-normal">
                12-Hour Cold Mineral Cure
              </h4>
              <p className="font-serif text-xs text-[#151413]/70 leading-relaxed">
                Stems are never cut and arranged dry. They drink cold electrolyte mineral water for 12 hours so your flowers last days longer at home.
              </p>
            </div>

            <div className="pt-4 border-t border-[#151413]/10 flex items-center justify-between text-[11px] font-sans text-[#7F7972]">
              <span>Vase Life +5 Days</span>
              <span className="w-2 h-2 rounded-full bg-[#BFA175]" />
            </div>
          </div>

          {/* Card 3: Luxury Keepsake Packaging */}
          <div className="relative rounded-3xl bg-white border border-[#151413]/10 p-8 flex flex-col justify-between shadow-sm hover:shadow-editorial hover:border-[#151413]/30 transition-all duration-500 group">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#151413] text-[#BFA175] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Gem className="w-5 h-5 text-[#BFA175]" />
              </div>
              <span className="font-display text-3xl text-[#7F7972]">03</span>
            </div>

            <div className="space-y-2 mt-8">
              <span className="text-[10px] uppercase tracking-widest text-[#BFA175] font-sans font-semibold block">
                Italian Craftsmanship
              </span>
              <h4 className="font-display text-2xl text-[#151413] font-normal">
                Heirloom Velvet Boxes & Vases
              </h4>
              <p className="font-serif text-xs text-[#151413]/70 leading-relaxed">
                Presented in handmade Italian cotton velvet hatboxes, ribbed Tuscan porcelain urns, or wrapped in hand-frayed raw silk ribbons.
              </p>
            </div>

            <div className="pt-4 border-t border-[#151413]/10 flex items-center justify-between text-[11px] font-sans text-[#7F7972]">
              <span>Keep & Reuse Forever</span>
              <span className="w-2 h-2 rounded-full bg-[#BFA175]" />
            </div>
          </div>

          {/* Card 4: Span 2 - Hand Delivery With Care */}
          <div className="md:col-span-2 relative rounded-3xl bg-[#FAF5ED] border border-[#151413]/15 p-8 sm:p-10 flex flex-col justify-between shadow-sm hover:shadow-editorial transition-all duration-500 group">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#151413] text-[#BFA175] flex items-center justify-center">
                  <Truck className="w-5 h-5 text-[#BFA175]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#BFA175] font-sans font-semibold block">
                    Temperature Controlled
                  </span>
                  <span className="font-display text-xl text-[#151413] font-normal">
                    White-Glove Hand Delivery
                  </span>
                </div>
              </div>
              <span className="font-display text-3xl text-[#7F7972]">04</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 pt-6 border-t border-[#151413]/10">
              <p className="font-serif text-xs text-[#151413]/75 leading-relaxed">
                Never crushed in cardboard postal boxes. Hand-delivered in climate-chilled vehicles with stems drinking water throughout transit.
              </p>
              <div className="space-y-1 text-xs font-serif italic text-[#7F7972]">
                <p>• Hand-written card in gold calligraphy</p>
                <p>• Sealed with authentic botanical wax stamp</p>
                <p>• Guaranteed on-time arrival for events & gifts</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

