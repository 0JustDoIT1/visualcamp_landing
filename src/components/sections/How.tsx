import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { HIDE_UNTIL_SHOWN } from "@/components/ui/RevealOnView";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS: { title: string; visual: ReactNode }[] = [
  { title: "지문을 읽어요", visual: <SentenceVisual mode="read" meta={["비문학 읽기 | 과학", "1 / 3"]} /> },
  { title: "시선이 되돌아간 문장을 찾아요", visual: <SentenceVisual mode="found" meta={["시선 기록", "되돌아감 1회"]} /> },
  { title: "그 문장을 다시 연습해요", visual: <SentenceVisual mode="practice" meta={["다시 읽기", "3일 뒤"]} /> },
];

/**
 * 작동 방식. Problem의 "같은 문장을 다시 읽고 있던 것"에 대한 해결: 읽고 → 되돌아간 문장을 찾고 → 그 문장을 연습한다.
 * 3단계 "다시 연습"은 Features의 다시 물 주기, Event의 35일 다시 읽기로 이어진다.
 * 카드마다 같은 세 문장을 두고 강조만 바꿔(읽기 → 되돌아간 문장 칠 → 그 문장만 다시) 흐름을 보여 준다.
 * 그림은 장식이라 숨기고, 단계 이름이 같은 정보를 글로 전달한다.
 * 카메라 안내는 흐름을 짧게 두려고 FAQ에만 둔다.
 */
export function How() {
  return (
    <section id="how" aria-labelledby="how-title" className="pb-section">
      <Container>
        <SectionHeading
          id="how-title"
          eyebrow="HOW IT WORKS"
          eyebrowStyle="line"
          title={
            <>
              다시 읽은 곳을 찾으면,
              <br className="md:hidden" /> 시간이 돌아와요.
            </>
          }
          description="어디서 되돌아갔는지 알면, 무엇을 연습해야 할지도 보여요."
          align="center"
        />

        <ol className="mt-12 grid gap-4 md:gap-6 lg:grid-cols-3 lg:gap-10">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="relative flex flex-col rounded-card border border-border bg-surface p-5 shadow-[0_8px_24px_-18px_rgb(19_35_63/0.3)] md:p-6"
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
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-1/2 -right-7 hidden -translate-y-1/2 text-h3 text-leaf lg:block"
                >
                  ›
                </span>
              )}
            </li>
          ))}
        </ol>

        <p className="mt-8 text-center text-body-lg text-ink">정답보다, 다시 읽은 곳이 먼저 보여요.</p>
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

/**
 * 조각마다 잎 초록 농도만 다른 도넛 (최대 6조각). Features에서도 쓴다.
 * stagger(초)를 주면 RevealOnView 안에서 조각이 그 간격으로 하나씩 나타난다.
 */
// 농도는 선 색 투명도로 준다 (opacity는 등장 애니메이션이 쓰므로 겹치지 않게)
const DONUT_SHADES = ["stroke-leaf/90", "stroke-leaf/60", "stroke-leaf/75", "stroke-leaf/45", "stroke-leaf/80", "stroke-leaf/55"];

export function Donut({
  segments,
  stagger,
  className = "",
}: {
  segments: number;
  stagger?: number;
  className?: string;
}) {
  // 한 조각 = 둘레 10 중 9 칠하고 1 비움
  const total = segments * 10;
  return (
    <svg viewBox="0 0 100 100" className={`-rotate-90 ${className}`}>
      {DONUT_SHADES.slice(0, segments).map((shade, i) => (
        <circle
          key={i}
          cx="50"
          cy="50"
          r="36"
          pathLength={total}
          strokeDasharray={`9 ${total - 9}`}
          strokeDashoffset={-i * 10}
          style={stagger === undefined ? undefined : { animationDelay: `${i * stagger}s` }}
          className={`fill-none stroke-[18] ${shade} ${
            stagger === undefined ? "" : `group-data-[reveal=shown]/reveal:motion-safe:animate-gaze-fade ${HIDE_UNTIL_SHOWN}`
          }`}
        />
      ))}
    </svg>
  );
}
