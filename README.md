# 🌱 천지문 — 2027학년도 수능 비문학, 내 눈으로 다시 읽기

<p align="center">
  <img src="src/app/opengraph-image.png" alt="천지문 2027학년도 수능 비문학, 내 눈으로 다시 읽기 이벤트 미리보기" width="720" />
</p>

<p align="center">
  <strong>시선추적 기반 국어 비문학 학습 앱 「천지문」의 이벤트 랜딩 페이지</strong><br />
  고등학생에게 가장 중요한 <strong>수능이 끝난 시점</strong>을 이벤트로 삼고,<br />
  참여를 이어 가도록 <strong>틀린 문항 다시 풀기</strong>를 더했습니다.
</p>

<p align="center">
  <a href="https://visualcamp-landing.vercel.app"><strong>🔗 배포 페이지 보기</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-111111?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript strict" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-38BDF8?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/zod-4-3E67B1?logo=zod&logoColor=white" alt="zod 4" />
  <img src="https://img.shields.io/badge/Vitest-47%20tests-6E9F18?logo=vitest&logoColor=white" alt="Vitest 47 tests" />
  <img src="https://img.shields.io/badge/Playwright-axe%20a11y-2EAD33?logo=playwright&logoColor=white" alt="Playwright axe" />
  <img src="https://img.shields.io/badge/Vercel-Deployment%20Checks-000000?logo=vercel" alt="Vercel" />
</p>

