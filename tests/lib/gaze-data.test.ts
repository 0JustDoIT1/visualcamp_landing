import { describe, expect, it } from "vitest";
import {
  FIXATIONS,
  fixationPoint,
  isRegression,
  LAYOUT,
  lineReadEndsUpTo,
  LINES,
  PHRASES,
  phraseStatesUpTo,
  TOTAL_MS,
  wordSpan,
} from "@/components/gaze/gaze-data";

describe("Hero 시선 재생 데이터", () => {
  it("고정점 낱말은 모두 해당 줄에 있고, 위치는 지문 영역 안이다", () => {
    for (const f of FIXATIONS) {
      expect(LINES[f.line]).toContain(f.word);
      const { x } = fixationPoint(f);
      expect(x).toBeGreaterThanOrEqual(LAYOUT.textX);
      expect(x).toBeLessThanOrEqual(LAYOUT.textX + LAYOUT.textWidth);
    }
    for (const phrase of Object.values(PHRASES)) expect(LINES[phrase.line]).toContain(phrase.text);
  });

  it("되돌아감이 한 번 있고, 그 고정점부터는 다시 읽기로 표시된다", () => {
    const regressions = FIXATIONS.map((_, i) => i).filter((i) => isRegression(FIXATIONS, i));

    expect(regressions).toHaveLength(1);
    expect(FIXATIONS.slice(regressions[0]).every((f) => f.reread)).toBe(true);
  });

  it("재생이 끝나면 다시 읽은 구절은 진하게, 되돌아간 계기 구절은 연하게 칠해진다", () => {
    expect(phraseStatesUpTo(FIXATIONS, -1)).toEqual({ reread: "hidden", trigger: "hidden" });
    expect(phraseStatesUpTo(FIXATIONS, FIXATIONS.length - 1)).toEqual({ reread: "reread", trigger: "read" });
  });

  it("읽은 자리는 시선이 지나간 만큼만 칠해지고, 되돌아가도 줄어들지 않는다", () => {
    const beforeRegression = FIXATIONS.findIndex((_, i) => isRegression(FIXATIONS, i)) - 1;
    const atRegression = lineReadEndsUpTo(FIXATIONS, beforeRegression);
    const atEnd = lineReadEndsUpTo(FIXATIONS, FIXATIONS.length - 1);

    expect(lineReadEndsUpTo(FIXATIONS, -1).every((end) => end === null)).toBe(true);
    expect(atRegression.slice(0, 3).every((end) => end !== null)).toBe(true);
    expect(atRegression.slice(3).every((end) => end === null)).toBe(true);
    expect(atEnd).toEqual(atRegression);
  });

  it("한 번 재생하는 시간은 5초를 넘지 않는다 (반복 없이 보일 때마다 1회라 멈춤 버튼 없이 두는 조건)", () => {
    expect(TOTAL_MS).toBeLessThanOrEqual(5000);
  });

  it("줄에 없는 낱말을 넣으면 바로 알려 준다", () => {
    expect(() => wordSpan(0, "없는낱말")).toThrow();
  });
});
