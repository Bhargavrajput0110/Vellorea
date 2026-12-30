import React, { useState, useEffect } from 'react';
import { Home, Flower2, Sparkles, Compass, MessageCircle, BookmarkCheck, Sun, Moon } from 'lucide-react';

interface FloatingDockProps {
  inquiryCount: number;
  onOpenInquiry: () => void;
  onOpenWhatsApp: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: (e: React.MouseEvent) => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  inquiryCount,
  onOpenInquiry,
  onOpenWhatsApp,
  theme,
  onToggleTheme,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Only appear once user has scrolled past the hero section
      setIsVisible(window.scrollY > 380);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDark = theme === 'dark';

  const items = [
    { label: 'Top', icon: Home, href: '#' },
    { label: 'Collection', icon: Flower2, href: '#collection' },
    { label: 'Process', icon: Sparkles, href: '#process' },
    { label: 'About', icon: Compass, href: '#about' },
  ];

  return (
    <nav
      aria-label="Quick actions"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:block select-none transition-all duration-300 will-change-transform ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className={`flex items-center gap-2 px-3 py-2 rounded-full backdrop-blur-xl border shadow-2xl transition-colors duration-500 ${
        isDark
          ? 'bg-[#151413]/90 border-white/15 text-white'
          : 'bg-white/95 border-[#151413]/15 text-[#151413]'
      }`}>
        
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`relative p-2.5 rounded-full transition-all duration-200 flex items-center justify-center group ${
                isDark
                  ? 'text-white/70 hover:text-white hover:bg-white/10'
                  : 'text-[#151413]/70 hover:text-[#151413] hover:bg-black/5'
              }`}
              aria-label={item.label}
            >
              <Icon className="w-4 h-4 transition-transform group-hover:scale-125" />
              
              {/* Tooltip */}
              <span className={`absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-[10px] font-sans tracking-wider uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border pointer-events-none shadow-lg ${
                isDark
                  ? 'bg-[#151413] text-white border-white/15'
                  : 'bg-white text-[#151413] border-[#151413]/15'
              }`}>
                {item.label}
              </span>
            </a>
          );
        })}

        <span className={`w-[1px] h-4 mx-1 ${isDark ? 'bg-white/20' : 'bg-black/15'}`} />

        {/* Theme Toggle Button */}
        <button
          onClick={onToggleTheme}
          className={`relative p-2.5 rounded-full transition-all duration-200 flex items-center justify-center group ${
            isDark
              ? 'text-white/70 hover:text-[#E8A5B8] hover:bg-white/10'
              : 'text-[#151413]/70 hover:text-[#8C6E45] hover:bg-black/5'
          }`}
          title={isDark ? 'Switch to Alba (Light Mode)' : 'Switch to Noir (Dark Mode)'}
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-[#E8A5B8] transition-transform group-hover:rotate-45" />
          ) : (
            <Moon className="w-4 h-4 text-[#8C6E45] transition-transform group-hover:-rotate-12" />
          )}
          <span className={`absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-[10px] font-sans tracking-wider uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border pointer-events-none shadow-lg ${
            isDark
              ? 'bg-[#151413] text-white border-white/15'
              : 'bg-white text-[#151413] border-[#151413]/15'
          }`}>
            {isDark ? 'Alba Mode' : 'Noir Mode'}
          </span>
        </button>

        {/* WhatsApp Direct */}
        <button
          onClick={onOpenWhatsApp}
          className={`relative p-2.5 rounded-full transition-all duration-200 flex items-center justify-center group ${
            isDark
              ? 'text-white/70 hover:text-[#E8A5B8] hover:bg-white/10'
              : 'text-[#151413]/70 hover:text-[#8C6E45] hover:bg-black/5'
          }`}
          title="WhatsApp Concierge"
        >
          <MessageCircle className={`w-4 h-4 transition-transform group-hover:scale-125 ${
            isDark ? 'text-[#E8A5B8]' : 'text-[#8C6E45]'
          }`} />
          <span className={`absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-[10px] font-sans tracking-wider uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border pointer-events-none shadow-lg ${
            isDark
              ? 'bg-[#151413] text-white border-white/15'
              : 'bg-white text-[#151413] border-[#151413]/15'
          }`}>
            WhatsApp
          </span>
        </button>

        {/* Inquiry Pill */}
        <button
          onClick={onOpenInquiry}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold transition-colors ${
            isDark
              ? 'bg-white text-[#12080D] hover:bg-[#FDE2EC]'
              : 'bg-[#151413] text-[#FAF7F2] hover:bg-[#3D1520]'
          }`}
        >
          <BookmarkCheck className="w-3.5 h-3.5" />
          <span className="uppercase text-[10px] tracking-wider font-sans">Inquiry</span>
          {inquiryCount > 0 && (
            <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-mono ${
              isDark ? 'bg-[#3D1520] text-white' : 'bg-[#BFA175] text-[#151413]'
            }`}>
              {inquiryCount}
            </span>
          )}
        </button>

      </div>
    </nav>
  );
};
