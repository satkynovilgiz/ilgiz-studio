"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { AboutIcon } from "@/components/icons/AppIcons";
import { useSystem } from "@/lib/system";
import { useWindows } from "@/lib/windows";

const WELCOMED = "ilgiz-studio:welcomed";

export function Notifications() {
  const { notice, notify, dismiss, overlay } = useSystem();
  const { windows } = useWindows();
  const visible = notice && !overlay && !(notice.idleOnly && windows.length > 0);

  // Greets first-time visitors with how to get around.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (localStorage.getItem(WELCOMED)) return;
        localStorage.setItem(WELCOMED, "1");
      } catch {
        // Storage unavailable: greet anyway.
      }
      const touch = !window.matchMedia("(min-width: 768px) and (pointer: fine)").matches;
      notify(
        "Welcome to ILGIZ.STUDIO",
        touch ? "Tap an app to look around." : "Double-click a folder, or press ⌘K / Ctrl K to search.",
        true
      );
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [notify]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-3 top-3 z-[1300] sm:left-auto sm:w-[350px] mac:top-10">
      <AnimatePresence mode="popLayout">
        {visible && (
          <motion.div
            key={notice.id}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="glass pointer-events-auto flex items-center gap-3 rounded-[22px] p-3 text-[13px] text-ink"
          >
            <span className="h-10 w-10 shrink-0"><AboutIcon /></span>
            <span className="min-w-0 flex-1 leading-snug [overflow-wrap:anywhere]">
              <span className="block font-semibold">{notice.title}</span>
              {notice.body}
            </span>
            <button aria-label="Dismiss notification" onClick={dismiss} className="self-start rounded-full bg-fill p-1">
              <X className="h-3 w-3" strokeWidth={2.6} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
