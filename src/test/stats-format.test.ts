import { describe, expect, it } from "vitest";

import {
  countryFlag,
  formatCount,
  formatPercent,
  relativeTime,
  shortDate,
  timestampLabel,
} from "@/lib/format";

describe("formatCount", () => {
  it("groups thousands and degrades to a dash", () => {
    expect(formatCount(0)).toBe("0");
    expect(formatCount(1234)).toBe("1,234");
    expect(formatCount(1_234_567)).toBe("1,234,567");
    expect(formatCount(null)).toBe("—");
    expect(formatCount(undefined)).toBe("—");
    expect(formatCount(Number.NaN)).toBe("—");
  });
});

describe("formatPercent", () => {
  it("keeps one decimal below 10% and rounds above", () => {
    expect(formatPercent(1)).toBe("100%");
    expect(formatPercent(0.4)).toBe("40%");
    expect(formatPercent(0.1567)).toBe("16%");
    expect(formatPercent(0.0123)).toBe("1.2%");
  });

  it("never prints a misleading zero for tiny shares", () => {
    expect(formatPercent(0)).toBe("0%");
    expect(formatPercent(0.0004)).toBe("<0.1%");
    expect(formatPercent(null)).toBe("—");
  });
});

describe("countryFlag", () => {
  it("converts ISO alpha-2 codes to regional-indicator emoji", () => {
    expect(countryFlag("MY")).toBe("🇲🇾");
    expect(countryFlag("us")).toBe("🇺🇸");
    expect(countryFlag("")).toBe("");
    expect(countryFlag("USA")).toBe("");
    expect(countryFlag(null)).toBe("");
  });
});

describe("relativeTime", () => {
  const now = Date.parse("2026-12-15T12:00:00.000Z");

  it("uses coarse buckets that read naturally", () => {
    expect(relativeTime(now - 5_000, now)).toBe("just now");
    expect(relativeTime(now - 5 * 60_000, now)).toBe("5 min ago");
    expect(relativeTime(now - 3 * 3_600_000, now)).toBe("3 h ago");
    expect(relativeTime(now - 5 * 86_400_000, now)).toBe("5 d ago");
    expect(relativeTime(now - 60 * 86_400_000, now)).toBe("2 mo ago");
  });

  it("treats clock skew as 'just now' and rejects garbage", () => {
    expect(relativeTime(now + 5_000, now)).toBe("just now");
    expect(relativeTime(Number.NaN, now)).toBe("—");
  });
});

describe("date labels", () => {
  it("formats dates in UTC so server and client agree", () => {
    expect(shortDate("2026-12-15")).toBe("15 Dec");
    expect(shortDate("not-a-date")).toBe("not-a-date");
    expect(timestampLabel("2026-12-15T06:30:00.000Z")).toBe("15 Dec 2026, 06:30");
    expect(timestampLabel(Date.parse("2026-01-02T23:05:00.000Z"))).toBe("02 Jan 2026, 23:05");
    expect(timestampLabel(null)).toBe("—");
  });
});
