/**
 * Hero 지문 카드의 시선 재생 데이터 (장식용 예시, 실제 측정값 아님).
 * 화면 코드와 분리해 경로만 쉽게 고치고, 단위 테스트로 데이터가 지문과 맞는지 지킨다.
 */

/** 실제 기출 지문 앞부분 인용 (출처는 그림 설명과 카드 아래에 표시) */
export const PASSAGE_SOURCE = "2013학년도 6월 모의평가 「태양빛의 산란」";

export const LINES = [
  "태양빛은 흰색으로 보이지만 실제로는 다양한",
  "파장의 가시광선이 혼합되어 나타난 것이다.",
  "프리즘을 통과시키면 흰색의 가시광선은 파장에",
  "따라 붉은빛부터 보랏빛까지의 무지갯빛으로",
  "분해된다.",
] as const;

/** SVG 좌표 (viewBox 520 × 340) */
export const LAYOUT = {
  viewWidth: 520,
  viewHeight: 340,
  textX: 36,
  textWidth: 448,
  fontSize: 23,
} as const;

/**
 * 줄 기준선 y. 1·2줄 사이만 넓혀(76) "눈이 멈춘 곳" 칩이 1줄 글자를 가리지 않게 하고, 나머지는 58 간격.
 */
const BASELINES = [62, 138, 196, 254, 312] as const;

/** 마지막 줄은 짧아 자연 폭으로 두고, 나머지는 textLength로 같은 폭에 맞춘다. */
export const LAST_LINE = LINES.length - 1;

export const baseline = (line: number) => BASELINES[line];
/** 글자 가운데 높이 */
export const midY = (line: number) => baseline(line) - 7;

/** 글자 폭 추정 (한글 1em, 공백·문장부호 0.3em). 낱말 위치를 계산하는 데만 쓴다. */
const glyphWidth = (char: string) => (" .,".includes(char) ? 0.3 : 1);
const textWidth = (text: string) => [...text].reduce((sum, char) => sum + glyphWidth(char), 0);

/** 줄 안에서 낱말(또는 구절)이 차지하는 x 범위 [시작, 끝] */
export function wordSpan(line: number, word: string): [number, number] {
  const text: string = LINES[line];
  const at = text.indexOf(word);
  if (at < 0) throw new Error(`"${word}"는 ${line}번 줄에 없어요.`);
  const before = textWidth(text.slice(0, at));
  // textLength로 늘린 줄은 전체 폭에 맞춰 비례, 마지막 줄은 글자 크기 그대로
  const scale = line === LAST_LINE ? LAYOUT.fontSize : LAYOUT.textWidth / textWidth(text);
  const start = LAYOUT.textX + before * scale;
  return [start, start + textWidth(word) * scale];
}

/** 칠하는 구절: 처음 읽을 때 연하게, 되돌아가 다시 읽으면 진하게 */
export const PHRASES = {
  reread: { line: 1, text: "파장의 가시광선이" },
  trigger: { line: 2, text: "프리즘을 통과시키면" },
} as const;
export type PhraseId = keyof typeof PHRASES;

export type Fixation = {
  line: number;
  word: string;
  /** 머문 시간 (ms). 다음 낱말로 넘어가는 시간 */
  ms: number;
  /** 이 낱말에 닿으면 칠할 구절 */
  phrase?: PhraseId;
  /** 되돌아가 다시 읽은 고정점 */
  reread?: boolean;
};

/**
 * 읽는 흐름: 1·2줄을 읽고 3줄 "프리즘을 통과시키면"에서 멈칫한 뒤,
 * 2줄 "파장의 가시광선이"로 되돌아가 다시 읽는다. 전체 약 4초 (5초를 넘지 않아 멈춤 버튼 없이 1회 재생).
 */
export const FIXATIONS: Fixation[] = [
  { line: 0, word: "태양빛은", ms: 200 },
  { line: 0, word: "보이지만", ms: 200 },
  { line: 0, word: "실제로는", ms: 200 },
  { line: 0, word: "다양한", ms: 200 },
  { line: 1, word: "파장의", ms: 280, phrase: "reread" },
  { line: 1, word: "가시광선이", ms: 560, phrase: "reread" },
  { line: 1, word: "혼합되어", ms: 240 },
  { line: 1, word: "것이다.", ms: 200 },
  { line: 2, word: "프리즘을", ms: 260, phrase: "trigger" },
  { line: 2, word: "통과시키면", ms: 520, phrase: "trigger" },
  { line: 1, word: "파장의", ms: 380, phrase: "reread", reread: true },
  { line: 1, word: "가시광선이", ms: 460, phrase: "reread", reread: true },
];

export const TOTAL_MS = FIXATIONS.reduce((sum, f) => sum + f.ms, 0);

/** 고정점 위치 (낱말 가운데) */
export function fixationPoint(fixation: Fixation) {
  const [start, end] = wordSpan(fixation.line, fixation.word);
  return { x: (start + end) / 2, y: midY(fixation.line) };
}

/** 앞 줄이나 같은 줄 왼쪽으로 거슬러 올라간 고정점인가 */
export function isRegression(fixations: Fixation[], i: number): boolean {
  if (i === 0) return false;
  const prev = fixations[i - 1];
  const curr = fixations[i];
  if (curr.line < prev.line) return true;
  return curr.line === prev.line && fixationPoint(curr).x < fixationPoint(prev).x;
}

/** 고정점 0..upTo까지 지나간 뒤 줄마다 읽은 자리의 끝 x (아직 안 읽은 줄은 null) */
export function lineReadEndsUpTo(fixations: Fixation[], upTo: number): (number | null)[] {
  const ends: (number | null)[] = LINES.map(() => null);
  for (let i = 0; i <= upTo && i < fixations.length; i++) {
    const f = fixations[i];
    const [, end] = wordSpan(f.line, f.word);
    ends[f.line] = Math.max(ends[f.line] ?? 0, end);
  }
  return ends;
}

export type PhraseState = "hidden" | "read" | "reread";

/** 고정점 0..upTo까지 지나간 뒤 구절별 칠 상태 */
export function phraseStatesUpTo(fixations: Fixation[], upTo: number): Record<PhraseId, PhraseState> {
  const states: Record<PhraseId, PhraseState> = { reread: "hidden", trigger: "hidden" };
  for (let i = 0; i <= upTo && i < fixations.length; i++) {
    const { phrase, reread } = fixations[i];
    if (!phrase) continue;
    states[phrase] = reread ? "reread" : states[phrase] === "reread" ? "reread" : "read";
  }
  return states;
}
