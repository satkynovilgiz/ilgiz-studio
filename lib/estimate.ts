import { PRICING, dollars } from "./data";
import type { PriceId } from "./types";

export interface Estimate {
  kind: PriceId;
  pages: number;
  extras: string[];
  when: string;
}

export const HINTS: Record<PriceId, string> = {
  edits: "Small changes to a site you already have",
  "one-page": "Everything on one page, for a launch or a service",
  "multi-page": "Separate pages, such as services, about and contact",
  store: "Products, a cart and checkout",
  custom: "Something that doesn’t fit the list",
};

/** These have no fixed price, so they go into the quote and never into the total. */
export const EXTRAS = [
  "Edit the content myself",
  "Animations",
  "More than one language",
  "Booking or request form",
  "Move content from an old site",
];

export const TIMES = ["No rush", "In 1–2 months", "As soon as possible"];

export const MIN_PAGES = 2;
export const MAX_PAGES = 30;

export const EMPTY: Estimate = { kind: "one-page", pages: 5, extras: [], when: TIMES[0] };

export const isKind = (value?: string): value is PriceId => PRICING.some((p) => p.id === value);
export const hasPages = (kind: PriceId) => kind === "multi-page" || kind === "store";
export const hasExtras = (kind: PriceId) => kind !== "edits";

const item = (kind: PriceId) => PRICING.find((p) => p.id === kind)!;

export function startingPrice(kind: PriceId): string {
  const { amount } = item(kind);
  return amount === undefined ? "Let’s talk" : dollars(amount);
}

/** What was chosen, one line each. Shared by the summary and the email. */
export function describe({ kind, pages, extras, when }: Estimate): string[] {
  return [
    item(kind).label,
    ...(hasPages(kind) ? [`About ${pages} pages`] : []),
    ...(hasExtras(kind) ? extras : []),
    when,
  ];
}

export function estimateText(estimate: Estimate): string {
  const lines = describe(estimate).map((line) => `- ${line}`);
  return `${lines.join("\n")}\n- Price on your site: ${item(estimate.kind).price}`;
}
