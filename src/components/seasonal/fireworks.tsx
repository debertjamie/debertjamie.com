"use client";
import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "@/src/hooks/useReducedMotion";

type Rocket = { x: number; y: number; vy: number; color: number };
type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; color: number };

// Oak green (the accent) and gold; darker in light mode so the sparks show on near-white.
const LIGHT_RGB = ["30, 120, 65", "196, 125, 0"];
const DARK_RGB = ["120, 215, 150", "255, 200, 90"];

const ROCKET_GRAVITY = 300;
const SPARK_GRAVITY = 45;
const DRAG = 1.8;

const between = (min: number, max: number) => min + Math.random() * (max - min);

export default function Fireworks({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  // A ref, so pausing freezes the scene instead of restarting it.
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let rockets: Rocket[] = [];
    let sparks: Spark[] = [];
    let nextLaunch = 0;
    let color = 0;

    // Rockets start below the hero and slow to a stop in its upper part, above the name.
    const launch = () => {
      const rise = height * between(0.65, 0.88);
      rockets.push({
        x: width * between(0.12, 0.88),
        y: height,
        vy: -Math.sqrt(2 * ROCKET_GRAVITY * rise),
        color: color++ % 2,
      });
    };

    const burst = (x: number, y: number, tint: number) => {
      const reach = Math.min(width, height) * between(0.2, 0.32);
      const count = width < 640 ? 64 : 120;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const v = reach * DRAG * between(0.35, 1);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * v,
          vy: Math.sin(angle) * v,
          age: 0,
          life: between(1.4, 2.4),
          color: tint,
        });
      }
    };

    const step = (dt: number) => {
      rockets = rockets.filter((r) => {
        r.vy += ROCKET_GRAVITY * dt;
        r.y += r.vy * dt;
        if (r.vy < 0) return true;
        burst(r.x, r.y, r.color);
        return false;
      });
      const drag = Math.exp(-DRAG * dt);
      sparks = sparks.filter((s) => {
        s.vx *= drag;
        s.vy = s.vy * drag + SPARK_GRAVITY * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.age += dt;
        return s.age < s.life;
      });
    };

    const trail = (x: number, y: number, dx: number, dy: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - dx, y - dy);
      ctx.stroke();
    };

    const draw = () => {
      const rgb = document.documentElement.classList.contains("dark") ? DARK_RGB : LIGHT_RGB;
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineWidth = 2.5;
      for (const r of rockets) {
        ctx.strokeStyle = `rgba(${rgb[r.color]}, 0.6)`;
        trail(r.x, r.y, 0, r.vy * 0.05);
      }
      for (const s of sparks) {
        ctx.strokeStyle = `rgba(${rgb[s.color]}, ${1 - (s.age / s.life) ** 2})`;
        trail(s.x, s.y, s.vx * 0.16, s.vy * 0.16);
      }
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Reduced motion: a still picture of open bursts, no animation loop.
      if (reduced) {
        sparks = [];
        burst(width * 0.2, height * 0.28, 0);
        burst(width * 0.55, height * 0.2, 1);
        burst(width * 0.84, height * 0.32, 0);
        for (let i = 0; i < 14; i++) step(0.05);
      }
      draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    if (reduced) {
      const themeObserver = new MutationObserver(draw);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => {
        themeObserver.disconnect();
        resizeObserver.disconnect();
      };
    }

    let frame = 0;
    let last = 0;
    let visible = true;

    const tick = (time: number) => {
      const dt = pausedRef.current ? 0 : Math.min(Math.max(time - last, 0) / 1000, 0.05);
      last = time;
      nextLaunch -= dt;
      if (nextLaunch <= 0) {
        launch();
        nextLaunch = between(1.1, 2.2);
      }
      step(dt);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const viewObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(frame);
    });
    viewObserver.observe(canvas);
    start();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}
