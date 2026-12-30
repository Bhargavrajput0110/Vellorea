import React, { useState } from 'react';
import { Wind, Palette, Box, MessageCircle, Copy, Check, Music2 } from 'lucide-react';
import { ATELIER_MOODS, AtelierMood } from '../data/sommelier';
import { ArchivalTicket } from './retroui/ArchivalTicket';
import { ShimmerButton } from './magicui/ShimmerButton';
import confetti from 'canvas-confetti';

interface FloralSommelierStudioProps {
  onDirectWhatsApp: (text: string) => void;
}

export const FloralSommelierStudio: React.FC<FloralSommelierStudioProps> = ({
  onDirectWhatsApp,
}) => {
  const [selectedMood, setSelectedMood] = useState<AtelierMood>(ATELIER_MOODS[0]);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [occasionInput, setOccasionInput] = useState('Home / Living Room');
  const [dateInput, setDateInput] = useState('');

  const ticketCode = `VEL-${selectedMood.id.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const handleCopyTicket = () => {
    const summary = `
[VELLOREA FLOWER SHOP - CUSTOM INQUIRY]
Inquiry Ref: ${ticketCode}
Style: ${selectedMood.name} (${selectedMood.frenchTitle})
Colors: ${selectedMood.paletteColors.map((c) => c.name).join(', ')}
Key Flowers: ${selectedMood.keyStems.join(', ')}
Scent: ${selectedMood.scentNotes.heart} & ${selectedMood.scentNotes.base}
Occasion: ${occasionInput}
Date: ${dateInput || 'Flexible / Private Consultation'}
Vase or Box: ${selectedMood.recommendedVessel}
`.trim();

    navigator.clipboard.writeText(summary);
    setCopiedTicket(true);
    setTimeout(() => setCopiedTicket(false), 3000);
  };

  const handleSendToWhatsApp = () => {
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#BFA175', '#D8C3A3', '#3D1520'],
    });

    const message = `Hello Vellorea Flower Shop, I would like to inquire about a custom arrangement in the "${selectedMood.name}" style (${selectedMood.frenchTitle}).\n\nReference: ${ticketCode}\nFor: ${occasionInput}\nDate Needed: ${dateInput || 'Flexible'}\nPreferred Vase/Box: ${selectedMood.recommendedVessel}\n\nCould we arrange this?`;

    onDirectWhatsApp(message);
  };

  return (
    <section id="custom-bouquet" className="py-24 bg-[#151413] text-[#FBF9F5] relative overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/15 pb-8 mb-14 gap-6">
          <div className="space-y-2">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#BFA175] font-sans font-medium block">
              Colors & Fragrance
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white font-normal tracking-wide">
              Choose Your Flower Style
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="font-serif italic text-base text-white/70 leading-relaxed">
              Every home and occasion has its own mood. Choose your favorite color palette and flower scent below.
            </p>
          </div>
        </div>

        {/* Mood Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-12">
          {ATELIER_MOODS.map((mood) => {
            const isSelected = selectedMood.id === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => setSelectedMood(mood)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-[#22201E] border-[#BFA175] shadow-lg'
                    : 'bg-[#1C1A19]/80 border-white/10 hover:border-white/30'
                }`}
              >
                <div className="aspect-[4/3] rounded-lg overflow-hidden mb-3 relative">
                  <img
                    src={mood.heroImage}
                    alt={mood.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="absolute bottom-2 left-2 flex gap-1">
                    {mood.paletteColors.map((c, i) => (
                      <span
                        key={i}
                        className="w-2 h-2 rounded-full border border-black/20"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                <span className="block text-[9px] font-serif italic text-[#BFA175] uppercase tracking-wider">
                  {mood.frenchTitle}
                </span>
                <span className="font-display text-base text-white block truncate">
                  {mood.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Mood Display */}
        <div className="bg-[#1C1A19] rounded-2xl border border-white/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: Card Photo */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/15 shadow-2xl">
              <img
                src={selectedMood.heroImage}
                alt={selectedMood.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 space-y-1">
                <span className="text-[11px] font-serif italic text-[#BFA175]">
                  {selectedMood.frenchTitle}
                </span>
                <h3 className="font-display text-3xl font-normal text-white">
                  {selectedMood.name}
                </h3>
                <p className="text-xs text-white/70 font-light font-sans">
                  {selectedMood.tagline}
                </p>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3 text-xs text-[#D8C3A3]">
              <Music2 className="w-4 h-4 text-[#BFA175] shrink-0" />
              <span className="font-serif italic">{selectedMood.soundscapeVibe}</span>
            </div>

            {/* Retro UI Archival Tear-Off Ticket */}
            <div className="mt-6">
              <ArchivalTicket
                ticketNumber={ticketCode}
                clientName="Private Guest"
                date={dateInput || 'Upon Request'}
                styleName={selectedMood.name}
                flowerList={selectedMood.keyStems}
                vessel={selectedMood.recommendedVessel}
              />
            </div>
          </div>

          {/* Right: Colors, Scent & Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Color Swatches */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#BFA175] font-sans flex items-center gap-1.5 font-medium">
                <Palette className="w-3.5 h-3.5" />
                Color Palette
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedMood.paletteColors.map((col, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#151413] border border-white/10 flex items-center gap-2.5"
                  >
                    <span
                      className="w-4 h-4 rounded-full shrink-0 border border-white/20"
                      style={{ backgroundColor: col.hex }}
                    />
                    <div className="truncate">
                      <span className="font-serif text-xs text-white block truncate">
                        {col.name}
                      </span>
                      <span className="font-mono text-[10px] text-[#BFA175]">
                        {col.hex}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scent Details */}
            <div className="p-4 rounded-xl bg-[#151413] border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-[#BFA175]">
                <Wind className="w-3.5 h-3.5" />
                <span className="text-xs uppercase tracking-[0.2em] font-sans font-medium">
                  Natural Flower Fragrance
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1 border-t border-white/10">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#BFA175] block font-sans">
                    Fresh Notes
                  </span>
                  <p className="font-serif text-xs text-white mt-0.5">
                    {selectedMood.scentNotes.top}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#BFA175] block font-sans">
                    Flower Heart
                  </span>
                  <p className="font-serif text-xs text-white mt-0.5">
                    {selectedMood.scentNotes.heart}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#BFA175] block font-sans">
                    Warm Base
                  </span>
                  <p className="font-serif text-xs text-white mt-0.5">
                    {selectedMood.scentNotes.base}
                  </p>
                </div>
              </div>
            </div>

            {/* Key Flowers & Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#151413] border border-white/10">
                <span className="text-[9px] uppercase tracking-widest text-[#BFA175] block mb-2 font-medium">
                  Main Flowers Used
                </span>
                <ul className="space-y-1 font-serif text-white/80">
                  {selectedMood.keyStems.map((stem, i) => (
                    <li key={i}>• {stem}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#151413] border border-white/10 flex flex-col justify-between">
                <div>
                  <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#BFA175] font-medium mb-1">
                    <Box className="w-3 h-3" />
                    Recommended Vase or Box
                  </span>
                  <p className="font-serif text-xs text-white mt-1">
                    {selectedMood.recommendedVessel}
                  </p>
                </div>
                <span className="text-[11px] font-serif text-[#D8C3A3] pt-2 border-t border-white/10">
                  {selectedMood.tierRange}
                </span>
              </div>
            </div>

            {/* Inputs & Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-[#BFA175] mb-1 font-sans">
                  Where is this for?
                </label>
                <input
                  type="text"
                  value={occasionInput}
                  onChange={(e) => setOccasionInput(e.target.value)}
                  placeholder="e.g. Living room, Anniversary, Gift"
                  className="w-full px-3 py-2 rounded-lg bg-[#151413] border border-white/20 text-xs text-white font-serif focus:outline-none focus:border-[#BFA175]"
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider text-[#BFA175] mb-1 font-sans">
                  Date Needed (Optional)
                </label>
                <input
                  type="date"
                  value={dateInput}
                  onChange={(e) => setDateInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#151413] border border-white/20 text-xs text-white font-serif focus:outline-none focus:border-[#BFA175]"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <ShimmerButton
                onClick={handleSendToWhatsApp}
                className="flex-1"
                shimmerColor="#BFA175"
              >
                <MessageCircle className="w-4 h-4 text-[#BFA175]" />
                <span>Send to WhatsApp</span>
              </ShimmerButton>

              <button
                onClick={handleCopyTicket}
                className="py-3.5 px-5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-all font-sans"
              >
                {copiedTicket ? (
                  <>
                    <Check className="w-4 h-4 text-[#BFA175]" />
                    <span className="text-[#BFA175]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#BFA175]" />
                    <span>Copy Details</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
