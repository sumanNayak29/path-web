import SectionLabel from '../ui/SectionLabel';

const IMAGES = [
  '/plays/kanyadaan/kanyadaan1.jpg',
  '/plays/panchi/panchi1.jpg',
  '/plays/wrong-turn/WrongTurn1.jpg',
  '/plays/kanyadaan/kanyadaan2.jpg',
  '/plays/panchi/panchi2.jpg',
  '/plays/wrong-turn/WrongTurn2.jpg',
  '/plays/kanyadaan/Kanyadaan3.jpg',
  '/plays/panchi/panchi3.jpg',
  '/plays/wrong-turn/WrongTurn3.jpg',
];

// ── Film strip colour palette ──────────────────────────────
// Real 35 mm film base is an orange-amber acetate / polyester.
const BG         = '#080602';   // very dark warm-black (section bg)
const AMBER      = '#2d1c07';   // amber — the film base colour
const AMBER_MID  = '#4a2f0e';   // mid amber (frame edges / ledge)
const AMBER_EDGE = '#5c3a10';   // brighter amber (outer edge of strip)
const HOLE       = '#020100';   // true black — the sprocket holes

// ── SVG sprocket-hole tile (22 × 30 px) ───────────────────
// Each tile = left amber edge + rectangular hole (slightly rounded) + right amber edge.
// We use an SVG data-URI so the pattern tiles perfectly across any width.
const HOLE_W = 14, HOLE_H = 18, TILE_W = 22, TILE_H = 30;
const HOLE_X = (TILE_W - HOLE_W) / 2;   // 4
const HOLE_Y = (TILE_H - HOLE_H) / 2;   // 6
const sprocketSVG = encodeURIComponent(
  `<svg width="${TILE_W}" height="${TILE_H}" xmlns="http://www.w3.org/2000/svg">` +
  `<rect width="${TILE_W}" height="${TILE_H}" fill="${AMBER}"/>` +
  // subtle inner glow on the left/right amber slivers to suggest depth
  `<rect x="${HOLE_X}" y="${HOLE_Y}" width="${HOLE_W}" height="${HOLE_H}" rx="2.5" fill="${HOLE}"/>` +
  // thin lighter border around the hole (emulates the punched-out film edge)
  `<rect x="${HOLE_X}" y="${HOLE_Y}" width="${HOLE_W}" height="${HOLE_H}" rx="2.5" fill="none" stroke="${AMBER_MID}" stroke-width="0.75"/>` +
  `</svg>`
);
const SPROCKET_BG = `url("data:image/svg+xml,${sprocketSVG}") repeat-x`;

const STRIP_H = TILE_H; // 30 px per sprocket strip

export default function Reel() {
  return (
    <section
      id="reel"
      className="relative overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${BG} 0%, #0e0b05 45%, ${BG} 100%)`,
        padding: '5rem 0 5.5rem',
      }}
    >
      {/* ── Projector-beam warm glow ── */}
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(ellipse 70% 50% at 50% 63%, rgba(220,155,20,0.13) 0%, transparent 100%)`,
        }}
      />

      {/* ── Section header ── */}
      <div className="text-center px-4 mb-10 sm:mb-14">
        <SectionLabel>In Motion</SectionLabel>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
          Film <span className="text-[#e50914]">Reel</span>
        </h2>
      </div>

      {/* ── Track container ── */}
      <div className="relative">

        {/* Left / right amber-matched edge fades */}
        <div aria-hidden style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 'clamp(3rem,8vw,7rem)', background: `linear-gradient(to right, ${BG}, transparent)`, zIndex: 30, pointerEvents: 'none' }} />
        <div aria-hidden style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 'clamp(3rem,8vw,7rem)', background: `linear-gradient(to left, ${BG}, transparent)`, zIndex: 30, pointerEvents: 'none' }} />

        {/* ── Scrolling film strip ── */}
        <div
          className="animate-reel hover:[animation-play-state:paused]"
          style={{ display: 'flex', width: 'max-content', position: 'relative' }}
        >
          {/* TOP sprocket strip — absolutely positioned so it tiles across ALL frames */}
          <div
            aria-hidden
            style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: STRIP_H,
              background: SPROCKET_BG,
              backgroundSize: `${TILE_W}px ${TILE_H}px`,
              zIndex: 20,
            }}
          />
          {/* Inner amber ledge under top strip */}
          <div aria-hidden style={{ position: 'absolute', top: STRIP_H, left: 0, right: 0, height: 4, background: AMBER_EDGE, zIndex: 20 }} />

          {/* BOTTOM sprocket strip */}
          <div
            aria-hidden
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: STRIP_H,
              background: SPROCKET_BG,
              backgroundSize: `${TILE_W}px ${TILE_H}px`,
              zIndex: 20,
            }}
          />
          {/* Inner amber ledge above bottom strip */}
          <div aria-hidden style={{ position: 'absolute', bottom: STRIP_H, left: 0, right: 0, height: 4, background: AMBER_EDGE, zIndex: 20 }} />

          {/* ── Individual frames ── */}
          {[...IMAGES, ...IMAGES].map((src, i) => (
            <div
              key={i}
              style={{
                position: 'relative',
                flexShrink: 0,
                // paddingTop/Bottom = strip height + ledge so image sits between the two ledges
                paddingTop: STRIP_H + 4,
                paddingBottom: STRIP_H + 4,
                // thin inter-frame gap filled with amber to look like film splice
                borderLeft: `2px solid ${AMBER_EDGE}`,
                background: AMBER,
                width: 'clamp(190px, 23vw, 275px)',
                boxSizing: 'border-box',
              }}
            >
              {/* Frame number (visible through the sprocket strip) */}
              <div
                aria-hidden
                style={{
                  position: 'absolute', top: 8, left: 6, height: STRIP_H - 16,
                  display: 'flex', alignItems: 'center',
                  fontFamily: 'monospace', fontSize: '0.42rem',
                  letterSpacing: '0.06em', lineHeight: 1,
                  color: '#a07835', // muted gold — visible in amber strip
                  zIndex: 25,
                  userSelect: 'none',
                }}
              >
                {String(i + 1).padStart(3, '0')} PATH
              </div>

              {/* The photo */}
              <img
                src={src}
                alt=""
                style={{
                  display: 'block',
                  width: '100%',
                  height: 'clamp(130px, 16vw, 190px)',
                  objectFit: 'cover',
                  // warm vintage film look
                  filter: 'sepia(22%) brightness(0.87) contrast(1.1) saturate(1.1)',
                }}
              />

              {/* Film-gate vignette (subtle darkening at frame edges) */}
              <div
                aria-hidden
                style={{
                  position: 'absolute',
                  top: STRIP_H + 4, left: 0, right: 0,
                  height: 'clamp(130px, 16vw, 190px)',
                  background: 'linear-gradient(to right, rgba(0,0,0,0.25) 0%, transparent 18%, transparent 82%, rgba(0,0,0,0.25) 100%)',
                  pointerEvents: 'none',
                  zIndex: 15,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom hint */}
      <p
        className="text-center mt-8 sm:mt-10 text-xs"
        style={{ color: '#4a3510', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'monospace' }}
      >
        Hover to pause · 35 mm · PATH Theatre
      </p>
    </section>
  );
}
