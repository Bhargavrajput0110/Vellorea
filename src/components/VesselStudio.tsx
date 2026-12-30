import React, { useState } from 'react';
import { Box, Sparkles, Check, Gem, Shield, Feather, Heart } from 'lucide-react';

interface Vessel {
  id: string;
  name: string;
  french: string;
  material: string;
  craftOrigin: string;
  description: string;
  heirloomLife: string;
  image: string;
  colorSwatches: string[];
}

export const VESSELS: Vessel[] = [
  {
    id: 'velvet-hatbox',
    name: 'The Maison Velvet Hatbox',
    french: 'La Boîte à Chapeau en Velours d’Italie',
    material: 'Double-weight Italian cotton velvet, 24k gold foil debossing, waterproof interior reservoir',
    craftOrigin: 'Handcrafted in Florence, Italy',
    description: 'Our iconic signature packaging. Rigid architectural hatboxes lined with waterproof botanical chambers. Stems stay hydrated in concealed mineral foam without dripping.',
    heirloomLife: 'Repurposed forever as a vanity keepsake box for jewelry, silk scarves, and letters.',
    image: 'https://images.unsplash.com/photo-1710505235775-fe00c617d95a?auto=format&fit=crop&w=800&q=80',
    colorSwatches: ['#121816', '#441421', '#FAF7F2', '#C5A880']
  },
  {
    id: 'florentine-urn',
    name: 'Florentine Ribbed Ceramic Urn',
    french: 'L’Urne Cannelée en Grès Toscan',
    material: 'Natural Tuscan clay, matte ribbed biscuit finish, glazed interior seal',
    craftOrigin: 'Wheel-thrown in Montelupo Fiorentino, Tuscany',
    description: 'Tactile, earthy, and architectural. The vertical ribbing echoes neoclassical columns, creating a striking tension against cascading organic blooms and trailing jasmine.',
    heirloomLife: 'A permanent design centerpiece for marble dining consoles and mantlepieces.',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80',
    colorSwatches: ['#FAF7F2', '#E2D8C9', '#B86A4C']
  },
  {
    id: 'belgian-cloche',
    name: 'Belgian Blown Crystal Cloche',
    french: 'La Cloche en Verre Soufflé & Noyer Massif',
    material: 'Lead-free mouth-blown Belgian glass, turned dark American walnut base, brass commemorative plaque',
    craftOrigin: 'Artisanal glassworks in Wallonia, Belgium',
    description: 'Museum-grade display dome designed for our preserved everlastings and rare botanical specimens. Protects blooms from dust and ambient humidity indefinitely.',
    heirloomLife: 'Endures for decades under interior ambient conditions without degradation.',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    colorSwatches: ['#3A2419', '#C5A880', '#E5E5E5']
  },
  {
    id: 'silk-sheaf',
    name: 'Italian Raw Silk Ribbon Sheaf',
    french: 'La Gerbe Botanique au Ruban de Soie Sauvage',
    material: 'Hand-torn 100% Habotai raw silk ribbon, wax-sealed French cotton paper wrap',
    craftOrigin: 'Silk milled in Como, Italy; paper milled in Arches, France',
    description: 'For traditional hand-tied lovers. Stems are wrapped in botanical moisture gel pods to maintain hydration during transit, tied with 4 meters of hand-frayed raw silk.',
    heirloomLife: 'The heirloom silk ribbon can be preserved in wedding memory albums or hair ties.',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=800&q=80',
    colorSwatches: ['#E8C6BC', '#DFCCA6', '#76877D']
  }
];

interface VesselStudioProps {
  onSelectVessel?: (vesselName: string) => void;
}

