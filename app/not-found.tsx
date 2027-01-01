import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wallpaper flex min-h-dvh items-center justify-center p-4">
      <div className="glass w-full max-w-[300px] rounded-[26px] p-5 text-center text-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/finder.webp" alt="" className="mx-auto h-16 w-16" />
        <h1 className="mt-4 text-[15px] font-bold">This page can’t be found</h1>
        <p className="mt-1.5 text-balance text-[13px]">The link may be old, or the page was moved.</p>
        <Link href="/" className="mt-5 block rounded-full bg-accent py-2 text-[14px] pointer-coarse:py-3 font-semibold text-white">
          Go to Desktop
        </Link>
      </div>
    </main>
  );
}
