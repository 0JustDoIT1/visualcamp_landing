"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

/** 화면에 들어온 뒤 재생을 시작하기까지 (ms) */
const START_DELAY_MS = 300;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** 움직임 줄이기 설정 여부. 서버 렌더링 때는 움직임 있음으로 그린다. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

/**
 * 고정점 목록을 머문 시간만큼씩 순서대로 넘기는 재생기.
 * 대상(ref)이 화면에 들어올 때마다 한 번(약 4초) 재생하고 완성 상태로 멈춘다. 반복하지 않으므로
 * 자동 움직임이 5초를 넘지 않아 멈춤 버튼이 필요 없다(WCAG 2.2.2). 재생 도중 화면 밖으로 나가면 그 자리에서 멈췄다가 이어서 재생한다.
 * 움직임 줄이기 설정이면 재생하지 않고 완성 상태를 보여 준다.
 * 반환: index = 지금까지 지나간 마지막 고정점 번호(-1이면 시작 전), done = 재생 끝.
 */
export function useGazePlayer(durations: readonly number[], targetRef: RefObject<Element | null>) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(-1);
  const [visible, setVisible] = useState(false);
  const last = durations.length - 1;

  // 화면에 보이는지 계속 지켜본다. 다 본 뒤 벗어났다가 다시 들어오면 처음부터 한 번 더.
  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible((wasVisible) => {
          if (entry.isIntersecting && !wasVisible) setIndex((i) => (i >= last ? -1 : i));
          return entry.isIntersecting;
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef, last]);

  // 다음 고정점으로 (보이는 동안만)
  useEffect(() => {
    if (reducedMotion || !visible || index >= last) return;
    const wait = index < 0 ? START_DELAY_MS : durations[index];
    const timer = window.setTimeout(() => setIndex(index + 1), wait);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, visible, index, last, durations]);

  const finalIndex = reducedMotion ? last : index;
  return { index: finalIndex, done: finalIndex >= last, reducedMotion };
}
