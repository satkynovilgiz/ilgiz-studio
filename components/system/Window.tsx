"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { APPS } from "@/lib/apps";
import { useViewport } from "@/lib/use-viewport";
import { useWindows, type Tile, type WindowState } from "@/lib/windows";
import { TrafficLights } from "./TrafficLights";

export const MENU_BAR = 28;
const DOCK_SPACE = 92;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

type Edge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

const EDGES: Record<Edge, string> = {
  n: "inset-x-3 -top-1 h-2 cursor-ns-resize",
  s: "inset-x-3 -bottom-1 h-2 cursor-ns-resize",
  e: "inset-y-3 -right-1 w-2 cursor-ew-resize",
  w: "inset-y-3 -left-1 w-2 cursor-ew-resize",
  ne: "-right-1 -top-1 h-4 w-4 cursor-nesw-resize",
  nw: "-left-1 -top-1 h-4 w-4 cursor-nwse-resize",
  se: "-bottom-1 -right-1 h-4 w-4 cursor-nwse-resize",
  sw: "-bottom-1 -left-1 h-4 w-4 cursor-nesw-resize",
};

/** Keeps a window inside the screen: title bar reachable, never under the menu bar. */
function fit(rect: Rect, vp: { w: number; h: number }): Rect {
  const w = Math.min(rect.w, vp.w - 16);
  const h = Math.min(rect.h, vp.h - MENU_BAR - 12);
  return {
    w,
    h,
    x: Math.min(vp.w - 120, Math.max(120 - w, rect.x)),
    y: Math.min(vp.h - 60, Math.max(MENU_BAR + 2, rect.y)),
  };
}

/** Where a tiled or zoomed window sits, clear of the menu bar and Dock. */
function placed(place: Tile | "full", vp: { w: number; h: number }): Rect {
  const h = vp.h - MENU_BAR - DOCK_SPACE;
  if (place === "full") return { x: 0, y: MENU_BAR, w: vp.w, h };
  const w = Math.floor(vp.w / 2) - 12;
  return { x: place === "left" ? 8 : vp.w - w - 8, y: MENU_BAR + 8, w, h: h - 8 };
}

