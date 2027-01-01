"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="wallpaper flex min-h-dvh items-center justify-center p-4">
      <div role="alert" className="glass w-full max-w-[300px] rounded-[26px] p-5 text-center text-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/finder.webp" alt="" className="mx-auto h-16 w-16" />
        <h1 className="mt-4 text-[15px] font-bold">The desktop needs a restart</h1>
        <p className="mt-1.5 text-balance text-[13px]">Something went wrong. Your settings are safe.</p>
        <button onClick={retry} className="mt-5 block w-full rounded-full bg-accent py-2 text-[14px] pointer-coarse:py-3 font-semibold text-white">
          Restart
        </button>
      </div>
    </main>
  );
}
