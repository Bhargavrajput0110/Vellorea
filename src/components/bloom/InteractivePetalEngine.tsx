import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

export interface PetalEngineHandle {
  triggerBurst: (colors: string[], originX?: number, originY?: number, count?: number) => void;
}

interface InteractivePetalEngineProps {
  colors: string[];
  petalCount?: number;
  className?: string;
}

interface PetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  flip: number;
  vFlip: number;
  swayPhase: number;
  swaySpeed: number;
  color: string;
  opacity: number;
  depth: number; // 0.4 (far/soft) to 1.2 (near/crisp)
  isBurst?: boolean;
  life?: number;
  maxLife?: number;
}

export const InteractivePetalEngine = forwardRef<PetalEngineHandle, InteractivePetalEngineProps>(
  ({ colors, petalCount = 42, className = '' }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const colorsRef = useRef<string[]>(colors);
    const particlesRef = useRef<PetalParticle[]>([]);
    const mouseRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0, active: false });

    // Smoothly transition ambient petal colors when universe changes
    useEffect(() => {
      colorsRef.current = colors;
      particlesRef.current.forEach((p, i) => {
        if (!p.isBurst) {
          p.color = colors[i % colors.length];
        }
      });
    }, [colors]);

    useImperativeHandle(ref, () => ({
      triggerBurst: (burstColors, originX, originY, count = 26) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ox = originX ?? canvas.width / 2;
        const oy = originY ?? canvas.height / 2;

        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
          const speed = 4 + Math.random() * 11;
          particlesRef.current.push({
            x: ox + (Math.random() - 0.5) * 30,
            y: oy + (Math.random() - 0.5) * 30,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.5,
            size: 10 + Math.random() * 16,
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.14,
            flip: Math.random() * Math.PI * 2,
            vFlip: 0.05 + Math.random() * 0.09,
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 0.02 + Math.random() * 0.03,
            color: burstColors[i % burstColors.length],
            opacity: 0.92,
            depth: 0.8 + Math.random() * 0.5,
            isBurst: true,
            life: 0,
            maxLife: 75 + Math.random() * 45,
          });
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
      let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

      const handleResize = () => {
        if (!canvas) return;
        width = canvas.width = canvas.offsetWidth || window.innerWidth;
        height = canvas.height = canvas.offsetHeight || window.innerHeight;
      };

      const spawnAmbient = (randomY = true): PetalParticle => {
        const depth = 0.45 + Math.random() * 0.85;
        const c = colorsRef.current;
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -30 - Math.random() * 60,
          vx: (Math.random() - 0.5) * 0.6 * depth,
          vy: (0.45 + Math.random() * 0.95) * depth,
          size: (9 + Math.random() * 15) * depth,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.035,
          flip: Math.random() * Math.PI * 2,
          vFlip: 0.015 + Math.random() * 0.03,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.012 + Math.random() * 0.018,
          color: c[Math.floor(Math.random() * c.length)],
          opacity: 0.45 + depth * 0.42,
          depth,
        };
      };

      particlesRef.current = Array.from({ length: petalCount }, () => spawnAmbient(true));

      const onMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        const nx = e.clientX - rect.left;
        const ny = e.clientY - rect.top;
        mouseRef.current.vx = (nx - mouseRef.current.x) * 0.18;
        mouseRef.current.vy = (ny - mouseRef.current.y) * 0.18;
        mouseRef.current.x = nx;
        mouseRef.current.y = ny;
        mouseRef.current.active = true;
      };

      const onMouseLeave = () => {
        mouseRef.current.active = false;
      };

      window.addEventListener('resize', handleResize);
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('mouseleave', onMouseLeave);

      let rafId = 0;

      const drawPetal = (p: PetalParticle) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        // 3D tumbling illusion via cosine scaleY
        const tumble = Math.cos(p.flip);
        ctx.scale(1, Math.max(0.22, Math.abs(tumble)));
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));

        const s = p.size;
        const grad = ctx.createRadialGradient(-s * 0.15, -s * 0.25, s * 0.05, 0, 0, s);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.22, p.color);
        grad.addColorStop(1, p.color);

        ctx.fillStyle = grad;
        ctx.beginPath();
        // Organic rose/peony petal silhouette
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.78, -s * 0.65, s * 0.88, s * 0.35, 0, s * 0.95);
        ctx.bezierCurveTo(-s * 0.88, s * 0.35, -s * 0.78, -s * 0.65, 0, -s);
        ctx.closePath();
        ctx.fill();

        // Subtle central petal vein highlight
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.75);
        ctx.quadraticCurveTo(s * 0.08, 0, 0, s * 0.7);
        ctx.stroke();

        ctx.restore();
      };

      const render = () => {
        ctx.clearRect(0, 0, width, height);
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        const mvx = mouseRef.current.vx;
        const mvy = mouseRef.current.vy;

        const nextParticles: PetalParticle[] = [];

        for (let i = 0; i < particlesRef.current.length; i++) {
          const p = particlesRef.current[i];

          p.swayPhase += p.swaySpeed;
          p.rotation += p.vRot;
          p.flip += p.vFlip;

          if (p.isBurst) {
            p.life = (p.life ?? 0) + 1;
            p.vx *= 0.955;
            p.vy = p.vy * 0.955 + 0.08; // Gentle gravity
            p.x += p.vx + Math.sin(p.swayPhase) * 0.6;
            p.y += p.vy;
            p.opacity = Math.max(0, 1 - p.life / (p.maxLife ?? 90));
            if (p.life < (p.maxLife ?? 90)) {
              drawPetal(p);
              nextParticles.push(p);
            }
          } else {
            // Cursor breeze repulsion + swirl
            if (mouseRef.current.active) {
              const dx = p.x - mx;
              const dy = p.y - my;
              const distSq = dx * dx + dy * dy;
              const radius = 175;
              if (distSq < radius * radius && distSq > 1) {
                const dist = Math.sqrt(distSq);
                const force = (1 - dist / radius) * 0.95 * p.depth;
                p.vx += (dx / dist) * force + mvx * 0.04 * force;
                p.vy += (dy / dist) * force + mvy * 0.04 * force;
                p.vRot += (mvx * 0.002);
              }
            }

            // Gentle drag back to natural drift
            p.vx *= 0.96;
            p.vy += ((0.55 * p.depth) - p.vy) * 0.03;
            p.vRot *= 0.985;

            p.x += p.vx + Math.sin(p.swayPhase) * 0.85 * p.depth;
            p.y += p.vy;

            // Wrap seamlessly around viewport
            if (p.y > height + 40) {
              p.y = -35;
              p.x = Math.random() * width;
            }
            if (p.x > width + 40) p.x = -35;
            if (p.x < -40) p.x = width + 35;

            drawPetal(p);
            nextParticles.push(p);
          }
        }

        particlesRef.current = nextParticles;
        mouseRef.current.vx *= 0.85;
        mouseRef.current.vy *= 0.85;

        rafId = requestAnimationFrame(render);
      };

      rafId = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseleave', onMouseLeave);
      };
    }, [petalCount]);

    return (
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      />
    );
  }
);

InteractivePetalEngine.displayName = 'InteractivePetalEngine';

