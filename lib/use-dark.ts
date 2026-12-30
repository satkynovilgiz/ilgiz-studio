"use client";

import { isDark, usePreferences } from "./preferences";
import { useMediaQuery } from "./use-media-query";

/** Whether dark mode is showing right now, including when it follows the system. */
export function useDark(): boolean {
  const { theme } = usePreferences();
  const system = useMediaQuery("(prefers-color-scheme: dark)");
  if (typeof window === "undefined") return false;
  return theme === "auto" ? system : isDark();
}
