import { useSyncExternalStore } from "react";

// Whether the leaf shadows move. Shared by the light and its switch in the
// footer, and remembered in this browser.
const KEY = "leaves";

// Single posts and notes, where the leaves always keep still.
export const isReading = (path: string) => /^\/[^/]+\/blog\/./.test(path);

const listeners = new Set<() => void>();
let moving: boolean | null = null;

function read() {
  if (moving === null) {
    try {
      moving = localStorage.getItem(KEY) !== "still";
    } catch {
      moving = true;
    }
  }
  return moving;
}

export function setLeavesMoving(next: boolean) {
  moving = next;
  try {
    localStorage.setItem(KEY, next ? "moving" : "still");
  } catch {
    // Storage can be blocked; the choice then lasts until the page reloads.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const useLeavesMoving = () => useSyncExternalStore(subscribe, read, () => true);
