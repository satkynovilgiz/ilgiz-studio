"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

export type Overlay = "spotlight" | "launchpad" | "control" | "lock" | "boot" | null;

export interface Notice {
  id: number;
  title: string;
  body: string;
  /** Only worth showing while no window is open. */
  idleOnly?: boolean;
}

interface SystemValue {
  overlay: Overlay;
  setOverlay: (overlay: Overlay) => void;
  notice: Notice | null;
  notify: (title: string, body: string, idleOnly?: boolean) => void;
  dismiss: () => void;
}

const SystemContext = createContext<SystemValue | null>(null);

export function SystemProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const notify = useCallback((title: string, body: string, idleOnly?: boolean) => {
    window.clearTimeout(timer.current);
    setNotice({ id: Date.now(), title, body, idleOnly });
    timer.current = window.setTimeout(() => setNotice(null), 6000);
  }, []);
  const dismiss = useCallback(() => setNotice(null), []);

  const value = useMemo(
    () => ({ overlay, setOverlay, notice, notify, dismiss }),
    [overlay, notice, notify, dismiss]
  );
  return <SystemContext.Provider value={value}>{children}</SystemContext.Provider>;
}

export function useSystem() {
  const ctx = useContext(SystemContext);
  if (!ctx) throw new Error("useSystem must be used within a SystemProvider");
  return ctx;
}
