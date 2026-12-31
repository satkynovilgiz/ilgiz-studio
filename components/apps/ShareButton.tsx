"use client";

import { Share } from "lucide-react";
import type { AppId } from "@/lib/apps";
import { linkTo } from "@/lib/links";
import { useCopy } from "@/lib/use-copy";
import { IconButton } from "./ui";

export function ShareButton({ app, param }: { app: AppId; param?: string }) {
  const copy = useCopy();
  return <IconButton label="Share" Icon={Share} onClick={() => copy(linkTo(app, param), "Link copied")} />;
}
