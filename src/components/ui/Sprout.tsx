/**
 * 새싹 모티프 ("다시 물 주기"). 장식이므로 스크린리더에서 숨긴다.
 * 크기는 className(size-*)으로, 색은 leaf 토큰으로 고정한다.
 */
export function Sprout({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={className}>
      {/* 줄기 */}
      <path d="M12 21v-8" className="fill-none stroke-leaf" strokeWidth={2} strokeLinecap="round" />
      {/* 왼쪽 잎 */}
      <path d="M12 13C12 8.5 8.5 6 4 6.5 4.3 11 7.5 13.5 12 13Z" className="fill-leaf" />
      {/* 오른쪽 잎 */}
      <path d="M12 11c0-4.6 3.2-7.4 8-7 0 4.7-3.3 7.4-8 7Z" className="fill-leaf opacity-80" />
    </svg>
  );
}

/** 섹션 사이 구분선: 가는 선 — 새싹 — 가는 선 */
export function SproutDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="h-px w-24 bg-leaf/40 md:w-40" />
      <Sprout className="size-6" />
      <span className="h-px w-24 bg-leaf/40 md:w-40" />
    </div>
  );
}

/** 제목 아래 손그림 밑줄 + 끝의 새싹 (FAQ·Event 제목 강조). 장식이므로 숨긴다. */
export function Swoosh({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 36" aria-hidden focusable="false" className={className}>
      <path
        d="M4 26C60 18 120 30 150 22c18-5 6-10-6-4 30 2 70-6 96-14"
        className="fill-none stroke-leaf"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <path d="M244 8c0-5 3-8 9-8 0 5-3 8-9 8Z" className="fill-leaf" />
      <path d="M244 8c-1-4-4-6-8-5 1 4 4 6 8 5Z" className="fill-leaf opacity-80" />
    </svg>
  );
}
