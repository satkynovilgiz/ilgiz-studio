"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Home, Search } from "lucide-react";
import { LINKS, openLink } from "@/lib/apps";
import { PROJECTS } from "@/lib/data";
import { useHistory } from "@/lib/use-history";
import { useWindows } from "@/lib/windows";
import { ProjectArt } from "./ProjectArt";
import { IconButton, Toolbar } from "./ui";

const START = "start";

export function SafariApp({ param = START }: { param?: string }) {
  const { current, go, back, forward, canBack, canForward } = useHistory(param);
  const project = PROJECTS.find((p) => p.id === current);
  const address = project?.domain ?? (current === START ? "" : current);

  const visit = (input: string) => {
    const text = input.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/$/, "");
    if (!text) return go(START);
    const match = PROJECTS.find((p) => p.domain === text || p.name.toLowerCase().includes(text));
    go(match?.id ?? text);
  };

  return (
    <div className="@container flex h-full flex-col bg-surface">
      <Toolbar>
        <IconButton label="Back" Icon={ChevronLeft} disabled={!canBack} onClick={back} />
        <IconButton label="Forward" Icon={ChevronRight} disabled={!canForward} onClick={forward} />
        <AddressBar key={address} address={address} onVisit={visit} />
        <IconButton label="Start page" Icon={Home} onClick={() => go(START)} />
      </Toolbar>
      <div key={current} className="thin-scrollbar min-h-0 flex-1 overflow-y-auto">
        {project ? <ProjectPage id={project.id} /> : current === START ? <StartPage onOpen={go} /> : <NotFound address={current} />}
      </div>
    </div>
  );
}

function AddressBar({ address, onVisit }: { address: string; onVisit: (value: string) => void }) {
  const [value, setValue] = useState(address);
  return (
    <form
      className="mx-auto flex h-8 w-full max-w-md items-center gap-2 rounded-full bg-fill px-3"
      onSubmit={(event) => {
        event.preventDefault();
        onVisit(value);
      }}
    >
      <Search className="h-3.5 w-3.5 shrink-0 text-ink-2" />
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={(event) => event.target.select()}
        aria-label="Address"
        placeholder="Search projects or enter address"
        spellCheck={false}
        className="w-full min-w-0 bg-transparent text-center text-[13px] outline-none placeholder:text-ink-2"
      />
    </form>
  );
}

function StartPage({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <h2 className="text-[20px] font-bold">Favorites</h2>
      <ul className="mt-4 flex gap-6">
        {LINKS.map(({ id, name, Icon, href }) => (
          <li key={id}>
            <button onClick={() => openLink(href)} className="flex flex-col items-center gap-2 text-[12px] active:opacity-70">
              <span className="h-14 w-14"><Icon /></span>
              {name}
            </button>
          </li>
        ))}
      </ul>
      <h2 className="mt-9 text-[20px] font-bold">Projects</h2>
      <ul className="mt-4 grid grid-cols-1 gap-5 @md:grid-cols-2 @3xl:grid-cols-3">
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <button onClick={() => onOpen(p.id)} className="w-full text-left active:opacity-80">
              <span className="block overflow-hidden rounded-xl shadow-[0_0_0_0.5px_var(--line),0_4px_14px_rgba(0,0,0,0.16)]">
                <ProjectArt project={p} />
              </span>
              <span className="mt-2 block text-[13px] font-semibold">{p.name}</span>
              <span className="block text-[12px] text-ink-2">{p.domain}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectPage({ id }: { id: string }) {
  const { open } = useWindows();
  const project = PROJECTS.find((p) => p.id === id)!;
  return (
    <article>
      <ProjectArt project={project} as="h1" />
      <div className="mx-auto max-w-2xl px-6 py-10">
        <dl className="grid grid-cols-2 gap-6 text-[14px]">
          <div>
            <dt className="text-ink-2">Type</dt>
            <dd className="mt-0.5 font-semibold">{project.category}</dd>
          </div>
          <div>
            <dt className="text-ink-2">What I did</dt>
            <dd className="mt-0.5 font-semibold">{project.tags.join(", ")}</dd>
          </div>
        </dl>
        <p className="mt-7 text-[17px] leading-relaxed">{project.description}</p>
        <button
          onClick={() => open("mail", `A site like ${project.name}`)}
          className="mt-7 rounded-full bg-accent px-5 py-2.5 text-[15px] font-semibold text-white active:opacity-80"
        >
          Ask for something similar
        </button>
      </div>
    </article>
  );
}

function NotFound({ address }: { address: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <h2 className="text-[20px] font-bold">Safari Can’t Open the Page</h2>
      <p className="mt-2 max-w-sm text-[14px] text-ink-2">
        “{address}” isn’t part of this portfolio. Try one of the projects on the start page.
      </p>
    </div>
  );
}
