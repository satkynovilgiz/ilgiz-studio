"use client";

import { useEffect, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { BatteryFull, Search, SlidersHorizontal, Wifi } from "lucide-react";
import { AppleLogo } from "@/components/icons/AppIcons";
import { APPS, LINKS, openLink } from "@/lib/apps";
import { PROJECTS } from "@/lib/data";
import { nextWallpaper, toggleDark } from "@/lib/preferences";
import { useSystem } from "@/lib/system";
import { toggleFullscreen } from "@/lib/fullscreen";
import { useNow } from "@/lib/use-now";
import { useWindows } from "@/lib/windows";
import { Menu, type MenuEntry } from "./Menu";

export function MenuBar() {
  const now = useNow();
  const router = useRouter();
  const { windows, active, open, close, closeAll, focus, minimize, toggleMaximize, setTile } = useWindows();
  const { overlay, setOverlay } = useSystem();
  const [menu, setMenu] = useState<string | null>(null);

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenu(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const appName = active ? APPS[active].name : "Finder";
  const noWindow = active === null;

  const menus: Record<string, MenuEntry[]> = {
    apple: [
      { label: "About Ilgiz", run: () => open("about") },
      "divider",
      { label: "System Settings…", run: () => open("settings") },
      { label: "Launchpad", run: () => setOverlay("launchpad") },
      "divider",
      { label: "Restart…", run: () => { closeAll(); setOverlay("boot"); } },
      { label: "Lock Screen", run: () => setOverlay("lock") },
    ],
    [appName]: [
      { label: `Hide ${appName}`, disabled: noWindow, run: () => active && minimize(active) },
      { label: "Close All Windows", disabled: windows.length === 0, run: closeAll },
      "divider",
      { label: `Quit ${appName}`, disabled: noWindow, run: () => active && close(active) },
    ],
    File: [
      { label: "New Finder Window", run: () => open("finder", "all") },
      { label: "New Message", run: () => open("mail", "") },
      "divider",
      ...PROJECTS.slice(0, 3).map((p) => ({ label: `Open ${p.name}`, run: () => open("safari", p.id) })),
      "divider",
      { label: "Close Window", disabled: noWindow, run: () => active && close(active) },
    ],
    View: [
      { label: "Toggle Dark Mode", run: toggleDark },
      { label: "Next Wallpaper", run: nextWallpaper },
      "divider",
      { label: "Toggle Full Screen", run: toggleFullscreen },
    ],
    Go: [
      { label: "Work", run: () => open("finder", "all") },
      { label: "About Me", run: () => open("notes", "about") },
      { label: "Process", run: () => open("notes", "process") },
      { label: "Pricing", run: () => open("notes", "pricing") },
      { label: "Price Calculator", run: () => open("calculator") },
      { label: "Contact", run: () => open("mail") },
      "divider",
      ...LINKS.map((link) => ({ label: `${link.name} ↗`, run: () => openLink(link.href) })),
    ],
    Window: [
      { label: "Minimize", disabled: noWindow, run: () => active && minimize(active) },
      { label: "Zoom", disabled: noWindow, run: () => active && toggleMaximize(active) },
      "divider",
      { label: "Move to Left Side of Screen", disabled: noWindow, run: () => active && setTile(active, "left") },
      { label: "Move to Right Side of Screen", disabled: noWindow, run: () => active && setTile(active, "right") },
      ...(windows.length ? ["divider" as const] : []),
      ...[...windows]
        .sort((a, b) => a.slot - b.slot)
        .map((w) => ({ label: APPS[w.id].name, checked: w.id === active, run: () => focus(w.id) })),
    ],
    Help: [
      { label: "Search…", shortcut: "⌘K", run: () => setOverlay("spotlight") },
      "divider",
      { label: "Privacy Policy", run: () => router.push("/privacy") },
      { label: "Terms of Service", run: () => router.push("/terms") },
    ],
  };

  // Left and right move between open menus, as on a Mac.
  const onMenuKey = (event: ReactKeyboardEvent) => {
    if (!menu || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    const names = Object.keys(menus);
    const step = event.key === "ArrowRight" ? 1 : -1;
    setMenu(names[(names.indexOf(menu) + step + names.length) % names.length]);
  };

  const item = "flex h-[22px] items-center rounded-md px-2.5";

  return (
    <>
      {menu && <div className="fixed inset-0 z-[1090]" onPointerDown={() => setMenu(null)} />}
      <header className="fixed inset-x-0 top-0 z-[1100] hidden h-7 items-center justify-between px-2 text-[13px] text-white [text-shadow:0_0_3px_rgba(0,0,0,0.35)] mac:flex">
        {/* Blur sits on its own layer: on the header it would stop the menus from blurring. */}
        <div className="absolute inset-0 -z-10 bg-black/20 backdrop-blur-2xl backdrop-saturate-150" />
        <nav aria-label="Menu bar" onKeyDown={onMenuKey} className="flex items-center">
          {Object.entries(menus).map(([name, entries], index) => (
            <div key={index} className="relative">
              <button
                aria-label={name === "apple" ? "Apple menu" : undefined}
                aria-haspopup="menu"
                aria-expanded={menu === name}
                onClick={() => setMenu(menu === name ? null : name)}
                onPointerEnter={() => menu && setMenu(name)}
                className={`${item} ${index === 1 ? "font-bold" : ""} ${menu === name ? "bg-white/25" : ""}`}
              >
                {name === "apple" ? <AppleLogo className="h-[15px] w-[15px]" /> : name}
              </button>
              {menu === name && (
                <div className="absolute left-0 top-[26px] [text-shadow:none]">
                  <Menu label={name} entries={entries} onClose={() => setMenu(null)} />
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center">
          <span aria-hidden className="mr-1 hidden items-center gap-3.5 px-2 lg:flex">
            <BatteryFull className="h-[19px] w-[19px]" strokeWidth={1.8} />
            <Wifi className="h-4 w-4" strokeWidth={2.4} />
          </span>
          <button aria-label="Spotlight search" onClick={() => setOverlay("spotlight")} className={item}>
            <Search className="h-[15px] w-[15px]" strokeWidth={2.4} />
          </button>
          <button
            aria-label="Control Center"
            aria-expanded={overlay === "control"}
            onClick={() => setOverlay(overlay === "control" ? null : "control")}
            className={`${item} ${overlay === "control" ? "bg-white/25" : ""}`}
          >
            <SlidersHorizontal className="h-[15px] w-[15px]" strokeWidth={2.2} />
          </button>
          <button aria-label="Open Calendar" onClick={() => open("calendar")} className={`${item} tabular-nums`}>
            {now && (
              <>
                {now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }).replace(",", "")}
                <span className="w-2.5" />
                {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
              </>
            )}
          </button>
        </div>
      </header>
    </>
  );
}
