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
  hidden: "fill-primary/20 opacity-0",
  read: "fill-primary/20 opacity-100",
  reread: "fill-primary/40 opacity-100",
};

/** 라벨 등장: 재생이 끝나고 0.4초 쉬었다가 0.7초 동안 (gaze-fade의 지연·길이만 바꾼다) */
const LABEL_FADE = { animationDelay: "0.4s", animationDuration: "0.7s" } as const;

const READ_PAD = 8;
const READ_LEFT = LAYOUT.textX - READ_PAD;
const READ_FULL_WIDTH = LAYOUT.textWidth + READ_PAD * 2;

/**
 * Hero 지문 카드: 시험지 느낌(가운데 "국어 영역" + 굵은·얇은 줄, 굵은 지시문, 명조 지문)만 가볍게 빌리고,
 * 앱의 "시선 추적 중" 표시를 붙인다. 시선이 낱말을 따라 읽어 나가다 3줄에서 멈칫하고 2줄로 되돌아가 다시 읽는다.
 * 지나간 자리가 칠해지고, 다시 읽은 구절은 가장 진하게 + "눈이 멈춘 곳" 표시 (Hero 제목 "어디서 멈췄을까"에 대한 답).
 * 카드 아래 한 줄이 문제 제기("시간이 모자란 이유는 다시 읽기")를 맡아, 재생이 보여 준 장면을 짚는다 (Problem 섹션을 합침).
 * 화면에 보이는 동안 반복 재생한다(완성 상태로 머문 뒤 칠이 페이드아웃되고 처음부터). 움직임 줄이기면 완성 상태만.
 */
