"use client";

import { useEffect, useRef } from "react";
import { parseLink } from "./links";
import { useWindows } from "./windows";

/** Opens what the address points to, on arrival and when it changes. */
export function useDeepLink() {
  const { open } = useWindows();
  const latest = useRef(open);
  useEffect(() => {
    latest.current = open;
  }, [open]);

  useEffect(() => {
    const follow = () => {
      const target = parseLink(window.location.hash);
      if (target) latest.current(target.app, target.param);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
}
