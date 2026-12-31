import type { ComponentType } from "react";
import { CalculatorIcon, FinderIcon, NotesIcon, SettingsIcon, SafariIcon } from "@/components/icons/AppIcons";
import { APP_LIST, LINKS, openLink, type AppId } from "./apps";
import { PRICING, PROJECTS } from "./data";
import { NOTES } from "./notes";
import { nextWallpaper, toggleDark } from "./preferences";

export interface SearchResult {
  id: string;
  title: string;
  kind: string;
  Icon: ComponentType;
  keywords: string;
  run: () => void;
}

const KEYWORDS: Partial<Record<AppId, string>> = {
  mail: "contact email hire",
  calculator: "price cost estimate quote budget",
};

export function buildIndex(open: (id: AppId, param?: string) => void): SearchResult[] {
  return [
    ...APP_LIST.map((app) => ({
      id: `app-${app.id}`,
      title: app.name,
      kind: "Application",
      Icon: app.Icon,
      keywords: KEYWORDS[app.id] ?? "",
      run: () => open(app.id),
    })),
    ...PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      title: p.name,
      kind: "Project",
      Icon: SafariIcon,
      keywords: `${p.domain} ${p.category} ${p.tags.join(" ")} ${p.description}`,
      run: () => open("safari", p.id),
    })),
    ...NOTES.map((note) => ({
      id: `note-${note.id}`,
      title: note.title,
      kind: "Note",
      Icon: NotesIcon,
      keywords: note.preview,
      run: () => open("notes", note.id),
    })),
    { id: "work", title: "Work", kind: "Folder", Icon: FinderIcon, keywords: "projects portfolio", run: () => open("finder", "all") },
    ...LINKS.map((link) => ({
      id: link.id,
      title: link.name,
      kind: "Link",
      Icon: link.Icon,
      keywords: "social contact",
      run: () => openLink(link.href),
    })),
    ...PRICING.map((p) => ({
      id: `price-${p.id}`,
      title: `${p.label}, ${p.price}`,
      kind: "Price",
      Icon: CalculatorIcon,
      keywords: "cost price how much quote",
      run: () => open("calculator", p.id),
    })),
    { id: "dark", title: "Toggle Dark Mode", kind: "Action", Icon: SettingsIcon, keywords: "light theme appearance", run: toggleDark },
    { id: "wallpaper", title: "Next Wallpaper", kind: "Action", Icon: SettingsIcon, keywords: "background stars", run: nextWallpaper },
  ];
}

const SUGGESTED = ["work", "app-messages", "app-calculator", "app-mail", "linkedin"];

/** Shown before anything is typed. */
export function suggestions(index: SearchResult[]): SearchResult[] {
  return SUGGESTED.flatMap((id) => index.find((r) => r.id === id) ?? []);
}

/** Title prefix beats title match beats keyword match. */
export function search(index: SearchResult[], query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const score = (r: SearchResult) => {
    const title = r.title.toLowerCase();
    if (title.startsWith(q)) return 3;
    if (title.includes(q)) return 2;
    return r.keywords.toLowerCase().includes(q) ? 1 : 0;
  };
  return index
    .map((r) => ({ r, s: score(r) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 8)
    .map((x) => x.r);
}
