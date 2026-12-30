"use client";

import { useEffect, useRef, type RefObject } from "react";
import { motion, useMotionValue } from "framer-motion";
import { FolderIcon } from "@/components/icons/AppIcons";
import type { DesktopItem } from "@/lib/desktop-items";
import type { Position } from "@/lib/use-icon-positions";
import { useViewport } from "@/lib/use-viewport";

const COLUMN = 104;
const ROW = 104;

interface Props {
  item: DesktopItem;
  index: number;
  bounds: RefObject<HTMLDivElement | null>;
  offset?: Position;
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
  onMove: (position: Position) => void;
}

export function DesktopIcon({ item, index, bounds, offset, selected, onSelect, onOpen, onMove }: Props) {
  const vp = useViewport();
  const dragged = useRef(false);

  // Like Finder, icons fill down from the top-right corner.
  const rows = Math.max(1, Math.floor((vp.h - 136) / ROW));
  const right = Math.floor(index / rows) * COLUMN;
  const top = (index % rows) * ROW;

  // A saved offset may come from a bigger screen; pull it back into view.
  const dx = Math.min(right, Math.max(right + 120 - vp.w, offset?.x ?? 0));
  const dy = Math.min(vp.h - 240 - top, Math.max(-top, offset?.y ?? 0));
  const x = useMotionValue(dx);
  const y = useMotionValue(dy);

  useEffect(() => {
    x.set(dx);
    y.set(dy);
  }, [dx, dy, x, y]);

  return (
    <motion.button
      drag
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={bounds}
      onPointerDown={(event) => {
        event.stopPropagation();
        onSelect();
      }}
      onDragStart={() => {
        dragged.current = true;
      }}
      onDragEnd={() => {
        onMove({ x: x.get(), y: y.get() });
        window.setTimeout(() => {
          dragged.current = false;
        });
      }}
      onDoubleClick={() => !dragged.current && onOpen()}
      // detail is 0 when a click comes from the keyboard.
      onClick={(event) => event.detail === 0 && onOpen()}
      onFocus={onSelect}
      style={{ right, top, x, y }}
      className="on-wallpaper pointer-events-auto absolute flex w-24 select-none flex-col items-center gap-1 rounded-lg p-1 outline-none"
    >
      <span className={`rounded-lg p-1 ${selected ? "bg-black/25 ring-2 ring-white/40" : ""}`}>
        <span className="block h-[58px] w-[58px] drop-shadow-md"><FolderIcon /></span>
      </span>
      <span className={`whitespace-nowrap rounded-[5px] px-1.5 text-[12.5px] font-medium leading-[18px] ${selected ? "bg-accent [text-shadow:none]" : ""}`}>
        {item.label}
      </span>
    </motion.button>
  );
}
