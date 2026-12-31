"use client";

import { useSystem } from "./system";

/** Copies text and says so. Shows the text itself when the browser refuses. */
export function useCopy() {
  const { notify } = useSystem();
  return async (text: string, title = "Copied") => {
    try {
      await navigator.clipboard.writeText(text);
      notify(title, text);
    } catch {
      notify("Couldn’t copy", `Here it is: ${text}`);
    }
  };
}
