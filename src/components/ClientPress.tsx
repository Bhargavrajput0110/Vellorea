import React from 'react';
import { Sparkles, Quote } from 'lucide-react';
import { PRESS_ACCLAIM, CLIENT_LETTERS } from '../data/press';

export const ClientPress: React.FC = () => {
  return (
    <section className="py-24 bg-[#FAF7F2] border-t border-[#C5A880]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="font-serif italic text-xs tracking-widest text-[#9A7D56]">
            [ 04 // LA CRITIQUE & LES ÉLOGES ]
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#121816] tracking-tight">
            Acclaim & Editorial Praise
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#76877D] font-light leading-relaxed">
            Recognized by the international design press and cherished by patrons across Europe and the Americas.
          </p>
        </div>

        {/* Press Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {PRESS_ACCLAIM.map((press, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-[#C5A880]/20 flex flex-col justify-between space-y-4 hover:border-[#C5A880] transition-colors shadow-sm"
            >
              <div className="space-y-3">
                <Quote className="w-6 h-6 text-[#C5A880]" />
                <p className="font-serif italic text-xs sm:text-[13px] text-[#121816]/80 leading-relaxed">
                  « {press.quote} »
                </p>
              </div>

              <div className="pt-4 border-t border-[#C5A880]/15 flex items-center justify-between text-[11px]">
                <span className="font-serif font-semibold text-[#121816]">
                  {press.publication}
                </span>
                <span className="text-[#9A7D56] font-sans text-[10px]">
                  {press.city} · {press.year}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Private Patron Letters (Letters from the Salon) */}
        <div className="bg-[#121816] text-[#FAF7F2] rounded-3xl border border-[#C5A880]/30 p-8 sm:p-12 shadow-2xl">
          <div className="max-w-xl mb-8 space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-sans font-medium">
              Private Patron Letters
            </span>
            <h3 className="font-editorial text-3xl font-light text-white">
              Words from Our Offline Commissions
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CLIENT_LETTERS.map((letter, idx) => (
              <div key={idx} className="space-y-4 flex flex-col justify-between">
                <p className="font-serif italic text-xs sm:text-sm text-[#FAF7F2]/80 leading-relaxed">
                  « {letter.text} »
                </p>

                <div className="pt-3 border-t border-[#C5A880]/20 space-y-0.5">
                  <span className="block font-editorial text-base text-[#DFCCA6] font-normal">
                    {letter.author}
                  </span>
                  <span className="block text-[10px] font-sans text-[#76877D] uppercase tracking-wider">
                    {letter.occasion} · {letter.city}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

