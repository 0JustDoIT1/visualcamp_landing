import { describe, expect, it } from "vitest";
import { findEvent } from "@/lib/events/events";
import { formatApplyPeriod, formatMonthDay, lastOpenDay } from "@/lib/events/format";

describe("이벤트 날짜 표시", () => {
  const event = findEvent("csat-2027-gaze-report");

  it("신청 기간은 마감(미포함) 전날까지 점 형식으로 보여 준다", () => {
    expect(event && formatApplyPeriod(event)).toBe("2026.11.20 — 2027.01.04");
  });

  it("마지막 신청 가능일을 KST 기준 'M월 D일'로 보여 준다", () => {
    expect(event && formatMonthDay(lastOpenDay(event))).toBe("1월 4일");
  });

  it("UTC로는 전날이어도 KST 날짜로 보여 준다", () => {
    // 2026-11-19T15:00Z = KST 11월 20일 0시
    expect(formatMonthDay(new Date("2026-11-19T15:00:00Z"))).toBe("11월 20일");
  });
});
