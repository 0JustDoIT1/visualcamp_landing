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
  description: string;
  icon: ReactNode;
  /** 이 단계를 받쳐 주는 앱 기능 (카드 아래) */
  feature: ReactNode;
};

const STEPS: Step[] = [
  {
    title: "지문을 읽어요",
    description: "매일 3개, 실제 수능·모의평가 기출로 읽어요.",
    icon: <BookIcon />,
    feature: <DomainChips />,
  },
  {
    title: "멈춘 곳을 찾아요",
    description: "시선이 되돌아간 문장을 앱이 칠해 줘요.",
    icon: <EyeReturnIcon />,
    feature: (
      <span className="inline-flex rounded-chip bg-leaf-soft px-3 py-1 text-[12px] font-semibold text-leaf-text">
        전면 카메라로 시선만 기록
      </span>
    ),
  },
  {
    title: "다시 연습해요",
    description: "그 문장을 3·14·35일 뒤에 다시 읽어요.",
    icon: <SproutCheckIcon />,
    feature: <ReviewTimeline />,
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
 * 카드는 아이콘 + 짧은 제목 + 한 줄 설명으로 간결하게, 받쳐 주는 기능(5개 분야, 시선만 기록, 다시 물 주기)은 카드 아래에.
 * 3단계 다시 물 주기는 Event의 35일 다시 읽기로 이어진다.
 * 카메라 안내는 흐름을 짧게 두려고 FAQ에만 둔다.
 */
export function How() {
  return (
    <section id="how" aria-labelledby="how-title" className="py-section">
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

          {/* 1024px+는 세 카드의 본문·기능 줄을 subgrid로 같은 높이에 맞춘다 (구분선이 한 줄로) */}
          <ol className="mt-12 grid gap-4 md:gap-6 lg:grid-cols-3 lg:grid-rows-[1fr_auto] lg:gap-x-8 lg:gap-y-0">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="relative flex flex-col rounded-card bg-surface p-6 shadow-[0_8px_24px_-18px_rgb(19_35_63/0.3)] md:p-7 lg:row-span-2 lg:grid lg:grid-rows-subgrid"
              >
                <div>
                  <span
                    aria-hidden
                    className="flex size-14 items-center justify-center rounded-full bg-leaf-soft text-leaf-text"
                  >
                    {step.icon}
                  </span>
                  <p className="mt-5 text-caption font-bold tracking-[0.08em] text-leaf-text">
                    STEP {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-h3 font-extrabold text-ink">{step.title}</h3>
                  <p className="mt-2 text-body text-muted">{step.description}</p>
                </div>
                <div className="mt-6 border-t border-border pt-5">{step.feature}</div>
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

/** 책 (지문 읽기) */
function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-7 fill-none stroke-current" strokeWidth={1.8} strokeLinejoin="round">
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}

/** 눈 + 되돌아가는 화살표 (멈춘 곳 찾기) */
function EyeReturnIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-7 fill-none stroke-current" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 14c2.2-3.6 5.4-5.5 9.5-5.5s7.3 1.9 9.5 5.5c-2.2 3.6-5.4 5.5-9.5 5.5S4.7 17.6 2.5 14Z" />
      <circle cx="12" cy="14" r="2.5" />
      <path d="M17 6.5c-1.6-2.4-4.6-3.3-7.2-2.1M9.8 4.4 11 2.3M9.8 4.4l2.4.6" />
    </svg>
  );
}

/** 새싹 + 체크 (다시 연습) */
function SproutCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-7 fill-none stroke-current" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21v-7" />
      <path d="M12 14c0-3.6-2.8-5.6-6.5-5.2.3 3.6 2.9 5.6 6.5 5.2Z" />
      <path d="M12 12.5c0-3.8 2.6-6 6.5-5.7 0 3.8-2.7 6-6.5 5.7Z" />
      <path d="m15.5 19 1.8 1.8 3.4-3.6" />
    </svg>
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
