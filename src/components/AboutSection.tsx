import React from 'react';
import { MapPin } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#FAF7F2] dark:bg-[#12080D] text-[#151413] dark:text-white border-b border-[#151413]/10 dark:border-white/10 relative overflow-hidden transition-colors duration-500">
      
      {/* Subtle Ambient Radial Backlight */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[500px] bg-[#E8A5B8]/[0.05] blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#151413]/10 dark:border-white/10 pb-8 mb-14 gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#8C6E45] dark:text-[#E8A5B8] font-sans font-semibold block">
              Maison Botanique · L’Atelier Paris VIII
            </span>
            <h2 className="font-display text-4xl sm:text-6xl text-[#151413] dark:text-white font-normal tracking-wide">
              The Architecture of Living Art
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-serif italic text-base sm:text-lg text-[#666059] dark:text-white/70 leading-relaxed font-light">
              « Founded in Paris VIII, Vellorea was born to liberate flowers from mass commercialization and restore floristry to its rightful place as haute sculpture. »
            </p>
          </div>
        </div>

        {/* ─── ATELIER HERITAGE BENTO GRID ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          
          {/* Bento Card 1: Wide Storyteller (lg:col-span-8) */}
          <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-white/[0.03] border border-[#151413]/10 dark:border-white/10 p-8 sm:p-10 flex flex-col justify-between space-y-8 backdrop-blur-xl shadow-lg dark:shadow-2xl hover:border-[#8C6E45]/60 dark:hover:border-[#E8A5B8]/60 transition-all duration-300">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-sans tracking-widest text-[#8C6E45] dark:text-[#E8A5B8] font-semibold block">
                The Paris Atelier · 14 Rue Royale
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-[#151413] dark:text-white font-normal leading-snug">
                We believe flowers should be experienced as fine art, not perishable groceries.
              </h3>
              <p className="font-serif italic text-base sm:text-lg text-[#666059] dark:text-white/75 leading-relaxed font-light">
                Every morning at dawn, our scouts in Aalsmeer and Sanremo select only the top 2% of harvest lots. Stems are never stored dry in warehouses or frozen in industrial lockers. They are conditioned in chilled mineral baths and sculpted by master florists within hours of cut.
              </p>
            </div>

            {/* 3 Pillars Bento Sub-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#151413]/10 dark:border-white/10 font-sans text-xs">
              <div className="p-4 rounded-2xl bg-[#151413]/[0.02] dark:bg-white/[0.02] border border-[#151413]/10 dark:border-white/10 space-y-1">
                <span className="text-[#8C6E45] dark:text-[#E8A5B8] text-xl font-display font-bold block">01</span>
                <span className="text-[#151413] dark:text-white font-semibold block text-xs">Direct Terroir Sourcing</span>
                <span className="text-[#666059] dark:text-white/50 text-[11px] block">Dutch & Riviera family estates</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#151413]/[0.02] dark:bg-white/[0.02] border border-[#151413]/10 dark:border-white/10 space-y-1">
                <span className="text-[#8C6E45] dark:text-[#E8A5B8] text-xl font-display font-bold block">02</span>
                <span className="text-[#151413] dark:text-white font-semibold block text-xs">14-Day Longevity</span>
                <span className="text-[#666059] dark:text-white/50 text-[11px] block">Vascular mineral conditioning</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#151413]/[0.02] dark:bg-white/[0.02] border border-[#151413]/10 dark:border-white/10 space-y-1">
                <span className="text-[#8C6E45] dark:text-[#E8A5B8] text-xl font-display font-bold block">03</span>
                <span className="text-[#151413] dark:text-white font-semibold block text-xs">White-Glove Fleet</span>
                <span className="text-[#666059] dark:text-white/50 text-[11px] block">Climate-controlled Paris couriers</span>
              </div>
            </div>
          </div>

          {/* Bento Card 2: Editorial Portrait (lg:col-span-4) */}
          <div className="lg:col-span-4 rounded-3xl overflow-hidden bg-black/40 border border-[#151413]/10 dark:border-white/10 relative group shadow-lg dark:shadow-2xl min-h-[360px] flex flex-col justify-end p-8">
            <img
              src="https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=85"
              alt="Vellorea Paris Atelier Florist"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-70 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

            <div className="relative z-10 text-white space-y-2">
              <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-[#E8A5B8] block">
                Master Florist Atelier
              </span>
              <p className="font-display text-2xl font-normal leading-snug">
                « Every stem is conditioned as if it were a rare gem, destined for a masterpiece. »
              </p>
              <span className="text-xs font-serif italic text-white/80 block">
                — Master Florist Vellorea Paris
              </span>
            </div>
          </div>

          {/* Bento Card 3: Salon Coordinates & Appointment Badge (lg:col-span-12) */}
          <div className="lg:col-span-12 rounded-3xl bg-white dark:bg-white/[0.03] border border-[#151413]/10 dark:border-white/10 backdrop-blur-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg dark:shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#151413]/5 dark:bg-white/10 flex items-center justify-center text-[#8C6E45] dark:text-[#E8A5B8] shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-sans tracking-widest text-[#8C6E45] dark:text-[#E8A5B8] font-semibold block">
                  Private Salon Location
                </span>
                <span className="text-[#151413] dark:text-white font-semibold text-sm sm:text-base font-sans">
                  14 Rue Royale, 75008 Paris, France · Private Consultations by Appointment
                </span>
              </div>
            </div>

            <a
              href="#inquiry"
              className="px-7 py-3.5 rounded-full bg-[#151413] dark:bg-white text-white dark:text-[#151413] hover:bg-[#3D1520] dark:hover:bg-[#F7D5DF] transition-colors text-xs font-sans uppercase tracking-widest font-semibold shrink-0 shadow-lg"
            >
              Book Private Salon Visit →
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
