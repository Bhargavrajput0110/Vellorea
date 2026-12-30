import React, { useState, useRef } from 'react';
import { Sparkles, Check, Send, ShoppingBag } from 'lucide-react';
import { FLORAL_UNIVERSES } from '../../data/universes';
import { FlowerDesign } from '../../types';
import { InteractivePetalEngine, PetalEngineHandle } from './InteractivePetalEngine';

interface InteractiveBouquetBuilderProps {
  onAddCustomToInquiry: (flower: FlowerDesign) => void;
  onDirectWhatsApp: (message: string) => void;
}

const SIZES = [
  { id: 'petite', name: 'Petite', stems: '15 Stems', price: 2199, desc: 'Intimate bedside gesture' },
  { id: 'signature', name: 'Signature', stems: '25 Stems', price: 3299, desc: 'Our classic Parisian silhouette' },
  { id: 'grand', name: 'Grand Couture', stems: '45 Stems', price: 5499, desc: 'Statement architectural centerpiece' },
];

const RIBBONS = [
  { id: 'crimson', name: 'Crimson Silk', hex: '#9F1239' },
  { id: 'blush', name: 'Blush Satin', hex: '#D67B97' },
  { id: 'champagne', name: 'Champagne Gold', hex: '#C8962E' },
  { id: 'lilac', name: 'Provence Lilac', hex: '#7C65B5' },
  { id: 'onyx', name: 'Midnight Onyx', hex: '#1C1917' },
];

