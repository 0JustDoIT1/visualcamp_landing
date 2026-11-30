/**
 * 천지문 기출 지문이 다루는 비문학 5개 분야 (화면 표시용).
 * 지문 구성을 보여 주는 값이며, 분야별 분석 기능을 뜻하지 않는다.
 */
export const PASSAGE_DOMAINS = ["인문", "사회", "과학", "기술", "예술"] as const;
export type PassageDomain = (typeof PASSAGE_DOMAINS)[number];
