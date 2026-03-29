import { useEffect, useState } from 'react';
import Button from '../ui/Button';
import SectionLabel from '../ui/SectionLabel';

export default function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('/homeImage.jpg')" }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/55 to-[#0a0a0a]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(229,9,20,0.12)_0%,transparent_65%)]" />

      {/* Decorative vertical lines — hidden on small screens */}
      <div className="hidden lg:block absolute left-[8%] inset-y-0 w-px bg-gradient-to-b from-transparent via-[rgba(229,9,20,0.4)] to-transparent opacity-50" />
      <div className="hidden lg:block absolute right-[8%] inset-y-0 w-px bg-gradient-to-b from-transparent via-[rgba(229,9,20,0.4)] to-transparent opacity-50" />

      {/* Content */}
      <div
        className={[
          'relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto',
          'transition-all duration-[900ms]',
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6',
        ].join(' ')}
      >
        <div className="mb-5 sm:mb-6">
          <SectionLabel>Est. 1996 · Jamshedpur</SectionLabel>
        </div>

        {/* Logo mark */}
        <div className="flex justify-center mb-5 sm:mb-6">
          <img
            src="/logo.png"
            alt="PATH Theatre"
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full object-cover"
            style={{ boxShadow: '0 0 0 3px rgba(229,9,20,0.5), 0 0 40px rgba(229,9,20,0.25)' }}
          />
        </div>

        {/* Giant title */}
        <h1
          className="text-[4.5rem] sm:text-[6rem] md:text-[8rem] lg:text-[9.5rem] leading-[0.9] text-white font-normal tracking-widest mb-3 sm:mb-4"
          style={{
            fontFamily: "'Bebas Neue', cursive",
            textShadow: '0 0 80px rgba(229,9,20,0.28)',
          }}
        >
          P<span className="text-[#e50914]">.</span>
          A<span className="text-[#e50914]">.</span>
          T<span className="text-[#e50914]">.</span>
          H
        </h1>

        {/* Tagline */}
        <p className="text-[0.6rem] sm:text-[0.75rem] md:text-[0.85rem] tracking-[0.3em] sm:tracking-[0.4em] text-[rgba(255,255,255,0.5)] uppercase font-normal mb-6 sm:mb-7">
          People's Association for Theatre
        </p>

        {/* Body */}
        <p className="max-w-sm sm:max-w-md mx-auto text-sm sm:text-base md:text-lg text-[rgba(255,255,255,0.65)] leading-relaxed font-light mb-8 sm:mb-10">
          Three decades of bringing stories to life — on the stage, for the people.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button href="#plays" variant="primary" className="w-full sm:w-auto text-sm sm:text-base px-7 py-3.5">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Explore Shows
          </Button>
          <Button href="#about" variant="ghost" className="w-full sm:w-auto text-sm sm:text-base px-7 py-3.5">
            Our Story
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
        <span className="text-[0.55rem] tracking-[0.25em] uppercase text-white">Scroll</span>
        <div className="w-px h-8 sm:h-10 bg-gradient-to-b from-white/60 to-transparent" />
      </div>
    </section>
  );
}
