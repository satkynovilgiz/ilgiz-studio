"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, LayoutTemplate, Mountain, X } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import type { Project } from "@/lib/types";
import { setPreferences, usePreferences } from "@/lib/preferences";
import { WALLPAPERS } from "@/lib/wallpapers";
import { useWindows } from "@/lib/windows";
import { ProjectArt } from "./ProjectArt";
import { Chips, IconButton, SidebarItem, SidebarTitle, Split, Toolbar } from "./ui";

interface Photo {
  id: string;
  title: string;
  album: "work" | "wallpapers" | "me";
  thumb?: string;
  full?: string;
  project?: Project;
}

const PHOTOS: Photo[] = [
  { id: "me", title: "Ilgiz", album: "me", thumb: "/ilgiz.webp", full: "/ilgiz.webp" },
  ...WALLPAPERS.filter((w) => w.full).map((w) => ({ id: w.id, title: w.name, album: "wallpapers" as const, thumb: w.thumb, full: w.full })),
  ...PROJECTS.map((p) => ({ id: p.id, title: p.name, album: "work" as const, project: p })),
];

const ALBUMS = [
  { id: "all", label: "Library", Icon: Images },
  { id: "work", label: "Projects", Icon: LayoutTemplate },
  { id: "wallpapers", label: "Wallpapers", Icon: Mountain },
];

export function PhotosApp() {
  const { wallpaper } = usePreferences();
  const { active } = useWindows();
  const [album, setAlbum] = useState("all");
  const [viewing, setViewing] = useState<number | null>(null);
  const photos = PHOTOS.filter((p) => album === "all" || p.album === album);
  const photo = viewing === null ? null : photos[viewing];
  const step = (by: number) => setViewing((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  const count = photos.length;
  const listening = viewing !== null && active === "photos";
  useEffect(() => {
    if (!listening) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setViewing((i) => ((i ?? 0) + 1) % count);
      else if (event.key === "ArrowLeft") setViewing((i) => ((i ?? 0) - 1 + count) % count);
      else if (event.key === "Escape") setViewing(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [listening, count]);

  const nav = ALBUMS.map((a) => ({
    label: a.label,
    Icon: a.Icon,
    active: a.id === album,
    onClick: () => {
      setAlbum(a.id);
      setViewing(null);
    },
  }));

  return (
    <Split
      sidebar={
        <>
          <SidebarTitle>Photos</SidebarTitle>
          {nav.map((item) => <SidebarItem key={item.label} {...item} />)}
        </>
      }
    >
      <Toolbar split>
        <h2 className="min-w-0 flex-1 truncate text-[15px] font-bold">{photo?.title ?? nav.find((n) => n.active)?.label}</h2>
        {photo && (
          <>
            {photo.album === "wallpapers" && (
              <button
                disabled={wallpaper === photo.id}
                onClick={() => setPreferences({ wallpaper: photo.id })}
                className="h-8 rounded-full bg-accent px-3.5 text-[13px] font-semibold text-white active:opacity-80 disabled:bg-fill disabled:text-ink-2"
              >
                {wallpaper === photo.id ? "Current Wallpaper" : "Set as Wallpaper"}
              </button>
            )}
            <IconButton label="Previous photo" Icon={ChevronLeft} onClick={() => step(-1)} />
            <IconButton label="Next photo" Icon={ChevronRight} onClick={() => step(1)} />
            <IconButton label="Close photo" Icon={X} onClick={() => setViewing(null)} />
          </>
        )}
      </Toolbar>
      <Chips items={nav} />
      {photo ? (
        <motion.div
          key={photo.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }}
          onPanEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 50 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) step(info.offset.x < 0 ? 1 : -1);
          }}
          className="flex min-h-0 flex-1 touch-pan-y items-center justify-center overflow-hidden bg-black/90 p-4"
        >
          {photo.project ? (
            <div className="w-full max-w-4xl overflow-hidden rounded-lg"><ProjectArt project={photo.project} /></div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo.full} alt={photo.title} draggable={false} className="max-h-full max-w-full rounded-lg object-contain" />
          )}
        </motion.div>
      ) : (
        <ul className="thin-scrollbar grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-1 overflow-y-auto p-1 @xl:grid-cols-3 @4xl:grid-cols-4">
          {photos.map((p, i) => (
            <li key={p.id}>
              <button aria-label={`View ${p.title}`} onClick={() => setViewing(i)} className="block aspect-[16/10] w-full overflow-hidden rounded-[4px] active:opacity-80">
                {p.project ? (
                  <ProjectArt project={p.project} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.thumb} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_35%]" />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Split>
  );
}
