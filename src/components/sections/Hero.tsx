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
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden py-section">
      {/* 연두 띠: 섹션 아래 일부를 남겨 지문 카드가 띠 경계에 걸쳐 흰 바탕으로 이어지게 한다 */}
      <div aria-hidden className="absolute inset-x-0 top-0 bottom-32 bg-leaf-soft/70 xl:bottom-40">
        <Leaves corner="top-right" />
      </div>

      <Container className="relative grid items-center gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:gap-12">
        <div className="md:text-center xl:text-left">
          <Chip tone="outline">시선추적 기반 국어 비문학 학습 앱</Chip>
          <h1 id="hero-title" className="mt-6 text-display text-ink">
            올해 수능 비문학,
            <br />
            당신의 눈은 어디서 멈췄을까.
          </h1>
          <p className="mt-5 text-body-lg text-muted">맞힌 정답만이 아니라, 지문을 읽는 흐름까지.</p>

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

        {/* 카드가 아래로 내려가는 1280px 미만에서는 폭 상한을 둬 지문이 지나치게 커지지 않게 */}
        <div className="w-full max-w-xl min-w-0 md:mx-auto xl:mx-0 xl:max-w-none">
          <GazeReplay />
        </div>
      </Container>
    </section>
  );
}
