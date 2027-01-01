import { DAY } from "./wallpapers";

// Shared by the server layout and the client store, so it must stay free of hooks.

export type Theme = "light" | "dark" | "auto";

export interface Preferences {
  theme: Theme;
  accent: string;
  wallpaper: string;
  dockSize: number;
  magnify: boolean;
  brightness: number;
  sounds: boolean;
}

export const ACCENTS = [
  { name: "Blue", value: "#0a6cf0" },
  { name: "Purple", value: "#a24bbf" },
  { name: "Pink", value: "#d4307c" },
  { name: "Red", value: "#d62f36" },
  { name: "Orange", value: "#b95506" },
  { name: "Green", value: "#2a8138" },
  { name: "Graphite", value: "#6e6e73" },
];

export const KEY = "ilgiz-studio:preferences";

export const DEFAULTS: Preferences = {
  theme: "auto",
  accent: ACCENTS[0].value,
  wallpaper: "starry",
  dockSize: 52,
  magnify: true,
  brightness: 100,
  sounds: false,
};

// Runs at the top of <body>, before first paint so a saved theme or wallpaper never flashes.
export const PREFERENCES_SCRIPT = `(function(){var p={};try{p=JSON.parse(localStorage.getItem("${KEY}"))||{}}catch(e){}var d=document.documentElement;if(p.theme==="dark"||(p.theme!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))d.classList.add("dark");if(p.wallpaper==="dynamic"){var h=new Date().getHours(),t=${JSON.stringify(DAY)};p.wallpaper=t[t.length-1][1];t.forEach(function(x){if(x[0]<=h)p.wallpaper=x[1]})}if(p.wallpaper)d.dataset.wallpaper=p.wallpaper;if(p.accent)d.style.setProperty("--accent",p.accent)})()`;
