"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from "react";

type DraggableProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel"
> & {
  children: ReactNode;
  initialRotation?: number;
  initialX?: number;
  initialY?: number;
  className?: string;
  style?: CSSProperties;
};

// The last one picked up stays on top of the others.
let highest = 1;

export function Draggable({
  children,
  initialRotation = 0,
  initialX = 0,
  initialY = 0,
  className = "",
  style,
  ...rest
}: DraggableProps) {
  const [dragDelta, setDragDelta] = useState({ x: 0, y: 0 });
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const [zIndex, setZIndex] = useState(1);
  const startCursorPos = useRef({ x: 0, y: 0 });

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(true);
    setZIndex(++highest);
    event.currentTarget.setPointerCapture(event.pointerId);
    startCursorPos.current = { x: event.clientX, y: event.clientY };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    setDragDelta({
      x: event.clientX - startCursorPos.current.x,
      y: event.clientY - startCursorPos.current.y,
    });
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setPosition((prev) => ({ x: prev.x + dragDelta.x, y: prev.y + dragDelta.y }));
    setDragDelta({ x: 0, y: 0 });
  }

  // touch-pan-y: on phones a swipe up or down still scrolls the page, a sideways one picks the item up.
  return (
    <div
      {...rest}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`touch-pan-y select-none cursor-grab active:cursor-grabbing ${className}`}
      style={{
        ...style,
        zIndex,
        transform: `translate(${position.x + dragDelta.x}px, ${position.y + dragDelta.y}px) rotate(${initialRotation}deg)`,
      }}
    >
      {children}
    </div>
  );
}