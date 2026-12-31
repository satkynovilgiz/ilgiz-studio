"use client";

import { useEffect, useRef } from "react";
import { play } from "./sounds";
import { useWindows } from "./windows";

/** Plays a sound when something happens on the desktop. */
export function useSounds() {
  const count = useWindows().windows.length;
  const before = useRef(count);

  useEffect(() => {
    if (count !== before.current) play(count > before.current ? "open" : "close");
    before.current = count;
  }, [count]);
}
