interface Props {
  month: Date;
  today: Date;
  compact?: boolean;
  picked?: Date | null;
  onPick?: (date: Date) => void;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function MonthGrid({ month, today, compact, picked, onPick }: Props) {
  const year = month.getFullYear();
  const index = month.getMonth();
  const lead = new Date(year, index, 1).getDay();
  const count = new Date(year, index + 1, 0).getDate();
  const isToday = (d: Date) => d.toDateString() === today.toDateString();

  const isPicked = (d: Date) => d.toDateString() === picked?.toDateString();

  if (compact) {
    // A sixth week has to fit in the same square.
    const day = lead + count > 35 ? "h-[15px] w-[15px] max-[359px]:h-3 max-[359px]:w-3" : "h-[17px] w-[17px] max-[359px]:h-[14px] max-[359px]:w-[14px]";
    return (
      <span className="mt-1 grid flex-1 grid-cols-7 place-items-center text-[10px] font-medium max-[359px]:text-[8.5px]">
        {WEEKDAYS.map((d) => <span key={d} className="opacity-55">{d[0]}</span>)}
        {Array.from({ length: lead }, (_, i) => <span key={`x${i}`} />)}
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className={`flex ${day} items-center justify-center rounded-full ${
              isToday(new Date(year, index, i + 1)) ? "bg-[#d92b31] font-bold text-white" : ""
            }`}
          >
            {i + 1}
          </span>
        ))}
      </span>
    );
  }

  const weeks = Math.ceil((lead + count) / 7);
  const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="grid grid-cols-7 border-b border-line pb-1.5 text-right text-[12px] text-ink-2 max-[699px]:text-center">
        {WEEKDAYS.map((d) => <span key={d} className="pr-2 max-[699px]:pr-0">{d}</span>)}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-7" style={{ gridTemplateRows: `repeat(${weeks}, minmax(0, 1fr))` }}>
        {Array.from({ length: weeks * 7 }, (_, i) => {
          const date = new Date(year, index, i - lead + 1);
          const outside = date.getMonth() !== index;
          const weekend = i % 7 === 0 || i % 7 === 6;
          return (
            <button
              key={i}
              disabled={date < midnight}
              aria-label={date.toLocaleDateString("en-US", { dateStyle: "full" })}
              aria-current={isToday(date) ? "date" : undefined}
              aria-pressed={isPicked(date)}
              onClick={() => onPick?.(date)}
              className={`group flex flex-col items-end border-b border-r max-[699px]:items-center [&:nth-child(7n)]:border-r-0 border-line p-1.5 text-[13px] enabled:hover:bg-fill ${
                weekend ? "bg-fill/40" : ""
              } ${date < midnight ? "text-ink-2/60" : outside ? "text-ink-2" : ""}`}
            >
              <span className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1 ${isPicked(date) ? "bg-accent font-semibold text-white" : isToday(date) ? "bg-[#d92b31] font-semibold text-white" : ""}`}>
                {date.getDate()}
              </span>
              <span className="mt-auto hidden w-full truncate rounded bg-accent px-1.5 py-0.5 text-left text-[11px] text-white group-enabled:group-hover:block group-focus-visible:block">
                Ask for a call
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
