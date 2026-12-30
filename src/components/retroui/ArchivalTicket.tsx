import React from 'react';

interface ArchivalTicketProps {
  ticketNumber: string;
  clientName?: string;
  date?: string;
  styleName: string;
  flowerList: string[];
  vessel: string;
  className?: string;
}

export const ArchivalTicket: React.FC<ArchivalTicketProps> = ({
  ticketNumber,
  clientName = 'Private Patron',
  date = 'Upon Request',
  styleName,
  flowerList,
  vessel,
  className = '',
}) => {
  return (
    <div
      className={`relative bg-[#FAF5ED] text-[#151413] rounded-xl border border-[#151413]/20 p-6 sm:p-7 shadow-lg font-serif select-none overflow-hidden ${className}`}
    >
      {/* Top Barcode and Serial */}
      <div className="flex items-center justify-between border-b border-[#151413]/15 pb-4 mb-4">
        <div>
          <span className="text-[9px] uppercase tracking-mega-wide font-sans text-[#7F7972] block">
            Maison Botanique Paris
          </span>
          <span className="font-display text-lg tracking-wider text-[#151413] block font-normal">
            Bespoke Floral Dossier
          </span>
        </div>

        <div className="text-right">
          <span className="font-mono text-xs text-[#BFA175] block font-semibold">
            {ticketNumber}
          </span>
          <span className="text-[9px] font-sans text-[#7F7972] uppercase tracking-widest block">
            Offline Atelier Record
          </span>
        </div>
      </div>

      {/* Ticket Details */}
      <div className="space-y-3 text-xs">
        <div className="flex items-center justify-between border-b border-dashed border-[#151413]/15 pb-2">
          <span className="text-[#7F7972] font-sans uppercase text-[10px] tracking-wider">Patron:</span>
          <span className="font-serif italic font-medium">{clientName}</span>
        </div>

        <div className="flex items-center justify-between border-b border-dashed border-[#151413]/15 pb-2">
          <span className="text-[#7F7972] font-sans uppercase text-[10px] tracking-wider">Style:</span>
          <span className="font-serif font-medium text-[#4A1220]">{styleName}</span>
        </div>

        <div className="flex items-center justify-between border-b border-dashed border-[#151413]/15 pb-2">
          <span className="text-[#7F7972] font-sans uppercase text-[10px] tracking-wider">Target Date:</span>
          <span className="font-serif">{date}</span>
        </div>

        <div className="flex items-center justify-between border-b border-dashed border-[#151413]/15 pb-2">
          <span className="text-[#7F7972] font-sans uppercase text-[10px] tracking-wider">Packaging:</span>
          <span className="font-serif italic text-right max-w-[200px] truncate">{vessel}</span>
        </div>

        <div className="pt-2">
          <span className="text-[#7F7972] font-sans uppercase text-[10px] tracking-wider block mb-1">
            Flowers Included:
          </span>
          <p className="font-serif italic text-[11px] text-[#151413]/85 leading-relaxed">
            {flowerList.join(' · ')}
          </p>
        </div>
      </div>

      {/* Retro Bottom Stamp & Barcode */}
      <div className="mt-6 pt-4 border-t border-[#151413]/15 flex items-center justify-between">
        <div className="flex items-center gap-1.5 h-6">
          {/* Decorative Barcode Lines */}
          {[2, 4, 1, 3, 2, 5, 2, 1, 4, 3, 2, 4, 1, 3, 2, 6, 2, 1, 3, 2].map((w, i) => (
            <span
              key={i}
              className="bg-[#151413]/70 h-full inline-block"
              style={{ width: `${w}px` }}
            />
          ))}
        </div>

        {/* Vintage Wax Seal Monogram */}
        <div className="w-10 h-10 rounded-full bg-[#4A1220] border-2 border-[#BFA175] shadow-md flex items-center justify-center text-center">
          <span className="font-display text-xs text-[#FBF9F5] font-bold">V</span>
        </div>
      </div>
    </div>
  );
};

