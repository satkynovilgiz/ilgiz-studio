import type {
  AboutRow,
  PriceId,
  PricingItem,
  Project,
  ProcessStep,
} from "./types";

export const SOCIAL = {
  telegram: "ilgizsatkynov",
  instagram: "ilgizsatkynov",
  github: "satkynovilgiz",
  linkedin: "ilgizsatkynov",
  email: "satkynovilgiz2008@gmail.com",
};

export const TELEGRAM_URL = `https://t.me/${SOCIAL.telegram}`;
export const GITHUB_URL = `https://github.com/${SOCIAL.github}`;
export const LINKEDIN_URL = `https://www.linkedin.com/in/${SOCIAL.linkedin}/`;
export const INSTAGRAM_URL = `https://instagram.com/${SOCIAL.instagram}`;

export const PROJECTS: Project[] = [
  {
    id: "aurora-cosmetics",
    name: "Aurora Cosmetics",
    domain: "aurora-cosmetics.com",
    description: "E-commerce storefront for an indie skincare brand.",
    category: "E-commerce",
    tags: ["Design", "Code"],
  },
  {
    id: "north-coffee",
    name: "North Coffee Co.",
    domain: "northcoffee.co",
    description: "Brand site and online ordering for a specialty roaster.",
    category: "Brands",
    tags: ["Design", "Code", "CMS"],
  },
  {
    id: "fieldnote",
    name: "Fieldnote",
    domain: "fieldnote.app",
    description: "Marketing site for a minimalist journaling app.",
    category: "Brands",
    tags: ["Design", "Code"],
  },
  {
    id: "loop-studio",
    name: "Loop Studio",
    domain: "loop.studio",
    description: "Portfolio and shop for an independent motion designer.",
    category: "E-commerce",
    tags: ["Design", "Code", "Animation"],
  },
  {
    id: "glass-desk",
    name: "Glass Desk",
    domain: "glassdesk.io",
    description: "Interactive playground exploring window-manager UI patterns.",
    category: "Experiments",
    tags: ["Prototype", "Motion"],
  },
  {
    id: "quiet-hours",
    name: "Quiet Hours",
    domain: "quiethours.co",
    description: "Landing page and waitlist for a focus-timer product.",
    category: "Brands",
    tags: ["Design", "Code"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Briefing",
    description: "We talk through goals, audience, and what success looks like.",
  },
  {
    title: "Structure",
    description: "I map the site's structure and content before any visuals.",
  },
  {
    title: "Concept",
    description: "A visual direction takes shape, tuned to your brand.",
  },
  {
    title: "Development",
    description: "The design gets built into a fast, responsive, real site.",
  },
  {
    title: "Launch",
    description: "We ship it, test it live, and hand over everything you need.",
  },
];

export const dollars = (amount: number) => `$${amount.toLocaleString("en-US")}`;

const from = (id: PriceId, label: string, amount: number): PricingItem => ({
  id,
  label,
  amount,
  price: `from ${dollars(amount)}`,
});

export const PRICING: PricingItem[] = [
  from("edits", "Minor edits", 80),
  from("one-page", "One-page site", 450),
  from("multi-page", "Multi-page site", 900),
  from("store", "Online store", 1600),
  { id: "custom", label: "Custom complex project", price: "calculated individually" },
];

export const ABOUT_ROWS: AboutRow[] = [
  { label: "Specialization", value: "Brand sites, e-commerce, product landing pages" },
  { label: "Work format", value: "Design + development + full launch" },
  { label: "System", value: "ILGIZ.STUDIO" },
  { label: "Status", value: "Available for new projects" },
  { label: "Sleep mode", value: "Unavailable" },
  { label: "Memory", value: "Too many ideas" },
];

export const ABOUT_TEXT = [
  "I design and build sites end to end, from the first sketch of a structure to the deployed, working product.",
  "I care about sites that load fast, feel considered, and actually help the business behind them. No templates dressed up as custom work and no half-finished handoffs, just a site you can point people to and be proud of.",
];
