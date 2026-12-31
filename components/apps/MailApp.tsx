"use client";

import { useState, type FormEvent } from "react";
import { Copy, Send } from "lucide-react";
import { LINKS, openLink } from "@/lib/apps";
import { SOCIAL } from "@/lib/data";
import { useSystem } from "@/lib/system";
import { IconButton, Toolbar } from "./ui";

/** `param` is the subject, optionally followed by a new line and the message. */
export function MailApp({ param = "" }: { param?: string }) {
  const { notify } = useSystem();
  const [start, ...message] = param.split("\n");
  const [subject, setSubject] = useState(start);
  const [body, setBody] = useState(message.join("\n"));

  const send = (event: FormEvent) => {
    event.preventDefault();
    const query = new URLSearchParams({ subject: subject || "New project", body: body.replaceAll("\n", "\r\n") });
    // mailto needs %20; URLSearchParams writes spaces as "+".
    window.location.href = `mailto:${SOCIAL.email}?${query.toString().replaceAll("+", "%20")}`;
    notify("Mail", `Finish sending in your email app. Nothing opened? Write to ${SOCIAL.email}`);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL.email);
      notify("Copied", SOCIAL.email);
    } catch {
      notify("Couldn’t copy", `Here’s the address: ${SOCIAL.email}`);
    }
  };

  const row = "flex min-h-11 items-center gap-2 border-b border-line";
  const input = "min-w-0 flex-1 bg-transparent py-2.5 outline-none placeholder:text-ink-2/70";

  return (
    <form onSubmit={send} className="@container flex h-full flex-col bg-surface text-[14px]">
      <Toolbar>
        <h2 className="flex-1 truncate text-[15px] font-bold">New Message</h2>
        <button type="submit" className="flex h-8 items-center gap-1.5 rounded-full bg-accent px-3.5 text-[13px] font-semibold text-white active:opacity-80">
          <Send className="h-3.5 w-3.5" />
          Send
        </button>
      </Toolbar>
      <div className="px-4">
        <div className={row}>
          <span className="text-ink-2">To:</span>
          <span className="min-w-0 flex-1 truncate">
            <span className="rounded-md bg-accent/15 px-2 py-0.5 font-medium">{SOCIAL.email}</span>
          </span>
          <IconButton label="Copy email address" Icon={Copy} onClick={copy} />
        </div>
        <label className={row}>
          <span className="text-ink-2">Subject:</span>
          <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="New project" className={input} />
        </label>
      </div>
      <textarea
        required
        value={body}
        onChange={(event) => setBody(event.target.value)}
        aria-label="Message"
        placeholder="What are you building, and when do you need it live?"
        className="thin-scrollbar min-h-24 flex-1 resize-none bg-transparent px-4 py-4 text-[15px] leading-relaxed outline-none placeholder:text-ink-2/80"
      />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 border-t border-line bg-chrome px-4 py-3 text-[13px]">
        <span className="w-full text-ink-2 @xl:w-auto">I usually reply within a day. Prefer chat?</span>
        {LINKS.filter((link) => link.id !== "github").map(({ id, name, Icon, href }) => (
          <button key={id} type="button" onClick={() => openLink(href)} className="flex items-center gap-1.5 font-medium active:opacity-70">
            <span className="h-5 w-5"><Icon /></span>
            {name}
          </button>
        ))}
      </div>
    </form>
  );
}
