export type ProjectCategory = "Brands" | "E-commerce" | "Experiments";

export interface Project {
  id: string;
  name: string;
  domain: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
}

export type PriceId = "edits" | "one-page" | "multi-page" | "store" | "custom";

export interface PricingItem {
  id: PriceId;
  label: string;
  /** Starting price in dollars. Left out when it depends on the project. */
  amount?: number;
  price: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface AboutRow {
  label: string;
  value: string;
}