export const VesselStudio: React.FC<VesselStudioProps> = ({ onSelectVessel }) => {
  const [activeVessel, setActiveVessel] = useState<Vessel>(VESSELS[0]);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  return (
    <section className="py-24 bg-[#FAF7F2] border-t border-[#C5A880]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="font-serif italic text-xs tracking-widest text-[#9A7D56]">
            [ 06 // LE SAVOIR-FAIRE DU FLACONNAGE ]
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#121816] tracking-tight">
            Heirloom Vessels & Packaging
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#76877D] font-light leading-relaxed">
            The vessel is not mere packaging—it is an enduring sculptural keepsake crafted by Europe’s finest ateliers.
          </p>
        </div>

        {/* Studio Canvas */}
        <div className="bg-white rounded-3xl border border-[#C5A880]/30 shadow-luxury overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left: Vessel Showcase Gallery */}
          <div className="lg:col-span-6 relative aspect-square lg:aspect-auto min-h-[420px] bg-[#121816] overflow-hidden">
            <img
              src={activeVessel.image}
              alt={activeVessel.name}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121816] via-transparent to-black/20" />

            <div className="absolute top-6 left-6 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121816]/85 backdrop-blur-md border border-[#C5A880]/30 text-xs text-[#DFCCA6]">
              <Gem className="w-3.5 h-3.5 text-[#C5A880]" />
              <span className="font-serif italic">{activeVessel.craftOrigin}</span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 z-10 text-[#FAF7F2] space-y-1">
              <span className="text-[11px] font-serif italic text-[#C5A880]">
                {activeVessel.french}
              </span>
              <h3 className="font-editorial text-3xl font-light text-white">
                {activeVessel.name}
              </h3>
            </div>
          </div>

          {/* Right: Interactive Vessel Selector & Craft Details */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            
            {/* Vessel Choice Tabs */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A7D56] font-sans font-semibold block">
                Choose Vessel Silhouette
              </span>

              <div className="grid grid-cols-2 gap-2">
                {VESSELS.map((v) => {
                  const isSelected = activeVessel.id === v.id;
                  return (
                    <button
                      key={v.id}
                      onClick={() => {
                        setActiveVessel(v);
                        setSelectedColorIdx(0);
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'bg-[#121816] text-[#FAF7F2] border-[#C5A880] shadow-sm'
                          : 'bg-[#FAF7F2]/60 hover:bg-[#FAF7F2] border-black/5 text-[#121816]'
                      }`}
                    >
                      <span className="block font-serif text-xs font-medium truncate">
                        {v.name}
                      </span>
                      <span className={`block text-[9px] font-serif italic truncate ${isSelected ? 'text-[#C5A880]' : 'text-[#76877D]'}`}>
                        {v.craftOrigin}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description & Materials */}
            <div className="space-y-4">
              <p className="font-serif text-sm text-[#121816]/85 leading-relaxed font-light">
                {activeVessel.description}
              </p>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#C5A880]/20 space-y-2 text-xs">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#9A7D56] font-sans font-semibold block">
                    Material Composition
                  </span>
                  <p className="font-serif text-[#121816] text-[12px] mt-0.5">
                    {activeVessel.material}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#C5A880]/15">
                  <span className="text-[10px] uppercase tracking-wider text-[#9A7D56] font-sans font-semibold block">
                    Heirloom Life Beyond Flowers
                  </span>
                  <p className="font-serif italic text-[#76877D] text-[11px] mt-0.5">
                    {activeVessel.heirloomLife}
                  </p>
                </div>
              </div>

              {/* Color Swatch Options */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-wider text-[#76877D] font-sans">
                  Available Colorways:
                </span>
                <div className="flex items-center gap-2">
                  {activeVessel.colorSwatches.map((color, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`w-5 h-5 rounded-full border transition-all ${
                        selectedColorIdx === idx
                          ? 'ring-2 ring-[#C5A880] scale-110'
                          : 'border-black/20'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-[#C5A880]/20 flex items-center justify-between">
              <span className="text-xs font-serif italic text-[#76877D]">
                Included with all bespoke atelier commissions
              </span>

              {onSelectVessel && (
                <button
                  onClick={() => onSelectVessel(activeVessel.name)}
                  className="px-5 py-2.5 rounded-full bg-[#121816] hover:bg-[#202C26] text-[#FAF7F2] border border-[#C5A880] text-[11px] uppercase tracking-widest font-sans transition-colors"
                >
                  Select for Inquiry
                </button>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

