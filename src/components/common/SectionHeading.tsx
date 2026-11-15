import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  index: string;
  tagline: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  tagline,
  title,
  description,
  align = 'left',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      // Split title into words and animate with stagger
      const words = titleRef.current?.querySelectorAll('.heading-word');
      if (words && words.length > 0) {
        gsap.from(words, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          y: 60,
          opacity: 0,
          rotationX: 30,
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
        });
      }

      // Horizontal line draw
      if (lineRef.current) {
        gsap.from(lineRef.current, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          scaleX: 0,
          duration: 1.2,
          delay: 0.3,
          ease: 'power3.out',
        });
      }

      // Scroll-linked horizontal drift for heading
      if (titleRef.current) {
        gsap.to(titleRef.current, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
          x: align === 'center' ? 0 : -30,
          ease: 'none',
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [align]);

  const titleWords = title.split(' ');

  return (
    <div
      ref={containerRef}
      className={`mb-16 md:mb-24 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}`}
    >
      {/* Category Index & Tagline */}
      <div
        className={`flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#a1a1aa] mb-4 font-mono ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-[#e4a853] font-medium tabular-nums">{index}</span>
        <div
          ref={lineRef}
          className="w-8 h-[1px] bg-white/20 origin-left"
        />
        <span>{tagline}</span>
      </div>

      {/* Main Heading with per-word animation */}
      <div className="overflow-hidden" style={{ perspective: '800px' }}>
        <h2
          ref={titleRef}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-editorial-serif tracking-tight text-white leading-[1.1] flex flex-wrap gap-x-[0.3em]"
        >
          {titleWords.map((word, i) => (
            <span
              key={`hw-${i}`}
              className="heading-word inline-block"
              style={{ willChange: 'transform, opacity' }}
            >
              {word}
            </span>
          ))}
        </h2>
      </div>

      {/* Optional Description */}
      {description && (
        <p className="mt-5 text-base sm:text-lg text-[#a1a1aa] leading-relaxed font-light">
          {description}
        </p>
      )}
    </div>
  );
};
