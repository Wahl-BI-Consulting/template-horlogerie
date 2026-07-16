/**
 * Visual — hand-drawn inline-SVG illustrations for Atelier Éclipse.
 *
 * Every variant is pure engraved line-art on a dark ground, using the house
 * palette (var(--gold) / var(--gold-soft) / var(--bone) / var(--ink)). No
 * photos, no <img>, no base64, no external requests — SVG + CSS only.
 *
 * The SVG covers its container like `object-cover`
 * (preserveAspectRatio="xMidYMid slice", 100% width/height). Motion is subtle
 * and gated behind `prefers-reduced-motion`.
 */

import type { ReactElement } from "react";

type VisualName =
  | "watch-celeste"
  | "watch-heritage"
  | "watch-meridien"
  | "hero-movement"
  | "atelier-watchmaker"
  | "heritage-workshop"
  | "craft-design"
  | "craft-machining"
  | "craft-anglage"
  | "craft-assembly"
  | "craft-regulation"
  | "craft-quality"
  | "gallery-atelier"
  | "gallery-machine"
  | "gallery-macro";

interface VisualProps {
  name: VisualName | (string & {});
  className?: string;
  alt?: string;
}

/* ------------------------------------------------------------------ */
/* Small geometry helpers (pure, module scope)                         */
/* ------------------------------------------------------------------ */

function gearPath(cx: number, cy: number, ro: number, ri: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts: Array<[number, number]> = [
      [a + step * 0.02, ri],
      [a + step * 0.16, ro],
      [a + step * 0.34, ro],
      [a + step * 0.48, ri],
    ];
    for (const [ang, r] of pts) {
      const x = cx + Math.cos(ang) * r;
      const y = cy + Math.sin(ang) * r;
      d += (d === "" ? "M " : "L ") + x.toFixed(1) + " " + y.toFixed(1) + " ";
    }
  }
  return d + "Z";
}

function spiralPath(
  cx: number,
  cy: number,
  startR: number,
  gap: number,
  turns: number,
) {
  const steps = Math.max(40, Math.round(turns * 48));
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * turns;
    const ang = t * Math.PI * 2;
    const r = startR + gap * t;
    const x = cx + Math.cos(ang) * r;
    const y = cy + Math.sin(ang) * r;
    d += (i === 0 ? "M " : "L ") + x.toFixed(1) + " " + y.toFixed(1) + " ";
  }
  return d;
}

function ticks(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  count: number,
  everyN = 0,
  longExtra = 0,
) {
  const out: ReactElement[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    const isMajor = everyN > 0 && i % everyN === 0;
    const ri = isMajor ? rInner - longExtra : rInner;
    const x1 = cx + Math.cos(a) * rOuter;
    const y1 = cy + Math.sin(a) * rOuter;
    const x2 = cx + Math.cos(a) * ri;
    const y2 = cy + Math.sin(a) * ri;
    out.push(
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        strokeWidth={isMajor ? 1.8 : 0.9}
        opacity={isMajor ? 0.95 : 0.6}
      />,
    );
  }
  return out;
}

