import { GazeReplay } from "@/components/gaze/GazeReplay";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Leaves } from "@/components/ui/Leaves";
import { PLAY_STORE_URL } from "@/lib/links";

/**
 * 첫 화면. 왼쪽은 무엇인지(칩·제목)와 무엇을 하라는지(CTA), 오른쪽은 증거(지문 위 시선 흐름 카드 하나).
 * 제목이 두 줄에 들어가도록 2열은 1280px 이상에서만, 그 미만은 카피 → 카드 순으로 쌓는다.
 * 쌓일 때 768~1279px은 한쪽으로 쏠리지 않게 가운데 정렬, 모바일은 읽기 편하게 왼쪽 정렬.
 */
export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative scroll-mt-16 overflow-hidden py-section">
      <Leaves corner="top-right" />
      <Leaves corner="bottom-left" />

      <Container className="relative grid items-center gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:gap-12">
        <div className="md:text-center xl:text-left">
          <Chip>시선추적 기반 국어 비문학 학습 앱</Chip>
          <h1 id="hero-title" className="mt-6 text-display text-ink">
            올해 수능 비문학,
            <br />
            당신의 눈은 어디서 멈췄을까.
          </h1>
          <p className="mt-5 text-body-lg text-muted">읽은 정답만이 아니라, 지문을 읽는 흐름까지.</p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 md:justify-center xl:justify-start">
            <Button href="#apply">
              35일 다시 읽기 신청 <span aria-hidden>→</span>
            </Button>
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
