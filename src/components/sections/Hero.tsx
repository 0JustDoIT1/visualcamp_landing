import { GazePath, PASSAGE_SOURCE } from "@/components/gaze/GazePath";
import { ReportCard, TodayCard } from "@/components/gaze/LearningCards";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Leaves } from "@/components/ui/Leaves";
import { Sprout } from "@/components/ui/Sprout";
import { PLAY_STORE_URL } from "@/lib/links";

const HIGHLIGHTS = ["하루 3개 지문", "읽기 흐름 분석", "나만의 리포트"] as const;

/**
 * 첫 화면. 왼쪽은 무엇인지(칩·제목)와 무엇을 하라는지(CTA), 오른쪽은 증거(지문 위 시선 흐름 + 앱 화면 카드).
 * 지문 카드는 오른쪽 칸 폭을 다 쓰고(글자 크기 유지), 학습·리포트 카드는 그 아래 두 칸.
 * 제목이 두 줄에 들어가도록 2열은 1280px 이상에서만, 그 미만은 카피 → 그림 순으로 쌓는다.
 */
export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative scroll-mt-16 overflow-hidden py-section">
      <Leaves corner="top-right" />
      <Leaves corner="bottom-left" />

      <Container className="relative grid items-center gap-12 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-10">
        <div>
          <Chip>시선추적 기반 국어 비문학 학습 앱</Chip>
          <h1 id="hero-title" className="mt-6 text-display text-ink">
            올해 수능 비문학,
            <br />
            당신의 눈은 어디서 멈췄을까.
          </h1>
          <p className="mt-5 text-body-lg text-muted">읽은 정답만이 아니라, 지문을 읽는 흐름까지.</p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button href="#event">35일 다시 읽기 신청</Button>
            <Button href={PLAY_STORE_URL} variant="link" target="_blank" rel="noopener noreferrer">
              앱 살펴보기 <span aria-hidden>↗</span>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-muted">
            <li aria-hidden>
              <Sprout className="size-5" />
            </li>
            {HIGHLIGHTS.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                {index > 0 && <span aria-hidden>·</span>}
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <figure>
            <GazePath />
            <figcaption className="mt-2 text-[12px] text-muted">지문 출처: {PASSAGE_SOURCE}</figcaption>
          </figure>
          <div className="grid gap-4 sm:grid-cols-2">
            <TodayCard />
            <ReportCard />
          </div>
        </div>
      </Container>
    </section>
  );
}
