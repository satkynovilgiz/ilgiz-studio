"use client";

import { useState } from "react";
import { Calculator, ChevronLeft, ChevronRight, Eye, FlaskConical, Folder, LayoutGrid, List, Mail, Search, ShoppingBag, StickyNote, Trash2, User } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { useHistory } from "@/lib/use-history";
import { useWindows } from "@/lib/windows";
import { ProjectArt } from "./ProjectArt";
import { Chips, IconButton, SidebarItem, SidebarTitle, Split, Toolbar } from "./ui";

const FOLDERS = [
  { id: "all", label: "All Projects", Icon: LayoutGrid },
  { id: "Brands", label: "Brands", Icon: Folder },
  { id: "E-commerce", label: "E-commerce", Icon: ShoppingBag },
  { id: "Experiments", label: "Experiments", Icon: FlaskConical },
  { id: "trash", label: "Trash", Icon: Trash2 },
];

export function FinderApp({ param = "all" }: { param?: string }) {
  const { open } = useWindows();
  const { current, go, back, forward, canBack, canForward } = useHistory(param);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [peek, setPeek] = useState(false);

  const folder = FOLDERS.find((f) => f.id === current) ?? FOLDERS[0];
  const q = query.trim().toLowerCase();
  const files = PROJECTS.filter(
    (p) =>
      (folder.id === "all" || p.category === folder.id) &&
      `${p.name} ${p.domain} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(q)
  );
  const preview = peek ? files.find((p) => p.id === selected) : undefined;
  const nav = FOLDERS.map((f) => ({ label: f.label, Icon: f.Icon, active: f.id === folder.id, onClick: () => go(f.id) }));

  return (
    <Split
      sidebar={
        <>
          <SidebarTitle>Work</SidebarTitle>
          {nav.slice(0, 4).map((item) => <SidebarItem key={item.label} {...item} />)}
          <SidebarTitle>Ilgiz</SidebarTitle>
          <SidebarItem label="About Me" Icon={User} active={false} onClick={() => open("notes", "about")} />
          <SidebarItem label="Pricing" Icon={StickyNote} active={false} onClick={() => open("notes", "pricing")} />
          <SidebarItem label="Calculator" Icon={Calculator} active={false} onClick={() => open("calculator")} />
          <SidebarItem label="Contact" Icon={Mail} active={false} onClick={() => open("mail")} />
          <SidebarTitle>Locations</SidebarTitle>
          <SidebarItem {...nav[4]} />
        </>
      }
    >
      <Toolbar split>
        <IconButton label="Back" Icon={ChevronLeft} disabled={!canBack} onClick={back} className={canBack ? "" : "@max-[359px]:hidden"} />
        <IconButton label="Forward" Icon={ChevronRight} disabled={!canForward} onClick={forward} className="@max-md:hidden" />
        <h2 className="min-w-0 flex-1 truncate text-[15px] font-bold">{folder.label}</h2>
        {selected && (
          <IconButton label="Quick Look" Icon={Eye} active={!!preview} onClick={() => setPeek(!peek)} className="@max-md:hidden" />
        )}
        <IconButton label="Icon view" Icon={LayoutGrid} active={view === "grid"} onClick={() => setView("grid")} className={view === "grid" ? "@max-md:hidden" : ""} />
        <IconButton label="List view" Icon={List} active={view === "list"} onClick={() => setView("list")} className={view === "list" ? "@max-md:hidden" : ""} />
        <label className="flex h-8 w-24 items-center @min-[360px]:w-28 gap-1.5 rounded-full bg-fill px-2.5 @2xl:w-40">
          <Search className="h-3.5 w-3.5 shrink-0 text-ink-2" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            aria-label="Search projects"
            className="w-full min-w-0 bg-transparent text-[13px] outline-none placeholder:text-ink-2"
          />
        </label>
      </Toolbar>
      <Chips items={nav} />

      <div
        className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-2 py-3"
        onClick={() => setSelected(null)}
        onKeyDown={(event) => {
          // Space previews the selected file; Enter still opens it.
          if (event.key === " ") {
            event.preventDefault();
            if (selected) setPeek(!peek);
          } else if (event.key === "Escape") setPeek(false);
        }}
      >
        {files.length === 0 ? (
          <p className="flex h-full items-center justify-center text-[14px] text-ink-2">
            {q ? `Nothing matches “${query.trim()}”` : "Trash is empty"}
          </p>
        ) : view === "grid" ? (
          <ul className="grid grid-cols-1 gap-x-1 gap-y-3 @md:grid-cols-2 @4xl:grid-cols-3">
            {files.map((p) => (
              <li key={p.id}>
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelected(p.id);
                    // Touch and keyboard have no double-click.
                    if (event.detail === 0 || window.matchMedia("(pointer: coarse)").matches) open("safari", p.id);
                  }}
                  onDoubleClick={() => open("safari", p.id)}
                  className={`w-full rounded-2xl p-2 text-left ${selected === p.id ? "bg-fill" : ""}`}
                >
                  <span className="block overflow-hidden rounded-[10px] shadow-[0_0_0_0.5px_var(--line),0_4px_14px_rgba(0,0,0,0.16)]">
                    <ProjectArt project={p} />
                  </span>
                  <span className={`mt-2 inline-block rounded-[5px] px-1.5 text-[13px] font-semibold ${selected === p.id ? "bg-accent text-white" : ""}`}>
                    {p.name}
                  </span>
                  <span className="block px-1.5 text-[12px] text-ink-2">{p.tags.join(", ")}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <table className="w-full text-left text-[13px]">
            <thead className="text-[11px] text-ink-2">
              <tr className="border-b border-line">
                <th className="px-2 pb-1.5 font-medium">Name</th>
                <th className="hidden px-2 pb-1.5 font-medium @lg:table-cell">Domain</th>
                <th className="px-2 pb-1.5 font-medium">Kind</th>
              </tr>
            </thead>
            <tbody>
              {files.map((p) => (
                <tr
                  key={p.id}
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelected(p.id);
                    if (window.matchMedia("(pointer: coarse)").matches) open("safari", p.id);
                  }}
                  onDoubleClick={() => open("safari", p.id)}
                  className={selected === p.id ? "bg-accent text-white" : "even:bg-fill"}
                >
                  <td className="px-2 py-1.5 pointer-coarse:py-3">
                    <button onClick={(event) => event.detail === 0 && open("safari", p.id)} className="font-medium">{p.name}</button>
                  </td>
                  <td className="hidden px-2 @lg:table-cell">{p.domain}</td>
                  <td className="px-2">{p.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {preview && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/35 p-6" onClick={() => setPeek(false)}>
          <div
            role="group"
            aria-label={`Quick Look: ${preview.name}`}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-surface shadow-2xl"
          >
            <ProjectArt project={preview} />
            <div className="flex items-center gap-3 p-4 text-[13px]">
              <span className="min-w-0 flex-1">
                <span className="block font-bold">{preview.name}</span>
                <span className="block text-ink-2">{preview.description}</span>
              </span>
              <button onClick={() => open("safari", preview.id)} className="shrink-0 rounded-full bg-accent px-4 py-1.5 font-semibold text-white active:opacity-80">
                Open
              </button>
            </div>
          </div>
        </div>
      )}
      <p className="shrink-0 border-t border-line bg-chrome py-1 text-center text-[11px] text-ink-2">
        {files.length} {files.length === 1 ? "item" : "items"}
      </p>
    </Split>
  );
}
