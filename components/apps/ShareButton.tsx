"use client";

import { Share } from "lucide-react";
import type { AppId } from "@/lib/apps";
import { linkTo } from "@/lib/links";
import { useCopy } from "@/lib/use-copy";
import { IconButton } from "./ui";

export function ShareButton({ app, param }: { app: AppId; param?: string }) {
  const copy = useCopy();
  const share = async () => {
    const url = linkTo(app, param);
    // Phones and iPads have their own share sheet.
    if (!navigator.share || !window.matchMedia("(pointer: coarse)").matches) return copy(url, "Link copied");
    try {
      await navigator.share({ url });
    } catch (error) {
      if ((error as Error).name !== "AbortError") await copy(url, "Link copied");
    }
  };
  return <IconButton label="Share" Icon={Share} onClick={share} />;
}
