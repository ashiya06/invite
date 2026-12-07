import { wedding } from "@/config/wedding";
import { dateParts } from "@/lib/wedding-date";

import { fitSize, useLanguage } from "./language";
import { ScratchCard } from "./ScratchCard";
import { SectionHeading } from "./SectionHeading";

const CARD_ROOM = 21;

export function ScratchDate() {
  const { s } = useLanguage();
  const { year, month, day } = dateParts(wedding.date);
  const monthName = s.months[month] ?? "";

  const cards = [
    { id: "day", label: s.day, value: String(day), max: 11 },
    { id: "month", label: s.month, value: monthName, max: 8 },
    { id: "year", label: s.year, value: String(year), max: 8 },
  ];

  return (
    <section id="the-date" className="scroll-mt-[6cqw]">
      <SectionHeading>{s.theDate}</SectionHeading>
      <p className="mt-[4cqw] text-center font-serif text-[length:clamp(11.5px,3cqw,15px)] italic text-ink-soft">
        <span aria-hidden className="not-italic text-burgundy">
          ✦{" "}
        </span>
        {s.scratchHint}
        <span aria-hidden className="not-italic text-burgundy">
          {" "}
          ✦
        </span>
      </p>
      <div className="mt-[5cqw] grid grid-cols-3 gap-[3.5cqw]">
        {cards.map((card) => (
          <ScratchCard
            key={card.id}
            label={card.label}
            value={card.value}
            actionLabel={s.scratchAction}
            valueSize={fitSize(card.value, CARD_ROOM, card.max, 0.56)}
          />
        ))}
      </div>
    </section>
  );
}
