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

// The matching CSS variables live in app/globals.css under [data-wallpaper].
export const WALLPAPERS: WallpaperInfo[] = [
  photo("starry", "Starry Peaks"),
  photo("violet", "Violet Night"),
  photo("clouds", "Sea of Clouds"),
  photo("highlands", "Highlands"),
  photo("valley", "Valley"),
  photo("shore", "Shoreline"),
  { id: "studio", name: "Studio" },
];
