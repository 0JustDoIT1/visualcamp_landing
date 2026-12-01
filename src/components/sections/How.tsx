import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HIDE_UNTIL_SHOWN, RevealOnView } from "@/components/ui/RevealOnView";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sprout } from "@/components/ui/Sprout";
import { PLAY_STORE_URL } from "@/lib/links";
import { PASSAGE_DOMAINS } from "@/lib/passage-domains";

type Step = {
  title: string;
  visual: ReactNode;
  /** 이 단계를 받쳐 주는 앱 기능 (카드 아래 한 줄) */
  feature: { name: string; detail: ReactNode };
};

const STEPS: Step[] = [
  {
    title: "지문을 읽어요",
    visual: <SentenceVisual mode="read" meta={["비문학 읽기 | 과학", "1 / 3"]} />,
    feature: { name: "매일 3개 · 5개 분야 기출", detail: <DomainChips /> },
  },
  {
    title: "시선이 되돌아간 문장을 찾아요",
    visual: <SentenceVisual mode="found" meta={["시선 기록", "되돌아감 1회"]} />,
    feature: { name: "시선으로 자동 표시", detail: "멈칫하고 되돌아간 문장을 앱이 칠해 줘요." },
  },
  {
    title: "그 문장을 다시 연습해요",
    visual: <SentenceVisual mode="practice" meta={["다시 읽기", "3일 뒤"]} />,
    feature: { name: "다시 물 주기 · 3·14·35일 뒤", detail: <ReviewTimeline /> },
  },
];

/** 다시 물 주기 복습 간격 (일). 간격이 벌어지는 모습을 실제 비율로 그린다. */
const REVIEW_DAYS = [3, 14, 35] as const;
const LAST_DAY = REVIEW_DAYS[REVIEW_DAYS.length - 1];
/** 타임라인 재생 (초): 선이 자라는 시간(globals.css --animate-grow-x와 같게), 점이 채워진 뒤 새싹이 돋기까지 */
const GROW_SECONDS = 1.2;
const SPROUT_LAG = 0.2;
/** 물 줄 때마다 커지는 새싹 (3일 → 14일 → 35일) */
const SPROUT_SIZES = ["size-4", "size-5", "size-6"] as const;

/**
 * 작동 방식 + 기능. Hero 카드가 짚은 문제("비문학 시간이 모자란 이유, 다시 읽는 데 있어요")에 대한 해결: 읽고 → 되돌아간 문장을 찾고 → 그 문장을 연습한다.
 * 단계마다 받쳐 주는 앱 기능(매일 3지문·5개 분야, 시선 표시, 다시 물 주기)을 카드 아래에 붙여 한 섹션으로 보여 준다.
 * 3단계 다시 물 주기는 Event의 35일 다시 읽기로 이어진다.
 * 카드마다 같은 세 문장을 두고 강조만 바꿔(읽기 → 되돌아간 문장 칠 → 그 문장만 다시) 흐름을 보여 준다.
 * 그림은 장식이라 숨기고, 단계 이름이 같은 정보를 글로 전달한다.
 * 카메라 안내는 흐름을 짧게 두려고 FAQ에만 둔다.
 */
