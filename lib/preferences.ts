"use client";

import { useSyncExternalStore } from "react";
import { ACCENTS, DEFAULTS, KEY, type Preferences, type Theme } from "./preferences-script";
import { WALLPAPERS, resolveWallpaper } from "./wallpapers";

export { ACCENTS, DEFAULTS, type Theme };

const listeners = new Set<() => void>();
let cache: Preferences | null = null;

/** Drops anything malformed so a stale or edited entry can't break the desktop. */
function sanitize(raw: Partial<Preferences> | null): Preferences {
  const p = { ...DEFAULTS, ...raw };
  const clamp = (n: unknown, min: number, max: number, fallback: number) =>
    typeof n === "number" && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  return {
    theme: ["light", "dark", "auto"].includes(p.theme) ? p.theme : DEFAULTS.theme,
    accent: ACCENTS.some((a) => a.value === p.accent) ? p.accent : DEFAULTS.accent,
    wallpaper: WALLPAPERS.some((w) => w.id === p.wallpaper) ? p.wallpaper : DEFAULTS.wallpaper,
    dockSize: clamp(p.dockSize, 36, 72, DEFAULTS.dockSize),
    magnify: typeof p.magnify === "boolean" ? p.magnify : DEFAULTS.magnify,
    brightness: clamp(p.brightness, 30, 100, DEFAULTS.brightness),
    sounds: typeof p.sounds === "boolean" ? p.sounds : DEFAULTS.sounds,
  };
}

export function getPreferences(): Preferences {
  if (!cache) {
    try {
      cache = sanitize(JSON.parse(window.localStorage.getItem(KEY) ?? "null"));
    } catch {
      cache = DEFAULTS;
    }
  }
  return cache;
}

export function setPreferences(patch: Partial<Preferences>) {
  cache = sanitize({ ...getPreferences(), ...patch });
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Storage unavailable (private mode): the change still applies to this visit.
  }
  applyPreferences();
  listeners.forEach((listener) => listener());
}

export function isDark(): boolean {
  const { theme } = getPreferences();
  return (
    theme === "dark" ||
    (theme === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches)
  );
}

export function applyPreferences() {
  const { accent, wallpaper } = getPreferences();
  const root = document.documentElement;
  root.classList.toggle("dark", isDark());
  root.dataset.wallpaper = resolveWallpaper(wallpaper, new Date().getHours());
  root.style.setProperty("--accent", accent);
}

export function toggleDark() {
  setPreferences({ theme: isDark() ? "light" : "dark" });
}

export function nextWallpaper() {
  const index = WALLPAPERS.findIndex((w) => w.id === getPreferences().wallpaper);
  setPreferences({ wallpaper: WALLPAPERS[(index + 1) % WALLPAPERS.length].id });
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

export function usePreferences(): Preferences {
  return useSyncExternalStore(subscribe, getPreferences, () => DEFAULTS);
}
