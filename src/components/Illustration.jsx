/* =========================================================================
   Hand-drawn SVG scenes.

   The two "photo" scenes are deliberately imperfect: they contain the exact
   inconsistencies the lessons ask families to look for. They are drawings,
   not photographs, and the app says so wherever they appear.
   ========================================================================= */

import HeroFan from './HeroFan.jsx'

const wrap = { display: 'block', width: '100%', height: 'auto' }

/* ------------------------------------------------- Scene: crowd at a rally */
function CrowdRally() {
  const face = (x, y, s = 1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="0" r="11" fill="#8b6a4f" />
      <circle cx="-4" cy="-2" r="1.5" fill="#3a2a1d" />
      <circle cx="4" cy="-2" r="1.5" fill="#3a2a1d" />
      <path d="M-4.5 4.5q4.5 3.5 9 0" stroke="#3a2a1d" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M-11 -3a11 11 0 0 1 22 0Z" fill="#2f2118" />
    </g>
  )

  return (
    <svg viewBox="0 0 400 260" style={wrap} role="img" aria-label="Illustration of a crowd holding a banner at an outdoor rally, drawn with several deliberate inconsistencies">
      <defs>
        <linearGradient id="sky-cr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfd9e8" />
          <stop offset="100%" stopColor="#eddfc6" />
        </linearGradient>
      </defs>

      <rect width="400" height="260" fill="url(#sky-cr)" />
      <circle cx="330" cy="44" r="22" fill="#f6d99a" />

      {/* buildings */}
      <rect x="8" y="96" width="54" height="120" fill="#a9b6bd" />
      <rect x="70" y="118" width="42" height="98" fill="#98a6ae" />
      <rect x="300" y="104" width="60" height="112" fill="#a2b0b7" />
      <rect x="366" y="128" width="30" height="88" fill="#93a1a9" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1].map((c) => (
          <rect key={`w${r}${c}`} x={18 + c * 22} y={110 + r * 24} width="12" height="14" fill="#e7eef1" opacity="0.75" />
        )),
      )}

      {/* ground */}
      <rect x="0" y="212" width="400" height="48" fill="#c9b899" />

      {/* HOTSPOT 1 — banner with text-like marks that are not words */}
      <g>
        <rect x="46" y="32" width="128" height="40" rx="4" fill="#2f72e4" />
        <rect x="46" y="32" width="128" height="40" rx="4" fill="none" stroke="#1745a1" strokeWidth="2" />
        {/* letter-shaped marks that never resolve into real words */}
        <g stroke="#f4efe7" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M56 46v14M56 46h7M56 53h6" />
          <path d="M70 60v-10q4-4 7 0v10" />
          <path d="M84 50v10M84 50q6-2 6 4t-6 2" />
          <path d="M98 60l4-14 4 14M99.5 55h5" />
          <path d="M112 50v10M112 55h6M118 50v10" />
          <path d="M126 60v-14M126 46q7 0 7 5t-7 4" />
          <path d="M140 50q5-3 7 1t-7 5q6 0 7 4" />
          <path d="M154 46v14M150 46h8" />
          <path d="M164 60v-10M164 50q4-3 5 1v9" />
        </g>
        <line x1="70" y1="72" x2="70" y2="120" stroke="#7a5a3a" strokeWidth="4" />
        <line x1="150" y1="72" x2="150" y2="118" stroke="#7a5a3a" strokeWidth="4" />
      </g>

      {/* HOTSPOT 2 — a raised hand with six fingers */}
      <g transform="translate(258 128)">
        <rect x="-9" y="26" width="20" height="34" rx="8" fill="#8b6a4f" />
        <g fill="#9a7658">
          <rect x="-14" y="0" width="7.5" height="30" rx="3.7" />
          <rect x="-5" y="-8" width="7.5" height="38" rx="3.7" />
          <rect x="4" y="-11" width="7.5" height="41" rx="3.7" />
          <rect x="13" y="-7" width="7.5" height="37" rx="3.7" />
          <rect x="22" y="2" width="7.5" height="28" rx="3.7" />
          <rect x="30" y="12" width="7" height="20" rx="3.4" />
        </g>
      </g>

      {/* HOTSPOT 3 — the same face repeated three times */}
      <g>
        <rect x="76" y="176" width="30" height="44" rx="12" fill="#cf4a34" />
        {face(91, 172)}
        <rect x="116" y="180" width="30" height="40" rx="12" fill="#5a5cc9" />
        {face(131, 176)}
        <rect x="156" y="176" width="30" height="44" rx="12" fill="#eda022" />
        {face(171, 172)}
      </g>

      {/* Everyone on the left casts a shadow to the LEFT — away from the sun. */}
      <g>
        <rect x="204" y="182" width="28" height="38" rx="11" fill="#0d94c4" />
        <circle cx="218" cy="174" r="10" fill="#7a5a44" />
        <g fill="#7d6c50" opacity="0.5">
          <ellipse cx="64" cy="221" rx="26" ry="5.5" />
          <ellipse cx="104" cy="221" rx="26" ry="5.5" />
          <ellipse cx="144" cy="221" rx="26" ry="5.5" />
          <ellipse cx="191" cy="221" rx="26" ry="5.5" />
        </g>
      </g>

      {/* HOTSPOT 4 — these two cast their shadows the opposite way */}
      <g>
        <rect x="286" y="186" width="28" height="34" rx="11" fill="#5a5cc9" />
        <circle cx="300" cy="178" r="10" fill="#6d5340" />
        <rect x="330" y="190" width="26" height="30" rx="10" fill="#c97f0d" />
        <circle cx="343" cy="182" r="9" fill="#8b6a4f" />
        <g fill="#7d6c50" opacity="0.5">
          <ellipse cx="326" cy="221" rx="26" ry="5.5" />
          <ellipse cx="369" cy="221" rx="24" ry="5.5" />
        </g>
      </g>
    </svg>
  )
}