export function How() {
  return (
    <section id="how" aria-labelledby="how-title" className="pb-section">
      <Container>
        {/* 섹션 전체를 둥근 색 패널로 묶어 Hero(연두 띠)와 면으로 구분한다 */}
        <div className="rounded-panel bg-bg px-4 py-10 md:px-10 md:py-16 lg:px-8">
          <SectionHeading
            id="how-title"
            eyebrow="HOW IT WORKS"
            eyebrowStyle="chip"
            title={
              <>
                다시 읽은 곳을 찾으면,
                <br className="md:hidden" /> 시간이 돌아와요.
              </>
            }
            description="어디서 되돌아갔는지 알면, 무엇을 연습해야 할지도 보여요."
            align="center"
          />

          {/* 1024px+는 세 카드의 머리·문장 상자·기능 줄을 subgrid로 같은 높이에 맞춘다 (구분선이 한 줄로) */}
          <ol className="mt-12 grid gap-4 md:gap-6 lg:grid-cols-3 lg:grid-rows-[auto_1fr_auto] lg:gap-x-8 lg:gap-y-0">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="relative flex flex-col rounded-card border border-border bg-surface p-5 shadow-[0_8px_24px_-18px_rgb(19_35_63/0.3)] md:p-6 lg:row-span-3 lg:grid lg:grid-rows-subgrid"
              >
                <div className="flex items-center gap-3">
                  <span aria-hidden className="rounded-chip bg-leaf-soft px-3 py-1 text-caption font-bold text-leaf-text">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-body-lg font-bold text-ink">{step.title}</h3>
                </div>
                <div aria-hidden className="mt-5 flex-1 rounded-control border border-border bg-bg/60 p-4">
                  {step.visual}
                </div>
                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-body font-bold text-leaf-text">{step.feature.name}</p>
                  <div className="mt-2 text-caption text-muted">{step.feature.detail}</div>
                </div>
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 -right-6 hidden -translate-y-1/2 text-h3 text-leaf lg:block"
                  >
                    ›
                  </span>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-8 flex justify-center">
            <Button href={PLAY_STORE_URL} variant="link" target="_blank" rel="noopener noreferrer">
              나의 읽기 흐름, 천지문에서 보기 <span aria-hidden>↗</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** 카드 속 예시 문장 (과학 지문을 단순화한 세 문장). 둘째 단계에서 첫 문장으로 되돌아간다. */
const SENTENCES = [
  "프리즘을 통과한 빛은 파장에 따라 굴절하는 정도가 다르다.",
  "이때 파장이 짧은 빛일수록 진행 방향이 더 크게 달라진다.",
  "따라서 흰빛은 여러 색의 빛으로 나뉘어 관찰된다.",
] as const;
const REREAD = 0;

type SentenceMode = "read" | "found" | "practice";

/**
 * 단계별 문장 카드. 같은 세 문장을 두고 강조만 바꿔 흐름을 보여 준다.
 * read: 그대로 읽음 / found: 되돌아간 문장에 칠 + 점 / practice: 그 문장만 남기고 다시 읽기 완료
 */
function SentenceVisual({ mode, meta }: { mode: SentenceMode; meta: [string, string] }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex justify-between text-[11px] text-muted">
        <span>{meta[0]}</span>
        <span>{meta[1]}</span>
      </div>
      <ul className="mt-2 flex flex-col gap-1.5 border-t border-border pt-3 text-[13px] leading-6 font-medium">
        {SENTENCES.map((sentence, i) => {
          const isReread = i === REREAD;
          if (mode === "found" && isReread) {
            return (
              <li key={sentence} className="text-ink">
                {/* 줄이 바뀌어도 칠이 줄마다 이어지게 */}
                <span className="rounded-md bg-primary/50 px-1.5 py-0.5 [box-decoration-break:clone]">{sentence}</span>
                <span className="ml-1.5 inline-block size-2.5 rounded-full bg-leaf align-middle" />
              </li>
            );
          }
          if (mode === "practice") {
            return isReread ? (
              <li key={sentence} className="flex items-start gap-2 text-ink">
                <span className="rounded-md bg-primary/50 px-1.5 py-0.5 [box-decoration-break:clone]">{sentence}</span>
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf text-[11px] font-bold text-surface">
                  ✓
                </span>
              </li>
            ) : (
              <li key={sentence} className="px-1.5 text-muted">
                {sentence}
              </li>
            );
          }
          return (
            <li key={sentence} className="px-1.5 text-ink">
              {sentence}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** 5개 분야 칩 (지문 구성. 분야별 분석 기능을 뜻하지 않는다) */
function DomainChips() {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {PASSAGE_DOMAINS.map((domain) => (
        <li key={domain} className="rounded-chip bg-leaf-soft px-2.5 py-0.5 text-[12px] font-semibold text-leaf-text">
          {domain}
        </li>
      ))}
    </ul>
  );
}

/**
 * 다시 물 주기: 틀린 날부터 35일까지 복습 시점을 실제 비율대로, 세 번 모두 채워진 완주 모습 (장식, 같은 정보는 위 글에 있음).
 * 화면에 들어오면 한 번: 선이 35일 쪽으로 자라며 지나는 시점마다 ✓가 채워지고, 물 줄 때마다 새싹이 더 크게 돋는다.
 */
function ReviewTimeline() {
  return (
    <div aria-hidden>
      <RevealOnView className="relative mx-6 h-[72px]">
        <span
          className={`absolute top-[37px] left-0 h-0.5 w-full origin-left bg-leaf/40 group-data-[reveal=shown]/reveal:motion-safe:animate-grow-x ${HIDE_UNTIL_SHOWN}`}
        />
        {REVIEW_DAYS.map((day, i) => {
          const left = `${(day / LAST_DAY) * 100}%`;
          // 자라는 선이 그 지점에 닿을 때 점이 채워진다
          const dotDelay = (day / LAST_DAY) * GROW_SECONDS;
          const delay = { animationDelay: `${dotDelay}s` };
          return (
            <span key={day}>
              {/* 새싹 밑동이 점 바로 위(28px)에 오게 아래 기준으로 세운다 */}
              <span style={{ left }} className="absolute top-[28px] -translate-x-1/2 -translate-y-full">
                <span
                  style={{ animationDelay: `${dotDelay + SPROUT_LAG}s` }}
                  className={`block origin-bottom group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-dot ${HIDE_UNTIL_SHOWN}`}
                >
                  <Sprout className={SPROUT_SIZES[i]} />
                </span>
              </span>
              <span
                style={{ left, ...delay }}
                className={`absolute top-[28px] flex size-5 -translate-x-1/2 items-center justify-center rounded-full bg-leaf text-[10px] font-bold text-surface group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-dot ${HIDE_UNTIL_SHOWN}`}
              >
                ✓
              </span>
              <span
                style={{ left, ...delay }}
                className={`absolute top-[54px] -translate-x-1/2 text-[12px] font-semibold whitespace-nowrap text-ink group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-fade ${HIDE_UNTIL_SHOWN}`}
              >
                {day}일 뒤
              </span>
            </span>
          );
        })}
      </RevealOnView>
    </div>
  );
}
