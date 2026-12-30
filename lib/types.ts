export type ProjectCategory = "Brands" | "E-commerce" | "Experiments";

export interface Project {
  id: string;
  name: string;
  domain: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
}

export interface PricingItem {
  label: string;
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
