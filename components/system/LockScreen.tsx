"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AppleLogo } from "@/components/icons/AppIcons";
import { useSystem } from "@/lib/system";
import { useNow } from "@/lib/use-now";

export function LockScreen() {
  const now = useNow();
  const { setOverlay } = useSystem();

  useEffect(() => {
    const unlock = () => setOverlay(null);
    window.addEventListener("keydown", unlock);
    return () => window.removeEventListener("keydown", unlock);
  }, [setOverlay]);

  return (
    <motion.button
      autoFocus
      aria-label="Unlock"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.35 }}
      onClick={() => setOverlay(null)}
      className="wallpaper on-wallpaper fixed inset-0 z-[2000] flex w-full flex-col items-center justify-between py-[9vh] outline-none"
    >
      <span>
        <span className="block text-[22px] font-semibold">
          {now?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </span>
        <span className="block text-[clamp(88px,13vw,150px)] font-bold leading-none tracking-tight text-white/90">
          {now?.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/ ?[AP]M/, "")}
        </span>
      </span>
      <span className="flex flex-col items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ilgiz.webp" alt="" className="h-14 w-14 rounded-full object-cover" />
        <span className="text-[15px] font-semibold">Ilgiz Satkynov</span>
        <span className="text-[13px] opacity-80 pointer-coarse:hidden">Click or press any key to unlock</span>
        <span className="hidden text-[13px] opacity-80 pointer-coarse:block">Tap to unlock</span>
      </span>
    </motion.button>
  );
}

export function BootScreen() {
  const { setOverlay } = useSystem();
  return (
    <motion.div
      role="status"
      aria-label="Restarting"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[2100] flex flex-col items-center justify-center gap-16 bg-black text-white"
    >
      <AppleLogo className="h-24 w-24" />
      <span className="h-1.5 w-52 overflow-hidden rounded-full bg-white/25">
        <motion.span
          className="block h-full origin-left rounded-full bg-white"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
          onAnimationComplete={() => setOverlay("lock")}
        />
      </span>
    </motion.div>
  );
}
