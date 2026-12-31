"use client";

import { useRef, useState, type ComponentType } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { LaunchpadIcon, TrashIcon } from "@/components/icons/AppIcons";
import { APPS, LINKS, openLink, type AppId } from "@/lib/apps";
import { usePreferences } from "@/lib/preferences";
import { useSystem } from "@/lib/system";
import { useViewport } from "@/lib/use-viewport";
import { useWindows } from "@/lib/windows";

const PINNED: AppId[] = ["safari", "messages", "mail", "photos", "calendar", "calculator", "notes", "terminal", "settings"];

interface ItemProps {
  id: string;
  label: string;
  Icon: ComponentType;
  running?: boolean;
  onOpen: () => void;
  mouseX: MotionValue<number>;
  size: number;
  magnify: boolean;
}

function DockItem({ id, label, Icon, running, onOpen, mouseX, size, magnify }: ItemProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [bouncing, setBouncing] = useState(false);

  const target = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!magnify || !bounds || !Number.isFinite(x)) return size;
    const distance = Math.abs(x - (bounds.x + bounds.width / 2));
    const reach = size * 2.6;
    return distance > reach ? size : size + size * 0.55 * Math.cos((distance / reach) * (Math.PI / 2));
  });
  const width = useSpring(target, { mass: 0.1, stiffness: 260, damping: 18 });

  return (
    <motion.button
      ref={ref}
      data-dock={id}
      aria-label={label}
      style={{ width, height: width }}
      onClick={() => {
        if (!running) setBouncing(true);
        onOpen();
      }}
      className="group relative shrink-0 rounded-[23%] active:brightness-75"
    >
      <span
        onAnimationEnd={() => setBouncing(false)}
        className={`block h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] ${bouncing ? "dock-bounce" : ""}`}
      >
        <Icon />
      </span>
      <span className="glass pointer-events-none absolute -top-11 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg px-2.5 py-1 text-[13px] text-ink group-hover:block group-focus-visible:block">
        {label}
      </span>
      {running && (
        <span className="absolute -bottom-[7px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white/90 shadow" />
      )}
    </motion.button>
  );
}

export function Dock() {
  const mouseX = useMotionValue(Infinity);
  const { windows, open } = useWindows();
  const { overlay, setOverlay } = useSystem();
  const { dockSize, magnify } = usePreferences();
  const { w } = useViewport();

  const count = PINNED.length + LINKS.length + 3;
  // Shrink to fit narrow screens, leaving room for gaps, padding and dividers.
  const size = Math.min(dockSize, (w - 130) / count - 8);
  const shared = { mouseX, size, magnify };
  const divider = <span className="mx-1 h-[70%] w-px self-center bg-white/30" />;

  return (
    <nav
      aria-label="Dock"
      onPointerMove={(event) => event.pointerType === "mouse" && mouseX.set(event.clientX)}
      onPointerLeave={() => mouseX.set(Infinity)}
      style={{ height: size + 18 }}
      className="glass fixed bottom-1.5 left-1/2 z-[1000] hidden -translate-x-1/2 items-end gap-2 rounded-[24px] px-2.5 pb-[11px] mac:flex"
    >
      <DockItem {...shared} id="finder" label="Finder" Icon={APPS.finder.Icon} running={windows.some((x) => x.id === "finder")} onOpen={() => open("finder")} />
      <DockItem {...shared} id="launchpad" label="Launchpad" Icon={LaunchpadIcon} running={false} onOpen={() => setOverlay(overlay === "launchpad" ? null : "launchpad")} />
      {PINNED.map((id) => (
        <DockItem {...shared} key={id} id={id} label={APPS[id].name} Icon={APPS[id].Icon} running={windows.some((x) => x.id === id)} onOpen={() => open(id)} />
      ))}
      {divider}
      {LINKS.map((link) => (
        <DockItem {...shared} key={link.id} id={link.id} label={link.name} Icon={link.Icon} onOpen={() => openLink(link.href)} />
      ))}
      {divider}
      <DockItem {...shared} id="trash" label="Trash" Icon={TrashIcon} onOpen={() => open("finder", "trash")} />
    </nav>
  );
}
