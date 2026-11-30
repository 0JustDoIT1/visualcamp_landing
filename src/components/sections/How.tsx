import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { HIDE_UNTIL_SHOWN } from "@/components/ui/RevealOnView";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS: { title: string; visual: ReactNode }[] = [
  { title: "지문을 읽어요", visual: <ReadVisual /> },
  { title: "시선이 되돌아간 문장을 찾아요", visual: <GazeVisual /> },
  { title: "그 문장을 다시 연습해요", visual: <PracticeVisual /> },
];

/**
 * 작동 방식. Problem의 "같은 문장을 다시 읽고 있던 것"에 대한 해결: 읽고 → 되돌아간 문장을 찾고 → 그 문장을 연습한다.
 * 3단계 "다시 연습"은 Features의 다시 물 주기, Event의 35일 다시 읽기로 이어진다.
 * 카드마다 앱 화면을 단순화한 그림(장식)을 두고, 단계 이름이 같은 정보를 글로 전달한다.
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
              className="relative rounded-card border border-border bg-surface p-5 shadow-[0_8px_24px_-18px_rgb(19_35_63/0.3)] md:p-6"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden className="rounded-chip bg-leaf-soft px-3 py-1 text-caption font-bold text-leaf-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-body-lg font-bold text-ink">{step.title}</h3>
              </div>
              <div aria-hidden className="mt-5 h-36 rounded-control border border-border bg-bg/60 p-4">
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

/** 지문 화면: 머리 + 줄 막대, 두 줄 강조 */
function ReadVisual() {
  const bars = [
    { w: "w-full", hl: false },
    { w: "w-11/12", hl: false },
    { w: "w-full", hl: true },
    { w: "w-3/4", hl: true },
    { w: "w-10/12", hl: false },
  ];
  return (
    <div className="flex h-full flex-col">
      <div className="flex justify-between text-[11px] text-muted">
        <span>비문학 읽기 | 과학</span>
        <span>1 / 3</span>
      </div>
      <div className="mt-2 border-t border-border pt-3">
        <div className="flex flex-col gap-2.5">
          {bars.map((bar, i) => (
            <span key={i} className={`h-2 rounded-full ${bar.hl ? "bg-primary/60" : "bg-border"} ${bar.w}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** 되돌아간 곳 화면: 한 줄을 읽어 나간 점들과, 끝에서 앞 낱말로 거슬러 올라간 화살표 (Problem 그림과 같은 표현) */
function GazeVisual() {
  return (
    <div className="relative h-full">
      <div className="flex flex-col gap-3 pt-1">
        {["w-full", "w-11/12", "w-full", "w-2/3", "w-5/6"].map((w, i) => (
          <span key={i} className={`h-2 rounded-full ${i === 2 ? "bg-primary/60" : "bg-border"} ${w}`} />
        ))}
      </div>
      {/* 셋째 줄(약 43%)을 읽다가 오른쪽 끝에서 가운데로 되돌아감 */}
      <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M170 36 C 150 6, 115 6, 104 30" className="fill-none stroke-leaf stroke-2" vectorEffect="non-scaling-stroke" />
        <path d="M98 26 L 104 36 L 110 26" className="fill-none stroke-leaf stroke-2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {["15%", "50%", "85%"].map((left) => (
        <span
          key={left}
          style={{ left, top: "43%" }}
          className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-leaf"
        />
      ))}
    </div>
  );
}

/** 다시 연습 화면: 되돌아갔던 문장 한 줄만 강조하고 다시 읽기 완료 표시 (01 지문 화면과 같은 틀) */
function PracticeVisual() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex justify-between text-[11px] text-muted">
        <span>다시 읽기 | 되돌아간 문장</span>
        <span>3일 뒤</span>
      </div>
      <div className="mt-2 flex flex-col gap-2.5 border-t border-border pt-3">
        <span className="h-2 w-full rounded-full bg-border/60" />
        <span className="flex items-center gap-2">
          <span className="h-2 flex-1 rounded-full bg-primary/60" />
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf text-[11px] font-bold text-surface">
            ✓
          </span>
        </span>
        <span className="h-2 w-10/12 rounded-full bg-border/60" />
        <span className="h-2 w-11/12 rounded-full bg-border/60" />
      </div>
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
