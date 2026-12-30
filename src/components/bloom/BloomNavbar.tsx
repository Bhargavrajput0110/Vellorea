import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { InquiryItem } from '../../types';

interface BloomNavbarProps {
  inquiryItems: InquiryItem[];
  onOpenInquiryDrawer: () => void;
  isDarkSurface: boolean;
}

export const BloomNavbar: React.FC<BloomNavbarProps> = ({
  inquiryItems,
  onOpenInquiryDrawer,
  isDarkSurface,
}) => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-[max(0.75rem,env(safe-area-inset-top))] pointer-events-none"
    >
      <div
        className={`pointer-events-auto max-w-4xl mx-auto h-13 sm:h-14 px-4 sm:px-6 rounded-full flex items-center justify-between transition-all duration-500 backdrop-blur-2xl backdrop-saturate-150 ${
          isDarkSurface
            ? 'bg-black/28 border border-white/15 text-[#FAF7F2] shadow-[0_8px_32px_rgba(0,0,0,0.28)]'
            : 'bg-white/72 border border-black/[0.08] text-[#151413] shadow-[0_8px_32px_rgba(21,20,19,0.06)]'
        }`}
      >
        {/* Left: Clean Lowercase Serif Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-xl sm:text-[23px] font-medium tracking-tight leading-none flex items-baseline active:scale-95 transition-transform"
        >
          <span>vellorea</span>
          <span
            className={`transition-colors duration-500 ${
              isDarkSurface ? 'text-[#F9C6D0]' : 'text-[#7A1C33]'
            }`}
          >
            .
          </span>
        </a>

        {/* Center: Simple, Clean Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-sans font-medium tracking-[-0.01em]">
          <button
            onClick={() => scrollTo('#universes')}
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            Flowers
          </button>
          <button
            onClick={() => scrollTo('#build-bouquet')}
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            Build
          </button>
          <button
            onClick={() => scrollTo('#collection')}
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            Shop
          </button>
          <button
            onClick={() => scrollTo('#inquiry')}
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            Contact
          </button>
        </nav>

        {/* Right: Tactile iOS Bag Pill */}
        <button
          onClick={onOpenInquiryDrawer}
          aria-label="Open Inquiry Bag"
          className={`flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-full text-[12px] font-sans font-medium transition-all duration-300 active:scale-95 ${
            isDarkSurface
              ? 'bg-white/14 hover:bg-white/22 text-white'
              : 'bg-black/[0.06] hover:bg-black/[0.1] text-[#151413]'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Bag</span>
          <span
            className={`font-price text-[11px] font-semibold min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center transition-colors duration-300 ${
              isDarkSurface
                ? 'bg-white text-[#151413]'
                : 'bg-[#151413] text-[#FAF7F2]'
            }`}
          >
            {inquiryItems.length}
          </span>
        </button>
      </div>
    </header>
  );
};
