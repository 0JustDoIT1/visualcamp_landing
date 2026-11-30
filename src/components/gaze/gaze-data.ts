/**
 * Hero 지문 카드의 시선 재생 데이터 (장식용 예시, 실제 측정값 아님).
 * 화면 코드와 분리해 경로만 쉽게 고치고, 단위 테스트로 데이터가 지문과 맞는지 지킨다.
 */

/** 실제 기출 지문 앞부분 인용 (출처는 카드 머리·캡션·그림 설명에 표시) */
export const PASSAGE_SOURCE = "2013학년도 6월 모의평가 「태양빛의 산란」";

export const LINES = [
  "태양빛은 흰색으로 보이지만 실제로는 다양한",
  "파장의 가시광선이 혼합되어 나타난 것이다.",
  "프리즘을 통과시키면 흰색의 가시광선은 파장에",
  "따라 붉은빛부터 보랏빛까지의 무지갯빛으로",
  "분해된다.",
] as const;

/** SVG 좌표 (viewBox 520 × 380) */
export const LAYOUT = {
  textX: 32,
  textWidth: 456,
  firstBaseline: 112,
  lineHeight: 46,
  fontSize: 19,
} as const;

/** 마지막 줄은 짧아 자연 폭으로 두고, 나머지는 textLength로 같은 폭에 맞춘다. */
export const LAST_LINE = LINES.length - 1;

export const baseline = (line: number) => LAYOUT.firstBaseline + line * LAYOUT.lineHeight;
/** 글자 가운데 높이 */
export const midY = (line: number) => baseline(line) - 7;

/** 글자 폭 추정 (한글 1em, 공백·문장부호 0.3em). 낱말 위치를 계산하는 데만 쓴다. */
const glyphWidth = (char: string) => (" .,".includes(char) ? 0.3 : 1);
const textWidth = (text: string) => [...text].reduce((sum, char) => sum + glyphWidth(char), 0);

/** 줄 안에서 낱말이 차지하는 x 범위 [시작, 끝] */
export function wordSpan(line: number, word: string): [number, number] {
  const text: string = LINES[line];
  const at = text.indexOf(word);
  if (at < 0) throw new Error(`"${word}"는 ${line}번 줄에 없어요.`);
  const before = textWidth(text.slice(0, at));
  const wordWidth = textWidth(word);
  // textLength로 늘린 줄은 전체 폭에 맞춰 비례, 마지막 줄은 글자 크기 그대로
  const scale = line === LAST_LINE ? LAYOUT.fontSize : LAYOUT.textWidth / textWidth(text);
  const start = LAYOUT.textX + before * scale;
  return [start, start + wordWidth * scale];
}

export type Fixation = {
  line: number;
  word: string;
  /** 머문 시간 (ms). 흔적 원의 크기와 다음 점으로 넘어가는 시간에 쓴다. */
  ms: number;
  /** 되돌아가 다시 읽은 고정점 (진한 색칠) */
  reread?: boolean;
};

export type GazePathId = "mine" | "average";

/**
 * 내 시선: 둘째 줄의 "가시광선이"에서 오래 머물고, 첫째 줄 끝으로 되돌아가 다시 읽는다.
 * 평균 시선: 낱말을 건너뛰며 매끄럽게 지나간다.
 */
export const GAZE_PATHS: Record<GazePathId, { label: string; fixations: Fixation[] }> = {
  mine: {
    label: "내 시선",
    fixations: [
      { line: 0, word: "태양빛은", ms: 260 },
      { line: 0, word: "흰색으로", ms: 240 },
      { line: 0, word: "보이지만", ms: 250 },
      { line: 0, word: "실제로는", ms: 230 },
      { line: 0, word: "다양한", ms: 240 },
      { line: 1, word: "파장의", ms: 320 },
      { line: 1, word: "가시광선이", ms: 780 },
      { line: 1, word: "혼합되어", ms: 520 },
      { line: 0, word: "다양한", ms: 600, reread: true },
      { line: 1, word: "파장의", ms: 420, reread: true },
      { line: 1, word: "가시광선이", ms: 560, reread: true },
      { line: 1, word: "나타난", ms: 300 },
      { line: 1, word: "것이다.", ms: 260 },
      { line: 2, word: "프리즘을", ms: 280 },
      { line: 2, word: "통과시키면", ms: 300 },
      { line: 2, word: "가시광선은", ms: 340 },
      { line: 2, word: "파장에", ms: 260 },
      { line: 3, word: "붉은빛부터", ms: 300 },
      { line: 3, word: "보랏빛까지의", ms: 320 },
      { line: 3, word: "무지갯빛으로", ms: 300 },
      { line: 4, word: "분해된다.", ms: 280 },
    ],
  },
  average: {
    label: "응시자 평균",
    fixations: [
      { line: 0, word: "태양빛은", ms: 220 },
      { line: 0, word: "보이지만", ms: 220 },
      { line: 0, word: "다양한", ms: 220 },
      { line: 1, word: "파장의", ms: 220 },
      { line: 1, word: "가시광선이", ms: 300 },
      { line: 1, word: "나타난", ms: 220 },
      { line: 2, word: "프리즘을", ms: 220 },
      { line: 2, word: "가시광선은", ms: 240 },
      { line: 2, word: "파장에", ms: 200 },
      { line: 3, word: "따라", ms: 200 },
      { line: 3, word: "보랏빛까지의", ms: 240 },
      { line: 3, word: "무지갯빛으로", ms: 220 },
      { line: 4, word: "분해된다.", ms: 220 },
    ],
  },
};

/** 고정점 위치 (낱말 가운데) */
export function fixationPoint(fixation: Fixation) {
  const [start, end] = wordSpan(fixation.line, fixation.word);
  return { x: (start + end) / 2, y: midY(fixation.line) };
}

/** 고정점 i가 앞으로 거슬러 올라간 시작점인가 (되돌아감 곡선을 그릴 자리) */
export function isRegression(fixations: Fixation[], i: number): boolean {
  if (i === 0) return false;
  const prev = fixations[i - 1];
  const curr = fixations[i];
  if (curr.line < prev.line) return true;
  return curr.line === prev.line && fixationPoint(curr).x < fixationPoint(prev).x;
}

export type LineHighlight = {
  /** 읽은 부분 끝 x (없으면 null) */
  readEnd: number | null;
  /** 다시 읽은 부분 [시작, 끝] (없으면 null) */
  reread: [number, number] | null;
};

/** 고정점 0..upTo까지 지나간 뒤 줄마다 칠할 범위 */
export function highlightsUpTo(fixations: Fixation[], upTo: number): LineHighlight[] {
  const lines: LineHighlight[] = LINES.map(() => ({ readEnd: null, reread: null }));
  for (let i = 0; i <= upTo && i < fixations.length; i++) {
    const f = fixations[i];
    const [start, end] = wordSpan(f.line, f.word);
    const line = lines[f.line];
    line.readEnd = Math.max(line.readEnd ?? 0, end);
    if (f.reread) {
      line.reread = line.reread ? [Math.min(line.reread[0], start), Math.max(line.reread[1], end)] : [start, end];
    }
  }
  return lines;
}
