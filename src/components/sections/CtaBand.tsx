import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Sprout } from "@/components/ui/Sprout";

/**
 * 페이지 끝의 마지막 신청 권유. FAQ까지 읽고 망설임이 풀린 사람에게 바로 행동 경로를 준다.
 * 짙은 보라 띠 위에 흰 CTA (페이지에서 가장 강한 대비). 바로 아래 푸터도 같은 네이비라 하나의 마무리 블록으로 보인다.
 */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-navy">
      <Container className="relative flex flex-col gap-8 pt-14 pb-12 md:flex-row md:items-center md:justify-between md:pt-16 md:pb-14">
        <div>
          <h2 id="cta-title" className="text-h2 text-surface">
            올해 수능 비문학, 다시 읽을 준비가 됐나요?
          </h2>
          <p className="mt-3 font-round text-body-lg text-surface/80">응시자 평균과 비교한 내 시선 리포트를 바로 받아 보세요.</p>
        </div>
        <div className="flex items-end gap-4">
          <Button href="#apply" variant="light">
            수능 비문학 다시 읽기 신청 <span aria-hidden>↗</span>
          </Button>
          <Sprout className="hidden size-14 md:block" />
        </div>
      </Container>
    </section>
  );
}
