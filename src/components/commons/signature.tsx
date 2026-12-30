"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { INK, STROKES } from "./signature-paths";

// Debert's Chinese name in their own hand. It writes itself once, when it comes into view.
export function Signature({ className = "" }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = svg.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.setAttribute("data-written", "");
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={svg} viewBox="0 0 388 144" role="img" aria-label="陳宥維" lang="zh-Hant" className={`signature ${className}`}>
      {/* The mask follows the pen, and uncovers the ink stroke by stroke. */}
      <mask id="signature-pen" maskUnits="userSpaceOnUse" x="0" y="0" width="388" height="144">
        {STROKES.map(([path, start, duration]) => (
          <path
            key={path}
            d={path}
            pathLength="1"
            style={{ "--start": `${start}s`, "--for": `${duration}s` } as CSSProperties}
          />
        ))}
      </mask>
      <path d={INK} fill="currentColor" fillRule="evenodd" mask="url(#signature-pen)" />
    </svg>
  );
}
