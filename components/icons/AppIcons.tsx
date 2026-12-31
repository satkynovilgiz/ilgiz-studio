"use client";

import { useId, type ReactNode } from "react";
import { useNow } from "@/lib/use-now";

function image(name: string) {
  function ImageIcon() {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={`/icons/${name}.webp`} alt="" draggable={false} className="h-full w-full" />
    );
  }
  return ImageIcon;
}

export const FinderIcon = image("finder");
export const SafariIcon = image("safari");
export const PhotosIcon = image("photos");
export const SettingsIcon = image("settings");
export const TelegramIcon = image("telegram");
export const InstagramIcon = image("instagram");
export const FolderIcon = image("folder");

/** Rounded-square tile that every drawn icon shares, so the Dock reads as one set. */
function Tile({ from, to, children }: { from: string; to: string; children: ReactNode }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" className="block h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="23" fill={`url(#${id})`} />
      {children}
      <rect x=".75" y=".75" width="98.5" height="98.5" rx="22.4" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="1.5" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <Tile from="#5ac8fa" to="#0a63f0">
      <rect x="16" y="27" width="68" height="47" rx="7" fill="#fff" />
      <path d="M18 71 42 49M82 71 58 49" stroke="#b9d6f7" strokeWidth="2.6" />
      <path d="M18 30.5 45 54q5 4.2 10 0l27-23.5" fill="none" stroke="#3b8df2" strokeWidth="3.4" strokeLinecap="round" />
    </Tile>
  );
}

export function MessagesIcon() {
  return (
    <Tile from="#67e36f" to="#0bbd2b">
      <path d="M50 20c-20 0-35 12.5-35 28 0 9.5 5.7 17.8 14.5 22.8-.6 4.5-3 8.5-6.5 11.2 6.5 0 12-2.4 16-6.9 3.5.6 7.2.9 11 .9 20 0 35-12.5 35-28S70 20 50 20Z" fill="#fff" />
    </Tile>
  );
}

export function NotesIcon() {
  return (
    <Tile from="#ffffff" to="#f1f0ec">
      <path d="M0 29V23A23 23 0 0 1 23 0h54a23 23 0 0 1 23 23v6Z" fill="#fdcb2e" />
      <path d="M0 29h100" stroke="#d9a514" strokeWidth="1.2" />
      <path d="M8 36h84" stroke="#b5b2a8" strokeWidth="2.4" strokeDasharray=".1 5" strokeLinecap="round" />
      <path d="M14 52h72M14 67h72M14 82h48" stroke="#cfccc3" strokeWidth="2.4" strokeLinecap="round" />
    </Tile>
  );
}

export function TerminalIcon() {
  return (
    <Tile from="#4a4a4f" to="#0c0c0e">
      <rect x="7" y="7" width="86" height="86" rx="17" fill="#101013" />
      <path d="m21 28 15 12-15 12" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M43 54h22" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </Tile>
  );
}

/** Shows today's date, like the real one. */
export function CalendarIcon() {
  const now = useNow();
  return (
    <Tile from="#ffffff" to="#f2f2f4">
      <text x="50" y="27" textAnchor="middle" fontSize="17" fontWeight="700" fill="#f0353a" letterSpacing=".5">
        {now ? now.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase() : ""}
      </text>
      <text x="50" y="79" textAnchor="middle" fontSize="55" fontWeight="300" fill="#1d1d1f">
        {now?.getDate() ?? ""}
      </text>
    </Tile>
  );
}

const KEYS = ["#a5a5a8", "#a5a5a8", "#a5a5a8", "#ff9f0a", "#5a5a5e", "#5a5a5e", "#5a5a5e", "#ff9f0a", "#5a5a5e", "#5a5a5e", "#5a5a5e", "#ff9f0a"];

export function CalculatorIcon() {
  return (
    <Tile from="#48484b" to="#1b1b1d">
      <rect x="16" y="14" width="68" height="19" rx="5" fill="#d9e3d3" />
      <path d="M60 19h-6v4.5h3.5a2.5 2.5 0 0 1 0 5H54M69 19a3 3 0 0 1 3 3v3.5a3 3 0 0 1-6 0V22a3 3 0 0 1 3-3Z" fill="none" stroke="#2c3329" strokeWidth="2" strokeLinecap="round" />
      {KEYS.map((color, i) => (
        <circle key={i} cx={23.5 + (i % 4) * 17.7} cy={46 + Math.floor(i / 4) * 16.5} r="6.9" fill={color} />
      ))}
    </Tile>
  );
}

const PADS = ["#34c759", "#ffcc00", "#ff9500", "#ff3b30", "#8e8e93", "#ff2d55", "#af52de", "#0a84ff", "#30d5c8"];

export function LaunchpadIcon() {
  return (
    <Tile from="#fbfbfd" to="#d9dbe2">
      {PADS.map((color, i) => (
        <rect key={color} x={19 + (i % 3) * 22.5} y={19 + Math.floor(i / 3) * 22.5} width="17" height="17" rx="4.6" fill={color} />
      ))}
    </Tile>
  );
}

export function GitHubIcon() {
  return (
    <Tile from="#3a3f47" to="#0d1117">
      <path
        transform="translate(18 18) scale(4)"
        fill="#fff"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
      />
    </Tile>
  );
}

export function LinkedInIcon() {
  return (
    <Tile from="#2a8ae0" to="#0a5cb0">
      <g fill="#fff">
        <circle cx="29" cy="28" r="7.5" />
        <path d="M22.7 41h12.6v37H22.7zM43 41h12v5.2c2.2-3.700 6.700-6.2 12.300-6.2C78 40 81 47 81 57v21H68.4V59.500c0-4.700-.9-8.700-5.900-8.700-5.100 0-6.900 3.800-6.900 8.600V78H43z" />
      </g>
    </Tile>
  );
}

export function AboutIcon() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/ilgiz.webp" alt="" draggable={false} className="h-full w-full rounded-[23%] object-cover" />
  );
}

export function TrashIcon() {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" className="block h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#c9ced6" stopOpacity=".9" />
          <stop offset=".3" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#aab1bc" stopOpacity=".9" />
        </linearGradient>
      </defs>
      <path d="M17 17h66l-8 74q-.7 6-7 6H32q-6.3 0-7-6Z" fill={`url(#${id})`} />
      <path d="m29 27 6 61M43 27l2.5 61M57 27l-2.5 61M71 27l-6 61M22 42h56M24 58h52M26 74h48" stroke="#8b93a0" strokeOpacity=".5" strokeWidth="1.6" />
      <ellipse cx="50" cy="17" rx="35" ry="8" fill="#eef1f5" stroke="#9aa2ae" strokeWidth="1.5" />
      <ellipse cx="50" cy="18" rx="29" ry="5" fill="#7f8794" />
    </svg>
  );
}

export function AppleLogo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`block bg-current ${className ?? ""}`}
      style={{ mask: "url(/Apple.png) center / contain no-repeat" }}
    />
  );
}
