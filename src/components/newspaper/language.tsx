import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { translations, type Lang, type Strings } from "@/config/wedding";
import { dateParts } from "@/lib/wedding-date";

type LanguageValue = {
  lang: Lang;
  s: Strings;
  /** True for the short moment the paper fades between languages. */
  fading: boolean;
  setLang: (next: Lang) => void;
};

const LanguageContext = createContext<LanguageValue | null>(null);

const FADE_MS = 180;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [fading, setFading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      if (timer.current) clearTimeout(timer.current);
      setFading(true);
      timer.current = setTimeout(() => {
        setLangState(next);
        setFading(false);
      }, FADE_MS);
    },
    [lang],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <LanguageContext.Provider value={{ lang, s: translations[lang], fading, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}

/** Replaces {key} placeholders in a translated sentence. */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

type DateStyle = "full" | "long" | "dayMonth" | "short" | "strip";

/** Formats a YYYY-MM-DD date in the given language without depending on the viewer's locale. */
export function formatDate(iso: string, s: Strings, style: DateStyle): string {
  const { year, month, day, weekday } = dateParts(iso);
  const monthName = s.months[month] ?? "";
  const monthShort = s.monthsShort[month] ?? "";
  switch (style) {
    case "full":
      return `${s.weekdays[weekday] ?? ""}, ${day} ${monthName} ${year}`;
    case "long":
      return `${day} ${monthName} ${year}`;
    case "dayMonth":
      return `${day} ${monthName}`;
    case "short":
      return `${day} ${monthShort}`;
    case "strip":
      return `${s.weekdaysShort[weekday] ?? ""}, ${day} ${monthShort} ${year}`;
  }
}

/** Formats a single-day or multi-day event date in the given language without using viewer locale. */
export function formatEventDate(event: { date: string; endDate?: string }, s: Strings): string {
  if (!event.endDate) return formatDate(event.date, s, "short");
  const start = dateParts(event.date);
  const end = dateParts(event.endDate);
  if (start.year === end.year && start.month === end.month) {
    return `${start.day}/${end.day} ${s.monthsShort[start.month] ?? ""}`;
  }
  return `${formatDate(event.date, s, "short")} – ${formatDate(event.endDate, s, "short")}`;
}

/** Formats an HH:MM 24-hour time as a localized "onwards" string without viewer locale. */
export function formatTimeOnwards(hhmm: string, s: Strings): string {
  const [hStr, mStr] = hhmm.split(":");
  const hour24 = Number(hStr ?? 0);
  const minutes = mStr ?? "00";
  const hour12 = hour24 % 12 || 12;
  const template = hour24 >= 12 ? s.timePm : s.timeAm;
  return fill(template, { time: `${hour12}:${minutes}` });
}

const DEVANAGARI = /[\u0900-\u097F]/;

/**
 * Largest font size, in % of the paper's width, at which the text stays on one line.
 * `room` is the width available and `max` the size short text gets.
 */
export function fitSize(text: string, room: number, max: number, latinWidth = 0.52): number {
  const perChar = DEVANAGARI.test(text) ? 0.64 : latinWidth;
  const length = Math.max(1, [...text].length);
  return Math.round(Math.min(max, room / (length * perChar)) * 100) / 100;
}
