import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Radio, ShoppingBag, Sun, Moon } from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { InquiryItem } from '../types';

interface NavbarProps {
  inquiryItems: InquiryItem[];
  onOpenInquiryDrawer: () => void;
  onOpenConsultationModal: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: (e: React.MouseEvent) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  inquiryItems,
  onOpenInquiryDrawer,
  onOpenConsultationModal,
  theme,
  onToggleTheme,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundPlaying, setSoundPlaying] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSound = () => {
    const active = soundEngine.toggle();
    setSoundPlaying(active);
  };

  const isDark = theme === 'dark';

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-500 backdrop-blur-md border-b ${
          isDark
            ? 'bg-[#12080D]/90 border-white/10 text-white'
            : 'bg-[#FAF8F5]/90 border-[#151413]/10 text-[#151413]'
        } ${isScrolled ? 'py-3.5 shadow-md' : 'py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex items-center justify-between">
            
            {/* Left: Clean Navigation Links */}
            <nav className={`hidden lg:flex items-center gap-9 text-xs font-sans tracking-[0.2em] uppercase ${
              isDark ? 'text-white/70' : 'text-[#151413]/70'
            }`}>
              <a
                href="#collection"
                className={`transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] hover:after:w-full after:transition-all font-medium ${
                  isDark ? 'hover:text-white after:bg-[#E8A5B8]' : 'hover:text-[#3D1520] after:bg-[#3D1520]'
                }`}
              >
                Collection
              </a>
              <a
                href="#process"
                className={`transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] hover:after:w-full after:transition-all font-medium ${
                  isDark ? 'hover:text-white after:bg-[#E8A5B8]' : 'hover:text-[#3D1520] after:bg-[#3D1520]'
                }`}
              >
                Process
              </a>
              <a
                href="#about"
                className={`transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] hover:after:w-full after:transition-all font-medium ${
                  isDark ? 'hover:text-white after:bg-[#E8A5B8]' : 'hover:text-[#3D1520] after:bg-[#3D1520]'
                }`}
              >
                About
              </a>
            </nav>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-1.5 ${isDark ? 'text-white' : 'text-[#151413]'}`}
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 stroke-[1.5]" /> : <Menu className="w-5 h-5 stroke-[1.5]" />}
              </button>
            </div>

            {/* Center: Haute Horlogerie / Haute Couture Wordmark */}
            <div className="text-center">
              <a href="#" className="inline-block group">
                <span className={`font-display text-2xl sm:text-3xl tracking-[0.34em] font-normal uppercase transition-opacity group-hover:opacity-85 block ${
                  isDark ? 'text-white' : 'text-[#151413]'
                }`}>
                  VELLOREA
                </span>
                <span className={`text-[8px] font-sans tracking-mega-wide uppercase block font-medium ${
                  isDark ? 'text-[#E8A5B8]' : 'text-[#8C6E45]'
                }`}>
                  Maison Botanique · Paris
                </span>
              </a>
            </div>

            {/* Right: Theme Toggle, Sound Radio & Inquiry Pill */}
            <div className="flex items-center gap-3 sm:gap-4 text-xs font-sans tracking-widest uppercase">
              
              {/* Fluid Theme Toggle Button */}
              <button
                onClick={onToggleTheme}
                className={`flex items-center gap-1.5 text-[10px] tracking-widest uppercase transition-all px-3 py-1.5 rounded-full border shadow-sm ${
                  isDark
                    ? 'bg-white/10 border-white/20 text-[#E8A5B8] hover:bg-white/20 hover:text-white'
                    : 'bg-black/[0.04] border-[#151413]/15 text-[#151413]/80 hover:bg-black/[0.08]'
                }`}
                title={isDark ? 'Switch to Alba (Light Mode)' : 'Switch to Noir (Dark Mode)'}
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#E8A5B8] animate-spin-slow" />
                    <span className="hidden sm:inline font-semibold">Alba</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#8C6E45]" />
                    <span className="hidden sm:inline font-semibold">Noir</span>
                  </>
                )}
              </button>

              {/* Radio Sound Toggle */}
              <button
                onClick={handleToggleSound}
                className={`hidden sm:flex items-center gap-2 text-[10px] tracking-widest uppercase transition-colors px-3 py-1.5 rounded-full border ${
                  isDark
                    ? 'bg-white/5 border-white/10 text-white/70 hover:text-white'
                    : 'bg-black/[0.04] border-[#151413]/10 text-[#151413]/70 hover:text-[#151413]'
                }`}
                title="Toggle Atelier Radio Pad"
              >
                {soundPlaying ? (
                  <>
                    <span className="flex items-center gap-0.5 h-3">
                      <span className={`w-0.5 h-3 animate-pulse ${isDark ? 'bg-[#E8A5B8]' : 'bg-[#BFA175]'}`} />
                      <span className={`w-0.5 h-1.5 animate-pulse delay-75 ${isDark ? 'bg-[#E8A5B8]' : 'bg-[#BFA175]'}`} />
                      <span className={`w-0.5 h-2.5 animate-pulse delay-150 ${isDark ? 'bg-[#E8A5B8]' : 'bg-[#BFA175]'}`} />
                    </span>
                    <span className={`font-semibold ${isDark ? 'text-[#E8A5B8]' : 'text-[#8C6E45]'}`}>Radio On</span>
                  </>
                ) : (
                  <>
                    <Radio className={`w-3.5 h-3.5 ${isDark ? 'text-[#E8A5B8]' : 'text-[#8C6E45]'}`} />
                    <span>Radio</span>
                  </>
                )}
              </button>

              {/* Inquiry Board Pill */}
              <button
                onClick={onOpenInquiryDrawer}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-[11px] tracking-wider uppercase font-medium shadow-md ${
                  isDark
                    ? 'bg-white text-[#12080D] hover:bg-[#FDE2EC]'
                    : 'bg-[#151413] text-[#FBF9F5] hover:bg-[#3D1520]'
                }`}
              >
                <ShoppingBag className={`w-3.5 h-3.5 ${isDark ? 'text-[#3D1520]' : 'text-[#BFA175]'}`} />
                <span>Inquiry</span>
                <span className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
                  isDark ? 'bg-[#3D1520] text-white' : 'bg-[#BFA175] text-[#151413]'
                }`}>
                  {inquiryItems.length}
                </span>
              </button>

            </div>

          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className={`lg:hidden border-b px-8 py-8 space-y-6 animate-fade-in shadow-xl ${
            isDark ? 'bg-[#160B12] border-white/10 text-white' : 'bg-[#FAF8F5] border-[#151413]/10 text-[#151413]'
          }`}>
            <nav className="flex flex-col space-y-4 text-sm uppercase tracking-widest font-sans font-medium">
              <a
                href="#collection"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#E8A5B8] transition-colors border-b border-current/10 pb-2"
              >
                Collection
              </a>
              <a
                href="#process"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#E8A5B8] transition-colors border-b border-current/10 pb-2"
              >
                Process
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#E8A5B8] transition-colors border-b border-current/10 pb-2"
              >
                About
              </a>
            </nav>

            <div className="pt-4 border-t border-current/10 flex flex-col gap-3 text-xs tracking-wider uppercase font-sans">
              <button
                onClick={(e) => {
                  onToggleTheme(e);
                  setMobileMenuOpen(false);
                }}
                className={`py-3 px-4 rounded-full border text-center font-medium flex items-center justify-center gap-2 ${
                  isDark ? 'bg-white/10 border-white/20 text-[#E8A5B8]' : 'bg-black/[0.04] border-[#151413]/10 text-[#151413]'
                }`}
              >
                {isDark ? <Sun className="w-4 h-4 text-[#E8A5B8]" /> : <Moon className="w-4 h-4 text-[#8C6E45]" />}
                <span>Switch to {isDark ? 'Alba (Light Mode)' : 'Noir (Dark Mode)'}</span>
              </button>

              <button
                onClick={() => {
                  onOpenConsultationModal();
                  setMobileMenuOpen(false);
                }}
                className={`py-3 px-4 rounded-full border text-center font-medium ${
                  isDark ? 'border-white/20 text-white' : 'border-[#151413]/20 text-[#151413]'
                }`}
              >
                Private Atelier Booking
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
