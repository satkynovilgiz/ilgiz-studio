"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { SystemProvider } from "@/lib/system";
import { WindowsProvider } from "@/lib/windows";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <WindowsProvider>
        <SystemProvider>{children}</SystemProvider>
      </WindowsProvider>
    </MotionConfig>
  );
}
