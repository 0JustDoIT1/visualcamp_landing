import { GazeReplay } from "@/components/gaze/GazeReplay";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Leaves } from "@/components/ui/Leaves";
import { findEvent } from "@/lib/events/events";
import { formatMonthDay, lastOpenDay } from "@/lib/events/format";
import { PLAY_STORE_URL } from "@/lib/links";

const EVENT_ID = "csat-2027-gaze-report";

/**
 * 첫 화면. 왼쪽은 무엇인지(칩·제목·한 줄 요약), 무엇을 하라는지(CTA + 무료·마감), 오른쪽은 증거(지문 위 시선 흐름 카드 하나).
 * 제목이 두 줄에 들어가도록 2열은 1280px 이상에서만, 그 미만은 카피 → 카드 순으로 쌓는다.
 * 쌓일 때 768~1279px은 한쪽으로 쏠리지 않게 가운데 정렬, 모바일은 읽기 편하게 왼쪽 정렬.
 */
export function Hero() {
  const event = findEvent(EVENT_ID);
  const lastDay = event ? formatMonthDay(lastOpenDay(event)) : null;

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-accent-soft/70 py-16 md:py-24 xl:py-28"
    >
      {/* 연보라 띠가 Hero 전체를 덮고, 카드까지 띠 안에 둔다. 위아래 여백을 넉넉히 둬 첫 화면을 Hero가 채운다. */}
      {/* 배경 장식(정적): 번진 색 빛 두 개로 깊이감, 아주 옅은 공책 줄무늬로 "읽기·공부" 분위기. 위에서 아래로 흐려진다. */}
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 size-[30rem] rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-40 size-[28rem] rounded-full bg-sprout/8 blur-3xl" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_39px,var(--color-accent)_39px,var(--color-accent)_40px)] opacity-[0.07] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <Leaves corner="top-right" />

      <Container className="relative grid items-center gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] xl:gap-16">
        <div className="md:text-center xl:text-left">
          <Chip tone="outline">시선추적 기반 국어 비문학 학습 앱</Chip>
          <h1 id="hero-title" className="mt-6 text-display text-ink">
            올해 수능 비문학,
            <br />
            당신의 눈은 어디서 멈췄을까.
          </h1>
          <p className="mt-5 font-round text-body-lg text-muted">맞힌 정답만이 아니라, 지문을 읽는 흐름까지.</p>

          {/* 무료·마감은 신청 버튼 바로 아래에 붙여 둔다. 버튼 높이가 같아(48px) 위쪽 맞춤으로 옆 링크와 줄이 맞는다. */}
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:gap-6 md:justify-center xl:justify-start">
            <div className="flex flex-col items-start gap-2 md:items-center xl:items-start">
              <Button href="#apply">
                수능 비문학 다시 읽기 신청 <span aria-hidden>→</span>
              </Button>
              {lastDay && <p className="text-caption text-muted">무료 · {lastDay}까지 신청</p>}
            </div>
            <Button href={PLAY_STORE_URL} variant="link" target="_blank" rel="noopener noreferrer">
              앱 살펴보기 <span aria-hidden>↗</span>
            </Button>
          </div>
        </div>

        {/* 지문은 배경 역할이라 카드 폭을 줄여 글자가 과하게 커지지 않게 (2열에서도 30rem 상한, 오른쪽 정렬) */}
        <div className="w-full max-w-lg min-w-0 md:mx-auto xl:mx-0 xl:max-w-[30rem] xl:justify-self-end">
          <GazeReplay />
        </div>
      </Container>
    </section>
  );
}
