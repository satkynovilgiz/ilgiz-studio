"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Compass, Home, Search } from "lucide-react";
import { LINKS, openLink } from "@/lib/apps";
import { PROJECTS } from "@/lib/data";
import type { Project } from "@/lib/types";
import { useHistory } from "@/lib/use-history";
import { useWindows } from "@/lib/windows";
import { ProjectArt } from "./ProjectArt";
import { ShareButton } from "./ShareButton";
import { Empty, IconButton, Toolbar } from "./ui";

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
        <IconButton label="Back" Icon={ChevronLeft} disabled={!canBack} onClick={back} className={canBack ? "" : "@max-[359px]:hidden"} />
        <IconButton label="Forward" Icon={ChevronRight} disabled={!canForward} onClick={forward} className="@max-md:hidden" />
        <AddressBar key={address} address={address} onVisit={visit} />
        {project && <ShareButton app="safari" param={project.id} />}
        <IconButton label="Start page" Icon={Home} onClick={() => go(START)} />
      </Toolbar>
      <div key={current} className="thin-scrollbar min-h-0 flex-1 overflow-y-auto">
        {project ? <ProjectPage id={project.id} onOpen={go} /> : current === START ? <StartPage onOpen={go} /> : <NotFound address={current} onHome={() => go(START)} />}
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
      <Search className="h-3.5 w-3.5 shrink-0 text-ink-2 @max-md:hidden" />
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={(event) => event.target.select()}
        aria-label="Address"
        placeholder="Search or enter address"
        spellCheck={false}
        className="w-full min-w-0 bg-transparent text-ellipsis text-center text-[13px] outline-none placeholder:text-ink-2"
      />
    </form>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (id: string) => void }) {
  return (
    <button onClick={() => onOpen(project.id)} className="group w-full text-left active:opacity-80">
      <span className="block overflow-hidden rounded-xl shadow-[0_0_0_0.5px_var(--line),0_4px_14px_rgba(0,0,0,0.16)] transition-transform duration-300 motion-safe:group-hover:-translate-y-1">
        <ProjectArt project={project} />
      </span>
      <span className="mt-2 block text-[13px] font-semibold">{project.name}</span>
      <span className="block text-[12px] text-ink-2">{project.domain}</span>
    </button>
  );
}

function StartPage({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <h2 className="text-[20px] font-bold">Favorites</h2>
      <ul className="mt-4 flex gap-4 @md:gap-6">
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
            <ProjectCard project={p} onOpen={onOpen} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectPage({ id, onOpen }: { id: string; onOpen: (id: string) => void }) {
  const { open } = useWindows();
  const at = PROJECTS.findIndex((p) => p.id === id);
  const project = PROJECTS[at];
  const more = [1, 2, 3].map((n) => PROJECTS[(at + n) % PROJECTS.length]);
  return (
    <article>
      <ProjectArt project={project} as="h1" />
      <div className="mx-auto max-w-3xl px-6 py-10">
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
        <p className="mt-7 max-w-xl text-[17px] leading-relaxed">{project.description}</p>
        <button
          onClick={() => open("mail", `A site like ${project.name}`)}
          className="mt-7 rounded-full bg-accent px-5 py-2.5 text-[15px] font-semibold text-white active:opacity-80"
        >
          Ask for something similar
        </button>
      </div>
      <section className="mx-auto max-w-3xl px-6 pb-10">
        <h2 className="border-t border-line pt-8 text-[20px] font-bold">More projects</h2>
        <ul className="mt-4 grid grid-cols-1 gap-5 @md:grid-cols-3">
          {more.map((p) => <li key={p.id}><ProjectCard project={p} onOpen={onOpen} /></li>)}
        </ul>
      </section>
    </article>
  );
}

function NotFound({ address, onHome }: { address: string; onHome: () => void }) {
  return (
    <Empty Icon={Compass} title="Safari Can’t Open the Page">
      <p className="mt-1.5 max-w-sm text-[14px] text-ink-2 [overflow-wrap:anywhere]">“{address}” isn’t part of this portfolio.</p>
      <button onClick={onHome} className="mt-5 rounded-full bg-accent px-5 py-2.5 text-[14px] font-semibold text-white active:opacity-80">
        See all projects
      </button>
    </Empty>
  );
}
