import React, { useEffect, useRef } from 'react';
import './GroovyCursor.css';

/**
 * Lightweight retro-groovy comic starburst cursor follower.
 * Uses a subtle translucent halo that shrinks away on interactive controls
 * so button labels and text stay 100% readable at all times.
 * Automatically disables on touch/coarse-pointer devices and reduced motion.
 */
export const GroovyCursor: React.FC = () => {
  const starRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const star = starRef.current;
    const dot = dotRef.current;
    if (!star || !dot) return;

    document.documentElement.classList.add('has-groovy-cursor');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;
    let visible = false;
    let hover = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      const scale = hover ? 0.85 : 1;
      const rot = (currentX + currentY) * 0.12;
      star.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = e.clientX;
        currentY = e.clientY;
        star.style.opacity = '1';
        dot.style.opacity = '1';
      }
      const el = e.target as HTMLElement | null;
      const interactive = Boolean(el?.closest('a, button, [role="button"], input, textarea, select'));
      if (interactive !== hover) {
        hover = interactive;
        star.classList.toggle('is-hover', hover);
        dot.classList.toggle('is-hover', hover);
      }
    };

    const onLeave = () => {
      visible = false;
      star.style.opacity = '0';
      dot.style.opacity = '0';
    };

    const onDown = () => {
      star.classList.add('is-pressed');
      if (hover) {
        // Fade cursor out cleanly after click so labels never look obscured
        star.style.opacity = '0';
      }
    };
    const onUp = () => {
      star.classList.remove('is-pressed');
      if (visible && !hover) {
        star.style.opacity = '1';
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-groovy-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div className="groovy-cursor-layer" aria-hidden="true">
      <div ref={starRef} className="groovy-cursor-ring">
        <svg viewBox="0 0 36 36" width="28" height="28" fill="none">
          <path
            d="M18 2 L21.5 11.5 L31 9 L24.5 16.5 L33 22 L23 22.5 L24 32 L17.5 25 L10 31 L12 21.5 L3 19 L11.5 14 L8 5 L16 11 Z"
            fill="rgba(101, 188, 235, 0.35)"
            stroke="var(--g-ink)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div ref={dotRef} className="groovy-cursor-dot" />
    </div>
  );
};
