import type { EventDefinition } from "./events";

/** KST 기준 "2026.11.20" 형식 */
export function formatDotDate(date: Date): string {
  const parts = new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Seoul",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}.${get("month")}.${get("day")}`;
}

/** KST 기준 "1월 4일" 형식 (첫 화면처럼 짧게 알릴 때) */
export function formatMonthDay(date: Date): string {
  return new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", timeZone: "Asia/Seoul" }).format(date);
}

/** 마감은 미포함이라, 화면에는 마감 1ms 전 날짜(마지막 신청 가능일)를 보여 준다. */
export function lastOpenDay(event: EventDefinition): Date {
  return new Date(event.closesAt.getTime() - 1);
}

/** 신청 기간 표시: "2026.11.20 — 2027.01.04" */
export function formatApplyPeriod(event: EventDefinition): string {
  return `${formatDotDate(event.opensAt)} — ${formatDotDate(lastOpenDay(event))}`;
}
