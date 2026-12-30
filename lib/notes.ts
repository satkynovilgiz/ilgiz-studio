export interface NoteInfo {
  id: "about" | "process" | "pricing" | "secrets";
  title: string;
  preview: string;
}

export const NOTES: NoteInfo[] = [
  { id: "about", title: "About me", preview: "Who I am and how I work" },
  { id: "process", title: "How a project runs", preview: "Five steps, briefing to launch" },
  { id: "pricing", title: "Pricing", preview: "Starting points for every kind of site" },
  { id: "secrets", title: "my secrets :|", preview: "Nice try." },
];
