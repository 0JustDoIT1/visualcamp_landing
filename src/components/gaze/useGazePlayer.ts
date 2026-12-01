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

/** 완성 상태로 머무는 시간 → 칠이 사라지는 시간 → 다음 재생 전 쉼 (ms) */
const HOLD_MS = 2500;
const FADE_MS = 600;
const REST_MS = 300;

/**
 * 고정점 목록을 머문 시간만큼씩 순서대로 넘기는 반복 재생기.
 * 재생이 끝나면 완성 상태로 잠시 머물고, 칠이 페이드아웃된 뒤 처음부터 다시 재생한다.
 * 대상(ref)이 화면에 보일 때만 진행하고(화면 밖이면 그 자리에서 멈춤), 움직임 줄이기 설정이면 완성 상태로 멈춘다.
 * 멈춤 버튼은 두지 않는다 (WCAG 2.2.2 대신 디자인 우선으로 결정, GUIDE 5장 기록).
 * 반환: index = 지금까지 지나간 마지막 고정점 번호(-1이면 시작 전), done = 재생 끝, fading = 칠이 사라지는 중.
 */
export function useGazePlayer(durations: readonly number[], targetRef: RefObject<Element | null>) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const last = durations.length - 1;

  // 화면에 보이는지 계속 지켜본다 (보일 때만 재생)
  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef]);

  // 한 단계씩: 재생 → 완성 상태 머묾 → 페이드아웃 → (사라진 상태에서) 처음으로 → 다시 재생
  useEffect(() => {
    if (reducedMotion || !visible) return;
    let wait: number;
    let next: () => void;
    if (fading && index >= 0) {
      wait = FADE_MS;
      next = () => setIndex(-1);
    } else if (fading) {
      wait = REST_MS;
      next = () => setFading(false);
    } else if (index >= last) {
      wait = HOLD_MS;
      next = () => setFading(true);
    } else {
      wait = index < 0 ? START_DELAY_MS : durations[index];
      next = () => setIndex(index + 1);
    }
    const timer = window.setTimeout(next, wait);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, visible, index, fading, last, durations]);

  const finalIndex = reducedMotion ? last : index;
  return { index: finalIndex, done: finalIndex >= last, fading: !reducedMotion && fading, reducedMotion };
}
