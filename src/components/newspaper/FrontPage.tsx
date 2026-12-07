import { wedding } from "@/config/wedding";

import { fill, fitSize, formatDate, formatEventDate, useLanguage } from "./language";

const ROOM = 88;

export function FrontPage() {
  const { s, lang } = useLanguage();
  const firstEvent = wedding.events[0];
  const weddingDate = formatDate(wedding.date, s, "long");

  const headline = [
    { text: s.saveTheDate, max: 6.6 },
    { text: wedding.bride.fullName, max: 11.5 },
    { text: `& ${wedding.groom.fullName}`, max: 11.5 },
    { text: s.toWed, max: 6.6 },
  ];

  const scrollToDate = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("the-date")?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section className="paper-enter">
      <header>
        <div className="flex items-baseline justify-between gap-[1.5cqw] font-serif text-[length:clamp(6.5px,1.7cqw,9px)] font-medium uppercase tracking-[0.08em] text-ink-soft sm:tracking-[0.12em]">
          <span className="whitespace-nowrap">{s.edition}</span>
          <span className="whitespace-nowrap text-center">
            {formatDate(wedding.editionDate, s, "strip")}
          </span>
          <span className="whitespace-nowrap text-right">{s.price}</span>
        </div>
        <div className="mt-[1.6cqw] h-px bg-ink/80" />
        <p className="mt-[2.4cqw] whitespace-nowrap text-center font-masthead text-[length:10.9cqw] leading-[1.12] text-ink">
          {s.masthead}
        </p>
        <div className="rule-double mt-[1.6cqw]" />
      </header>

      <h1 className="mt-[5cqw] text-center font-headline font-bold uppercase leading-[1.04] tracking-[-0.01em] text-ink">
        {headline.map((line) => (
          <span
            key={line.text}
            className="block text-balance break-words"
            style={{ fontSize: `${fitSize(line.text, ROOM, line.max)}cqw` }}
          >
            {line.text}
          </span>
        ))}
      </h1>

      <p className="mx-auto mt-[4cqw] max-w-[76cqw] text-center font-serif text-[length:clamp(12.5px,3.5cqw,17.5px)] italic leading-snug text-ink-soft">
        {fill(s.subheadline, { date: formatDate(firstEvent.date, s, "dayMonth") })}
      </p>
      <div className="mt-[4cqw] h-px bg-ink/70" />

      <div className="mt-[4cqw] grid grid-cols-[52fr_48fr] items-start gap-[4cqw]">
        <figure className="flex min-w-0 flex-col">
          <div
            className="relative w-full overflow-hidden border border-ink"
            style={{ aspectRatio: `${wedding.photo.width} / ${wedding.photo.height}` }}
          >
            <img
              src={wedding.photo.src}
              width={wedding.photo.width}
              height={wedding.photo.height}
              alt={s.photoAlt}
              fetchPriority="high"
              decoding="async"
              className="press-photo absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-[1.6cqw] font-serif text-[length:clamp(9px,2.2cqw,11px)] italic leading-snug text-ink-soft">
            {s.photoCaption}
          </figcaption>
        </figure>
        <p className="dropcap min-w-0 hyphens-auto text-left font-serif text-[length:clamp(10.5px,2.6cqw,13px)] leading-[1.4] text-ink sm:text-justify">
          {fill(s.article, {
            bride: wedding.bride.firstName,
            groom: wedding.groom.firstName,
            date: weddingDate,
          })}
        </p>
      </div>

      <div className="mt-[5cqw] border border-ink/80 px-[3.5cqw] pb-[3cqw] pt-[2.6cqw]">
        <h2 className="text-center font-serif text-[length:clamp(8px,2.1cqw,10.5px)] font-semibold uppercase tracking-[0.3em] text-burgundy">
          {s.insideEdition}
        </h2>
        <ul className="mt-[2.2cqw] grid grid-cols-1 gap-y-[1.2cqw] font-serif text-[length:clamp(11px,2.9cqw,14.5px)] text-ink">
          {wedding.events.map((event) => (
            <li key={event.id} className="flex min-w-0 items-baseline">
              <span className="shrink-0">{event.name[lang]}</span>
              <span
                aria-hidden
                className="mx-[0.4em] min-w-[0.8em] flex-1 -translate-y-[0.22em] border-b border-dotted border-ink/60"
              />
              <span className="shrink-0 whitespace-nowrap">{formatEventDate(event, s)}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-[3.5cqw] flex items-baseline gap-[2.5cqw] border-y border-ink/60 py-[2cqw] font-serif">
        <span className="shrink-0 text-[length:clamp(8px,2.1cqw,10.5px)] font-semibold uppercase tracking-[0.26em] text-burgundy">
          {s.forecastLabel}
        </span>
        <span className="text-[length:clamp(11px,2.8cqw,14px)] italic leading-snug text-ink">
          {s.forecast}
        </span>
      </p>

      <div className="mt-[7cqw] flex justify-center">
        <button
          type="button"
          onClick={scrollToDate}
          aria-label={s.scrollDown}
          className="flex cursor-pointer flex-col items-center gap-[1cqw] rounded-sm px-3 py-1 font-serif text-[length:clamp(10.5px,2.6cqw,13px)] italic text-ink-soft transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
        >
          <span>{s.scrollDown}</span>
          <svg viewBox="0 0 12 16" aria-hidden className="scroll-arrow h-[3.4cqw] w-[2.6cqw]">
            <path
              d="M6 1v13M1.5 9.5 6 14l4.5-4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
