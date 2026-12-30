"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const interval = window.setInterval(callback, 1000);
  return () => window.clearInterval(interval);
}

/** Current time, re-rendering once per `step` ms. Null during prerender. */
export function useNow(step = 60_000): Date | null {
  const tick = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / step) * step,
    () => 0
  );
  return tick === 0 ? null : new Date(tick);
}
