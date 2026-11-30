"use client";

import { useRef } from "react";
import {
  baseline,
  FIXATIONS,
  fixationPoint,
  LAST_LINE,
  lineReadEndsUpTo,
  LAYOUT,
  LINES,
  PASSAGE_SOURCE,
  PHRASES,
  phraseStatesUpTo,
  wordSpan,
  type PhraseId,
  type PhraseState,
} from "./gaze-data";
import { useGazePlayer } from "./useGazePlayer";

const DURATIONS = FIXATIONS.map((f) => f.ms);
const PHRASE_IDS = Object.keys(PHRASES) as PhraseId[];

/** 칠 세 단계: 읽은 자리(줄 배경 highlight) < 멈칫한 구절 < 다시 읽은 구절 */
const PHRASE_FILL: Record<PhraseState, string> = {
  hidden: "fill-primary/35 opacity-0",
  read: "fill-primary/35 opacity-100",
  reread: "fill-primary/70 opacity-100",
};

/** 라벨 등장: 재생이 끝나고 0.4초 쉬었다가 0.7초 동안 (gaze-fade의 지연·길이만 바꾼다) */
const LABEL_FADE = { animationDelay: "0.4s", animationDuration: "0.7s" } as const;

const READ_PAD = 8;
const READ_LEFT = LAYOUT.textX - READ_PAD;
const READ_FULL_WIDTH = LAYOUT.textWidth + READ_PAD * 2;

/**
 * Hero 지문 카드: 시선이 낱말을 따라 읽어 나가다 3줄에서 멈칫하고 2줄로 되돌아가 다시 읽는다.
 * 지나간 자리가 칠해지고, 다시 읽은 구절은 가장 진하게 + "눈이 멈춘 곳" 표시 (Hero 제목 "어디서 멈췄을까"에 대한 답).
 * 되돌아감 화살표는 Problem 섹션이 맡으므로 여기서는 그리지 않는다.
 * 화면에 들어오면 한 번(약 4초) 재생하고 완성 상태로 멈춘다. 움직임 줄이기면 완성 상태만.
 */
