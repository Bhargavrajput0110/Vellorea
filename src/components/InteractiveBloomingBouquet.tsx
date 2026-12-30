import React, { useState, useEffect } from 'react';
import { Sparkles, Flower2, Droplets, RotateCcw, Volume2, ArrowUpRight, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

interface StemChoice {
  id: string;
  name: string;
  variety: string;
  color: string;
  bloomSpeed: number;
  unfurledScale: number;
  count: number;
  scent: string;
}

const STEM_OPTIONS: StemChoice[] = [
  { id: 'baccara', name: 'Black Baccara Garden Rose', variety: 'Grandiflora Noir', color: '#4A1220', bloomSpeed: 1, unfurledScale: 1.35, count: 12, scent: 'Rich Damask & Cocoa' },
  { id: 'peony', name: 'Sarah Bernhardt Peony', variety: 'Paeonia Lactiflora', color: '#E5B4AC', bloomSpeed: 1.2, unfurledScale: 1.55, count: 8, scent: 'Powdery Orris & May Rose' },
  { id: 'anemone', name: 'French White Anemone', variety: 'De Caen Alabaster', color: '#FAF7F0', bloomSpeed: 0.9, unfurledScale: 1.25, count: 10, scent: 'Green Dew & Fresh Linen' },
  { id: 'cosmos', name: 'Japanese Chocolate Cosmos', variety: 'Atrosanguineus', color: '#36141D', bloomSpeed: 1.1, unfurledScale: 1.2, count: 9, scent: 'Dark Vanilla Orchid' },
  { id: 'jasmine', name: 'Trailing Grasse Jasmine', variety: 'Polyanthum Vine', color: '#3B4D43', bloomSpeed: 0.8, unfurledScale: 1.15, count: 6, scent: 'Night-blooming Jasmine' },
];

interface InteractiveBloomingBouquetProps {
  onInquireBouquet: (bouquetSummary: string) => void;
}

export const InteractiveBloomingBouquet: React.FC<InteractiveBloomingBouquetProps> = ({
  onInquireBouquet,
}) => {
  const [bloomProgress, setBloomProgress] = useState(65); // 0 to 100%
  const [activeStems, setActiveStems] = useState<string[]>(['baccara', 'peony', 'anemone', 'cosmos', 'jasmine']);
  const [isAutoBlooming, setIsAutoBlooming] = useState(false);
  const [bloomedRecently, setBloomedRecently] = useState(false);

  // Auto bloom animation effect
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isAutoBlooming) {
      interval = setInterval(() => {
        setBloomProgress((prev) => {
          if (prev >= 100) {
            setIsAutoBlooming(false);
            return 100;
          }
          return prev + 1;
        });
      }, 40);
    }
    return () => clearInterval(interval);
  }, [isAutoBlooming]);

  const toggleStem = (id: string) => {
    if (activeStems.includes(id)) {
      if (activeStems.length > 1) {
        setActiveStems(activeStems.filter((s) => s !== id));
      }
    } else {
      setActiveStems([...activeStems, id]);
    }
  };

  const handleFullBloomCelebration = () => {
    setBloomProgress(100);
    setBloomedRecently(true);
    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#4A1220', '#E5B4AC', '#FAF7F0', '#BFA175'],
    });
    setTimeout(() => setBloomedRecently(false), 3000);
  };

  const totalStemsCount = activeStems.reduce((acc, id) => {
    const found = STEM_OPTIONS.find((s) => s.id === id);
    return acc + (found ? found.count : 0);
  }, 0);

  const bloomFactor = bloomProgress / 100;

  return (
    <section className="py-24 bg-[#FAF7F2] border-b border-[#151413]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#151413]/15 pb-8 mb-14 gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#BFA175] font-sans font-medium block">
              Interactive Flower Studio
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#151413] font-normal tracking-wide">
              Watch The Flowers Bloom
            </h2>
            <p className="font-serif italic text-base text-[#151413]/70 pt-1">
              Drag the slider below to watch the bouquet open up from fresh morning buds to full bloom. Pick your favorite flowers to create your custom arrangement.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleFullBloomCelebration}
              className="px-5 py-3 rounded-full bg-[#151413] hover:bg-[#2A2826] text-[#FBF9F5] text-xs uppercase tracking-[0.18em] font-sans font-medium transition-all shadow-md flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#BFA175]" />
              <span>Full Bloom Stage</span>
            </button>
          </div>
        </div>

        {/* 2-Column Blooming Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Blooming Canvas */}
          <div className="lg:col-span-7 bg-[#151413] rounded-3xl p-8 sm:p-12 border border-[#151413]/10 shadow-editorial relative overflow-hidden min-h-[500px] flex flex-col justify-between">
            
            {/* Top Stage Indicator */}
            <div className="flex items-center justify-between text-xs text-[#FBF9F5]/80 font-sans z-10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#BFA175] animate-pulse" />
                <span className="font-serif italic text-sm text-[#D8C3A3]">
                  {bloomProgress < 30 ? 'Stage 01: Dawn Morning Buds' : bloomProgress < 75 ? 'Stage 02: Half-Open Awakening' : 'Stage 03: Full Haute Couture Bloom'}
                </span>
              </div>
              <span className="font-mono text-xs text-[#BFA175]">
                {bloomProgress}% Bloom
              </span>
            </div>

            {/* The Visual Botanical Blooming Bouquet (Layered Organic Petals) */}
            <div className="relative w-full h-80 my-auto flex items-center justify-center">
              
              {/* Soft Ambient Radiance Behind Bouquet */}
              <div
                className="absolute w-72 h-72 rounded-full blur-3xl transition-all duration-700 pointer-events-none"
                style={{
                  backgroundColor: bloomProgress > 60 ? 'rgba(191, 161, 117, 0.22)' : 'rgba(74, 18, 32, 0.25)',
                  transform: `scale(${0.8 + bloomFactor * 0.5})`,
                }}
              />

              {/* Bouquet Vessel Base */}
              <div className="absolute bottom-4 z-10 flex flex-col items-center">
                <div className="w-24 h-28 bg-gradient-to-b from-[#241D1A] to-[#120F0E] rounded-b-2xl border border-[#BFA175]/30 shadow-2xl flex flex-col items-center justify-center text-center p-2">
                  <span className="text-[7px] tracking-widest text-[#BFA175] uppercase font-sans">Vellorea</span>
                  <span className="font-display text-[10px] text-white">ATELIER</span>
                </div>
                {/* Italian Silk Ribbon bow */}
                <div className="w-32 h-4 -mt-2 bg-[#BFA175] rounded-full shadow-md transform rotate-1" />
              </div>

              {/* Floating Flower Blooms with Scale and Rotation Driven by Bloom Progress */}
              <div className="relative z-20 w-64 h-64 flex items-center justify-center">
                
                {/* Central Rose (Black Baccara) */}
                {activeStems.includes('baccara') && (
                  <div
                    className="absolute transition-transform duration-500 ease-out cursor-pointer hover:scale-110"
                    style={{
                      transform: `scale(${0.65 + bloomFactor * 0.65}) translateY(-25px)`,
                    }}
                    title="Black Baccara Rose (Click to examine)"
                  >
                    <div className="relative w-28 h-28 rounded-full flex items-center justify-center shadow-2xl">
                      {/* Outer Petals */}
                      <div className="absolute inset-0 rounded-full bg-[#4A1220] border border-[#6E1C31] transform rotate-12" />
                      <div className="absolute inset-1.5 rounded-full bg-[#3B0E19] border border-[#591626] transform -rotate-24" />
                      <div className="absolute inset-3 rounded-full bg-[#521424] transform rotate-45" />
                      {/* Inner Heart */}
                      <div
                        className="absolute w-12 h-12 rounded-full bg-[#270910] border border-[#4A1220] transition-transform duration-700"
                        style={{
                          transform: `scale(${1 - bloomFactor * 0.3})`,
                        }}
                      />
                      <div className="absolute w-4 h-4 rounded-full bg-[#D4AF37] opacity-80" />
                    </div>
                  </div>
                )}

                {/* Left Bloom (Sarah Bernhardt Peony) */}
                {activeStems.includes('peony') && (
                  <div
                    className="absolute -left-4 top-8 transition-transform duration-700 ease-out cursor-pointer hover:scale-110"
                    style={{
                      transform: `scale(${0.55 + bloomFactor * 0.75}) rotate(-18deg)`,
                    }}
                    title="Sarah Bernhardt Peony"
                  >
                    <div className="relative w-24 h-24 rounded-full flex items-center justify-center shadow-xl">
                      <div className="absolute inset-0 rounded-full bg-[#E5B4AC] border border-[#F3D0C9] opacity-90" />
                      <div className="absolute inset-2 rounded-full bg-[#D89F95] transform rotate-30" />
                      <div className="absolute inset-4 rounded-full bg-[#EFC5BD] transform -rotate-15" />
                      <div className="absolute w-5 h-5 rounded-full bg-[#C98A7F]" />
                    </div>
                  </div>
                )}

                {/* Right Bloom (White French Anemone) */}
                {activeStems.includes('anemone') && (
                  <div
                    className="absolute -right-4 top-6 transition-transform duration-600 ease-out cursor-pointer hover:scale-110"
                    style={{
                      transform: `scale(${0.6 + bloomFactor * 0.55}) rotate(22deg)`,
                    }}
                    title="French White Anemone"
                  >
                    <div className="relative w-22 h-22 rounded-full flex items-center justify-center shadow-xl">
                      <div className="absolute inset-0 rounded-full bg-[#FAF7F0] border border-white/60" />
                      <div className="absolute inset-2 rounded-full bg-[#EFEBE0] transform rotate-45" />
                      {/* Dark Anemone Eye */}
                      <div className="absolute w-7 h-7 rounded-full bg-[#1A1615] border border-black/40 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-[#3B2832]" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Top Delicate Chocolate Cosmos */}
                {activeStems.includes('cosmos') && (
                  <div
                    className="absolute -top-12 transition-transform duration-500 ease-out cursor-pointer hover:scale-110"
                    style={{
                      transform: `scale(${0.5 + bloomFactor * 0.6}) rotate(8deg)`,
                    }}
                    title="Japanese Chocolate Cosmos"
                  >
                    <div className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
                      <div className="absolute inset-0 rounded-full bg-[#36141D] border border-[#521E2C]" />
                      <div className="absolute inset-1.5 rounded-full bg-[#270E15] transform rotate-45" />
                      <div className="absolute w-4 h-4 rounded-full bg-[#C5A880]" />
                    </div>
                  </div>
                )}

                {/* Trailing Greenery (Jasmine Stems) */}
                {activeStems.includes('jasmine') && (
                  <div
                    className="absolute -bottom-6 -left-10 z-0 transition-opacity duration-500"
                    style={{ opacity: 0.7 + bloomFactor * 0.3 }}
                  >
                    <div className="w-20 h-1 bg-[#3B4D43] transform -rotate-45 rounded-full" />
                    <div className="w-16 h-1 bg-[#4E6356] transform -rotate-25 rounded-full mt-2" />
                  </div>
                )}

              </div>

            </div>

            {/* Bottom Interactive Sunrise Hydration Slider */}
            <div className="space-y-3 z-10 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between text-xs text-[#FBF9F5]">
                <span className="font-serif italic text-[#BFA175]">
                  Flower Blooming Slider
                </span>
                <span className="font-sans text-[11px] text-[#FBF9F5]/70">
                  {bloomProgress < 40 ? 'Morning Bud' : bloomProgress < 85 ? 'Half Open' : 'Full Bloom'}
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={bloomProgress}
                onChange={(e) => setBloomProgress(Number(e.target.value))}
                className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#BFA175]"
              />

              <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#FBF9F5]/50 font-sans">
                <span>01. Closed Bud</span>
                <span>02. Opening</span>
                <span>03. Full Bloom</span>
              </div>
            </div>

          </div>

          {/* Right Column: Custom Stem Arrangement Suite */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-2">
              <span className="text-[10px] tracking-mega-wide uppercase text-[#BFA175] font-sans font-semibold block">
                Custom Arrangement
              </span>
              <h3 className="font-display text-3xl text-[#151413] font-normal">
                Pick Your Flowers
              </h3>
              <p className="font-serif text-sm text-[#151413]/70 leading-relaxed font-light">
                Choose which flowers to include in your bouquet. The live bouquet updates as you add or remove blooms.
              </p>
            </div>

            {/* Stem Toggle Checkboxes */}
            <div className="space-y-2.5">
              {STEM_OPTIONS.map((stem) => {
                const isActive = activeStems.includes(stem.id);
                return (
                  <button
                    key={stem.id}
                    onClick={() => toggleStem(stem.id)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-white border-[#151413] shadow-sm'
                        : 'bg-[#FAF7F2] border-[#151413]/10 text-[#7F7972] opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                        style={{ backgroundColor: stem.color }}
                      />
                      <div>
                        <span className="font-serif text-sm font-medium text-[#151413] block">
                          {stem.name}
                        </span>
                        <span className="text-[10px] font-sans text-[#7F7972] block">
                          {stem.variety} · {stem.scent}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-serif text-xs font-semibold text-[#151413]">
                        {stem.count} stems
                      </span>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                        isActive ? 'bg-[#151413] text-[#FBF9F5] border-[#151413]' : 'border-[#151413]/20'
                      }`}>
                        {isActive && <Check className="w-3 h-3 text-[#BFA175]" />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bouquet Summary & WhatsApp Inquiry */}
            <div className="p-5 rounded-2xl bg-white border border-[#151413]/15 space-y-4">
              <div className="flex items-center justify-between text-xs font-serif">
                <span className="text-[#7F7972]">Total Living Stems:</span>
                <span className="font-display text-xl text-[#151413] font-normal">
                  {totalStemsCount} Stems
                </span>
              </div>

              <div className="flex items-center justify-between text-xs font-serif pt-2 border-t border-[#151413]/10">
                <span className="text-[#7F7972]">Hydration Condition:</span>
                <span className="font-medium text-[#BFA175]">
                  12h Chilled Mineral Water
                </span>
              </div>

              <button
                onClick={() => {
                  const summary = `Bespoke Blooming Bouquet (${totalStemsCount} stems: ${activeStems.join(', ')}) at ${bloomProgress}% bloom stage.`;
                  onInquireBouquet(summary);
                }}
                className="w-full py-3.5 rounded-full bg-[#151413] hover:bg-[#2A2826] text-[#FBF9F5] text-xs uppercase tracking-[0.2em] font-sans font-medium transition-all shadow-md flex items-center justify-center gap-2 mt-2"
              >
                <span>Commission This Custom Bouquet</span>
                <ArrowUpRight className="w-4 h-4 text-[#BFA175]" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
