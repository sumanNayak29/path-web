import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';

// ── All available images ──────────────────────────────────────────────────
const ALL_IMAGES = [
  { src: '/plays/kanyadaan/kanyadaanPoster.jpg', label: 'Kanyadaan' },
  { src: '/plays/kanyadaan/kanyadaan1.jpg',       label: 'Kanyadaan' },
  { src: '/plays/kanyadaan/kanyadaan2.jpg',       label: 'Kanyadaan' },
  { src: '/plays/kanyadaan/Kanyadaan3.jpg',       label: 'Kanyadaan' },
  { src: '/plays/kanyadaan/Kanyadaan4.jpg',       label: 'Kanyadaan' },
  { src: '/plays/kanyadaan/Kanyadaan5.jpg',       label: 'Kanyadaan' },
  { src: '/plays/panchi/panchiPoster.jpg',        label: 'Panchi' },
  { src: '/plays/panchi/panchi1.jpg',             label: 'Panchi' },
  { src: '/plays/panchi/panchi2.jpg',             label: 'Panchi' },
  { src: '/plays/panchi/panchi3.jpg',             label: 'Panchi' },
  { src: '/plays/panchi/panchi4.jpg',             label: 'Panchi' },
  { src: '/plays/panchi/panchi5.jpg',             label: 'Panchi' },
  { src: '/plays/wrong-turn/WrongTurnPoster.jpg', label: 'Wrong Turn' },
  { src: '/plays/wrong-turn/WrongTurn1.jpg',      label: 'Wrong Turn' },
  { src: '/plays/wrong-turn/WrongTurn2.jpg',      label: 'Wrong Turn' },
  { src: '/plays/wrong-turn/WrongTurn3.jpg',      label: 'Wrong Turn' },
  { src: '/plays/wrong-turn/WrongTurn4.jpg',      label: 'Wrong Turn' },
  { src: '/plays/wrong-turn/WrongTurn5.jpg',      label: 'Wrong Turn' },
];

// ── Creative bento grid layout (5-col desktop) ────────────────────────────
// colSpan / rowSpan / aspect control the "random magazine" feel.
// All values use standard Tailwind classes so no purge issues.
interface Cell { col: string; aspect: string }

const CELLS: Cell[] = [
  { col: 'col-span-2', aspect: 'aspect-[4/3]'  },   // wide
  { col: 'col-span-1', aspect: 'aspect-[3/4]'  },   // tall
  { col: 'col-span-1', aspect: 'aspect-[3/4]'  },   // tall
  { col: 'col-span-1', aspect: 'aspect-square' },
  { col: 'col-span-1', aspect: 'aspect-[4/3]'  },
  { col: 'col-span-1', aspect: 'aspect-[3/4]'  },   // tall
  { col: 'col-span-1', aspect: 'aspect-square' },
  { col: 'col-span-2', aspect: 'aspect-[16/9]' },   // panoramic
  { col: 'col-span-1', aspect: 'aspect-[3/4]'  },
  { col: 'col-span-1', aspect: 'aspect-square' },
  { col: 'col-span-1', aspect: 'aspect-[4/3]'  },
  { col: 'col-span-2', aspect: 'aspect-[4/3]'  },   // wide
  { col: 'col-span-1', aspect: 'aspect-[3/4]'  },
  { col: 'col-span-1', aspect: 'aspect-square' },
  { col: 'col-span-1', aspect: 'aspect-[4/3]'  },
  { col: 'col-span-1', aspect: 'aspect-square' },
  { col: 'col-span-1', aspect: 'aspect-[3/4]'  },
  { col: 'col-span-2', aspect: 'aspect-[16/9]' },   // panoramic
];

// Spreads initial images evenly across cells, no repeats adjacent
function initCells(): number[] {
  const result: number[] = [];
  for (let i = 0; i < CELLS.length; i++) {
    result.push(i % ALL_IMAGES.length);
  }
  return result;
}

