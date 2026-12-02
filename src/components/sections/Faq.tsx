import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * 신청 직전 망설임만 다룬다 (개인정보 → 대상 → 비용 순).
 * Event 섹션에 나오는 일정·혜택은 반복하지 않는다.
 */
const FAQS = [
  {
    question: "카메라로 얼굴을 찍나요?",
    answer: "아니요. 전면 카메라는 시선 추적에만 쓰여요. 얼굴 사진이나 영상은 저장하지 않고, 시선 좌표만 분석해요.",
  },
  {
    question: "누가 신청할 수 있나요?",
    answer: "예비 고3을 중심으로, 예비 고1·고2와 N수생도 신청할 수 있어요.",
  },
  {
    question: "참여 비용이 있나요?",
    answer: "신청과 14일 다시 풀기 모두 무료예요. 14일을 완주하면 프리미엄 1개월도 드려요.",
  },
] as const;

/**
 * 자주 묻는 질문. 브라우저 기본 <details>/<summary>를 써서
 * 키보드(Enter·Space) 조작과 스크린리더의 펼침/접힘 안내를 JS 없이 얻는다.
 * 같은 name을 준 details는 하나를 열면 나머지가 닫힌다 (브라우저 기본 배타 아코디언).
 * 펼침 움직임(스프링)은 globals.css의 .faq-item이 맡는다.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative overflow-clip py-section">
      {/* 흰 바탕 장식(정적): 패널 뒤로 번진 빛 */}
      <div aria-hidden className="pointer-events-none absolute rounded-full blur-3xl -top-10 -right-32 size-[28rem] bg-primary/5" />
      <div aria-hidden className="pointer-events-none absolute rounded-full blur-3xl -bottom-24 -left-32 size-[26rem] bg-sprout/5" />
      <Container className="relative">
        {/* How(오프화이트 패널)와 번갈아 연두 패널로 묶는다 */}
        <div className="rounded-panel bg-linear-to-br from-accent-soft/40 to-surface px-4 py-10 md:px-10 md:py-16">
          <SectionHeading
            id="faq-title"
            eyebrow="자주 묻는 질문"
            eyebrowStyle="chip"
            title="시작하기 전에, 궁금한 점을 확인해 보세요."
            align="center"
          />

          <div className="mx-auto mt-10 max-w-4xl border-t border-border">
            {FAQS.map((faq, index) => (
              // 가장 큰 걱정(카메라)의 답은 처음부터 보이게 연다.
              <details key={faq.question} name="faq" open={index === 0} className="faq-item group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center gap-4 rounded-control py-5 text-body-lg font-bold text-ink transition-colors duration-150 hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:gap-5 [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-h3 font-medium text-accent-text transition-colors duration-150 group-hover:bg-accent-soft"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                  <span aria-hidden className="h-5 w-px bg-accent/40" />
                  {faq.question}
                </summary>
                {/* 질문 글자 시작에 맞춘 들여쓰기: 아이콘 36 + 간격 16 + 선 1 + 간격 16 = 69px (768px+는 간격 20 → 77px) */}
                <p className="pr-2 pb-6 pl-[69px] font-round text-body text-muted md:pl-[77px]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
