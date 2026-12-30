import React, { useState } from 'react';
import { BookOpen, Sparkles, Droplets, MapPin, Sun, Scissors } from 'lucide-react';

export const BotanicalCompendium: React.FC = () => {
  const stems = [
    {
      name: 'Black Baccara Garden Rose',
      botanicalName: 'Rosa Grandiflora',
      origin: 'Cayambe Highlands, Ecuador (2,800m elevation)',
      bloomSeason: 'Year-Round via High Elevation Microclimate',
      careSecret: 'Recut underwater at a 45-degree angle. Requires cool ambient conditions below 20°C to maintain deep velvet noir pigmentation.',
      scent: 'Subtle Damask Rose & Cacao',
      color: '#441421'
    },
    {
      name: 'Ranunculus Cloni Hanoi Noir',
      botanicalName: 'Ranunculus Asiaticus',
      origin: 'Sanremo, Riviera dei Fiori, Italy',
      bloomSeason: 'Late Autumn through Spring',
      careSecret: 'Do not overfill vessel; ranunculus stems drink water slowly through hollow stalks. Maintain 5cm of mineral water only.',
      scent: 'Delicate Green Dew & Crushed Violet',
      color: '#631B30'
    },
    {
      name: 'Japanese Chocolate Cosmos',
      botanicalName: 'Cosmos Atrosanguineus',
      origin: 'Nagano Prefecture, Japan',
      bloomSeason: 'Late Summer & Autumn Solstice',
      careSecret: 'Remarkably fragile. We preserve stem flexibility by immersing cut ends in cold herbal water for 6 hours before design placement.',
      scent: 'Natural Dark Vanilla & Rich Cocoa',
      color: '#38161E'
    },
    {
      name: 'French White Anemone de Caen',
      botanicalName: 'Anemone Coronaria',
      origin: 'Hyères & Var Region, France',
      bloomSeason: 'Winter through Early Summer',
      careSecret: 'Petals close at night and awaken with morning indirect sunlight. Keep away from direct fruit bowls (ethylene gas sensitive).',
      scent: 'Parchment & Clean Morning Air',
      color: '#F4EFE6'
    }
  ];

  const [activeStem, setActiveStem] = useState(stems[0]);

  return (
    <section className="py-24 bg-[#FAF7F2] border-t border-[#C5A880]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="font-serif italic text-xs tracking-widest text-[#9A7D56]">
            [ 05 // LE COMPENDIUM BOTANIQUE ]
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#121816] tracking-tight">
            The Living Stem Glossary
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#76877D] font-light leading-relaxed">
            Botanical mastery demands understanding each stem’s provenance, vascular physiology, and hydration requirements.
          </p>
        </div>

        {/* Interactive Compendium Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-[#C5A880]/30 p-6 sm:p-10 shadow-luxury">
          
          {/* Stem Selector List */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#9A7D56] font-sans font-medium block mb-2">
              Select Stem Specimen
            </span>

            {stems.map((stem, idx) => {
              const isSelected = activeStem.name === stem.name;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStem(stem)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#121816] text-[#FAF7F2] border-[#C5A880] shadow-md'
                      : 'bg-[#FAF7F2]/60 hover:bg-[#FAF7F2] border-black/5 text-[#121816]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: stem.color }}
                    />
                    <div>
                      <span className="font-serif text-sm font-medium block">
                        {stem.name}
                      </span>
                      <span className={`text-[10px] italic font-serif ${isSelected ? 'text-[#C5A880]' : 'text-[#76877D]'}`}>
                        {stem.botanicalName}
                      </span>
                    </div>
                  </div>

                  <span className={`text-[10px] uppercase tracking-wider font-sans ${isSelected ? 'text-[#DFCCA6]' : 'text-[#76877D]'}`}>
                    View Archive →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Specimen Dossier */}
          <div className="lg:col-span-7 bg-[#17201D] text-[#FAF7F2] rounded-2xl p-6 sm:p-8 border border-[#C5A880]/30 space-y-6">
            
            <div className="flex items-start justify-between border-b border-[#C5A880]/20 pb-4">
              <div>
                <span className="text-[10px] font-mono text-[#C5A880] uppercase tracking-widest block">
                  HERBARIUM ARCHIVE // SPECIMEN N° {activeStem.color}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-light text-white mt-1">
                  {activeStem.name}
                </h3>
                <span className="font-serif italic text-xs text-[#DFCCA6]">
                  {activeStem.botanicalName}
                </span>
              </div>

              <div
                className="w-8 h-8 rounded-full border border-[#C5A880] shadow-lg"
                style={{ backgroundColor: activeStem.color }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-[#121816] border border-white/10 space-y-1">
                <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#C5A880] font-sans">
                  <MapPin className="w-3 h-3 text-[#C5A880]" />
                  Auction & Terroir Origin
                </span>
                <p className="font-serif text-[#FAF7F2] text-[12px]">
                  {activeStem.origin}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#121816] border border-white/10 space-y-1">
                <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#C5A880] font-sans">
                  <Sun className="w-3 h-3 text-[#C5A880]" />
                  Harvest Seasonality
                </span>
                <p className="font-serif text-[#FAF7F2] text-[12px]">
                  {activeStem.bloomSeason}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#121816] border border-white/10 space-y-2">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#DFCCA6] font-sans font-semibold">
                <Scissors className="w-3.5 h-3.5 text-[#C5A880]" />
                Atelier Hydration & Conditioning Secret
              </span>
              <p className="font-serif text-xs text-[#FAF7F2]/85 leading-relaxed font-light">
                {activeStem.careSecret}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

