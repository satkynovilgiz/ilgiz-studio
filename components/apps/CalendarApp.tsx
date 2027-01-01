"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNow } from "@/lib/use-now";
import { useWindows } from "@/lib/windows";
import { MonthGrid } from "./MonthGrid";
import { IconButton, Toolbar } from "./ui";

const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

function CallRequest({ day, now, onAsk }: { day: Date; now: Date; onAsk: (message: string) => void }) {
  const date = day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const slots = HOURS.map((hour) => new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour)).filter((slot) => slot > now);
  const clock = (slot: Date) => slot.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    <section aria-label={`Call on ${date}`} className="shrink-0 border-t border-line bg-chrome py-3">
      <h3 className="px-4 text-[14px] font-bold">{date}</h3>
      <p className="px-4 text-[12px] text-ink-2">Suggest a time in your time zone, {zone.replaceAll("_", " ")}. I’ll reply to confirm.</p>
      <div className="mt-2 flex gap-2 overflow-x-auto mac:flex-wrap px-4 py-0.5 [scrollbar-width:none]">
        {slots.length === 0 && <p className="text-[13px]">No times left on this day. Pick another one.</p>}
        {slots.map((slot) => (
          <button
            key={slot.getHours()}
            onClick={() => onAsk(`Call on ${date}\nHi Ilgiz,\n\nCould we talk on ${date} at ${clock(slot)} (${zone} time)?\n\nIt’s about: `)}
            className="h-9 shrink-0 rounded-full bg-fill px-3.5 text-[13px] font-medium tabular-nums hover:bg-accent hover:text-white active:opacity-80 pointer-coarse:h-11"
          >
            {clock(slot)}
          </button>
        ))}
      </div>
    </section>
  );
}

export function CalendarApp() {
  const now = useNow();
  const { open } = useWindows();
  const [offset, setOffset] = useState(0);
  const [picked, setPicked] = useState<Date | null>(null);
  if (!now) return null;
  const month = new Date(now.getFullYear(), now.getMonth() + offset, 1);

  return (
    <div className="flex h-full flex-col bg-surface">
      <Toolbar>
        <h2 className="flex-1 truncate text-[14px] min-[360px]:text-[17px] sm:text-[20px]">
          <strong>{month.toLocaleDateString("en-US", { month: "long" })}</strong> {month.getFullYear()}
        </h2>
        <IconButton label="Previous month" Icon={ChevronLeft} onClick={() => setOffset(offset - 1)} />
        <button onClick={() => setOffset(0)} className="tap h-8 rounded-lg bg-fill px-3 text-[13px] font-medium">Today</button>
        <IconButton label="Next month" Icon={ChevronRight} onClick={() => setOffset(offset + 1)} />
      </Toolbar>
      <p className="px-4 pb-1 pt-2.5 text-[13px] text-ink-2 short:hidden">Pick a day, then a time, to ask for a call.</p>
      <MonthGrid
        month={month}
        today={now}
        picked={picked}
        onPick={setPicked}
      />
      {picked && <CallRequest key={picked.toDateString()} day={picked} now={now} onAsk={(text) => open("mail", text)} />}
    </div>
  );
}
