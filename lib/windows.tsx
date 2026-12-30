"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { AppId } from "./apps";

export type Tile = "left" | "right";

export interface WindowState {
  id: AppId;
  minimized: boolean;
  maximized: boolean;
  /** Filling half of the screen. */
  tile: Tile | null;
  /** What the app should show: a folder, a note, a project… */
  param?: string;
  /** Bumped when a new param arrives so the app remounts on it. */
  nonce: number;
  /** Order of opening, used to cascade initial positions. */
  slot: number;
}

interface WindowsValue {
  /** Back-to-front. */
  windows: WindowState[];
  active: AppId | null;
  open: (id: AppId, param?: string) => void;
  close: (id: AppId) => void;
  closeAll: () => void;
  focus: (id: AppId) => void;
  minimize: (id: AppId) => void;
  toggleMaximize: (id: AppId) => void;
  setTile: (id: AppId, tile: Tile | null) => void;
}

const WindowsContext = createContext<WindowsValue | null>(null);

function toFront(list: WindowState[], id: AppId, patch: Partial<WindowState> = {}) {
  const target = list.find((w) => w.id === id);
  if (!target) return list;
  return [...list.filter((w) => w.id !== id), { ...target, ...patch }];
}

export function WindowsProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>([]);

  const value = useMemo<WindowsValue>(() => {
    const visible = windows.filter((w) => !w.minimized);
    return {
      windows,
      active: visible.at(-1)?.id ?? null,
      open: (id, param) =>
        setWindows((prev) => {
          const existing = prev.find((w) => w.id === id);
          if (existing) {
            return toFront(prev, id, {
              minimized: false,
              ...(param !== undefined && { param, nonce: existing.nonce + 1 }),
            });
          }
          const slot = prev.length === 0 ? 0 : Math.max(...prev.map((w) => w.slot)) + 1;
          return [...prev, { id, param, minimized: false, maximized: false, tile: null, nonce: 0, slot }];
        }),
      close: (id) => setWindows((prev) => prev.filter((w) => w.id !== id)),
      closeAll: () => setWindows([]),
      focus: (id) =>
        setWindows((prev) => {
          const top = prev.at(-1);
          return top?.id === id && !top.minimized ? prev : toFront(prev, id, { minimized: false });
        }),
      minimize: (id) =>
        setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))),
      toggleMaximize: (id) => setWindows((prev) => {
        const target = prev.find((w) => w.id === id);
        return target ? toFront(prev, id, { maximized: !target.maximized, tile: null }) : prev;
      }),
      setTile: (id, tile) => setWindows((prev) => toFront(prev, id, { tile, maximized: false })),
    };
  }, [windows]);

  return <WindowsContext.Provider value={value}>{children}</WindowsContext.Provider>;
}

export function useWindows() {
  const ctx = useContext(WindowsContext);
  if (!ctx) throw new Error("useWindows must be used within a WindowsProvider");
  return ctx;
}
