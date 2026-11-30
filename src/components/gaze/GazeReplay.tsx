"use client";

import { useMemo, useRef, useState } from "react";
import {
  baseline,
  fixationPoint,
  GAZE_PATHS,
  highlightsUpTo,
  isRegression,
  LAST_LINE,
  LAYOUT,
  LINES,
  PASSAGE_SOURCE,
  type GazePathId,
} from "./gaze-data";
import { useGazePlayer } from "./useGazePlayer";

const PATH_IDS: GazePathId[] = ["mine", "average"];
const HIGHLIGHT_PAD = 6;
const HIGHLIGHT_HEIGHT = 34;
const LINE_LEFT = LAYOUT.textX - HIGHLIGHT_PAD;
const LINE_FULL_WIDTH = LAYOUT.textWidth + HIGHLIGHT_PAD * 2;

/** 머문 시간에 비례한 흔적 원 반지름 */
const radiusFor = (ms: number) => 3.5 + ms / 110;

/**
 * Hero 지문 카드: 시선이 낱말을 따라 움직이며 읽은 부분을 칠하고, 되돌아가 다시 읽은 부분은 진하게 칠한다.
 * [내 시선 / 응시자 평균]으로 경로를 바꿔 비교할 수 있고, 자동 반복 재생이라 일시정지 버튼을 둔다.
 * 움직임 줄이기 설정이면 완성된 그림만 보여 준다.
 */
