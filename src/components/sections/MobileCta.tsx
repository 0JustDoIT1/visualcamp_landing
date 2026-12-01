import { Button } from "@/components/ui/Button";

/**
 * 모바일 하단 고정 신청 버튼. 어디를 읽고 있든 신청이 엄지 닿는 자리에 있게 한다.
 * 768px 이상에서는 헤더 CTA가 같은 역할을 하므로 숨긴다. 본문이 가려지지 않게 body에 하단 여백을 둔다(layout.tsx).
 */
export function MobileCta() {
  return (
    <div data-fixed-bar className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/90 px-4 py-3 backdrop-blur md:hidden">
      <Button href="#apply" variant="dark" className="w-full">
        수능 비문학 다시 읽기 신청 <span aria-hidden>↗</span>
      </Button>
    </div>
  );
}
