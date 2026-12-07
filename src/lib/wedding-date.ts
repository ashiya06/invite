export type Countdown = { days: number; hours: number; minutes: number; seconds: number };

/** Time left until the target, never below zero. */
export function getCountdown(targetMs: number, nowMs: number): Countdown {
  const total = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** The instant of a local date and time at a fixed UTC offset, e.g. +05:30 for Asia/Kolkata. */
export function eventInstant(date: string, time: string, utcOffset: string): number {
  return Date.parse(`${date}T${time}:00${utcOffset}`);
}

/** Calendar parts of a YYYY-MM-DD date, independent of the viewer's timezone. */
export function dateParts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const year = y ?? 1970;
  const month = (m ?? 1) - 1;
  const day = d ?? 1;
  return { year, month, day, weekday: new Date(Date.UTC(year, month, day)).getUTCDay() };
}
