import type { ReactNode } from "react";

type SectionHeadingProps = {
  /** 섹션의 aria-labelledby와 연결할 제목 id */
  id: string;
  /** 제목 위 작은 머리말 (선택) */
  eyebrow?: string;
  /**
   * 머리말 모양. text: 초록 글자만 / line: 양옆 가는 선 (예: HOW IT WORKS) / chip: 연두 알약 + 양옆 선 (예: FAQ)
   * line·chip은 가운데 정렬에서 쓴다.
   */
  eyebrowStyle?: "text" | "line" | "chip";
  title: ReactNode;
  /** 제목 아래 설명 (선택) */
  description?: ReactNode;
  align?: "left" | "center";
};

/** 섹션 제목 묶음: 머리말 → 제목(h2) → 설명. 모든 섹션이 같은 위계를 쓰게 한다. */
export function SectionHeading({
  id,
  eyebrow,
  eyebrowStyle = "text",
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow text={eyebrow} style={eyebrowStyle} />}
      <h2 id={id} className={`text-h2 text-ink ${eyebrow ? "mt-4" : ""}`}>
        {title}
      </h2>
      {description && <p className="mt-4 text-body-lg text-muted">{description}</p>}
    </div>
  );
}

function Eyebrow({ text, style }: { text: string; style: "text" | "line" | "chip" }) {
  if (style === "text") {
    return <p className="text-caption font-semibold tracking-wide text-leaf-text">{text}</p>;
  }

  return (
    <p className="flex items-center justify-center gap-4 text-caption font-semibold tracking-[0.12em] text-leaf-text">
      <span aria-hidden className="h-px w-12 bg-leaf/50 md:w-20" />
      {style === "chip" ? (
        <span className="rounded-chip bg-leaf-soft px-4 py-1.5 tracking-normal">{text}</span>
      ) : (
        text
      )}
      <span aria-hidden className="h-px w-12 bg-leaf/50 md:w-20" />
    </p>
  );
}
