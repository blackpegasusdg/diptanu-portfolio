import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalData } from '../../data/portfolioData';
import { FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  onOpenResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home', index: '01' },
    { label: 'About', href: '#about', id: 'about', index: '02' },
    { label: 'Skills', href: '#skills', id: 'skills', index: '03' },
    { label: 'Projects', href: '#projects', id: 'projects', index: '04' },
    { label: 'Exploring', href: '#learning', id: 'learning', index: '05' },
    { label: 'Contact', href: '#contact', id: 'contact', index: '06' },
  ];

  // Section spy
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
      const sections = navLinks.map((l) => document.getElementById(l.id));
      const scrollPos = window.scrollY + 220;
      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menu open/close animation
  useEffect(() => {
    if (!overlayRef.current) return;

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(overlayRef.current, {
        clipPath: 'inset(0 0 0% 0)',
        duration: 0.6,
        ease: 'power3.inOut',
      });
      // Staggered menu items entrance
      gsap.fromTo(
        menuItemsRef.current.filter(Boolean),
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          delay: 0.25,
          duration: 0.7,
          ease: 'power3.out',
        }
      );
      // Divider line
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, delay: 0.4, duration: 0.8, ease: 'power3.out' }
        );
      }
    } else {
      document.body.style.overflow = '';
      gsap.to(overlayRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.5,
        ease: 'power3.inOut',
      });
    }
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };


  return (
    <>
      {/* Minimal floating navigation pill */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? 'py-3' : 'py-5 md:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
          {/* Brand monogram */}
          <a
            href="#home"
            data-cursor="magnetic"
            data-cursor-label="HOME"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="group flex items-center gap-3 cursor-pointer select-none z-50"
          >
            <span
              className={`w-10 h-10 rounded-full flex items-center justify-center font-editorial-display font-bold text-sm tracking-tighter transition-all duration-300 ${
                isScrolled
                  ? 'bg-[#18181c]/90 border border-[#27272a] text-white backdrop-blur-md'
                  : 'bg-transparent border border-white/10 text-white'
              } group-hover:border-[#e4a853]/60 group-hover:scale-105`}
            >
              DG
            </span>
          </a>

          {/* Desktop: Section progress dots */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                data-cursor="magnetic"
                data-cursor-label={link.label.toUpperCase()}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="group relative p-2 cursor-pointer"
              >
                <span
                  className={`block w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    activeSection === link.id
                      ? 'bg-[#e4a853] scale-150 shadow-[0_0_8px_#e4a853]'
                      : 'bg-white/25 group-hover:bg-white/60 group-hover:scale-125'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Hamburger / Menu trigger */}
          <div className="flex items-center gap-3 z-50">
            <button
              onClick={onOpenResumeModal}
              data-cursor="magnetic"
              data-cursor-label="RESUME"
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer active:scale-95 bracket-hover ${
                isScrolled
                  ? 'text-[#a1a1aa] hover:text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <span className="bracket bracket-left">[</span>
              <FileText className="w-3 h-3" />
              <span>Resume</span>
              <span className="bracket bracket-right">]</span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              data-cursor="magnetic"
              data-cursor-label={menuOpen ? 'CLOSE' : 'MENU'}
              className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer z-50 group"
              aria-label="Toggle navigation menu"
            >
              <span
                className={`block w-5 h-[1.5px] bg-white transition-all duration-300 origin-center ${
                  menuOpen ? 'rotate-45 translate-y-[4.5px]' : 'group-hover:w-6'
                }`}
              />
              <span
                className={`block w-5 h-[1.5px] bg-white transition-all duration-300 origin-center ${
                  menuOpen ? '-rotate-45 -translate-y-[4.5px]' : 'group-hover:w-4'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-40 bg-[#070709] text-white flex flex-col"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 max-w-5xl">
          {/* Section index indicator */}
          <div className="mb-8 flex items-center gap-4">
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/30">
              Navigation
            </span>
            <div
              ref={lineRef}
              className="flex-1 h-[1px] bg-white/10 origin-left"
            />
          </div>

          {/* Menu links with large editorial typography */}
          <nav className="flex flex-col gap-1 md:gap-2">
            {navLinks.map((link, idx) => (
              <a
                key={link.id}
                ref={(el) => { menuItemsRef.current[idx] = el; }}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`group flex items-center justify-between py-3 md:py-4 border-b border-white/5 cursor-pointer transition-colors duration-300 ${
                  activeSection === link.id
                    ? 'text-[#e4a853]'
                    : 'text-white/70 hover:text-white'
                }`}
                style={{ opacity: 0 }}
              >
                <div className="flex items-baseline gap-4 md:gap-6">
                  <span className="text-xs font-mono text-white/25 tabular-nums">
                    {link.index}
                  </span>
                  <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-editorial-serif tracking-tight group-hover:translate-x-4 transition-transform duration-300">
                    {link.label}
                  </span>
                </div>
                <span
                  className={`text-xs font-mono uppercase tracking-widest transition-opacity duration-300 ${
                    activeSection === link.id ? 'opacity-100 text-[#e4a853]' : 'opacity-0 group-hover:opacity-50'
                  }`}
                >
                  {activeSection === link.id ? 'Current' : 'Go →'}
                </span>
              </a>
            ))}
          </nav>

          {/* Bottom info row */}
          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setTimeout(onOpenResumeModal, 400);
                }}
                className="bracket-hover text-xs text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <span className="bracket bracket-left">[</span>
                <span>View Resume</span>
                <span className="bracket bracket-right">]</span>
              </button>
            </div>
            <div className="flex items-center gap-6 text-xs text-white/30">
              <span>{personalData.locationDetailed}</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
