import type { ReactNode } from "react";
import Link from "next/link";

/** Text document in a single window, over the visitor's own wallpaper. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="wallpaper flex min-h-dvh items-start justify-center px-4 py-10 md:py-20">
      <div className="w-full max-w-2xl overflow-hidden rounded-[18px] bg-surface shadow-[0_0_0_0.5px_rgba(0,0,0,0.35),0_28px_70px_rgba(0,0,0,0.5)]">
        <div className="flex h-[52px] items-center gap-3 border-b border-line bg-chrome px-4">
          <Link href="/" className="tap rounded-full bg-fill px-3.5 py-1.5 text-[13px] font-medium">
            ‹ Desktop
          </Link>
          <span className="truncate text-[15px] font-bold">{title}</span>
        </div>
        <article className="space-y-4 px-6 py-8 text-[15px] leading-relaxed md:px-10">
          <h1 className="text-[28px] font-bold tracking-tight">{title}</h1>
          {children}
        </article>
      </div>
    </main>
  );
}
