import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * 신청 직전 망설임만 다룬다 (개인정보 → 대상 → 비용 순).
 * Event 섹션에 나오는 일정·혜택은 반복하지 않는다.
 */
const FAQS = [
  {
    question: "카메라로 얼굴을 찍나요?",
    answer: "아니요. 카메라는 눈이 화면의 어디를 보는지 계산하는 데만 쓰입니다. 영상은 저장하지 않고 시선 좌표만 분석합니다.",
  },
  {
    question: "누가 신청할 수 있나요?",
    answer: "2028학년도 수능을 준비하는 예비 고3을 기준으로 만들었고, 예비 고2와 N수생도 신청할 수 있습니다.",
  },
  {
    question: "비용이 드나요?",
    answer: "이벤트 신청과 35일 다시 읽기 참여는 무료입니다. 35일을 완주하면 프리미엄 1개월을 드립니다.",
  },
] as const;

/**
 * 자주 묻는 질문. 브라우저 기본 <details>/<summary>를 써서
 * 키보드(Enter·Space) 조작과 스크린리더의 펼침/접힘 안내를 JS 없이 얻는다.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 border-t border-border py-section">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <SectionHeading id="faq-title" eyebrow="자주 묻는 질문" title="신청 전에 확인해 보세요" />

        <div className="border-t border-border">
          {FAQS.map((faq, index) => (
            // 가장 큰 걱정(카메라)의 답은 처음부터 보이게 연다.
            <details key={faq.question} open={index === 0} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-control py-5 text-body-lg font-semibold text-ink transition-colors duration-150 hover:text-leaf-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden
                  className="text-h3 font-normal text-muted transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 text-body text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
