import { useEffect, useState } from "react";

import { wedding } from "@/config/wedding";
import { eventInstant, getCountdown, type Countdown as Parts } from "@/lib/wedding-date";

import { fill, formatDate, useLanguage } from "./language";
import { SectionHeading } from "./SectionHeading";

const target = eventInstant(wedding.date, wedding.time, wedding.utcOffset);

export function Countdown() {
  const { s } = useLanguage();
  // Filled in the browser only, so the server and the first paint agree.
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    const tick = () => setParts(getCountdown(target, Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const cells = [
    { id: "days", label: s.days, value: parts?.days },
    { id: "hours", label: s.hours, value: parts?.hours },
    { id: "minutes", label: s.minutes, value: parts?.minutes },
    { id: "seconds", label: s.seconds, value: parts?.seconds },
  ];

  return (
    <section>
      <SectionHeading>{s.countingTheDays}</SectionHeading>
      <div role="timer" aria-live="off" className="mt-[6cqw] grid grid-cols-4 divide-x divide-ink/30">
        {cells.map((cell) => (
          <div key={cell.id} data-testid={`countdown-${cell.id}`} className="flex flex-col items-center px-[1cqw]">
            <span className="font-invite text-[length:12cqw] font-medium tabular-nums leading-none text-ink-soft">
              {cell.value === undefined ? "–" : String(cell.value).padStart(2, "0")}
            </span>
            <span className="mt-[2cqw] font-serif text-[length:clamp(7.5px,2cqw,10px)] font-medium uppercase tracking-[0.26em] text-ink [margin-right:-0.26em]">
              {cell.label}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-[5cqw] text-center font-serif text-[length:clamp(11.5px,3cqw,15px)] italic text-ink-soft">
        {fill(s.untilWedding, { date: formatDate(wedding.date, s, "full") })}
      </p>
    </section>
  );
}
