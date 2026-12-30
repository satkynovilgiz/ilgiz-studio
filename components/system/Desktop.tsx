"use client";

import { useRef, useState, type MouseEvent } from "react";
import { nextWallpaper, toggleDark } from "@/lib/preferences";
import { DESKTOP_ITEMS } from "@/lib/desktop-items";
import { useIconPositions } from "@/lib/use-icon-positions";
import { useWindows } from "@/lib/windows";
import { DesktopIcon } from "./DesktopIcon";
import { Menu } from "./Menu";
import { Widgets } from "./Widgets";

export function Desktop() {
  const bounds = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const { positions, setPosition, reset } = useIconPositions();
  const { open } = useWindows();

  const onContextMenu = (event: MouseEvent) => {
    event.preventDefault();
    setMenu({
      x: Math.min(event.clientX, window.innerWidth - 250),
      y: Math.min(event.clientY, window.innerHeight - 230),
    });
  };

  return (
    <div
      className="absolute inset-0 hidden mac:block"
      onContextMenu={onContextMenu}
      onPointerDown={() => {
        setSelected(null);
        setMenu(null);
      }}
      onKeyDown={(event) => event.key === "Escape" && setMenu(null)}
    >
      <Widgets />
      <div ref={bounds} className="pointer-events-none absolute inset-x-3 bottom-24 top-10">
        {DESKTOP_ITEMS.map((item, index) => (
          <DesktopIcon
            key={item.id}
            item={item}
            index={index}
            bounds={bounds}
            offset={positions[item.id]}
            selected={selected === item.id}
            onSelect={() => setSelected(item.id)}
            onOpen={() => open(item.app, item.param)}
            onMove={(position) => setPosition(item.id, position)}
          />
        ))}
      </div>
      {menu && (
        <div className="fixed z-[1090]" style={{ left: menu.x, top: menu.y }} onPointerDown={(e) => e.stopPropagation()}>
          <Menu
            label="Desktop"
            onClose={() => setMenu(null)}
            entries={[
              { label: "About Ilgiz", run: () => open("about") },
              "divider",
              { label: "Change Wallpaper…", run: () => open("settings", "wallpaper") },
              { label: "Next Wallpaper", run: nextWallpaper },
              { label: "Toggle Dark Mode", run: toggleDark },
              "divider",
              { label: "Clean Up Icons", run: reset },
            ]}
          />
        </div>
      )}
    </div>
  );
}
