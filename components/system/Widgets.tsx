"use client";

import { AnalogClock } from "./AnalogClock";
import { MonthGrid } from "@/components/apps/MonthGrid";
import { AboutIcon } from "@/components/icons/AppIcons";
import { useNow } from "@/lib/use-now";
import { useWindows } from "@/lib/windows";

export function ProfileWidget() {
  const { open } = useWindows();
  const button = "flex-1 rounded-full py-1.5 text-[13px] font-semibold active:opacity-70";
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
      className="glass flex aspect-square w-full flex-col rounded-[24px] p-3.5 text-left text-ink"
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

export function Widgets() {
  return (
    <div className="absolute left-5 top-12 grid w-[336px] grid-cols-2 gap-4" onPointerDown={(e) => e.stopPropagation()}>
      <div className="col-span-2"><ProfileWidget /></div>
      <ClockWidget />
      <CalendarWidget />
    </div>
  );
}