/* Shared engraved dark ground + faint concentric halo. */
function Ground({ id, w, h }: { id: string; w: number; h: number }) {
  const cx = w / 2;
  const cy = h / 2;
  return (
    <>
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="42%" r="72%">
          <stop offset="0%" stopColor="var(--anthracite)" />
          <stop offset="55%" stopColor="var(--ink)" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <radialGradient id={`${id}-vig`} cx="50%" cy="50%" r="75%">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--gold-soft)" />
          <stop offset="55%" stopColor="var(--gold)" />
          <stop offset="100%" stopColor="var(--gold-soft)" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width={w} height={h} fill={`url(#${id}-bg)`} />
      <g stroke="var(--gold)" fill="none" opacity="0.05">
        <circle cx={cx} cy={cy} r={Math.min(w, h) * 0.52} />
        <circle cx={cx} cy={cy} r={Math.min(w, h) * 0.4} />
        <circle cx={cx} cy={cy} r={Math.min(w, h) * 0.28} />
      </g>
      <rect x="0" y="0" width={w} height={h} fill={`url(#${id}-vig)`} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Motion styles (respect prefers-reduced-motion)                      */
/* ------------------------------------------------------------------ */

const MOTION_CSS = `
@keyframes vz-spin{to{transform:rotate(360deg)}}
@keyframes vz-spin-rev{to{transform:rotate(-360deg)}}
@keyframes vz-glow{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes vz-osc{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
@keyframes vz-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.vz-spin,.vz-spin-slow,.vz-spin-rev,.vz-osc{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion: no-preference){
  .vz-spin{animation:vz-spin 34s linear infinite}
  .vz-spin-slow{animation:vz-spin 72s linear infinite}
  .vz-spin-rev{animation:vz-spin-rev 46s linear infinite}
  .vz-osc{animation:vz-osc 3.6s ease-in-out infinite}
  .vz-glow{animation:vz-glow 4.5s ease-in-out infinite}
  .vz-drift{animation:vz-drift 7s ease-in-out infinite}
}
`;

/* ================================================================== */
/* WATCHES (square 400×400)                                           */
/* ================================================================== */

function WatchCeleste(id: string) {
  const cx = 200;
  const cy = 200;
  return (
    <g stroke="var(--gold)" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* lugs */}
      <g strokeWidth="2" opacity="0.85">
        <path d="M150 70 q-14 -22 -6 -40 M250 70 q14 -22 6 -40" />
        <path d="M150 330 q-14 22 -6 40 M250 330 q14 22 6 40" />
      </g>
      {/* case */}
      <circle cx={cx} cy={cy} r="132" strokeWidth="3" />
      <circle cx={cx} cy={cy} r="122" strokeWidth="1" opacity="0.6" />
      <circle cx={cx} cy={cy} r="112" strokeWidth="6" stroke={`url(#${id}-gold)`} opacity="0.9" />
      {/* crown */}
      <path d="M332 190 h16 v20 h-16" strokeWidth="2.5" />
      {/* dial + guilloché rings */}
      <circle cx={cx} cy={cy} r="104" strokeWidth="1" opacity="0.35" />
      <g opacity="0.22">
        {Array.from({ length: 8 }).map((_, i) => (
          <circle key={i} cx={cx} cy={cy} r={40 + i * 8} strokeWidth="0.5" />
        ))}
      </g>
      {/* minute + hour ticks */}
      <g stroke="var(--bone)">{ticks(cx, cy, 100, 92, 60, 5, 6)}</g>
      {/* applied indices */}
      <g stroke="var(--gold-soft)" strokeWidth="3">
        {[0, 1, 2, 4, 5, 7, 8, 10, 11].map((h) => {
          const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={h}
              x1={cx + Math.cos(a) * 88}
              y1={cy + Math.sin(a) * 88}
              x2={cx + Math.cos(a) * 78}
              y2={cy + Math.sin(a) * 78}
            />
          );
        })}
      </g>
      {/* MOONPHASE aperture at 6 */}
      <g>
        <path
          d="M158 250 a42 22 0 0 0 84 0 z"
          fill="#0b1224"
          stroke="var(--gold)"
          strokeWidth="2"
        />
        <g stroke="none" fill="var(--gold-soft)" opacity="0.9">
          <circle cx="176" cy="262" r="9" />
          <circle cx="224" cy="262" r="9" fill="var(--bone)" />
        </g>
        <g fill="var(--bone)" opacity="0.7">
          <circle cx="168" cy="256" r="0.9" />
          <circle cx="234" cy="254" r="0.9" />
          <circle cx="200" cy="266" r="0.8" />
          <circle cx="212" cy="258" r="0.7" />
          <circle cx="188" cy="255" r="0.7" />
        </g>
        <path d="M158 250 a42 22 0 0 0 84 0" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
      </g>
      {/* small seconds at 12 */}
      <circle cx={cx} cy="146" r="22" strokeWidth="1.4" opacity="0.7" />
      <g stroke="var(--bone)" opacity="0.5">{ticks(cx, 146, 20, 16, 12)}</g>
      <line x1={cx} y1="146" x2={cx + 10} y2="140" strokeWidth="1.2" stroke="var(--gold)" />
      {/* hands */}
      <g strokeLinecap="round">
        <line x1={cx} y1={cy} x2="238" y2="150" strokeWidth="4.5" stroke="var(--bone)" />
        <line x1={cx} y1={cy} x2="128" y2="260" strokeWidth="3" stroke="var(--bone)" />
        <line x1={cx} y1={cy} x2="272" y2="120" strokeWidth="1.4" stroke="var(--gold)" opacity="0.85" />
        <circle cx={cx} cy={cy} r="6.5" fill="var(--gold)" stroke="none" />
        <circle cx={cx} cy={cy} r="2.5" fill="var(--ink)" stroke="none" />
      </g>
    </g>
  );
}

function WatchHeritage(id: string) {
  const cx = 200;
  const cy = 200;
  const romans = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  return (
    <g stroke="var(--gold)" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* slim lugs */}
      <g strokeWidth="2">
        <path d="M146 78 l-16 -34 M254 78 l16 -34 M146 322 l-16 34 M254 322 l16 34" opacity="0.8" />
      </g>
      {/* thin elegant case */}
      <circle cx={cx} cy={cy} r="128" strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r="120" strokeWidth="5" stroke={`url(#${id}-gold)`} />
      <circle cx={cx} cy={cy} r="110" strokeWidth="0.8" opacity="0.5" />
      {/* onion crown */}
      <circle cx="336" cy="200" r="9" strokeWidth="2" />
      <line x1="327" y1="200" x2="319" y2="200" strokeWidth="3" />
      {/* dial */}
      <circle cx={cx} cy={cy} r="104" strokeWidth="0.8" opacity="0.3" />
      {/* minute track */}
      <g stroke="var(--bone)" opacity="0.75">{ticks(cx, cy, 100, 95, 60, 5, 0)}</g>
      {/* roman numerals */}
      <g
        fill="var(--bone)"
        stroke="none"
        fontFamily="'Cormorant Garamond', serif"
        fontSize="15"
        textAnchor="middle"
      >
        {romans.map((r, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          return (
            <text
              key={i}
              x={cx + Math.cos(a) * 82}
              y={cy + Math.sin(a) * 82 + 5}
            >
              {r}
            </text>
          );
        })}
      </g>
      {/* small seconds at 6 */}
      <circle cx={cx} cy="264" r="26" strokeWidth="1.2" opacity="0.6" />
      <g stroke="var(--bone)" opacity="0.45">{ticks(cx, 264, 24, 19, 20, 5, 3)}</g>
      <line x1={cx} y1="264" x2="184" y2="252" strokeWidth="1.2" stroke="var(--gold)" />
      <text
        x={cx}
        y="150"
        fill="var(--gold-soft)"
        stroke="none"
        fontFamily="'Cormorant Garamond', serif"
        fontSize="9"
        letterSpacing="1"
        textAnchor="middle"
      >
        ÉCLIPSE
      </text>
      {/* dauphine hands */}
      <g>
        <path d="M200 200 L206 128 L200 118 L194 128 Z" fill="var(--bone)" stroke="var(--gold)" strokeWidth="0.6" />
        <path d="M200 200 L246 236 L256 230 L210 194 Z" fill="var(--bone)" stroke="var(--gold)" strokeWidth="0.6" />
        <circle cx={cx} cy={cy} r="5.5" fill="var(--gold)" stroke="none" />
      </g>
    </g>
  );
}

