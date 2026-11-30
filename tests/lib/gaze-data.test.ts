import { describe, expect, it } from "vitest";
import {
  fixationPoint,
  GAZE_PATHS,
  highlightsUpTo,
  isRegression,
  LAYOUT,
  LINES,
  wordSpan,
} from "@/components/gaze/gaze-data";

const paths = Object.entries(GAZE_PATHS);

describe("Hero 시선 재생 데이터", () => {
  it.each(paths)("%s 경로의 고정점 낱말은 모두 해당 줄에 있고, 위치는 지문 영역 안이다", (_id, path) => {
    for (const f of path.fixations) {
      expect(LINES[f.line]).toContain(f.word);
      const { x } = fixationPoint(f);
      expect(x).toBeGreaterThanOrEqual(LAYOUT.textX);
      expect(x).toBeLessThanOrEqual(LAYOUT.textX + LAYOUT.textWidth);
      expect(f.ms).toBeGreaterThan(0);
    }
  });

  it("내 시선 경로에는 되돌아감이 있고, 그 고정점은 다시 읽기로 표시된다", () => {
    const { fixations } = GAZE_PATHS.mine;
    const regressions = fixations.map((_, i) => i).filter((i) => isRegression(fixations, i));

    expect(regressions.length).toBeGreaterThan(0);
    for (const i of regressions) expect(fixations[i].reread).toBe(true);
  });

  it("응시자 평균 경로는 되돌아가지 않는다", () => {
    const { fixations } = GAZE_PATHS.average;
    expect(fixations.some((_, i) => isRegression(fixations, i))).toBe(false);
  });

  it("다 읽은 뒤에는 모든 줄이 칠해지고, 다시 읽은 부분은 내 시선에만 있다", () => {
    const mine = highlightsUpTo(GAZE_PATHS.mine.fixations, GAZE_PATHS.mine.fixations.length - 1);
    const average = highlightsUpTo(GAZE_PATHS.average.fixations, GAZE_PATHS.average.fixations.length - 1);

    expect(mine.every((line) => line.readEnd !== null)).toBe(true);
    expect(mine.some((line) => line.reread !== null)).toBe(true);
    expect(average.every((line) => line.reread === null)).toBe(true);
  });

  it("줄에 없는 낱말을 넣으면 바로 알려 준다", () => {
    expect(() => wordSpan(0, "없는낱말")).toThrow();
  });
});
