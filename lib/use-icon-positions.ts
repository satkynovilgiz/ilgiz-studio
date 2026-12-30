"use client";

import { useSyncExternalStore } from "react";

export interface Position {
  x: number;
  y: number;
}

type Positions = Record<string, Position>;

// v2: offsets from an icon's default slot. v1 stored absolute coordinates.
const KEY = "ilgiz-studio:icon-offsets";
const EMPTY: Positions = {};
const listeners = new Set<() => void>();
let cache: Positions | null = null;

function read(): Positions {
  if (!cache) {
    cache = EMPTY;
    try {
      const saved = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
      cache = Object.fromEntries(
        Object.entries(saved as Positions).filter(([, p]) => Number.isFinite(p?.x) && Number.isFinite(p?.y))
      );
    } catch {
      // Missing or unreadable: icons sit in their default slots.
    }
  }
  return cache;
}

function write(next: Positions) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable (private mode): positions last until reload.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

const setPosition = (id: string, position: Position) => write({ ...read(), [id]: position });
const reset = () => write(EMPTY);

export function useIconPositions() {
  const positions = useSyncExternalStore(subscribe, read, () => EMPTY);
  return { positions, setPosition, reset };
}
