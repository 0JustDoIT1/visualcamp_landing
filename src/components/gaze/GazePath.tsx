/**
 * Hero의 지문 카드와 시선 흐름.
 * 지문 글자와 시선 표시를 하나의 SVG 좌표계에 그려 화면 폭이 바뀌어도 표시가 같은 줄에 붙어 있게 한다.
 * 강조한 줄(다시 읽은 문장) 아래로 시선이 지나간 경로와 멈춘 점을 1회 그리고,
 * 움직임 줄이기 설정이면 처음부터 완성 상태로 보인다.
 */

/** 실제 기출 지문 앞부분 인용 (출처는 카드 머리와 아래 캡션에 표시) */
export const PASSAGE_SOURCE = "2013학년도 6월 모의평가 「태양빛의 산란」";

const LINES = [
  "태양빛은 흰색으로 보이지만 실제로는 다양한",
  "파장의 가시광선이 혼합되어 나타난 것이다.",
  "프리즘을 통과시키면 흰색의 가시광선은 파장에",
  "따라 붉은빛부터 보랏빛까지의 무지갯빛으로",
  "분해된다.",
] as const;

/** 다시 읽은(강조) 줄 */
const HIGHLIGHT_LINE = 1;

const TEXT_X = 32;
const TEXT_WIDTH = 456;
const FIRST_BASELINE = 112;
const LINE_HEIGHT = 46;
/** 마지막 줄은 짧아 자연 폭으로 둔다 */
const LAST_LINE = LINES.length - 1;

const baseline = (line: number) => FIRST_BASELINE + line * LINE_HEIGHT;

/** 강조 줄 아래 시선 경로: 물결 곡선 위 멈춘 점 3개 */
const GAZE_Y = baseline(HIGHLIGHT_LINE) + 16;
const GAZE_POINTS = [
  { x: 70, delay: 0.5 },
  { x: 250, delay: 1.0 },
  { x: 440, delay: 1.5 },
] as const;
const GAZE_PATH = `M ${GAZE_POINTS[0].x} ${GAZE_Y} C 130 ${GAZE_Y + 18}, 190 ${GAZE_Y + 18}, ${GAZE_POINTS[1].x} ${GAZE_Y} S 380 ${GAZE_Y - 18}, ${GAZE_POINTS[2].x} ${GAZE_Y}`;

export function GazePath() {
  return (
    <svg viewBox="0 0 520 360" role="img" aria-labelledby="gaze-title gaze-desc" className="h-auto w-full">
      <title id="gaze-title">지문 위 시선 흐름</title>
      <desc id="gaze-desc">
        수능 비문학 지문을 읽는 동안 둘째 문장을 다시 읽으며 시선이 머문 지점 세 곳이 점으로, 지나간 경로가
        곡선으로 표시된 그림. 지문 출처는 {PASSAGE_SOURCE}.
      </desc>

      {/* 카드 */}
      <rect x="1" y="1" width="518" height="358" rx="20" className="fill-surface stroke-border" />

      {/* 카드 머리: 분류 · 출처 / 진행 */}
      <text x={TEXT_X} y="46" className="fill-muted text-[13px]">
        비문학 읽기 <tspan className="fill-border">|</tspan> 과학 · 2013 6월 모의평가
      </text>
      <text x={TEXT_X + TEXT_WIDTH} y="46" textAnchor="end" className="fill-muted text-[13px]">
        1 / 3
      </text>
      <line x1={TEXT_X} y1="64" x2={TEXT_X + TEXT_WIDTH} y2="64" className="stroke-border" />

      {/* 다시 읽은 줄 강조 */}
      <rect
        x={TEXT_X - 10}
        y={baseline(HIGHLIGHT_LINE) - 26}
        width={TEXT_WIDTH + 20}
        height="38"
        rx="19"
        className="fill-highlight"
      />

      {/* 지문 */}
      {LINES.map((line, i) => (
        <text
          key={line}
          x={TEXT_X}
          y={baseline(i)}
          {...(i === LAST_LINE ? {} : { textLength: TEXT_WIDTH, lengthAdjust: "spacing" })}
          className="fill-ink font-serif text-[19px]"
        >
          {line}
        </text>
      ))}

      {/* 시선 경로 */}
      <path
        d={GAZE_PATH}
        pathLength={1}
        strokeDasharray={1}
        style={{ animationDelay: "0.3s" }}
        className="fill-none stroke-leaf stroke-2 motion-safe:animate-gaze-path"
      />
      {GAZE_POINTS.map((p) => (
        <circle
          key={p.x}
          cx={p.x}
          cy={GAZE_Y}
          r="6"
          style={{ animationDelay: `${p.delay}s` }}
          className="origin-center fill-leaf stroke-surface stroke-2 [transform-box:fill-box] motion-safe:animate-gaze-dot"
        />
      ))}
    </svg>
  );
}
