"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { CalculatorIcon } from "@/components/icons/AppIcons";
import { calculate } from "@/lib/math";
import { buildIndex, search, suggestions, type SearchResult } from "@/lib/search";
import { useSystem } from "@/lib/system";
import { useCopy } from "@/lib/use-copy";
import { useWindows } from "@/lib/windows";

export function Spotlight() {
  const { setOverlay } = useSystem();
  const { open } = useWindows();
  const copy = useCopy();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const index = useMemo(() => buildIndex(open), [open]);
  const answer = calculate(query);
  const sum: SearchResult[] =
    answer === null
      ? []
      : [{ id: "sum", title: `= ${answer.toLocaleString("en-US", { maximumFractionDigits: 10 })}`, kind: "Copy", Icon: CalculatorIcon, keywords: "", run: () => copy(String(answer)) }];
  const results = query.trim() ? [...sum, ...search(index, query)] : suggestions(index);

  const run = (i: number) => {
    const result = results[i];
    if (!result) return;
    setOverlay(null);
    result.run();
  };

  return (
    <div className="fixed inset-0 z-[1200] flex justify-center bg-black/35 px-4 pt-[max(18vh,72px)] backdrop-blur-md mac:bg-transparent mac:backdrop-blur-none short:pt-3" onPointerDown={() => setOverlay(null)}>
      <motion.div
        role="dialog"
        aria-label="Spotlight search"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.14 }}
        onPointerDown={(event) => event.stopPropagation()}
        className="glass h-fit w-full max-w-[640px] overflow-hidden rounded-[26px] text-ink"
      >
        <label className="flex h-[58px] items-center gap-3.5 px-5">
          <Search className="h-[22px] w-[22px] shrink-0 opacity-60" strokeWidth={2.2} />
          <input
            autoFocus
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="spotlight-results"
            aria-activedescendant={results[cursor] ? `hit-${results[cursor].id}` : undefined}
            aria-label="Search apps, projects and notes"
            placeholder="Spotlight Search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCursor(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const step = event.key === "ArrowDown" ? 1 : -1;
                if (results.length) setCursor((c) => (c + step + results.length) % results.length);
              } else if (event.key === "Enter") {
                run(cursor);
              }
            }}
            className="w-full bg-transparent text-[22px] outline-none placeholder:text-ink/65"
          />
        </label>
        <ul id="spotlight-results" role="listbox" aria-label={query.trim() ? "Results" : "Suggestions"} className="thin-scrollbar max-h-[min(400px,48dvh)] overflow-y-auto border-t border-line p-2">
          {results.map((result, i) => (
            <li
              key={result.id}
              id={`hit-${result.id}`}
              role="option"
              aria-selected={i === cursor}
              onPointerMove={() => setCursor(i)}
              onClick={() => run(i)}
              className={`flex h-11 items-center gap-3 rounded-xl px-3 text-[15px] ${i === cursor ? "bg-accent text-white" : ""}`}
            >
              <span className="h-7 w-7"><result.Icon /></span>
              <span className="flex-1 truncate">{result.title}</span>
              <span className={`text-[13px] ${i === cursor ? "" : "opacity-75"}`}>{result.kind}</span>
            </li>
          ))}
          {results.length === 0 && <li className="px-3 py-3 text-[15px] opacity-65">No results for “{query.trim()}”</li>}
        </ul>
      </motion.div>
    </div>
  );
}
