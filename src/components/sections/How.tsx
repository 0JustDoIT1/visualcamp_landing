import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WEAK_TYPE_LABELS, WEAK_TYPES } from "@/lib/applications/schema";

/** 6유형 이름은 신청 스키마의 라벨과 같은 표현을 쓴다. */
const WEAK_TYPE_LIST = WEAK_TYPES.map((type) => WEAK_TYPE_LABELS[type]).join("·");

const STEPS = [
  {
    title: "읽기",
    description: "하루 3지문, 휴대폰으로 평소처럼 지문을 읽고 문제를 풉니다.",
  },
  {
    title: "시선 기록",
    description: "카메라가 눈의 움직임을 따라가며, 어디서 멈추고 어디로 되돌아갔는지 기록합니다.",
  },
  {
    title: "6유형 리포트",
    description: `${WEAK_TYPE_LIST}, 여섯 유형 중 어디서 자주 막히는지 보여 줍니다.`,
  },
] as const;

/**
 * 작동 방식. Problem의 "어디서 되돌아갔는지 알면"에 대해 "어떻게 알려 주는지"를 세 단계로 보여 준다.
 * 아이콘 없이 번호로 순서를 드러낸다 (그림 역할은 Hero·Problem의 시험지 비주얼이 맡는다).
 * 카메라 안내는 흐름을 짧게 두려고 FAQ에만 둔다.
 */
export function How() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-16 border-t border-border py-section">
      <Container>
        <SectionHeading
          id="how-title"
          eyebrow="어떻게 확인하나요"
          title="평소처럼 읽기만 하면, 막힌 곳이 보입니다"
          align="center"
        />

        <ol className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-6">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col rounded-card border border-border bg-surface p-6 md:p-8"
            >
              <span aria-hidden className="text-h2 text-leaf-text">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-h3 text-ink">{step.title}</h3>
              <p className="mt-3 text-body text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
