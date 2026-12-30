import React, { useState, useRef, useEffect } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  image: string;
  size: number;
  rotation: number;
}

const PETAL_IMAGES = [
  'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=120&q=80',
];

interface CursorImageTrailProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * Unlumen UI Cursor Image Trail Component
 * Spawns elegant miniature botanical flower thumbnails that bloom & fade along the mouse path.
 */
export const CursorImageTrail: React.FC<CursorImageTrailProps> = ({ children, className = '' }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPos = useRef({ x: 0, y: 0 });
  const countRef = useRef(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dist = Math.hypot(x - lastPos.current.x, y - lastPos.current.y);
    if (dist > 35) {
      lastPos.current = { x, y };
      countRef.current += 1;
      const newParticle: Particle = {
        id: countRef.current,
        x,
        y,
        image: PETAL_IMAGES[countRef.current % PETAL_IMAGES.length],
        size: Math.floor(Math.random() * 16) + 40,
        rotation: Math.floor(Math.random() * 40) - 20,
      };

      setParticles((prev) => [...prev.slice(-8), newParticle]);
    }
  };

  useEffect(() => {
    if (particles.length === 0) return;
    const timer = setTimeout(() => {
      setParticles((prev) => prev.slice(1));
    }, 450);
    return () => clearTimeout(timer);
  }, [particles]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Floating flower particles */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              transform: `translate(-50%, -50%) rotate(${p.rotation}deg) scale(1)`,
              animation: 'unlumenBloom 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
            className="absolute rounded-full overflow-hidden shadow-2xl border border-white/60 pointer-events-none"
          >
            <img
              src={p.image}
              alt="petal"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        ))}
      </div>
      {children}
    </div>
  );
};

