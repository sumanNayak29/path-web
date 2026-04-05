import { motion } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';

// ── Data ────────────────────────────────────────────────────────────────────
// Add a photo path once images are available (drop in public/people/).
// Leave `photo` empty to show the initials avatar fallback.
interface Person {
  name: string;
  role: string;
  since?: string;
  bio?: string;
  photo?: string;
  isFounder?: boolean;
}

const PEOPLE: Person[] = [
  {
    name: 'MD. Nizam',
    role: 'Founder',
    since: '1996',
    bio: 'The visionary who gave theatre a home in Jamshedpur. MD. Nizam founded PATH in 1996 with the belief that the stage is the most honest mirror held up to society.',
    photo: '/peoples/nizam.jpg',
    isFounder: true,
  },
  {
    name: 'Member Name',
    role: 'Co-Founder',
    since: '1996',
    bio: 'A pillar of PATH since its earliest days, shaping the artistic direction and community spirit of the group.',
    photo: '',
  },
  {
    name: 'Member Name',
    role: 'President',
    since: '2015',
    bio: 'Leading PATH into its third decade with passion, dedication, and an unwavering commitment to live theatre.',
    photo: '',
  },
  {
    name: 'Member Name',
    role: 'Director',
    since: '2010',
    bio: 'Brings complex stories to the stage with a unique directorial vision that has earned national acclaim.',
    photo: '',
  },
  {
    name: 'Member Name',
    role: 'Lead Actor',
    since: '2012',
    bio: 'A commanding stage presence whose performances have captivated audiences across Jharkhand and beyond.',
    photo: '',
  },
  {
    name: 'Member Name',
    role: 'Production Head',
    since: '2018',
    bio: 'The creative force behind every set, costume, and design detail that makes PATH productions come alive.',
    photo: '',
  },
];

// ── Helpers ─────────────────────────────────────────────────────────────────
function initials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

// ── Avatar ───────────────────────────────────────────────────────────────────
function Avatar({
  person,
  size = 'md',
}: {
  person: Person;
  size?: 'lg' | 'md' | 'sm';
}) {
  const dim =
    size === 'lg' ? 'w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40'
      : size === 'md' ? 'w-20 h-20 sm:w-24 sm:h-24'
        : 'w-14 h-14';

  const textSize =
    size === 'lg' ? 'text-4xl sm:text-5xl'
      : size === 'md' ? 'text-2xl sm:text-3xl'
        : 'text-lg';

  const ring = person.isFounder
    ? 'ring-4 ring-[#e50914] ring-offset-4 ring-offset-[#0a0a0a]'
    : 'ring-2 ring-[rgba(229,9,20,0.25)] ring-offset-2 ring-offset-[#0a0a0a]';

  return (
    <div
      className={`${dim} ${ring} rounded-full overflow-hidden shrink-0`}
      style={{ background: 'linear-gradient(135deg, #1a0a0a 0%, #2d1010 100%)' }}
    >
      {person.photo ? (
        <img
          src={person.photo}
          alt={person.name}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div className={`w-full h-full flex items-center justify-center ${textSize} font-bold text-[rgba(229,9,20,0.6)]`}
          style={{ fontFamily: "'Bebas Neue', cursive" }}
        >
          {initials(person.name)}
        </div>
      )}
    </div>
  );
}

// ── Main Section ─────────────────────────────────────────────────────────────
export default function People() {
  const founder = PEOPLE.find((p) => p.isFounder)!;
  const rest: Person[] = []
  // PEOPLE.filter((p) => !p.isFounder);

  return (
    <section
      id="people"
      className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #0d0505 60%, #0a0a0a 100%)' }}
    >
      {/* Top accent */}
      <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[rgba(229,9,20,0.35)] to-transparent" />

      {/* Ambient red glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 10%, rgba(229,9,20,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true }}
          className="mb-14 sm:mb-20"
        >
          <SectionLabel>The People</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Faces of <span className="text-[#e50914]">PATH</span>
          </h2>
          <p className="mt-3 text-[rgba(255,255,255,0.45)] text-sm sm:text-base max-w-xl">
            The passionate individuals who have shaped three decades of theatre in Jamshedpur.
          </p>
        </motion.div>

        {/* ── FOUNDER — full-width feature card ── */}
        <motion.div
          initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }} viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden mb-10 sm:mb-14"
          style={{
            background: 'linear-gradient(135deg, #1a0606 0%, #130404 60%, #0f0303 100%)',
            border: '1px solid rgba(229,9,20,0.18)',
            boxShadow: '0 0 60px rgba(229,9,20,0.08), inset 0 1px 0 rgba(229,9,20,0.12)',
          }}
        >
          {/* Decorative quote mark */}
          <div
            aria-hidden
            className="absolute top-4 right-6 sm:right-10 text-[10rem] sm:text-[14rem] leading-none font-serif select-none pointer-events-none"
            style={{ color: 'rgba(229,9,20,0.05)', fontFamily: 'Georgia, serif' }}
          >
            "
          </div>


          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-7 sm:gap-10 p-7 sm:p-10">
            {/* Avatar + Founder badge below it */}
            <div className="shrink-0 flex flex-col items-center gap-3">
              <Avatar person={founder} size="lg" />
              <span
                className="inline-flex items-center gap-1.5 text-[0.6rem] font-bold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full"
                style={{ background: 'rgba(229,9,20,0.15)', border: '1px solid rgba(229,9,20,0.35)', color: '#ff4d57' }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-2.5 h-2.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                Founder
              </span>
            </div>

            {/* Text */}
            <div className="text-center sm:text-left">
              <p
                className="text-[0.6rem] sm:text-[0.65rem] tracking-[0.18em] uppercase font-semibold mb-2"
                style={{ color: '#e50914' }}
              >
                Since {founder.since} · Founder & Visionary
              </p>
              <h3
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight"
                style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.05em' }}
              >
                {founder.name}
              </h3>
              {founder.bio && (
                <p className="text-[rgba(255,255,255,0.55)] text-base sm:text-lg leading-relaxed max-w-xl">
                  {founder.bio}
                </p>
              )}

              {/* Decorative rule */}
              <div className="mt-6 flex items-center gap-3 justify-center sm:justify-start">
                <div className="h-px w-8 bg-[#e50914]" />
                <span className="text-[0.55rem] tracking-[0.2em] uppercase text-[rgba(255,255,255,0.25)]">
                  People's Association for Theatre
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Rest of the team ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {rest.map((person, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl p-5 sm:p-6 flex flex-col items-center sm:items-start text-center sm:text-left transition-all duration-300 hover:-translate-y-1"
              style={{
                background: '#111111',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {/* Hover glow */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: 'inset 0 0 0 1px rgba(229,9,20,0.2), 0 8px 32px rgba(229,9,20,0.06)' }}
              />

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 relative z-10">
                <Avatar person={person} size="md" />

                <div className="flex-1 min-w-0">
                  <p
                    className="text-[0.58rem] tracking-[0.16em] uppercase font-semibold mb-0.5"
                    style={{ color: '#e50914' }}
                  >
                    {person.role}{person.since ? ` · ${person.since}` : ''}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {person.name}
                  </h3>
                </div>
              </div>

              {person.bio && (
                <p className="mt-4 text-[rgba(255,255,255,0.4)] text-xs sm:text-sm leading-relaxed relative z-10">
                  {person.bio}
                </p>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