export const InteractiveBouquetBuilder: React.FC<InteractiveBouquetBuilderProps> = ({
  onAddCustomToInquiry,
  onDirectWhatsApp,
}) => {
  const previewPetalRef = useRef<PetalEngineHandle>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>(['eternal-roses']);
  const [selectedSize, setSelectedSize] = useState(SIZES[1]);
  const [selectedRibbon, setSelectedRibbon] = useState(RIBBONS[0]);
  const [bloomOpenness, setBloomOpenness] = useState(72); // 0 (tight bud) -> 100 (full bloom)
  const [cardNote, setCardNote] = useState('');
  const [justAdded, setJustAdded] = useState(false);
  const [previewTilt, setPreviewTilt] = useState({ rx: 0, ry: 0 });

  const toggleBloom = (id: string) => {
    const clicked = FLORAL_UNIVERSES.find((u) => u.id === id);
    if (clicked) {
      previewPetalRef.current?.triggerBurst(clicked.petalColors, undefined, undefined, 22);
    }
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const selectedUniverses = selectedIds
    .map((id) => FLORAL_UNIVERSES.find((u) => u.id === id))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  const primaryUniverse = selectedUniverses[0] || FLORAL_UNIVERSES[0];
  const blendSurcharge = (selectedUniverses.length - 1) * 350;
  const totalPrice = selectedSize.price + blendSurcharge;
  const formattedPrice = `₹${totalPrice.toLocaleString('en-IN')}`;
  const bloomFactor = bloomOpenness / 100;

  const buildCustomFlowerDesign = (): FlowerDesign => {
    const names = selectedUniverses.map((u) => u.title).join(' × ');
    return {
      id: `custom-${selectedIds.join('-')}-${selectedSize.id}-${selectedRibbon.id}`,
      title: `Bespoke: ${names}`,
      frenchTitle: `Création Sur-Mesure · ${selectedSize.name}`,
      category: 'maison-signatures',
      palette: primaryUniverse.isDark ? 'crimson-noir' : 'blush-silk',
      tagline: `${selectedSize.stems} · ${selectedRibbon.name}`,
      story: cardNote
        ? `Custom bouquet with calligraphy note: "${cardNote}"`
        : `Hand-assembled ${selectedSize.name} bouquet blending ${names}, tied with ${selectedRibbon.name} ribbon.`,
      priceEstimate: formattedPrice,
      tier: 'Atelier Signature',
      image: primaryUniverse.image,
      galleryImages: selectedUniverses.map((u) => u.image),
      dimensions: { height: '58 cm', width: '44 cm' },
      vessel: `${selectedRibbon.name} double-faced Italian silk ribbon`,
      scentProfile: {
        top: selectedUniverses.map((u) => u.scentNotes.top),
        heart: selectedUniverses.map((u) => u.scentNotes.heart),
        base: selectedUniverses.map((u) => u.scentNotes.base),
        intensity: 'Subtle & Powdery',
      },
      stems: selectedUniverses.map((u) => ({
        stemName: u.stems[0],
        variety: u.title,
        origin: u.origin,
        count: Math.round(parseInt(selectedSize.stems, 10) / selectedUniverses.length),
        conditionHours: 12,
        colorHex: u.ribbonColor,
      })),
      occasionTags: ['Bespoke Bouquet', selectedSize.name],
      inStockToday: true,
      curatorNote: `Assembled to order in our Vellorea atelier with ${selectedRibbon.name} ribbon.`,
    };
  };

  const handleAddToBag = () => {
    onAddCustomToInquiry(buildCustomFlowerDesign());
    previewPetalRef.current?.triggerBurst(primaryUniverse.petalColors, undefined, undefined, 28);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  };

  const handleWhatsAppOrder = () => {
    const names = selectedUniverses.map((u) => u.title).join(' + ');
    const msg = `Bonjour Vellorea Concierge,\n\nI just designed a bespoke bouquet in the Vellorea Studio:\n• Blooms: ${names}\n• Size: ${selectedSize.name} (${selectedSize.stems})\n• Satin Ribbon: ${selectedRibbon.name}\n• Estimate: ${formattedPrice}\n• Calligraphy Card: "${cardNote || 'No note specified'}"\n\nCould we arrange same-day crafting?`;
    onDirectWhatsApp(msg);
  };

  return (
    <section
      id="build-bouquet"
      className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-14 bg-[#FAF7F2] text-[#151413] border-t border-[#151413]/10 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#151413]/10">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[11px] font-sans uppercase tracking-[0.28em] text-[#7A1C33]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Custom Bouquet</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[0.98]">
              BUILD YOUR OWN <span className="italic text-[#7A1C33]">bouquet.</span>
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base text-[#4A3B3E]/75 max-w-md">
            Pick up to three flowers, choose a size and ribbon, and preview your bouquet live.
          </p>
        </div>

        {/* 2-Column Interactive Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 items-start">
          {/* LEFT: Live 3D Interactive Bouquet Preview Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - r.left) / r.width - 0.5;
                const ny = (e.clientY - r.top) / r.height - 0.5;
                setPreviewTilt({ rx: -ny * 16, ry: nx * 18 });
              }}
              onMouseLeave={() => setPreviewTilt({ rx: 0, ry: 0 })}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                previewPetalRef.current?.triggerBurst(
                  primaryUniverse.petalColors,
                  e.clientX - r.left,
                  e.clientY - r.top,
                  20
                );
              }}
              className="relative rounded-[32px] overflow-hidden p-8 sm:p-10 min-h-[480px] sm:min-h-[540px] flex flex-col justify-between transition-all duration-700 shadow-editorial cursor-pointer"
              style={{
                background: primaryUniverse.bgGradient,
                color: primaryUniverse.textColor,
                perspective: '1000px',
              }}
            >
              {/* Live Canvas Petals inside the Studio Preview */}
              <InteractivePetalEngine
                ref={previewPetalRef}
                colors={selectedUniverses.flatMap((u) => u.petalColors)}
                petalCount={22}
                className="z-[5]"
              />

              {/* Animated Ribbon Accent matching chosen ribbon */}
              <svg
                viewBox="0 0 600 600"
                fill="none"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-60"
              >
                <path
                  d="M -40 460 C 120 360, 220 510, 340 360 C 460 210, 360 90, 280 160 C 200 230, 390 420, 640 280"
                  stroke={selectedRibbon.hex}
                  strokeWidth={8 + bloomFactor * 8}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>

              {/* Top Tag */}
              <div className="relative z-10 flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.24em]">
                <span className="opacity-80">3D Live Preview · Click to Scatter</span>
                <span className="px-3 py-1 rounded-full bg-black/15 backdrop-blur-md">
                  {selectedSize.stems}
                </span>
              </div>

              {/* Center Layered Cutout Bouquets driven by Bloom Openness Slider + 3D Tilt */}
              <div
                className="relative z-10 my-4 h-[290px] sm:h-[340px] flex items-center justify-center"
                style={{
                  transform: `rotateX(${previewTilt.rx}deg) rotateY(${previewTilt.ry}deg)`,
                  transition: 'transform 0.25s ease-out',
                }}
              >
                {selectedUniverses.map((u, idx) => {
                  const total = selectedUniverses.length;
                  const spread = 0.4 + bloomFactor * 0.9;
                  const angle =
                    total === 1
                      ? 0
                      : total === 2
                      ? (idx === 0 ? -12 : 12) * spread
                      : (idx - 1) * 16 * spread;
                  const shiftX =
                    total === 1
                      ? 0
                      : total === 2
                      ? (idx === 0 ? -28 : 28) * spread
                      : (idx - 1) * 42 * spread;
                  const zIndex = idx === 0 ? 20 : 10 + idx;
                  const scale = (idx === 0 ? 0.9 : 0.8) + bloomFactor * 0.18;

                  return (
                    <img
                      key={u.id}
                      src={u.image}
                      alt={u.title}
                      className="absolute max-h-[280px] sm:max-h-[330px] w-auto object-contain transition-all duration-500 ease-out select-none"
                      style={{
                        transform: `translateX(${shiftX}px) rotate(${angle}deg) scale(${scale})`,
                        zIndex,
                        filter: 'drop-shadow(0 26px 34px rgba(0,0,0,0.34))',
                      }}
                      draggable={false}
                    />
                  );
                })}
              </div>

              {/* Bottom Summary Strip */}
              <div className="relative z-10 pt-4 border-t border-current/15 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.22em] opacity-75 block">
                    {selectedSize.name} · {selectedRibbon.name}
                  </span>
                  <p className="font-serif italic text-xl sm:text-2xl leading-tight mt-0.5">
                    {selectedUniverses.map((u) => u.title).join(' × ')}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-price text-2xl sm:text-3xl font-semibold block">
                    {formattedPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Bloom Openness Slider */}
            <div className="px-6 py-4 rounded-2xl bg-white/80 border border-[#151413]/10 flex items-center gap-4">
              <span className="text-[10px] font-sans uppercase tracking-[0.22em] font-semibold text-[#7A1C33] shrink-0">
                Bloom Stage
              </span>
              <input
                type="range"
                min={10}
                max={100}
                value={bloomOpenness}
                onChange={(e) => setBloomOpenness(Number(e.target.value))}
                className="w-full accent-[#7A1C33] cursor-pointer"
                aria-label="Bloom openness"
              />
              <span className="font-price text-xs font-semibold text-[#151413] w-10 text-right">
                {bloomOpenness}%
              </span>
            </div>
          </div>

          {/* RIGHT: Bespoke Assembly Controls */}
          <div className="lg:col-span-7 space-y-10">
            {/* Step 1: Choose 1–3 Blooms */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-sans uppercase tracking-[0.24em] font-semibold text-[#151413]">
                  01 · Select Flowers (Up to 3)
                </h3>
                <span className="text-xs font-serif italic text-[#4A3B3E]/70">
                  {selectedIds.length} / 3 selected
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {FLORAL_UNIVERSES.map((u) => {
                  const active = selectedIds.includes(u.id);
                  return (
                    <button
                      key={u.id}
                      onClick={() => toggleBloom(u.id)}
                      className={`group relative flex items-center gap-3 p-3 rounded-2xl border text-left transition-all duration-300 ${
                        active
                          ? 'border-[#7A1C33] bg-[#7A1C33]/[0.06] shadow-sm'
                          : 'border-[#151413]/12 bg-white/70 hover:border-[#151413]/30'
                      }`}
                    >
                      <img
                        src={u.image}
                        alt={u.title}
                        className="w-12 h-14 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="min-w-0">
                        <span className="block text-xs font-serif font-semibold text-[#151413] truncate">
                          {u.title}
                        </span>
                        <span className="block text-[10px] font-sans text-[#4A3B3E]/65 truncate">
                          {u.stems[0]}
                        </span>
                      </div>
                      {active && (
                        <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#7A1C33] text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Size (iOS Segmented Control) */}
            <div className="space-y-3">
              <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] font-semibold text-[#151413]/70">
                02 · Choose Size
              </h3>
              <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-black/[0.05]">
                {SIZES.map((size) => {
                  const active = selectedSize.id === size.id;
                  return (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 px-3 rounded-xl text-center transition-all duration-300 active:scale-95 ${
                        active
                          ? 'bg-white text-[#151413] shadow-[0_4px_14px_rgba(0,0,0,0.08)]'
                          : 'text-[#151413]/65 hover:text-[#151413]'
                      }`}
                    >
                      <span className="block font-sans text-xs sm:text-sm font-semibold">
                        {size.name}
                      </span>
                      <span className="block font-price text-[11px] text-[#7A1C33] font-medium mt-0.5">
                        ₹{size.price.toLocaleString('en-IN')}
                      </span>
                      <span className="hidden sm:block text-[10px] text-[#4A3B3E]/60 mt-0.5">
                        {size.stems}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Ribbon */}
            <div className="space-y-4">
              <h3 className="text-xs font-sans uppercase tracking-[0.24em] font-semibold text-[#151413]">
                03 · Choose Ribbon
              </h3>
              <div className="flex flex-wrap gap-3">
                {RIBBONS.map((ribbon) => {
                  const active = selectedRibbon.id === ribbon.id;
                  return (
                    <button
                      key={ribbon.id}
                      onClick={() => setSelectedRibbon(ribbon)}
                      className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border text-xs font-sans transition-all ${
                        active
                          ? 'border-[#151413] bg-[#151413] text-[#FAF7F2]'
                          : 'border-[#151413]/15 bg-white/80 hover:border-[#151413]/40 text-[#151413]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/40 shadow-inner"
                        style={{ backgroundColor: ribbon.hex }}
                      />
                      <span>{ribbon.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Gift Note */}
            <div className="space-y-3">
              <h3 className="text-xs font-sans uppercase tracking-[0.24em] font-semibold text-[#151413]">
                04 · Gift Note (Optional)
              </h3>
              <textarea
                rows={2}
                value={cardNote}
                onChange={(e) => setCardNote(e.target.value)}
                placeholder="Write a personal message for the card..."
                className="w-full px-4 py-3 rounded-2xl bg-white/85 border border-[#151413]/15 focus:border-[#7A1C33] focus:outline-none font-serif italic text-base text-[#151413] placeholder:text-[#4A3B3E]/45 resize-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={handleAddToBag}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#151413] text-[#FAF7F2] hover:bg-[#7A1C33] transition-colors text-xs uppercase tracking-[0.22em] font-sans font-semibold shadow-lg"
              >
                {justAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                <span>
                  {justAdded ? 'Added to Your Bag' : `Add Bouquet · ${formattedPrice}`}
                </span>
              </button>

              <button
                onClick={handleWhatsAppOrder}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full border border-[#151413]/25 hover:border-[#7A1C33] hover:text-[#7A1C33] transition-colors text-xs uppercase tracking-[0.22em] font-sans font-semibold"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Order on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
