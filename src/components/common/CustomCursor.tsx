import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'magnetic' | 'labeled'>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    // Hide default cursor
    document.body.style.cursor = 'none';
    document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
      (el as HTMLElement).style.cursor = 'none';
    });

    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let ringX = 0;
    let ringY = 0;
    let targetX = 0;
    let targetY = 0;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labeledEl = target.closest('[data-cursor-label]') as HTMLElement | null;
      const magneticEl = target.closest('[data-cursor="magnetic"]') as HTMLElement | null;
      const interactiveEl = target.closest('a, button, [data-cursor="pointer"], input, textarea, select') as HTMLElement | null;

      if (labeledEl) {
        const label = labeledEl.getAttribute('data-cursor-label') || '';
        setCursorLabel(label);
        setCursorVariant('labeled');
      } else if (magneticEl) {
        setCursorLabel('');
        setCursorVariant('magnetic');
      } else if (interactiveEl) {
        setCursorLabel('');
        setCursorVariant('hover');
      } else {
        setCursorLabel('');
        setCursorVariant('default');
      }
    };

    const render = () => {
      // If hovering magnetic element, pull ring towards center
      const magneticTarget = document.querySelector(':hover[data-cursor="magnetic"]') as HTMLElement | null;
      if (magneticTarget) {
        const rect = magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        targetX = mouseX + (centerX - mouseX) * 0.35;
        targetY = mouseY + (centerY - mouseY) * 0.35;
      } else {
        targetX = mouseX;
        targetY = mouseY;
      }

      // Dot follows mouse with fast lerp
      dotX += (mouseX - dotX) * 0.35;
      dotY += (mouseY - dotY) * 0.35;

      // Ring follows with slower lerp for trailing effect
      ringX += (targetX - ringX) * 0.12;
      ringY += (targetY - ringY) * 0.12;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9998] transition-opacity duration-300 hidden md:block ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Center sharp dot — hides when label mode is active */}
      <div
        ref={cursorDotRef}
        className={`fixed top-0 left-0 rounded-full bg-white will-change-transform pointer-events-none transition-all duration-200 ${
          cursorVariant === 'labeled'
            ? 'w-0 h-0 opacity-0'
            : cursorVariant === 'hover' || cursorVariant === 'magnetic'
            ? 'w-1.5 h-1.5 -ml-[3px] -mt-[3px] opacity-80 mix-blend-difference'
            : 'w-2 h-2 -ml-1 -mt-1 opacity-100 mix-blend-difference'
        } ${isClicking ? 'scale-50' : ''}`}
      />

      {/* Smooth outer follower ring with context-aware states */}
      <div
        ref={cursorRingRef}
        className={`fixed top-0 left-0 will-change-transform pointer-events-none flex items-center justify-center transition-all duration-300 ease-out ${
          cursorVariant === 'labeled'
            ? 'w-20 h-20 -ml-10 -mt-10 rounded-full bg-[#e4a853] text-black shadow-[0_0_25px_rgba(228,168,83,0.5)]'
            : cursorVariant === 'magnetic'
            ? 'w-14 h-14 -ml-7 -mt-7 rounded-full border border-[#e4a853]/60 bg-[#e4a853]/5 scale-110'
            : cursorVariant === 'hover'
            ? 'w-12 h-12 -ml-6 -mt-6 rounded-full border border-white/40 bg-white/5 scale-105 mix-blend-difference'
            : 'w-8 h-8 -ml-4 -mt-4 rounded-full border border-white/20'
        } ${isClicking ? 'scale-75' : ''}`}
      >
        {cursorVariant === 'labeled' && cursorLabel && (
          <span className="text-[9px] font-mono font-bold tracking-[0.2em] uppercase select-none">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
};
