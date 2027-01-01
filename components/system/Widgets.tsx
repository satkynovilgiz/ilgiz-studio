"use client";

import { AnalogClock } from "./AnalogClock";
import { MonthGrid } from "@/components/apps/MonthGrid";
import { ProjectArt } from "@/components/apps/ProjectArt";
import { AboutIcon } from "@/components/icons/AppIcons";
import { PROJECTS } from "@/lib/data";
import { useNow } from "@/lib/use-now";
import { useWindows } from "@/lib/windows";

export function ProfileWidget() {
  const { open } = useWindows();
  const button = "tap flex-1 rounded-full py-1.5 text-[13px] font-semibold active:opacity-70";
  return (
    <section className="glass flex flex-col justify-between rounded-[24px] p-4 text-ink">
      <div className="flex items-center gap-3.5">
        <span className="h-[60px] w-[60px] shrink-0"><AboutIcon /></span>
        <div className="min-w-0">
          <h1 className="text-[19px] font-bold leading-tight tracking-tight">Ilgiz Satkynov</h1>
          <p className="text-[13px] opacity-75">Web Designer &amp; Developer</p>
          <p className="mt-1 flex items-center gap-1.5 text-[12px] font-medium">
            <span className="h-2 w-2 rounded-full bg-[#34c759]" />
            Available for new projects
          </p>
        </div>
      </div>
      <div className="mt-3.5 flex gap-2">
        <button onClick={() => open("finder", "all")} className={`${button} bg-accent text-white`}>See my work</button>
        <button onClick={() => open("mail")} className={`${button} bg-ink/10`}>Contact</button>
      </div>
    </section>
  );
}

export function CalendarWidget() {
  const now = useNow();
  const { open } = useWindows();
  return (
    <button
      aria-label="Calendar widget"
      onClick={() => open("calendar")}
      className="glass flex aspect-square w-full flex-col rounded-[24px] p-3.5 text-left max-[359px]:p-2.5 text-ink"
    >
      <span className="text-[11px] font-bold uppercase text-[#d92b31] dark:text-[#ff6961]">
        {now?.toLocaleDateString("en-US", { month: "long" })}
      </span>
      {now && <MonthGrid month={now} today={now} compact />}
    </button>
  );
}

export function ClockWidget() {
  return (
    <div className="glass flex aspect-square w-full items-center justify-center rounded-[24px] p-3">
      <AnalogClock />
    </div>
  );
}

/** Shows a different project every minute. `offset` keeps two of them from matching. */
export function ProjectWidget({ offset = 0 }: { offset?: number }) {
  const now = useNow();
  const { open } = useWindows();
  if (!now) return null;
  const project = PROJECTS[Math.floor(now.getTime() / 60_000 + offset) % PROJECTS.length];
  return (
    <button
      aria-label={`Featured project: ${project.name}`}
      onClick={() => open("safari", project.id)}
      className="glass w-full rounded-[24px] p-2 text-left text-ink transition-transform active:scale-[0.98]"
    >
      <span className="block overflow-hidden rounded-[17px]"><ProjectArt project={project} /></span>
      <span className="flex items-baseline justify-between px-2 pb-0.5 pt-2 text-[13px]">
        <span className="font-semibold">{project.name}</span>
        <span className="text-[12px] opacity-70">{project.category}</span>
      </span>
    </button>
  );
}

export function Widgets() {
  return (
    <div className="absolute left-5 top-12 grid w-[336px] grid-cols-2 gap-4" onPointerDown={(e) => e.stopPropagation()}>
      <div className="col-span-2"><ProfileWidget /></div>
      <div className="[@media(max-height:499px)]:hidden"><ClockWidget /></div>
      <div className="[@media(max-height:499px)]:hidden"><CalendarWidget /></div>
      <div className="col-span-2 [@media(max-height:759px)]:hidden"><ProjectWidget /></div>
    </div>
  );
}
