"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { APPS, type AppId } from "@/lib/apps";
import { useWindows } from "@/lib/windows";

/** Full-screen app on phones and iPads. Swipe the bottom bar up, or tap it, to go home. */
export function AppScreen({ id, children }: { id: AppId; children: ReactNode }) {
  const { closeAll } = useWindows();
  return (
    <motion.div
      role="dialog"
      aria-label={APPS[id].name}
      initial={{ opacity: 0, scale: 0.6, borderRadius: 60 }}
      animate={{ opacity: 1, scale: 1, borderRadius: 0 }}
      exit={{ opacity: 0, scale: 0.6, borderRadius: 60 }}
      transition={{ type: "spring", stiffness: 380, damping: 36 }}
      className="fixed inset-0 z-[100] flex flex-col overflow-hidden bg-chrome pt-[env(safe-area-inset-top)] text-ink"
    >
      <div className="min-h-0 flex-1">{children}</div>
      <motion.button
        aria-label="Go to Home Screen"
        onPanEnd={(_, info) => info.offset.y < -20 && closeAll()}
        onClick={closeAll}
        className="flex h-[30px] w-full shrink-0 touch-none items-center justify-center bg-chrome pb-[env(safe-area-inset-bottom)] [box-sizing:content-box]"
      >
        <span className="h-[5px] w-36 rounded-full bg-ink" />
      </motion.button>
    </motion.div>
  );
}
