import React, { useRef, useEffect, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealTextProps {
  children: string;
  className?: string;
  as?: 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'span';
  /** Scroll trigger element selector (defaults to self) */
  trigger?: string;
  start?: string;
  end?: string;
  /** Base dim opacity before illumination */
  dimOpacity?: number;
  /** Word stagger timing */
  stagger?: number;
}

/**
 * Progressive word-by-word illumination on scroll.
 * Words start dim and light up as scroll reaches them — KODE's typewriter effect.
 */
export const ScrollRevealText: React.FC<ScrollRevealTextProps> = ({
  children,
  className = '',
  as: Tag = 'p',
  trigger,
  start = 'top 80%',
  end = 'bottom 30%',
  dimOpacity = 0.12,
  stagger = 0.02,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  const words = useMemo(
    () => children.split(' ').filter((w) => w.length > 0),
    [children]
  );

  useEffect(() => {
    if (!containerRef.current) return;

    const spans = containerRef.current.querySelectorAll('.reveal-word');
    if (spans.length === 0) return;

    const ctx = gsap.context(() => {
      const triggerEl = trigger
        ? document.querySelector(trigger) || containerRef.current
        : containerRef.current;

      gsap.fromTo(
        spans,
        { opacity: dimOpacity },
        {
          opacity: 1,
          stagger,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start,
            end,
            scrub: 0.4,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [trigger, start, end, dimOpacity, stagger]);

  return (
    <Tag ref={containerRef as any} className={`${className}`}>
      {words.map((word, i) => (
        <React.Fragment key={`w-${i}`}>
          <span
            className="reveal-word inline-block transition-colors duration-100"
            style={{ opacity: dimOpacity }}
          >
            {word}
          </span>
          {i < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </React.Fragment>
      ))}
    </Tag>
  );
};
