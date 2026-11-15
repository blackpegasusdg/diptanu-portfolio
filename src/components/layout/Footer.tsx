import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalData } from '../../data/portfolioData';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, InstagramIcon, LetterboxdIcon } from '../common/BrandIcons';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const [time, setTime] = useState('');
  const footerRef = useRef<HTMLElement>(null);
  const bigTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-IN', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll-linked reveal for large footer text
  useEffect(() => {
    if (!footerRef.current || !bigTextRef.current) return;

    const ctx = gsap.context(() => {
      const chars = bigTextRef.current?.querySelectorAll('.footer-char');
      if (chars && chars.length > 0) {
        gsap.from(chars, {
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 0.6,
          },
          y: 80,
          opacity: 0,
          rotationX: 45,
          stagger: 0.03,
          ease: 'power3.out',
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderChars = (text: string) =>
    text.split('').map((char, i) => (
      <span
        key={`fc-${i}`}
        className="footer-char inline-block"
        style={{ willChange: 'transform, opacity' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));

  return (
    <footer ref={footerRef} className="relative bg-[#070709] text-[#a1a1aa] overflow-hidden">
      {/* Large Display Text — Connected visual identity */}
      <div className="border-t border-white/5 pt-20 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div ref={bigTextRef} className="mb-16">
          <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/20 mb-4">
            Let's build something
          </p>
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-editorial-serif text-white leading-[0.9] tracking-tight">
            <span className="block italic">{renderChars('Together')}</span>
          </h2>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          {/* Brand info */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <span className="text-xl font-editorial-serif tracking-tight text-white italic">
                {personalData.name}
              </span>
              <p className="mt-3 text-sm text-[#71717a] max-w-sm font-light leading-relaxed">
                Computer Science & Engineering Student & Developer crafting software with architectural clarity and modern intelligence.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 text-xs text-[#71717a]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>India (IST): <strong className="text-[#f4f4f5] font-mono tabular-nums">{time || '07:30 PM'}</strong></span>
            </div>
          </div>

          {/* Quick Links with bracket hover */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/25 mb-5 font-mono">
              Index
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'About', href: '#about' },
                { label: 'Skills', href: '#skills' },
                { label: 'Projects', href: '#projects' },
                { label: 'Exploring', href: '#learning' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor="magnetic"
                    className="bracket-hover text-[#a1a1aa] hover:text-white transition-colors"
                  >
                    <span className="bracket bracket-left text-white/20">[</span>
                    <span>{link.label}</span>
                    <span className="bracket bracket-right text-white/20">]</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-5">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/25 mb-5 font-mono">
              Online
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="magnetic"
                data-cursor-label="GITHUB"
                className="group flex items-center justify-between p-3 border border-white/5 hover:border-white/20 transition-all text-sm text-[#f4f4f5]"
              >
                <span className="flex items-center gap-3">
                  <GithubIcon className="w-4 h-4 text-[#a1a1aa] group-hover:text-white transition-colors" />
                  <span>GitHub</span>
                </span>
                <span className="text-xs text-[#71717a] group-hover:text-white font-mono">@blackpegasusdg</span>
              </a>
              <a
                href={personalData.socials.letterboxd}
                target="_blank"
                rel="noreferrer"
                data-cursor="magnetic"
                data-cursor-label="MOVIES"
                className="group flex items-center justify-between p-3 border border-white/5 hover:border-[#00e054]/30 transition-all text-sm text-[#f4f4f5]"
              >
                <span className="flex items-center gap-3">
                  <LetterboxdIcon className="w-4 h-4" />
                  <span>Letterboxd</span>
                </span>
                <span className="text-xs text-[#71717a] group-hover:text-white font-mono">@blackpegasusdg</span>
              </a>
              <a
                href={personalData.socials.instagram}
                target="_blank"
                rel="noreferrer"
                data-cursor="magnetic"
                data-cursor-label="INSTA"
                className="group flex items-center justify-between p-3 border border-white/5 hover:border-[#e1306c]/30 transition-all text-sm text-[#f4f4f5]"
              >
                <span className="flex items-center gap-3">
                  <InstagramIcon className="w-4 h-4 text-[#a1a1aa] group-hover:text-[#e1306c] transition-colors" />
                  <span>Instagram</span>
                </span>
                <span className="text-xs text-[#71717a] group-hover:text-white font-mono">@_ghosh.d_</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717a]">
          <p>© {new Date().getFullYear()} Diptanu Ghosh. Built with React, TypeScript & GSAP.</p>
          <button
            onClick={scrollToTop}
            data-cursor="magnetic"
            data-cursor-label="TOP"
            className="bracket-hover text-white/60 hover:text-white transition-colors group cursor-pointer"
          >
            <span className="bracket bracket-left text-white/20">[</span>
            <span className="flex items-center gap-1.5">
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
            </span>
            <span className="bracket bracket-right text-white/20">]</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
