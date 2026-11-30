import { describe, expect, it } from "vitest";
import { interpretResponse, MESSAGES } from "@/lib/applications/server-errors";

const error = (code: string, extra: Record<string, unknown> = {}) => ({
  error: { code, message: `${code} 메시지`, ...extra },
});

describe("interpretResponse (폼이 서버 응답을 해석하는 방식)", () => {
  it("201이면 완료 화면", () => {
    expect(interpretResponse(201, { id: "x", createdAt: "t" })).toEqual({ kind: "success" });
  });

  it("EVENT_CLOSED면 기간 안내 화면", () => {
    expect(interpretResponse(409, error("EVENT_CLOSED"))).toEqual({ kind: "closed" });
  });

  it("ALREADY_APPLIED면 이메일 칸에 메시지", () => {
    expect(interpretResponse(409, error("ALREADY_APPLIED"))).toEqual({
      kind: "fields",
      fields: { email: MESSAGES.alreadyApplied },
    });
  });

  it("CONSENT_REQUIRED면 동의 칸에 서버 메시지", () => {
    const body = error("CONSENT_REQUIRED", { fields: { agreePrivacy: "동의해 주세요" } });
    expect(interpretResponse(422, body)).toEqual({ kind: "fields", fields: { agreePrivacy: "동의해 주세요" } });
  });

  it("VALIDATION_ERROR면 폼에 있는 칸의 오류만 칸에 붙인다", () => {
    const body = error("VALIDATION_ERROR", { fields: { name: "이름 오류", website: "허니팟", _root: "루트" } });
    expect(interpretResponse(422, body)).toEqual({ kind: "fields", fields: { name: "이름 오류" } });
  });

  it("VALIDATION_ERROR인데 칸에 붙일 오류가 없으면 안내 상자", () => {
    const body = error("VALIDATION_ERROR", { fields: { website: "허니팟" } });
    expect(interpretResponse(422, body)).toEqual({ kind: "form", message: "VALIDATION_ERROR 메시지" });
  });

  it("RATE_LIMITED면 Retry-After 초를 안내 상자에", () => {
    expect(interpretResponse(429, error("RATE_LIMITED"), "42")).toEqual({
      kind: "form",
      message: MESSAGES.rateLimited(42),
    });
  });

  it("INTERNAL_ERROR 등 그 밖의 오류는 서버 메시지를 안내 상자에", () => {
    expect(interpretResponse(500, error("INTERNAL_ERROR"))).toEqual({ kind: "form", message: "INTERNAL_ERROR 메시지" });
  });

  it("응답 본문을 해석할 수 없으면 일반 오류 안내", () => {
    expect(interpretResponse(502, null)).toEqual({ kind: "form", message: MESSAGES.unknown });
  });
});
