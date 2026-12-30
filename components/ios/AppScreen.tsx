"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { APPS, type AppId } from "@/lib/apps";
import { useWindows } from "@/lib/windows";

/** Full-screen app on phones and iPads. Swipe the bottom bar up, or tap it, to go home. */
export function AppScreen({ id, children }: { id: AppId; children: ReactNode }) {
  const { windows, close, closeAll } = useWindows();
  const previous = windows.at(-2);
  // Terminal is always dark, so its bottom bar has to be too.
  const bar = id === "terminal" ? "bg-[#17171b] text-white" : "bg-chrome text-ink";

  return (
    <motion.div
      role="dialog"
      aria-label={APPS[id].name}
      initial={{ opacity: 0, scale: 0.6, borderRadius: 60 }}
      animate={{ opacity: 1, scale: 1, borderRadius: 0 }}
      exit={{ opacity: 0, scale: 0.6, borderRadius: 60 }}
      transition={{ type: "spring", stiffness: 380, damping: 36 }}
      className={`fixed inset-0 z-[100] flex flex-col overflow-hidden pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pt-[env(safe-area-inset-top)] ${bar}`}
    >
      <div className="min-h-0 flex-1 text-ink">{children}</div>
      <div className="relative shrink-0 pb-[env(safe-area-inset-bottom)]">
        <motion.button
          aria-label="Go to Home Screen"
          onPanEnd={(_, info) => info.offset.y < -20 && closeAll()}
          onClick={closeAll}
          className="flex h-[34px] w-full touch-none items-center justify-center"
        >
          <span className="h-[5px] w-36 rounded-full bg-current" />
        </motion.button>
        {previous && (
          <button
            onClick={() => close(id)}
            className="absolute left-1 top-0 flex h-[34px] items-center px-2 text-[12px] font-semibold"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.6} />
            {APPS[previous.id].name.split(" ")[0]}
          </button>
        )}
      </div>
    </motion.div>
  );
}
