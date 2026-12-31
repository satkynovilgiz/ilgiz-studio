"use client";

import { motion } from "framer-motion";
import { Expand, Image as ImageIcon, Lock, Moon, Sparkles, Sun, Sunrise, Volume2 } from "lucide-react";
import { toggleFullscreen } from "@/lib/fullscreen";
import { DEFAULTS, nextWallpaper, setPreferences, toggleDark, usePreferences } from "@/lib/preferences";
import { useDark } from "@/lib/use-dark";
import { useSystem } from "@/lib/system";
import { useWindows } from "@/lib/windows";

export function ControlCenter() {
  const { setOverlay } = useSystem();
  const { open } = useWindows();
  const { magnify, brightness, sounds, wallpaper } = usePreferences();
  const dark = useDark();

  const dynamic = wallpaper === "dynamic";

  const tiles = [
    { label: "Dark Mode", state: dark ? "On" : "Off", on: dark, Icon: Moon, run: toggleDark },
    { label: "Dock Zoom", state: magnify ? "On" : "Off", on: magnify, Icon: Sparkles, run: () => setPreferences({ magnify: !magnify }) },
    { label: "Sounds", state: sounds ? "On" : "Off", on: sounds, Icon: Volume2, run: () => setPreferences({ sounds: !sounds }) },
    {
      label: "Day & Night",
      state: dynamic ? "On" : "Off",
      on: dynamic,
      Icon: Sunrise,
      run: () => setPreferences({ wallpaper: dynamic ? DEFAULTS.wallpaper : "dynamic" }),
    },
  ];
  const actions = [
    { label: "Wallpaper", Icon: ImageIcon, run: nextWallpaper },
    { label: "Full Screen", Icon: Expand, run: toggleFullscreen },
    { label: "Lock", Icon: Lock, run: () => setOverlay("lock") },
  ];
  const card = "rounded-[20px] bg-white/35 dark:bg-white/10";

  return (
    <div className="fixed inset-0 z-[1080]" onPointerDown={() => setOverlay(null)}>
      <motion.div
        role="dialog"
        aria-label="Control Center"
        initial={{ opacity: 0, y: -8, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.16 }}
        onPointerDown={(event) => event.stopPropagation()}
        className="glass absolute right-2 top-9 grid w-[318px] origin-top-right grid-cols-2 gap-2.5 rounded-[28px] p-3 text-[13px] text-ink"
      >
        {tiles.map(({ label, state, on, Icon, run }) => (
          <button key={label} role="switch" aria-checked={on} aria-label={label} onClick={run} className={`${card} flex items-center gap-2.5 p-3 text-left`}>
            <span className={`flex h-8 w-8 items-center justify-center rounded-full ${on ? "bg-accent text-white" : "bg-fill"}`}>
              <Icon className="h-4 w-4" strokeWidth={2.3} />
            </span>
            <span className="leading-tight">
              <span className="block font-semibold">{label}</span>
              <span className="text-[11px] opacity-65">{state}</span>
            </span>
          </button>
        ))}

        <label className={`${card} col-span-2 p-3`}>
          <span className="mb-2 block font-semibold">Display</span>
          <span className="flex items-center gap-2.5">
            <Sun className="h-4 w-4 opacity-65" />
            <input
              type="range"
              min={30}
              max={100}
              value={brightness}
              aria-label="Brightness"
              onChange={(event) => setPreferences({ brightness: Number(event.target.value) })}
              className="w-full accent-(--accent)"
            />
          </span>
        </label>

        <div className="col-span-2 grid grid-cols-3 gap-2.5">
          {actions.map(({ label, Icon, run }) => (
            <button key={label} onClick={run} className={`${card} flex flex-col items-center gap-1.5 py-3 text-[11px] font-medium`}>
              <Icon className="h-[18px] w-[18px]" />
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            setOverlay(null);
            open("mail");
          }}
          className={`${card} col-span-2 flex items-center gap-2.5 p-3 text-left`}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#34c759]" />
          <span className="flex-1 font-semibold">Available for new projects</span>
          <span className="opacity-65">Write me</span>
        </button>
      </motion.div>
    </div>
  );
}
