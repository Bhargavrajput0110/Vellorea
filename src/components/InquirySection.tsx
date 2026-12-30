import React, { useState } from 'react';
import { MessageCircle, Calendar, Check, Clock, MapPin } from 'lucide-react';

interface InquirySectionProps {
  onDirectWhatsApp: (message: string) => void;
  onOpenInquiryDrawer: () => void;
  inquiryCount: number;
}

export const InquirySection: React.FC<InquirySectionProps> = ({
  onDirectWhatsApp,
  onOpenInquiryDrawer,
  inquiryCount,
}) => {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [occasion, setOccasion] = useState('Dinner Table Arrangement');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = `Bonjour Vellorea Concierge,\n\nI would like to commission a bespoke floral arrangement:\n- Name: ${fullName}\n- Contact: ${contact}\n- Occasion: ${occasion}\n- Preferred Date: ${date || 'As soon as possible'}\n- Notes: ${notes || 'Standard signature styling'}`;
    onDirectWhatsApp(summary);
    setSubmitted(true);
  };

  return (
    <section id="inquiry" className="py-24 sm:py-32 bg-[#F5EFEB] dark:bg-[#160B12] text-[#151413] dark:text-white border-b border-[#151413]/10 dark:border-white/10 relative overflow-hidden transition-colors duration-500">
      
      {/* Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[600px] bg-[#E8A5B8]/[0.06] blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#151413]/10 dark:border-white/10 pb-8 mb-16 gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#8C6E45] dark:text-[#E8A5B8] font-sans font-semibold block">
              Bespoke Concierge · Commissions
            </span>
            <h2 className="font-display text-4xl sm:text-6xl text-[#151413] dark:text-white font-normal tracking-wide">
              Commission Your Arrangement
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-serif italic text-base sm:text-lg text-[#666059] dark:text-white/70 leading-relaxed font-light">
              « Whether styling an intimate dinner table in Paris VIII or designing a private residence gala, our florists sculpt each commission by hand. »
            </p>
          </div>
        </div>

        {/* 2-Column Form & Concierge Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Inquiry Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white dark:bg-white/[0.03] border border-[#151413]/10 dark:border-white/10 backdrop-blur-xl shadow-xl dark:shadow-2xl space-y-6">
            
            <div className="space-y-2">
              <h3 className="font-display text-2xl text-[#151413] dark:text-white font-normal">
                Bespoke Floral Dossier
              </h3>
              <p className="text-xs text-[#666059] dark:text-white/60 font-sans">
                Complete this dossier to connect directly with our Head Floral Concierge via WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-current/70 font-medium block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Madame de Pompadour"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-white/[0.05] border border-[#151413]/15 dark:border-white/15 focus:border-[#BFA175] dark:focus:border-[#E8A5B8] focus:outline-none text-[#151413] dark:text-white text-xs placeholder:text-current/30"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-current/70 font-medium block">
                    WhatsApp or Email *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98765 43210 or email"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-white/[0.05] border border-[#151413]/15 dark:border-white/15 focus:border-[#BFA175] dark:focus:border-[#E8A5B8] focus:outline-none text-[#151413] dark:text-white text-xs placeholder:text-current/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-current/70 font-medium block">
                    Occasion / Placement
                  </label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-[#1A0E15] border border-[#151413]/15 dark:border-white/15 focus:border-[#BFA175] dark:focus:border-[#E8A5B8] focus:outline-none text-[#151413] dark:text-white text-xs font-medium"
                  >
                    <option value="Dinner Table Arrangement">Dinner Table Centerpiece</option>
                    <option value="Romantic Anniversary">Romantic Anniversary Gift</option>
                    <option value="Private Residence Grand Entrance">Private Residence Grand Entrance</option>
                    <option value="Bespoke Gala / Wedding">Bespoke Gala / Wedding</option>
                    <option value="Corporate / Luxury Boutique">Corporate / Luxury Boutique</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] uppercase tracking-wider text-current/70 font-medium block">
                    Preferred Delivery Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-[#1A0E15] border border-[#151413]/15 dark:border-white/15 focus:border-[#BFA175] dark:focus:border-[#E8A5B8] focus:outline-none text-[#151413] dark:text-white text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] uppercase tracking-wider text-current/70 font-medium block">
                  Color Palette & Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Deep velvet red tones, high fragrance, Sarah Bernhardt peonies..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-white/[0.05] border border-[#151413]/15 dark:border-white/15 focus:border-[#BFA175] dark:focus:border-[#E8A5B8] focus:outline-none text-[#151413] dark:text-white text-xs placeholder:text-current/30"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#151413] dark:bg-white text-white dark:text-[#151413] hover:bg-[#3D1520] dark:hover:bg-[#F7D5DF] transition-all duration-300 font-sans text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shadow-2xl"
              >
                <MessageCircle className="w-4 h-4 text-[#BFA175] dark:text-[#3D1520]" />
                <span>Send via WhatsApp Concierge</span>
              </button>

            </form>

            {submitted && (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Your commission request has been formatted! WhatsApp is opening...</span>
              </div>
            )}

          </div>

          {/* Right Column: Direct Concierge & Atelier Information */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Atelier Visit Card */}
            <div className="p-8 rounded-3xl bg-white dark:bg-white/[0.03] border border-[#151413]/10 dark:border-white/10 backdrop-blur-xl shadow-xl dark:shadow-2xl space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-[#8C6E45] dark:text-[#E8A5B8] font-semibold block font-sans">
                  The Paris Salon
                </span>
                <h4 className="font-display text-2xl text-[#151413] dark:text-white font-normal">
                  Private Consultations
                </h4>
                <p className="text-xs text-[#666059] dark:text-white/70 font-sans leading-relaxed">
                  Visit our private salon on Rue Royale for sensory scent profiling, vase pairing, and bespoke event styling.
                </p>
              </div>

              <div className="space-y-3 font-sans text-xs text-current/80 border-t border-[#151413]/10 dark:border-white/10 pt-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8C6E45] dark:text-[#E8A5B8] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-current font-semibold">14 Rue Royale, 75008 Paris</strong>
                    <span className="text-current/50 text-[11px]">Between Place de la Concorde & Madeleine</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8C6E45] dark:text-[#E8A5B8] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-current font-semibold">Boutique Hours: 09:00 — 19:30</strong>
                    <span className="text-current/50 text-[11px]">Same-day courier dispatch active until 18:00</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onDirectWhatsApp('Bonjour Vellorea Concierge, I would like to schedule a private atelier consultation at 14 Rue Royale.')}
                  className="w-full py-3.5 px-4 rounded-xl border border-[#151413]/25 dark:border-white/25 hover:border-current text-current text-xs uppercase tracking-wider font-sans font-semibold hover:bg-current/5 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#8C6E45] dark:text-[#E8A5B8]" />
                  <span>Book Private Consultation</span>
                </button>
              </div>
            </div>

            {/* Quick Moodboard Inquiries Card */}
            {inquiryCount > 0 && (
              <div className="p-6 rounded-2xl bg-[#E8A5B8]/10 border border-[#E8A5B8]/30 flex items-center justify-between">
                <div>
                  <span className="font-display text-lg text-current font-normal block">
                    You have {inquiryCount} pinned {inquiryCount === 1 ? 'creation' : 'creations'}
                  </span>
                  <span className="text-xs text-current/60">
                    Review your moodboard before submitting.
                  </span>
                </div>
                <button
                  onClick={onOpenInquiryDrawer}
                  className="px-4 py-2 rounded-xl bg-[#151413] dark:bg-white text-white dark:text-[#151413] text-xs font-sans uppercase tracking-wider font-semibold hover:bg-[#3D1520] dark:hover:bg-[#F7D5DF] transition-colors"
                >
                  Open Dossier
                </button>
              </div>
            )}

          </div>

        </div>

      </div>

    </section>
  );
};
