"use client";
import { useEffect, useRef } from "react";
import { REDUCED_MOTION_QUERY } from "@/src/hooks/useReducedMotion";

type Rocket = { x: number; y: number; vy: number; color: number };
type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; color: number };

// Marigold, rose and oak green. Dim in the dark theme, because light text sits on top.
const DAY = ["217, 122, 0", "208, 80, 118", "52, 140, 92"];
const NIGHT = ["142, 90, 16", "158, 68, 94", "43, 117, 73"];

const ROCKET_GRAVITY = 300;
const SPARK_GRAVITY = 45;
const DRAG = 1.8;

const between = (min: number, max: number) => min + Math.random() * (max - min);

// New Year, seen through the window: rockets climb, burst, then fall and fade.
// Drawn behind the leaves and the wall, at one pixel per CSS pixel since it is far away.
export default function Fireworks({ moving }: { moving: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // A ref, so pausing freezes the scene instead of restarting it.
  const movingRef = useRef(moving);
  useEffect(() => {
    movingRef.current = moving;
  }, [moving]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    let width = 0;
    let height = 0;
    let rockets: Rocket[] = [];
    let sparks: Spark[] = [];
    let nextLaunch = 0;
    let color = 0;

    const launch = () => {
      const rise = height * between(0.4, 0.86);
      rockets.push({
        x: width * between(0.34, 0.9),
        y: height,
        vy: -Math.sqrt(2 * ROCKET_GRAVITY * rise),
        color: color++ % DAY.length,
      });
    };

    const burst = (x: number, y: number, tint: number) => {
      const reach = Math.min(width, height) * between(0.22, 0.34);
      const count = width < 640 ? 64 : 110;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const v = reach * DRAG * between(0.35, 1);
        sparks.push({ x, y, vx: Math.cos(angle) * v, vy: Math.sin(angle) * v, age: 0, life: between(1.6, 2.8), color: tint });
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
      const rgb = document.documentElement.classList.contains("dark") ? NIGHT : DAY;
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineWidth = 3.5;
      for (const r of rockets) {
        ctx.strokeStyle = `rgba(${rgb[r.color]}, 0.6)`;
        trail(r.x, r.y, 0, r.vy * 0.07);
      }
      for (const s of sparks) {
        ctx.strokeStyle = `rgba(${rgb[s.color]}, ${1 - (s.age / s.life) ** 2})`;
        trail(s.x, s.y, s.vx * 0.3, s.vy * 0.3);
      }
    };

    const resize = () => {
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
      // Reduced motion: a still picture of open bursts.
      if (still) {
        sparks = [];
        burst(width * 0.78, height * 0.24, 0);
        burst(width * 0.48, height * 0.42, 1);
        burst(width * 0.82, height * 0.66, 2);
        for (let i = 0; i < 14; i++) step(0.05);
      }
      draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    if (still) {
      const themeObserver = new MutationObserver(draw);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => {
        themeObserver.disconnect();
        resizeObserver.disconnect();
      };
    }

    let last = performance.now();
    let frame = requestAnimationFrame(function tick(time) {
      const dt = movingRef.current ? Math.min(Math.max(time - last, 0) / 1000, 0.05) : 0;
      last = time;
      nextLaunch -= dt;
      if (nextLaunch <= 0) {
        launch();
        nextLaunch = between(1.3, 2.4);
      }
      step(dt);
      draw();
      frame = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full blur-[1px]" />;
}
