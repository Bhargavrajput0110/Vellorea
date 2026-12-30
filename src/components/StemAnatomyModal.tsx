import React from 'react';
import { X, MapPin, Droplets, Wind, BookmarkPlus, MessageCircle, Ruler, Box, Sparkles } from 'lucide-react';
import { FlowerDesign } from '../types';

interface StemAnatomyModalProps {
  flower: FlowerDesign | null;
  onClose: () => void;
  onAddToInquiry: (flower: FlowerDesign) => void;
  onDirectInquiry: (flower: FlowerDesign) => void;
}

export const StemAnatomyModal: React.FC<StemAnatomyModalProps> = ({
  flower,
  onClose,
  onAddToInquiry,
  onDirectInquiry,
}) => {
  if (!flower) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-5xl bg-[#160B12]/95 backdrop-blur-2xl rounded-3xl border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden z-10 my-auto animate-slide-up text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#12080D] flex items-center justify-center border border-white/20 shadow-lg transition-all"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
          
          {/* Left: High-Res Editorial Photography */}
          <div className="lg:col-span-5 relative bg-[#0D0509] min-h-[360px] lg:min-h-full overflow-hidden flex flex-col justify-between p-7 sm:p-8">
            <img
              src={flower.image}
              alt={flower.title}
              className="absolute inset-0 w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0509]/95 via-transparent to-black/40" />

            {/* Top Tier Tag */}
            <div className="relative z-10 flex items-center justify-between text-xs text-white">
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[#E8A5B8] text-[10px] uppercase tracking-widest font-sans font-semibold">
                {flower.tier}
              </span>
            </div>

            {/* Bottom Meta */}
            <div className="relative z-10 space-y-1.5 text-white">
              <span className="text-[11px] font-serif italic text-[#E8A5B8] tracking-wider block">
                {flower.frenchTitle}
              </span>
              <h3 className="font-display text-3xl font-normal text-white tracking-wide">
                {flower.title}
              </h3>
              <p className="text-xs text-white/70 font-light font-sans line-clamp-2">
                {flower.tagline}
              </p>
            </div>
          </div>

          {/* Right: Stem Anatomy & Scent Breakdown */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6 overflow-y-auto max-h-[85vh]">
            
            {/* Header / Origin strip */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#E8A5B8] font-sans font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  Anatomy of an Arrangement
                </span>
                <p className="font-serif italic text-xs text-white/50 mt-0.5">
                  Living recipe, auction terroir & hydration schedule
                </p>
              </div>
              <div className="text-right">
                <span className="text-sm font-price text-white font-medium block">
                  {flower.priceEstimate}
                </span>
              </div>
            </div>

            {/* Stem Recipe List */}
            <div className="space-y-3">
              <h4 className="text-xs font-sans uppercase tracking-[0.2em] text-[#E8A5B8] font-semibold">
                Living Stem Recipe ({flower.stems.reduce((acc, s) => acc + s.count, 0)} Total Stems)
              </h4>

              <div className="space-y-2">
                {flower.stems.map((stem, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between text-xs hover:border-white/25 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0"
                        style={{ backgroundColor: stem.colorHex }}
                      />
                      <div>
                        <span className="font-serif font-medium text-white text-[13px] block">
                          {stem.stemName}
                        </span>
                        <div className="flex items-center gap-2 text-[10px] text-white/50 font-sans">
                          <span>{stem.variety}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5 text-[#E8A5B8]" />
                            {stem.origin}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-serif text-sm font-medium text-white">
                        {stem.count} stems
                      </span>
                      <div className="flex items-center gap-1 text-[10px] text-white/40">
                        <Droplets className="w-2.5 h-2.5 text-[#E8A5B8]" />
                        <span>{stem.conditionHours}h cold-cure</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scent Pyramid Profile */}
            <div className="p-4.5 rounded-2xl bg-white/[0.03] border border-white/10 text-white space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#E8A5B8]">
                  <Wind className="w-3.5 h-3.5" />
                  <span className="text-xs uppercase tracking-[0.2em] font-sans font-semibold">
                    Botanical Olfactory Pyramid
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-white/60 font-sans">
                  {flower.scentProfile.intensity}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs pt-2 border-t border-white/10">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#E8A5B8] block font-sans font-medium">
                    Top
                  </span>
                  <p className="font-serif text-[11px] text-white/80 mt-0.5">
                    {flower.scentProfile.top.join(' · ')}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#E8A5B8] block font-sans font-medium">
                    Heart
                  </span>
                  <p className="font-serif text-[11px] text-white/80 mt-0.5">
                    {flower.scentProfile.heart.join(' · ')}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#E8A5B8] block font-sans font-medium">
                    Base
                  </span>
                  <p className="font-serif text-[11px] text-white/80 mt-0.5">
                    {flower.scentProfile.base.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Vessel Specs */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#E8A5B8] font-sans font-medium mb-1">
                  <Box className="w-3 h-3" />
                  Vessel
                </span>
                <p className="font-serif text-white/80 text-[12px]">
                  {flower.vessel}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#E8A5B8] font-sans font-medium mb-1">
                  <Ruler className="w-3 h-3" />
                  Dimensions
                </span>
                <p className="font-serif text-white/80 text-[12px]">
                  {flower.dimensions.height} H × {flower.dimensions.width} W
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-white/10">
              <button
                onClick={() => {
                  onAddToInquiry(flower);
                  onClose();
                }}
                className="flex-1 py-3 px-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs uppercase tracking-[0.18em] font-sans font-semibold flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <BookmarkPlus className="w-4 h-4 text-[#E8A5B8]" />
                <span>Save to Inquiry Dossier</span>
              </button>

              <button
                onClick={() => {
                  onDirectInquiry(flower);
                  onClose();
                }}
                className="flex-1 py-3 px-4 rounded-full bg-white hover:bg-[#FDE2EC] text-[#12080D] text-xs uppercase tracking-[0.18em] font-sans font-bold flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(255,255,255,0.25)]"
              >
                <MessageCircle className="w-4 h-4 text-[#12080D]" />
                <span>Inquire for This Design</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
