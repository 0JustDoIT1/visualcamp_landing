import { PASSAGE_SOURCE } from "@/components/gaze/gaze-data";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SproutDivider } from "@/components/ui/Sprout";

/**
 * 문제 제기. "시간이 부족했다"는 기억을 "같은 문장을 다시 읽고 있었다"로 바꿔,
 * 이해가 끊긴 지점을 찾아 주는 시선추적의 필요로 잇는다.
 * 예시 문장은 Hero와 같은 지문에서 이어지는 두 문장 (정지 그림, 모션은 Hero에서만).
 */
export function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="scroll-mt-16 pb-section">
      <Container>
        <SproutDivider className="mb-10" />
        <SectionHeading
          id="problem-title"
          title={
            <>
              시간이 부족한 게 아니라,
              <br className="md:hidden" /> 같은 문장을 다시 읽고 있던 것
            </>
          }
          align="center"
        />
        <figure className="mx-auto mt-10 max-w-2xl">
          <RereadLines />
          <figcaption className="mt-4 text-center text-body text-muted">
            어디서 되돌아갔는지 알면, 무엇을 연습해야 할지도 보여요.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

const LINES = [
  "빛의 진동수는 파장과 반비례하므로 진동수는",
  "보랏빛이 가장 크고 붉은빛이 가장 작다.",
] as const;

const TEXT_X = 28;
/** 가장 긴 줄의 폭. 짧은 줄은 글자 수 비율만큼만 써서 자간이 벌어지지 않게 한다. */
const MAX_TEXT_WIDTH = 440;
const BASELINES = [52, 124] as const;

/** 글자 폭 추정 (한글 1em, 공백·문장부호 0.3em) */
const estimate = (text: string) => [...text].reduce((sum, char) => sum + (" .,".includes(char) ? 0.3 : 1), 0);
const LONGEST = Math.max(...LINES.map(estimate));
const lineWidth = (line: number) => (estimate(LINES[line]) / LONGEST) * MAX_TEXT_WIDTH;

/** 각 줄 끝 옆 점 */
const dotX = (line: number) => TEXT_X + lineWidth(line) + 22;
const dotY = (line: number) => BASELINES[line] - 7;

/** 둘째 줄을 읽다가 첫째 줄로 되돌아간 경로 (오른쪽으로 크게 돌아 위로) */
const RIGHT_EDGE = Math.max(dotX(0), dotX(1));
const RETURN_PATH = `M ${dotX(1) + 8} ${dotY(1)} C ${RIGHT_EDGE + 60} ${dotY(1)}, ${RIGHT_EDGE + 60} ${dotY(0)}, ${dotX(0) + 14} ${dotY(0)}`;

function RereadLines() {
  return (
    <svg viewBox="0 0 560 160" role="img" aria-labelledby="reread-title reread-desc" className="h-auto w-full">
      <title id="reread-title">다음 문장을 읽다가 앞 문장으로 되돌아간 시선</title>
      <desc id="reread-desc">
        지문의 두 문장 중 둘째 문장 끝에서 시선이 첫째 문장 끝으로 다시 거슬러 올라간 모습. 출처는 {PASSAGE_SOURCE}.
      </desc>

      <defs>
        <marker
          id="reread-arrow"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" className="fill-leaf" />
        </marker>
      </defs>

      {LINES.map((line, i) => (
        <g key={line}>
          <rect
            x={TEXT_X - 14}
            y={BASELINES[i] - 30}
            width={lineWidth(i) + 28}
            height="44"
            rx="22"
            className="fill-highlight"
          />
          <text
            x={TEXT_X}
            y={BASELINES[i]}
            textLength={lineWidth(i)}
            lengthAdjust="spacing"
            className="fill-ink font-serif text-[22px]"
          >
            {line}
          </text>
          <circle cx={dotX(i)} cy={dotY(i)} r="6" className="fill-leaf stroke-bg stroke-2" />
        </g>
      ))}

      <path d={RETURN_PATH} markerEnd="url(#reread-arrow)" className="fill-none stroke-leaf stroke-2" />
    </svg>
  );
}
