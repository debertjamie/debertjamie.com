"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { REDUCED_MOTION_QUERY } from "@/src/hooks/useReducedMotion";
import { isReading, useLeavesMoving } from "./leaves";
import { useSeason } from "./use-season";

// Loaded only around New Year.
const Fireworks = dynamic(() => import("./fireworks"), { ssr: false });

type Light = {
  /** Hour of the day, or null to follow the time in Jakarta. */
  hour: number | null;
  /** Where the window falls: 0 is left, 1 is right. */
  x: number;
  /** Strength of the leaf shadows, 0 to 1. */
  leaves: number;
  /** Softness of the window's edge, in px. */
  edge: number;
};

// Every page has its own light.
const HOME: Light = { hour: 8, x: 0.62, leaves: 1, edge: 5 };
// New Year's fireworks need an evening.
const NEW_YEAR: Light = { ...HOME, hour: 19.5 };
const OTHER: Light = { hour: 10, x: 0.9, leaves: 0.6, edge: 10 };
// Posts and notes: a faint, still glow, so nothing moves behind the text.
const READING: Light = { hour: 11, x: 1.55, leaves: 0.14, edge: 60 };
const PAGES: Record<string, Light> = {
  about: { hour: 9.5, x: 0.8, leaves: 0.9, edge: 6 },
  blog: { hour: 11, x: 0.95, leaves: 0.45, edge: 16 },
  projects: { hour: 13, x: 0.55, leaves: 0.85, edge: 4 },
  photos: { hour: 17.2, x: 0.3, leaves: 1, edge: 5 },
  friends: { hour: 16, x: 0.75, leaves: 0.9, edge: 6 },
  now: { hour: null, x: 0.7, leaves: 1, edge: 5 },
  contact: { hour: 6.2, x: 0.85, leaves: 1, edge: 7 },
  // Few leaves: this page has its own tree.
  wechat: { hour: 10, x: 0.85, leaves: 0.35, edge: 10 },
};

const NAMES = ["--wall-day", "--sun-day", "--wall-night", "--sun-night"];
// Hour, then the colours above. The last row is moonlight, used all night.
const HOURS: [number, ...string[]][] = [
  [5.5, "#ece8e5", "#ffdcc6", "#141518", "#545064"],
  [8, "#eaf0e4", "#ffedae", "#101815", "#3f5e4c"],
  [12, "#edf2ea", "#fff8d2", "#101819", "#43636a"],
  [16, "#efebdc", "#ffe08f", "#151711", "#4d5238"],
  [17.4, "#f1e8dd", "#ffd09a", "#1a1511", "#5e4632"],
  [18.5, "#ebe1e1", "#f8bc9c", "#17131a", "#5a4663"],
  [19.5, "#e5ecea", "#fbfefc", "#0f1518", "#3b5261"],
];
const FIRST = HOURS[0][0];
const LAST = HOURS[HOURS.length - 1][0];

// How long the light takes from one page to the next.
const GLIDE_MS = 1400;

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function mix(from: string, to: string, amount: number) {
  const target = channels(to);
  return `rgb(${channels(from).map((c, i) => Math.round(c + (target[i] - c) * amount)).join(" ")})`;
}

// All night counts as the last hour. Counting on from midnight would send the light
// back through the whole day whenever a page opens or closes.
function hourInJakarta() {
  const [h, m] = new Date()
    .toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" })
    .split(":");
  const hour = Number(h) + Number(m) / 60;
  return hour < FIRST || hour > LAST ? LAST : hour;
}

function paintColours(hour: number) {
  const next = Math.max(1, HOURS.findIndex(([h]) => hour <= h));
  const a = HOURS[next - 1];
  const b = HOURS[next];
  const amount = clamp((hour - a[0]) / (b[0] - a[0]), 0, 1);
  NAMES.forEach((name, i) =>
    document.documentElement.style.setProperty(name, mix(a[i + 1] as string, b[i + 1] as string, amount)),
  );
}