function WatchMeridien(id: string) {
  const cx = 200;
  const cy = 200;
  return (
    <g stroke="var(--gold)" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* integrated lugs / bracelet hints */}
      <g strokeWidth="3" opacity="0.85">
        <path d="M150 74 l-8 -30 M250 74 l8 -30 M150 326 l-8 30 M250 326 l8 30" />
      </g>
      {/* rotating 24h bezel */}
      <circle cx={cx} cy={cy} r="138" strokeWidth="3" />
      <g className="vz-spin-slow">
        <circle cx={cx} cy={cy} r="130" strokeWidth="10" stroke="#131a2c" opacity="0.9" />
        <g stroke="var(--gold)">{ticks(cx, cy, 135, 126, 24, 2, 4)}</g>
        <g
          fill="var(--gold-soft)"
          stroke="none"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="9"
          textAnchor="middle"
        >
          {[0, 6, 12, 18].map((n, i) => {
            const a = (n / 24) * Math.PI * 2 - Math.PI / 2;
            return (
              <text key={i} x={cx + Math.cos(a) * 118} y={cy + Math.sin(a) * 118 + 3}>
                {n === 0 ? "24" : n}
              </text>
            );
          })}
        </g>
      </g>
      {/* crown guards + crown */}
      <path d="M334 178 q18 22 0 44" strokeWidth="3" />
      <path d="M334 190 h18 v20 h-18" strokeWidth="2.5" />
      <path d="M334 158 h10 v12 h-10 M334 230 h10 v12 h-10" strokeWidth="2" opacity="0.8" />
      {/* dial */}
      <circle cx={cx} cy={cy} r="112" strokeWidth="1.4" />
      <circle cx={cx} cy={cy} r="104" strokeWidth="0.6" opacity="0.35" />
      {/* luminous rectangular markers */}
      <g fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="0.6">
        {[0, 1, 2, 4, 5, 7, 8, 10, 11].map((h) => {
          const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
          const mx = cx + Math.cos(a) * 88;
          const my = cy + Math.sin(a) * 88;
          return <rect key={h} x={mx - 4} y={my - 8} width="8" height="16" rx="2" transform={`rotate(${(a * 180) / Math.PI + 90} ${mx} ${my})`} />;
        })}
      </g>
      {/* triangle at 12 */}
      <path d="M200 106 l9 16 h-18 z" fill="var(--gold)" stroke="none" />
      {/* date window at 3 */}
      <g>
        <rect x="272" y="188" width="26" height="24" rx="2" fill="#0b1224" stroke="var(--gold)" strokeWidth="1.4" />
        <text x="285" y="205" fill="var(--bone)" stroke="none" fontFamily="'JetBrains Mono', monospace" fontSize="13" textAnchor="middle">17</text>
      </g>
      {/* minute track */}
      <g stroke="var(--bone)" opacity="0.5">{ticks(cx, cy, 100, 96, 60)}</g>
      {/* hands + GMT arrow */}
      <g>
        <rect x="194" y="132" width="12" height="70" rx="4" fill="var(--bone)" stroke="var(--gold)" strokeWidth="0.6" />
        <rect x="196" y="120" width="8" height="86" rx="3" fill="var(--bone)" transform="rotate(112 200 200)" stroke="var(--gold)" strokeWidth="0.6" />
        {/* GMT hand */}
        <g stroke="var(--gold)" strokeWidth="2.5" transform="rotate(215 200 200)">
          <line x1="200" y1="200" x2="200" y2="98" />
          <path d="M200 98 l-8 16 h16 z" fill="var(--gold)" stroke="none" />
        </g>
        <circle cx={cx} cy={cy} r="7" fill="var(--gold)" stroke="none" />
        <circle cx={cx} cy={cy} r="3" fill="var(--ink)" stroke="none" />
      </g>
    </g>
  );
}

/* ================================================================== */
/* HERO MOVEMENT (square 400×400) — the centrepiece                   */
/* ================================================================== */

