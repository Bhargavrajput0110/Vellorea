import React from 'react';

interface StampBadgeProps {
  label: string;
  code?: string;
  variant?: 'brass' | 'burgundy' | 'charcoal';
}

/**
 * Retro UI Vintage Archival Stamp Badge
 * Features brutalist dashed border, monospace stamp text, and analog aged seal aesthetic.
 */
export const StampBadge: React.FC<StampBadgeProps> = ({
  label,
  code = 'AMS-2026',
  variant = 'brass',
}) => {
  const colors = {
    brass: 'border-[#BFA175] text-[#8C6D3F] bg-[#BFA175]/10',
    burgundy: 'border-[#581825] text-[#581825] bg-[#581825]/10',
    charcoal: 'border-[#151413] text-[#151413] bg-[#151413]/5',
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 border border-dashed rounded-sm text-[10px] uppercase font-mono tracking-widest ${colors[variant]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-75" />
      <span>{label}</span>
      {code && (
        <>
          <span className="opacity-40">/</span>
          <span className="opacity-70 font-semibold">{code}</span>
        </>
      )}
    </div>
  );
};

