"use client";

import { AnimatePresence } from "framer-motion";
import { AppContent } from "@/components/apps/AppContent";
import { AppScreen } from "@/components/ios/AppScreen";
import { useMediaQuery } from "@/lib/use-media-query";
import { APPS } from "@/lib/apps";
import { useWindows } from "@/lib/windows";
import { AppBoundary } from "./AppBoundary";
import { Window } from "./Window";

export function WindowLayer() {
  const { windows, active } = useWindows();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (!isDesktop) {
    const top = windows.find((w) => w.id === active);
    return (
      <AnimatePresence>
        {top && (
          <AppScreen key={top.id} id={top.id}>
            <AppBoundary key={top.nonce} name={APPS[top.id].name}>
              <AppContent id={top.id} param={top.param} />
            </AppBoundary>
          </AppScreen>
        )}
      </AnimatePresence>
    );
  }

  // Rendered in a stable order: re-sorting DOM nodes on focus would reset
  // scroll positions and drop the click that caused the focus.
  const stable = [...windows].sort((a, b) => a.slot - b.slot);
  return (
    <AnimatePresence>
      {stable.map((win) => (
        <Window key={win.id} win={win} z={windows.indexOf(win)}>
          <AppBoundary key={win.nonce} name={APPS[win.id].name}>
            <AppContent id={win.id} param={win.param} />
          </AppBoundary>
        </Window>
      ))}
    </AnimatePresence>
  );
}
