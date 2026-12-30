import React from 'react';
import { Calendar, ArrowUpRight } from 'lucide-react';

interface GrandInstallationsProps {
  onOpenConsultationModal: () => void;
}

export const GrandInstallations: React.FC<GrandInstallationsProps> = ({
  onOpenConsultationModal,
}) => {
  const showcases = [
    {
      title: 'Matrimonial Floral Architecture',
      french: 'Les Cérémonies Magistrales',
      desc: 'Immersive ceremony arches, suspended floral clouds, and thousand-stem garden rose aisle treatments for private châteaux and Italian lake estates.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      metrics: 'Over 2,500 fresh stems · On-site hydration team · Bespoke scent diffusion'
    },
    {
      title: 'Runway & Haute Brand Galas',
      french: 'Les Salons & Défilés Privés',
      desc: 'Sculptural botanical installations designed for Paris Fashion Week showcases, luxury fine jewelry dinners, and museum private views.',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      metrics: 'Architectural steel staging · Ikebana tension · Ambient botanical lighting'
    },
    {
      title: 'Private Residence Curation',
      french: 'La Résidence d’Art & Abonnement',
      desc: 'Weekly or bi-weekly sculptural floral rotations tailored to the architectural palette and art collection of your private sanctuary.',
      image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85',
      metrics: 'Dedicated senior florist · Keepsake urn rotation · VIP white-glove courier'
    }
  ];

  return (
    <section id="ceremonies" className="py-24 bg-[#FBF9F5] border-b border-[#151413]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#151413]/15 pb-8 mb-16 gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#BFA175] font-sans font-medium block">
              Grands Projets · Architecture & Galas
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#151413] font-normal tracking-wide">
              Monumental Installations
            </h2>
            <p className="font-serif italic text-base text-[#151413]/70 pt-1">
              For matrimonial ceremonies, fashion presentations, and grand cultural galas across the globe.
            </p>
          </div>

          <button
            onClick={onOpenConsultationModal}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#151413] text-[#FBF9F5] text-xs uppercase tracking-[0.2em] font-medium font-sans shadow-md hover:bg-[#2A2826] transition-all shrink-0"
          >
            <Calendar className="w-4 h-4 text-[#BFA175]" />
            <span>Consult Floral Director</span>
          </button>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {showcases.map((item, idx) => (
            <div
              key={idx}
              className="group flex flex-col justify-between bg-white rounded-2xl border border-[#151413]/10 overflow-hidden hover:border-[#151413]/30 hover:shadow-editorial-hover transition-all duration-700"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-black">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 space-y-1 text-white">
                  <span className="text-[11px] font-serif italic text-[#BFA175]">
                    {item.french}
                  </span>
                  <h3 className="font-display text-2xl font-normal text-white">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-7 space-y-4 flex flex-col justify-between flex-1">
                <p className="text-xs text-[#151413]/75 font-serif leading-relaxed">
                  {item.desc}
                </p>

                <div className="pt-4 border-t border-[#151413]/10 space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-[#BFA175] font-semibold block font-sans">
                    Execution Protocol
                  </span>
                  <p className="text-xs font-serif italic text-[#7F7972]">
                    {item.metrics}
                  </p>
                </div>

                <button
                  onClick={onOpenConsultationModal}
                  className="w-full mt-2 py-3 rounded-full border border-[#151413]/15 hover:border-[#151413] hover:bg-[#F4F0E8] text-[11px] uppercase tracking-widest text-[#151413] font-medium font-sans transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Request Project Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#BFA175]" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
