"use client";

import Image from "next/image";
import { usePreferences } from "@/lib/preferences";

export function Wallpaper() {
  const { wallpaper } = usePreferences();
  return (
    <div className="wallpaper absolute inset-0 -z-10 transition-[background-image] duration-500">
      {wallpaper === "studio" && (
        <Image
          src="/ilgizsatkynov.webp"
          alt="Animated illustration of Ilgiz working at a retro computer"
          width={960}
          height={540}
          className="absolute bottom-0 right-0 w-full max-w-[860px] md:w-[62vw]"
        />
      )}
    </div>
  );
}
