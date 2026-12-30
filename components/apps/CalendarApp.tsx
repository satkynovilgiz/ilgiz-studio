"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNow } from "@/lib/use-now";
import { useWindows } from "@/lib/windows";
import { MonthGrid } from "./MonthGrid";
import { IconButton, Toolbar } from "./ui";

export function CalendarApp() {
  const now = useNow();
  const { open } = useWindows();
  const [offset, setOffset] = useState(0);
  if (!now) return null;
  const month = new Date(now.getFullYear(), now.getMonth() + offset, 1);

  return (
    <div className="flex h-full flex-col bg-surface">
      <Toolbar>
        <h2 className="flex-1 truncate text-[14px] min-[360px]:text-[17px] sm:text-[20px]">
          <strong>{month.toLocaleDateString("en-US", { month: "long" })}</strong> {month.getFullYear()}
        </h2>
        <IconButton label="Previous month" Icon={ChevronLeft} onClick={() => setOffset(offset - 1)} />
        <button onClick={() => setOffset(0)} className="h-8 rounded-lg bg-fill px-3 text-[13px] font-medium">Today</button>
        <IconButton label="Next month" Icon={ChevronRight} onClick={() => setOffset(offset + 1)} />
      </Toolbar>
      <p className="px-4 pb-1 pt-2.5 text-[13px] text-ink-2">Pick a day to ask for a call.</p>
      <MonthGrid
        month={month}
        today={now}
        onPick={(date) =>
          open("mail", `Call on ${date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}`)
        }
      />
    </div>
  );
}
