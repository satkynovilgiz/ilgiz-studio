"use client";

import { useState } from "react";
import { ABOUT_TEXT, PRICING, PROCESS_STEPS } from "@/lib/data";
import { NOTES, type NoteInfo } from "@/lib/notes";
import { useWindows } from "@/lib/windows";
import { Chips, Toolbar } from "./ui";

export function NotesApp({ param = "about" }: { param?: string }) {
  const [id, setId] = useState(param);
  const note = NOTES.find((n) => n.id === id) ?? NOTES[0];

  return (
    <div className="@container h-full">
      <div className="flex h-full">
        <aside data-drag className="hidden w-[240px] shrink-0 border-r border-line bg-sidebar px-2.5 pt-[var(--aside-top,14px)] backdrop-blur-2xl @2xl:block">
          <ul>
            {NOTES.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => setId(n.id)}
                  aria-current={n.id === note.id ? "true" : undefined}
                  className={`w-full rounded-lg px-3 py-2 text-left ${n.id === note.id ? "bg-[#f7ce46] text-black" : "hover:bg-fill"}`}
                >
                  <span className="block truncate text-[13px] font-bold">{n.title}</span>
                  <span className="block truncate text-[12px] opacity-70">{n.preview}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col bg-surface">
          <Toolbar split>
            <span className="text-[15px] font-bold @2xl:pl-6">Notes</span>
          </Toolbar>
          <Chips items={NOTES.map((n) => ({ label: n.title, active: n.id === note.id, onClick: () => setId(n.id) }))} />
          <article key={note.id} className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-6 text-[15px] leading-relaxed @2xl:px-10">
            <h2 className="mb-4 text-[26px] font-bold leading-tight tracking-tight">{note.title}</h2>
            <NoteBody id={note.id} />
          </article>
        </div>
      </div>
    </div>
  );
}

function NoteBody({ id }: { id: NoteInfo["id"] }) {
  const { open } = useWindows();
  const link = "tap font-medium text-accent-ink underline underline-offset-2";

  switch (id) {
    case "about":
      return (
        <div className="max-w-xl space-y-4">
          <p>Hi, I’m Ilgiz, a web designer and developer.</p>
          {ABOUT_TEXT.map((text) => <p key={text}>{text}</p>)}
          <p>
            <button onClick={() => open("finder", "all")} className={link}>See the work</button> or{" "}
            <button onClick={() => open("mail")} className={link}>write to me</button>.
          </p>
        </div>
      );
    case "process":
      return (
        <div className="max-w-xl">
          <p>One person is responsible for the whole thing, from the first call to the live site.</p>
          <ol className="mt-5 space-y-4">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f7ce46] text-[13px] font-bold text-black">{i + 1}</span>
                <span>
                  <strong className="block">{step.title}</strong>
                  <span className="text-ink-2">{step.description}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      );
    case "pricing":
      return (
        <div className="max-w-xl">
          <table className="w-full border border-line text-left">
            <tbody>
              {PRICING.map((item) => (
                <tr key={item.label} className="border-b border-line">
                  <th scope="row" className="border-r border-line px-3 py-2 font-normal">{item.label}</th>
                  <td className="px-3 py-2 font-semibold">{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-ink-2">These are starting points. You get an exact quote after the briefing call.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button onClick={() => open("calculator")} className="rounded-full bg-accent px-5 py-2 font-semibold text-white active:opacity-80">
              Estimate your site
            </button>
            <button onClick={() => open("mail", "Quote request")} className="rounded-full bg-fill px-5 py-2 font-semibold active:opacity-80">
              Ask for a quote
            </button>
          </div>
        </div>
      );
    case "secrets":
      return <p>Nice try. Nothing to see here 👀</p>;
  }
}
