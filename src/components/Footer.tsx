import React, { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FooterProps {
  onOpenConsultationModal: () => void;
  onOpenInquiryDrawer: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenConsultationModal,
  onOpenInquiryDrawer,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.9 },
      colors: ['#E8A5B8', '#D88A9E', '#3D1520'],
    });
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#FAF7F2] dark:bg-[#0D0509] text-[#151413] dark:text-white border-t border-[#151413]/10 dark:border-white/10 relative pt-20 pb-12 overflow-hidden transition-colors duration-500">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-[#E8A5B8]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Top VIP Invitation Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#151413]/10 dark:border-white/10 items-center">
          
          <div className="lg:col-span-7 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C6E45] dark:text-[#E8A5B8] font-sans font-semibold block">
              Private Salon Inquiries · Paris VIII
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-normal text-[#151413] dark:text-white tracking-wide">
              Commission a Singular Living Work of Botanical Art
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#666059] dark:text-white/70 font-light max-w-xl leading-relaxed">
              Whether styling an intimate dinner in Paris or commissioning grand botanical sculptures for private residences, our master florists compose each arrangement by hand.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row gap-4 justify-end">
            <button
              onClick={onOpenInquiryDrawer}
              className="py-4 px-8 rounded-full bg-[#151413] dark:bg-white hover:bg-[#3D1520] dark:hover:bg-[#F7D5DF] text-white dark:text-[#151413] text-xs uppercase tracking-[0.2em] font-semibold font-sans transition-all text-center shadow-xl"
            >
              Open Inquiry Dossier
            </button>
            <button
              onClick={onOpenConsultationModal}
              className="py-4 px-8 rounded-full border border-[#151413]/20 dark:border-white/20 hover:border-[#151413] dark:hover:border-white text-[#151413] dark:text-white text-xs uppercase tracking-[0.2em] font-medium font-sans transition-all text-center"
            >
              Book Atelier Visit
            </button>
          </div>

        </div>

        {/* Middle Navigation & Editorial Columns */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 border-b border-[#151413]/10 dark:border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <span className="font-display text-3xl tracking-[0.3em] text-[#151413] dark:text-white block">
              VELLOREA
            </span>
            <span className="text-[10px] font-sans tracking-mega-wide text-[#8C6E45] dark:text-[#E8A5B8] uppercase block font-semibold">
              Maison Botanique · Paris VIII
            </span>
            <p className="font-serif italic text-sm text-[#666059] dark:text-white/60 max-w-sm leading-relaxed">
              « Real living botanical sculptures, cut at dawn from family growers in Sanremo and Aalsmeer. Conditioned in volcanic mineral cures. Composed as fine art. »
            </p>
          </div>

          {/* Quick Links (Strictly the 4 sections) */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#8C6E45] dark:text-[#E8A5B8] font-sans font-semibold">
              The Maison
            </h4>
            <ul className="space-y-2.5 text-xs text-[#666059] dark:text-white/70 font-sans">
              <li>
                <a href="#collection" className="hover:text-[#151413] dark:hover:text-white transition-colors">
                  Haute Collection
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#151413] dark:hover:text-white transition-colors">
                  The 4-Step Process
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#151413] dark:hover:text-white transition-colors">
                  About the Atelier
                </a>
              </li>
              <li>
                <a href="#inquiry" className="hover:text-[#151413] dark:hover:text-white transition-colors">
                  Bespoke Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#8C6E45] dark:text-[#E8A5B8] font-sans font-semibold">
              Atelier Coordinates
            </h4>
            <div className="space-y-3 text-xs text-[#666059] dark:text-white/70 font-sans">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#8C6E45] dark:text-[#E8A5B8] shrink-0 mt-0.5" />
                <span>14 Rue Royale, 75008 Paris, France</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#8C6E45] dark:text-[#E8A5B8] shrink-0" />
                <span>+33 1 42 68 00 00</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#8C6E45] dark:text-[#E8A5B8] shrink-0" />
                <span>concierge@vellorea-paris.com</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#8C6E45] dark:text-[#E8A5B8] font-sans font-semibold">
              Dawn Harvest Gazette
            </h4>
            <p className="text-xs text-[#666059] dark:text-white/60 font-sans leading-relaxed">
              Receive rare harvest announcements and private salon invitations.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="votre.email@paris.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-full bg-white dark:bg-white/5 border border-[#151413]/15 dark:border-white/15 focus:border-[#BFA175] dark:focus:border-[#E8A5B8] focus:outline-none text-xs text-[#151413] dark:text-white placeholder:text-current/30 shadow-sm"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-[#151413] dark:bg-white text-white dark:text-[#12080D] text-[10px] font-semibold uppercase tracking-wider hover:bg-[#3D1520] dark:hover:bg-[#F7D5DF] transition-colors"
                >
                  Join
                </button>
              </div>
              {subscribed && (
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 block">
                  ✓ Merci. You are now inscribed in our harvest gazette.
                </span>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#666059] dark:text-white/40 font-sans">
          <div>
            © 2026 VELLOREA MAISON BOTANIQUE PARIS. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6 mt-4 sm:mt-0">
            <span>PARIS VIII</span>
            <span>SANREMO</span>
            <span>AALSMEER</span>
          </div>
        </div>

      </div>

    </footer>
  );
};
