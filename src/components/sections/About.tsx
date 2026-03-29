import { motion } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import Button from '../ui/Button';
import type { StatItem } from '../../types';

const STATS: StatItem[] = [
  { value: '30+', label: 'Years on Stage' },
  { value: '100+', label: 'Productions' },
  { value: '1996', label: 'Founded' },
  { value: 'National', label: 'Recognition' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
  viewport: { once: true },
});

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg,#0a0a0a 0%,#0d0808 100%)' }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(229,9,20,0.05),transparent_65%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* ── Left: text ── */}
          <motion.div {...fadeUp(0)}>
            <SectionLabel>Who We Are</SectionLabel>

            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-5 sm:mb-6"
            >
              Our <span className="text-[#e50914]">Story</span>
            </h2>

            <p className="text-[rgba(255,255,255,0.55)] leading-relaxed text-sm sm:text-base mb-4">
              PATH — People's Association for Theatre — is one of Jamshedpur's most respected
              theatre groups, founded in{' '}
              <strong className="text-[#e50914] font-semibold">1996</strong>. For over three
              decades, we have brought stories to life through drama, art, and live performance.
            </p>
            <p className="text-[rgba(255,255,255,0.42)] leading-relaxed text-sm sm:text-base mb-8">
              From timeless Hindi classics to bold experimental works, PATH has performed and
              competed at national levels — driven by the belief that theatre is a mirror held up to
              society.
            </p>
            <p className="text-[rgba(255,255,255,0.42)] leading-relaxed text-sm sm:text-base mb-8">
              Our motto — “कला से सधेगा कल” — reflects our belief that art can shape a better tomorrow.
            </p>


            <Button href="#plays" variant="primary">
              Discover Our Plays
            </Button>
          </motion.div>

          {/* ── Right: stats grid ── */}
          <motion.div
            {...fadeUp(0.15)}
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                {...fadeUp(0.08 * i)}
                className="rounded-2xl p-5 sm:p-6 text-center bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] backdrop-blur-sm hover:border-[rgba(229,9,20,0.3)] transition-colors duration-300"
              >
                <div
                  className="text-3xl sm:text-4xl md:text-[2.6rem] leading-none font-normal text-[#e50914] mb-2"
                  style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}
                >
                  {s.value}
                </div>
                <div className="text-[0.65rem] sm:text-xs text-[rgba(255,255,255,0.4)] font-medium tracking-widest uppercase">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
