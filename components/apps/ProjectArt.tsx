import type { ReactNode } from "react";
import type { Project } from "@/lib/types";

const ART: Record<string, { bg: string; ink: string; soft: string; serif?: boolean; art: ReactNode }> = {
  "aurora-cosmetics": {
    bg: "linear-gradient(120deg,#fbe9e7,#f6cfd6 55%,#dcc6ee)",
    ink: "#4a2338",
    soft: "#b0627f",
    serif: true,
    art: (
      <>
        <circle cx="105" cy="92" r="78" fill="#fff" opacity=".4" />
        <rect x="62" y="70" width="46" height="98" rx="10" fill="#c9738f" />
        <rect x="72" y="44" width="26" height="30" rx="4" fill="#f7efe9" />
        <rect x="70" y="104" width="30" height="30" rx="2" fill="#fbe9e7" />
        <rect x="116" y="112" width="54" height="56" rx="12" fill="#fff" />
        <rect x="114" y="98" width="58" height="20" rx="5" fill="#8d6bb0" />
        <ellipse cx="116" cy="170" rx="72" ry="5" fill="#4a2338" opacity=".18" />
      </>
    ),
  },
  "north-coffee": {
    bg: "linear-gradient(120deg,#23160f,#4a2c1a)",
    ink: "#fbeedd",
    soft: "#e59a4e",
    art: (
      <>
        <circle cx="108" cy="100" r="80" fill="#e59a4e" opacity=".16" />
        <circle cx="108" cy="100" r="66" fill="#fbf3e8" />
        <circle cx="108" cy="100" r="50" fill="#e6d7c3" />
        <circle cx="108" cy="100" r="44" fill="#6d3d1e" />
        <path d="M108 72c-20 8-27 22-22 34 4 11 15 16 22 24 7-8 18-13 22-24 5-12-2-26-22-34Zm0 12v36" fill="#e3b27c" stroke="#6d3d1e" strokeWidth="3" />
        <path d="M172 92q22 0 20 14t-24 10" fill="none" stroke="#fbf3e8" strokeWidth="9" />
      </>
    ),
  },
  fieldnote: {
    bg: "linear-gradient(120deg,#e8f1ea,#c5ddd0)",
    ink: "#17362b",
    soft: "#2f7a5c",
    serif: true,
    art: (
      <g transform="rotate(7 108 100)">
        <rect x="46" y="22" width="130" height="162" rx="8" fill="#17362b" opacity=".14" />
        <rect x="40" y="16" width="130" height="162" rx="8" fill="#fffef8" />
        <rect x="40" y="16" width="16" height="162" rx="6" fill="#2f7a5c" />
        <path d="M70 48h62M70 72h84M70 90h78M70 108h84M70 126h50" stroke="#17362b" strokeOpacity=".32" strokeWidth="4" strokeLinecap="round" />
        <path d="m128 160 40-52 12 9-40 52-15 6Z" fill="#f0a63c" />
      </g>
    ),
  },
  "loop-studio": {
    bg: "linear-gradient(120deg,#1a0b36,#4c1d95 60%,#a21caf)",
    ink: "#fff",
    soft: "#f0abfc",
    art: (
      <g fill="none" strokeWidth="13">
        <circle cx="82" cy="78" r="46" stroke="#f0abfc" />
        <circle cx="134" cy="92" r="46" stroke="#7dd3fc" />
        <circle cx="98" cy="128" r="46" stroke="#fcd34d" />
        <path d="M82 32a46 46 0 0 1 46 46" stroke="#f0abfc" />
      </g>
    ),
  },
  "glass-desk": {
    bg: "linear-gradient(120deg,#0b2a5b,#1d6fd8 60%,#5fd0f5)",
    ink: "#fff",
    soft: "#bfe9ff",
    art: (
      <>
        <circle cx="150" cy="52" r="36" fill="#ffd166" />
        {[[20, 40], [48, 72], [76, 104]].map(([x, y], i) => (
          <g key={x}>
            <rect x={x} y={y} width="112" height="76" rx="9" fill="#fff" fillOpacity={0.24 + i * 0.14} stroke="#fff" strokeOpacity=".7" />
            <circle cx={x + 11} cy={y + 11} r="3" fill="#ff5f57" />
            <circle cx={x + 21} cy={y + 11} r="3" fill="#febc2e" />
            <circle cx={x + 31} cy={y + 11} r="3" fill="#28c840" />
          </g>
        ))}
      </>
    ),
  },
  "quiet-hours": {
    bg: "linear-gradient(120deg,#f7f4ea,#dfe9c9)",
    ink: "#28331a",
    soft: "#66852f",
    art: (
      <>
        <circle cx="108" cy="100" r="78" fill="#fff" />
        <circle cx="108" cy="100" r="64" fill="none" stroke="#dfe9c9" strokeWidth="11" />
        <path d="M108 36a64 64 0 1 1-60 86" fill="none" stroke="#7fa23c" strokeWidth="11" strokeLinecap="round" />
        <text x="108" y="112" textAnchor="middle" fontSize="34" fontWeight="600" fill="#28331a">25:00</text>
      </>
    ),
  },
};

/** A project's landing page, drawn in container units so it works as a thumbnail or full size. */
export function ProjectArt({ project, as: Heading = "p" }: { project: Project; as?: "p" | "h1" }) {
  const { bg, ink, soft, serif, art } = ART[project.id];
  return (
    <div className="@container w-full">
      <div className="relative aspect-[16/10] overflow-hidden" style={{ background: bg, color: ink }}>
        <div className="flex items-center justify-between px-[5cqw] pt-[3.5cqw] text-[1.7cqw] font-semibold">
          <span className="text-[2.2cqw] font-bold">{project.name}</span>
          <span className="flex gap-[3cqw] opacity-75">
            <span>Home</span>
            <span>About</span>
            <span>Contact</span>
          </span>
        </div>
        <div className="absolute left-[5cqw] top-[17cqw] w-[48cqw]">
          <p className="text-[1.8cqw] font-semibold" style={{ color: soft }}>{project.category}</p>
          <Heading className={`mt-[1cqw] text-[6.4cqw] font-bold leading-[1.05] tracking-tight ${serif ? "font-serif" : ""}`}>
            {project.name}
          </Heading>
          <p className="mt-[2cqw] text-[2.1cqw] leading-snug opacity-80">{project.description}</p>
        </div>
        <svg viewBox="0 0 216 200" className="absolute right-[4cqw] top-[12cqw] h-[43cqw]" aria-hidden>{art}</svg>
      </div>
    </div>
  );
}
