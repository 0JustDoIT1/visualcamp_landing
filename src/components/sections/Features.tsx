import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WEAK_TYPE_LABELS, WEAK_TYPES, type WeakType } from "@/lib/applications/schema";

/** 다시 물 주기 복습 간격 (일) */
const REVIEW_DAYS = [3, 14, 35] as const;
const LAST_DAY = REVIEW_DAYS[REVIEW_DAYS.length - 1];

/** 6유형 그림에서 강조할 예시 유형 (실제 데이터 아님) */
const EXAMPLE_WEAK_TYPES: readonly WeakType[] = ["INFERENCE", "APPLICATION"];

const FEATURES: { title: string; description: string; visual: ReactNode }[] = [
  {
    title: "하루 3지문",
    description: "부담 없는 분량으로 매일 읽습니다. 지문마다 시선이 함께 기록됩니다.",
    visual: <DailyPassagesVisual />,
  },
  {
    title: "6개 유형 약점 분석",
    description: "틀린 문제보다 먼저, 오래 머물고 되돌아간 유형을 짚어 줍니다.",
    visual: <WeakTypesVisual />,
  },
  {
    title: "다시 물 주기",
    description: "틀린 문항을 3일, 14일, 35일 뒤에 다시 풀어 기억을 단단하게 만듭니다.",
    visual: <ReviewIntervalVisual />,
  },
];

/**
 * 기능. 찾은 약점을 무엇으로 나아지게 하는지 보여 준다.
 * 카드 세 개가 "읽기 → 약점 확인 → 잊기 전에 다시"라는 하나의 루틴으로 이어지고,
 * 다시 물 주기는 다음 Event 섹션의 STEP 2와 같은 기능이다.
 */
export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16 border-t border-border py-section">
      <Container>
        <SectionHeading
          id="features-title"
          eyebrow="천지문으로 공부하면"
          title="읽고, 막힌 곳을 알고, 잊기 전에 다시"
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {FEATURES.map((feature, index) => (
            <li
              key={feature.title}
              className={`flex flex-col rounded-card border border-border bg-surface p-6 md:p-8 ${
                index === FEATURES.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* 그림은 장식. 같은 정보가 설명 문장에 있다. */}
              <div aria-hidden className="flex h-28 items-center rounded-control bg-bg px-4">
                {feature.visual}
              </div>
              <h3 className="mt-6 text-h3 text-ink">{feature.title}</h3>
              <p className="mt-3 text-body text-muted">{feature.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** 짧은 지문 3개를 줄 막대로 */
function DailyPassagesVisual() {
  const lineWidths = ["w-full", "w-5/6", "w-2/3"];
  return (
    <div className="grid w-full grid-cols-3 gap-3">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex flex-col gap-1.5 rounded-md border border-border bg-surface p-2.5">
          {lineWidths.map((width) => (
            <span key={width} className={`h-1.5 rounded-full bg-border ${width}`} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** 6유형 칩 중 예시 2개를 강조 */
function WeakTypesVisual() {
  return (
    <div className="relative w-full">
      <span className="absolute -top-5 right-0 text-[11px] text-muted">예시</span>
      <div className="flex flex-wrap gap-1.5">
        {WEAK_TYPES.map((type) => {
          const highlighted = EXAMPLE_WEAK_TYPES.includes(type);
          return (
            <span
              key={type}
              className={`rounded-chip px-2.5 py-1 text-[12px] font-medium ${
                highlighted ? "bg-accent text-accent-ink" : "border border-border bg-surface text-muted"
              }`}
            >
              {WEAK_TYPE_LABELS[type]}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * 0일(틀린 날)부터 35일까지, 복습 시점을 실제 비율대로 배치.
 * 3일 점이 시작점과 가까워 글자가 겹치지 않도록 "틀린 날"은 선 위, 복습일은 선 아래에 쓴다.
 * 양 끝 글자가 상자 밖으로 나가지 않게 좌우 여백(mx-6)을 두고 남은 폭(flex-1)을 쓴다.
 */
function ReviewIntervalVisual() {
  return (
    <div className="relative mx-6 h-14 flex-1">
      <span className="absolute top-0 left-0 -translate-x-1/2 text-[11px] whitespace-nowrap text-muted">틀린 날</span>
      <span className="absolute top-[25px] left-0 h-0.5 w-full bg-border" />
      <span className="absolute top-[19px] left-0 size-3.5 -translate-x-1/2 rounded-full border-2 border-muted bg-surface" />
      {REVIEW_DAYS.map((day) => {
        const left = `${(day / LAST_DAY) * 100}%`;
        return (
          <span key={day}>
            <span style={{ left }} className="absolute top-[19px] size-3.5 -translate-x-1/2 rounded-full bg-accent" />
            <span
              style={{ left }}
              className="absolute top-[37px] -translate-x-1/2 text-[11px] font-semibold whitespace-nowrap text-accent"
            >
              {day}일
            </span>
          </span>
        );
      })}
    </div>
  );
}
