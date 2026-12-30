"use client";

import { motion } from "framer-motion";
import { APP_LIST, LINKS, openLink } from "@/lib/apps";
import { useSystem } from "@/lib/system";
import { useWindows } from "@/lib/windows";

export function Launchpad() {
  const { setOverlay } = useSystem();
  const { open } = useWindows();
  const items = [
    ...APP_LIST.map(({ id, name, Icon }) => ({ id: id as string, name, Icon, run: () => open(id) })),
    ...LINKS.map(({ id, name, Icon, href }) => ({ id, name, Icon, run: () => openLink(href) })),
  ];

  return (
    <motion.div
      role="dialog"
      aria-label="Launchpad"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={() => setOverlay(null)}
      className="fixed inset-0 z-[900] flex items-center justify-center overflow-y-auto bg-black/30 pb-24 pt-12 backdrop-blur-3xl"
    >
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        exit={{ scale: 1.08 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="grid grid-cols-4 gap-x-12 gap-y-8 lg:grid-cols-6 lg:gap-x-16"
      >
        {items.map(({ id, name, Icon, run }, i) => (
          <button
            key={id}
            autoFocus={i === 0}
            onClick={run}
            className="on-wallpaper flex w-28 flex-col items-center gap-2.5 whitespace-nowrap rounded-2xl p-1 text-[13px] active:brightness-75"
          >
            <span className="h-[76px] w-[76px] drop-shadow-lg"><Icon /></span>
            {name}
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
}
