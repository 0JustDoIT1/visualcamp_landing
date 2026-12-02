import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import appHome from "@/assets/images/app-home.webp";
import appReading from "@/assets/images/app-reading.webp";
import appWeekly from "@/assets/images/app-weekly.webp";
import { GazeTrail } from "@/components/gaze/GazeTrail";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PLAY_STORE_URL } from "@/lib/links";

/** 천지문 기출 지문이 다루는 비문학 5개 분야 (STEP 01 칩). 지문 구성을 보여 주는 값이며, 분야별 분석 기능을 뜻하지 않는다. */
const PASSAGE_DOMAINS = ["인문", "사회", "과학", "기술", "예술"] as const;

type Step = {
  title: string;
  description: string;
  screen: { src: StaticImageData; alt: string };
  /** 설명 아래 칩 */
  chips: readonly string[];
  /** 폰 옆에 떠 있는 작은 카드 (캡처 속 정보를 크게 보여 준다) */
  float: ReactNode;
};

const STEPS: Step[] = [
  {
    title: "지문을 읽어요",
    description: "매일 새로 열리는 실제 수능·모의평가 기출 지문을 읽어요.",
    screen: { src: appHome, alt: "천지문 홈 화면: 오늘의 지문, 이번 주의 발자국" },
    chips: PASSAGE_DOMAINS,
    float: (
      <FloatCard label="오늘의 지문 1">
        <p className="mt-1 font-bold text-ink">말소리를 만드는 발음 기관과 조음 원리</p>
        <p className="mt-1 text-muted">인문 · 언어</p>
      </FloatCard>
    ),
  },
  {
    title: "멈춘 곳을 찾아요",
    description: "읽는 동안 시선을 따라가 되돌아간 문장을 찾아요.",
    screen: { src: appReading, alt: "천지문 읽기 코칭 화면: 시선 추적 중 표시와 지문" },
    chips: ["전면 카메라로 시선을 기록"],
    float: (
      <FloatCard label="다시 읽은 문장 (예시)">
        <p className="mt-1.5 leading-6 text-ink">
          이것은 인간의 <mark className="rounded bg-primary/25 px-0.5 text-ink">발음 기관이 특유의 구조</mark>와 운용
          방식을 가졌기 때문이다.
        </p>
      </FloatCard>
    ),
  },
  {
    title: "약한 유형부터 연습해요",
    description: "읽기 기록으로 이번 주 집중할 유형과 다음 지문을 골라 줘요.",
    screen: { src: appWeekly, alt: "천지문 이번 주 학습 방향 화면: 집중할 유형과 이번 주 퀘스트" },
    chips: ["이번 주 학습 방향", "주간 퀘스트"],
    float: (
      <FloatCard label="집중할 유형">
        <p className="mt-1 text-h3 font-bold text-ink">핵심 주장</p>
        <span className="mt-2 block h-1.5 rounded-full bg-border">
          <span className="block h-full w-1/3 rounded-full bg-accent" />
        </span>
      </FloatCard>
    ),
  },
];

/**
 * 작동 방식. Hero 카드가 짚은 문제("비문학 시간이 모자란 이유, 다시 읽는 데 있어요")에 대한 해결("읽고, 찾고, 다시 연습해요")을
 * 실제 앱 화면으로 보여 준다: 읽고 → 멈춘 곳을 찾고 → 약한 유형부터 연습한다.
 * 단계마다 연한 패널 위에 폰 화면이 패널 위아래로 살짝 걸치고, 글과 화면이 좌우로 번갈아 놓인다 (모바일은 글 → 화면).
 * 폰 옆에는 캡처 속 정보를 크게 보여 주는 작은 카드가 떠 있고, 글·폰·카드는 스크롤에 따라 떠오르며 나타난다(globals.css .reveal-*).
 * 이벤트 혜택(수능 지문·리포트·14일 다시 풀기)은 다음 Event 섹션이 맡는다. 카메라 안내 자세한 내용은 FAQ.
 */
