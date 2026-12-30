import React, { useEffect, useRef } from 'react';
import { ThemeMode } from '../utils/theme';

interface CursorSpotlightProps {
  theme: ThemeMode;
}

export const CursorSpotlight: React.FC<CursorSpotlightProps> = ({ theme }) => {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    let rafId = 0;
    let targetX = -600;
    let targetY = -600;
    let currentX = -600;
    let currentY = -600;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      el.style.setProperty('--spot-x', `${currentX}px`);
      el.style.setProperty('--spot-y', `${currentY}px`);
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block ${
        theme === 'light' ? 'cursor-spotlight-light' : 'cursor-spotlight-dark'
      }`}
    />
  );
};
