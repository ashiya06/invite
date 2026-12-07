import { describe, expect, it } from "vitest";

import { formatEventDate } from "@/components/newspaper/language";
import { translations, wedding } from "@/config/wedding";
import { eventInstant, getCountdown } from "@/lib/wedding-date";

const target = eventInstant(wedding.date, wedding.time, wedding.utcOffset);

describe("wedding countdown", () => {
  it("counts to 6:00 PM on 26 December 2026 in Asia/Kolkata", () => {
    expect(new Date(target).toISOString()).toBe("2026-12-26T12:30:00.000Z");
  });

  it("splits the time left into days, hours, minutes and seconds", () => {
    const now = Date.parse("2026-12-24T16:58:55+05:30");
    expect(getCountdown(target, now)).toEqual({ days: 2, hours: 1, minutes: 1, seconds: 5 });
  });

  it("stops at zero once the wedding has started", () => {
    const zero = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    expect(getCountdown(target, target)).toEqual(zero);
    expect(getCountdown(target, target + 5 * 86400000)).toEqual(zero);
  });
});

describe("wedding events", () => {
  it("formats single-day and multi-day events in English and Hindi", () => {
    const enDates = wedding.events.map((event) => formatEventDate(event, translations.en));
    const hiDates = wedding.events.map((event) => formatEventDate(event, translations.hi));
    expect(enDates).toEqual(["21 Dec", "22/23 Dec", "26 Dec"]);
    expect(hiDates).toEqual(["21 दिसं", "22/23 दिसं", "26 दिसं"]);
  });
});
