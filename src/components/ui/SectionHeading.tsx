import type { ReactNode } from "react";

type SectionHeadingProps = {
  /** 섹션의 aria-labelledby와 연결할 제목 id */
  id: string;
  /** 제목 위 작은 머리말 (선택) */
  eyebrow?: string;
  /** 머리말 모양. text: 초록 글자만 / chip: 알약 (예: 이용 방법, 자주 묻는 질문). 영역 구분은 배경 면이 맡아 선 장식은 두지 않는다. */
  eyebrowStyle?: "text" | "chip";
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
      {description && <p className="mt-4 font-round text-body-lg text-muted">{description}</p>}
    </div>
  );
}

function Eyebrow({ text, style }: { text: string; style: "text" | "chip" }) {
  if (style === "text") {
    return <p className="text-caption font-semibold tracking-wide text-accent-text">{text}</p>;
  }

  return (
    <p className="inline-flex rounded-chip bg-surface px-4 py-1.5 text-caption font-medium tracking-[0.08em] text-accent-text shadow-[0_2px_8px_-4px_rgb(19_35_63/0.25)]">
      {text}
    </p>
  );
}