> [!NOTE]
> 신청은 실제 API로 처리되지만 **DB 없이 서버 메모리에 저장**합니다. 저장소를 인터페이스로 분리해 두어, DB가 필요해지면 구현 하나만 바꾸면 됩니다. ([제약사항](#제약사항))

---

## ✨ 한눈에 보기

```mermaid
flowchart LR
    A["Hero<br/>올해 수능 비문학,<br/>당신의 눈은 어디서 멈췄을까"] --> B["이용 방법<br/>읽고 · 찾고 · 다시 연습"]
    B --> C["수능 이벤트<br/>타임라인 + 신청 폼"]
    C --> D["자주 묻는 질문<br/>카메라 · 대상 · 비용"]
    D --> E["마무리 CTA"]
```

| 섹션 | 역할 |
| --- | --- |
| **Hero** | 천지문의 핵심인 **시선추적이 드러나는 UI**를 첫 화면에 두었습니다. 지문 위에서 시선이 읽어 나가다 멈칫하고 되돌아가는 장면을 재생합니다. |
| **이용 방법** | 실제 앱 화면 3장으로 "지문을 읽고 → 멈춘 곳을 찾고 → 약한 유형부터 연습"을 보여 줍니다. 스크롤하면 폰을 잇는 시선 점선이 그려집니다. |
| **수능 이벤트** | STEP 1(신청 즉시: 2027학년도 수능 지문 + 시선 리포트) → STEP 2(이어서 14일 다시 풀기) 타임라인과 신청 폼을 나란히 둡니다. |
| **자주 묻는 질문** | 민감할 수 있는 사항(카메라로 얼굴을 찍는지)과 신청에 꼭 필요한 핵심(누가, 비용은)만 다룹니다. |

### 이벤트 구성

| 항목 | 내용 |
| --- | --- |
| 이름 | 2027학년도 수능 비문학, 내 눈으로 다시 읽기 |
| 신청 기간 | 2026.11.20 – 2027.01.04 (수능 다음 날부터) |
| STEP 1 · 신청 즉시 | 2027학년도 수능 비문학 지문 우선 공개, **응시자 평균 시선 패턴과 비교하는 내 시선 리포트**¹ |
| STEP 2 · 이어서 14일 | 2027.01.05 – 01.18, 틀린 문항을 3·7·14일 간격으로 다시 풀기, 완주 시 프리미엄 1개월 |
| 비용 | 무료 |

¹ 응시자 평균과 비교하는 리포트는 이 이벤트를 위해 **새로 제안하는 기능**입니다.

---

## 🎯 기획 의도

### 이벤트를 이렇게 만든 이유

1. **수능이 끝난 시점을 이벤트로.** 고등학생에게 가장 중요한 시험인 수능이 막 끝났을 때, 올해 수능 비문학 지문을 직접 다시 읽어 보는 경험이 가장 강한 계기가 된다고 보았습니다. (STEP 1: 지문 공개 + 내 시선 리포트)
2. **참여를 이어 가도록 틀린 문항 다시 풀기.** 한 번 보고 끝나지 않게, 틀린 문항을 3·7·14일 간격(3일 뒤·일주일 뒤·2주 뒤)으로 다시 푸는 14일 과정을 더하고 완주 보상(프리미엄 1개월)을 두었습니다. (STEP 2)

### 타깃 사용자

| 구분 | 내용 |
| --- | --- |
| **주 타깃** | **예비 고3** (2028 수능 응시 예정). 막 끝난 수능 지문을 "내년의 나"가 미리 읽어 보는 시점이 가장 강한 계기라, 모든 메시지를 이 사용자 기준으로 썼습니다. |
| 함께 받는 대상 | 예비 고1·고2, N수생 |

### 톤

- **해요체로 차분하고 친근하게.** "1등급 보장" 같은 과장은 쓰지 않습니다.
- 수험생에게 익숙한 장면(시험지, 지문 상자, 형광펜)을 빌려 와 설명보다 **보여 주기**로 전달합니다.

### 주요 결정과 이유

| 결정 | 이유 |
| --- | --- |
| **메시지를 "시간"에 초점** | 국어, 특히 지문이 긴 비문학은 늘 시간과의 싸움이라고 느꼈습니다. 그리고 한 번에 눈에 들어오지 않아 같은 문장을 다시 읽게 되는 경우가 많았습니다. 이 경험을 포인트로 잡아 "비문학 시간이 모자란 이유, 다시 읽는 데 있어요"라는 메시지로 시선추적의 필요를 연결했습니다. |
| **이벤트 초점을 막 치른 수능에** | "다시 풀기 챌린지"보다 "방금 본 시험을 내 눈으로 다시 읽기"가 훨씬 강한 계기입니다. 다시 풀기는 받은 리포트로 이어 가는 다음 단계(STEP 2)로 두었습니다. |
| **Hero에 시선추적이 드러나는 UI** | 천지문의 핵심이라고 생각한 시선추적을 첫 화면에서 바로 느낄 수 있도록, 지문 위에서 시선이 움직이는 UI를 직접 만들어 보았습니다. 지문은 실제 기출(2013학년도 6월 모의평가 「태양빛의 산란」)을 인용하고 출처를 밝혔습니다. |
| **이용 방법은 실제 앱 화면** | "실제로 이런 앱"이라는 신뢰가 중요해 실제 앱 캡처를 썼습니다. |
| **앱 보라 + 새싹 초록 포인트** | 실제 앱이 보라색 계열이라 페이지도 맞추고자 했습니다. 초록은 마스코트의 새싹 같은 성장 표현에만 남겼습니다. |
| **제목은 Pretendard, 설명은 나눔스퀘어라운드** | 결국 수능과 공부에 관한 이야기라 제목에는 무게감을 주고, 설명 문장은 타깃(고등학생)에 맞게 좀 더 둥글고 친근한 느낌으로 표현했습니다. |
| **모션은 의미 있는 곳에서만** | Hero와 이용 방법에서, 내용을 보는 순서를 마치 시선이 따라가는 듯한 효과로 표현하고 싶었습니다. Hero 재생은 화면에 들어올 때마다 한 번(약 4초)으로 끝나고, 이용 방법의 효과는 스크롤에 맞춰 움직입니다. |
| **DB 대신 인메모리 저장소 + 인터페이스 분리** | 이벤트 신청 하나를 처리하는 데 DB 운영 부담은 과합니다. 대신 저장소를 인터페이스(`ApplicationRepository`)로 나눠, 테스트는 주입한 저장소로 돌리고 운영 전환 시 구현만 바꾸게 했습니다. |

---

## ⚙️ API 설계

### 엔드포인트

```http
POST /api/events/{eventId}/applications
Content-Type: application/json
```

```json
{
  "name": "김천지",
  "email": "student@example.com",
  "grade": "PRE_HIGH3",
  "agreePrivacy": true,
  "agreeMarketing": false,
  "website": ""
}
```

| 필드 | 필수 | 규칙 |
| --- | --- | --- |
| `name` | O | 앞뒤 공백 제거 후 2–20자 |
| `email` | O | 공백 제거·소문자 정규화 후 최대 254자, 이메일 형식 |
| `grade` | O | `PRE_HIGH1` · `PRE_HIGH2` · `PRE_HIGH3` · `N_SU` |
| `agreePrivacy` | O | `false`면 `CONSENT_REQUIRED` |
| `agreeMarketing` | - | 기본 `false` |
| `website` | - | 허니팟(화면에 숨김). 값이 있으면 저장하지 않고 201 |

정의되지 않은 필드는 무시합니다. 같은 zod 스키마를 **서버와 신청 폼이 함께** 써서 검증 규칙이 어긋나지 않습니다.

### 응답

- 성공: `201 { "id": string, "createdAt": ISO-8601 }`
- 오류: 항상 같은 모양 — `{ "error": { "code", "message", "fields"? } }`. 메시지는 폼에 그대로 보여 줄 수 있는 한국어 문장입니다.

<details>
<summary><strong>오류 코드 전체 보기</strong></summary>

| 상황 | 상태 | code |
| --- | --- | --- |
| JSON 파싱 실패, 본문이 객체 아님 | 400 | `INVALID_BODY` |
| Content-Type이 JSON 아님 | 415 | `UNSUPPORTED_MEDIA_TYPE` |
| 본문 10KB 초과 | 413 | `PAYLOAD_TOO_LARGE` |
| 필드 검증 실패 | 422 | `VALIDATION_ERROR` + `fields` |
| 필수 동의 없음 | 422 | `CONSENT_REQUIRED` + `fields.agreePrivacy` |
| 없는 이벤트 | 404 | `EVENT_NOT_FOUND` |
| 신청 기간 아님 | 409 | `EVENT_CLOSED` |
| 같은 이벤트·같은 이메일 | 409 | `ALREADY_APPLIED` |
| 같은 IP 분당 5회 초과 | 429 | `RATE_LIMITED` + `Retry-After` |
| 예상치 못한 오류 | 500 | `INTERNAL_ERROR` (내부 정보는 응답에 노출하지 않음) |

</details>

### 처리 순서

앞 단계에서 실패하면 뒤는 실행하지 않습니다. 비용이 싼 검사부터, 남용 방지를 가장 먼저 둡니다.

```mermaid
flowchart LR
    A[요청 제한<br/>IP 분당 5회] --> B[이벤트 조회]
    B --> C[Content-Type]
    C --> D[본문 크기 10KB]
    D --> E[JSON·객체]
    E --> F[스키마 검증·정규화]
    F --> G{허니팟?}
    G -- 값 있음 --> H[저장 없이 201]
    G -- 비어 있음 --> I[기간 → 동의 → 저장]
    I --> J[201]
```

### 계층 구조

```text
route.ts → container.ts → handler.ts → service.ts → repository.ts
 (POST)     (의존성 조립)    (HTTP 처리)   (비즈니스 규칙)  (저장소 인터페이스)
```

| 파일 | 책임 |
| --- | --- |
| `app/api/events/[eventId]/applications/route.ts` | `POST`만 내보냅니다 |
| `lib/applications/container.ts` | 실제 의존성 조립: 현재 시각, UUID, 인메모리 저장소, 요청 제한 |
| `lib/applications/handler.ts` | 위 처리 순서. **의존성을 주입받는 팩토리**라 테스트에서 시각·ID·저장소를 바꿔 끼웁니다 |
| `lib/applications/service.ts` | 신청 기간 → 필수 동의 → 저장. 실패는 예외 대신 결과 타입으로 돌려줍니다 |
| `lib/applications/memory-repository.ts` | (이벤트, 이메일) 유일. 중복 확인과 저장을 한 번에(DB unique 제약과 같은 의미) |
| `lib/http/errors.ts` | 모든 오류 응답이 거치는 한 곳 |

### 제약사항

- **저장은 서버 메모리**입니다. 서버가 재시작되거나 Vercel에서 다른 인스턴스가 요청을 받으면 신청 기록과 요청 제한 기록이 이어지지 않습니다. 운영에서는 `ApplicationRepository` 구현을 DB(또는 KV)로, 요청 제한을 공유 저장소로 바꾸면 됩니다.
- 요청 제한은 **접속한 사람의 IP 주소(인터넷 주소)마다** 1분에 5번까지 셉니다. Vercel처럼 앞단 서버(프록시)를 거쳐 들어오면 실제 접속 주소는 요청 머리글 `x-forwarded-for`에 담겨 오므로 그 값을 먼저 읽습니다.

---

## 🧪 테스트

| 종류 | 도구 | 개수 | 확인하는 것 |
| --- | --- | --- | --- |
| API | Vitest | 26 | 성공, 요청 형식(400·413·415), 필드 검증(422), 동의, 중복(409), 기간 경계, 없는 이벤트, 허니팟, 요청 제한(429) |
| 단위 | Vitest | 21 | 서버 응답 → 폼 상태 해석, 요청 제한, 날짜 표시(KST), 시선 재생 데이터 |
| 브라우저 | Playwright + axe | 6종 (375·1280px) | 375·1280px에서 WCAG 2.1 A·AA 위반 0건, 키보드 포커스가 고정 헤더·하단 CTA에 가리지 않음, 본문 바로가기 |

테스트는 실행 날짜와 무관합니다. 현재 시각·ID·저장소를 주입받기 때문입니다.

---

## 🚦 CI/CD

```mermaid
flowchart LR
    P[main에 push] --> L[lint] --> T[typecheck] --> U[test<br/>Vitest] --> B[build] --> A[test:a11y<br/>Playwright + axe]
    A --> C{CI 통과?}
    C -- 예 --> V[Vercel 프로덕션 반영]
    C -- 아니오 --> X[배포 보류]
```

| 단계 | 이유 |
| --- | --- |
| 빠르게 실패하는 순서 | lint·typecheck(수 초)를 먼저 돌려 오래 걸리는 build·브라우저 검사 전에 걸러 냅니다 |
| `test` | API·단위 테스트 47개 |
| `build` | 프로덕션 빌드가 실제로 되는지 확인 |
| `test:a11y` | 빌드 결과를 띄워 접근성·키보드 포커스를 검사. 디자인을 고치다 대비나 포커스가 깨지면 여기서 잡힙니다 |
| **Vercel Deployment Checks** | Vercel Git 연동에 GitHub Actions `ci` 작업을 배포 조건으로 걸어, **CI를 통과한 커밋만 프로덕션에 반영**됩니다 |

- 같은 브랜치에 새 푸시가 오면 이전 실행은 취소합니다 (`concurrency`).
- 혼자 작업하는 저장소라 브랜치·PR 없이 `main` 하나로 운영하고, 푸시 전에 로컬에서 `npm run verify`로 CI와 같은 검사를 돌립니다.

---

## 🚀 실행 방법

### 준비

- Node.js **22 이상**
- npm

### 개발 서버

```bash
npm ci
npm run dev        # http://localhost:3000
```

### 신청 API 직접 호출

```bash
curl -X POST http://localhost:3000/api/events/csat-2027-gaze-report/applications \
  -H "Content-Type: application/json" \
  -d '{"name":"김천지","email":"student@example.com","grade":"PRE_HIGH3","agreePrivacy":true}'
```

### 검사

| 목적 | 명령 |
| --- | --- |
| 린트 / 타입 / 테스트 / 빌드 | `npm run lint` · `npm run typecheck` · `npm run test` · `npm run build` |
| 접근성 검사 (빌드 후) | `npx playwright install chromium` (처음 한 번) → `npm run test:a11y` |
| **CI와 같은 조건 전체 검증** | `npm run verify` |
| 빌드 산출물 정리 | `npm run clean` |

---

## 📁 폴더 구조

```text
src/
├── app/                       # Next.js 라우트: page, layout, 메타데이터(아이콘·OG), API 라우트
├── assets/images/             # 이용 방법에 쓰는 실제 앱 캡처 (정적 import: 크기·흐린 미리보기 자동)
├── components/
│   ├── sections/              # 페이지 섹션: Header, Hero, How, Event, Faq, CtaBand, Footer, MobileCta
│   ├── application/           # 신청 폼 화면 + 폼 로직 훅
│   ├── gaze/                  # 시선 비주얼: Hero 재생 카드, 이용 방법 점선, 재생 데이터·훅
│   └── ui/                    # 공통 부품: Button, Chip, Container, SectionHeading …
└── lib/                       # 화면이 아닌 로직 (도메인별)
    ├── applications/          # 신청: schema · handler · service · repository · container · response
    ├── events/                # 이벤트 정의·날짜 표시
    └── http/                  # 공통: 오류 응답, 요청 제한
tests/                         # Vitest: api/, lib/
e2e/                           # Playwright: 접근성·키보드 포커스
docs/GUIDE.md                  # 결정·API 명세·진행 순서·변경 기록
```

**나누는 기준**: 화면은 페이지 조각(`sections`)·기능(`application`, `gaze`)·공통 부품(`ui`)으로, 로직은 도메인별(`lib/*`)로 나눴습니다. 한 곳에서만 쓰는 값은 쓰는 곳 옆에 둡니다.

---

## 🤖 작업 방식

- 결정과 이유, API 명세, 진행 순서를 [`docs/GUIDE.md`](docs/GUIDE.md) 한 곳에 두고, 방향이 바뀔 때마다 변경 기록을 남겼습니다.
- AI 코딩 도구(Claude Code)와 함께 작업했습니다. 단계마다 **설계 요지 확인 → 구현 → 실행 검증(lint·타입·테스트·빌드·브라우저 캡처) → 커밋** 순서를 지켰고, 버전·API 문법은 공식 문서로 확인했습니다.

## 🔤 글꼴·이미지 출처

- [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL) · [나눔스퀘어라운드](https://hangeul.naver.com) (네이버) · Noto Serif KR (Google Fonts, SIL OFL)
- 지문: 2013학년도 6월 모의평가 국어 「태양빛의 산란」 일부 인용
- 앱 화면·마스코트: 천지문 앱