function HeroMovement(id: string) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* mainplate with perlage rings */}
      <g stroke="var(--gold)" opacity="0.12">
        {Array.from({ length: 11 }).map((_, i) => (
          <circle key={i} cx="200" cy="200" r={30 + i * 14} strokeWidth="0.5" />
        ))}
      </g>
      <circle cx="200" cy="200" r="168" stroke="var(--gold)" strokeWidth="2" opacity="0.7" />
      <circle cx="200" cy="200" r="160" stroke="var(--gold)" strokeWidth="0.6" opacity="0.4" />

      {/* Geneva-stripe bridge (upper) */}
      <g>
        <path
          d="M96 118 q40 -30 120 -20 q70 8 96 44 q10 40 -20 66 q-50 30 -120 18 q-70 -14 -92 -52 q-8 -34 16 -56 Z"
          fill="#141a28"
          stroke={`url(#${id}-gold)`}
          strokeWidth="2.2"
        />
        <g stroke="var(--gold)" strokeWidth="0.5" opacity="0.28">
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={i} x1={90 + i * 16} y1="90" x2={70 + i * 16} y2="200" />
          ))}
        </g>
        {/* bridge screws */}
        {[
          [120, 130],
          [286, 150],
          [180, 118],
        ].map(([x, y], i) => (
          <g key={i} stroke="var(--gold-soft)">
            <circle cx={x} cy={y} r="7" strokeWidth="1.4" fill="#0e131f" />
            <line x1={x - 5} y1={y} x2={x + 5} y2={y} strokeWidth="1.2" />
          </g>
        ))}
      </g>

      {/* gear train */}
      <g stroke="var(--gold)">
        <path className="vz-spin" d={gearPath(150, 250, 44, 34, 30)} strokeWidth="1.6" fill="#10151f" />
        <circle cx="150" cy="250" r="8" strokeWidth="1.2" />
        <path className="vz-spin-rev" d={gearPath(238, 268, 34, 25, 24)} strokeWidth="1.4" fill="#10151f" />
        <circle cx="238" cy="268" r="6" strokeWidth="1" />
        <path className="vz-spin" d={gearPath(292, 232, 26, 19, 20)} strokeWidth="1.2" fill="#10151f" />
        <circle cx="292" cy="232" r="5" strokeWidth="1" />
      </g>

      {/* jewels (rubies) in gold chatons */}
      <g>
        {[
          [150, 250],
          [238, 268],
          [292, 232],
          [200, 200],
          [120, 130],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="4.5" fill="#b63a4a" stroke="var(--gold)" strokeWidth="1" />
            <circle cx={x - 1.2} cy={y - 1.2} r="1.3" fill="#ff9aa6" stroke="none" opacity="0.8" />
          </g>
        ))}
      </g>

      {/* balance wheel + hairspring (living heart) */}
      <g>
        <circle cx="140" cy="150" r="52" stroke="#101620" strokeWidth="10" opacity="0.6" />
        <g className="vz-osc">
          <circle cx="140" cy="150" r="52" stroke="var(--gold)" strokeWidth="2" fill="none" />
          <line x1="88" y1="150" x2="192" y2="150" stroke="var(--gold-soft)" strokeWidth="2.5" />
          <line x1="140" y1="98" x2="140" y2="202" stroke="var(--gold-soft)" strokeWidth="2.5" />
          {/* balance screws */}
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <circle
                key={i}
                cx={140 + Math.cos(a) * 52}
                cy={150 + Math.sin(a) * 52}
                r="3.5"
                fill="var(--gold-soft)"
                stroke="var(--gold)"
                strokeWidth="0.6"
              />
            );
          })}
        </g>
        <path d={spiralPath(140, 150, 3, 3.2, 4.2)} stroke="#7fb2ff" strokeWidth="1.1" opacity="0.9" />
        <circle cx="140" cy="150" r="4" fill="#b63a4a" stroke="var(--gold)" strokeWidth="1" />
      </g>

      {/* pallet fork + escape wheel */}
      <g stroke="var(--gold)">
        <path className="vz-spin-rev" d={gearPath(212, 138, 22, 15, 15)} strokeWidth="1.2" fill="#10151f" />
        <circle cx="212" cy="138" r="4" strokeWidth="0.8" />
        <path d="M192 158 l14 -12 l6 8 l-14 12 z" fill="#141a28" strokeWidth="1.2" />
      </g>

      {/* engraved signature */}
      <text
        x="252"
        y="330"
        fill="var(--gold-soft)"
        stroke="none"
        fontFamily="'Cormorant Garamond', serif"
        fontSize="13"
        letterSpacing="2"
        opacity="0.8"
      >
        Calibre AÉ-01
      </text>
    </g>
  );
}

/* ================================================================== */
/* ATELIER SCENES + CRAFTS + GALLERY (landscape 400×300)              */
/* ================================================================== */

function AtelierWatchmaker() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* bench */}
      <line x1="20" y1="238" x2="380" y2="238" strokeWidth="2.5" />
      <line x1="20" y1="248" x2="380" y2="248" strokeWidth="0.8" opacity="0.4" />
      {/* articulated lamp */}
      <g strokeWidth="2">
        <line x1="60" y1="238" x2="60" y2="150" />
        <line x1="60" y1="150" x2="110" y2="110" />
        <line x1="110" y1="110" x2="150" y2="130" />
        <path d="M150 130 l26 -8 l-6 26 z" fill="#141a28" />
        <ellipse cx="168" cy="150" rx="22" ry="7" fill="var(--gold)" opacity="0.16" stroke="none" />
        <g stroke="var(--gold-soft)" opacity="0.4" strokeWidth="0.7">
          <line x1="162" y1="146" x2="150" y2="230" />
          <line x1="176" y1="150" x2="210" y2="230" />
        </g>
      </g>
      {/* seated watchmaker (abstract) */}
      <g strokeWidth="2.4" stroke="var(--bone)">
        <circle cx="250" cy="120" r="20" />
        {/* loupe on eye */}
        <circle cx="238" cy="118" r="9" stroke="var(--gold)" strokeWidth="1.6" />
        <path d="M232 148 q18 16 40 4 l14 40 q-40 18 -74 -2 z" fill="#171d29" />
        {/* arms reaching to bench */}
        <path d="M240 168 q-30 24 -32 62" />
        <path d="M280 172 q24 22 22 56" />
      </g>
      {/* movement under work */}
      <g strokeWidth="1.4">
        <circle cx="212" cy="228" r="16" fill="#10151f" />
        <path className="vz-spin" d={gearPath(212, 228, 12, 8, 14)} strokeWidth="1" />
        <line x1="196" y1="226" x2="184" y2="222" strokeWidth="1.6" stroke="var(--bone)" />
      </g>
      {/* tools on bench */}
      <g strokeWidth="1.4" opacity="0.85">
        <line x1="300" y1="236" x2="336" y2="220" />
        <line x1="304" y1="236" x2="340" y2="224" />
        <circle cx="326" cy="232" r="4" />
      </g>
    </g>
  );
}

