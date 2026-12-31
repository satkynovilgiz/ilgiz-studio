"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { APPS, LINKS, openLink, type AppId } from "@/lib/apps";
import { ABOUT_ROWS, PRICING, PROJECTS, SOCIAL } from "@/lib/data";
import { toggleDark } from "@/lib/preferences";
import { useWindows } from "@/lib/windows";

interface Line {
  command: string;
  output: string;
}

const HELP = `whoami           who built this
ls               list projects
open <name>      open a project or an app
pricing          what a site costs
estimate         price your own site
contact          how to reach me
linkedin         open my LinkedIn
telegram         chat with me
instagram        see my posts
github           read my code
neofetch         about this system
date             what time it is
theme            switch light / dark
clear            clear the screen`;

const COMMANDS = ["help", "whoami", "ls", "open", "pricing", "estimate", "contact", "neofetch", "date", "theme", "clear", ...LINKS.map((l) => l.id)];

export function TerminalApp() {
  const { open } = useWindows();
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [recall, setRecall] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  // Braces matter: newer browsers return a promise here, and React would call it as a cleanup.
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  const execute = (raw: string): string => {
    const [name, ...rest] = raw.split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    switch (name.toLowerCase()) {
      case "help":
        return HELP;
      case "whoami":
        return "Ilgiz Satkynov, web designer & developer";
      case "ls":
        return PROJECTS.map((p) => `${p.id.padEnd(20)}${p.category}`).join("\n");
      case "pricing":
        return PRICING.map((p) => `${p.label.padEnd(25)}${p.price}`).join("\n");
      case "estimate":
        open("calculator", arg.replaceAll(" ", "-"));
        return "Opening Calculator…";
      case "contact":
        return `email      ${SOCIAL.email}\ntelegram   @${SOCIAL.telegram}\ninstagram  @${SOCIAL.instagram}\ngithub     ${SOCIAL.github}\nlinkedin   in/${SOCIAL.linkedin}`;
      case "neofetch":
        return ABOUT_ROWS.map((row) => `${row.label.padEnd(16)}${row.value}`).join("\n");
      case "theme":
        toggleDark();
        return "Switched.";
      case "open": {
        if (!arg) return "usage: open <name>";
        const project = PROJECTS.find((p) => p.id === arg || p.name.toLowerCase().includes(arg));
        const app = (Object.keys(APPS) as AppId[]).find((id) => id === arg || APPS[id].name.toLowerCase() === arg);
        if (app) open(app);
        else if (project) open("safari", project.id);
        else return `open: ${arg}: not found. Try "ls".`;
        return `Opening ${app ? APPS[app].name : project!.name}…`;
      }
      case "date":
        return new Date().toString();
      case "linkedin":
      case "github":
      case "telegram":
      case "instagram": {
        const link = LINKS.find((l) => l.id === name.toLowerCase())!;
        openLink(link.href);
        return `Opening ${link.name}…`;
      }
      case "sudo":
        return "Nice try.";
      default:
        return `zsh: command not found: ${name}. Type "help".`;
    }
  };

  const submit = () => {
    const command = value.trim();
    setValue("");
    setRecall(0);
    if (command.toLowerCase() === "clear") return setLines([]);
    setLines((prev) => [...prev, { command, output: command ? execute(command) : "" }]);
  };

  /** Finishes the command, or the project name after "open". */
  const complete = () => {
    const [, lead, word] = value.match(/^(open )?(.*)$/i)!;
    const options = lead ? [...PROJECTS.map((p) => p.id), ...Object.keys(APPS)] : COMMANDS;
    const matches = word ? options.filter((o) => o.startsWith(word.toLowerCase())) : [];
    if (matches.length === 1) setValue(`${lead ?? ""}${matches[0]}${matches[0] === "open" ? " " : ""}`);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter") return submit();
    if (event.key === "Tab" && value && !event.shiftKey) {
      event.preventDefault();
      return complete();
    }
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const history = lines.map((l) => l.command).filter(Boolean);
    const next = Math.min(history.length, Math.max(0, recall + (event.key === "ArrowUp" ? 1 : -1)));
    setRecall(next);
    setValue(next === 0 ? "" : history[history.length - next]);
  };

  const prompt = (
    <span className="shrink-0">
      <span className="text-[#5ff58a]">guest@ilgiz</span> <span className="text-[#6cc7ff]">~</span> %
    </span>
  );

  return (
    <div className="flex h-full flex-col bg-[#17171b] font-mono text-[13px] text-[#ececf1]">
      <div data-drag className="flex h-[52px] shrink-0 items-center justify-center bg-[#2b2b30] font-sans text-[13px] font-semibold text-white/75">
        guest — zsh
      </div>
      <div
        className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-3 leading-[1.55]"
        onClick={() => !window.getSelection()?.toString() && input.current?.focus()}
      >
        <p className="mb-2 text-white/65">Type “help” to see what works here.</p>
        <div aria-live="polite">
          {lines.map((line, i) => (
            <div key={i}>
              <p className="flex gap-2">{prompt}<span className="break-all">{line.command}</span></p>
              {line.output && <pre className="mb-1 whitespace-pre-wrap font-mono">{line.output}</pre>}
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          {prompt}
          <input
            ref={input}
            autoFocus
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Terminal command"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent caret-[#5ff58a] outline-none"
          />
        </div>
        <div ref={end} className="scroll-mb-3" />
      </div>
    </div>
  );
}
