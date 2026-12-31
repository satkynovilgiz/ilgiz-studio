/** Keeps unfinished work while an app is closed. Gone when the page is, and never stored or sent. */
const drafts = new Map<string, unknown>();

export function readDraft<T>(key: string, fallback: T): T {
  return (drafts.get(key) as T | undefined) ?? fallback;
}

export function saveDraft(key: string, value: unknown) {
  drafts.set(key, value);
}
