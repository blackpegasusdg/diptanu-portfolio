import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalData } from '../../data/portfolioData';
import { MagneticButton } from '../common/MagneticButton';
import { ScrollRevealText } from '../common/ScrollRevealText';
import { ArrowUpRight, Terminal, Sparkles } from 'lucide-react';
import { GithubIcon, InstagramIcon, LetterboxdIcon } from '../common/BrandIcons';
import { Hero3DCanvas } from '../common/Hero3DCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal: _onOpenResumeModal }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const nameFirstRef = useRef<HTMLDivElement>(null);
  const nameLastRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [activeChip, setActiveChip] = useState<string | null>(null);

  const interactiveChips = [
    { label: 'Python & PyTorch', highlight: 'GNN & TrustLens Core' },
    { label: 'Kotlin & Compose', highlight: 'A10s Walkman Audio Engine' },
    { label: 'C & Java', highlight: 'Systems & Algorithmic Rigor' },
    { label: 'Graph Neural Nets', highlight: 'Relational Fraud Defense' },
  ];

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      // --- CINEMATIC ENTRANCE TIMELINE ---
      const tl = gsap.timeline({ delay: 0.4 });

      // Badge fade in
      tl.from(badgeRef.current, {
        opacity: 0,
        y: -15,
        duration: 0.6,
        ease: 'power3.out',
      });

      // Name characters fly in from scattered positions
      const firstNameChars = nameFirstRef.current?.querySelectorAll('.name-char');
      const lastNameChars = nameLastRef.current?.querySelectorAll('.name-char');

      if (firstNameChars) {
        tl.from(
          firstNameChars,
          {
            y: () => gsap.utils.random(-120, 120),
            x: () => gsap.utils.random(-80, 80),
            rotation: () => gsap.utils.random(-25, 25),
            opacity: 0,
            scale: 0.4,
            duration: 1.2,
            stagger: 0.05,
            ease: 'elastic.out(1, 0.6)',
          },
          '-=0.3'
        );
      }

      if (lastNameChars) {
        tl.from(
          lastNameChars,
          {
            y: () => gsap.utils.random(-100, 100),
            x: () => gsap.utils.random(-60, 60),
            rotation: () => gsap.utils.random(-20, 20),
            opacity: 0,
            scale: 0.5,
            duration: 1,
            stagger: 0.04,
            ease: 'elastic.out(1, 0.55)',
          },
          '-=0.8'
        );
      }

      // Subtitle
      tl.from(
        subtitleRef.current,
        { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      );

      // Actions
      tl.from(
        actionsRef.current,
        { opacity: 0, y: 15, duration: 0.7, ease: 'power3.out' },
        '-=0.4'
      );

      // 3D canvas
      tl.from(
        '.hero-3d-wrapper',
        { scale: 0.85, opacity: 0, duration: 1, ease: 'power3.out' },
        '-=0.6'
      );

      // --- SCROLL-LINKED NAME SPLIT ---
      // As user scrolls, the first and last name drift apart horizontally
      if (nameFirstRef.current && nameLastRef.current) {
        gsap.to(nameFirstRef.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
          x: -80,
          opacity: 0.3,
          ease: 'none',
        });

        gsap.to(nameLastRef.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
          x: 60,
          opacity: 0.3,
          ease: 'none',
        });
      }

      // Scroll indicator fade out
      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '20% top',
            scrub: true,
          },
          opacity: 0,
          y: -20,
          ease: 'none',
        });
      }

      // Parallax the entire hero content on scroll
      gsap.to('.hero-content-inner', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
        y: 100,
        opacity: 0.25,
        ease: 'none',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Split name into individual characters for cinematic entrance
  const renderNameChars = (name: string) =>
    name.split('').map((char, i) => (
      <span
        key={`${name}-${i}`}
        className="name-char inline-block"
        style={{ willChange: 'transform, opacity' }}
      >
        {char}
      </span>
    ));

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[120vh] flex flex-col justify-between pt-28 pb-12 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      <div className="hero-content-inner flex flex-col flex-1 justify-between">
        {/* Top Status & Editorial Mission Stamp */}
        <div ref={badgeRef} className="pt-4 flex flex-wrap items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-3">
            <div
              data-cursor-label="ONLINE"
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#141418]/90 border border-[#27272a] text-xs text-[#a1a1aa] shadow-sm cursor-pointer hover:border-amber-400/40 transition-colors backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="tracking-wide">{personalData.availability}</span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-mono text-white/50 tracking-wider uppercase">
              <Sparkles className="w-2.5 h-2.5 text-amber-400" />
              <span>BEYOND THE INTERFACE</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-[#71717a] font-editorial-display hidden md:inline">
              BUILDING THINGS THAT MATTER
            </span>
            <span className="text-xs uppercase tracking-widest text-[#a1a1aa] font-editorial-display">
              {personalData.locationDetailed}
            </span>
          </div>
        </div>

        {/* Main Hero Split Grid: Typography & 3D Interactive Polytope */}
        <div className="my-auto py-8 md:py-12 z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden mb-2">
              <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#a1a1aa] font-editorial-display flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#e4a853]" />
                <span>Computer Science & Engineering Student / Developer</span>
              </p>
            </div>

            {/* Cinematic Split Name Typography */}
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-editorial-serif tracking-tight text-white leading-[0.95] mt-2 mb-6 select-none will-change-transform">
              <div ref={nameFirstRef} className="block leading-none py-2 overflow-hidden">
                <span className="font-editorial-serif italic cursor-pointer text-white">
                  {renderNameChars('Diptanu')}
                </span>
              </div>
              <div ref={nameLastRef} className="block leading-none py-2 overflow-hidden">
                <span className="font-editorial-serif font-normal cursor-pointer text-white">
                  {renderNameChars('Ghosh')}
                </span>
              </div>
            </h1>

            {/* Subtitle with scroll-linked word illumination */}
            <div className="overflow-hidden" ref={subtitleRef}>
              <ScrollRevealText
                className="max-w-2xl text-base sm:text-lg md:text-xl text-[#d4d4d8] font-light leading-relaxed"
                start="top 95%"
                end="top 50%"
              >
                {`Passionate about Software Systems, Graph Neural Networks, and Applied AI. Engineering real-world solutions grounded in data structures, algorithms, and thoughtful software design.`}
              </ScrollRevealText>
            </div>

            {/* Interactive Responsive Floating Technology Chips */}
            <div className="mt-6 flex flex-wrap gap-2">
              {interactiveChips.map((chip) => (
                <button
                  key={chip.label}
                  data-cursor="magnetic"
                  data-cursor-label="TECH"
                  onClick={() => setActiveChip(activeChip === chip.label ? null : chip.label)}
                  className={`text-xs px-3.5 py-1.5 rounded-full border transition-all duration-200 cursor-pointer active:scale-95 ${
                    activeChip === chip.label
                      ? 'bg-[#e4a853] text-black border-[#e4a853] font-semibold shadow-[0_0_15px_rgba(228,168,83,0.3)]'
                      : 'bg-[#121216]/90 text-[#a1a1aa] border-white/10 hover:border-white/40 hover:text-white backdrop-blur-sm'
                  }`}
                >
                  <span>{chip.label}</span>
                  {activeChip === chip.label && (
                    <span className="ml-2 text-[10px] opacity-80">({chip.highlight})</span>
                  )}
                </button>
              ))}
            </div>

            {/* CTA Buttons with bracket hover */}
            <div ref={actionsRef} className="flex flex-wrap items-center gap-4 mt-8">
              <MagneticButton>
                <a
                  href="#projects"
                  data-cursor="magnetic"
                  data-cursor-label="EXPLORE"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('projects');
                  }}
                  className="bracket-hover group inline-flex items-center gap-2 px-6 py-3.5 bg-white text-black rounded-none text-xs uppercase tracking-wider font-medium hover:bg-[#e4a853] active:scale-95 transition-all duration-200"
                >
                  <span className="bracket bracket-left font-normal text-black/40 group-hover:text-black">[</span>
                  <span>Explore My Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span className="bracket bracket-right font-normal text-black/40 group-hover:text-black">]</span>
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  data-cursor="magnetic"
                  data-cursor-label="CONTACT"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('contact');
                  }}
                  className="bracket-hover group inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 text-white rounded-none text-xs uppercase tracking-wider hover:border-white/60 active:scale-95 transition-all duration-200"
                >
                  <span className="bracket bracket-left text-white/30 group-hover:text-[#e4a853]">[</span>
                  <span>Get In Touch</span>
                  <span className="bracket bracket-right text-white/30 group-hover:text-[#e4a853]">]</span>
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: 3D Polytope */}
          <div className="lg:col-span-5 flex items-center justify-center relative hero-3d-wrapper">
            <Hero3DCanvas />
          </div>
        </div>

        {/* Bottom: Social Links & Scroll Indicator */}
        <div className="flex items-end justify-between z-10 gap-6">
          <div className="flex items-center gap-5">
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="magnetic"
              data-cursor-label="GITHUB"
              className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#a1a1aa] hover:text-white transition-colors py-1"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={personalData.socials.letterboxd}
              target="_blank"
              rel="noreferrer"
              data-cursor="magnetic"
              data-cursor-label="MOVIES"
              className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#a1a1aa] hover:text-[#00e054] transition-colors py-1"
            >
              <LetterboxdIcon className="w-3.5 h-3.5" />
              <span>Letterboxd</span>
            </a>
            <a
              href={personalData.socials.instagram}
              target="_blank"
              rel="noreferrer"
              data-cursor="magnetic"
              data-cursor-label="INSTA"
              className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#a1a1aa] hover:text-[#e1306c] transition-colors py-1"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
          </div>

          {/* Animated Scroll Indicator */}
          <div ref={scrollIndicatorRef} className="flex items-center gap-4">
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/40 hidden md:inline">
              SCROLL TO EXPLORE
            </span>
            <button
              onClick={() => scrollTo('about')}
              data-cursor="magnetic"
              data-cursor-label="DOWN"
              className="group flex items-center gap-2 text-xs uppercase tracking-widest text-[#71717a] hover:text-white transition-colors cursor-pointer"
            >
              <span>Scroll</span>
              <div className="w-5 h-8 rounded-full border border-[#3f3f46] flex items-start justify-center p-1 group-hover:border-amber-400 transition-colors">
                <span className="w-1 h-2 rounded-full bg-white group-hover:bg-amber-400 transition-colors animate-bounce" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
