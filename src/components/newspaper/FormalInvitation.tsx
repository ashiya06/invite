import { MapPin } from "lucide-react";

import { wedding } from "@/config/wedding";

import { fitSize, formatDate, formatTimeOnwards, useLanguage } from "./language";
import { Monogram } from "./Monogram";

const NAME_ROOM = 62;

export function FormalInvitation() {
  const { lang, s } = useLanguage();
  const fullDate = formatDate(wedding.date, s, "full");
  const nameSize = Math.min(
    fitSize(wedding.bride.fullName, NAME_ROOM, 9.5, 0.46),
    fitSize(wedding.groom.fullName, NAME_ROOM, 9.5, 0.46),
  );
  const dateSize = fitSize(fullDate, 62, 4.1, 0.44);

  return (
    <section className="relative mx-auto aspect-[400/640] w-[84cqw]">
      <svg viewBox="0 0 400 640" aria-hidden className="absolute inset-0 h-full w-full text-ink">
        <path
          d="M5 635V196C5 156 50 154 57 122C71 50 150 6 200 6C250 6 329 50 343 122C350 154 395 156 395 196V635Z"
          className="fill-paper-light"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M14 626V199C14 166 58 163 66 127C79 60 153 16 200 16C247 16 321 60 334 127C342 163 386 166 386 199V626Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-[8cqw] pb-[5cqw] pt-[10cqw] text-center font-invite text-ink">
        <Monogram className="h-[14.5cqw] w-[14.5cqw] shrink-0" />
        <p className="mt-[3.5cqw] max-w-[64cqw] text-[length:clamp(10.5px,3.2cqw,16px)] italic leading-tight text-ink-soft">
          {s.invitePlease}
        </p>
        <p
          className="mt-[3.5cqw] whitespace-nowrap font-medium leading-none"
          style={{ fontSize: `${nameSize}cqw` }}
        >
          {wedding.bride.fullName}
        </p>
        <p className="my-[1.6cqw] text-[length:clamp(11px,3.5cqw,17.5px)] italic text-ink-soft">
          {s.with}
        </p>
        <p
          className="whitespace-nowrap font-medium leading-none"
          style={{ fontSize: `${nameSize}cqw` }}
        >
          {wedding.groom.fullName}
        </p>
        <div className="mt-[3.5cqw] h-px w-[14cqw] shrink-0 bg-ink/60" />
        <p
          className="mt-[3cqw] whitespace-nowrap leading-tight"
          style={{ fontSize: `${dateSize}cqw` }}
        >
          {fullDate}
        </p>
        <p className="mt-[1cqw] font-serif text-[length:clamp(10px,2.9cqw,14.5px)] italic leading-tight text-ink-soft">
          {formatTimeOnwards(wedding.time, s)}
        </p>
        <p className="mt-[2.2cqw] max-w-[62cqw] font-serif text-[length:clamp(10px,2.7cqw,13.5px)] leading-snug text-ink-soft">
          {wedding.venue.name[lang]}
        </p>
        <a
          href={wedding.venue.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[2cqw] inline-flex items-center gap-[1cqw] border-b border-burgundy/60 pb-[0.3cqw] font-serif text-[length:clamp(9px,2.4cqw,12px)] font-semibold uppercase tracking-[0.2em] text-burgundy transition-colors hover:border-burgundy hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
        >
          <MapPin className="h-[2.6cqw] w-[2.6cqw] shrink-0" aria-hidden />
          <span>{s.viewLocation}</span>
        </a>
        <p className="mt-[3.2cqw] text-[length:clamp(8px,2.1cqw,10.5px)] font-semibold uppercase tracking-[0.28em] text-ink-soft [margin-right:-0.28em]">
          {s.invitationToFollow}
        </p>
      </div>
    </section>
  );
}
