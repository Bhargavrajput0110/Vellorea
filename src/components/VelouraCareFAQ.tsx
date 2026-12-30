import React from 'react';
import { MotionAccordion } from './unlumen/MotionAccordion';
import { StampBadge } from './retroui/StampBadge';
import { ShimmerButton } from './magicui/ShimmerButton';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface VelouraCareFAQProps {
  onOpenConsultation: () => void;
  onOpenInquiry: () => void;
}

const CARE_ITEMS = [
  {
    id: 'conditioning',
    title: 'How our flowers stay fresh for 10 to 14 days',
    subtitle: 'Our 12-hour cold mineral water conditioning protocol',
    tag: 'Care Protocol',
    content:
      'Unlike ordinary florists who dry-ship stems, every Vellorea bloom is recut underwater at dawn and hydrated in chilled electrolyte mineral water for 12 hours before leaving our salon. When you place them in a cool room and trim stems diagonally every 3 days, they remain vibrant for up to two full weeks.',
  },
  {
    id: 'sourcing',
    title: 'Dawn auction sourcing from private European growers',
    subtitle: 'Direct relationships with Dutch & French family estates',
    tag: 'Terroir & Sourcing',
    content:
      'We accept only the top 2% of harvest lots from Aalsmeer and Sanremo. Our garden roses come from historic French glasshouses, our peonies from dedicated Dutch family growers, and our aromatic herbs from Provence. No bulk warehouse flowers, ever.',
  },
  {
    id: 'visiting',
    title: 'Visiting our offline salon in Paris VIII',
    subtitle: '14 Rue Royale · Private consultations & walk-in stem selection',
    tag: 'Visit Boutique',
    content:
      'Our physical flower shop is open Tuesday through Sunday from 09:00 to 19:30. You are welcome to walk in to select fresh stems from our dawn harvest display, sample our botanical fragrances, or reserve a private table with our master florist for wedding and event consultations.',
  },
  {
    id: 'delivery',
    title: 'Same-day white-glove hand delivery',
    subtitle: 'Temperature-controlled vehicles with stems hydrated in transit',
    tag: 'White Glove Courier',
    content:
      'We never ship flowers in dry cardboard postal parcels. All local bouquets are delivered by our own white-glove couriers in climate-controlled transport, standing upright in water and wrapped in archival paper with your handwritten card.',
  },
];

export const VelouraCareFAQ: React.FC<VelouraCareFAQProps> = ({
  onOpenConsultation,
  onOpenInquiry,
}) => {
  return (
    <section className="py-24 bg-[#FBF9F5] border-b border-[#151413]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#151413]/15 pb-8 mb-12 gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 mb-2">
              <StampBadge label="Vellorea Standards" code="Care & Craft" variant="brass" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#151413] font-normal tracking-wide">
              The Art of Living Flowers
            </h2>
            <p className="font-serif italic text-base text-[#151413]/70 pt-1">
              Everything you need to know about our dawn harvesting, long-lasting flower care, and visiting our Paris salon.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <ShimmerButton onClick={onOpenConsultation} shimmerColor="#BFA175">
              <span className="text-xs uppercase tracking-[0.2em] font-medium font-sans">
                Book Salon Visit
              </span>
            </ShimmerButton>
          </div>
        </div>

        {/* Unlumen UI Physics Motion Accordion */}
        <MotionAccordion items={CARE_ITEMS} className="my-8" />

        {/* Bottom Banner */}
        <div className="mt-14 p-8 rounded-2xl bg-[#151413] text-[#FBF9F5] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[11px] uppercase tracking-widest text-[#BFA175] font-mono">
              Have a special request or celebration?
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-normal text-white">
              Speak directly with our florist concierge on WhatsApp
            </h3>
          </div>

          <button
            onClick={onOpenInquiry}
            className="px-6 py-3.5 rounded-full bg-[#BFA175] hover:bg-[#D8C3A3] text-[#151413] text-xs uppercase tracking-[0.2em] font-medium font-sans flex items-center gap-2 transition-all shrink-0 shadow-lg"
          >
            <span>Start Inquiry</span>
            <ArrowUpRight className="w-4 h-4 text-[#151413]" />
          </button>
        </div>

      </div>
    </section>
  );
};

