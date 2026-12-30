import { ABOUT_ROWS, PRICING, PROCESS_STEPS, PROJECTS } from "./data";

export interface Question {
  id: string;
  ask: string;
  answer: string[];
}

const about = (label: string) => ABOUT_ROWS.find((row) => row.label === label)?.value ?? "";

/** Messages answers. Built from the site's own data so prices and steps never disagree. */
export const QUESTIONS: Question[] = [
  {
    id: "price",
    ask: "How much is a website?",
    answer: [
      PRICING.map((p) => `${p.label}: ${p.price}`).join("\n"),
      "You get an exact quote after the briefing call.",
    ],
  },
  {
    id: "process",
    ask: "How do you work?",
    answer: [
      PROCESS_STEPS.map((step, i) => `${i + 1}. ${step.title}`).join("\n"),
      "One person does all of it, from the first call to the live site.",
    ],
  },
  {
    id: "free",
    ask: "Are you available?",
    answer: [`${about("Status")}. I usually reply within a day.`],
  },
  {
    id: "work",
    ask: "What do you make?",
    answer: [`${about("Specialization")}.`, `There are ${PROJECTS.length} projects in Finder, have a look.`],
  },
];
