"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./useGazePlayer";

/**
 * 폰은 단계 중앙(1/6, 3/6, 5/6 높이)에 오른쪽 → 왼쪽 → 오른쪽으로 놓이고, 패널 위아래로 걸쳐 세로로 거의 맞닿는다.
 * 그래서 폰과 폰 사이가 아니라, 폰 옆면에서 나와 글과 폰 사이 여백을 지나 다음 폰 옆면으로 들어가는 호 두 개로 잇는다
 * (휘는 부분이 패널 위에 드러나고, 가운데 폰이 두 호의 이음매를 가린다).
 * 실제 크기(px)로 그려야 점선 간격·곡률이 고르게 보이므로, 영역 크기를 재서 경로를 만든다.
 */
function trailArcs(w: number, h: number) {
  const p = (fx: number, fy: number) => `${(fx * w).toFixed(1)} ${(fy * h).toFixed(1)}`;
  return [
    // 1번 폰 왼쪽 → 2번 폰 오른쪽
    `M${p(0.66, 0.19)} C ${p(0.52, 0.21)}, ${p(0.52, 0.45)}, ${p(0.34, 0.47)}`,
    // 2번 폰 오른쪽 → 3번 폰 왼쪽
    `M${p(0.34, 0.53)} C ${p(0.48, 0.55)}, ${p(0.48, 0.79)}, ${p(0.66, 0.81)}`,
  ];
}

/** 전체 진행도(0~1)를 호마다 나눈다: 앞 절반은 첫 호, 뒤 절반은 두 번째 호 (하나의 선처럼 이어 그려지게) */
const arcProgress = (shown: number, index: number, count: number) =>
  Math.min(1, Math.max(0, shown * count - index));
const MASK_ID = "gaze-trail-reveal";

/**
 * How의 세 폰 화면을 잇는 시선 점선 (1024px+. 그보다 좁으면 글 근처를 지난다). 점선이 스크롤한 만큼 위에서부터 그려지고, 위로 올리면 다시 지워진다.
 * 점선 무늬와 그려지는 길이를 함께 쓰려고, 점선은 그대로 두고 같은 경로의 실선 마스크를 dashoffset으로 늘린다.
 * 움직임 줄이기면 처음부터 다 그린 상태. 장식이라 숨긴다. 부모(ol)가 relative여야 하고, 패널 위·폰 아래에 깔린다(z-index).
 */
export function GazeTrail() {
  const ref = useRef<SVGSVGElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // 영역 크기 (반응형으로 바뀌면 다시 잰다)
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const svg = ref.current;
    if (!svg) return;
    let frame = 0;
    // 곡선 영역의 위쪽이 화면 60% 지점에 닿을 때 0, 아래쪽이 닿을 때 1
    const update = () => {
      frame = 0;
      const rect = svg.getBoundingClientRect();
      const anchor = window.innerHeight * 0.6;
      const next = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height));
      setProgress(next);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  const shown = reducedMotion ? 1 : progress;

  const arcs = size.w > 0 ? trailArcs(size.w, size.h) : [];

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
      aria-hidden
      focusable="false"
      className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full lg:block"
    >
      {arcs.length > 0 && (
        <>
          <defs>
            {arcs.map((d, i) => (
              <mask key={d} id={`${MASK_ID}-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width={size.w} height={size.h}>
                {/* 보이는 길이: pathLength 1 기준으로 앞부분만 흰색(보임, surface 토큰 = 흰색) */}
                <path
                  d={d}
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset={1 - arcProgress(shown, i, arcs.length)}
                  className="fill-none stroke-surface"
                  strokeWidth={12}
                />
              </mask>
            ))}
          </defs>
          {arcs.map((d, i) => (
            <path
              key={d}
              d={d}
              mask={`url(#${MASK_ID}-${i})`}
              className="fill-none stroke-accent/60"
              strokeWidth={2.5}
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
          ))}
        </>
      )}
    </svg>
  );
}
