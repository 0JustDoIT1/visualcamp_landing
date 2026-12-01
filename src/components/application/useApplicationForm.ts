"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { applicationSchema } from "@/lib/applications/schema";
import { interpretResponse, MESSAGES, type FormField } from "@/lib/applications/response";

/** 스키마에 기본값·정규화가 있어 입력 타입과 검증 후 타입이 다르다. */
export type ApplicationFormInput = z.input<typeof applicationSchema>;
export type ApplicationFormOutput = z.output<typeof applicationSchema>;

/** idle: 입력 중(신청 성공 후에도 폼을 비워 그대로 둔다) / closed: 신청 기간이 아님 */
export type FormStatus = "idle" | "closed";

const DEFAULT_VALUES: ApplicationFormInput = {
  name: "",
  email: "",
  grade: "PRE_HIGH3",
  agreePrivacy: false,
  agreeMarketing: false,
  website: "",
};

/**
 * 신청 폼 로직: 입력값·클라이언트 검증·제출·서버 응답 처리·상태 전환.
 * 컴포넌트(ApplicationForm)는 이 훅이 주는 값으로 그리기만 한다.
 * 검증 기준은 서버이며, 클라이언트 검증은 같은 스키마로 미리 알려 주는 UX다.
 */
export function useApplicationForm(eventId: string) {
  const form = useForm<ApplicationFormInput, unknown, ApplicationFormOutput>({
    resolver: zodResolver(applicationSchema),
    defaultValues: DEFAULT_VALUES,
    // 제출할 때 전체를 검사하고, 그 뒤로는 고치는 칸만 다시 검사한다.
    mode: "onSubmit",
    reValidateMode: "onChange",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const showFieldErrors = (fields: Partial<Record<FormField, string>>) => {
    Object.entries(fields).forEach(([field, message], index) => {
      form.setError(field as FormField, { type: "server", message }, { shouldFocus: index === 0 });
    });
  };

  const onSubmit = form.handleSubmit(async (values) => {
    setFormError(null);

    // 필수 동의는 서버(service)가 최종 판단하지만, 요청 전에 미리 알려 준다.
    if (!values.agreePrivacy) {
      showFieldErrors({ agreePrivacy: MESSAGES.consent });
      return;
    }

    let response: Response;
    try {
      response = await fetch(`/api/events/${eventId}/applications`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
    } catch {
      setFormError(MESSAGES.network);
      return;
    }

    const body: unknown = await response.json().catch(() => null);
    const outcome = interpretResponse(response.status, body, response.headers.get("Retry-After"));

    switch (outcome.kind) {
      case "success":
        // 랜딩 페이지라 폼을 완료 화면으로 바꾸지 않고, 토스트로 알린 뒤 폼을 비운다.
        // 같은 이메일로 다시 내면 서버가 "이미 신청했어요"로 막는다 (중복 저장 없음).
        toast.success("수능 비문학 다시 읽기에 신청됐어요", {
          description: "올해 수능 지문과 시선 리포트를 앱에서 확인해 보세요.",
        });
        form.reset(DEFAULT_VALUES);
        break;
      case "closed":
        setStatus("closed");
        break;
      case "fields":
        showFieldErrors(outcome.fields);
        break;
      case "form":
        setFormError(outcome.message);
        break;
    }
  });

  return {
    form,
    status,
    formError,
    onSubmit,
    isSubmitting: form.formState.isSubmitting,
  };
}
