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
  depth: number;
  isBurst?: boolean;
  life?: number;
  maxLife?: number;
}

export const InteractivePetalEngine = forwardRef<PetalEngineHandle, InteractivePetalEngineProps>(
  ({ colors, petalCount = 14, className = '' }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const colorsRef = useRef<string[]>(colors);
    const particlesRef = useRef<PetalParticle[]>([]);
    const isVisibleRef = useRef(true);

    useEffect(() => {
      colorsRef.current = colors;
      particlesRef.current.forEach((p, i) => {
        if (!p.isBurst) {
          p.color = colors[i % colors.length];
        }
      });
    }, [colors]);

    useImperativeHandle(ref, () => ({
      triggerBurst: (burstColors, originX, originY, count = 12) => {
        const canvas = canvasRef.current;
        if (!canvas || !isVisibleRef.current) return;
        const ox = originX ?? canvas.width / 2;
        const oy = originY ?? canvas.height / 2;

        // Cap total particles so memory & CPU never spike
        if (particlesRef.current.length > 48) return;

        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
          const speed = 3 + Math.random() * 7;
          particlesRef.current.push({
            x: ox,
            y: oy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1,
            size: 8 + Math.random() * 10,
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.1,
            flip: Math.random() * Math.PI * 2,
            vFlip: 0.04 + Math.random() * 0.06,
            swayPhase: Math.random() * Math.PI * 2,
            swaySpeed: 0.02,
            color: burstColors[i % burstColors.length],
            opacity: 0.85,
            depth: 0.9,
            isBurst: true,
            life: 0,
            maxLife: 55 + Math.random() * 25,
          });
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      // Respect reduced motion preference
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
      let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

      const handleResize = () => {
        if (!canvas) return;
        width = canvas.width = canvas.offsetWidth || window.innerWidth;
        height = canvas.height = canvas.offsetHeight || window.innerHeight;
      };

      const spawnAmbient = (randomY = true): PetalParticle => {
        const depth = 0.55 + Math.random() * 0.65;
        const c = colorsRef.current;
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -24,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (0.4 + Math.random() * 0.7) * depth,
          size: (8 + Math.random() * 10) * depth,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.025,
          flip: Math.random() * Math.PI * 2,
          vFlip: 0.014 + Math.random() * 0.02,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.012 + Math.random() * 0.012,
          color: c[Math.floor(Math.random() * c.length)],
          opacity: 0.4 + depth * 0.35,
          depth,
        };
      };

      particlesRef.current = Array.from({ length: petalCount }, () => spawnAmbient(true));

      let rafId = 0;
      let lastFrame = 0;

      const drawPetal = (p: PetalParticle) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.max(0.25, Math.abs(Math.cos(p.flip))));
        ctx.globalAlpha = p.opacity;

        const s = p.size;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.75, -s * 0.6, s * 0.85, s * 0.35, 0, s * 0.9);
        ctx.bezierCurveTo(-s * 0.85, s * 0.35, -s * 0.75, -s * 0.6, 0, -s);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const render = (now: number) => {
        if (!isVisibleRef.current || document.hidden) {
          rafId = 0;
          return;
        }

        // Throttle to ~30fps for ultra-low laptop CPU/GPU usage while staying silky smooth
        if (now - lastFrame < 32) {
          rafId = requestAnimationFrame(render);
          return;
        }
        lastFrame = now;

        ctx.clearRect(0, 0, width, height);

        const nextParticles: PetalParticle[] = [];
        for (let i = 0; i < particlesRef.current.length; i++) {
          const p = particlesRef.current[i];
          p.swayPhase += p.swaySpeed;
          p.rotation += p.vRot;
          p.flip += p.vFlip;

          if (p.isBurst) {
            p.life = (p.life ?? 0) + 1;
            p.vx *= 0.94;
            p.vy = p.vy * 0.94 + 0.09;
            p.x += p.vx;
            p.y += p.vy;
            p.opacity = Math.max(0, 1 - p.life / (p.maxLife ?? 65));
            if (p.life < (p.maxLife ?? 65)) {
              drawPetal(p);
              nextParticles.push(p);
            }
          } else {
            p.x += p.vx + Math.sin(p.swayPhase) * 0.65;
            p.y += p.vy;

            if (p.y > height + 30) {
              p.y = -24;
              p.x = Math.random() * width;
            }
            if (p.x > width + 30) p.x = -24;
            if (p.x < -30) p.x = width + 24;

            drawPetal(p);
            nextParticles.push(p);
          }
        }

        particlesRef.current = nextParticles;
        rafId = requestAnimationFrame(render);
      };

      const startLoop = () => {
        if (!rafId && isVisibleRef.current && !document.hidden) {
          rafId = requestAnimationFrame(render);
        }
      };

      // Pause completely when scrolled off-screen (0% CPU when hidden!)
      const observer = new IntersectionObserver(
        (entries) => {
          isVisibleRef.current = entries[0]?.isIntersecting ?? false;
          if (isVisibleRef.current) {
            startLoop();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(canvas);

      const onVisibility = () => {
        if (!document.hidden) startLoop();
      };

      window.addEventListener('resize', handleResize);
      document.addEventListener('visibilitychange', onVisibility);
      startLoop();

      return () => {
        observer.disconnect();
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('visibilitychange', onVisibility);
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
