"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Sprout } from "@/components/ui/Sprout";
import { GRADE_LABELS, GRADES } from "@/lib/applications/schema";
import { PLAY_STORE_URL } from "@/lib/links";
import { useApplicationForm } from "./useApplicationForm";

type ApplicationFormProps = {
  eventId: string;
  /** 신청 기간 표시 (기간 안내 화면용) */
  period: string | null;
};

// 테두리 없는 연한 칸. 포커스 링을 칸 가장자리에 겹쳐(안쪽 1px) 그리고, 포커스 중에는 흰 바탕으로 바뀐다.
const FIELD_CONTROL =
  "h-12 w-full rounded-control border px-4 text-body text-ink transition-colors duration-150 " +
  "placeholder:text-muted/70 focus-visible:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-1";

/** 오류 칸은 빨강 테두리·연한 빨강 바탕·빨강 포커스 링, 평소에는 테두리 없이 연한 바탕 + 초록 포커스 링 */
const controlBorder = (hasError: boolean) =>
  hasError
    ? "border-danger bg-danger-soft/40 focus-visible:outline-danger"
    : "border-transparent bg-bg hover:border-border focus-visible:outline-leaf";

/** 이벤트 신청 폼. 로직은 useApplicationForm, 이 컴포넌트는 화면만 그린다. */
export function ApplicationForm({ eventId, period }: ApplicationFormProps) {
  const { form, status, formError, onSubmit, isSubmitting } = useApplicationForm(eventId);
  const {
    register,
    formState: { errors },
  } = form;

  if (status === "success") return <SuccessState />;
  if (status === "closed") return <ClosedState period={period} />;

  return (
    <form onSubmit={onSubmit} noValidate className="mt-7 flex flex-col gap-1">
      {/* 폼 전체 안내 (요청 제한·서버·네트워크 오류). 스크린리더가 바뀔 때 읽는다. */}
      <div aria-live="polite">
        {formError && (
          <p className="rounded-control bg-danger-soft px-4 py-3 text-caption font-semibold text-danger">{formError}</p>
        )}
      </div>

      <Row label="이름" htmlFor="apply-name" error={errors.name?.message} errorId="apply-name-error">
        <input
          id="apply-name"
          type="text"
          autoComplete="name"
          placeholder="김천지"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "apply-name-error" : undefined}
          className={`${FIELD_CONTROL} ${controlBorder(!!errors.name)}`}
          {...register("name")}
        />
      </Row>

      <Row label="이메일" htmlFor="apply-email" error={errors.email?.message} errorId="apply-email-error">
        <input
          id="apply-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="리포트를 받을 이메일"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "apply-email-error" : undefined}
          className={`${FIELD_CONTROL} ${controlBorder(!!errors.email)}`}
          {...register("email")}
        />
      </Row>

      {/* 학년: 드롭다운 대신 한 번에 누르는 알약 (라디오 묶음이라 화살표 키로도 고른다) */}
      <fieldset
        aria-invalid={!!errors.grade}
        aria-describedby={errors.grade ? "apply-grade-error" : undefined}
      >
        <legend className="text-caption font-bold text-ink">학년</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {GRADES.map((grade) => (
            <label key={grade} className="cursor-pointer">
              <input type="radio" value={grade} className="peer sr-only" {...register("grade")} />
              <span className="inline-flex h-10 items-center rounded-chip bg-bg px-4 text-body font-semibold text-ink transition-colors duration-150 hover:bg-leaf-soft peer-checked:bg-navy peer-checked:text-surface peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-leaf">
                {GRADE_LABELS[grade]}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="apply-grade-error">{errors.grade?.message}</FieldError>
      </fieldset>

      {/* 허니팟: 사람에게는 보이지 않는 칸 (화면·보조기기·탭 이동 모두에서 숨김) */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          웹사이트
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <div className="rounded-control bg-bg px-4 py-3.5">
        <label className="flex cursor-pointer items-start gap-3 text-body text-ink">
          <input
            type="checkbox"
            aria-invalid={!!errors.agreePrivacy}
            aria-describedby={errors.agreePrivacy ? "apply-consent-error" : undefined}
            className="mt-1 size-5 shrink-0 cursor-pointer rounded accent-leaf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            {...register("agreePrivacy")}
          />
          개인정보 수집·이용에 동의합니다 (필수)
        </label>
        <details className="mt-1.5 ml-8 text-caption text-muted">
          <summary className="cursor-pointer rounded-control underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-leaf">
            자세히
          </summary>
          <dl className="mt-2 grid grid-cols-[5rem_1fr] gap-x-2 gap-y-1">
            <dt className="font-semibold text-ink">수집 항목</dt>
            <dd>이름, 이메일, 학년</dd>
            <dt className="font-semibold text-ink">이용 목적</dt>
            <dd>이벤트 지문·시선 리포트 제공과 이벤트 안내</dd>
            <dt className="font-semibold text-ink">보유 기간</dt>
            <dd>이벤트 종료 후 지체 없이 파기</dd>
          </dl>
        </details>
      </div>
      <FieldError id="apply-consent-error" className="-mt-0.5 ml-1">
        {errors.agreePrivacy?.message}
      </FieldError>

      <div className="mt-3 flex flex-col items-center gap-3">
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            "신청하는 중…"
          ) : (
            <>
              무료로 신청하기 <span aria-hidden>→</span>
            </>
          )}
        </Button>
        <p className="text-caption text-muted">휴대폰 번호 없이 신청할 수 있어요</p>
      </div>
    </form>
  );
}

function Row({
  label,
  htmlFor,
  error,
  errorId,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-caption font-bold text-ink">
        {label}
      </label>
      <div>
        {children}
        <FieldError id={errorId}>{error}</FieldError>
      </div>
    </div>
  );
}

/**
 * 칸 아래 오류 한 줄. 오류가 없어도 한 줄 높이를 미리 잡아 두어,
 * 오류가 나타날 때 아래 칸이 밀려 폼 높이가 바뀌지 않게 한다.
 */
function FieldError({ id, className = "", children }: { id: string; className?: string; children?: ReactNode }) {
  return (
    <p id={id} className={`mt-1 min-h-[1.3125rem] text-caption font-semibold text-danger ${className}`}>
      {children}
    </p>
  );
}

function SuccessState() {
  return (
    <div role="status" className="mt-6 flex flex-col items-center gap-4 py-8 text-center">
      <span aria-hidden className="flex size-16 items-center justify-center rounded-full bg-leaf-soft">
        <Sprout className="size-9" />
      </span>
      <p className="text-h3 font-extrabold text-ink">신청이 완료됐어요</p>
      <p className="text-body text-muted">올해 수능 지문과 시선 리포트를 앱에서 바로 확인할 수 있어요.</p>
      <Button href={PLAY_STORE_URL} variant="dark" target="_blank" rel="noopener noreferrer" className="mt-2">
        앱 살펴보기 <span aria-hidden>↗</span>
      </Button>
    </div>
  );
}

function ClosedState({ period }: { period: string | null }) {
  return (
    <div role="status" className="mt-6 flex flex-col items-center gap-3 py-8 text-center">
      <p className="text-h3 font-extrabold text-ink">지금은 신청 기간이 아니에요</p>
      {period && <p className="text-body text-muted">신청 기간 {period}</p>}
    </div>
  );
}