/* ------------------------------------------- Scene: flooded bridge "photo" */
function FloodBridge() {
  return (
    <svg viewBox="0 0 400 260" style={wrap} role="img" aria-label="Illustration of a damaged bridge in floodwater with onlookers, drawn with several deliberate inconsistencies">
      <defs>
        <linearGradient id="sky-fb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5c6b78" />
          <stop offset="100%" stopColor="#a8a08e" />
        </linearGradient>
        <linearGradient id="water-fb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7d8a72" />
          <stop offset="100%" stopColor="#5c6653" />
        </linearGradient>
      </defs>

      <rect width="400" height="260" fill="url(#sky-fb)" />
      <ellipse cx="90" cy="40" rx="70" ry="22" fill="#8a93a0" opacity="0.6" />
      <ellipse cx="270" cy="30" rx="90" ry="20" fill="#8a93a0" opacity="0.5" />

      {/* far bank */}
      <rect x="0" y="140" width="400" height="26" fill="#6f7a5f" />

      {/* water — reflects the sky but not the structure standing in it */}
      <rect x="0" y="164" width="400" height="96" fill="url(#water-fb)" />
      <g stroke="#95a087" strokeWidth="2" opacity="0.55" strokeLinecap="round">
        <path d="M14 182h48M92 176h40M170 188h56M258 178h44M320 192h52M40 206h60M150 212h70M270 208h56" />
      </g>

      {/* broken bridge deck */}
      <g>
        <rect x="0" y="128" width="150" height="18" fill="#b3aa9a" />
        <rect x="0" y="146" width="150" height="8" fill="#8f877a" />
        <path d="M150 128l34 26 10-4-24-22Z" fill="#a49b8c" />
        <rect x="252" y="132" width="148" height="18" fill="#b3aa9a" />
        <rect x="252" y="150" width="148" height="8" fill="#8f877a" />
        <path d="M252 132l-30 24-10-5 22-19Z" fill="#a49b8c" />
        {/* pylon in the water, with NO reflection below it */}
        <rect x="88" y="154" width="20" height="76" fill="#9a9184" />
        <rect x="300" y="158" width="20" height="72" fill="#9a9184" />
      </g>

      {/* railings — regular on the left, dissolving on the right */}
      <g stroke="#cdc5b6" strokeWidth="3" strokeLinecap="round">
        {[6, 24, 42, 60, 78, 96, 114, 132].map((x) => (
          <line key={x} x1={x} y1="112" x2={x} y2="128" />
        ))}
        <line x1="0" y1="112" x2="146" y2="112" />
        <line x1="256" y1="116" x2="400" y2="116" />
        {[262, 278, 297, 311, 330, 344, 366, 384].map((x, i) => (
          <line key={x} x1={x} y1={116 + (i % 3)} x2={x} y2={132 - (i % 2) * 3} opacity={0.9 - i * 0.05} />
        ))}
      </g>

      {/* a vehicle that melts into the railing instead of ending */}
      <g>
        <path d="M320 96h44q7 0 9 6l5 14h-62l4-20Z" fill="#cf4a34" />
        <path d="M316 116h66v10q0 4-4 4h-58q-4 0-4-4v-10Z" fill="#a94b38" opacity="0.85" />
        <path d="M382 116c6 2 10 0 14 4-4 3-9 2-14 4Z" fill="#a94b38" opacity="0.5" />
        <circle cx="332" cy="130" r="7" fill="#3a352c" />
        <circle cx="370" cy="130" r="6" fill="#3a352c" opacity="0.55" />
        <rect x="330" y="100" width="16" height="12" rx="2" fill="#dfe6e8" opacity="0.8" />
      </g>

      {/* signage whose letters are marks, not words */}
      <g>
        <rect x="24" y="60" width="96" height="34" rx="3" fill="#eda022" />
        <rect x="24" y="60" width="96" height="34" rx="3" fill="none" stroke="#9a611b" strokeWidth="2" />
        <g stroke="#3d352c" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M33 84v-14M33 70h6M33 77h5" />
          <path d="M46 84v-9q3-3 5 0v9" />
          <path d="M58 76q4-3 5 1t-5 4q4 0 5 3" />
          <path d="M70 70v14M70 76h6M76 70v14" />
          <path d="M86 84l3-14 3 14M87 79h4" />
          <path d="M99 70v14M99 70q6 0 6 4t-6 3" />
          <path d="M111 84v-9q3-3 5 0v9" />
        </g>
        <line x1="70" y1="94" x2="70" y2="128" stroke="#6d6455" strokeWidth="4" />
      </g>

      {/* onlookers — the same silhouette repeated */}
      <g fill="#2f2a24" opacity="0.82">
        {[176, 204, 232].map((x) => (
          <g key={x} transform={`translate(${x} 96)`}>
            <circle cx="0" cy="0" r="7" />
            <rect x="-7" y="8" width="14" height="24" rx="6" />
          </g>
        ))}
      </g>
      {/* their shadows fall opposite to the vehicle's */}
      <ellipse cx="196" cy="130" rx="30" ry="4" fill="#4a4438" opacity="0.5" />
      <ellipse cx="352" cy="142" rx="26" ry="4" fill="#4a4438" opacity="0.5" transform="translate(-30 0)" />
    </svg>
  )
}