export default function Gallery() {
  const [cellImgs, setCellImgs] = useState<number[]>(initCells);
  const [lightboxImg, setLightboxImg] = useState<number | null>(null); // index into ALL_IMAGES

  // ── Auto-rotate: every 2 s pick 4–6 random cells and fade to a new image ──
  useEffect(() => {
    const t = setInterval(() => {
      setCellImgs(prev => {
        const next = [...prev];
        const swapCount = 4 + Math.floor(Math.random() * 3);
        // shuffle cell indices
        const order = [...Array(CELLS.length).keys()].sort(() => Math.random() - 0.5);
        order.slice(0, swapCount).forEach(ci => {
          let ni: number;
          do { ni = Math.floor(Math.random() * ALL_IMAGES.length); }
          while (ni === prev[ci]);
          next[ci] = ni;
        });
        return next;
      });
    }, 2000);
    return () => clearInterval(t);
  }, []);

  // Lightbox: navigate through ALL_IMAGES
  function prevImg() { setLightboxImg(i => i === null ? null : (i - 1 + ALL_IMAGES.length) % ALL_IMAGES.length); }
  function nextImg() { setLightboxImg(i => i === null ? null : (i + 1) % ALL_IMAGES.length); }

  useEffect(() => {
    if (lightboxImg === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')  prevImg();
      if (e.key === 'ArrowRight') nextImg();
      if (e.key === 'Escape')     setLightboxImg(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxImg]);

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg,#0a0a0a 0%,#0d0505 100%)' }}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[rgba(229,9,20,0.4)] to-transparent" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true }}
          className="mb-10 sm:mb-14"
        >
          <SectionLabel>Behind the Curtain</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Photo <span className="text-[#e50914]">Gallery</span>
          </h2>
          <p className="mt-2 text-[rgba(255,255,255,0.3)] text-xs tracking-widest uppercase">
            ✦ Images rotate every 2 seconds · click to view full size
          </p>
        </motion.div>

        {/* ── Bento grid: 2→3→4→5 cols with varied spans & aspects ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-2.5">
          {CELLS.map((cell, i) => (
            <div
              key={i}
              onClick={() => setLightboxImg(cellImgs[i])}
              className={`group relative overflow-hidden rounded-xl cursor-zoom-in border border-[rgba(255,255,255,0.05)] ${cell.col} ${cell.aspect}`}
            >
              {/* Rotating image with crossfade */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={cellImgs[i]}
                  src={ALL_IMAGES[cellImgs[i]].src}
                  alt={ALL_IMAGES[cellImgs[i]].label}
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Hover overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-2"
                style={{ background: 'linear-gradient(to top, rgba(229,9,20,0.65) 0%, transparent 60%)' }}
              >
                <span className="text-white text-[0.55rem] font-bold tracking-[0.15em] uppercase leading-none">
                  {ALL_IMAGES[cellImgs[i]].label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxImg !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-10 cursor-zoom-out"
            style={{ background: 'rgba(0,0,0,0.93)', backdropFilter: 'blur(10px)' }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={lightboxImg}
                src={ALL_IMAGES[lightboxImg].src}
                alt={ALL_IMAGES[lightboxImg].label}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] max-w-full sm:max-w-[85vw] object-contain rounded-2xl border border-[rgba(255,255,255,0.08)] cursor-default"
              />
            </AnimatePresence>

            {/* Label */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs text-[rgba(255,255,255,0.6)] tracking-widest uppercase"
              style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
              {ALL_IMAGES[lightboxImg].label} · {lightboxImg + 1} / {ALL_IMAGES.length}
            </div>

            {/* Close */}
            <button onClick={() => setLightboxImg(null)} aria-label="Close"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.15)] text-white text-lg flex items-center justify-center hover:bg-[rgba(255,255,255,0.18)] transition-colors">
              ×
            </button>
            {/* Prev */}
            <button onClick={(e) => { e.stopPropagation(); prevImg(); }} aria-label="Previous"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.12)] text-white text-xl flex items-center justify-center hover:bg-[rgba(229,9,20,0.6)] transition-colors">
              ‹
            </button>
            {/* Next */}
            <button onClick={(e) => { e.stopPropagation(); nextImg(); }} aria-label="Next"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.12)] text-white text-xl flex items-center justify-center hover:bg-[rgba(229,9,20,0.6)] transition-colors">
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