export function GazeReplay() {
  const cardRef = useRef<HTMLDivElement>(null);
  const { index, done, fading, reducedMotion } = useGazePlayer(DURATIONS, cardRef);

  const phraseStates = phraseStatesUpTo(FIXATIONS, index);
  const readEnds = lineReadEndsUpTo(FIXATIONS, index);
  const current = index >= 0 && !done ? fixationPoint(FIXATIONS[index]) : null;
  // "눈이 멈춘 곳" 칩 위치: 다시 읽은 구절 끝 위 (SVG 좌표를 % 로 바꿔, 글자 크기는 화면 폭과 무관하게 유지)
  const [, rereadEnd] = wordSpan(PHRASES.reread.line, PHRASES.reread.text);
  const chipLeft = `${(rereadEnd / LAYOUT.viewWidth) * 100}%`;
  const chipTop = `${((baseline(PHRASES.reread.line) - 30) / LAYOUT.viewHeight) * 100}%`;

  return (
    <div>
      <div
        ref={cardRef}
        className="rounded-[1.5rem] border border-border bg-surface p-5 shadow-[0_20px_48px_-28px_rgb(19_35_63/0.35)] md:p-7"
      >
        {/* 시험지 머리 (적당히만): 가운데 "국어 영역" + 굵은 줄·얇은 줄 */}
        <div className="border-b-[3px] border-ink pb-2 text-center">
          <p className="text-h3 font-bold tracking-[0.3em] text-ink">국어 영역</p>
          <p className="mt-1 text-[11px] text-muted md:text-caption">
            2013학년도 6월 모의평가
          </p>
        </div>
        <div aria-hidden className="mt-0.5 h-px bg-ink" />

        {/* 지시문 + 앱의 "시선 추적 중" 표시 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-serif text-[14px] font-semibold text-ink md:text-[15px]">[1~3] 다음 글을 읽고 물음에 답하시오.</p>
          <span className="inline-flex items-center gap-1.5 rounded-chip bg-accent-soft px-2.5 py-0.5 text-[12px] font-semibold text-accent-text">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            시선 추적 중
          </span>
        </div>

        {/* 지문 텍스트 박스 (시험지의 지문 상자처럼 검정 테두리) */}
        <div className="relative mt-4 border border-ink px-1 py-2 md:px-2">
        <svg
          viewBox={`0 0 ${LAYOUT.viewWidth} ${LAYOUT.viewHeight}`}
          role="img"
          aria-labelledby="gaze-title gaze-desc"
          className="h-auto w-full"
        >
          <title id="gaze-title">지문을 읽는 시선 흐름 (예시)</title>
          <desc id="gaze-desc">
            수능 비문학 지문을 읽던 시선이 셋째 줄 &lsquo;프리즘을 통과시키면&rsquo;에서 둘째 줄 &lsquo;파장의
            가시광선이&rsquo;로 되돌아가 다시 읽는 모습. 읽은 자리가 칠해지고, 다시 읽은 구절이 &lsquo;눈이 멈춘 곳&rsquo;으로 진하게 표시된다.
            지문 출처는 {PASSAGE_SOURCE}.
          </desc>

          {/* 칠(읽은 자리 + 구절): 반복 사이에 함께 페이드아웃 */}
          <g className={`transition-opacity duration-500 motion-reduce:transition-none ${fading ? "opacity-0" : "opacity-100"}`}>
            {/* 읽은 자리: 시선이 지나간 낱말까지 줄 배경이 차오른다 (폭 대신 scaleX로 늘려 모든 브라우저에서 부드럽게) */}
            {readEnds.map((end, line) => (
              <rect
                key={line}
                x={READ_LEFT}
                y={baseline(line) - 28}
                width={READ_FULL_WIDTH}
                height="38"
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
                  y={baseline(line) - 28}
                  width={end - start + 16}
                  height="38"
                  rx="9"
                  className={`transition-[opacity,fill] duration-300 ease-out motion-reduce:transition-none ${PHRASE_FILL[phraseStates[id]]}`}
                />
              );
            })}
          </g>

          {/* 지문 */}
          {LINES.map((line, i) => (
            <text
              key={line}
              x={LAYOUT.textX}
              y={baseline(i)}
              {...(i === LAST_LINE ? {} : { textLength: LAYOUT.textWidth, lengthAdjust: "spacing" })}
              className="fill-ink font-serif text-[23px]"
            >
              {line}
            </text>
          ))}

          {/* 지금 시선 */}
          {current && !reducedMotion && (
            <g
              style={{ transform: `translate(${current.x}px, ${current.y + 15}px)` }}
              className="transition-transform duration-200 ease-out"
            >
              <circle r="13" className="fill-accent/20" />
              <circle r="6.5" className="fill-accent stroke-surface stroke-2" />
            </g>
          )}

        </svg>

          {/* "눈이 멈춘 곳": 다시 읽기가 끝나고 잠시 뒤 천천히 떠오른다 (그림 설명에 같은 내용이 있어 숨김) */}
          {done && (
            <span
              aria-hidden
              className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${fading ? "opacity-0" : "opacity-100"}`}
            >
            <span
              aria-hidden
              style={{ left: chipLeft, top: chipTop, ...LABEL_FADE }}
              className="absolute -translate-x-1/2 -translate-y-full rounded-chip bg-accent-text px-2 py-0.5 text-[11px] font-bold md:px-2.5 md:py-1 whitespace-nowrap text-surface shadow-[0_4px_12px_-4px_rgb(19_35_63/0.35)] motion-safe:animate-gaze-fade md:text-[13px]"
            >
              눈이 멈춘 곳
              {/* 말풍선 꼬리 */}
              <span className="absolute top-full left-1/2 size-2 -translate-x-1/2 -translate-y-1 rotate-45 bg-accent-text" />
            </span>
            </span>
          )}
        </div>

      </div>

      {/* 카드 밖 한 줄: 재생이 보여 준 장면을 짚는다 */}
      <p className="mt-5 flex items-center justify-center gap-3 text-body font-bold text-ink xl:justify-start">
        <EyeIcon />
        <span>
          비문학 시간이 모자란 이유,
          <br className="sm:hidden" /> 다시 읽는 데 있어요.
        </span>
      </p>
    </div>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 28 18" aria-hidden focusable="false" className="h-5 w-7">
      <path d="M1 9C5 2.5 9.5 1 14 1s9 1.5 13 8c-4 6.5-8.5 8-13 8S5 15.5 1 9Z" className="fill-accent" />
      <circle cx="14" cy="9" r="4.5" className="fill-surface" />
      <circle cx="14" cy="9" r="2.4" className="fill-accent" />
    </svg>
  );
}
