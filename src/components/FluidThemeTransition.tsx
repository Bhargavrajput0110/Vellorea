import React, { useEffect, useState } from 'react';

interface FluidThemeTransitionProps {
  isTransitioning: boolean;
  targetTheme: 'dark' | 'light';
  origin: { x: number; y: number };
  onComplete: () => void;
}

export const FluidThemeTransition: React.FC<FluidThemeTransitionProps> = ({
  isTransitioning,
  targetTheme,
  origin,
  onComplete,
}) => {
  const [scale, setScale] = useState(0);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    if (!isTransitioning) {
      setScale(0);
      setOpacity(1);
      return;
    }

    // Calculate max radius needed to cover the entire screen from the origin point
    const width = window.innerWidth;
    const height = window.innerHeight;
    const maxDist = Math.hypot(
      Math.max(origin.x, width - origin.x),
      Math.max(origin.y, height - origin.y)
    );
    const targetScale = (maxDist * 2.4) / 100; // base circle diameter is 100px

    // Trigger fluid wave expansion
    setScale(0.01);
    setOpacity(1);

    const expandFrame = requestAnimationFrame(() => {
      setScale(targetScale);
    });

    // Fade out smoothly after fully covering screen
    const fadeTimer = setTimeout(() => {
      setOpacity(0);
    }, 550);

    // Complete transition
    const endTimer = setTimeout(() => {
      onComplete();
    }, 780);

    return () => {
      cancelAnimationFrame(expandFrame);
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, [isTransitioning, origin, onComplete]);

  if (!isTransitioning) return null;

  const isGoingDark = targetTheme === 'dark';

  return (
    <div
      className="fixed inset-0 z-[99999] pointer-events-none overflow-hidden"
      style={{
        opacity: opacity,
        transition: 'opacity 250ms ease-out',
      }}
    >
      {/* Expanding Primary Liquid Drop */}
      <div
        className="absolute rounded-full pointer-events-none will-change-transform shadow-[0_0_120px_rgba(0,0,0,0.5)]"
        style={{
          left: `${origin.x}px`,
          top: `${origin.y}px`,
          width: '100px',
          height: '100px',
          marginLeft: '-50px',
          marginTop: '-50px',
          transform: `scale(${scale})`,
          transition: 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)',
          background: isGoingDark
            ? 'radial-gradient(circle, #12080D 70%, #1A0B14 85%, #E8A5B8 98%, transparent 100%)'
            : 'radial-gradient(circle, #FAF7F2 70%, #F5EFEB 85%, #BFA175 98%, transparent 100%)',
        }}
      />

      {/* Secondary Organic Fluid Wave Crest (creates fluid liquid surface tension) */}
      <div
        className="absolute rounded-full pointer-events-none will-change-transform"
        style={{
          left: `${origin.x}px`,
          top: `${origin.y}px`,
          width: '100px',
          height: '100px',
          marginLeft: '-50px',
          marginTop: '-50px',
          transform: `scale(${scale * 0.96})`,
          transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
          border: isGoingDark
            ? '2px solid rgba(232, 165, 184, 0.45)'
            : '2px solid rgba(191, 161, 117, 0.55)',
          boxShadow: isGoingDark
            ? '0 0 45px rgba(232, 165, 184, 0.25)'
            : '0 0 45px rgba(191, 161, 117, 0.3)',
        }}
      />
    </div>
  );
};