export function GazeReplay() {
  const cardRef = useRef<HTMLDivElement>(null);
  const { index, done, reducedMotion } = useGazePlayer(DURATIONS, cardRef);

  const phraseStates = phraseStatesUpTo(FIXATIONS, index);
  const readEnds = lineReadEndsUpTo(FIXATIONS, index);
  const current = index >= 0 && !done ? fixationPoint(FIXATIONS[index]) : null;
  const [, labelAnchorX] = wordSpan(PHRASES.reread.line, PHRASES.reread.text);
  const labelY = baseline(PHRASES.reread.line) - 36;

  return (
    <div
      ref={cardRef}
      className="rounded-[1.5rem] border border-border bg-surface p-5 shadow-[0_20px_48px_-28px_rgb(19_35_63/0.35)] md:p-7"
    >
      {/* 카드 머리 */}
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
        <p className="flex items-center gap-2.5 text-body-lg font-extrabold text-ink">
          <EyeIcon />
          시선으로 읽는 지문
        </p>
        <p className="text-caption text-muted">2013 6월 모의평가 · 과학</p>
      </div>

      <svg
        viewBox={`0 0 ${LAYOUT.viewWidth} ${LAYOUT.viewHeight}`}
        role="img"
        aria-labelledby="gaze-title gaze-desc"
        className="mt-4 h-auto w-full"
      >
        <title id="gaze-title">지문을 읽는 시선 흐름 (예시)</title>
        <desc id="gaze-desc">
          수능 비문학 지문을 읽던 시선이 셋째 줄 &lsquo;프리즘을 통과시키면&rsquo;에서 둘째 줄 &lsquo;파장의
          가시광선이&rsquo;로 되돌아가 다시 읽는 모습. 읽은 자리가 칠해지고, 다시 읽은 구절이 &lsquo;눈이 멈춘 곳&rsquo;으로 진하게 표시된다.
          지문 출처는 {PASSAGE_SOURCE}.
        </desc>

        {/* 읽은 자리: 시선이 지나간 낱말까지 줄 배경이 차오른다 (폭 대신 scaleX로 늘려 모든 브라우저에서 부드럽게) */}
        {readEnds.map((end, line) => (
          <rect
            key={line}
            x={READ_LEFT}
            y={baseline(line) - 26}
            width={READ_FULL_WIDTH}
            height="36"
            rx="9"
            style={{ transform: `scaleX(${end === null ? 0 : (end + READ_PAD - READ_LEFT) / READ_FULL_WIDTH})` }}
            className="origin-left fill-highlight transition-transform duration-200 ease-out [transform-box:fill-box] motion-reduce:transition-none"
          />
        ))}

        {/* 구절 칠하기 (읽은 자리 위, 글자 뒤) */}
        {PHRASE_IDS.map((id) => {
          const { line, text } = PHRASES[id];
          const [start, end] = wordSpan(line, text);
          return (
            <rect
              key={id}
              x={start - 8}
              y={baseline(line) - 26}
              width={end - start + 16}
              height="36"
              rx="9"
              className={`transition-[opacity,fill] duration-300 ease-out motion-reduce:transition-none ${PHRASE_FILL[phraseStates[id]]}`}
            />
          );
        })}

        {/* 지문 */}
        {LINES.map((line, i) => (
          <text
            key={line}
            x={LAYOUT.textX}
            y={baseline(i)}
            {...(i === LAST_LINE ? {} : { textLength: LAYOUT.textWidth, lengthAdjust: "spacing" })}
            className="fill-ink font-serif text-[20px]"
          >
            {line}
          </text>
        ))}

        {/* "눈이 멈춘 곳" 표시: 다시 읽기가 끝나고 잠시 뒤 천천히 떠오른다 */}
        {done && (
          <g style={LABEL_FADE} className="motion-safe:animate-gaze-fade">
            <path
              d={`M ${labelAnchorX + 34} ${labelY + 4} C ${labelAnchorX + 20} ${labelY + 6}, ${labelAnchorX + 6} ${labelY + 12}, ${labelAnchorX} ${labelY + 22}`}
              markerEnd="url(#label-arrow)"
              className="fill-none stroke-leaf stroke-[1.5]"
            />
            <text x={labelAnchorX + 40} y={labelY + 8} className="fill-leaf-text text-[13px] font-bold">
              눈이 멈춘 곳
            </text>
          </g>
        )}

        {/* 지금 시선 */}
        {current && !reducedMotion && (
          <g
            style={{ transform: `translate(${current.x}px, ${current.y + 15}px)` }}
            className="transition-transform duration-200 ease-out"
          >
            <circle r="13" className="fill-leaf/20" />
            <circle r="6.5" className="fill-leaf stroke-surface stroke-2" />
          </g>
        )}

        <defs>
          <marker
            id="label-arrow"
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
      </svg>

      {/* 안내 칸 */}
      <div className="mt-4 flex items-center gap-4 rounded-card bg-leaf-soft/70 px-5 py-4">
        <BookIcon />
        <span aria-hidden className="h-6 w-px bg-leaf/40" />
        <p className="text-body font-bold text-ink">내가 다시 읽은 곳에서, 독해의 단서를 발견해요.</p>
      </div>

    </div>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 28 18" aria-hidden focusable="false" className="h-5 w-7">
      <path d="M1 9C5 2.5 9.5 1 14 1s9 1.5 13 8c-4 6.5-8.5 8-13 8S5 15.5 1 9Z" className="fill-leaf" />
      <circle cx="14" cy="9" r="4.5" className="fill-surface" />
      <circle cx="14" cy="9" r="2.4" className="fill-leaf" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
      className="size-7 shrink-0 fill-none stroke-leaf"
      strokeWidth={1.8}
      strokeLinejoin="round"
    >
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}
