import type { ReactNode } from "react";

type ChipProps = {
  children: ReactNode;
  /** soft: 연두 배경 + 초록 글자 (기본) / outline: 흰 면 + 경계선 (날짜·보조 정보) */
  tone?: "soft" | "outline";
  className?: string;
};

/** 짧은 라벨용 알약. 예: "시선추적 기반 국어 비문학 학습 앱", "STEP 1 · 신청 즉시" */
export function Chip({ children, tone = "soft", className = "" }: ChipProps) {
  const toneClass =
    tone === "soft" ? "bg-accent-soft text-accent-text" : "border border-border bg-surface text-ink";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-chip px-3.5 py-1.5 text-caption font-medium ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
