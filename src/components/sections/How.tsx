import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { HIDE_UNTIL_SHOWN } from "@/components/ui/RevealOnView";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PASSAGE_DOMAINS } from "@/lib/passage-domains";

const STEPS: { title: string; visual: ReactNode }[] = [
  { title: "지문을 읽어요", visual: <ReadVisual /> },
  { title: "시선 흐름을 기록해요", visual: <GazeVisual /> },
  { title: "내 읽기 흐름을 확인해요", visual: <ReportVisual /> },
];

/**
 * 작동 방식. Problem의 "어디서 되돌아갔는지 알면"에 대해 "어떻게 알려 주는지"를 세 단계로 보여 준다.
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
          title="읽기부터 리포트까지, 나의 흐름을 알아가요."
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

        <p className="mt-8 text-center text-body-lg text-ink">정답뿐 아니라, 읽는 과정까지 돌아봐요.</p>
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

/** 시선 기록 화면: 줄 막대 위로 지나간 경로와 멈춘 점 */
function GazeVisual() {
  return (
    <div className="relative h-full">
      <div className="flex flex-col gap-3 pt-1">
        {["w-full", "w-11/12", "w-2/3", "w-full", "w-5/6"].map((w, i) => (
          <span key={i} className={`h-2 rounded-full ${i === 2 || i === 3 ? "bg-primary/60" : "bg-border"} ${w}`} />
        ))}
      </div>
      <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M30 40 C 60 40, 70 62, 95 62 S 140 40, 175 40" className="fill-none stroke-leaf stroke-2" vectorEffect="non-scaling-stroke" />
      </svg>
      {[
        { left: "15%", top: "40%" },
        { left: "47.5%", top: "62%" },
        { left: "87.5%", top: "40%" },
      ].map((dot) => (
        <span
          key={dot.left}
          style={{ left: dot.left, top: dot.top }}
          className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-leaf"
        />
      ))}
    </div>
  );
}

/** 리포트 화면: 작은 도넛 + 막대 (장식) */
function ReportVisual() {
  const bars = ["w-3/5", "w-2/5", "w-1/2", "w-1/3", "w-2/5"];
  return (
    <div className="flex h-full items-center gap-4">
      <Donut segments={PASSAGE_DOMAINS.length} className="size-24 shrink-0" />
      <div className="flex flex-1 flex-col gap-2.5">
        {bars.map((w, i) => (
          <span key={i} className="h-2 rounded-full bg-border">
            <span className={`block h-full rounded-full bg-leaf/50 ${w}`} />
          </span>
        ))}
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
