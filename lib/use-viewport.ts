"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

export function useViewport(): { w: number; h: number } {
  const size = useSyncExternalStore(
    subscribe,
    () => `${window.innerWidth}x${window.innerHeight}`,
    () => "1440x900"
  );
  const [w, h] = size.split("x").map(Number);
  return { w, h };
}