function HeritageWorkshop() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* tall window with light */}
      <g strokeWidth="2">
        <rect x="40" y="40" width="120" height="150" rx="4" />
        <line x1="100" y1="40" x2="100" y2="190" />
        <line x1="40" y1="115" x2="160" y2="115" />
        <rect x="46" y="46" width="108" height="138" fill="var(--gold)" opacity="0.07" stroke="none" />
      </g>
      {/* light shafts */}
      <g stroke="var(--gold-soft)" opacity="0.15" strokeWidth="6">
        <line x1="150" y1="70" x2="250" y2="230" />
        <line x1="120" y1="120" x2="210" y2="250" />
      </g>
      {/* wall regulator clock */}
      <g strokeWidth="2">
        <rect x="300" y="46" width="60" height="120" rx="8" />
        <circle cx="330" cy="86" r="22" />
        <line x1="330" y1="86" x2="330" y2="72" strokeWidth="1.4" stroke="var(--bone)" />
        <line x1="330" y1="86" x2="342" y2="90" strokeWidth="1.4" stroke="var(--bone)" />
        <line x1="330" y1="120" x2="330" y2="150" strokeWidth="1" />
        <circle cx="330" cy="156" r="8" fill="var(--gold)" opacity="0.3" />
      </g>
      {/* long heritage bench */}
      <line x1="20" y1="238" x2="380" y2="238" strokeWidth="2.5" />
      <g strokeWidth="1.6">
        <line x1="60" y1="238" x2="52" y2="288" />
        <line x1="150" y1="238" x2="150" y2="288" />
        <line x1="330" y1="238" x2="338" y2="288" />
      </g>
      {/* bench vice + parts */}
      <g strokeWidth="1.6">
        <rect x="190" y="222" width="26" height="16" rx="2" fill="#141a28" />
        <line x1="216" y1="230" x2="234" y2="230" />
        <circle cx="120" cy="230" r="10" fill="#10151f" />
        <path className="vz-spin-slow" d={gearPath(120, 230, 7, 5, 12)} strokeWidth="0.9" />
      </g>
    </g>
  );
}

