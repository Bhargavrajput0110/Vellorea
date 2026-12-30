import React, { useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { BloomNavbar } from './components/bloom/BloomNavbar';
import { BloomPreloader } from './components/bloom/BloomPreloader';
import { UnifiedBloomExperience } from './components/bloom/UnifiedBloomExperience';
import { InteractiveBouquetBuilder } from './components/bloom/InteractiveBouquetBuilder';
import { CollectionLookbook } from './components/CollectionLookbook';
import { InquirySection } from './components/InquirySection';
import { StemAnatomyModal } from './components/StemAnatomyModal';
import { InquiryDrawer } from './components/InquiryDrawer';
import { ConsultationModal } from './components/ConsultationModal';
import { WhatsAppQRModal } from './components/WhatsAppQRModal';
import { Footer } from './components/Footer';
import { FLOWER_COLLECTIONS } from './data/flowers';
import { FloralUniverse } from './data/universes';
import { FlowerDesign, InquiryItem } from './types';
import confetti from 'canvas-confetti';

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [isNavDarkSurface, setIsNavDarkSurface] = useState(false);
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>([]);
  const [activeModalFlower, setActiveModalFlower] = useState<FlowerDesign | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [whatsAppModalMessage, setWhatsAppModalMessage] = useState('');

  // Ensure crisp warm-ivory editorial base for supporting sections
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  // Initialize Lenis buttery smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  const handleActiveUniverseChange = useCallback((_universe: FloralUniverse, isDark: boolean) => {
    setIsNavDarkSurface(isDark);
  }, []);

  const handleScrollToBuilder = () => {
    const el = document.getElementById('build-bouquet');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Pin a flower to the inquiry bag
  const handleAddToInquiry = (flower: FlowerDesign) => {
    if (!inquiryItems.some((item) => item.design.id === flower.id)) {
      setInquiryItems((prev) => [...prev, { design: flower, scale: 'Signature' }]);
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.9 },
        colors: ['#7A1C33', '#E8A5B8', '#C8962E'],
      });
    }
  };

  const handleRemoveFromInquiry = (id: string) => {
    setInquiryItems((prev) => prev.filter((item) => item.design.id !== id));
  };

  const handleClearInquiry = () => {
    setInquiryItems([]);
  };

  const handleDirectWhatsApp = (text: string) => {
    setWhatsAppModalMessage(text);
    setIsWhatsAppModalOpen(true);
  };

  const handleDirectFlowerInquiry = (flower: FlowerDesign) => {
    handleAddToInquiry(flower);
    setIsDrawerOpen(true);
  };

  return (
    <div className="min-h-screen font-sans relative bg-[#FAF7F2] text-[#151413] selection:bg-[#7A1C33]/20 selection:text-[#151413]">
      {/* Blooming Botanical Preloader */}
      {showPreloader && <BloomPreloader onComplete={() => setShowPreloader(false)} />}

      {/* Minimal Adaptive Top Navigation */}
      <BloomNavbar
        inquiryItems={inquiryItems}
        onOpenInquiryDrawer={() => setIsDrawerOpen(true)}
        isDarkSurface={isNavDarkSurface}
      />

      <main>
        {/* 1 & 2. Unified Opening Hero -> 6 Living Floral Universes Scroll Choreography */}
        <UnifiedBloomExperience
          onSelectFlower={(flower) => setActiveModalFlower(flower)}
          onAddToInquiry={handleAddToInquiry}
          inquiryItemIds={inquiryItems.map((item) => item.design.id)}
          onActiveUniverseChange={handleActiveUniverseChange}
          onScrollToBuilder={handleScrollToBuilder}
        />

        {/* 3. Interactive Bouquet Assembly Studio ("BUILD A BOUQUET") */}
        <InteractiveBouquetBuilder
          onAddCustomToInquiry={handleAddToInquiry}
          onDirectWhatsApp={handleDirectWhatsApp}
        />

        {/* 3. Shop All Bouquets */}
        <CollectionLookbook
          theme="light"
          flowers={FLOWER_COLLECTIONS}
          onSelectFlower={(flower) => setActiveModalFlower(flower)}
          onAddToInquiry={handleAddToInquiry}
          inquiryItemIds={inquiryItems.map((item) => item.design.id)}
        />

        {/* 4. Contact & WhatsApp Order */}
        <InquirySection
          onDirectWhatsApp={handleDirectWhatsApp}
          onOpenInquiryDrawer={() => setIsDrawerOpen(true)}
          inquiryCount={inquiryItems.length}
        />
      </main>

      {/* Haute Footer */}
      <Footer
        onOpenConsultationModal={() => setIsConsultationModalOpen(true)}
        onOpenInquiryDrawer={() => setIsDrawerOpen(true)}
      />

      {/* Interactive Stem Anatomy Deconstructor Modal */}
      <StemAnatomyModal
        flower={activeModalFlower}
        onClose={() => setActiveModalFlower(null)}
        onAddToInquiry={handleAddToInquiry}
        onDirectInquiry={handleDirectFlowerInquiry}
      />

      {/* Slide-Over Inquiry Dossier Drawer */}
      <InquiryDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        inquiryItems={inquiryItems}
        onRemoveItem={handleRemoveFromInquiry}
        onClearItems={handleClearInquiry}
        onDirectWhatsApp={handleDirectWhatsApp}
      />

      {/* VIP Salon Consultation Booking Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
      />

      {/* WhatsApp QR & Direct Chat Modal */}
      <WhatsAppQRModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        messageText={whatsAppModalMessage}
      />
    </div>
  );
}

export default App;
