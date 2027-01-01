"use client";

import { useEffect, useRef, useState } from "react";
import { LINKS, openLink } from "@/lib/apps";
import { QUESTIONS, type Question } from "@/lib/faq";
import { useWindows } from "@/lib/windows";
import { Toolbar } from "./ui";

interface Bubble {
  mine: boolean;
  text: string;
}

const HELLO: Bubble[] = [
  { mine: false, text: "Hi, I’m Ilgiz 👋" },
  { mine: false, text: "Pick a question and you’ll get an instant answer." },
];

export function MessagesApp() {
  const { open } = useWindows();
  const [bubbles, setBubbles] = useState(HELLO);
  const [asked, setAsked] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [bubbles, typing]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const ask = (question: Question) => {
    setAsked((ids) => [...ids, question.id]);
    setBubbles((list) => [...list, { mine: true, text: question.ask }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setBubbles((list) => [...list, ...question.answer.map((text) => ({ mine: false, text }))]);
    }, 900);
  };

  const left = QUESTIONS.filter((q) => !asked.includes(q.id));
  const chip = "rounded-full border border-accent/50 px-3.5 py-1.5 font-medium text-accent-ink hover:bg-accent/10 active:opacity-70 disabled:opacity-40 pointer-coarse:py-2.5";

  return (
    <div className="@container flex h-full flex-col bg-surface text-[14px] pointer-coarse:text-[16px]">
      <Toolbar>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ilgiz.webp" alt="" className="h-8 w-8 rounded-full object-cover" />
        <span className="leading-tight">
          <span className="block text-[14px] font-bold">Ilgiz Satkynov</span>
          <span className="block text-[11px] text-ink-2">Automatic replies</span>
        </span>
      </Toolbar>
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <ul aria-live="polite" className="space-y-1.5">
          {bubbles.map((bubble, i) => (
            <li key={i} className={`flex ${bubble.mine ? "justify-end pt-2" : ""}`}>
              <span
                className={`max-w-[80%] whitespace-pre-line rounded-[19px] px-3.5 py-2 leading-snug @xl:max-w-[60%] ${
                  bubble.mine ? "rounded-br-md bg-accent text-white" : "rounded-bl-md bg-fill"
                }`}
              >
                {bubble.text}
              </span>
            </li>
          ))}
          {typing && (
            <li className="flex">
              <span aria-label="Typing" className="flex gap-1 rounded-[19px] rounded-bl-md bg-fill px-3.5 py-3">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2 w-2 rounded-full bg-ink-2 motion-safe:animate-pulse" style={{ animationDelay: `${i * 180}ms` }} />
                ))}
              </span>
            </li>
          )}
        </ul>
        <div ref={end} className="scroll-mb-4" />
      </div>
      <div className="flex shrink-0 flex-wrap gap-2 border-t border-line px-4 py-3 text-[13px]">
        {left.map((question) => (
          <button key={question.id} disabled={typing} onClick={() => ask(question)} className={chip}>
            {question.ask}
          </button>
        ))}
        {asked.length > 0 && (
          <>
            {asked.includes("price") && (
              <button onClick={() => open("calculator")} className={chip}>Estimate my site</button>
            )}
            <button onClick={() => open("mail")} className={chip}>Write an email</button>
            {LINKS.filter((l) => l.id === "telegram" || l.id === "linkedin").map((l) => (
              <button key={l.id} onClick={() => openLink(l.href)} className={chip}>Chat on {l.name}</button>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
