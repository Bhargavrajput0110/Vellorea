import React, { useState, useEffect, useRef } from 'react';
import { Droplets, Sparkles, ArrowDown, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';
import { ShimmerButton } from '../magicui/ShimmerButton';

interface LiquidCausticsHeroProps {
  onOpenInquiryDrawer: () => void;
  onExploreLookbook: () => void;
  onSelectHeroFlower: (id: string) => void;
}

export const LiquidCausticsHero: React.FC<LiquidCausticsHeroProps> = ({
  onOpenInquiryDrawer,
  onExploreLookbook,
  onSelectHeroFlower,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, rawX: 0, rawY: 0 });
  const [isHoveringWater, setIsHoveringWater] = useState(false);

  // Animated Liquid Caustics & Water Ripples Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Caustic nodes
    let t = 0;
    const ripples: Array<{ x: number; y: number; r: number; opacity: number }> = [];

    const addRipple = (x: number, y: number) => {
      ripples.push({ x, y, r: 0, opacity: 0.6 });
      if (ripples.length > 8) ripples.shift();
    };

    const handlePointerMove = (e: MouseEvent) => {
      if (Math.random() > 0.6) {
        addRipple(e.clientX, e.clientY);
      }
    };
    window.addEventListener('mousemove', handlePointerMove);

    const render = () => {
      t += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle organic underwater caustics lines
      ctx.save();
      ctx.strokeStyle = 'rgba(197, 168, 128, 0.06)';
      ctx.lineWidth = 1.5;

      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        const yOffset = (height * 0.45) + Math.sin(t + i) * 60;
        ctx.moveTo(0, yOffset);

        for (let x = 0; x <= width; x += 60) {
          const cy = yOffset + Math.sin(x * 0.005 + t * 1.5 + i) * 28 + Math.cos(x * 0.008 - t) * 18;
          ctx.lineTo(x, cy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Render expanding water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.5;
        rp.opacity *= 0.96;

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(197, 168, 128, ${rp.opacity * 0.25})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        if (rp.opacity < 0.01) {
          ripples.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointerMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    setMousePos({
      x: ((clientX / innerWidth) - 0.5) * 16,
      y: ((clientY / innerHeight) - 0.5) * -14,
      rawX: clientX,
      rawY: clientY,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen bg-[#07090D] text-[#F7F5F0] overflow-hidden flex flex-col justify-between py-8 select-none"
    >
      {/* Liquid Caustics Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Atmospheric Radial Underwater Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[600px] bg-[#C5A880]/[0.06] blur-[180px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[400px] bg-[#1E3A4C]/[0.1] blur-[160px] pointer-events-none rounded-full" />

      {/* ─── TOP STATUS PROTOCOL BAR ─── */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 font-mono text-xs uppercase tracking-widest text-white/60">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-white font-semibold">12-HOUR CHILLED MINERAL CURE</span>
            <span className="text-white/30">•</span>
            <span className="text-[#C5A880]">PH 7.2 VOLCANIC SPRING BATH</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-white/50">4.1°C CONSTANT COLD CHAIN</span>
            <span className="text-white/30">•</span>
            <span className="text-[#C5A880] font-semibold">14-DAY BLOOM GUARANTEE</span>
          </div>
        </div>
      </div>

      {/* ─── MAIN PORTAL: THE MINERAL REFLECTION POOL ─── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 my-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Poetic Narrative & Mineral Metrics */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-cyan-400" />
                <span className="text-[10px] font-mono tracking-mega-wide uppercase text-cyan-300">
                  HYDRO-BOTANICAL PROTOCOL
                </span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-normal text-white leading-[0.98] tracking-tight">
                Suspended in <br />
                <span className="font-serif italic text-[#C5A880]">Living Mineral.</span>
              </h1>
            </div>

            <p className="font-serif italic text-base sm:text-lg text-white/75 leading-relaxed font-light">
              « Before an arrangement enters our Paris salon, every stem undergoes 12 hours of overnight immersion in volcanic mineral water infused with natural calcium, magnesium, and mountain silica. »
            </p>

            {/* Scientific Telemetry Card */}
            <div className="grid grid-cols-2 gap-3.5 pt-2 font-mono text-xs">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md space-y-1">
                <div className="text-cyan-400 text-[10px] uppercase tracking-wider">Hydration Ion Index</div>
                <div className="text-white font-semibold text-sm">pH 7.2 Balanced</div>
                <div className="text-white/40 text-[10px]">Optimal Vascular Tension</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md space-y-1">
                <div className="text-[#C5A880] text-[10px] uppercase tracking-wider">Cold Bath Temperature</div>
                <div className="text-white font-semibold text-sm">4.1°C Thermostatic</div>
                <div className="text-white/40 text-[10px]">Petal Respiration Slowed</div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <ShimmerButton
                onClick={onOpenInquiryDrawer}
                shimmerColor="#C5A880"
                className="shadow-2xl px-7 py-3.5 bg-[#C5A880] text-[#080A0D]"
              >
                <span className="text-xs uppercase tracking-[0.2em] font-mono font-bold">
                  Inquire This Edition (€185)
                </span>
              </ShimmerButton>

              <button
                onClick={onExploreLookbook}
                className="px-5 py-3 rounded-full text-white/50 hover:text-white text-xs uppercase tracking-widest font-mono transition-colors flex items-center gap-2"
              >
                <span>Lookbook</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#C5A880]" />
              </button>
            </div>
          </div>

          {/* Right Column: Liquid Glass Refraction Portal with 3D Tilt */}
          <div className="lg:col-span-7 flex items-center justify-center relative">
            
            {/* Liquid pool ripple indicator */}
            <div
              style={{
                transform: `perspective(1200px) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`,
                transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative w-full max-w-[480px] aspect-[4/5] flex items-center justify-center group"
            >
              {/* Deep Water Refraction Shadow */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-20 bg-cyan-950/40 blur-3xl rounded-full pointer-events-none" />

              {/* Masked Liquid Portal Frame */}
              <div className="relative w-full h-full rounded-[44px] overflow-hidden border border-white/15 bg-black shadow-[0_30px_90px_rgba(0,0,0,0.85)] [mask-image:radial-gradient(circle_at_center,black_72%,transparent_98%)]">
                
                {/* Genuine Living Bouquet floating above water */}
                <img
                  src="https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1400&q=95"
                  alt="Vellorea Liquid Mineral Bouquet"
                  className="w-full h-full object-cover object-center scale-105 transition-all duration-700 group-hover:scale-110"
                />

                {/* Liquid Caustics Overlay on the Flowers */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090D]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(6,182,212,0.15),transparent_70%)] pointer-events-none" />

                {/* Floating Mineral Water Droplet Badge */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-white/90 bg-black/60 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Hydration Retention: 100%</span>
                  </div>
                  <span className="text-[#C5A880] font-semibold">€185</span>
                </div>
              </div>

              {/* Water Surface Ring */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-8 rounded-full border border-cyan-500/20 bg-cyan-500/[0.04] blur-[1px] pointer-events-none animate-pulse" />
            </div>

          </div>

        </div>
      </div>

      {/* ─── BOTTOM PROTOCOL FOOTNOTE ─── */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 font-mono text-xs text-white/50">
          <div>ATELIER FORMULA: 70% VOLCANIC AQUIFER + 30% GLACIAL SNOWMELT</div>
          <div className="text-[#C5A880]">[ MOVE CURSOR TO RIPPLE WATER SURFACE ]</div>
        </div>
      </div>

    </div>
  );
};
