export interface WallpaperInfo {
  id: string;
  name: string;
  thumb?: string;
  full?: string;
}

const photo = (id: string, name: string): WallpaperInfo => ({
  id,
  name,
  thumb: `/wallpapers/${id}-thumb.webp`,
  full: `/wallpapers/${id}.webp`,
});

/** The "dynamic" wallpaper: from this hour on, show this photo. Before the first, last night's stays. */
export const DAY: [hour: number, id: string][] = [
  [5, "clouds"],
  [9, "valley"],
  [17, "highlands"],
  [20, "violet"],
  [22, "starry"],
];

export function resolveWallpaper(id: string, hour: number): string {
  if (id !== "dynamic") return id;
  return (DAY.findLast(([from]) => from <= hour) ?? DAY[DAY.length - 1])[1];
}

// The matching CSS variables live in app/globals.css under [data-wallpaper].
export const WALLPAPERS: WallpaperInfo[] = [
  { id: "dynamic", name: "Dynamic" },
  photo("starry", "Starry Peaks"),
  photo("violet", "Violet Night"),
  photo("clouds", "Sea of Clouds"),
  photo("highlands", "Highlands"),
  photo("valley", "Valley"),
  photo("shore", "Shoreline"),
  { id: "studio", name: "Studio" },
];
