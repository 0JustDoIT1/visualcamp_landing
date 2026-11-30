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
 * 고정점 목록을 머문 시간만큼씩 순서대로 넘기는 1회 재생기.
 * 대상(ref)이 처음 화면에 들어오면 한 번 재생하고 마지막 상태로 멈춘다 (5초 이내라 멈춤 버튼 불필요).
 * 움직임 줄이기 설정이면 재생하지 않고 마지막(완성) 상태를 보여 준다.
 * 반환: index = 지금까지 지나간 마지막 고정점 번호(-1이면 시작 전), done = 재생 끝.
 */
export function useGazePlayer(durations: readonly number[], targetRef: RefObject<Element | null>) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(-1);
  const [started, setStarted] = useState(false);
  const last = durations.length - 1;

  // 처음 화면에 들어오면 시작 (한 번만)
  useEffect(() => {
    const target = targetRef.current;
    if (!target || started) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef, started]);

  // 다음 고정점으로
  useEffect(() => {
    if (reducedMotion || !started || index >= last) return;
    const wait = index < 0 ? START_DELAY_MS : durations[index];
    const timer = window.setTimeout(() => setIndex(index + 1), wait);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, started, index, last, durations]);

  const finalIndex = reducedMotion ? last : index;
  return { index: finalIndex, done: finalIndex >= last, reducedMotion };
}