// The wall with a window cut out: two columns, three rows, slanted by the hour.
// Drawn at quarter size with a 60px margin, to match .sunlight svg.
function windowPath(hour: number, x: number, { clientWidth, clientHeight }: Element) {
  const width = (clientWidth + 120) / 4;
  const height = (clientHeight + 120) / 4;
  const angle = clamp((hour - 12) / 6.5, -1, 1);
  const w = Math.min(width * 0.86, Math.max(width * 0.56, 108));
  const h = height * 0.94;
  const left = (width - w) * x;
  const bar = Math.min(5, w * 0.03);

  const point = (u: number, v: number) =>
    `${(left + u - (v / h - 0.5) * angle * 0.5 * h).toFixed(1)} ${(height * 0.03 + v + (u / w - 0.5) * angle * 17).toFixed(1)}`;

  let path = `M0 0H${width}V${height}H0Z`;
  for (let column = 0; column < 2; column++) {
    for (let row = 0; row < 3; row++) {
      const u = (column * w) / 2 + bar / 2;
      const v = (row * h) / 3 + bar / 2;
      const right = u + w / 2 - bar;
      const bottom = v + h / 3 - bar;
      path += `M${point(u, v)}L${point(right, v)}L${point(right, bottom)}L${point(u, bottom)}Z`;
    }
  }
  return path;
}

export function Sunlight() {
  const path = usePathname();
  const page = path.split("/")[2] ?? "";
  const reading = isReading(path);
  const today = useSeason();
  const season = page ? null : today;
  const light = reading ? READING : page ? (PAGES[page] ?? OTHER) : season === "newyear" ? NEW_YEAR : HOME;
  const moving = useLeavesMoving();
  const root = useRef<HTMLDivElement>(null);
  const shade = useRef<SVGPathElement>(null);
  // What is on screen now, kept between pages so the light can glide on.
  const shown = useRef<(Light & { hour: number }) | null>(null);

  useEffect(() => {
    const target = { ...light, hour: light.hour ?? hourInJakarta() };
    const now = (shown.current ??= { ...target });
    const from = { ...now };
    let done = 0;
    let frame = 0;
    let last = performance.now();

    function paint() {
      paintColours(now.hour);
      if (!root.current) return;
      root.current.style.setProperty("--leaves", String(now.leaves));
      root.current.style.setProperty("--edge", `${now.edge}px`);
      shade.current?.setAttribute("d", windowPath(now.hour, now.x, root.current));
    }

    function glide(time: number) {
      // A slow frame, as when a page has just opened, must not turn into a leap.
      done = Math.min(1, done + clamp(time - last, 0, 34) / GLIDE_MS);
      last = time;
      const eased = done * done * (3 - 2 * done);
      for (const key of ["hour", "x", "leaves", "edge"] as const) {
        now[key] = from[key] + (target[key] - from[key]) * eased;
      }
      paint();
      if (done < 1) frame = requestAnimationFrame(glide);
    }

    const jump = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (jump) Object.assign(now, target);
    paint();
    root.current?.setAttribute("data-ready", "");
    if (!jump) frame = requestAnimationFrame(glide);

    window.addEventListener("resize", paint);
    const clock =
      light.hour === null
        ? setInterval(() => {
            now.hour = target.hour = hourInJakarta();
            paint();
          }, 60_000)
        : undefined;

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(clock);
      window.removeEventListener("resize", paint);
    };
  }, [light]);

  return (
    <div
      ref={root}
      className="sunlight"
      aria-hidden
      data-sky={page ? undefined : (season ?? "morning")}
      data-reading={reading ? "" : undefined}
      data-still={moving && !reading ? undefined : ""}
    >
      {/* The season happens outside. It sits behind the wall, so it only shows through the window. */}
      {season === "newyear" && <Fireworks moving={moving} />}
      <i className="far" />
      <i className="near" />
      {season === "christmas" && [1, 2, 3].map((n) => <b key={n} className="snow" />)}
      <svg>
        <path ref={shade} fillRule="evenodd" />
      </svg>
    </div>
  );
}
