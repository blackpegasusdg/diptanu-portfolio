import React, { useRef, useEffect, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type AnimationMode = 'fade-up' | 'illuminate' | 'split-spread' | 'chars-fly' | 'none';

interface SplitTextProps {
  children: string;
  className?: string;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  mode?: AnimationMode;
  trigger?: string;
  start?: string;
  end?: string;
  stagger?: number;
  delay?: number;
  /** Split into characters instead of words */
  splitChars?: boolean;
  /** Horizontal spread amount for split-spread mode */
  spreadAmount?: number;
  /** Whether to scrub with scroll or play once */
  scrub?: boolean | number;
}

/**
 * Splits text into individually animatable <span> elements per word or character.
 * Supports GSAP ScrollTrigger-driven animation modes.
 */
export const SplitText: React.FC<SplitTextProps> = ({
  children,
  className = '',
  as: Tag = 'div',
  mode = 'fade-up',
  trigger,
  start = 'top 85%',
  end = 'bottom 20%',
  stagger = 0.04,
  delay = 0,
  splitChars = false,
  spreadAmount = 40,
  scrub = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const fragments = useMemo(() => {
    if (splitChars) {
      return children.split('').map((char, i) => ({
        text: char === ' ' ? '\u00A0' : char,
        key: `char-${i}`,
        isSpace: char === ' ',
      }));
    }
    return children.split(' ').map((word, i) => ({
      text: word,
      key: `word-${i}`,
      isSpace: false,
    }));
  }, [children, splitChars]);

  useEffect(() => {
    if (!containerRef.current || mode === 'none') return;

    const spans = containerRef.current.querySelectorAll('.split-fragment');
    if (spans.length === 0) return;

    const ctx = gsap.context(() => {
      const triggerEl = trigger
        ? document.querySelector(trigger) || containerRef.current
        : containerRef.current;

      const scrollConfig = scrub
        ? {
            scrollTrigger: {
              trigger: triggerEl,
              start,
              end,
              scrub: typeof scrub === 'number' ? scrub : 0.6,
            },
          }
        : {
            scrollTrigger: {
              trigger: triggerEl,
              start,
              toggleActions: 'play none none reverse',
            },
          };

      switch (mode) {
        case 'fade-up': {
          gsap.from(spans, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger,
            delay,
            ease: 'power3.out',
            ...scrollConfig,
          });
          break;
        }
        case 'illuminate': {
          gsap.fromTo(
            spans,
            { opacity: 0.12 },
            {
              opacity: 1,
              stagger,
              delay,
              ease: 'none',
              ...scrollConfig,
            }
          );
          break;
        }
        case 'split-spread': {
          gsap.from(spans, {
            x: (i) => (i % 2 === 0 ? -spreadAmount : spreadAmount),
            opacity: 0,
            duration: 1,
            stagger,
            delay,
            ease: 'power3.out',
            ...scrollConfig,
          });
          break;
        }
        case 'chars-fly': {
          gsap.from(spans, {
            y: () => gsap.utils.random(-80, 80),
            x: () => gsap.utils.random(-60, 60),
            rotation: () => gsap.utils.random(-15, 15),
            opacity: 0,
            scale: 0.5,
            duration: 1.2,
            stagger: stagger * 0.5,
            delay,
            ease: 'elastic.out(1, 0.5)',
            ...scrollConfig,
          });
          break;
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, [mode, trigger, start, end, stagger, delay, splitChars, spreadAmount, scrub]);

  return (
    <Tag
      ref={containerRef as any}
      className={`${className} flex flex-wrap`}
      style={{ overflow: 'hidden' }}
    >
      {fragments.map((frag) => (
        <span
          key={frag.key}
          className={`split-fragment inline-block ${splitChars ? '' : 'mr-[0.3em]'}`}
          style={{ willChange: mode !== 'none' ? 'transform, opacity' : 'auto' }}
        >
          {frag.text}
        </span>
      ))}
    </Tag>
  );
};
