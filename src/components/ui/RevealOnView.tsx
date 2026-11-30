"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/components/gaze/useGazePlayer";

type RevealState = "static" | "pending" | "shown";

/** 재생 전(화면 밖)에는 숨겨 두는 클래스. 재생 클래스(`group-data-[reveal=shown]/reveal:motion-safe:animate-*`)와 함께 쓴다. */
export const HIDE_UNTIL_SHOWN = "group-data-[reveal=pending]/reveal:opacity-0";

/**
 * 안의 그림을 화면에 처음 들어올 때 한 번만 재생하게 하는 감싸개 (data-reveal 속성만 바꾼다).
 * - static: 서버 렌더링·JS 없음·움직임 줄이기 → 완성 상태 그대로
 * - pending: 아직 화면 밖 → 자식이 `group-data-[reveal=pending]/reveal:` 로 시작 상태를 잡는다
 * - shown: 화면에 들어옴 → 자식이 `group-data-[reveal=shown]/reveal:motion-safe:animate-*` 로 재생
 * 움직임은 CSS가 맡고, 이 컴포넌트는 언제 시작할지만 정한다. 재생은 5초 이내라 멈춤 버튼이 필요 없다.
 */
export function RevealOnView({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const target = ref.current;
    if (!target || reducedMotion) return;
    // 관찰을 시작하면 현재 상태로 한 번 바로 불린다: 이미 보이면 바로 재생, 아니면 시작 상태로 숨겨 둔다.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        } else {
          setState("pending");
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={ref} data-reveal={reducedMotion ? "static" : state} className={`group/reveal ${className}`}>
      {children}
    </div>
  );
}
