import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, ArrowDown, Play, Pause, Film, Image as ImageIcon, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { TiltCard } from './unlumen/TiltCard';
import { BorderBeam } from './magicui/BorderBeam';
import { ShimmerButton } from './magicui/ShimmerButton';
import { WordRotate } from './magicui/WordRotate';
import { NumberTicker } from './magicui/NumberTicker';

interface HeroSectionProps {
  onOpenInquiryDrawer: () => void;
  onExploreLookbook: () => void;
  onSelectHeroFlower: (id: string) => void;
}

const HERO_COMPOSITIONS = [
  {
    id: 'nocturne-opulence',
    title: 'Velvet Red Roses',
    code: 'EDITION 01 / 03',
    french: 'Nocturne Opulence · Crimson & Wine',
    edition: 'Edition 01 / 03',
    paletteName: 'Deep Crimson & Dark Wine',
    stems: 'Dark Red Roses · French Ranunculus · Chocolate Cosmos',
    scent: 'Rich Damask Rose & Wild Honey',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-red-roses/1080p.mp4',
    posterImage: 'https://images.unsplash.com/photo-1710505235775-fe00c617d95a?auto=format&fit=crop&w=1800&q=90',
    description: 'Our flagship midnight botanical sculpture. Hand-selected at 05:00 AM, conditioned in chilled mineral water, and presented in archival silk.',
    badge: 'Dutch Lot #849',
    price: '€185',
  },
  {
    id: 'seraphic-dawn',
    title: 'Pure White Peonies',
    code: 'EDITION 02 / 03',
    french: 'Aube Sereine · Ivory & Morning Dew',
    edition: 'Edition 02 / 03',
    paletteName: 'Pure White & Soft Cream',
    stems: 'Dutch White Peonies · French Anemones · Sweet Peas',
    scent: 'Crisp Morning Dew & Soft Gardenia',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-blooming-flower/1080p.mp4',
    posterImage: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1800&q=90',
    description: 'Luminous pure white peonies gathered at sunrise. An ethereal, calming presence that brings peaceful natural light to living spaces.',
    badge: 'Sanremo Lot #412',
    price: '€165',
  },
  {
    id: 'provencal-harvest-solstice',
    title: 'Warm Peach Dahlias',
    code: 'EDITION 03 / 03',
    french: 'Solstice Doré · Terracotta & Ochre',
    edition: 'Edition 03 / 03',
    paletteName: 'Warm Peach, Amber & Ochre',
    stems: 'Peach Dahlias · English Shrub Roses · Fresh Rosemary',
    scent: 'Warm Sunlit Honey & Garden Herbs',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-flowers-being-watered/1080p.mp4',
    posterImage: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1800&q=90',
    description: 'Sun-drenched butter-peach dahlias and fragrant English shrub roses. Filled with joyful warmth, summer brightness, and rustic grace.',
    badge: 'Provence Lot #903',
    price: '€145',
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenInquiryDrawer,
  onExploreLookbook,
  onSelectHeroFlower,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [viewMode, setViewMode] = useState<'video' | 'photo'>('video');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeComp = HERO_COMPOSITIONS[currentIdx];

  useEffect(() => {
    if (viewMode === 'video' && videoRef.current) {
      videoRef.current.load();
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [currentIdx, viewMode]);

  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative w-full bg-[#080A0D] text-[#F7F5F0] pt-10 sm:pt-16 pb-20 border-b border-white/10 overflow-hidden">
      
      {/* Subtle Atmospheric Radial Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#C5A880]/[0.06] blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[400px] bg-[#581825]/[0.08] blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* Top Monospace Coordinates & Status Strip (Morpho Water Signature) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 mb-12 sm:mb-16 font-mono text-xs uppercase tracking-widest text-white/60">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#C5A880] animate-pulse" />
            <span className="text-[#C5A880] font-semibold">[ VELLOREA MAISON · PARIS VIII ]</span>
            <span className="text-white/30 hidden sm:inline">•</span>
            <span className="hidden sm:inline">[ 48.8698° N, 2.3217° E ]</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#C5A880]">[ 05:00 AM HARVEST CLEARED ]</span>
            <span className="hidden md:inline text-white/40">•</span>
            <span className="hidden md:inline">[ SAME-DAY WHITE GLOVE ]</span>
          </div>
        </div>

        {/* Master Morpho-Style 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Monumental Headline & Narrative */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="space-y-3">
              <span className="text-[11px] font-mono tracking-mega-wide uppercase text-[#C5A880] block">
                HAUTE FLORICULTURE · VOL. 2026
              </span>
              
              {/* Monumental Morpho-Style Statement Title */}
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-normal text-white leading-[0.98] tracking-tight">
                POETRY IN <br />
                <span className="font-serif italic font-normal text-[#C5A880]">
                  MOTION.
                </span>
              </h1>
            </div>

            {/* Editorial Description */}
            <p className="font-serif italic text-lg sm:text-2xl text-white/75 leading-relaxed font-light max-w-xl">
              « Living botanical sculptures, hand-sourced at dawn from private European growers. Conditioned for 12 hours in chilled mineral water. Arranged as fine art. »
            </p>

            {/* Active Composition Technical Strip */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 max-w-xl space-y-2 backdrop-blur-md">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#C5A880] uppercase tracking-wider">
                  [ {activeComp.code} ]
                </span>
                <span className="text-white font-semibold text-sm">
                  {activeComp.price}
                </span>
              </div>
              <div className="font-serif text-white text-base">
                {activeComp.title} — <span className="italic text-white/70">{activeComp.french}</span>
              </div>
              <div className="font-mono text-[11px] text-white/50 pt-1 border-t border-white/10 flex flex-wrap gap-4">
                <span>Stems: {activeComp.stems}</span>
              </div>
            </div>

            {/* CTAs: Morpho Water High-Impact Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <ShimmerButton
                onClick={onOpenInquiryDrawer}
                shimmerColor="#C5A880"
                className="shadow-2xl px-8 py-4 bg-[#C5A880] text-[#080A0D]"
              >
                <span className="text-xs uppercase tracking-[0.22em] font-mono font-semibold">
                  Inquire This Edition ({activeComp.price})
                </span>
              </ShimmerButton>

              <button
                onClick={() => onSelectHeroFlower(activeComp.id)}
                className="px-7 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/20 text-xs uppercase tracking-[0.2em] font-mono transition-all flex items-center gap-2"
              >
                <span>Stem Anatomy</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A880]" />
              </button>

              <button
                onClick={onExploreLookbook}
                className="px-5 py-3.5 rounded-full text-white/60 hover:text-white text-xs uppercase tracking-[0.2em] font-mono transition-colors flex items-center gap-2"
              >
                <span>Explore Origin</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#C5A880]" />
              </button>
            </div>

            {/* Morpho-Style Technical Metrics */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl font-mono text-xs">
              <div>
                <div className="font-display text-2xl sm:text-3xl text-white">
                  <NumberTicker value={1280} />+
                </div>
                <div className="text-[10px] uppercase tracking-wider text-[#C5A880] mt-1">
                  Dawn Cuts Today
                </div>
              </div>

              <div>
                <div className="font-display text-2xl sm:text-3xl text-white">
                  <NumberTicker value={12} />h
                </div>
                <div className="text-[10px] uppercase tracking-wider text-[#C5A880] mt-1">
                  Chilled Hydration
                </div>
              </div>

              <div>
                <div className="font-display text-2xl sm:text-3xl text-white">
                  100%
                </div>
                <div className="text-[10px] uppercase tracking-wider text-[#C5A880] mt-1">
                  European Terroir
                </div>
              </div>

              <div>
                <div className="font-display text-2xl sm:text-3xl text-white">
                  4.9★
                </div>
                <div className="text-[10px] uppercase tracking-wider text-[#C5A880] mt-1">
                  Patron Rating
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Floating 3D / 1080p Cinematic Centerpiece */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Unlumen UI Physics 3D Tilt Card Frame */}
            <TiltCard className="w-full" glare>
              <div className="relative aspect-[4/5] sm:aspect-[3/4] lg:h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl bg-black border border-white/15 group">
                
                {/* Magic UI Border Beam (Golden Perimeter Ray) */}
                <BorderBeam
                  size={300}
                  duration={14}
                  borderWidth={2}
                  colorFrom="#C5A880"
                  colorTo="#581825"
                  className="z-30"
                />

                {/* Main Media: 1080p Video or Still Photo */}
                {viewMode === 'video' ? (
                  <video
                    ref={videoRef}
                    key={activeComp.videoUrl}
                    src={activeComp.videoUrl}
                    poster={activeComp.posterImage}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-center transition-all duration-700"
                  />
                ) : (
                  <img
                    key={activeComp.id}
                    src={activeComp.posterImage}
                    alt={activeComp.title}
                    className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                )}

                {/* Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 pointer-events-none" />

                {/* Top Centerpiece Controls */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-white z-20 font-mono text-[10px]">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 uppercase tracking-widest text-[#C5A880]">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    <span>Live 1080p Motion</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center p-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 uppercase tracking-wider">
                      <button
                        onClick={() => setViewMode('video')}
                        className={`px-3 py-1 rounded-full transition-all ${
                          viewMode === 'video' ? 'bg-[#C5A880] text-[#080A0D] font-semibold' : 'text-white/80'
                        }`}
                      >
                        Reel
                      </button>
                      <button
                        onClick={() => setViewMode('photo')}
                        className={`px-3 py-1 rounded-full transition-all ${
                          viewMode === 'photo' ? 'bg-[#C5A880] text-[#080A0D] font-semibold' : 'text-white/80'
                        }`}
                      >
                        Archive
                      </button>
                    </div>

                    {viewMode === 'video' && (
                      <button
                        onClick={togglePlayPause}
                        className="w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all"
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                      </button>
                    )}
                  </div>
                </div>

                {/* Bottom Frame Details */}
                <div className="absolute bottom-6 left-6 right-6 text-white z-20 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#C5A880] uppercase tracking-wider">
                      [ {activeComp.edition} ]
                    </span>
                    <span className="text-[#C5A880] font-semibold">
                      {activeComp.price}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl text-white font-normal">
                    {activeComp.title}
                  </h3>
                  <p className="font-serif italic text-xs text-white/80 font-light line-clamp-2">
                    {activeComp.description}
                  </p>
                </div>

              </div>
            </TiltCard>

            {/* 3 Morpho-Style Edition Switchers (Sleek Dark Glass Cards) */}
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              {HERO_COMPOSITIONS.map((comp, idx) => (
                <button
                  key={comp.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`p-3 rounded-xl text-left transition-all border font-mono ${
                    currentIdx === idx
                      ? 'bg-white/[0.08] text-white border-[#C5A880] shadow-xl'
                      : 'bg-white/[0.02] hover:bg-white/[0.05] text-white/70 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between text-[9px] uppercase tracking-wider mb-1">
                    <span className={currentIdx === idx ? 'text-[#C5A880]' : 'text-white/40'}>
                      0{idx + 1}
                    </span>
                    <span className="text-white/90 font-semibold">{comp.price}</span>
                  </div>
                  <p className="font-serif text-xs font-normal text-white truncate">
                    {comp.title}
                  </p>
                </button>
              ))}
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
