import type { ReactNode } from "react";
import { ApplicationForm } from "@/components/application/ApplicationForm";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { RuledLines } from "@/components/ui/RuledLines";
import { Sprout, Swoosh } from "@/components/ui/Sprout";
import { findEvent } from "@/lib/events/events";
import { formatApplyPeriod, formatDotDate, formatMonthDay, lastOpenDay } from "@/lib/events/format";

const EVENT_ID = "csat-2027-gaze-report";

/**
 * STEP 2(이어서 14일 다시 풀기) 진행 기간: 신청 마감 다음 날부터 14일(마지막 날 포함).
 * 틀린 문항을 3·7·14일 뒤에 다시 풀므로, 마지막 다시 풀기가 끝나는 14일째까지가 과정이다.
 */
const CHALLENGE_START = new Date("2027-01-05T00:00:00+09:00");
const CHALLENGE_END = new Date("2027-01-18T00:00:00+09:00");

type Step = {
  label: string;
  /** 라벨 옆 보조 표시 (배지 또는 기간) */
  aside: ReactNode;
  icon: ReactNode;
  items: string[];
};

const STEPS: Step[] = [
  {
    label: "STEP 1 · 신청 즉시",
    aside: (
      <span className="rounded-chip border border-accent px-3 py-1 text-caption font-semibold text-accent-text">
        처음 공개
      </span>
    ),
    icon: <BookIcon />,
    items: ["2027학년도 수능 비문학 지문 우선 공개", "응시자 평균 시선 패턴과 비교하는 내 시선 리포트"],
  },
  {
    label: "STEP 2 · 이어서 14일",
    aside: (
      <span className="rounded-chip border border-accent px-3 py-1 text-caption font-semibold text-accent-text">
        {formatDotDate(CHALLENGE_START)} — {formatDotDate(CHALLENGE_END)}
      </span>
    ),
    icon: <CalendarIcon />,
    items: ["틀린 문항을 3·7·14일 간격으로 다시 풀어요", "완주하면 프리미엄 1개월"],
  },
];

/**
 * 이벤트. 앞 섹션이 설득한 내용을 "그래서 지금 무엇을 하면 되는지"로 바꿔 신청으로 넘긴다.
 * 중심은 막 치른 2027학년도 수능 비문학을 내 눈으로 다시 읽는 것(STEP 1: 지문 공개 + 시선 리포트),
 * 14일 다시 풀기(STEP 2)는 받은 리포트로 이어 가는 다음 단계로 둔다.
 * 1024px 이상은 왼쪽 정보·타임라인 / 오른쪽 신청 폼, 모바일은 정보 → 폼.
 */
export function Event() {
  const event = findEvent(EVENT_ID);
  const period = event ? formatApplyPeriod(event) : null;
  const lastDay = event ? formatMonthDay(lastOpenDay(event)) : null;

  return (
    <section id="event" aria-labelledby="event-title" className="relative overflow-hidden bg-bg py-section">
      {/* 장식(정적): Hero와 같은 공책 줄무늬(색이 있는 띠의 공통 장식) + 신청 폼 뒤 번진 빛으로 시선이 폼으로 모이게.
          빛은 폼이 옆에 있는 1024px+만 (모바일은 폼이 아래라 빛이 타임라인에 깔려 연보라 배지가 묻힌다) */}
      <RuledLines />
      <div aria-hidden className="pointer-events-none absolute top-1/4 -right-24 hidden size-[32rem] rounded-full bg-primary/8 blur-3xl lg:block" />

      {/* 1024px+: 두 열을 같은 높이로 늘려 위·아래 끝을 맞춘다 (왼쪽은 머리 위·타임라인 아래로 벌림) */}
      <Container className="relative grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-stretch lg:gap-14">
        <div className="lg:flex lg:flex-col lg:justify-between">
          <div>
            <p className="inline-flex rounded-chip bg-accent-soft px-4 py-1.5 text-caption font-semibold text-accent-text">
              2027학년도 수능 · 무료 이벤트
            </p>
            <h2 id="event-title" className="mt-6 text-display text-ink">
              수능 비문학,
              <br />
              내 눈으로 다시 읽기
            </h2>
            <Swoosh className="mt-1 w-56 md:w-72" />

            <div className="mt-5 flex flex-wrap gap-3">
              {period && (
                <Chip tone="outline">
                  <span className="font-bold">신청 기간</span>
                  <span className="font-normal">{period}</span>
                </Chip>
              )}
            </div>
          </div>

          <ol className="relative mt-5">
            {/* 세로 타임라인 선 */}
            <span aria-hidden className="absolute top-14 bottom-6 left-7 w-0.5 bg-accent/40" />
            {STEPS.map((step) => (
              <li key={step.label} className="relative flex gap-5 pb-7 last:pb-0">
                <span
                  aria-hidden
                  className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text"
                >
                  {step.icon}
                </span>
                <div className="pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="rounded-chip bg-accent-soft px-4 py-1.5 text-body font-bold text-ink">{step.label}</h3>
                    {step.aside}
                  </div>
                  <ul className="mt-4 flex flex-col gap-2">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 font-round text-body text-ink">
                        <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            <li aria-hidden className="relative -mt-4 flex w-14 justify-center">
              <Sprout className="size-7" />
            </li>
          </ol>
        </div>

        {/* 신청 폼. 헤더·Hero·CTA 띠·모바일 하단 버튼의 신청 CTA가 이 위치(#apply)로 바로 온다. */}
        <div
          id="apply"
          className="rounded-panel bg-surface p-6 shadow-[0_24px_60px_-32px_rgb(19_35_63/0.35)] md:px-9 md:py-8"
        >
          {lastDay && <p className="text-caption font-bold text-accent-text">무료 · {lastDay} 마감</p>}
          <h3 className="mt-2 text-h2 text-ink">신청하고 내 시선 리포트 받기</h3>
          <ApplicationForm eventId={EVENT_ID} period={period} />
        </div>
      </Container>

    </section>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-7 fill-none stroke-current" strokeWidth={1.8} strokeLinejoin="round">
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-7 fill-none stroke-current" strokeWidth={1.8} strokeLinecap="round">
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" strokeWidth={2.4} />
    </svg>
  );
}
