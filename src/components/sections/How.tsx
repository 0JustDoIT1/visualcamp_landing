import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import appHome from "@/assets/app/app-home.webp";
import appReading from "@/assets/app/app-reading.webp";
import appWeekly from "@/assets/app/app-weekly.webp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PLAY_STORE_URL } from "@/lib/links";
import { PASSAGE_DOMAINS } from "@/lib/passage-domains";

type Step = {
  title: string;
  description: string;
  screen: { src: StaticImageData; alt: string };
  /** 화면 옆에 띄우는 말풍선 (선택) */
  callout?: string;
  /** 설명 아래 칩 */
  chips: readonly string[];
};

const STEPS: Step[] = [
  {
    title: "지문을 읽어요",
    description: "오늘의 지문이 매일 새로 열려요. 실제 수능·모의평가 기출로 읽어요.",
    screen: { src: appHome, alt: "천지문 홈 화면: 오늘의 지문, 이번 주의 발자국" },
    chips: PASSAGE_DOMAINS,
  },
  {
    title: "멈춘 곳을 찾아요",
    description: "읽는 동안 시선을 따라가며, 멈칫하고 되돌아간 문장을 찾아요.",
    screen: { src: appReading, alt: "천지문 읽기 코칭 화면: 시선 추적 중 표시와 지문" },
    callout: "눈이 멈춘 곳",
    chips: ["전면 카메라로 시선만 기록"],
  },
  {
    title: "약한 유형부터 연습해요",
    description: "읽기 기록으로 이번 주 집중할 유형과 다음 지문을 골라 줘요.",
    screen: { src: appWeekly, alt: "천지문 이번 주 학습 방향 화면: 집중할 유형과 이번 주 퀘스트" },
    chips: ["이번 주 학습 방향", "주간 퀘스트"],
  },
];

/**
 * 작동 방식. Hero 카드가 짚은 문제("비문학 시간이 모자란 이유, 다시 읽는 데 있어요")에 대한 해결을
 * 실제 앱 화면으로 보여 준다: 읽고 → 멈춘 곳을 찾고 → 약한 유형부터 연습한다.
 * 단계마다 연한 패널 위에 폰 화면이 패널 위아래로 살짝 걸치고, 글과 화면이 좌우로 번갈아 놓인다 (모바일은 글 → 화면).
 * 이벤트 혜택(수능 지문·리포트·35일 다시 읽기)은 다음 Event 섹션이 맡는다. 카메라 안내 자세한 내용은 FAQ.
 */
export function How() {
  return (
    <section id="how" aria-labelledby="how-title" className="py-section">
      <Container>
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

        <ol className="mt-14 flex flex-col gap-16 md:mt-20 md:gap-24">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <StepRow step={step} index={index} />
            </li>
          ))}
        </ol>

        <div className="mt-14 flex justify-center">
          <Button href={PLAY_STORE_URL} variant="link" target="_blank" rel="noopener noreferrer">
            나의 읽기 흐름, 천지문에서 보기 <span aria-hidden>↗</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** 한 단계: 연한 패널 + 글 + 폰 화면. 짝수 단계는 화면을 왼쪽에 둔다. */
function StepRow({ step, index }: { step: Step; index: number }) {
  const screenFirst = index % 2 === 1;
  // 패널 색을 단계마다 번갈아 (오프화이트 / 연두)
  const panel = index % 2 === 1 ? "bg-leaf-soft/50" : "bg-bg";

  return (
    <div className={`grid items-center gap-8 rounded-panel px-6 pt-10 max-md:overflow-hidden md:grid-cols-2 md:gap-12 md:px-12 md:py-0 ${panel}`}>
      <div className={`md:py-14 ${screenFirst ? "md:order-2" : ""}`}>
        <p className="text-caption font-bold tracking-[0.08em] text-leaf-text">
          STEP {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-h2 text-ink">{step.title}</h3>
        <p className="mt-3 text-body-lg text-muted">{step.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {step.chips.map((chip) => (
            <li
              key={chip}
              className="rounded-chip bg-surface px-3 py-1 text-caption font-semibold text-leaf-text shadow-[0_2px_8px_-4px_rgb(19_35_63/0.25)]"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>

      <div className={`flex justify-center ${screenFirst ? "md:order-1" : ""}`}>
        <PhoneScreen screen={step.screen} callout={step.callout} />
      </div>
    </div>
  );
}

/**
 * 실제 앱 캡처를 폰 테두리에 넣는다. 768px+에서는 패널 위아래로 살짝 걸쳐 보이게(음수 여백),
 * 모바일은 화면 윗부분만 보이고 아래는 패널 경계에서 잘린다.
 */
function PhoneScreen({ screen, callout }: { screen: Step["screen"]; callout?: ReactNode }) {
  return (
    <div className="relative w-56 max-md:-mb-10 md:-my-10 md:w-64">
      <div className="overflow-hidden rounded-[2.25rem] border-[7px] border-navy bg-navy shadow-[0_28px_56px_-28px_rgb(19_35_63/0.55)]">
        <Image
          src={screen.src}
          alt={screen.alt}
          sizes="(min-width: 768px) 256px, 224px"
          className="block h-auto w-full rounded-[1.75rem] max-md:h-[360px] max-md:object-cover max-md:object-top"
          placeholder="blur"
        />
      </div>
      {callout && (
        <span
          aria-hidden
          className="absolute top-[46%] -left-6 rounded-chip bg-leaf-text px-3 py-1.5 text-caption font-bold whitespace-nowrap text-surface shadow-[0_8px_20px_-8px_rgb(19_35_63/0.45)] md:-left-12"
        >
          {callout}
        </span>
      )}
    </div>
  );
}