export function How() {
  return (
    <section id="how" aria-labelledby="how-title" className="relative overflow-clip py-section">
      {/* 흰 바탕 장식(정적): 번진 빛 두 개를 아주 옅게. 넘친 빛은 overflow-clip으로 자른다
          (overflow-hidden은 섹션을 스크롤 영역으로 만들어 아래 스크롤 연동 등장 효과가 멈춘다) */}
      <div aria-hidden className="pointer-events-none absolute rounded-full blur-3xl top-24 -left-40 size-[34rem] bg-primary/5" />
      <div aria-hidden className="pointer-events-none absolute rounded-full blur-3xl -right-40 bottom-32 size-[30rem] bg-sprout/5" />
      <Container className="relative">
        <SectionHeading
          id="how-title"
          eyebrow="이용 방법"
          eyebrowStyle="chip"
          title="읽고, 찾고, 다시 연습해요."
          description="어디서 되돌아갔는지 알면, 무엇을 연습해야 할지도 보여요."
          align="center"
        />

        <ol className="relative mt-14 flex flex-col gap-16 md:mt-20 md:gap-24">
          <GazeTrail />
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
  // 단계마다 방향을 번갈아, 흰색 → 연보라로 은은하게 넘어가는 대각선 그라데이션 (준 듯 만 듯)
  const panel =
    index % 2 === 1 ? "bg-linear-to-br from-surface to-accent-soft/35" : "bg-linear-to-bl from-surface to-accent-soft/35";

  return (
    <div className={`grid items-center gap-8 rounded-panel px-6 pt-10 max-md:overflow-hidden md:grid-cols-2 md:gap-12 md:px-12 md:py-0 ${panel}`}>
      <div className={`reveal-up md:py-14 ${screenFirst ? "md:order-2" : ""}`}>
        <p className="text-caption font-bold tracking-[0.08em] text-accent-text">
          STEP {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-h2 text-ink">{step.title}</h3>
        <p className="mt-3 font-round text-body-lg text-muted">{step.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {step.chips.map((chip) => (
            <li
              key={chip}
              className="rounded-chip bg-surface px-3 py-1 text-caption font-medium text-accent-text shadow-[0_2px_8px_-4px_rgb(19_35_63/0.25)]"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>

      <div className={`relative z-[2] flex justify-center ${screenFirst ? "md:order-1" : ""}`}>
        <PhoneScreen screen={step.screen} float={step.float} floatSide={screenFirst ? "right" : "left"} />
      </div>
    </div>
  );
}

/**
 * 실제 앱 캡처를 폰 외곽선 안에 넣는다 (검정 외곽선 + 다이내믹 아일랜드 + 양옆 버튼, 사용자 제공 무료 일러스트 모양을 CSS로).
 * 768px+에서는 패널 위아래로 살짝 걸쳐 보이게(음수 여백), 모바일은 화면 윗부분만 보이고 아래는 패널 경계에서 잘린다.
 * 떠 있는 카드는 폰의 글 쪽 옆면에 걸쳐 놓인다 (1024px+만. 그보다 좁으면 글을 덮는다).
 */
function PhoneScreen({
  screen,
  float,
  floatSide,
}: {
  screen: Step["screen"];
  float: ReactNode;
  floatSide: "left" | "right";
}) {
  return (
    <div className="reveal-up relative w-56 max-md:-mb-10 md:-my-10 md:w-64">
      {/* 옆면 버튼 (왼쪽 셋, 오른쪽 하나) */}
      <span aria-hidden className="absolute top-20 -left-[5px] h-7 w-[5px] rounded-l-sm bg-ink" />
      <span aria-hidden className="absolute top-32 -left-[5px] h-12 w-[5px] rounded-l-sm bg-ink" />
      <span aria-hidden className="absolute top-48 -left-[5px] h-12 w-[5px] rounded-l-sm bg-ink" />
      <span aria-hidden className="absolute top-36 -right-[5px] h-16 w-[5px] rounded-r-sm bg-ink" />
      <div className="relative rounded-[2.5rem] border-[5px] border-ink bg-surface p-1.5 shadow-[0_28px_56px_-28px_rgb(19_35_63/0.5)]">
        {/* 화면: 위에 상태바 높이의 빈 줄을 둬 아일랜드가 앱 내용을 가리지 않게 (캡처는 상태바를 잘라 냄) */}
        <div className="overflow-hidden rounded-[1.9rem] bg-surface pt-7">
          <Image
            src={screen.src}
            alt={screen.alt}
            sizes="(min-width: 768px) 256px, 224px"
            className="block h-auto w-full max-md:h-[340px] max-md:object-cover max-md:object-top"
            placeholder="blur"
          />
        </div>
        {/* 다이내믹 아일랜드 */}
        <span aria-hidden className="absolute top-3.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
      </div>
      <div
        aria-hidden
        className={`reveal-pop absolute bottom-16 z-[3] hidden w-56 lg:block ${floatSide === "left" ? "-left-36" : "-right-36"}`}
      >
        {float}
      </div>
    </div>
  );
}

/** 폰 옆에 떠 있는 작은 정보 카드 */
function FloatCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-card bg-surface p-4 text-caption shadow-[0_18px_40px_-16px_rgb(19_35_63/0.4)]">
      <p className="font-medium text-accent-text">{label}</p>
      {children}
    </div>
  );
}
