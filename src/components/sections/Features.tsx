import type { ReactNode } from "react";
import { Donut } from "@/components/sections/How";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { Sprout, SproutDivider } from "@/components/ui/Sprout";
import { WEAK_TYPE_LABELS, WEAK_TYPES } from "@/lib/weak-types";
import { PLAY_STORE_URL } from "@/lib/links";

/** 다시 물 주기 복습 간격 (일). 간격이 벌어지는 모습을 실제 비율로 그린다. */
const REVIEW_DAYS = [3, 14, 35] as const;
const LAST_DAY = REVIEW_DAYS[REVIEW_DAYS.length - 1];

/** 재생: 선이 자라는 시간(globals.css --animate-grow-x와 같게), 새싹이 돋는 시점 (초) */
const GROW_SECONDS = 1.2;
const SPROUT_DELAY = 0.5;
const HIDE_UNTIL_SHOWN = "group-data-[reveal=pending]/reveal:opacity-0";

/** 6유형 이름 (앱이 시선으로 분석하는 유형) */
const WEAK_TYPE_NAMES = WEAK_TYPES.map((type) => WEAK_TYPE_LABELS[type]);

const FEATURES: { title: string; description: string; visual: ReactNode }[] = [
  { title: "매일 3개 지문", description: "꾸준한 비문학 읽기 루틴", visual: <WeekVisual /> },
  { title: "6개 유형 약점 분석", description: WEAK_TYPE_NAMES.join(" · "), visual: <TypesVisual /> },
  {
    title: "다시 물 주기",
    description: "틀린 문항의 근거를 3·14·35일 뒤 다시 확인",
    visual: <ReviewVisual />,
  },
];

/**
 * 기능. 찾은 약점을 무엇으로 나아지게 하는지 보여 준다.
 * 카드 세 개가 "매일 읽기 → 약점 확인 → 잊기 전에 다시"라는 하나의 루틴으로 이어지고,
 * 다시 물 주기는 다음 Event 섹션의 STEP 2와 같은 기능이다.
 */
export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="pb-section">
      <Container>
        <SproutDivider className="mb-12" />
        {/* 시안처럼 섹션 제목을 화면에 두지 않고, 카드 제목이 내용을 말한다. 구조상 제목은 스크린리더용. */}
        <h2 id="features-title" className="sr-only">
          천지문의 주요 기능
        </h2>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {FEATURES.map((feature, index) => (
            <li
              key={feature.title}
              className={`flex flex-col rounded-card border border-border bg-surface p-6 shadow-[0_8px_24px_-18px_rgb(19_35_63/0.3)] ${
                index === FEATURES.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <h3 className="border-l-4 border-leaf pl-3 text-h3 font-extrabold text-ink">{feature.title}</h3>
              <p className="mt-2 text-caption text-muted">{feature.description}</p>
              <div aria-hidden className="mt-5 flex flex-1 items-center">
                {feature.visual}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center lg:justify-end">
          <Button href={PLAY_STORE_URL} variant="dark" target="_blank" rel="noopener noreferrer">
            나의 읽기 흐름, 천지문에서 보기 <span aria-hidden>↗</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** 요일 체크: 월·화·수 완료 (장식 예시) */
function WeekVisual() {
  const days = ["월", "화", "수", "목", "금", "토", "일"];
  return (
    <div className="grid w-full grid-cols-7 gap-1 rounded-control border border-border bg-bg/60 px-3 py-4 text-center">
      {days.map((day, i) => (
        <div key={day} className="flex flex-col items-center gap-2">
          <span className="text-caption text-muted">{day}</span>
          {i < 3 ? (
            <span className="flex size-7 items-center justify-center rounded-full bg-leaf text-[13px] font-bold text-surface">
              ✓
            </span>
          ) : (
            <span className="size-7 rounded-full border-2 border-border bg-surface" />
          )}
        </div>
      ))}
    </div>
  );
}

/** 6유형 도넛 + 양옆 이름 */
function TypesVisual() {
  const left = WEAK_TYPE_NAMES.slice(0, 3);
  const right = WEAK_TYPE_NAMES.slice(3);
  return (
    <div className="flex w-full items-center justify-between gap-2 text-caption text-muted">
      <ul className="flex flex-col gap-5 text-right">
        {left.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <Donut className="size-28 shrink-0" />
      <ul className="flex flex-col gap-5">
        {right.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * 선의 시작(틀린 날)부터 35일까지, 복습 시점을 실제 비율대로. 첫 복습에 새싹이 돋는다.
 * 3일 지점이 시작과 가까워 시작점 표시는 두지 않는다 (글자 겹침 방지, 시안과 같음).
 * 화면에 들어오면 한 번: 선이 35일 쪽으로 자라며 지나는 복습 시점마다 점이 돋고, 첫 복습에 새싹이 올라온다.
 */
function ReviewVisual() {
  return (
    <RevealOnView className="relative mx-6 h-24 flex-1">
      <span
        className={`absolute top-[50px] left-0 h-0.5 w-full origin-left bg-leaf/40 group-data-[reveal=shown]/reveal:motion-safe:animate-grow-x ${HIDE_UNTIL_SHOWN}`}
      />
      {REVIEW_DAYS.map((day, i) => {
        const left = `${(day / LAST_DAY) * 100}%`;
        const done = i === 0;
        // 자라는 선이 그 지점에 닿을 때 점이 돋는다
        const delay = { animationDelay: `${(day / LAST_DAY) * GROW_SECONDS}s` };
        return (
          <span key={day}>
            {done && (
              <span style={{ left }} className="absolute top-0 -translate-x-1/2">
                <span
                  style={{ animationDelay: `${SPROUT_DELAY}s` }}
                  className={`block origin-bottom group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-dot ${HIDE_UNTIL_SHOWN}`}
                >
                  <Sprout className="size-7" />
                </span>
              </span>
            )}
            <span
              style={{ left, ...delay }}
              className={`absolute top-[40px] flex size-6 -translate-x-1/2 items-center justify-center rounded-full border-2 text-[11px] font-bold group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-dot ${HIDE_UNTIL_SHOWN} ${
                done ? "border-leaf bg-leaf text-surface" : "border-leaf bg-surface"
              }`}
            >
              {done ? "✓" : ""}
            </span>
            <span
              style={{ left, ...delay }}
              className={`absolute top-[72px] -translate-x-1/2 text-caption font-semibold whitespace-nowrap text-ink group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-fade ${HIDE_UNTIL_SHOWN}`}
            >
              {day}일 뒤
            </span>
          </span>
        );
      })}
    </RevealOnView>
  );
}
