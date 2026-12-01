/**
 * 신청 API 응답을 폼이 할 일로 바꾼다. 화면과 분리한 순수 함수라 단위 테스트로 계약을 지킨다.
 * - 성공 → 토스트로 알리고 폼을 비움 (폼 훅이 처리)
 * - 기간 아님 → 기간 안내 화면
 * - 필드 문제 → 해당 칸 아래 메시지
 * - 그 밖 → 폼 위 안내 상자
 */

/** 폼에 있는 칸 (서버 fields 중 이 이름만 칸에 붙인다) */
export const FORM_FIELDS = ["name", "email", "grade", "agreePrivacy"] as const;
export type FormField = (typeof FORM_FIELDS)[number];

export type SubmitOutcome =
  | { kind: "success" }
  | { kind: "closed" }
  | { kind: "fields"; fields: Partial<Record<FormField, string>> }
  | { kind: "form"; message: string };

export const MESSAGES = {
  alreadyApplied: "이미 신청한 이메일이에요.",
  consent: "개인정보 수집·이용에 동의해 주세요.",
  unknown: "일시적인 오류가 생겼어요. 잠시 후 다시 시도해 주세요.",
  network: "네트워크 연결을 확인하고 다시 시도해 주세요.",
  rateLimited: (seconds: number | null) =>
    seconds ? `요청이 너무 많아요. ${seconds}초 후에 다시 시도해 주세요.` : "요청이 너무 많아요. 잠시 후 다시 시도해 주세요.",
} as const;

type ErrorPayload = { code?: unknown; message?: unknown; fields?: unknown };

function readError(body: unknown): ErrorPayload | null {
  if (typeof body !== "object" || body === null || !("error" in body)) return null;
  const error = (body as { error: unknown }).error;
  return typeof error === "object" && error !== null ? (error as ErrorPayload) : null;
}

/** 서버 fields 중 폼에 있는 칸만 남긴다. */
function pickFormFields(fields: unknown): Partial<Record<FormField, string>> {
  if (typeof fields !== "object" || fields === null) return {};
  const picked: Partial<Record<FormField, string>> = {};
  for (const field of FORM_FIELDS) {
    const message = (fields as Record<string, unknown>)[field];
    if (typeof message === "string") picked[field] = message;
  }
  return picked;
}

export function interpretResponse(status: number, body: unknown, retryAfter: string | null = null): SubmitOutcome {
  if (status === 201) return { kind: "success" };

  const error = readError(body);
  const serverMessage = typeof error?.message === "string" ? error.message : MESSAGES.unknown;

  switch (error?.code) {
    case "EVENT_CLOSED":
      return { kind: "closed" };

    case "ALREADY_APPLIED":
      return { kind: "fields", fields: { email: MESSAGES.alreadyApplied } };

    case "CONSENT_REQUIRED":
      return { kind: "fields", fields: { agreePrivacy: pickFormFields(error.fields).agreePrivacy ?? MESSAGES.consent } };

    case "VALIDATION_ERROR": {
      const fields = pickFormFields(error.fields);
      // 칸에 붙일 수 없는 오류(허니팟 등)만 왔다면 안내 상자로
      return Object.keys(fields).length > 0 ? { kind: "fields", fields } : { kind: "form", message: serverMessage };
    }

    case "RATE_LIMITED": {
      const seconds = retryAfter ? Number.parseInt(retryAfter, 10) : NaN;
      return { kind: "form", message: MESSAGES.rateLimited(Number.isFinite(seconds) && seconds > 0 ? seconds : null) };
    }

    default:
      return { kind: "form", message: serverMessage };
  }
}
