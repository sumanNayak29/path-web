import { useState } from 'react';
import { useScrolled } from '../../hooks/useScrolled';
import type { NavLink } from '../../types';

const NAV_LINKS: NavLink[] = [
  { label: 'Home',    href: '#home' },
  { label: 'About',   href: '#about' },
  { label: 'People',  href: '#people' },
  { label: 'Plays',   href: '#plays' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reel',    href: '#reel' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const scrolled  = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-[100]',
        'transition-all duration-400',
        scrolled
          ? 'bg-[rgba(10,10,10,0.92)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]'
          : 'bg-transparent border-b border-transparent',
      ].join(' ')}
    >
      {/* ── Main bar ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 no-underline shrink-0 group">
          {/* Circular logo mark */}
          <img
            src="/logo.png"
            alt="PATH Theatre logo"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
            style={{ boxShadow: '0 0 0 1.5px rgba(229,9,20,0.4)' }}
          />
          {/* Wordmark */}
          <div className="flex flex-col leading-none">
            <span
              className="text-2xl sm:text-2xl font-normal tracking-wider text-white"
              style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.12em' }}
            >
              <span className="text-[#e50914]">P</span>ATH
            </span>
            <span className="hidden sm:block text-[0.5rem] text-[rgba(255,255,255,0.3)] font-medium tracking-[0.14em] uppercase mt-0.5">
              People's Association for Theatre
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[rgba(255,255,255,0.6)] hover:text-white hover:bg-[rgba(255,255,255,0.07)] text-xs font-medium tracking-wider uppercase px-3 py-2 rounded-lg transition-all duration-200 no-underline"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-3 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-br from-[#e50914] to-[#b00710] hover:opacity-90 transition-opacity no-underline"
          >
            Join Us
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col items-center justify-center gap-[5px] w-9 h-9 rounded-lg bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] transition-colors hover:bg-[rgba(255,255,255,0.1)]"
        >
          <span className={`block h-[1.5px] rounded-full transition-all duration-300 ${open ? 'w-[14px] bg-[#e50914]' : 'w-[17px] bg-white'}`} />
          <span className={`block h-[1.5px] rounded-full transition-all duration-300 ${open ? 'w-[14px] bg-[#e50914]' : 'w-[17px] bg-white'}`} />
          <span className={`block h-[1.5px] rounded-full transition-all duration-300 ${open ? 'w-[8px]  bg-[#e50914]' : 'w-[17px] bg-white'}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={[
          'md:hidden overflow-hidden transition-all duration-300',
          'bg-[rgba(10,10,10,0.97)] border-t border-[rgba(255,255,255,0.06)]',
          open ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0',
        ].join(' ')}
      >
        <nav className="flex flex-col px-4 pb-4 pt-2 gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[rgba(255,255,255,0.7)] hover:text-white text-sm font-medium py-3 px-3 border-b border-[rgba(255,255,255,0.05)] last:border-b-0 no-underline transition-colors hover:bg-[rgba(255,255,255,0.04)] rounded-lg"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 text-center py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-br from-[#e50914] to-[#b00710] no-underline"
          >
            Join Us
          </a>
        </nav>
      </div>
    </header>
  );
}
