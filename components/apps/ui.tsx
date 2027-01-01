"use client";

import { useEffect, useRef, type ComponentType, type ReactNode } from "react";

/**
 * Shared window furniture. data-drag marks areas that move the window.
 * --lights and --aside-top make room for the traffic lights; both are unset on touch screens.
 */
export function Split({ sidebar, children }: { sidebar: ReactNode; children: ReactNode }) {
  return (
    <div className="@container h-full">
      <div className="flex h-full">
        <aside
          data-drag
          className="thin-scrollbar hidden w-[200px] shrink-0 overflow-y-auto border-r border-line bg-sidebar px-2.5 pb-3 pt-[var(--aside-top,14px)] text-[13px] pointer-coarse:text-[15px] backdrop-blur-2xl @2xl:block"
        >
          {sidebar}
        </aside>
        <div className="relative flex min-w-0 flex-1 flex-col bg-surface">{children}</div>
      </div>
    </div>
  );
}

export function Toolbar({ children, split }: { children: ReactNode; split?: boolean }) {
  return (
    <div
      data-drag
      className={`flex h-[52px] shrink-0 items-center gap-2 border-b border-line bg-chrome pl-[var(--lights,16px)] pr-3 ${
        split ? "@2xl:pl-4" : ""
      }`}
    >
      {children}
    </div>
  );
}

export function SidebarTitle({ children }: { children: ReactNode }) {
  return <p className="px-2 pb-1 pt-3 text-[11px] font-semibold text-ink-2 first:pt-0">{children}</p>;
}

interface NavItem {
  label: string;
  Icon?: ComponentType<{ className?: string }>;
  active: boolean;
  onClick: () => void;
}

export function SidebarItem({ label, Icon, active, onClick }: NavItem) {
  return (
    <button
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={`flex h-[30px] w-full items-center gap-2 rounded-lg px-2 text-left pointer-coarse:h-11 pointer-coarse:gap-3 ${active ? "bg-accent text-white" : "hover:bg-fill"}`}
    >
      {Icon && <Icon className={`h-4 w-4 shrink-0 ${active ? "" : "text-accent-ink"}`} />}
      <span className="truncate">{label}</span>
    </button>
  );
}

/** Stands in for the sidebar when the window is narrow or on a phone. */
export function Chips({ items }: { items: NavItem[] }) {
  const row = useRef<HTMLDivElement>(null);
  const active = items.findIndex((item) => item.active);
  useEffect(() => {
    row.current?.children[active]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active]);

  return (
    <div ref={row} className="flex shrink-0 gap-1.5 scroll-px-4 overflow-x-auto border-b border-line px-4 py-2 text-[13px] [scrollbar-width:none] @2xl:hidden">
      {items.map((item) => (
        <button
          key={item.label}
          onClick={item.onClick}
          aria-current={item.active ? "true" : undefined}
          className={`tap h-8 shrink-0 rounded-full px-3.5 font-medium pointer-coarse:h-9 ${item.active ? "bg-accent text-white" : "bg-fill"}`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function Empty({ Icon, title, children }: { Icon: ComponentType<{ className?: string; strokeWidth?: number }>; title: string; children?: ReactNode }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <Icon className="h-12 w-12 text-ink-2/60" strokeWidth={1.3} />
      <h3 className="mt-3 text-[17px] font-bold">{title}</h3>
      {children}
    </div>
  );
}

export function IconButton({
  label,
  Icon,
  active,
  disabled,
  onClick,
  className = "",
}: {
  label: string;
  Icon: ComponentType<{ className?: string }>;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg enabled:hover:bg-fill enabled:active:scale-95 disabled:opacity-30 pointer-coarse:h-10 pointer-coarse:w-10 ${active ? "bg-fill" : ""} ${className}`}
    >
      <Icon className="h-[17px] w-[17px]" />
    </button>
  );
}
