"use client";

import { useState, type ReactNode } from "react";
import { Check, Minus, Plus, RotateCcw } from "lucide-react";
import { PRICING } from "@/lib/data";
import { readDraft, saveDraft } from "@/lib/drafts";
import { EMPTY, EXTRAS, HINTS, MAX_PAGES, MIN_PAGES, TIMES, describe, estimateText, hasExtras, hasPages, isKind, startingPrice, type Estimate } from "@/lib/estimate";
import { useWindows } from "@/lib/windows";
import { ShareButton } from "./ShareButton";
import { IconButton, Toolbar } from "./ui";

export function CalculatorApp({ param }: { param?: string }) {
  const { open } = useWindows();
  const [estimate, setEstimate] = useState<Estimate>(() => ({ ...readDraft("estimate", EMPTY), ...(isKind(param) && { kind: param }) }));
  const { kind, pages, extras, when } = estimate;
  const change = (patch: Partial<Estimate>) => {
    const next = { ...estimate, ...patch };
    setEstimate(next);
    saveDraft("estimate", next);
  };
  const toggle = (name: string) =>
    change({ extras: extras.includes(name) ? extras.filter((e) => e !== name) : [...extras, name] });

  const ask = () =>
    open("mail", `Quote for a website\nHi Ilgiz,\n\nI’d like a quote for this:\n${estimateText(estimate)}\n\nA bit about the project: `);

  return (
    <div className="@container flex h-full flex-col bg-surface text-[14px]">
      <Toolbar>
        <h2 className="min-w-0 flex-1 truncate text-[15px] font-bold">Calculator</h2>
        <ShareButton app="calculator" param={kind} />
        <IconButton label="Start over" Icon={RotateCcw} onClick={() => change(EMPTY)} />
      </Toolbar>
      <div className="flex min-h-0 flex-1 flex-col @2xl:flex-row">
        <div className="thin-scrollbar min-h-0 flex-1 space-y-7 overflow-y-auto px-4 py-5">
          <Section title="What do you need?" role="radiogroup">
            {PRICING.map((p) => (
              <Choice key={p.id} role="radio" checked={p.id === kind} label={p.label} hint={HINTS[p.id]} onClick={() => change({ kind: p.id })} />
            ))}
          </Section>
          {hasPages(kind) && (
            <section className="flex items-center gap-2">
              <h3 className="flex-1 text-[15px] font-bold">How many pages?</h3>
              <IconButton label="Fewer pages" Icon={Minus} disabled={pages <= MIN_PAGES} onClick={() => change({ pages: pages - 1 })} />
              <output className="w-8 text-center text-[17px] font-semibold tabular-nums">{pages}</output>
              <IconButton label="More pages" Icon={Plus} disabled={pages >= MAX_PAGES} onClick={() => change({ pages: pages + 1 })} />
            </section>
          )}
          {hasExtras(kind) && (
            <Section title="Anything else?">
              {EXTRAS.map((name) => (
                <Choice key={name} role="checkbox" checked={extras.includes(name)} label={name} onClick={() => toggle(name)} />
              ))}
            </Section>
          )}
          <Section title="When do you need it?" role="radiogroup">
            {TIMES.map((time) => (
              <Choice key={time} role="radio" checked={time === when} label={time} onClick={() => change({ when: time })} />
            ))}
          </Section>
        </div>
        <aside className="flex shrink-0 items-center justify-between gap-4 border-t border-line bg-chrome px-4 py-3 thin-scrollbar @2xl:block @2xl:w-[270px] @2xl:overflow-y-auto @2xl:border-l @2xl:border-t-0 @2xl:p-5">
          <div>
            <p className="text-[12px] text-ink-2">Starting price</p>
            <p aria-live="polite" className="text-[26px] font-bold leading-tight tracking-tight @2xl:text-[38px]">{startingPrice(kind)}</p>
          </div>
          <ul className="mt-4 hidden space-y-2 border-t border-line pt-4 text-[13px] @2xl:block short:hidden!">
            {describe(estimate).map((line) => (
              <li key={line} className="flex gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-ink" strokeWidth={3} />
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-4 hidden text-[12px] text-ink-2 @2xl:block short:hidden!">
            This is where the price starts. Pages and extras are priced in your quote, after a short call.
          </p>
          <button onClick={ask} className="shrink-0 rounded-full bg-accent px-5 py-2.5 font-semibold text-white active:opacity-80 @2xl:mt-5 @2xl:w-full">
            Ask for a quote
          </button>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, role = "group", children }: { title: string; role?: "group" | "radiogroup"; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-[15px] font-bold">{title}</h3>
      <div role={role} aria-label={title} className="mt-2.5 grid gap-2 @md:grid-cols-2">{children}</div>
    </section>
  );
}

interface ChoiceProps {
  role: "radio" | "checkbox";
  checked: boolean;
  label: string;
  hint?: string;
  onClick: () => void;
}

function Choice({ role, checked, label, hint, onClick }: ChoiceProps) {
  return (
    <button
      role={role}
      aria-checked={checked}
      onClick={onClick}
      className={`flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-left active:opacity-80 ${checked ? "bg-accent/12 ring-2 ring-accent" : "bg-fill"}`}
    >
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center text-white ${role === "radio" ? "rounded-full" : "rounded-md"} ${
          checked ? "bg-accent" : "border-[1.5px] border-ink-2/60"
        }`}
      >
        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3.2} />}
      </span>
      <span className="min-w-0 leading-snug">
        <span className="block font-semibold">{label}</span>
        {hint && <span className="block text-pretty text-[12px] text-ink-2">{hint}</span>}
      </span>
    </button>
  );
}
