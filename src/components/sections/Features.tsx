import type { ReactNode } from "react";
import { Donut } from "@/components/sections/How";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HIDE_UNTIL_SHOWN, RevealOnView } from "@/components/ui/RevealOnView";
import { Sprout, SproutDivider } from "@/components/ui/Sprout";
import { PLAY_STORE_URL } from "@/lib/links";
import { PASSAGE_DOMAINS } from "@/lib/passage-domains";

/** 다시 물 주기 복습 간격 (일). 간격이 벌어지는 모습을 실제 비율로 그린다. */
const REVIEW_DAYS = [3, 14, 35] as const;
const LAST_DAY = REVIEW_DAYS[REVIEW_DAYS.length - 1];

/**
 * 카드 그림 재생 (초). 세 카드 모두 화면에 들어오면 한 번, 1.5초 안쪽.
 * GROW_SECONDS는 globals.css --animate-grow-x 길이와 같게 둔다.
 */
const CHECK_STAGGER = 0.25;
const DOMAIN_STAGGER = 0.18;
const GROW_SECONDS = 1.2;
/** 점이 채워진 뒤 새싹이 돋기까지 */
const SPROUT_LAG = 0.2;
/** 물 줄 때마다 커지는 새싹 (3일 → 14일 → 35일) */
const SPROUT_SIZES = ["size-5", "size-6", "size-8"] as const;
const CHECKED_DAYS = 3;

const FEATURES: { title: string; description: string; visual: ReactNode }[] = [
  { title: "매일 3개 지문", description: "꾸준한 비문학 읽기 루틴", visual: <WeekVisual /> },
  { title: "5개 분야 기출 지문", description: PASSAGE_DOMAINS.join(" · "), visual: <DomainsVisual /> },
  {
    title: "다시 물 주기",
    description: "틀린 문항의 근거를 3·14·35일 뒤 다시 확인",
    visual: <ReviewVisual />,
  },
];

/**
 * 기능. 무엇을 어떻게 읽게 되는지 보여 준다.
 * 카드 세 개가 "매일 읽기 → 여러 분야의 실제 기출 → 잊기 전에 다시"라는 하나의 루틴으로 이어지고,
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
          {/* 신청(주 CTA)과 겨루지 않게 보조 링크로 */}
          <Button href={PLAY_STORE_URL} variant="link" target="_blank" rel="noopener noreferrer">
            나의 읽기 흐름, 천지문에서 보기 <span aria-hidden>↗</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** 요일 체크: 월·화·수 완료 (장식 예시). 화면에 들어오면 월 → 화 → 수 차례로 채워진다. */
function WeekVisual() {
  const days = ["월", "화", "수", "목", "금", "토", "일"];
  return (
    <RevealOnView className="grid w-full grid-cols-7 gap-1 rounded-control border border-border bg-bg/60 px-3 py-4 text-center">
      {days.map((day, i) => (
        <div key={day} className="flex flex-col items-center gap-2">
          <span className="text-caption text-muted">{day}</span>
          {/* 빈 칸을 깔고 그 위에 체크가 돋는다 (재생 전에도 자리는 그대로) */}
          <span className="relative size-7 rounded-full border-2 border-border bg-surface">
            {i < CHECKED_DAYS && (
              <span
                style={{ animationDelay: `${i * CHECK_STAGGER}s` }}
                className={`absolute -inset-0.5 flex items-center justify-center rounded-full bg-leaf text-[13px] font-bold text-surface group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-dot ${HIDE_UNTIL_SHOWN}`}
              >
                ✓
              </span>
            )}
          </span>
        </div>
      ))}
    </RevealOnView>
  );
}

/** 5분야 도넛 + 양옆 이름 (왼쪽 3, 오른쪽 2). 화면에 들어오면 조각과 이름이 분야 순서대로 하나씩 나타난다. */
function DomainsVisual() {
  const label = (name: string, index: number) => (
    <li
      key={name}
      style={{ animationDelay: `${index * DOMAIN_STAGGER}s` }}
      className={`group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-fade ${HIDE_UNTIL_SHOWN}`}
    >
      {name}
    </li>
  );
  return (
    <RevealOnView className="flex w-full items-center justify-between gap-2 text-caption text-muted">
      <ul className="flex flex-col gap-5 text-right">{PASSAGE_DOMAINS.slice(0, 3).map((name, i) => label(name, i))}</ul>
      <Donut segments={PASSAGE_DOMAINS.length} stagger={DOMAIN_STAGGER} className="size-28 shrink-0" />
      <ul className="flex flex-col gap-5">{PASSAGE_DOMAINS.slice(3).map((name, i) => label(name, i + 3))}</ul>
    </RevealOnView>
  );
}

/**
 * 선의 시작(틀린 날)부터 35일까지, 복습 시점을 실제 비율대로. 세 번 모두 채워진 완주 모습.
 * 3일 지점이 시작과 가까워 시작점 표시는 두지 않는다 (글자 겹침 방지, 시안과 같음).
 * 화면에 들어오면 한 번: 선이 35일 쪽으로 자라며 지나는 복습 시점마다 ✓가 채워지고, 물 줄 때마다 새싹이 더 크게 돋는다.
 */
function ReviewVisual() {
  return (
    <RevealOnView className="relative mx-6 h-24 flex-1">
      <span
        className={`absolute top-[50px] left-0 h-0.5 w-full origin-left bg-leaf/40 group-data-[reveal=shown]/reveal:motion-safe:animate-grow-x ${HIDE_UNTIL_SHOWN}`}
      />
      {REVIEW_DAYS.map((day, i) => {
        const left = `${(day / LAST_DAY) * 100}%`;
        // 자라는 선이 그 지점에 닿을 때 점이 채워진다
        const dotDelay = (day / LAST_DAY) * GROW_SECONDS;
        const delay = { animationDelay: `${dotDelay}s` };
        return (
          <span key={day}>
            {/* 새싹 밑동이 점 바로 위(40px)에 오게 아래 기준으로 세운다 */}
            <span style={{ left }} className="absolute top-[40px] -translate-x-1/2 -translate-y-full">
              <span
                style={{ animationDelay: `${dotDelay + SPROUT_LAG}s` }}
                className={`block origin-bottom group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-dot ${HIDE_UNTIL_SHOWN}`}
              >
                <Sprout className={SPROUT_SIZES[i]} />
              </span>
            </span>
            <span
              style={{ left, ...delay }}
              className={`absolute top-[40px] flex size-6 -translate-x-1/2 items-center justify-center rounded-full border-2 border-leaf bg-leaf text-[11px] font-bold text-surface group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-dot ${HIDE_UNTIL_SHOWN}`}
            >
              ✓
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
