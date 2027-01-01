"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Image as ImageIcon, PanelBottom, SunMoon, Volume2 } from "lucide-react";
import { ACCENTS, DEFAULTS, setPreferences, usePreferences, type Theme } from "@/lib/preferences";
import { play } from "@/lib/sounds";
import { useIsMac } from "@/lib/use-is-mac";
import { WALLPAPERS } from "@/lib/wallpapers";
import { Chips, SidebarItem, Split, Toolbar } from "./ui";

const PANES = [
  { id: "appearance", label: "Appearance", Icon: SunMoon },
  { id: "wallpaper", label: "Wallpaper", Icon: ImageIcon },
  { id: "sound", label: "Sound", Icon: Volume2 },
  { id: "dock", label: "Desktop & Dock", Icon: PanelBottom },
];

const THEMES: { id: Theme; label: string; bg: string }[] = [
  { id: "light", label: "Light", bg: "#e9eaf0" },
  { id: "dark", label: "Dark", bg: "#2a2a30" },
  { id: "auto", label: "Auto", bg: "linear-gradient(90deg,#e9eaf0 50%,#2a2a30 50%)" },
];

const PREVIEWS: Record<string, CSSProperties> = {
  studio: { backgroundImage: "url(/ilgizsatkynov.webp), radial-gradient(ellipse at 70% 90%, #7c3aed, #150b2e)" },
  dynamic: {
    background:
      "url(/wallpapers/valley-thumb.webp) left / 50% 100% no-repeat, url(/wallpapers/starry-thumb.webp) right / 50% 100% no-repeat",
  },
};

function Switch({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`tap h-[24px] w-[42px] shrink-0 rounded-full p-0.5 transition-colors ${on ? "bg-accent" : "bg-ink/25"}`}
    >
      <span className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-[18px]" : ""}`} />
    </button>
  );
}

const Group = ({ children }: { children: ReactNode }) => (
  <div className="divide-y divide-line rounded-xl bg-fill px-4 text-[14px]">{children}</div>
);
const ring = "ring-accent ring-offset-2 ring-offset-(--surface)";

export function SettingsApp({ param = "appearance" }: { param?: string }) {
  const prefs = usePreferences();
  const [pane, setPane] = useState(param);
  const isMac = useIsMac();
  // The home screen has no Dock size or magnification to change.
  const nav = PANES.filter((p) => isMac || p.id !== "dock").map((p) => ({ label: p.label, Icon: p.Icon, active: p.id === pane, onClick: () => setPane(p.id) }));

  return (
    <Split sidebar={nav.map((item) => <SidebarItem key={item.label} {...item} />)}>
      <Toolbar split>
        <h2 className="text-[15px] font-bold">{nav.find((n) => n.active)?.label}</h2>
      </Toolbar>
      <Chips items={nav} />
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-4">
        {pane === "appearance" && (
          <Group>
            <div role="radiogroup" aria-label="Appearance" className="flex justify-around gap-3 py-5">
              {THEMES.map((t) => (
                <button key={t.id} role="radio" aria-checked={prefs.theme === t.id} onClick={() => setPreferences({ theme: t.id })} className="flex min-w-0 max-w-[88px] flex-1 flex-col items-center gap-2 text-[13px]">
                  <span className={`flex h-[58px] w-full items-center justify-center rounded-lg ${prefs.theme === t.id ? `ring-[3px] ${ring}` : ""}`} style={{ background: t.bg }}>
                    <span className="h-8 w-12 rounded-md bg-[linear-gradient(#fff_30%,#c9ccd6_30%)] shadow-md" style={t.id === "dark" ? { background: "linear-gradient(#55555e 30%,#3a3a41 30%)" } : undefined} />
                  </span>
                  <span className={prefs.theme === t.id ? "font-semibold" : ""}>{t.label}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              Accent color
              <span role="radiogroup" aria-label="Accent color" className="flex gap-2.5 pointer-coarse:w-full pointer-coarse:max-w-sm pointer-coarse:justify-between">
                {ACCENTS.map((a) => (
                  <button
                    key={a.value}
                    role="radio"
                    aria-checked={prefs.accent === a.value}
                    aria-label={a.name}
                    title={a.name}
                    onClick={() => setPreferences({ accent: a.value })}
                    className={`tap h-[22px] w-[22px] rounded-full pointer-coarse:h-7 pointer-coarse:w-7 ${prefs.accent === a.value ? `ring-2 ${ring}` : ""}`}
                    style={{ background: a.value }}
                  />
                ))}
              </span>
            </div>
          </Group>
        )}

        {pane === "wallpaper" && (
          <div role="radiogroup" aria-label="Wallpaper" className="grid grid-cols-2 gap-4 @2xl:grid-cols-3">
            {WALLPAPERS.map((w) => (
              <button key={w.id} role="radio" aria-checked={prefs.wallpaper === w.id} onClick={() => setPreferences({ wallpaper: w.id })} className="text-[13px]">
                <span
                  className={`block aspect-[16/10] rounded-xl bg-cover bg-center ${prefs.wallpaper === w.id ? `ring-[3px] ${ring}` : ""}`}
                  style={PREVIEWS[w.id] ?? { backgroundImage: `url(${w.thumb})` }}
                />
                <span className="mt-2 block">{w.name}</span>
              </button>
            ))}
          </div>
        )}

        {pane === "sound" && (
          <Group>
            <div className="flex items-center justify-between gap-6 py-3.5">
              <span>
                <span className="block">System sounds</span>
                <span className="block text-[12px] text-ink-2">Soft tones for windows, notifications and the lock screen</span>
              </span>
              <Switch
                label="System sounds"
                on={prefs.sounds}
                onChange={(sounds) => {
                  setPreferences({ sounds });
                  play("notice");
                }}
              />
            </div>
          </Group>
        )}

        {pane === "dock" && (
          <Group>
            <label className="flex items-center justify-between gap-6 py-3.5">
              Dock size
              <input type="range" min={36} max={72} value={prefs.dockSize} onChange={(e) => setPreferences({ dockSize: Number(e.target.value) })} className="w-44 accent-(--accent)" />
            </label>
            <div className="flex items-center justify-between py-3.5">
              Magnification
              <Switch label="Magnification" on={prefs.magnify} onChange={(magnify) => setPreferences({ magnify })} />
            </div>
            <div className="flex items-center justify-between py-3">
              Restore every setting
              <button onClick={() => setPreferences(DEFAULTS)} className="rounded-lg bg-fill px-3 py-1.5 text-[13px] font-medium">Reset</button>
            </div>
          </Group>
        )}
      </div>
    </Split>
  );
}
