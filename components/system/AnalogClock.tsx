"use client";

import { useNow } from "@/lib/use-now";

export function AnalogClock() {
  const now = useNow(1000);
  const s = now?.getSeconds() ?? 0;
  const m = (now?.getMinutes() ?? 10) + s / 60;
  const h = ((now?.getHours() ?? 10) % 12) + m / 60;
  const label = now?.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={label ? `Clock, ${label}` : "Clock"} className="h-full w-full">
      <circle cx="50" cy="50" r="49" fill="#fff" />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = ((i + 1) * Math.PI) / 6;
        // Rounded so server and browser print identical attribute values.
        const x = (50 + 38.5 * Math.sin(angle)).toFixed(2);
        const y = (50 - 38.5 * Math.cos(angle) + 3.4).toFixed(2);
        return (
          <text key={i} x={x} y={y} textAnchor="middle" fontSize="10" fontWeight="600" fill="#1d1d1f">
            {i + 1}
          </text>
        );
      })}
      <g strokeLinecap="round" opacity={now ? 1 : 0}>
        <path d="M50 50V28" stroke="#1d1d1f" strokeWidth="4" transform={`rotate(${h * 30} 50 50)`} />
        <path d="M50 50V13" stroke="#1d1d1f" strokeWidth="2.8" transform={`rotate(${m * 6} 50 50)`} />
        <path d="M50 58V10" stroke="#ff9500" strokeWidth="1.2" transform={`rotate(${s * 6} 50 50)`} />
      </g>
      <circle cx="50" cy="50" r="2.6" fill="#ff9500" />
    </svg>
  );
}
