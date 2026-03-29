import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Play } from '../../data/plays';

interface Props {
  play: Play;
  onClose: () => void;
}

export default function PlaySlideshow({ play, onClose }: Props) {
  const images = play.gallery ?? [];
  const [idx, setIdx]         = useState(0);
  const [dir, setDir]         = useState<1 | -1>(1);
  const [paused, setPaused]   = useState(false);

  const goTo = useCallback((next: number, direction: 1 | -1) => {
    setDir(direction);
    setIdx((next + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => goTo(idx + 1,  1), [idx, goTo]);
  const prev = useCallback(() => goTo(idx - 1, -1), [idx, goTo]);

  // Auto-advance every 4 s
  useEffect(() => {
    if (paused || images.length <= 1) return;
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [paused, next, images.length]);

  // Keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'Escape')     onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [next, prev, onClose]);

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const variants = {
    enter: (d: number) => ({ x: d * 60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:  (d: number) => ({ x: d * -60, opacity: 0 }),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-8"
      style={{ background: 'rgba(0,0,0,0.94)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      {/* ── Modal box ── */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }} transition={{ duration: 0.28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden"
        style={{ background: '#0f0d0c', border: '1px solid rgba(255,255,255,0.08)' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[rgba(255,255,255,0.07)] shrink-0">
          <div>
            <span className="text-[0.6rem] tracking-[0.15em] uppercase text-[#e50914] font-semibold">
              {play.genre} · {play.year}
            </span>
            <h2 className="text-base sm:text-lg font-bold text-white leading-none mt-0.5">
              {play.title}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {/* Counter */}
            <span className="text-[rgba(255,255,255,0.3)] text-xs font-mono">
              {idx + 1} / {images.length}
            </span>
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close slideshow"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors text-lg leading-none"
            >
              ×
            </button>
          </div>
        </div>

        {/* ── Image stage ── */}
        <div className="relative flex-1 overflow-hidden bg-black" style={{ minHeight: '50vh' }}>
          <AnimatePresence custom={dir} mode="wait">
            <motion.img
              key={idx}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32 }}
              src={images[idx]}
              alt={`${play.title} — shot ${idx + 1}`}
              className="absolute inset-0 w-full h-full object-contain"
            />
          </AnimatePresence>

          {/* Prev button */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white text-xl font-light bg-[rgba(0,0,0,0.5)] border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(229,9,20,0.7)] transition-colors"
          >
            ‹
          </button>

          {/* Next button */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white text-xl font-light bg-[rgba(0,0,0,0.5)] border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(229,9,20,0.7)] transition-colors"
          >
            ›
          </button>
        </div>

        {/* ── Dot indicators ── */}
        <div className="flex items-center justify-center gap-1.5 py-3 shrink-0 border-t border-[rgba(255,255,255,0.06)]">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > idx ? 1 : -1)}
              aria-label={`Go to image ${i + 1}`}
              className={[
                'rounded-full transition-all duration-300',
                i === idx
                  ? 'w-5 h-1.5 bg-[#e50914]'
                  : 'w-1.5 h-1.5 bg-[rgba(255,255,255,0.25)] hover:bg-[rgba(255,255,255,0.5)]',
              ].join(' ')}
            />
          ))}
        </div>

        {/* ── Thumbnail strip ── */}
        {images.length > 1 && (
          <div className="hidden sm:flex gap-2 px-4 pb-4 pt-2 overflow-x-auto shrink-0" style={{ scrollbarWidth: 'thin' }}>
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > idx ? 1 : -1)}
                className={[
                  'shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-200',
                  i === idx
                    ? 'border-[#e50914] opacity-100 scale-105'
                    : 'border-transparent opacity-45 hover:opacity-70',
                ].join(' ')}
                style={{ width: 64, height: 45 }}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* ── Description ── */}
        {play.description && (
          <div className="px-5 pb-4 pt-1 shrink-0 border-t border-[rgba(255,255,255,0.06)]">
            <p className="text-[rgba(255,255,255,0.45)] text-xs leading-relaxed">{play.description}</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
