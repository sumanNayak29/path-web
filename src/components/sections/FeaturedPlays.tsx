import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { plays, type Play } from '../../data/plays';
import SectionLabel from '../ui/SectionLabel';
import PlaySlideshow from '../ui/PlaySlideshow';

export default function FeaturedPlays() {
  const [activePlay, setActivePlay] = useState<Play | null>(null);

  function openPlay(play: Play) {
    // Only open slideshow if images are present
    if (play.gallery && play.gallery.length > 0) setActivePlay(play);
  }

  return (
    <>
      <section
        id="plays"
        className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 bg-[#0a0a0a] overflow-hidden"
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[rgba(229,9,20,0.4)] to-transparent" />

        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="mb-10 sm:mb-14"
          >
            <SectionLabel>On Stage</SectionLabel>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Featured <span className="text-[#e50914]">Plays</span>
            </h2>
          </motion.div>

          {/* Card grid: 1 col → 2 col → 3 col */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {plays.map((play, i) => {
              const hasGallery = (play.gallery?.length ?? 0) > 0;
              return (
                <motion.div
                  key={play.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover="hover"
                  onClick={() => openPlay(play)}
                  className={[
                    'relative rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.07)]',
                    'aspect-[3/4]',
                    hasGallery ? 'cursor-pointer' : 'cursor-default',
                  ].join(' ')}
                  role={hasGallery ? 'button' : undefined}
                  aria-label={hasGallery ? `View ${play.title} photo gallery` : undefined}
                  tabIndex={hasGallery ? 0 : undefined}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openPlay(play); }}
                >
                  {/* Poster image */}
                  <motion.img
                    src={play.image}
                    alt={play.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    variants={{ hover: { scale: 1.07 } }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* Animated red bottom bar */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-[#e50914] to-[#ff4d57]"
                    style={{ width: '0%' }}
                    variants={{ hover: { width: '100%' } }}
                    transition={{ duration: 0.35 }}
                  />

                  {/* Bottom text */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="text-[0.6rem] sm:text-[0.65rem] tracking-[0.15em] uppercase font-semibold text-[#e50914] mb-1">
                      {play.genre ?? 'Production'} {play.year ? `· ${play.year}` : ''}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {play.title}
                    </h3>
                    {hasGallery && (
                      <p className="text-[0.6rem] text-[rgba(255,255,255,0.45)] mt-1 flex items-center gap-1">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                          <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/>
                        </svg>
                        {play.gallery!.length} photos · click to view
                      </p>
                    )}
                  </div>

                  {/* Gallery icon (top-right badge) — only when photos exist */}
                  {hasGallery && (
                    <motion.div
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[rgba(0,0,0,0.55)] border border-[rgba(255,255,255,0.15)] backdrop-blur-sm flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      variants={{ hover: { opacity: 1 } }}
                      transition={{ duration: 0.2 }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/>
                      </svg>
                    </motion.div>
                  )}

                  {/* Play / expand icon (centre) */}
                  {hasGallery && (
                    <motion.div
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[rgba(229,9,20,0.85)] flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.7 }}
                      variants={{ hover: { opacity: 1, scale: 1 } }}
                      transition={{ duration: 0.22 }}
                    >
                      {/* Photos icon */}
                      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/>
                      </svg>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Slideshow Modal ── */}
      <AnimatePresence>
        {activePlay && (
          <PlaySlideshow
            play={activePlay}
            onClose={() => setActivePlay(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
