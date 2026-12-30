import React, { useState } from 'react';
import { Calendar, Sun, CloudRain, Snowflake, Flower2, Sparkles, MapPin } from 'lucide-react';

interface Season {
  id: string;
  name: string;
  french: string;
  months: string;
  icon: typeof Sun;
  tagline: string;
  accentColor: string;
  stems: {
    name: string;
    variety: string;
    origin: string;
    availability: 'Peak Harvest' | 'Limited Lot' | 'Maison Exclusive';
  }[];
}

export const SEASONS: Season[] = [
  {
    id: 'spring',
    name: 'Spring Awakening',
    french: 'Le Réveil du Printemps',
    months: 'March — May',
    icon: Flower2,
    tagline: 'Translucent petals, delicate fragrance, and dew-drenched pastel blooms.',
    accentColor: '#E8C6BC',
    stems: [
      { name: 'Ranunculus Cloni Hanoi', variety: 'Asiaticus', origin: 'Sanremo, Italy', availability: 'Peak Harvest' },
      { name: 'White Anemone de Caen', variety: 'Coronaria', origin: 'Hyères, France', availability: 'Peak Harvest' },
      { name: 'Japanese Sweet Peas', variety: 'Lathyrus Odoratus', origin: 'Chiba, Japan', availability: 'Limited Lot' },
      { name: 'David Austin Keira', variety: 'Garden Rose', origin: 'Shropshire, UK', availability: 'Maison Exclusive' },
      { name: 'French White Lilac', variety: 'Syringa Vulgaris', origin: 'Normandy, France', availability: 'Limited Lot' }
    ]
  },
  {
    id: 'summer',
    name: 'High Summer Solstice',
    french: 'La Plénitude de l’Été',
    months: 'June — August',
    icon: Sun,
    tagline: 'Lush, voluptuous peonies, fragrant English garden roses, and wild field delphiniums.',
    accentColor: '#DFCCA6',
    stems: [
      { name: 'Sarah Bernhardt Peonies', variety: 'Paeonia Lactiflora', origin: 'Aalsmeer, Netherlands', availability: 'Peak Harvest' },
      { name: 'David Austin Constance', variety: 'Shrub Rose', origin: 'Albrighton, UK', availability: 'Peak Harvest' },
      { name: 'French Blue Delphinium', variety: 'Elatum', origin: 'Loire Valley, France', availability: 'Limited Lot' },
      { name: 'Antique Hydrangea Paniculata', variety: 'Hydrangeaceae', origin: 'Brittany, France', availability: 'Peak Harvest' }
    ]
  },
  {
    id: 'autumn',
    name: 'Autumnal Nocturne',
    french: 'L’Automne Doré & Mystérieux',
    months: 'September — November',
    icon: CloudRain,
    tagline: 'Deep velvet crimson, chocolate cosmos, café au lait dahlias, and rich copper tones.',
    accentColor: '#B86A4C',
    stems: [
      { name: 'Café au Lait Dahlias', variety: 'Dahlia Pinnata', origin: 'Gironde, France', availability: 'Peak Harvest' },
      { name: 'Japanese Chocolate Cosmos', variety: 'Atrosanguineus', origin: 'Nagano, Japan', availability: 'Limited Lot' },
      { name: 'Black Baccara Roses', variety: 'Grandiflora', origin: 'Cayambe Highlands, Ecuador', availability: 'Maison Exclusive' },
      { name: 'Trailing Jasmine Vines', variety: 'Polyanthum', origin: 'Grasse, France', availability: 'Peak Harvest' }
    ]
  },
  {
    id: 'winter',
    name: 'Winter Seraphic',
    french: 'La Sérénité Hivernale',
    months: 'December — February',
    icon: Snowflake,
    tagline: 'Parchment everlastings, velvet amaryllis, Dutch hellebores, and preserved eucalyptus.',
    accentColor: '#BFA175',
    stems: [
      { name: 'Dutch Royal Velvet Amaryllis', variety: 'Hippeastrum', origin: 'Westland, Netherlands', availability: 'Peak Harvest' },
      { name: 'French Winter Hellebores', variety: 'Helleborus Niger', origin: 'Jura Mountains, France', availability: 'Limited Lot' },
      { name: 'Gilded Preserved Eucalyptus', variety: 'Populus', origin: 'Provence, France', availability: 'Maison Exclusive' },
      { name: 'Cymbidium Orchids', variety: 'Orchidaceae', origin: 'Kyoto Highlands, Japan', availability: 'Peak Harvest' }
    ]
  }
];

export const SeasonalCalendar: React.FC = () => {
  const [activeSeason, setActiveSeason] = useState<Season>(SEASONS[2]); // Default to Autumn / Current

  return (
    <section className="py-24 bg-[#151413] text-[#FBF9F5] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/15 pb-8 mb-16 gap-6">
          <div className="space-y-2">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#BFA175] font-sans font-medium block">
              European Botanical Almanac
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white font-normal tracking-wide">
              Seasonal Harvest Radar
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="font-serif italic text-base text-white/70 leading-relaxed">
              We honor the earth's natural rhythm. Explore which rare botanical varieties peak in harvest across each European season.
            </p>
          </div>
        </div>

        {/* 4 Season Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {SEASONS.map((season) => {
            const isSelected = activeSeason.id === season.id;
            const SeasonIcon = season.icon;
            return (
              <button
                key={season.id}
                onClick={() => setActiveSeason(season)}
                className={`p-5 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? 'bg-[#22201E] border-[#BFA175] shadow-lg'
                    : 'bg-[#1C1A19]/80 border-white/10 hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <SeasonIcon
                    className="w-4 h-4"
                    style={{ color: season.accentColor }}
                  />
                  <span className="text-[10px] font-sans text-white/50 uppercase tracking-widest">
                    {season.months}
                  </span>
                </div>

                <span className="font-display text-xl text-white block">
                  {season.name}
                </span>
                <span className="font-serif italic text-xs text-[#BFA175] block truncate mt-0.5">
                  {season.french}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Season Detail Grid */}
        <div className="bg-[#1C1A19] rounded-2xl border border-white/10 p-6 sm:p-10 shadow-2xl space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-1">
              <span className="text-[11px] font-serif italic text-[#BFA175]">
                {activeSeason.french} ({activeSeason.months})
              </span>
              <h3 className="font-display text-3xl font-normal text-white">
                {activeSeason.name} Stems
              </h3>
              <p className="text-xs text-white/70 font-light font-sans max-w-xl">
                {activeSeason.tagline}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#151413] border border-white/20 text-xs text-[#D8C3A3]">
              <Sparkles className="w-3.5 h-3.5 text-[#BFA175]" />
              <span>Direct Auction Lot Provenance</span>
            </div>
          </div>

          {/* Stems Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeSeason.stems.map((stem, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-[#151413] border border-white/10 flex items-center justify-between hover:border-white/20 transition-colors"
              >
                <div>
                  <span className="font-serif text-sm font-medium text-white block">
                    {stem.name}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] text-white/50 font-sans mt-0.5">
                    <span>{stem.variety}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-[#BFA175]" />
                      {stem.origin}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[9px] uppercase tracking-wider px-3 py-1 rounded-full font-sans font-medium ${
                    stem.availability === 'Maison Exclusive'
                      ? 'bg-[#4A1220] text-[#D8C3A3] border border-[#BFA175]/30'
                      : stem.availability === 'Limited Lot'
                      ? 'bg-[#BFA175]/20 text-[#D8C3A3]'
                      : 'bg-white/10 text-white/80'
                  }`}
                >
                  {stem.availability}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
