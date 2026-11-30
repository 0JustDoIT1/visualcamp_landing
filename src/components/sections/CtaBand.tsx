import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Sprout } from "@/components/ui/Sprout";

/**
 * 페이지 끝의 마지막 신청 권유. FAQ까지 읽고 망설임이 풀린 사람에게 바로 행동 경로를 준다.
 * 네이비 띠 위에 라임 CTA (페이지에서 가장 강한 대비).
 */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-navy">
      {/* 아래쪽 언덕 장식 */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full md:h-16"
      >
        <path d="M0 80V48C180 20 320 20 480 52s300 28 420 4 360-40 540 8v16Z" className="fill-leaf opacity-30" />
      </svg>

      <Container className="relative flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div>
          <h2 id="cta-title" className="text-h2 text-surface">
            올해 수능 비문학, 다시 읽을 준비가 됐나요?
          </h2>
          <p className="mt-3 text-body-lg text-surface/80">응시자 평균과 비교한 내 시선 리포트를 바로 받아 보세요.</p>
        </div>
        <div className="flex items-end gap-4">
          <Button href="#apply">
            수능 비문학 다시 읽기 신청 <span aria-hidden>↗</span>
          </Button>
          <Sprout className="hidden size-14 md:block" />
        </div>
      </Container>
    </section>
  );
}
