import React, { useState } from 'react';
import { X, Trash2, Send, MessageCircle, Copy, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { InquiryItem } from '../types';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  inquiryItems: InquiryItem[];
  onRemoveItem: (id: string) => void;
  onClearItems: () => void;
  onDirectWhatsApp: (text: string) => void;
}

export const InquiryDrawer: React.FC<InquiryDrawerProps> = ({
  isOpen,
  onClose,
  inquiryItems,
  onRemoveItem,
  onClearItems,
  onDirectWhatsApp,
}) => {
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [cardMessage, setCardMessage] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const inquiryReference = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;

  const buildSummaryText = () => {
    const itemsList = inquiryItems.length > 0
      ? inquiryItems.map((item, i) => `${i + 1}. ${item.design.title} (${item.design.frenchTitle}) - ${item.design.priceEstimate}`).join('\n')
      : 'Bespoke custom consultation';

    return `*VELLOREA · MAISON BOTANIQUE PARIS*
*Bespoke Concierge Floral Inquiry*
----------------------------------------
Dossier Ref: ${inquiryReference}
Client Name: ${clientName || 'Private Patron'}
WhatsApp/Phone: ${clientPhone || 'Not provided'}
Required Delivery / Event Date: ${deliveryDate || 'To be scheduled with concierge'}
Venue / Address: ${deliveryAddress || 'Offline Salon Pickup / Consultation'}

*Requested Floral Sculptures:*
${itemsList}

*Calligraphy Card Note:*
"${cardMessage || 'No card message specified'}"
----------------------------------------
_Dispatched via Vellorea Concierge Portal_`;
  };

  const handleWhatsAppDispatch = () => {
    const text = buildSummaryText();
    onDirectWhatsApp(text);
  };

  const handleCopySummary = () => {
    const text = buildSummaryText();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#160B12]/95 backdrop-blur-2xl border-l border-white/15 shadow-[0_0_80px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-hidden text-white">
          
          {/* Drawer Header */}
          <div className="p-6 bg-[#0D0509] text-white border-b border-white/10 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#E8A5B8] font-sans font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#E8A5B8]" />
                VIP Concierge Dossier
              </span>
              <h3 className="font-display text-2xl font-normal text-white mt-0.5">
                Inquiry Moodboard ({inquiryItems.length})
              </h3>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white hover:text-[#12080D] transition-colors"
              aria-label="Close Drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            
            {/* Pinned Items List */}
            {inquiryItems.length > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span className="uppercase tracking-widest font-sans font-semibold text-[10px] text-[#E8A5B8]">
                    Collected Designs
                  </span>
                  <button
                    onClick={onClearItems}
                    className="text-[10px] text-rose-400 hover:text-rose-300 underline font-sans"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-3">
                  {inquiryItems.map((item) => (
                    <div
                      key={item.design.id}
                      className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 shadow-sm flex items-center gap-3 relative hover:border-white/20 transition-all"
                    >
                      <img
                        src={item.design.image}
                        alt={item.design.title}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/10"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="block text-[10px] font-serif italic text-[#E8A5B8] truncate">
                          {item.design.frenchTitle}
                        </span>
                        <h4 className="font-display text-base text-white font-normal truncate">
                          {item.design.title}
                        </h4>
                        <span className="text-xs font-price text-[#E8A5B8] block mt-0.5">
                          {item.design.priceEstimate}
                        </span>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.design.id)}
                        className="p-2 text-white/40 hover:text-rose-400 transition-colors"
                        title="Remove from board"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center space-y-2">
                <Sparkles className="w-6 h-6 text-[#E8A5B8] mx-auto" />
                <h4 className="font-display text-lg text-white font-normal">
                  Your Inquiry Board is Empty
                </h4>
                <p className="text-xs text-white/50 font-light leading-relaxed font-sans">
                  Pin designs from the Lookbook to curate your custom floral dossier.
                </p>
              </div>
            )}

            {/* Client Inquiry Details Form */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <span className="text-[10px] uppercase tracking-widest text-[#E8A5B8] font-sans font-semibold block">
                Patron Details & Delivery
              </span>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-white/70 mb-1 font-sans">
                  Your Name / Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Meera Sharma / Kabir Singhania"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white placeholder:text-white/30 font-sans focus:outline-none focus:border-[#E8A5B8]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-white/70 mb-1 font-sans">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white placeholder:text-white/30 font-sans focus:outline-none focus:border-[#E8A5B8]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-white/70 mb-1 font-sans">
                  Date Needed
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white placeholder:text-white/30 font-sans focus:outline-none focus:border-[#E8A5B8]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-white/70 mb-1 font-sans">
                  Delivery Venue / Residence Address
                </label>
                <input
                  type="text"
                  placeholder="Street, Penthouse, Hotel or Residence"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white placeholder:text-white/30 font-sans focus:outline-none focus:border-[#E8A5B8]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-white/70 mb-1 font-sans">
                  Hand-Torn Calligraphy Note (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Words to be hand-penned in gold ink on cotton paper..."
                  value={cardMessage}
                  onChange={(e) => setCardMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white placeholder:text-white/30 font-sans focus:outline-none focus:border-[#E8A5B8] resize-none"
                />
              </div>
            </div>

            {/* Offline Assurance Pill */}
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-[11px] text-white/60 space-y-1">
              <div className="flex items-center gap-1.5 text-white font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Commitment Inquiry</span>
              </div>
              <p className="font-light text-white/50 text-[10px] leading-relaxed">
                Our master floral team checks stem cold-chain availability and returns a tailored proposal with delivery options in INR.
              </p>
            </div>

          </div>

          {/* Drawer Footer Actions */}
          <div className="p-6 bg-[#0D0509] border-t border-white/10 space-y-3">
            <button
              onClick={handleWhatsAppDispatch}
              className="w-full py-3.5 rounded-full bg-white hover:bg-[#FDE2EC] text-[#12080D] text-xs uppercase tracking-[0.2em] font-semibold font-sans flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(255,255,255,0.25)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 text-[#12080D]" />
              <span>Send to WhatsApp Concierge</span>
            </button>

            <button
              onClick={handleCopySummary}
              className="w-full py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs text-white/80 font-sans tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Dossier Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#E8A5B8]" />
                  <span>Copy Full Inquiry Dossier</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
