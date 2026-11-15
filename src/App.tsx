import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MouseProvider } from './hooks/useMousePosition';
import { CustomCursor } from './components/common/CustomCursor';
import { Preloader } from './components/common/Preloader';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Exploring } from './components/sections/Exploring';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';
import { ResumeModal } from './components/common/ResumeModal';
import { KineticMarquee } from './components/common/KineticMarquee';
import { DitheredPortraitCanvas } from './components/common/DitheredPortraitCanvas';

gsap.registerPlugin(ScrollTrigger);

// Check for reduced motion preference
const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.8,
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Scroll progress bar indicator
    if (progressBarRef.current) {
      gsap.to(progressBarRef.current, {
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
        scaleX: 1,
        ease: 'none',
      });
    }

    // Smooth background color transitions scrubbed to scroll
    if (mainRef.current) {
      const sectionColors = [
        { id: 'home', bg: '#070709' },
        { id: 'about', bg: '#08091a' },
        { id: 'skills', bg: '#070d18' },
        { id: 'projects', bg: '#0c0c14' },
        { id: 'learning', bg: '#0a0916' },
        { id: 'contact', bg: '#060608' },
      ];

      sectionColors.forEach(({ id, bg }) => {
        const el = document.getElementById(id);
        if (el && mainRef.current) {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 60%',
            end: 'top 20%',
            scrub: 0.6,
            onUpdate: (self) => {
              if (mainRef.current) {
                const prevIdx = sectionColors.findIndex((s) => s.id === id) - 1;
                const prevBg = prevIdx >= 0 ? sectionColors[prevIdx].bg : '#070709';
                mainRef.current.style.backgroundColor = gsap.utils.interpolate(
                  prevBg,
                  bg,
                  self.progress
                ) as string;
              }
            },
          });
        }
      });
    }

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  const marqueeKeywords = [
    'Systems Architecture',
    'Graph Neural Networks',
    'Retrieval-Augmented Generation',
    'Kotlin & Jetpack Compose',
    'Algorithmic Rigor',
    'Agentic AI Workflows',
  ];

  return (
    <MouseProvider>
      <div
        ref={mainRef}
        className="relative min-h-screen bg-[#070709] text-[#f4f4f5] selection:bg-[#27272a] selection:text-white"
      >
        {/* Precision Top Scroll Progress Bar */}
        <div
          ref={progressBarRef}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#e4a853] z-[60] origin-left scale-x-0 shadow-[0_0_10px_#e4a853]"
        />

        {/* Film grain noise overlay — KODE atmosphere */}
        {!prefersReducedMotion && <div className="noise-grain" />}

        {/* Editorial subtle grid background */}
        <div className="fixed inset-0 pointer-events-none bg-editorial-grid z-0 opacity-30" />

        {/* Scroll-Driven Black & White Dithered Portrait Background */}
        <DitheredPortraitCanvas />

        {/* Intro Preloader */}
        {loading && <Preloader onComplete={() => setLoading(false)} />}

        {/* Desktop Magnetic Custom Cursor */}
        <CustomCursor />

        {/* Sticky Editorial Navigation */}
        <Navbar onOpenResumeModal={() => setResumeModalOpen(true)} />

        {/* Main Content Sections */}
        <main className="relative z-10 flex flex-col">
          <Hero onOpenResumeModal={() => setResumeModalOpen(true)} />
          <KineticMarquee items={marqueeKeywords} />
          <About />
          <Skills />
          <Projects />
          <Exploring />
          <Education />
          <Contact />
        </main>

        {/* Minimalist Editorial Footer */}
        <Footer />

        {/* Interactive Resume View & Print Modal */}
        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>
    </MouseProvider>
  );
};

export default App;
