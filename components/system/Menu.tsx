"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";

export type MenuEntry =
  | { label: string; run: () => void; shortcut?: string; disabled?: boolean; checked?: boolean }
  | "divider";

/** Dropdown list used by the menu bar and the desktop context menu. */
export function Menu({ entries, onClose, label }: { entries: MenuEntry[]; onClose: () => void; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const items = [...ref.current!.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
    if (event.key === "Home" || event.key === "End") return items.at(event.key === "Home" ? 0 : -1)?.focus();
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = index === -1 ? (step === 1 ? 0 : items.length - 1) : (index + step + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div
      ref={ref}
      role="menu"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="glass min-w-56 rounded-xl p-[5px] text-[13px] text-ink outline-none"
    >
      {entries.map((entry, index) =>
        entry === "divider" ? (
          <div key={index} role="separator" className="mx-2.5 my-[5px] h-px bg-line" />
        ) : (
          <button
            key={index}
            role={entry.checked === undefined ? "menuitem" : "menuitemcheckbox"}
            aria-checked={entry.checked}
            disabled={entry.disabled}
            onClick={() => {
              onClose();
              entry.run();
            }}
            onPointerEnter={(event) => event.currentTarget.focus({ preventScroll: true })}
            className="group flex h-6 w-full items-center gap-5 whitespace-nowrap rounded-[7px] px-2.5 text-left outline-none focus:bg-accent focus:text-white disabled:opacity-35"
          >
            <span className="flex-1">
              {entry.checked !== undefined && <span className="inline-block w-4">{entry.checked ? "✓" : ""}</span>}
              {entry.label}
            </span>
            {entry.shortcut && <span className="opacity-50 group-focus:opacity-90">{entry.shortcut}</span>}
          </button>
        )
      )}
    </div>
  );
}
