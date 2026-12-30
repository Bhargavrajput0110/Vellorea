import React, { useEffect, useRef, useState } from 'react';
import { Wind, Play, Pause } from 'lucide-react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  opacity: number;
  colorType: 'crimson' | 'blush' | 'ivory' | 'gold';
}

export const FloatingPetalsCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isActive, setIsActive] = useState(true);
  const petalsRef = useRef<Petal[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, speedX: 0, speedY: 0, lastX: 0, lastY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse for wind interaction
    const handleMouseMove = (e: MouseEvent) => {
      const speedX = e.clientX - mouseRef.current.lastX;
      const speedY = e.clientY - mouseRef.current.lastY;
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        speedX: Math.max(-10, Math.min(10, speedX * 0.15)),
        speedY: Math.max(-10, Math.min(10, speedY * 0.15)),
        lastX: e.clientX,
        lastY: e.clientY,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Initialize 35 realistic flower petals
    const petalColors = {
      crimson: { primary: '#591624', shadow: '#380B14' },
      blush: { primary: '#E8B6AE', shadow: '#C98D83' },
      ivory: { primary: '#FAF5ED', shadow: '#E4DDD2' },
      gold: { primary: '#D8BE96', shadow: '#AA8E63' },
    };

    const types: ('crimson' | 'blush' | 'ivory' | 'gold')[] = ['crimson', 'crimson', 'blush', 'blush', 'ivory', 'gold'];

    const createPetal = (): Petal => ({
      x: Math.random() * width,
      y: Math.random() * -height - 20,
      size: Math.random() * 14 + 10,
      speedX: Math.random() * 1.5 - 0.75 + 0.3,
      speedY: Math.random() * 1.2 + 0.8,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
      tilt: Math.random() * Math.PI,
      tiltSpeed: Math.random() * 0.03 + 0.01,
      opacity: Math.random() * 0.4 + 0.55,
      colorType: types[Math.floor(Math.random() * types.length)],
    });

    petalsRef.current = Array.from({ length: 32 }, createPetal);

    // Render loop
    let animationId: number;
    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (isActive) {
        time += 0.02;

        petalsRef.current.forEach((petal) => {
          // Wind calculation
          const windOscillation = Math.sin(time + petal.y * 0.005) * 0.8;
          
          // Mouse interaction (push away with wind trail)
          const dx = petal.x - mouseRef.current.x;
          const dy = petal.y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          let mouseForceX = 0;
          let mouseForceY = 0;

          if (dist < 140) {
            const force = (1 - dist / 140) * 4;
            mouseForceX = (dx / dist) * force + mouseRef.current.speedX * 0.3;
            mouseForceY = (dy / dist) * force + mouseRef.current.speedY * 0.3;
          }

          petal.x += petal.speedX + windOscillation + mouseForceX;
          petal.y += petal.speedY + mouseForceY;
          petal.rotation += petal.rotationSpeed;
          petal.tilt += petal.tiltSpeed;

          // Wrap around screen
          if (petal.y > height + 40) {
            petal.y = -30;
            petal.x = Math.random() * width;
          }
          if (petal.x > width + 40) {
            petal.x = -30;
          } else if (petal.x < -40) {
            petal.x = width + 30;
          }

          // Draw realistic curved petal
          ctx.save();
          ctx.translate(petal.x, petal.y);
          ctx.rotate(petal.rotation);
          ctx.scale(Math.sin(petal.tilt), 1);
          ctx.globalAlpha = petal.opacity;

          const colors = petalColors[petal.colorType];

          // Petal shape (Bezier curve)
          ctx.beginPath();
          ctx.moveTo(0, -petal.size);
          ctx.bezierCurveTo(
            petal.size * 0.8, -petal.size * 0.5,
            petal.size * 0.7, petal.size * 0.6,
            0, petal.size
          );
          ctx.bezierCurveTo(
            -petal.size * 0.7, petal.size * 0.6,
            -petal.size * 0.8, -petal.size * 0.5,
            0, -petal.size
          );

          // Subtle petal gradient
          const grad = ctx.createLinearGradient(0, -petal.size, 0, petal.size);
          grad.addColorStop(0, colors.primary);
          grad.addColorStop(1, colors.shadow);
          ctx.fillStyle = grad;
          ctx.fill();

          // Subtle petal vein highlight
          ctx.beginPath();
          ctx.moveTo(0, -petal.size * 0.7);
          ctx.lineTo(0, petal.size * 0.7);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.lineWidth = 0.8;
          ctx.stroke();

          ctx.restore();
        });
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isActive]);

  return (
    <>
      {/* Fullscreen Fluid Petals Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-30"
      />

      {/* Floating Petal Breeze Toggle (Discreet Luxury Pill) */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
        <button
          onClick={() => setIsActive(!isActive)}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-[11px] font-sans uppercase tracking-[0.18em] transition-all duration-300 shadow-md ${
            isActive
              ? 'bg-[#151413]/90 text-[#FBF9F5] border-[#BFA175]/50 backdrop-blur-md'
              : 'bg-[#FBF9F5]/90 text-[#151413]/60 border-[#151413]/15 backdrop-blur-md hover:text-[#151413]'
          }`}
          title="Toggle Botanical Petal Breeze"
        >
          <Wind className={`w-3.5 h-3.5 ${isActive ? 'text-[#BFA175] animate-pulse' : 'text-[#7F7972]'}`} />
          <span className="font-serif italic text-xs lowercase">
            {isActive ? 'petals drifting' : 'petals paused'}
          </span>
        </button>
      </div>
    </>
  );
};

