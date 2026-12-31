import type { AppId } from "@/lib/apps";
import { AboutApp } from "./AboutApp";
import { CalculatorApp } from "./CalculatorApp";
import { CalendarApp } from "./CalendarApp";
import { FinderApp } from "./FinderApp";
import { MailApp } from "./MailApp";
import { MessagesApp } from "./MessagesApp";
import { NotesApp } from "./NotesApp";
import { PhotosApp } from "./PhotosApp";
import { SafariApp } from "./SafariApp";
import { SettingsApp } from "./SettingsApp";
import { TerminalApp } from "./TerminalApp";

export function AppContent({ id, param }: { id: AppId; param?: string }) {
  switch (id) {
    case "finder": return <FinderApp param={param} />;
    case "safari": return <SafariApp param={param} />;
    case "mail": return <MailApp param={param} />;
    case "messages": return <MessagesApp />;
    case "photos": return <PhotosApp />;
    case "calendar": return <CalendarApp />;
    case "calculator": return <CalculatorApp param={param} />;
    case "notes": return <NotesApp param={param} />;
    case "terminal": return <TerminalApp />;
    case "settings": return <SettingsApp param={param} />;
    case "about": return <AboutApp />;
  }
}
