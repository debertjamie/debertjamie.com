"use client";
import { useT } from "next-i18next/client";
import { useEffect, useRef, type PointerEvent } from "react";
import createGlobe, { type COBEOptions, type Globe as Cobe } from "cobe";
import { useTheme } from "next-themes";

const YOGYAKARTA = { id: "yogyakarta", location: [-7.765479212924204, 110.37173394417341] as [number, number], size: 0.05 };

// WebGL can't read the tokens in globals.css, so these repeat its colours as 0 to 1.
const LIGHT: Partial<COBEOptions> = { dark: 0, baseColor: [0.95, 0.98, 0.93], glowColor: [0.86, 0.9, 0.83], mapBrightness: 1.6, markerColor: [0.91, 0.61, 0.07] };
const DARK: Partial<COBEOptions> = { dark: 1, baseColor: [0.32, 0.42, 0.36], glowColor: [0.1, 0.15, 0.12], mapBrightness: 5, markerColor: [0.95, 0.71, 0.24] };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function Globe() {
  const { t } = useT("home");
  const isDark = useTheme().resolvedTheme === "dark";
  const canvas = useRef<HTMLCanvasElement>(null);
  const globe = useRef<Cobe | null>(null);
  const turn = useRef({ phi: 2.75, theta: -0.15 });
  const drag = useRef<{ x: number; y: number; phi: number; theta: number } | null>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;

    const size = () => {
      const width = el.clientWidth || 280;
      return { width, height: width, devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2) };
    };

    globe.current = createGlobe(el, {
      ...size(),
      ...turn.current,
      dark: 0,
      diffuse: 1.25,
      scale: 1.2,
      mapSamples: 18000,
      mapBrightness: 1.6,
      baseColor: [1, 1, 1],
      markerColor: [1, 1, 1],
      glowColor: [1, 1, 1],
      markerElevation: 0.01,
      markers: [YOGYAKARTA],
    });

    // It only redraws when something changes. The map inside loads a moment
    // later without saying so, so redraw for the first second.
    let frame = 0;
    const until = performance.now() + 1000;
    const settle = (time: number) => {
      globe.current?.update({});
      if (time < until) frame = requestAnimationFrame(settle);
    };
    frame = requestAnimationFrame(settle);

    const resize = new ResizeObserver(() => globe.current?.update(size()));
    resize.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      globe.current?.destroy();
      globe.current = null;
    };
  }, []);

  useEffect(() => {
    globe.current?.update(isDark ? DARK : LIGHT);
  }, [isDark]);

  function grab(event: PointerEvent) {
    drag.current = { x: event.clientX, y: event.clientY, ...turn.current };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent) {
    const from = drag.current;
    if (!from) return;
    turn.current = {
      phi: from.phi + (event.clientX - from.x) / 180,
      theta: clamp(from.theta - (event.clientY - from.y) / 220, -1, 1),
    };
    globe.current?.update(turn.current);
  }

  const drop = () => {
    drag.current = null;
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-70 md:max-w-none">
      {/* touch-pan-y: a finger can still scroll the page past the globe. */}
      <canvas
        ref={canvas}
        role="img"
        aria-label={t("now.globe")}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={drop}
        onPointerCancel={drop}
        className="size-full cursor-grab touch-pan-y active:cursor-grabbing"
      />
      {/* cobe publishes the marker as a CSS anchor and says when it faces us. */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[anchor(top)] left-[anchor(center)] -translate-x-1/2 -translate-y-2 rounded bg-ink px-2 py-0.5 text-base font-semibold whitespace-nowrap text-wall transition-opacity"
        style={{ positionAnchor: `--cobe-${YOGYAKARTA.id}`, opacity: `var(--cobe-visible-${YOGYAKARTA.id}, 0)` }}
      >
        {t("now.place")}
      </span>
    </div>
  );
}
