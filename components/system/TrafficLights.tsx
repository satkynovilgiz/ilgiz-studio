interface Props {
  active: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onZoom: () => void;
}

export function TrafficLights({ active, onClose, onMinimize, onZoom }: Props) {
  const lights = [
    { label: "Close", color: "#ff5f57", run: onClose, glyph: "M3.5 3.5l5 5M8.5 3.5l-5 5" },
    { label: "Minimize", color: "#febc2e", run: onMinimize, glyph: "M2.8 6h6.4" },
    { label: "Zoom", color: "#28c840", run: onZoom, glyph: "M6 2.8v6.4M2.8 6h6.4" },
  ];
  return (
    <div className="group/lights absolute left-[14px] top-[13px] z-20 flex" onPointerDown={(e) => e.stopPropagation()}>
      {lights.map((light) => (
        <button
          key={light.label}
          aria-label={light.label}
          onClick={light.run}
          onDoubleClick={(e) => e.stopPropagation()}
          className="flex h-[26px] w-[22px] items-center justify-center rounded-full"
        >
          <span
            className="flex h-[13px] w-[13px] items-center justify-center rounded-full shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2)] group-hover/lights:!bg-(--light)"
            style={
              {
                "--light": light.color,
                background: active ? light.color : "color-mix(in srgb, var(--ink) 20%, transparent)",
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 12 12" className="h-full w-full opacity-0 group-hover/lights:opacity-100" aria-hidden>
              <path d={light.glyph} stroke="rgba(0,0,0,0.6)" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      ))}
    </div>
  );
}