function CraftDesign() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* blueprint sheet */}
      <rect x="40" y="46" width="230" height="200" rx="4" fill="#0d1420" stroke="var(--gold)" strokeWidth="1.6" opacity="0.95" />
      <g stroke="var(--gold)" strokeWidth="0.4" opacity="0.16">
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`h${i}`} x1="40" y1={46 + i * 20} x2="270" y2={46 + i * 20} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v${i}`} x1={40 + i * 20} y1="46" x2={40 + i * 20} y2="246" />
        ))}
      </g>
      {/* watch construction drawing */}
      <g stroke="var(--gold-soft)" strokeWidth="1.4">
        <circle cx="150" cy="140" r="70" />
        <circle cx="150" cy="140" r="58" strokeWidth="0.8" opacity="0.6" />
        <circle cx="150" cy="140" r="40" strokeDasharray="4 4" opacity="0.7" />
        <line x1="60" y1="140" x2="240" y2="140" strokeWidth="0.5" strokeDasharray="6 6" opacity="0.5" />
        <line x1="150" y1="50" x2="150" y2="230" strokeWidth="0.5" strokeDasharray="6 6" opacity="0.5" />
        {ticks(150, 140, 68, 60, 12)}
      </g>
      {/* compass */}
      <g stroke="var(--bone)" strokeWidth="2">
        <line x1="150" y1="60" x2="118" y2="150" />
        <line x1="150" y1="60" x2="182" y2="150" />
        <circle cx="150" cy="60" r="4" fill="var(--gold)" stroke="none" />
      </g>
      {/* pencil */}
      <g strokeWidth="2.4" stroke="var(--bone)">
        <line x1="182" y1="150" x2="320" y2="250" />
        <path d="M182 150 l-14 4 l6 14 z" fill="var(--gold)" stroke="none" />
        <line x1="300" y1="236" x2="326" y2="254" strokeWidth="6" opacity="0.5" />
      </g>
    </g>
  );
}

function CraftMachining() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* machine coordinate grid */}
      <g stroke="var(--gold)" strokeWidth="0.4" opacity="0.12">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1="20" y1={60 + i * 26} x2="380" y2={60 + i * 26} />
        ))}
      </g>
      {/* spindle head */}
      <g strokeWidth="2">
        <rect x="150" y="30" width="100" height="44" rx="6" fill="#141a28" />
        <line x1="200" y1="74" x2="200" y2="120" strokeWidth="6" stroke="var(--gold-soft)" />
        {/* rotating cutter */}
        <g className="vz-spin-fast" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <path d={gearPath(200, 138, 20, 12, 16)} strokeWidth="1.4" fill="#10151f" />
        </g>
      </g>
      {/* metal blank on chuck */}
      <g strokeWidth="2">
        <rect x="120" y="196" width="160" height="30" rx="4" fill="#171d29" />
        <ellipse cx="200" cy="180" rx="46" ry="16" fill="#0e131f" stroke="var(--gold)" />
        <ellipse cx="200" cy="180" rx="30" ry="10" strokeWidth="0.8" opacity="0.6" />
        <ellipse cx="200" cy="180" rx="12" ry="4" strokeWidth="0.8" opacity="0.5" />
      </g>
      {/* metal chips flying */}
      <g stroke="var(--gold-soft)" strokeWidth="1.2" opacity="0.85" className="vz-glow">
        <path d="M220 158 q14 -6 22 -18" />
        <path d="M226 168 q18 -2 30 -6" />
        <path d="M176 160 q-14 -8 -20 -20" />
      </g>
      {/* bed */}
      <line x1="60" y1="226" x2="340" y2="226" strokeWidth="2.5" />
      <line x1="88" y1="226" x2="80" y2="270" strokeWidth="2" />
      <line x1="312" y1="226" x2="320" y2="270" strokeWidth="2" />
      {/* readout */}
      <text x="300" y="96" fill="var(--gold-soft)" stroke="none" fontFamily="'JetBrains Mono', monospace" fontSize="11">X 12.40</text>
      <text x="300" y="112" fill="var(--gold-soft)" stroke="none" fontFamily="'JetBrains Mono', monospace" fontSize="11" opacity="0.7">Z 03.02</text>
    </g>
  );
}

function CraftAnglage() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* magnified circle backdrop */}
      <circle cx="150" cy="150" r="118" stroke="var(--gold)" strokeWidth="1" opacity="0.25" />
      {/* bevelled bridge — the workpiece */}
      <g strokeWidth="2">
        <path
          d="M60 210 q30 -70 120 -78 q80 -6 130 30 q20 30 -8 58 q-60 34 -140 22 q-80 -12 -102 -54 Z"
          fill="#141a28"
          stroke="var(--gold)"
        />
        {/* the polished anglage bevel highlighted along the inner edge */}
        <path
          d="M74 202 q28 -60 112 -68 q74 -6 120 26"
          stroke="var(--bone)"
          strokeWidth="3.5"
          opacity="0.95"
        />
        <path
          d="M74 202 q28 -60 112 -68 q74 -6 120 26"
          stroke="var(--gold-soft)"
          strokeWidth="1"
          opacity="0.9"
        />
        {/* inner cut-out */}
        <path d="M120 168 q40 -30 96 -20 q30 6 40 24 q-40 22 -96 14 q-52 -8 -40 -18 Z" strokeWidth="1" opacity="0.5" />
        {/* countersunk screw hole */}
        <circle cx="238" cy="176" r="10" strokeWidth="1.4" />
        <circle cx="238" cy="176" r="4" strokeWidth="1" opacity="0.6" />
      </g>
      {/* burin / gentian-wood polishing tool */}
      <g strokeWidth="2.6" stroke="var(--bone)">
        <line x1="150" y1="170" x2="320" y2="70" />
        <path d="M150 170 l-6 -14 l16 -2 z" fill="var(--gold)" stroke="none" />
        <rect x="300" y="56" width="40" height="18" rx="4" transform="rotate(-30 320 65)" fill="#171d29" />
      </g>
      {/* sparkle of light on the bevel */}
      <g className="vz-glow" stroke="none" fill="var(--bone)">
        <circle cx="132" cy="176" r="2.2" />
        <circle cx="176" cy="150" r="1.6" />
      </g>
      {/* angle notation */}
      <path d="M240 248 l40 0 M240 248 l30 -22" stroke="var(--gold-soft)" strokeWidth="1" opacity="0.7" />
      <text x="256" y="242" fill="var(--gold-soft)" stroke="none" fontFamily="'JetBrains Mono', monospace" fontSize="11" opacity="0.8">45°</text>
    </g>
  );
}

function CraftAssembly() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* movement being built */}
      <circle cx="180" cy="180" r="110" stroke="var(--gold)" strokeWidth="2" opacity="0.7" fill="#0e131f" />
      <g stroke="var(--gold)" opacity="0.12">
        {Array.from({ length: 7 }).map((_, i) => (
          <circle key={i} cx="180" cy="180" r={26 + i * 12} strokeWidth="0.5" />
        ))}
      </g>
      {/* placed gears */}
      <g strokeWidth="1.4">
        <path className="vz-spin" d={gearPath(150, 210, 30, 22, 24)} fill="#141a28" />
        <circle cx="150" cy="210" r="6" />
        <path className="vz-spin-rev" d={gearPath(214, 214, 22, 15, 18)} fill="#141a28" />
        <circle cx="214" cy="214" r="4" />
        {/* empty seat with jewel awaiting a part */}
        <circle cx="182" cy="150" r="9" strokeDasharray="3 3" opacity="0.7" />
        <circle cx="182" cy="150" r="3.5" fill="#b63a4a" stroke="var(--gold)" strokeWidth="0.8" />
      </g>
      {/* tweezers placing a screw */}
      <g strokeWidth="2.2" stroke="var(--bone)">
        <path d="M300 40 L206 138" />
        <path d="M314 52 L214 148" />
        {/* the tiny screw held at the tip */}
        <g stroke="var(--gold-soft)" strokeWidth="1.4">
          <circle cx="200" cy="146" r="5" fill="#171d29" />
          <line x1="196" y1="146" x2="204" y2="146" />
        </g>
      </g>
      {/* steady fingertip */}
      <path d="M70 250 q40 -30 70 -18" stroke="var(--bone)" strokeWidth="2.2" />
      <path d="M70 250 q10 20 -6 34" stroke="var(--bone)" strokeWidth="2.2" opacity="0.7" />
    </g>
  );
}

function CraftRegulation() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* big balance + hairspring, the beating heart */}
      <circle cx="170" cy="160" r="120" stroke="var(--gold)" strokeWidth="0.8" opacity="0.2" />
      <circle cx="170" cy="160" r="92" stroke="#101620" strokeWidth="12" opacity="0.5" />
      <g className="vz-osc">
        <circle cx="170" cy="160" r="92" stroke="var(--gold)" strokeWidth="2" />
        <line x1="78" y1="160" x2="262" y2="160" stroke="var(--gold-soft)" strokeWidth="2.5" />
        <line x1="170" y1="68" x2="170" y2="252" stroke="var(--gold-soft)" strokeWidth="2.5" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={170 + Math.cos(a) * 92}
              cy={160 + Math.sin(a) * 92}
              r="4"
              fill="var(--gold-soft)"
              stroke="var(--gold)"
              strokeWidth="0.6"
            />
          );
        })}
      </g>
      {/* blued hairspring */}
      <path d={spiralPath(170, 160, 4, 5.2, 5)} stroke="#7fb2ff" strokeWidth="1.4" opacity="0.95" />
      <circle cx="170" cy="160" r="6" fill="#b63a4a" stroke="var(--gold)" strokeWidth="1" />
      {/* regulating index arm + tool */}
      <g strokeWidth="2" stroke="var(--bone)">
        <path d="M170 160 L296 96" />
        <path d="M296 96 l-8 -12 l18 -4 z" fill="var(--gold)" stroke="none" />
      </g>
      {/* timing readout / beat graph */}
      <g>
        <rect x="250" y="200" width="120" height="60" rx="6" fill="#0d1420" stroke="var(--gold)" strokeWidth="1.2" />
        <polyline
          points="258,240 272,222 286,238 300,220 314,240 328,222 342,238 356,222 362,230"
          stroke="var(--gold-soft)"
          strokeWidth="1.4"
          className="vz-glow"
        />
        <text x="258" y="216" fill="var(--gold-soft)" stroke="none" fontFamily="'JetBrains Mono', monospace" fontSize="10">+2 s/j</text>
      </g>
    </g>
  );
}

function CraftQuality() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* movement under inspection */}
      <circle cx="150" cy="170" r="96" stroke="var(--gold)" strokeWidth="1.6" fill="#0e131f" opacity="0.95" />
      <g strokeWidth="1.2" opacity="0.7">
        <path className="vz-spin-slow" d={gearPath(130, 200, 26, 18, 22)} fill="#141a28" />
        <path className="vz-spin" d={gearPath(190, 200, 18, 12, 16)} fill="#141a28" />
        <circle cx="150" cy="140" r="4" fill="#b63a4a" stroke="var(--gold)" strokeWidth="0.8" />
      </g>
      {/* loupe / eyeglass magnifier */}
      <g strokeWidth="2.4">
        <circle cx="228" cy="132" r="70" stroke="var(--gold)" />
        <circle cx="228" cy="132" r="62" stroke="var(--gold-soft)" strokeWidth="0.8" opacity="0.6" />
        <circle cx="228" cy="132" r="70" fill="var(--gold)" opacity="0.05" stroke="none" />
        {/* magnified detail inside the lens */}
        <g stroke="var(--gold-soft)" strokeWidth="1">
          <circle cx="228" cy="132" r="30" />
          <path d={gearPath(228, 132, 24, 17, 18)} strokeWidth="0.9" />
          <circle cx="228" cy="132" r="5" fill="#b63a4a" stroke="var(--gold)" strokeWidth="0.8" />
        </g>
        {/* handle */}
        <line x1="278" y1="182" x2="330" y2="234" strokeWidth="4" stroke="var(--bone)" />
      </g>
      {/* validation check */}
      <g strokeWidth="3" stroke="var(--gold)">
        <circle cx="326" cy="72" r="22" strokeWidth="1.6" />
        <path d="M314 72 l8 10 l16 -20" className="vz-glow" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </g>
  );
}

function GalleryAtelier() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* tool rack on wall */}
      <line x1="40" y1="60" x2="200" y2="60" strokeWidth="2" />
      <g strokeWidth="1.6" opacity="0.9">
        <line x1="60" y1="60" x2="58" y2="110" />
        <line x1="60" y1="110" x2="66" y2="120" />
        <line x1="90" y1="60" x2="90" y2="120" />
        <line x1="120" y1="60" x2="124" y2="116" />
        <circle cx="124" cy="120" r="4" />
        <line x1="152" y1="60" x2="150" y2="118" />
        <path d="M150 118 l-5 8 l10 0 z" fill="#141a28" />
        <line x1="182" y1="60" x2="182" y2="114" />
      </g>
      {/* lamp */}
      <g strokeWidth="2">
        <line x1="330" y1="238" x2="330" y2="120" />
        <line x1="330" y1="120" x2="290" y2="96" />
        <path d="M290 96 l-22 -6 l4 24 z" fill="#141a28" />
        <ellipse cx="278" cy="130" rx="26" ry="8" fill="var(--gold)" opacity="0.14" stroke="none" />
      </g>
      {/* watch on presentation stand */}
      <g strokeWidth="2">
        <path d="M180 238 q20 -34 40 -34 q20 0 40 34" />
        <circle cx="220" cy="168" r="30" fill="#0e131f" />
        <circle cx="220" cy="168" r="30" stroke="var(--gold)" strokeWidth="2" />
        <g stroke="var(--bone)" opacity="0.6">{ticks(220, 168, 26, 22, 12)}</g>
        <line x1="220" y1="168" x2="220" y2="150" strokeWidth="1.4" stroke="var(--bone)" />
        <line x1="220" y1="168" x2="234" y2="176" strokeWidth="1.4" stroke="var(--bone)" />
        <circle cx="220" cy="168" r="2.6" fill="var(--gold)" stroke="none" />
      </g>
      {/* bench */}
      <line x1="20" y1="238" x2="380" y2="238" strokeWidth="2.5" />
      {/* small parts tray */}
      <g strokeWidth="1.4" opacity="0.85">
        <rect x="70" y="222" width="60" height="16" rx="3" fill="#141a28" />
        <line x1="90" y1="222" x2="90" y2="238" />
        <line x1="110" y1="222" x2="110" y2="238" />
      </g>
    </g>
  );
}

function GalleryMachine() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* heavy machine frame silhouette */}
      <path
        d="M60 260 L60 90 Q60 60 92 60 L210 60 Q240 60 240 92 L240 150 L320 150 L320 260"
        strokeWidth="2.4"
        fill="#101620"
        opacity="0.85"
      />
      {/* driving flywheel */}
      <g strokeWidth="1.8">
        <circle cx="150" cy="150" r="72" fill="#0e131f" />
        <circle cx="150" cy="150" r="72" stroke="var(--gold)" />
        <g className="vz-spin">
          <circle cx="150" cy="150" r="60" strokeWidth="0.8" opacity="0.6" />
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={150 + Math.cos(a) * 14}
                y1={150 + Math.sin(a) * 14}
                x2={150 + Math.cos(a) * 60}
                y2={150 + Math.sin(a) * 60}
                strokeWidth="2.2"
              />
            );
          })}
          <path d={gearPath(150, 150, 72, 64, 40)} strokeWidth="1" />
        </g>
        <circle cx="150" cy="150" r="12" fill="#141a28" stroke="var(--gold-soft)" strokeWidth="1.4" />
      </g>
      {/* driven pinion + belt */}
      <g strokeWidth="1.4">
        <circle cx="286" cy="120" r="24" fill="#0e131f" />
        <path className="vz-spin-rev" d={gearPath(286, 120, 24, 17, 18)} />
        <circle cx="286" cy="120" r="5" />
        <path d="M198 100 q44 -20 68 6 M204 196 q40 8 64 -54" stroke="var(--gold-soft)" strokeWidth="1" opacity="0.6" />
      </g>
      {/* base bolts */}
      <g stroke="var(--gold-soft)" strokeWidth="1.4">
        {[80, 300].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy="250" r="6" />
            <line x1={x - 4} y1="250" x2={x + 4} y2="250" />
          </g>
        ))}
      </g>
      <line x1="30" y1="260" x2="360" y2="260" strokeWidth="2.5" />
    </g>
  );
}

function GalleryMacro() {
  return (
    <g fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      {/* extreme close-up: interlocking teeth crossing the frame */}
      <g strokeWidth="2.4">
        <g className="vz-spin-slow">
          <path d={gearPath(96, 96, 150, 128, 30)} fill="#111722" />
          <circle cx="96" cy="96" r="48" strokeWidth="1.4" opacity="0.7" />
          <circle cx="96" cy="96" r="20" strokeWidth="1" opacity="0.5" />
        </g>
        <g className="vz-spin-rev">
          <path d={gearPath(330, 250, 140, 118, 28)} fill="#0f141e" />
          <circle cx="330" cy="250" r="42" strokeWidth="1.4" opacity="0.7" />
        </g>
      </g>
      {/* the meshing point, lit + jewelled */}
      <g>
        <circle cx="210" cy="176" r="30" fill="var(--gold)" opacity="0.08" stroke="none" />
        <circle cx="210" cy="176" r="8" fill="#b63a4a" stroke="var(--gold)" strokeWidth="1.4" />
        <circle cx="206" cy="172" r="2.4" fill="#ff9aa6" stroke="none" opacity="0.85" />
      </g>
      {/* shallow depth-of-field: faint out-of-focus pinion behind */}
      <g stroke="var(--gold-soft)" opacity="0.18" strokeWidth="6">
        <path d={gearPath(300, 70, 60, 44, 16)} />
      </g>
      {/* highlight glints along the teeth */}
      <g className="vz-glow" stroke="none" fill="var(--bone)">
        <circle cx="150" cy="120" r="2" />
        <circle cx="118" cy="196" r="1.6" />
        <circle cx="272" cy="214" r="2" />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

type Entry = { w: number; h: number; render: (id: string) => ReactElement };

const REGISTRY: Record<string, Entry> = {
  "watch-celeste": { w: 400, h: 400, render: WatchCeleste },
  "watch-heritage": { w: 400, h: 400, render: WatchHeritage },
  "watch-meridien": { w: 400, h: 400, render: WatchMeridien },
  "hero-movement": { w: 400, h: 400, render: HeroMovement },
  "atelier-watchmaker": { w: 400, h: 300, render: () => AtelierWatchmaker() },
  "heritage-workshop": { w: 400, h: 300, render: () => HeritageWorkshop() },
  "craft-design": { w: 400, h: 300, render: () => CraftDesign() },
  "craft-machining": { w: 400, h: 300, render: () => CraftMachining() },
  "craft-anglage": { w: 400, h: 300, render: () => CraftAnglage() },
  "craft-assembly": { w: 400, h: 300, render: () => CraftAssembly() },
  "craft-regulation": { w: 400, h: 300, render: () => CraftRegulation() },
  "craft-quality": { w: 400, h: 300, render: () => CraftQuality() },
  "gallery-atelier": { w: 400, h: 300, render: () => GalleryAtelier() },
  "gallery-machine": { w: 400, h: 300, render: () => GalleryMachine() },
  "gallery-macro": { w: 400, h: 300, render: () => GalleryMacro() },
};

const FALLBACK = "hero-movement";

/* Extra CSS class used by CraftMachining's fast cutter. */
const EXTRA_CSS = `
.vz-spin-fast{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion: no-preference){
  .vz-spin-fast{animation:vz-spin 6s linear infinite}
}
`;

export function Visual({ name, className, alt }: VisualProps) {
  const entry = REGISTRY[name] ?? REGISTRY[FALLBACK];
  const key = REGISTRY[name] ? String(name) : FALLBACK;
  const idBase = `vz-${key.replace(/[^a-z0-9]/gi, "")}`;
  const a11y = alt
    ? { role: "img" as const, "aria-label": alt }
    : { "aria-hidden": true as const };

  return (
    <svg
      viewBox={`0 0 ${entry.w} ${entry.h}`}
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
      className={className}
      style={{ display: "block", width: "100%", height: "100%" }}
      {...a11y}
    >
      <style>{MOTION_CSS + EXTRA_CSS}</style>
      <Ground id={idBase} w={entry.w} h={entry.h} />
      {entry.render(idBase)}
    </svg>
  );
}

export default Visual;