export function Window({ win, z, children }: { win: WindowState; z: number; children: ReactNode }) {
  const app = APPS[win.id];
  const vp = useViewport();
  const { active, focus, close, minimize, toggleMaximize, setTile } = useWindows();
  const ref = useRef<HTMLDivElement>(null);
  const isActive = active === win.id;

  const [rect, setRect] = useState<Rect>(() => {
    const h = Math.min(app.height, vp.h - MENU_BAR - DOCK_SPACE - 12);
    const shift = (win.slot % 6) * 26;
    const w = Math.min(app.width, vp.w - 32);
    return {
      w,
      h,
      x: Math.min(vp.w - w - 12, Math.max(16, (vp.w - w) / 2 - 40) + shift),
      // Cascade downwards only as far as the Dock.
      y: Math.min(
        vp.h - DOCK_SPACE - h,
        Math.max(MENU_BAR + 8, MENU_BAR + (vp.h - MENU_BAR - DOCK_SPACE - h) / 2 - 20) + shift
      ),
    };
  });
  const [moving, setMoving] = useState(false);
  const [snap, setSnap] = useState<Tile | "full" | null>(null);

  const shown = win.maximized
    ? placed("full", vp)
    : win.tile
      ? placed(win.tile, vp)
      : fit(rect, vp);

  // Move keyboard focus into the window when it comes to the front.
  useEffect(() => {
    if (isActive && !ref.current?.contains(document.activeElement)) {
      ref.current?.focus({ preventScroll: true });
    }
  }, [isActive]);

  /** The screen edge under the pointer, if dropping there would place the window. */
  const edgeAt = (e: { clientX: number; clientY: number }): Tile | "full" | null =>
    e.clientX <= 6 ? "left" : e.clientX >= vp.w - 6 ? "right" : e.clientY <= MENU_BAR - 6 ? "full" : null;

  const track = (event: PointerEvent, update: (dx: number, dy: number) => Rect, snaps = false) => {
    if (event.button !== 0) return;
    const { clientX, clientY } = event;
    const move = (e: globalThis.PointerEvent) => {
      setMoving(true);
      setRect(update(e.clientX - clientX, e.clientY - clientY));
      if (snaps) setSnap(edgeAt(e));
    };
    const stop = (e: globalThis.PointerEvent) => {
      setMoving(false);
      setSnap(null);
      const edge = snaps && e.type === "pointerup" && Math.hypot(e.clientX - clientX, e.clientY - clientY) > 4 ? edgeAt(e) : null;
      if (edge === "full") toggleMaximize(win.id);
      else if (edge) setTile(win.id, edge);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  };

  /** Apps mark their toolbars with data-drag; controls inside still work normally. */
  const inTitleBar = (target: EventTarget) => {
    const el = target as Element;
    return !!el.closest("[data-drag]") && !el.closest("button, input, a, textarea, select");
  };

  const onPointerDown = (event: PointerEvent) => {
    focus(win.id);
    if (win.maximized || !inTitleBar(event.target)) return;
    // Dragging a tiled window gives it back its own size, under the pointer.
    const start = win.tile ? { ...fit(rect, vp), x: event.clientX - rect.w / 2, y: shown.y } : shown;
    track(event, (dx, dy) => {
      if (win.tile && Math.hypot(dx, dy) > 4) setTile(win.id, null);
      return fit({ ...start, x: start.x + dx, y: start.y + dy }, vp);
    }, true);
  };

  const startResize = (event: PointerEvent, edge: Edge) => {
    event.stopPropagation();
    event.preventDefault();
    focus(win.id);
    const s = shown;
    if (win.tile) {
      setRect(s);
      setTile(win.id, null);
    }
    track(event, (dx, dy) => {
      const next = { ...s };
      if (edge.includes("e")) next.w = Math.max(app.minWidth, s.w + dx);
      if (edge.includes("s")) next.h = Math.max(app.minHeight, s.h + dy);
      if (edge.includes("w")) {
        next.w = Math.max(app.minWidth, s.w - dx);
        next.x = s.x + s.w - next.w;
      }
      if (edge.includes("n")) {
        next.h = Math.min(s.y + s.h - MENU_BAR - 2, Math.max(app.minHeight, s.h - dy));
        next.y = s.y + s.h - next.h;
      }
      return next;
    });
  };

  // Minimizing flies the window into its own Dock icon.
  const dockTarget = () => {
    const icon = document.querySelector(`[data-dock="${win.id}"]`)?.getBoundingClientRect();
    const cx = icon ? icon.x + icon.width / 2 : vp.w / 2;
    return { x: cx - (shown.x + shown.w / 2), y: vp.h - 40 - (shown.y + shown.h / 2) };
  };

  const target = snap && placed(snap, vp);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-label={app.name}
      data-window={win.id}
      data-active={isActive}
      tabIndex={-1}
      inert={win.minimized}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={
        win.minimized
          ? { opacity: 0, scale: 0.06, ...dockTarget(), transitionEnd: { visibility: "hidden" } }
          : { opacity: 1, scale: 1, x: 0, y: 0, visibility: "visible" }
      }
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
      transition={{ type: "spring", stiffness: 340, damping: 34 }}
      onPointerDown={onPointerDown}
      onDoubleClick={(event) => inTitleBar(event.target) && toggleMaximize(win.id)}
      style={{ left: shown.x, top: shown.y, width: shown.w, height: shown.h, zIndex: 100 + z }}
      className={`group/window fixed rounded-[14px] outline-none [--aside-top:50px] [--lights:92px] ${
        moving ? "" : "transition-[left,top,width,height] duration-300 ease-out"
      } ${
        isActive
          ? "shadow-[0_0_0_0.5px_rgba(0,0,0,0.35),0_28px_70px_rgba(0,0,0,0.5)]"
          : "shadow-[0_0_0_0.5px_rgba(0,0,0,0.3),0_12px_32px_rgba(0,0,0,0.3)]"
      }`}
    >
      <div className={`h-full overflow-hidden rounded-[14px] text-ink ${moving ? "select-none" : ""}`}>
        {children}
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-[14px] dark:shadow-[inset_0_0_0_0.5px_rgba(255,255,255,0.22)]" />
      <TrafficLights
        active={isActive}
        onClose={() => close(win.id)}
        onMinimize={() => minimize(win.id)}
        onZoom={() => toggleMaximize(win.id)}
      />
      {target &&
        createPortal(
          <div
            aria-hidden
            className="glass pointer-events-none fixed z-[99] rounded-[18px]"
            style={{ left: target.x, top: target.y, width: target.w, height: target.h }}
          />,
          document.querySelector("main")!
        )}
      {!win.maximized &&
        (Object.keys(EDGES) as Edge[]).map((edge) => (
          <div
            key={edge}
            data-edge={edge}
            onPointerDown={(event) => startResize(event, edge)}
            className={`absolute touch-none ${EDGES[edge]}`}
          />
        ))}
    </motion.div>
  );
}
