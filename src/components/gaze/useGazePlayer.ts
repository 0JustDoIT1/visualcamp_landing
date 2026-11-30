"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

/** 다 읽은 뒤 처음부터 다시 재생하기 전 쉬는 시간 (ms) */
const LOOP_PAUSE_MS = 2200;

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
 * - 대상(ref)이 화면에 보이고, 탭이 보이고, 일시정지가 아닐 때만 진행한다.
 * - 끝까지 가면 잠시 쉬었다가 처음부터 다시 재생한다.
 * - 움직임 줄이기 설정이면 재생하지 않고 마지막(완성) 상태를 보여 준다.
 * 반환하는 index는 지금까지 지나간 마지막 고정점 번호(-1이면 아직 시작 전).
 */
export function useGazePlayer(durations: readonly number[], targetRef: RefObject<Element | null>) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  // 화면에 보이는지
  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef]);

  // 탭이 보이는지
  useEffect(() => {
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const running = !reducedMotion && !paused && onScreen && pageVisible;
  const last = durations.length - 1;

  // 다음 고정점으로 넘어가기 (끝이면 쉬었다가 처음으로)
  useEffect(() => {
    if (!running) return;
    const atEnd = index >= last;
    const wait = atEnd ? LOOP_PAUSE_MS : index < 0 ? 400 : durations[index];
    const timer = window.setTimeout(() => setIndex(atEnd ? -1 : index + 1), wait);
    return () => window.clearTimeout(timer);
  }, [running, index, last, durations]);

  return {
    /** 움직임 줄이기면 항상 완성 상태 */
    index: reducedMotion ? last : index,
    paused,
    reducedMotion,
    togglePause: () => setPaused((value) => !value),
    /** 경로를 바꿀 때 처음부터 */
    restart: () => {
      setIndex(-1);
      setPaused(false);
    },
  };
}
