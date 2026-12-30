"use client";

import { useMediaQuery } from "./use-media-query";

/**
 * True for the windowed macOS desktop, false for the iOS / iPadOS home screen.
 * Must match the `mac` variant in app/globals.css.
 */
export function useIsMac(): boolean {
  return useMediaQuery("(min-width: 768px) and (pointer: fine)");
}
