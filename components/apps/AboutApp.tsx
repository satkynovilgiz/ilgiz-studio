"use client";

import { LINKS, openLink } from "@/lib/apps";
import { ABOUT_ROWS } from "@/lib/data";
import { useWindows } from "@/lib/windows";

export function AboutApp() {
  const { open } = useWindows();
  return (
    <div data-drag className="thin-scrollbar flex h-full flex-col items-center overflow-y-auto bg-chrome px-7 pb-6 pt-12 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/ilgiz.webp" alt="Ilgiz Satkynov" width={132} height={132} draggable={false} className="h-[132px] w-[132px] shrink-0 rounded-full object-cover shadow-lg" />
      <h2 className="mt-4 text-[26px] font-bold tracking-tight">Ilgiz Satkynov</h2>
      <p className="text-[13px] text-ink-2">Web Designer &amp; Developer</p>
      <dl className="mt-5 w-full space-y-2 text-[13px]">
        {ABOUT_ROWS.map((row) => (
          <div key={row.label} className="grid grid-cols-[42%_1fr] gap-3">
            <dt className="text-right font-medium">{row.label}</dt>
            <dd className="text-pretty text-left text-ink-2">{row.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 flex gap-4">
        {LINKS.map(({ id, name, Icon, href }) => (
          <li key={id}>
            <button aria-label={name} title={name} onClick={() => openLink(href)} className="block h-10 w-10 transition-transform hover:scale-110 active:scale-95">
              <Icon />
            </button>
          </li>
        ))}
      </ul>
      <button onClick={() => open("notes", "about")} className="tap mt-6 rounded-full bg-fill px-5 py-2 text-[13px] font-medium active:opacity-70">
        More Info…
      </button>
      <p className="mt-auto pt-5 text-[11px] text-ink-2">© {new Date().getFullYear()} ILGIZ.STUDIO</p>
    </div>
  );
}
