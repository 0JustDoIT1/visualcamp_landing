/**
 * Hero 오른쪽의 작은 앱 화면 카드들 (장식 목업, 실제 데이터 아님).
 * 같은 정보는 Hero 문구·How·Features가 글로 전달하므로 모두 스크린리더에서 숨긴다.
 */

const CARD = "rounded-card border border-border bg-surface p-5 shadow-[0_8px_24px_-16px_rgb(19_35_63/0.25)]";

/** 오늘의 학습 2/3 */
export function TodayCard() {
  return (
    <div aria-hidden className={CARD}>
      <div className="flex items-baseline justify-between">
        <p className="text-body font-bold text-ink">오늘의 학습</p>
        <p className="text-caption text-muted">
          <span className="text-h3 font-bold text-leaf-text">2</span> / 3
        </p>
      </div>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-border">
        <div className="h-full w-2/3 rounded-full bg-leaf" />
      </div>
    </div>
  );
}

/** 시선 흐름 리포트: 다시 읽은 구간이 솟는 곡선 */
export function ReportCard() {
  return (
    <div aria-hidden className={CARD}>
      <p className="text-body font-bold text-ink">시선 흐름 리포트</p>
      <svg viewBox="0 0 240 90" className="mt-3 h-auto w-full">
        <line x1="0" y1="84" x2="240" y2="84" className="stroke-border" />
        <path
          d="M0 70 C 30 66, 45 30, 70 34 S 105 72, 130 64 S 160 30, 180 44 S 215 20, 240 26 L 240 84 L 0 84 Z"
          className="fill-leaf-soft"
        />
        <path
          d="M0 70 C 30 66, 45 30, 70 34 S 105 72, 130 64 S 160 30, 180 44 S 215 20, 240 26"
          className="fill-none stroke-leaf stroke-2"
        />
        <circle cx="70" cy="34" r="4.5" className="fill-surface stroke-leaf stroke-2" />
        <circle cx="216" cy="23" r="4.5" className="fill-surface stroke-leaf stroke-2" />
      </svg>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-caption text-muted">다시 읽은 구간</span>
        <span className="h-2 w-14 rounded-full bg-highlight" />
      </div>
    </div>
  );
}
