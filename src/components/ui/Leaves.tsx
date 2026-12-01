type LeavesProps = {
  /** 장식이 놓일 모서리 */
  corner: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
};

const CORNER: Record<LeavesProps["corner"], string> = {
  "top-left": "top-0 left-0",
  "top-right": "top-0 right-0 -scale-x-100",
  "bottom-left": "bottom-0 left-0 -scale-y-100",
  "bottom-right": "bottom-0 right-0 -scale-100",
};

/**
 * 섹션 모서리의 옅은 잎사귀 가지 장식. 부모에 relative·overflow-hidden이 필요하다.
 * 내용을 가리지 않도록 옅게, 클릭을 막지 않게, 768px 미만에서는 숨긴다.
 */
export function Leaves({ corner, className = "" }: LeavesProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      aria-hidden
      focusable="false"
      className={`pointer-events-none absolute hidden w-40 opacity-35 md:block lg:w-52 ${CORNER[corner]} ${className}`}
    >
      {/* 가지 */}
      <path d="M0 150C40 120 80 70 150 20" className="fill-none stroke-sprout" strokeWidth={2} strokeLinecap="round" />
      {/* 잎 */}
      <path d="M40 122c-4-22 8-38 30-40-2 22-12 36-30 40Z" className="fill-sprout" />
      <path d="M78 84c-6-22 4-40 26-44 0 22-10 38-26 44Z" className="fill-sprout opacity-80" />
      <path d="M112 52c-4-20 8-34 28-36-2 20-12 32-28 36Z" className="fill-sprout opacity-70" />
      <path d="M62 112c18-10 38-8 52 4-18 10-38 8-52-4Z" className="fill-sprout opacity-60" />
      <path d="M98 74c18-8 36-4 48 8-18 8-36 4-48-8Z" className="fill-sprout opacity-50" />
    </svg>
  );
}
