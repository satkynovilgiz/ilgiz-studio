"use client";

import { useState } from "react";

/** Back/forward stack shared by Finder and Safari. */
export function useHistory(initial: string) {
  const [state, setState] = useState({ entries: [initial], index: 0 });
  const canBack = state.index > 0;
  const canForward = state.index < state.entries.length - 1;

  return {
    current: state.entries[state.index],
    canBack,
    canForward,
    go: (next: string) =>
      setState((s) =>
        s.entries[s.index] === next
          ? s
          : { entries: [...s.entries.slice(0, s.index + 1), next], index: s.index + 1 }
      ),
    back: () => setState((s) => ({ ...s, index: Math.max(0, s.index - 1) })),
    forward: () =>
      setState((s) => ({ ...s, index: Math.min(s.entries.length - 1, s.index + 1) })),
  };
}
