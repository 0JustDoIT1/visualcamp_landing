/**
 * 천지문이 시선 데이터로 분석하는 비문학 6개 문항 유형 (화면 표시용).
 * 신청 폼에서는 받지 않는다 — 약점은 앱이 시선으로 찾아 준다는 것이 서비스의 메시지다.
 */
export const WEAK_TYPES = ["DETAIL", "INFERENCE", "APPLICATION", "VOCABULARY", "STRUCTURE", "MAIN_IDEA"] as const;
export type WeakType = (typeof WEAK_TYPES)[number];

export const WEAK_TYPE_LABELS: Record<WeakType, string> = {
  DETAIL: "세부 내용 일치",
  INFERENCE: "추론",
  APPLICATION: "사례 적용",
  VOCABULARY: "어휘",
  STRUCTURE: "전개 방식",
  MAIN_IDEA: "핵심 논지",
};
