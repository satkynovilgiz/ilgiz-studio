"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { APP_LIST, LINKS, openLink } from "@/lib/apps";
import { useSystem } from "@/lib/system";
import { useWindows } from "@/lib/windows";

export function Launchpad() {
  const { setOverlay } = useSystem();
  const { open } = useWindows();
  const [query, setQuery] = useState("");
  const all = [
    ...APP_LIST.map(({ id, name, Icon }) => ({ id: id as string, name, Icon, run: () => open(id) })),
    ...LINKS.map(({ id, name, Icon, href }) => ({ id, name, Icon, run: () => openLink(href) })),
  ];
  const items = all.filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <motion.div
      role="dialog"
      aria-label="Launchpad"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={() => setOverlay(null)}
      className="fixed inset-0 z-[900] flex flex-col overflow-y-auto bg-black/30 pb-24 pt-12 backdrop-blur-3xl"
    >
      <label
        onClick={(event) => event.stopPropagation()}
        className="on-wallpaper mx-auto mt-4 flex h-8 w-60 shrink-0 items-center gap-2 rounded-lg bg-white/15 px-2.5 text-[13px] ring-1 ring-white/25"
      >
        <Search className="h-3.5 w-3.5 opacity-80" />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || !items[0]) return;
            setOverlay(null);
            items[0].run();
          }}
          aria-label="Search apps"
          placeholder="Search"
          className="w-full min-w-0 bg-transparent outline-none placeholder:text-white/70"
        />
      </label>
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        exit={{ scale: 1.08 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="m-auto grid grid-cols-4 gap-x-12 gap-y-8 lg:grid-cols-6 lg:gap-x-16"
      >
        {items.map(({ id, name, Icon, run }) => (
          <button
            key={id}
            onClick={run}
            className="on-wallpaper flex w-28 flex-col items-center gap-2.5 whitespace-nowrap rounded-2xl p-1 text-[13px] active:brightness-75"
          >
            <span className="h-[76px] w-[76px] drop-shadow-lg"><Icon /></span>
            {name}
          </button>
        ))}
        {items.length === 0 && <p className="on-wallpaper col-span-full text-[17px]">No apps found</p>}
      </motion.div>
    </motion.div>
  );
}
