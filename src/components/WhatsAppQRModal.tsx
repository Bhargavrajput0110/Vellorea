import React from 'react';
import { X, MessageCircle, QrCode, Phone, CheckCircle, ShieldCheck } from 'lucide-react';

interface WhatsAppQRModalProps {
  isOpen: boolean;
  onClose: () => void;
  messageText: string;
}

export const WhatsAppQRModal: React.FC<WhatsAppQRModalProps> = ({
  isOpen,
  onClose,
  messageText,
}) => {
  if (!isOpen) return null;

  const encoded = encodeURIComponent(messageText);
  const waUrl = `https://api.whatsapp.com/send?text=${encoded}`;
  // SVG-based clean QR Code API generator
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(waUrl)}&color=15-14-13&bgcolor=FB-F9-F5`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      <div className="relative w-full max-w-md bg-[#FBF9F5] rounded-3xl border border-[#151413]/15 shadow-2xl p-6 sm:p-8 z-10 my-auto text-center space-y-6 animate-slide-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-black/5 hover:bg-black/10 text-[#151413] transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1 pt-2">
          <span className="text-[10px] tracking-mega-wide uppercase text-[#BFA175] font-sans font-medium block">
            Offline Boutique & Concierge
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#151413]">
            Instant WhatsApp Concierge
          </h3>
          <p className="font-serif italic text-xs text-[#7F7972] max-w-xs mx-auto">
            Scan with your mobile camera to launch your private consultation chat with your custom floral dossier pre-loaded.
          </p>
        </div>

        {/* QR Code Frame */}
        <div className="p-4 rounded-2xl bg-white border border-[#151413]/10 shadow-sm inline-block mx-auto">
          <img
            src={qrUrl}
            alt="Scan to launch WhatsApp Concierge"
            className="w-48 h-48 mx-auto rounded-lg"
          />
        </div>

        {/* Or Click to Open on Web */}
        <div className="space-y-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3.5 rounded-full bg-[#151413] hover:bg-[#2A2826] text-[#FBF9F5] text-xs uppercase tracking-[0.2em] font-sans font-medium flex items-center justify-center gap-2 transition-all shadow-md"
          >
            <MessageCircle className="w-4 h-4 text-[#BFA175]" />
            <span>Open in WhatsApp Web</span>
          </a>

          <div className="flex items-center justify-center gap-4 text-[11px] text-[#7F7972] font-serif pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#BFA175]" />
              Private Direct Line
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3 text-[#BFA175]" />
              +33 1 40 50 60 70
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