export function GazeReplay() {
  const [pathId, setPathId] = useState<GazePathId>("mine");
  const fixations = GAZE_PATHS[pathId].fixations;
  const durations = useMemo(() => fixations.map((f) => f.ms), [fixations]);
  const cardRef = useRef<HTMLDivElement>(null);
  const { index, paused, reducedMotion, togglePause, restart } = useGazePlayer(durations, cardRef);

  const highlights = highlightsUpTo(fixations, index);
  const current = index >= 0 ? fixationPoint(fixations[index]) : null;

  const selectPath = (id: GazePathId) => {
    if (id === pathId) return;
    setPathId(id);
    restart();
  };

  return (
    <div ref={cardRef}>
      <svg viewBox="0 0 520 380" role="img" aria-labelledby="gaze-title gaze-desc" className="h-auto w-full">
        <title id="gaze-title">지문을 읽는 시선 흐름 (예시)</title>
        <desc id="gaze-desc">
          수능 비문학 지문 위로 시선이 낱말을 따라 움직이며 읽은 부분이 연하게 칠해지는 그림. 내 시선은 둘째 줄
          &lsquo;가시광선이&rsquo;에서 오래 머문 뒤 첫째 줄 끝으로 되돌아가 다시 읽어, 그 부분이 진하게 칠해진다.
          응시자 평균 시선은 되돌아가지 않고 매끄럽게 지나간다. 지문 출처는 {PASSAGE_SOURCE}.
        </desc>

        {/* 카드 */}
        <rect x="1" y="1" width="518" height="378" rx="20" className="fill-surface stroke-border" />
        <text x={LAYOUT.textX} y="46" className="fill-muted text-[13px]">
          비문학 읽기 <tspan className="fill-border">|</tspan> 과학 · 2013 6월 모의평가
        </text>
        <text x={LAYOUT.textX + LAYOUT.textWidth} y="46" textAnchor="end" className="fill-muted text-[13px]">
          1 / 3
        </text>
        <line x1={LAYOUT.textX} y1="64" x2={LAYOUT.textX + LAYOUT.textWidth} y2="64" className="stroke-border" />

        {/* 읽은 부분 · 다시 읽은 부분 색칠 (글자 뒤) */}
        {highlights.map((hl, line) => {
          const top = baseline(line) - 25;
          const readScale = hl.readEnd === null ? 0 : (hl.readEnd + HIGHLIGHT_PAD - LINE_LEFT) / LINE_FULL_WIDTH;
          return (
            <g key={line}>
              <rect
                x={LINE_LEFT}
                y={top}
                width={LINE_FULL_WIDTH}
                height={HIGHLIGHT_HEIGHT}
                rx="8"
                style={{ transform: `scaleX(${readScale})` }}
                className="origin-left fill-highlight transition-transform duration-300 ease-out [transform-box:fill-box] motion-reduce:transition-none"
              />
              {hl.reread && (
                <rect
                  x={hl.reread[0] - HIGHLIGHT_PAD}
                  y={top}
                  width={hl.reread[1] - hl.reread[0] + HIGHLIGHT_PAD * 2}
                  height={HIGHLIGHT_HEIGHT}
                  rx="8"
                  className="fill-primary/60 motion-safe:animate-gaze-fade"
                />
              )}
            </g>
          );
        })}

        {/* 지문 */}
        {LINES.map((line, i) => (
          <text
            key={line}
            x={LAYOUT.textX}
            y={baseline(i)}
            {...(i === LAST_LINE ? {} : { textLength: LAYOUT.textWidth, lengthAdjust: "spacing" })}
            className="fill-ink font-serif text-[19px]"
          >
            {line}
          </text>
        ))}

        {/* 지나간 고정점 흔적과 되돌아간 곡선 */}
        {fixations.slice(0, index + 1).map((f, i) => {
          const point = fixationPoint(f);
          const prev = i > 0 ? fixationPoint(fixations[i - 1]) : null;
          return (
            <g key={`${pathId}-${i}`}>
              {prev && isRegression(fixations, i) && (
                <path
                  d={`M ${prev.x} ${prev.y - 12} C ${prev.x} ${prev.y - 50}, ${point.x} ${point.y - 50}, ${point.x} ${point.y - 14}`}
                  pathLength={1}
                  strokeDasharray={1}
                  markerEnd="url(#gaze-arrow)"
                  className="fill-none stroke-leaf stroke-2 motion-safe:animate-gaze-path"
                />
              )}
              <circle
                cx={point.x}
                cy={point.y}
                r={radiusFor(f.ms)}
                className="origin-center fill-leaf/25 stroke-leaf stroke-[1.5] [transform-box:fill-box] motion-safe:animate-gaze-dot"
              />
            </g>
          );
        })}

        <defs>
          <marker
            id="gaze-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" className="fill-leaf" />
          </marker>
        </defs>

        {/* 지금 시선 (움직임 줄이기면 표시하지 않음) */}
        {current && !reducedMotion && (
          <g
            style={{ transform: `translate(${current.x}px, ${current.y}px)` }}
            className="transition-transform duration-200 ease-out"
          >
            <circle r="7" className="fill-leaf stroke-surface stroke-2" />
          </g>
        )}
      </svg>

      {/* 조작: 경로 비교 · 일시정지 */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="비교할 시선" className="flex gap-2">
          {PATH_IDS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={pathId === id}
              onClick={() => selectPath(id)}
              className="rounded-chip border border-border bg-surface px-3.5 py-1.5 text-caption font-semibold text-ink transition-colors duration-150 hover:border-leaf aria-pressed:border-leaf aria-pressed:bg-leaf-soft aria-pressed:text-leaf-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              {GAZE_PATHS[id].label}
            </button>
          ))}
        </div>
        {!reducedMotion && (
          <button
            type="button"
            onClick={togglePause}
            aria-label={paused ? "시선 재생 다시 시작" : "시선 재생 일시정지"}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors duration-150 hover:border-leaf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
          >
            <span aria-hidden className="text-[13px]">
              {paused ? "▶" : "❚❚"}
            </span>
          </button>
        )}
      </div>

      {/* 범례 · 출처 */}
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted">
        <li className="inline-flex items-center gap-1.5">
          <span aria-hidden className="size-3 rounded-full border-[1.5px] border-leaf bg-leaf/25" />
          멈춘 곳 (클수록 오래)
        </li>
        <li className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-3 w-5 rounded-sm bg-highlight" />
          읽은 부분
        </li>
        <li className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-3 w-5 rounded-sm bg-primary/60" />
          다시 읽은 부분
        </li>
        <li>시선 데이터는 예시 · 지문 출처: {PASSAGE_SOURCE}</li>
      </ul>
    </div>
  );
}
