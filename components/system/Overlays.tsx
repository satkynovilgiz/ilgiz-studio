"use client";

import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { applyPreferences, usePreferences } from "@/lib/preferences";
import { useSounds } from "@/lib/use-sounds";
import { useNow } from "@/lib/use-now";
import { useDeepLink } from "@/lib/use-deep-link";
import { useSystem } from "@/lib/system";
import { ControlCenter } from "./ControlCenter";
import { Launchpad } from "./Launchpad";
import { BootScreen, LockScreen } from "./LockScreen";
import { Notifications } from "./Notifications";
import { Spotlight } from "./Spotlight";

export function Overlays() {
  const { overlay, setOverlay } = useSystem();
  const { brightness } = usePreferences();
  useDeepLink();
  useSounds();
  const hour = useNow()?.getHours();

  useEffect(() => {
    applyPreferences();
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", applyPreferences);
    return () => media.removeEventListener("change", applyPreferences);
  }, []);

  // Moves the dynamic wallpaper on while the page stays open.
  useEffect(applyPreferences, [hour]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (overlay === "lock" || overlay === "boot") return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOverlay(overlay === "spotlight" ? null : "spotlight");
      } else if (event.key === "Escape" && overlay) {
        setOverlay(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlay, setOverlay]);

  return (
    <>
      <AnimatePresence>
        {overlay === "spotlight" && <Spotlight key="spotlight" />}
        {overlay === "launchpad" && <Launchpad key="launchpad" />}
        {overlay === "control" && <ControlCenter key="control" />}
        {overlay === "lock" && <LockScreen key="lock" />}
        {overlay === "boot" && <BootScreen key="boot" />}
      </AnimatePresence>
      <Notifications />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[3000] bg-black"
        style={{ opacity: (100 - brightness) / 100 }}
      />
    </>
  );
}
