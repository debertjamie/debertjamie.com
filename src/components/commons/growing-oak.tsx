import type { CSSProperties } from "react";

// "Great oaks from little acorns grow": a sprout first, a tree if the wait is long.
// Everything is drawn full-grown; the animations in globals.css only hold parts back.
const LEAF =
  "M0 0C-.6-3-4.6-3-4.2-6.5C-6.8-7.5-6.4-11.5-4.2-12C-5.4-15.5-3.2-18-1.8-18C-1.6-20-.8-21.5 0-21.5C.8-21.5 1.6-20 1.8-18C3.2-18 5.4-15.5 4.2-12C6.4-11.5 6.8-7.5 4.2-6.5C4.6-3 .6-3 0 0Z";

// Path, and when it starts growing, in seconds.
const BRANCHES: [string, number][] = [
  ["M120 100C111 96 97 94 86 81", 1.9],
  ["M120 92C130 88 146 86 155 72", 2.5],
  ["M120 77C113 71 101 66 96 49", 3.3],
  ["M120 71C128 66 139 60 143 43", 3.9],
];

// x, y, turn in degrees, size, and when it opens.
const LEAVES: [number, number, number, number, number][] = [
  [120, 109, -62, 0.8, 0.7],
  [120, 107, 60, 0.8, 0.95],
  [103, 93, -8, 0.8, 2.5],
  [86, 81, -108, 0.95, 2.8],
  [86, 81, -8, 0.95, 2.95],
  [86, 81, -58, 1.1, 3.1],
  [138, 86, 6, 0.8, 3.2],
  [155, 72, 106, 0.95, 3.45],
  [155, 72, 6, 0.95, 3.6],
  [155, 72, 56, 1.1, 3.75],
  [106, 66, -84, 0.8, 4],
  [96, 49, -86, 0.95, 4.25],
  [96, 49, 14, 0.95, 4.4],
  [96, 49, -36, 1.1, 4.55],
  [134, 60, 86, 0.8, 4.65],
  [143, 43, 84, 0.95, 4.85],
  [143, 43, -14, 0.95, 5],
  [143, 43, 35, 1.1, 5.15],
  [120, 40, -44, 0.95, 5.4],
  [120, 40, 44, 0.95, 5.55],
  [120, 40, 0, 1.1, 5.7],
];

const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

export function GrowingOak() {
  return (
    <svg viewBox="0 0 240 132" className="oak w-[min(20rem,78vw)]" aria-hidden>
      <path d="M20 131A100 100 0 0 1 220 131" className="fill-none stroke-line" strokeWidth="1.5" />
      <circle cx="120" cy="31" r="9" className="sun fill-marigold" />
      {/* A little smaller than drawn, so the crown stays below the sun. */}
      <g transform="translate(120 131) scale(.74) translate(-120 -131)">
        <g className="fill-none stroke-soft" strokeLinecap="round">
          <path d="M120 131C119 112 121 84 120 40" pathLength="1" className="trunk" strokeWidth="3.5" />
          {BRANCHES.map(([d, start]) => (
            <path key={d} d={d} pathLength="1" className="branch" strokeWidth="2.25" style={at(start)} />
          ))}
        </g>
        <g className="fill-leaf">
          {LEAVES.map(([x, y, turn, size, start], i) => (
            <g key={start} opacity={i % 3 ? 0.72 : 1} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
              <path d={LEAF} className="leaf" style={at(start)} />
            </g>
          ))}
        </g>
      </g>
      <path d="M2 131H238" className="stroke-soft" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