/* --------------------------------------------- Decorative: hero
   "A message held up to the light." A forward sits on a small stack of the
   many that arrive each day; a lens magnifies one line of it, and the
   signals a reader would check float around the edge. */
function PauseTogether() {
  const line = (x, y, w, h = 9, fill = 'var(--ink-4)', opacity = 0.32) => (
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={opacity} />
  )

  return (
    <svg
      viewBox="0 0 420 350"
      style={wrap}
      role="img"
      aria-label="A forwarded message resting on a stack of others, with a magnifying glass enlarging one highlighted line and small markers for the checks a reader makes"
    >
      <defs>
        <radialGradient id="pt-glow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="var(--sky-300)" stopOpacity="0.55" />
          <stop offset="60%" stopColor="var(--lagoon-300)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--sky-300)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pt-avatar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--sky-300)" />
          <stop offset="100%" stopColor="var(--violet-400)" />
        </linearGradient>
        <linearGradient id="pt-lens" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="var(--sky-300)" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="pt-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--sky-400)" />
          <stop offset="100%" stopColor="var(--sky-600)" />
        </linearGradient>
        <filter id="pt-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#142f63" floodOpacity="0.18" />
        </filter>
        <filter id="pt-chip" x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#142f63" floodOpacity="0.16" />
        </filter>
        <clipPath id="pt-lens-clip">
          <circle cx="272" cy="222" r="54" />
        </clipPath>
      </defs>

      {/* ambient glow */}
      <circle cx="206" cy="160" r="150" fill="url(#pt-glow)" />

      {/* the pile of messages this one came from */}
      <g opacity="0.5">
        <rect
          x="150" y="60" width="182" height="140" rx="22"
          fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.5"
          transform="rotate(9 241 130)"
        />
      </g>
      <g opacity="0.75">
        <rect
          x="118" y="68" width="192" height="148" rx="23"
          fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.5"
          transform="rotate(-8 214 142)"
        />
      </g>

      {/* the message itself */}
      <g transform="rotate(-2.5 210 156)" filter="url(#pt-soft)">
        <rect
          x="100" y="76" width="216" height="162" rx="26"
          fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.5"
        />

        {/* sender */}
        <circle cx="130" cy="108" r="14" fill="url(#pt-avatar)" />
        {line(154, 100, 70, 9, 'var(--ink-3)', 0.42)}
        {line(154, 115, 46, 7)}

        {/* forwarded marker */}
        <g opacity="0.75">
          <path
            d="M262 100h18m0 0-5-5m5 5-5 5"
            stroke="var(--ink-4)" strokeWidth="2" strokeLinecap="round"
            strokeLinejoin="round" fill="none"
          />
        </g>

        {/* body — one phrase flagged, one link */}
        {line(124, 140, 168)}
        {line(124, 159, 148)}
        <rect x="124" y="178" width="98" height="9" rx="4.5" fill="var(--amber-400)" opacity="0.9" />
        {line(230, 178, 56)}
        {line(124, 197, 132)}
        <rect x="124" y="216" width="112" height="9" rx="4.5" fill="var(--sky-400)" opacity="0.85" />
      </g>

      {/* the lens */}
      <g clipPath="url(#pt-lens-clip)">
        <circle cx="272" cy="222" r="54" fill="var(--surface)" />
        {/* the same lines, enlarged */}
        {line(222, 186, 108, 15)}
        <rect x="222" y="212" width="72" height="15" rx="7.5" fill="var(--amber-400)" />
        {line(306, 212, 26, 15)}
        {line(222, 238, 92, 15)}
        <circle cx="272" cy="222" r="54" fill="url(#pt-lens)" />
      </g>

      {/* rim and handle */}
      <g filter="url(#pt-chip)">
        <circle cx="272" cy="222" r="54" fill="none" stroke="url(#pt-rim)" strokeWidth="8" />
        <circle cx="272" cy="222" r="48.5" fill="none" stroke="#fff" strokeWidth="2" opacity="0.45" />
        <path
          d="M310 260l30 30"
          stroke="var(--sky-600)" strokeWidth="16" strokeLinecap="round"
        />
        <path
          d="M314 264l22 22"
          stroke="var(--sky-400)" strokeWidth="6" strokeLinecap="round" opacity="0.7"
        />
      </g>

      {/* the checks a reader runs, floating at the edge */}
      <g filter="url(#pt-chip)">
        {/* who said it first? */}
        <rect x="40" y="52" width="56" height="56" rx="19" fill="var(--surface)" stroke="var(--line)" />
        <path
          d="M58 71a10 10 0 1 1 10 10v6"
          fill="none" stroke="var(--sky-500)" strokeWidth="5"
          strokeLinecap="round" strokeLinejoin="round"
        />
        <circle cx="68" cy="94" r="3.4" fill="var(--sky-500)" />

        {/* is it urgent by design? */}
        <rect x="336" y="70" width="52" height="52" rx="18" fill="var(--surface)" stroke="var(--line)" />
        <circle cx="362" cy="96" r="15" fill="none" stroke="var(--amber-500)" strokeWidth="4.5" />
        <path
          d="M362 87v9.5l6 4"
          fill="none" stroke="var(--amber-500)" strokeWidth="4.5"
          strokeLinecap="round" strokeLinejoin="round"
        />

        {/* where does the link go? */}
        <rect x="30" y="212" width="52" height="52" rx="18" fill="var(--surface)" stroke="var(--line)" />
        <path
          d="M50 244a7 7 0 0 0 10 0l6-6a7 7 0 0 0-10-10l-2 2m-2 4a7 7 0 0 0-10 0l-6 6a7 7 0 0 0 10 10l2-2"
          fill="none" stroke="var(--violet-500)" strokeWidth="4"
          strokeLinecap="round" strokeLinejoin="round"
          transform="translate(4 -6)"
        />
      </g>

      {/* motes */}
      <g fill="var(--sky-400)" opacity="0.45">
        <circle cx="118" cy="40" r="4" />
        <circle cx="146" cy="26" r="2.6" />
        <circle cx="374" cy="176" r="3.4" />
        <circle cx="96" cy="176" r="2.6" />
      </g>

      {/* it rests on something */}
      <ellipse cx="206" cy="318" rx="118" ry="12" fill="#142f63" opacity="0.09" />
    </svg>
  )
}

const SCENES = {
  'crowd-rally': CrowdRally,
  'flood-bridge': FloodBridge,
  'pause-together': HeroFan,
}

export default function Illustration({ name, className = '' }) {
  const Scene = SCENES[name]
  if (!Scene) return null
  return (
    <div className={className}>
      <Scene />
    </div>
  )
}
