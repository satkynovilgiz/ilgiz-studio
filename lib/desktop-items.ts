import type { AppId } from "./apps";

export interface DesktopItem {
  id: string;
  label: string;
  app: AppId;
  param?: string;
}

export const DESKTOP_ITEMS: DesktopItem[] = [
  { id: "work", label: "Work", app: "finder", param: "all" },
  { id: "about", label: "About Me", app: "notes", param: "about" },
  { id: "process", label: "Process", app: "notes", param: "process" },
  { id: "pricing", label: "Pricing", app: "notes", param: "pricing" },
  { id: "pics", label: "pics", app: "photos" },
  { id: "secrets", label: "my secrets :|", app: "notes", param: "secrets" },
];
