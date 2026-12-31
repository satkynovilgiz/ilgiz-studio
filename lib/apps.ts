import type { ComponentType } from "react";
import {
  AboutIcon,
  CalculatorIcon,
  CalendarIcon,
  FinderIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MessagesIcon,
  NotesIcon,
  PhotosIcon,
  SafariIcon,
  SettingsIcon,
  TelegramIcon,
  TerminalIcon,
} from "@/components/icons/AppIcons";
import { GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, TELEGRAM_URL } from "./data";

export type AppId =
  | "finder"
  | "safari"
  | "mail"
  | "messages"
  | "photos"
  | "calendar"
  | "calculator"
  | "notes"
  | "terminal"
  | "settings"
  | "about";

export interface AppInfo {
  id: AppId;
  name: string;
  Icon: ComponentType;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
}

const app = (
  id: AppId,
  name: string,
  Icon: ComponentType,
  [width, height]: [number, number],
  [minWidth, minHeight]: [number, number] = [360, 320]
): AppInfo => ({ id, name, Icon, width, height, minWidth, minHeight });

export const APPS: Record<AppId, AppInfo> = {
  finder: app("finder", "Finder", FinderIcon, [920, 580]),
  safari: app("safari", "Safari", SafariIcon, [1040, 680]),
  mail: app("mail", "Mail", MailIcon, [800, 560]),
  messages: app("messages", "Messages", MessagesIcon, [560, 600]),
  photos: app("photos", "Photos", PhotosIcon, [940, 620]),
  calendar: app("calendar", "Calendar", CalendarIcon, [820, 600]),
  calculator: app("calculator", "Calculator", CalculatorIcon, [800, 620]),
  notes: app("notes", "Notes", NotesIcon, [860, 580]),
  terminal: app("terminal", "Terminal", TerminalIcon, [680, 440]),
  settings: app("settings", "System Settings", SettingsIcon, [760, 580]),
  about: app("about", "About Ilgiz", AboutIcon, [380, 700], [340, 420]),
};

export const APP_LIST = Object.values(APPS);

export const LINKS = [
  { id: "linkedin", name: "LinkedIn", Icon: LinkedInIcon, href: LINKEDIN_URL },
  { id: "telegram", name: "Telegram", Icon: TelegramIcon, href: TELEGRAM_URL },
  { id: "instagram", name: "Instagram", Icon: InstagramIcon, href: INSTAGRAM_URL },
  { id: "github", name: "GitHub", Icon: GitHubIcon, href: GITHUB_URL },
];

export function openLink(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}
