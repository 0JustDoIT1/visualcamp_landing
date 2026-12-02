# 천지문 랜딩페이지 진행 가이드

빈 폴더에서 시작해 배포까지, 위에서부터 순서대로 진행하는 문서다.
- **[직접]** 표시 단계는 터미널이나 브라우저에서 직접 한다.
- **[Claude]** 표시 단계는 VS Code의 Claude에게 맡긴다. 요청 문구가 함께 적혀 있다.
- 끝난 단계는 `- [ ]`를 `- [x]`로 바꾼다.

---

## 0. 작업 방법

| 상황 | 방법 |
| --- | --- |
| 이 문서의 단계 진행 | `/step B3` (모든 [Claude] 단계 공통) |
| 이 문서에 없는 요청 | `/refine 칩 선택 UI를 키보드로도 조작하게` |
| 방향이 바뀜 | `/refine`으로 요청 → 이 문서 해당 부분과 5장 변경 기록이 함께 갱신됨 |

- Claude의 규칙은 루트 `CLAUDE.md`에 있다 (한 단계씩, 코드 전 설계 요지 승인, 범위 밖 수정·새 패키지 금지, 보고 형식).
- 위험 명령 차단과 확인 창은 `.claude/settings.json`이 맡는다. 커밋·푸시·패키지 설치는 확인 창이 뜬다.
- `/step`은 **[직접]** 단계를 대신 실행하지 않고 할 일만 안내한다.

---

## 1. 프로젝트 요약

### 무엇을 만드나
시선추적 기반 국어 비문학 학습 앱 **천지문**의 랜딩페이지와 이벤트 신청 기능.
첫 화면에서 서비스가 무엇인지 이해시키고, 이벤트 신청으로 이어지게 한다.

### 타깃과 톤
| 구분 | 내용 |
| --- | --- |
| 주 타깃 | 예비 고3 (2028 수능 응시 예정). 모든 메시지의 기준 |
| 폼에서만 받음 | 예비 고1, 예비 고2, N수생 (중학생 이하는 받지 않음: 만 14세 미만은 법정대리인 동의 필요) |
| 보조 | 학부모 (FAQ에서 대응) |
| 톤 | 해요체로 차분하고 친근하게. "1등급 보장" 같은 과장 금지 |

### 이벤트
| 항목 | 내용 |
| --- | --- |
| ID | `csat-2027-gaze-report` |
| 이름 | 2027학년도 수능 비문학, 내 눈으로 다시 읽기 |
| 신청 기간 | 2026-11-20 00:00 KST(포함, 수능 다음 날) ~ 2027-01-05 00:00 KST(미포함) |
| STEP 1 · 신청 즉시 | 올해 수능 비문학 지문 우선 공개 + 응시자 평균 시선 패턴과 비교한 내 시선 리포트 (신규 제안 기능, README에 명시) |
| STEP 2 · 이어서 14일 | 2027-01-05 ~ 01-18, 다시 물 주기(3·7·14일 간격 복습)로 틀린 문항 복습, 완주 시 프리미엄 1개월 |
| 참여 비용 | 무료 (신청·14일 다시 풀기 참여 모두) |

### 페이지 구성 (단일 페이지 `/`)
| 순서 | 섹션 | 내용 |
| --- | --- | --- |
| - | Header | 스크롤 시 고정, CTA 유지 |
| 1 | Hero | "올해 수능 비문학, 당신의 눈은 어디서 멈췄을까." + 설명 "비문학 시간이 모자란 이유, 다시 읽는 데 있어요." + 지문 위 시선 재생 카드 + CTA `수능 비문학 다시 읽기 신청` + 보조 링크 `앱 살펴보기` |
| 2 | How | Hero 카드가 짚은 문제의 해결을 실제 앱 화면으로: STEP 01 지문을 읽어요(홈, 5개 분야 칩) → 02 멈춘 곳을 찾아요(읽기 코칭, "시선 추적 중") → 03 약한 유형부터 연습해요(이번 주 학습 방향). 좌우 번갈아 패널 + 폰 화면. 다시 물 주기는 Event STEP 2가 맡음 (카메라 안내는 FAQ에만) |
| 3 | Event | STEP 1 → 2 타임라인 + 신청 폼 |
| 4 | FAQ | 카메라로 얼굴을 찍나요? / 누가 신청할 수 있나요? / 비용이 드나요? (Event와 겹치는 일정·혜택은 반복하지 않음) |
| - | Footer | |

### 디자인 원칙
| 요소 | 규칙 |
| --- | --- |
| 컬러 | 앱 보라 주색: 보라 CTA(흰 글자), 짙은 보라 띠·푸터, 연한 보라 Hero 띠·패널·칩, 강조 그래픽(시선 점·경로·포커스)도 보라. 새싹 초록(마스코트 잎)은 로고·새싹·잎 장식에만. 토큰: primary·navy·accent·accent-text·accent-soft·highlight·sprout |
| 타이포 | Pretendard 메인(제목·버튼·메뉴·라벨), 설명 문장만 나눔스퀘어라운드 400(`font-round`, 네이버 공식 CDN), 지문은 명조 계열. 제목은 700 + 자간 -2%, 보조 라벨은 보통 굵기 |
| 간격 | 4/8 기반 스케일, 섹션 간격 일관 |
| 모션 | Hero 시선 재생은 화면에 들어올 때마다 1회(반복 없음). How 점선·등장·떠 있는 카드는 스크롤 연동(자동 재생 아님). FAQ 펼침은 열림·닫힘 같은 전환(0.35초). `prefers-reduced-motion`이면 완성 상태·전환 없음. 나머지는 hover·focus 전환만 |
| 비주얼 | Hero는 직접 만든 지문 카드(시선 재생), How는 실제 앱 캡처를 폰 외곽선 안에(상태바 잘라 냄) |
| 접근성 | focus-visible 링, 대비 AA, 폼 오류는 `aria-live` |

### 기술 결정
| 항목 | 결정 |
| --- | --- |
| 런타임 | Node 22 |
| 프레임워크 | Next.js 16 (App Router, `src/` 디렉터리, `@/*` → `./src/*`) |
| 언어·스타일 | TypeScript strict, Tailwind CSS 4 |
| 검증 | zod 4 (클라이언트 폼과 서버가 같은 스키마 공유) |
| 폼 | react-hook-form + @hookform/resolvers (zod 스키마 그대로 연결, 서버 `fields` 오류는 `setError`로 칸에 표시) |
| 알림 | sonner (신청 완료 토스트. 기본 스타일 끄고 토큰으로, 헤더 아래 가운데. 완료 화면은 폼 카드가 그대로 맡음) |
| 테스트 | Vitest 5 (API·순수 함수), Playwright + @axe-core/playwright (접근성 자동 검사: 프로덕션 빌드를 375·1280px에서 axe WCAG 2.1 A·AA 위반 0건, 키보드 포커스 가림 없음) |
| 저장소 | DB 없음. 인메모리 저장소 (인터페이스로 분리) |
| 아이콘 | 아이콘 라이브러리 쓰지 않음. 순서는 번호, 그림은 SVG 직접 작성 |
| 상태관리 | 컴포넌트 지역 상태만. 전역 상태 라이브러리(zustand 등)·서버 상태 캐시는 쓰지 않음 (공유할 상태가 없음) |
| CI | GitHub Actions: lint → typecheck → test → build → test:a11y |
| 배포 | Vercel Git 연동. CI를 Deployment Check로 걸어 통과한 빌드만 프로덕션 반영 |
| 브랜치 | `main` 하나. 작업 브랜치·PR 없이 커밋 후 `main`에 푸시. 푸시 전 `npm run verify`로 로컬 검증 |
| 개발 환경 | Windows + Git Bash. CI·Vercel은 Linux라서 파일명 대소문자를 import와 정확히 맞춘다 |

### 하지 않는 것
DB 연동, 로그인·신청 조회, 관리자 페이지, 확인 이메일 발송, 휴대폰 번호 수집, 연령 확인 필드(대상이 예비 고1 이상), 사용자 흐름 전체 E2E 테스트(신청 제출 등. E2E는 접근성 검사에만 쓴다).

---

## 2. API 명세

`POST /api/events/{eventId}/applications`

### 요청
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
| name | O | 앞뒤 공백 제거 후 2–20자 |
| email | O | 공백 제거·소문자 정규화 후 최대 254자, 이메일 형식 |
| grade | O | `PRE_HIGH1` / `PRE_HIGH2` / `PRE_HIGH3` / `N_SU` |
| agreePrivacy | O | boolean. `false`면 `CONSENT_REQUIRED` |
| agreeMarketing | - | boolean, 기본 `false` |
| website | - | 허니팟(화면에 숨김). 값이 있으면 저장하지 않고 201 응답 |

정의되지 않은 필드는 무시한다.

### 응답
- 성공: `201 { "id": string, "createdAt": ISO-8601 }`
- 오류: 항상 `{ "error": { "code", "message", "fields"? } }`. `fields`는 필드별 오류가 있을 때만, 필드마다 메시지 하나.

| 상황 | 상태 | code |
| --- | --- | --- |
| JSON 파싱 실패, 본문이 객체 아님 | 400 | `INVALID_BODY` |
| Content-Type이 JSON 아님 | 415 | `UNSUPPORTED_MEDIA_TYPE` |
| 본문 10KB 초과 | 413 | `PAYLOAD_TOO_LARGE` |
| 필드 검증 실패 | 422 | `VALIDATION_ERROR` + `fields` |
| `agreePrivacy`가 `false` | 422 | `CONSENT_REQUIRED` + `fields.agreePrivacy` |
| 없는 이벤트 | 404 | `EVENT_NOT_FOUND` |
| 신청 기간 아님 | 409 | `EVENT_CLOSED` |
| 같은 이벤트·같은 이메일 | 409 | `ALREADY_APPLIED` |
| 같은 IP 분당 5회 초과 | 429 | `RATE_LIMITED` + `Retry-After`(초) |
| 예상치 못한 오류 | 500 | `INTERNAL_ERROR` (서버 로그만, 내부 정보 노출 금지) |

메시지는 한국어로, 폼에 그대로 보여 줄 수 있는 문장으로 쓴다.

### 처리 순서
앞에서 실패하면 뒤는 실행하지 않는다.
1. rate limit (IP: `x-forwarded-for` 첫 주소 → `x-real-ip` → `"unknown"`)
2. 이벤트 조회
3. Content-Type 확인
4. 본문 크기 확인
5. JSON 파싱, 객체 여부 확인
6. 스키마 검증·정규화
7. 허니팟 → 값이 있으면 저장 없이 201
8. 비즈니스 규칙: 신청 기간 → 필수 동의 → 저장(중복이면 실패)
9. 201 응답

### 파일 구조와 책임
```text
src/
├─ app/api/events/[eventId]/applications/route.ts   POST만 export (조립된 핸들러)
└─ lib/
   ├─ events/events.ts             이벤트 상수, 조회, 신청 기간 판정
   ├─ applications/
   │  ├─ schema.ts                 zod 스키마·정규화, 필드 오류 변환. 폼과 공유
   │  ├─ repository.ts             저장소 인터페이스, Application 타입
   │  ├─ memory-repository.ts      인메모리 구현 ((eventId, email) 유일)
   │  ├─ service.ts                기간 → 동의 → 저장
   │  ├─ handler.ts                처리 순서 1~9. 의존성을 주입받는 팩토리
   │  ├─ container.ts              실제 의존성 조립 (현재 시각, UUID, 저장소, rate limiter)
   │  └─ response.ts               (클라이언트) 서버 응답 → 폼 상태 해석. 폼 훅이 사용
   └─ http/
      ├─ errors.ts                 오류 코드 → 상태·메시지, 오류 응답 생성
      └─ rate-limit.ts             고정 윈도우 rate limiter, IP 추출
```
의존 방향: route → container → handler → service → repository. 역방향 import 금지.

화면 쪽 구성 (참고):
```text
src/
├─ app/                            page·layout·메타데이터(아이콘·OG)·API 라우트
├─ assets/images/                  How에 쓰는 실제 앱 캡처 (정적 import: 크기·흐린 미리보기 자동, 파일명 해시)
└─ components/
   ├─ sections/                    페이지 섹션 (Header, Hero, How, Event, Faq, CtaBand, Footer, MobileCta)
   ├─ application/                 신청 폼 화면(ApplicationForm) + 폼 로직 훅(useApplicationForm)
   ├─ gaze/                        시선 비주얼 (Hero 재생 카드, How 곡선, 재생 데이터·훅)
   └─ ui/                          공통 부품 (Button, Chip, Container, SectionHeading, Sprout, Leaves)
```

### 설계 원칙
- **현재 시각·ID·저장소는 주입받는다.** 테스트가 실행 날짜와 무관해야 한다. `new Date()`·`crypto.randomUUID()` 직접 호출은 `container.ts`와 허니팟 응답에서만.
- **중복 확인과 저장은 한 번의 `save`로.** 조회와 저장을 나누지 않는다 (DB unique 제약과 같은 의미).
- **도메인 실패는 결과 타입으로 반환.** 예외는 예상치 못한 오류에만.
- **스키마는 형태·범위만**, 동의·기간·중복은 service가 판단.
- **오류 응답은 `errors.ts` 한 곳을 거친다.**
- 이벤트 조회 시 `toString`, `__proto__` 같은 객체 기본 속성이 이벤트로 잡히지 않게 한다.
- 개발 서버 HMR에서 저장소가 초기화되지 않도록 런타임 저장소는 `globalThis`에 둔다.

### 알려진 제약
인메모리 저장소와 rate limit은 서버리스 인스턴스끼리 공유되지 않는다. 중복 방지·요청 제한은 같은 인스턴스 안에서만 보장된다. README에 한 줄로 적는다.

---

## 3. 진행 순서

### Phase A. 프로젝트 준비 (11/26–27)

- [x] **A1. 환경 확인 [직접]**
  ```bash
  node -v      # v22.x
  git --version
  gh --version # 없어도 됨 (A4에서 웹으로 대체)
  ```

- [x] **A2. 프로젝트 생성 [직접]**
  `visualcamp_landing` 폴더가 이미 있으면(가드레일 파일 등) 다른 곳으로 옮겨 둔다. create-next-app은 비어 있지 않은 폴더에 만들지 않는다.
  ```bash
  cd /d/Project
  npx create-next-app@16 visualcamp_landing \
    --ts --eslint --tailwind --app --src-dir --import-alias "@/*" --use-npm
  cd visualcamp_landing
  code .
  ```
  확인: `src/app/`이 있고, `tsconfig.json`의 `paths`가 `"@/*": ["./src/*"]`, `npm run dev`로 기본 페이지가 열림

- [x] **A3. 의존성과 스크립트 [직접]**
  ```bash
  npm i -E zod@4
  npm i -D -E vitest@5 @types/node@22
  npm pkg set scripts.lint="eslint ."
  npm pkg set scripts.typecheck="next typegen && tsc --noEmit"
  npm pkg set scripts.test="vitest run"
  npm pkg set engines.node=">=22"
  npm pkg set scripts.clean="node -e \"for (const p of ['.next','next-env.d.ts','tsconfig.tsbuildinfo']) require('fs').rmSync(p,{recursive:true,force:true})\""
  npm pkg set scripts.verify="npm run clean && npm run lint && npm run typecheck && npm run test && npm run build"
  ```
  - `@types/node`를 22로 맞추는 이유: create-next-app 기본값(20)이 vitest가 요구하는 범위와 맞지 않아 설치가 실패한다.
  - `typecheck`에 `next typegen`을 붙이는 이유: `next-env.d.ts`와 라우트 타입은 gitignore 대상이라 CI에는 없다. 먼저 생성해야 CI에서도 통과한다.
  - `clean`·`verify`: CI처럼 생성 파일이 없는 상태에서 전체 검사를 돌린다. Claude는 `rm -rf`가 막혀 있어서 이 스크립트로 정리한다.
  - `-E`: `^` 없이 설치된 정확한 버전으로 고정한다.
  - `--legacy-peer-deps`나 `--force`는 쓰지 않는다.

  확인: `npx vitest --version`, `npm run typecheck`

- [x] **A4. GitHub 저장소 [직접]**
  ```bash
  # 가드레일 파일 복사: CLAUDE.md, .claude/, .gitattributes → 루트 / GUIDE.md → docs/GUIDE.md
  # CLAUDE.md가 이미 있으면 덮어쓴다 (가드레일 CLAUDE.md가 @AGENTS.md를 불러온다)
  echo ".claude/settings.local.json" >> .gitignore
  git add --renormalize .
  git branch -M main
  git add .
  git commit -m "chore: init next.js project"
  gh repo create visualcamp_landing --private --source=. --push
  ```
  `gh`가 없으면 GitHub 웹에서 빈 저장소를 만들고 `git remote add origin <URL>` → `git push -u origin main`.

- [x] **A5. Vercel 연결 [직접]**
  1. vercel.com → Add New → Project → `visualcamp_landing` Import → Deploy
  2. 목록에 없으면 Adjust GitHub App Permissions에서 저장소 접근 허용
  3. Settings → Git → Production Branch가 `main`인지 확인

  확인: 배포 URL에서 기본 페이지가 열림

### Phase B. 이벤트 신청 API (11/28–30)

각 단계의 기준은 2장이다.

- [x] **B1. Vitest 설정 [Claude]**
  - 요청: `/step B1`
  - 수정 대상: `vitest.config.mts`
  - 내용: `@` 별칭 → `./src` (플러그인 없이 `resolve.alias`), 환경 `node`, 대상 `tests/**/*.test.ts`. 확장자는 `.mts` (프로젝트가 CommonJS로 취급되어 `.ts`면 ESM 경고가 난다)
  - 완료 기준: `npx vitest run` → "No test files found" (테스트가 아직 없으므로 정상. 이때 종료 코드 1도 정상이며, B8 전까지 `npm run test` 실패는 무시한다)

- [x] **B2. 이벤트 정의 [Claude]**
  - 수정 대상: `src/lib/events/events.ts`
  - 내용: 1장 이벤트 하나를 상수로 정의. `findEvent(eventId)`, `isEventOpen(event, now)`. 시각은 `+09:00` 고정 (Vercel 서버는 UTC)
  - 완료 기준: `npm run typecheck`

- [x] **B3. 입력 스키마 [Claude]**
  - 수정 대상: `src/lib/applications/schema.ts`
  - 내용: 2장 요청 표대로. 학년은 상수 배열로 export(폼 재사용). 이메일은 정규화 후 형식 검사(`" A@b.com "` 통과). 필드 오류를 `{ 필드: 첫 메시지 }`로 바꾸는 함수 포함
  - 완료 기준: `npm run typecheck`

- [x] **B4. 저장소 [Claude]**
  - 수정 대상: `src/lib/applications/repository.ts`, `memory-repository.ts`
  - 내용: `save(application)` → 성공 또는 `DUPLICATE`, `count(eventId)`. `Application`은 입력에서 `website`를 뺀 것 + `id`, `eventId`, `createdAt`
  - 완료 기준: `npm run typecheck`

- [x] **B5. 서비스 [Claude]**
  - 수정 대상: `src/lib/applications/service.ts`
  - 내용: `repository`, `now`, `generateId`를 주입받아 `apply(event, input)`. 기간 → 동의 → 저장. 결과는 성공 또는 `EVENT_CLOSED` / `CONSENT_REQUIRED` / `ALREADY_APPLIED`
  - 완료 기준: `npm run typecheck`

- [x] **B6. 오류 응답 + rate limit [Claude]**
  - 수정 대상: `src/lib/http/errors.ts`, `rate-limit.ts`
  - 내용: 2장 오류 표를 한 곳에 정의하고 응답 생성 함수(헤더 전달 가능). rate limiter는 고정 윈도우, 키별 카운트, 윈도우가 지나면 초기화, 남은 시간을 올림한 초 반환. 테스트를 위해 시계를 주입할 수 있게
  - 완료 기준: `npm run typecheck`

- [x] **B7. 핸들러 + 라우트 [Claude]**
  - 수정 대상: `src/lib/applications/handler.ts`, `container.ts`, `src/app/api/events/[eventId]/applications/route.ts`
  - 내용: 2장 처리 순서 그대로. 전체 try/catch → `INTERNAL_ERROR`. `container.ts`에서 분당 5회 rate limiter와 `globalThis` 저장소로 조립. route는 `POST`만 export
  - 완료 기준: `npm run typecheck`, 그리고 `npm run dev` 후
    ```bash
    curl -i -X POST http://localhost:3000/api/events/csat-2027-gaze-report/applications \
      -H "Content-Type: application/json" \
      -d '{"name":"김천지","email":"a@example.com","grade":"PRE_HIGH3","agreePrivacy":true}'
    ```
    신청 기간 안(2026-11-20 ~ 2027-01-04)이면 `201`, 같은 이메일로 다시 보내면 `409 ALREADY_APPLIED`

- [x] **B8. 테스트 [Claude]**
  - 수정 대상: `tests/api/applications.test.ts`, `tests/lib/rate-limit.test.ts`
  - 방식: 서버를 띄우지 않고 핸들러 팩토리에 테스트용 의존성을 넣어 `Request`를 직접 전달. 테스트마다 새 저장소, 고정 시각 **2026-12-10 12:00 KST**, 순차 ID. 상태·`error.code`·`fields` 키·저장 건수를 확인
  - **반드시 포함할 케이스** (테스트 이름은 한국어)

    | 분류 | 케이스 | 기대 |
    | --- | --- | --- |
    | 성공 | 유효한 신청 | 201, 주입한 id·createdAt, 저장 1건 |
    | 성공 | 선택 필드 없이 신청 | 201 |
    | 성공 | 정의되지 않은 필드(예전 형식의 weakTypes 등) 포함 | 201, 무시하고 저장 |
    | 형식 | 깨진 JSON | 400 `INVALID_BODY` |
    | 형식 | JSON 배열 본문 | 400 `INVALID_BODY` |
    | 형식 | Content-Type `text/plain` | 415 |
    | 형식 | 본문 10KB 초과 | 413 |
    | 검증 | name 1자 / 21자 | 422 `fields.name` |
    | 검증 | 이메일 형식 오류 | 422 `fields.email` |
    | 검증 | 없는 grade | 422 `fields.grade` |
    | 검증 | agreePrivacy가 boolean 아님 | 422 `fields.agreePrivacy` |
    | 검증 | 위 실패 케이스 모두 | 저장 0건 |
    | 검증 | name·email·grade 동시 오류 | `fields` 키가 정확히 3개 |
    | 검증 | 공백·대문자 이메일 신청 후 정규화된 같은 이메일 재신청 | 409 |
    | 규칙 | agreePrivacy `false` | 422 `CONSENT_REQUIRED`, `fields.agreePrivacy` |
    | 규칙 | 같은 이메일 재신청 | 409 `ALREADY_APPLIED`, 저장 1건 유지 |
    | 규칙 | 없는 eventId | 404 |
    | 규칙 | 시작 1초 전 / 마감 시각 정각 | 409 `EVENT_CLOSED` |
    | 규칙 | 시작 시각 정각 | 201 |
    | 남용 | 허니팟에 값 | 201, 저장 0건 |
    | 남용 | 한도 2로 설정, 같은 IP 3번째 | 429, `Retry-After: 60` |
    | rate-limit | 윈도우 경과 후 | 다시 허용 |
    | rate-limit | 다른 키 | 각각 허용 |
    | rate-limit | `x-forwarded-for: 203.0.113.1, 10.0.0.1` | `203.0.113.1` |

  - 완료 기준: `npm run test` 전부 통과, 위 표와 대조한 목록 보고

- [x] **B9. CI 워크플로 [Claude]**
  - 수정 대상: `.github/workflows/ci.yml`
  - 내용: `main` push에서 실행, 같은 ref 이전 실행 취소, job 이름 **`ci`**, Ubuntu·Node 22·npm 캐시·10분 제한, `npm ci` → lint → typecheck → test → build. 액션 메이저 버전은 공식 저장소에서 확인
  - 완료 기준: 파일 생성

- [x] **B10. CI 조건으로 전체 검증 [Claude]**
  ```bash
  npm run verify
  ```
  완료 기준: 모두 통과, build 라우트 목록에 `ƒ /api/events/[eventId]/applications`

- [x] **B11. 푸시와 배포 게이트 [직접]**
  1. 커밋 → `main` 푸시 → Actions `ci` 통과, 프로덕션 배포 확인
  2. Vercel → Settings → Build and Deployment → Deployment Checks → Add Checks → `ci`

### Phase C. 디자인 기반 (12/1)

- [x] **C1. 디자인 토큰 [Claude]**
  - 요청: `/step C1` (설계 요지에서 팔레트와 타입 스케일 후보 2개를 보여 준다)
  - 수정 대상: `src/app/globals.css`
  - 내용: 1장 디자인 원칙을 Tailwind 4 `@theme` 토큰으로. 배경·본문·보조 텍스트·경계선·포인트·이벤트 보조색, 타입 스케일(모바일/데스크톱), 간격, 반경. 이후 컴포넌트는 임의 hex 대신 토큰만 쓴다
  - 완료 기준: 고른 후보로 적용, 대비 AA 확인 결과 보고

- [x] **C2. 폰트 [Claude]**
  - 수정 대상: `src/app/layout.tsx`, `globals.css`
  - 내용: Pretendard(본문), 지문용 명조 1종. 기본으로 들어 있는 Geist 폰트는 제거. 로딩 방식(`next/font/local` 등)을 먼저 제안
  - 완료 기준: 개발 서버에서 폰트 적용 확인, `npm run build` 통과

- [x] **C3. 레이아웃과 공통 UI [Claude]**
  - 수정 대상: `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/ui/*`
  - 내용: `lang="ko"`, 메타데이터 기본값, 기본 페이지 내용 제거. `Container`, `SectionHeading`, `Button`(primary·secondary, hover·focus-visible·disabled)
  - 완료 기준: 빈 섹션 자리만 있는 페이지, `npm run lint`

### Phase D. 섹션 (12/2–4)

각 섹션은 `src/components/sections/`에 하나씩 만들고 `page.tsx`에 배치한다.
카피는 Claude가 1장 톤에 맞춰 **2안을 먼저 제안**하고, 고른 안으로 구현한다.

- [x] **D1. Header [Claude]** — 고정, 로고 텍스트 + CTA(이벤트 섹션으로 스크롤), 스크롤 시 배경·경계선 전환
- [x] **D2. Hero + 시선 경로 [Claude]** — 데스크톱 2열(카피 / 지문 목업), 모바일 세로. `src/components/gaze/GazePath.tsx`: 지문 위에 멈춘 지점(점)과 되돌아간 경로(곡선)를 SVG로 1회 그림. reduced-motion이면 완성 상태로 표시. 보조 링크는 Play 스토어 앱 페이지
- [x] **D3. Problem [Claude]** — 문제 제기 카피 + 되돌아감 표시가 있는 짧은 지문 예시
- [x] **D4. How [Claude]** — 3단계(데스크톱 3열 / 모바일 세로). 카메라 안내는 D6 FAQ로 이동
- [x] **D5. Features [Claude]** — 카드 3개, 다시 물 주기는 3·14·35일 간격을 시각적으로
- [x] **D6. FAQ [Claude]** — 아코디언 3개, 키보드로 열고 닫기 가능 (`details`/`summary` 같은 내장 요소 우선) 하나를 열면 나머지는 닫힌다(`<details name>` 배타 아코디언)
- [x] **D7. Footer [Claude]** — 서비스명, 앱 링크, 문의처(이메일). 외부 링크는 `src/lib/links.ts`에 모은다

각 단계 완료 기준: 375px·768px·1280px 폭에서 확인, `npm run lint`, `npm run typecheck`
섹션 2~3개마다 `npm run verify` 후 커밋·푸시한다.

### Phase F0-1. 새 디자인 기반 (E 이전)

- [x] **F0-1. 토큰·공통 부품 [Claude]** — 새싹 초록 색 토큰(primary·navy·leaf·leaf-text·leaf-soft·highlight), Button(primary·dark·link), Chip, SectionHeading 머리말(text·line·chip), Sprout·SproutDivider·Leaves 장식. 기존 섹션은 색 클래스만 교체

### Phase E. 이벤트 섹션과 신청 폼 (12/5–6)

- [x] **E1. Event 섹션 [Claude]** — 참고 시안 기준: 칩 "2027 수능 비문학 · 무료 이벤트", 제목 + 손그림 밑줄, 신청 기간·"신청부터 참여까지 무료" 칩, 세로 타임라인(아이콘 원 + 새싹, STEP 1 신청 즉시 + "새로운 리포트 제안" / STEP 2 35일 동안 + 기간). 1024px 이상은 왼쪽 정보 / 오른쪽 폼 카드(`#apply`), 모바일은 정보 → 폼. 날짜 표시는 `src/lib/events/format.ts`
- [x] **E2. 신청 폼 [Claude]**
  - 수정 대상: `src/components/form/*`(현재 `components/application/`), Event 섹션
  - 내용:
    - 폼에 `id="apply"`를 주고, 헤더·Hero의 신청 CTA 주소를 `#event`에서 `#apply`로 바꿔 버튼을 누르면 폼으로 바로 이동하게 한다
    - 폼 로직(입력값·검증·제출·응답 처리·상태 전환)은 `useApplicationForm` 훅으로 분리하고, 컴포넌트는 그리기만 한다. 훅 안에서 react-hook-form `useForm<입력, 컨텍스트, 결과>` + `zodResolver(applicationSchema)` 사용 (설치 승인 후, 버전 고정 `-E`)
    - B3 스키마를 그대로 써서 클라이언트 검증 (제출 시 전체, 이후 필드 변경 시 해당 필드)
    - 서버 응답의 `fields`를 필드별로 표시, 상단 요약은 `aria-live`
    - `CONSENT_REQUIRED`, `ALREADY_APPLIED`, `EVENT_CLOSED`, `RATE_LIMITED`, 네트워크 오류마다 안내 문구
    - 제출 중 버튼 비활성·중복 제출 방지, 성공 시 폼 자리에 완료 상태
    - 허니팟 필드는 화면과 보조기기 모두에서 숨김. 오류 문구 자리는 한 줄 높이를 미리 확보해 오류가 나도 폼 높이가 변하지 않게
    - 신청 기간 밖이면 폼 대신 안내 (기간 판정은 서버 응답 기준, 화면에는 기간 표시)
  - 완료 기준: 각 오류 케이스를 실제로 발생시켜 표시 확인, 키보드만으로 작성·제출 가능, `npm run lint`·`typecheck`·`test`
  - 참고: 신청 기간 밖 안내 화면은 실제 시각으로는 볼 수 없으므로, 서버가 `EVENT_CLOSED`를 돌려주는 경우를 개발 중에 임시로 만들어 확인한다 (확인 후 원복).

### Phase F. 마감 (12/7–8)

- [x] **F0-2. 섹션 디자인 정리 [Claude]** — 참고 시안(`docs/design-refs/`, 로컬 전용) 기준으로 헤더(메뉴·모바일 하단 CTA), Hero(지문 카드 + 학습·리포트 카드), Problem, How, Features, FAQ, 네이비 CTA 띠, Footer를 정리하고 문구를 해요체로 통일. 지문 목업은 실제 기출 지문 일부 인용 + 출처 표시
- [x] **F0-3. 시선 비주얼 인터랙티브 개선 [Claude]** — Hero는 "시선으로 읽는 지문" 카드 하나: 시선 점이 읽어 나가다 3줄 "프리즘을 통과시키면"에서 2줄 "파장의 가시광선이"로 되돌아가고, 두 구절이 칠해지며(다시 읽은 구절은 진하게) "눈이 멈춘 곳" 표시(Hero 제목에 대한 답, 재생 끝 0.4초 뒤 페이드인). 화면에 들어올 때마다 1회(약 4초) 재생 후 완성 상태로 멈춤(반복 없음, 5초 이내라 멈춤 버튼 불필요), reduced-motion이면 완성 상태. 비교 전환·재생 버튼 없음. 아래 안내 칸 "내가 다시 읽은 곳에서, 독해의 단서를 발견해요."
- [x] **F0-4. 디자인 다듬기 [Claude]** — headless Chrome으로 데스크톱(1440)·모바일(390, iframe) 화면을 직접 찍어 대조: 한글 낱말 단위 줄바꿈(`word-break: keep-all`), 섹션 여백 56→96px·Hero 다음 섹션은 아래 여백만(섹션 사이 96px), 지문 글자 23px(Problem 22px)·줄별 폭으로 자간 정상화, Hero 카드 머리 줄바꿈, "눈이 멈춘 곳"을 HTML 칩(진한 초록, 글자 크기 고정)으로·1·2줄 사이 간격 확보
- [x] **F1. 반응형·접근성 점검 [Claude + 직접]** — 375·768·1280px, 실제 휴대폰(프로덕션 URL), 키보드 탐색 순서, focus 표시, 대비, reduced-motion. 발견한 문제는 목록으로 받고 하나씩 수정. Claude 몫 완료(axe 자동 검사 도입, 포커스 가림·버튼 줄바꿈·본문 바로가기·체크박스 링 수정), **실제 휴대폰 확인은 직접** 실제 휴대폰 확인은 사용자가 완료(2026-12-02)
- [x] **F2. 메타데이터 [Claude]** — title, description, Open Graph, favicon. `app/` 파일 규칙: `icon.svg`(헤더 새싹)·`favicon.ico`(16·32·48)·`apple-icon.png`(마스코트 180)·`opengraph-image.png`(1200×630, HTML 템플릿을 Chrome으로 렌더링) + `.alt.txt`. `metadataBase`는 `VERCEL_PROJECT_PRODUCTION_URL`(없으면 localhost), 테마 색 bg
- [x] **F3. README [Claude]** — 아래 목차로 초안 → 직접 다듬기. 초안 후 사용자 피드백 반영(이벤트 의도 두 가지, 개인 경험 기반 메시지, 결정 표 정리, 제약사항, 14일 과정)
  1. 프로젝트 소개, 배포 URL
  2. 의도: 타깃(왜 예비 고3이고 왜 지금인가), 톤, 주요 결정과 이유 (하나의 이벤트에 두 단계, 시선 경로 비주얼, 개인정보 최소 수집, DB 미사용)
  3. API 설계: 엔드포인트, 오류 형식, 처리 순서, 인메모리 제약 한 줄
  4. CI/CD: 검사 항목과 이유, Deployment Checks로 배포 게이트
  5. 실행 방법: 설치, 개발 서버, 테스트, 빌드
  6. 참고: 리포트의 평균 시선 패턴 비교는 신규 제안 기능, AI 도구 사용 범위
- [x] **F4. 최종 확인 [직접]** — `npm run verify`로 검증 → 푸시 → 프로덕션 URL에서 전체 흐름 확인 → 저장소 공개 범위 확인. `7a5b114`: verify·CI 통과, 프로덕션 반영 확인(Claude), 프로덕션 흐름·저장소 공개 범위는 사용자 확인(2026-12-02)

---

## 4. 막혔을 때

| 증상 | 확인 |
| --- | --- |
| 로컬은 되는데 Vercel·CI 빌드만 실패 | import 경로와 실제 파일명 대소문자 |
| CI typecheck만 실패 | `typecheck` 스크립트에 `next typegen`이 있는지 |
| 테스트에서 `@/...` 모듈을 못 찾음 | `vitest.config.mts`의 별칭이 `./src`인지 |
| 신청하면 항상 409 | 같은 이메일이면 `ALREADY_APPLIED` (개발 서버를 재시작하면 인메모리 저장소가 비워짐). 2027-01-05 이후면 `EVENT_CLOSED` |
| main에 푸시했는데 프로덕션에 안 나감 | Actions `ci` 실패 여부 (Deployment Checks가 막는 중), Production Branch 설정 |

---

## 5. 변경 기록

방향이 바뀌거나 새로 확정한 결정을 한 줄씩 남긴다. 형식: `- 날짜 | 결정 | 이유`

- 2026-11-26 | 가이드 작성 | -
- 2026-11-26 | create-next-app `@16`·의존성 `-E` 고정, `/step` [직접] 판정을 브랜치 확인보다 먼저, Phase E 이후 브랜치 명시, CLAUDE.md에 `@AGENTS.md` | 버전 일치, Phase A에서 `/step` 오작동 방지, 문서 빈칸 해소
- 2026-11-26 | 브랜치 없이 `main` 하나로 작업 (PR·Preview 없음) | 사용자 결정, 1인 작업
- 2026-11-26 | 신청 시작을 2026-12-01에서 2026-11-20 00:00 KST(수능 다음 날)로 | 수능 직후 시의성, 개발·심사 시점부터 신청 가능
- 2026-11-27 | 상태관리는 지역 상태만, 전역 라이브러리 미사용. 폼 로직은 `useApplicationForm` 훅으로 분리 | 페이지 안에 공유할 상태가 없음, 폼 로직과 화면을 나눠 읽고 설명하기 쉽게
- 2026-11-27 | CI 워크플로(B9)를 테스트(B8)와 같은 커밋 묶음으로 먼저 추가, 액션은 `actions/checkout@v7`·`actions/setup-node@v7` | 테스트가 생기기 전에 CI를 켜면 test 단계가 항상 실패하므로 함께 푸시해 첫 실행부터 통과
- 2026-11-29 | 아이콘 라이브러리 미사용 (How 단계는 01·02·03 번호) | 새 패키지 불필요, 그림 역할은 시험지 SVG가 맡아 How는 담백한 숫자 흐름으로
- 2026-11-29 | How의 카메라 안내를 FAQ로 옮기고 FAQ를 3개(카메라·대상·비용)로 축소, 이벤트 참여 무료로 확정 | 앱·이벤트가 직관적으로 전달되도록 필요 없는 내용 제거, iOS·정확도는 확인 안 된 사실
- 2026-11-29 | 신청 CTA는 Event 섹션 맨 위가 아니라 신청 폼(`#apply`)으로 바로 이동, Event는 데스크톱에서 정보·폼 2열 | 신청하려는 사람이 타임라인을 지나 스크롤하지 않게. FAQ는 맨 아래라 볼 사람만 봄
- 2026-11-29 | F0 디자인 다듬기 단계 추가 (샘플 이미지 기준) | 기능을 먼저 끝내고 시각 완성도는 마지막에 한 번에 맞춘다
- 2026-11-29 | 신청 폼에 react-hook-form + @hookform/resolvers 사용 | zod 스키마 재사용, 첫 오류 포커스·서버 오류 매핑을 직접 구현하지 않음. TanStack Form은 이 크기의 폼에 코드가 길고, Conform은 Server Action용 장점을 못 살림
- 2026-11-30 | 디자인 방향을 참고 시안 기준 새싹 초록으로 변경(주황 폐기), 말투 해요체, 순서는 F0-1 토큰·부품 → E1·E2 → F0-2 섹션 정리, 지문 목업은 실제 기출 지문 일부 인용 | Event 시안이 완성형이라 지금 스타일로 만들면 다시 만들어야 함. 새싹 = 다시 물 주기 모티프
- 2026-11-30 | F0-2를 E1·E2보다 먼저 진행, 모바일 헤더는 시안대로 햄버거 + 하단 고정 CTA, Event는 시안 기준(옅은 초록 배경 대신 오프화이트 + 잎 장식) | 색만 바뀐 중간 상태에서 Event를 만들면 혼자 튀므로
- 2026-11-30 | FAQ는 하나 열면 나머지가 닫히는 구조, 디자인은 현재 상태로 진행 후 F0-3(시선 비주얼 인터랙티브)·F0-4(디자인 다듬기)에서 개선 | 사용자 결정
- 2026-11-30 | 신청 폼: 시안 구성(이름·이메일·학년·취약 유형 칩·동의) + 동의 "자세히"(수집 항목·목적·보유 기간), 마케팅 동의 칸은 두지 않음(기본 false), 서버 응답 해석은 순수 함수 `server-errors.ts` + 단위 테스트, 서버·스키마 문구 해요체, 오류 색 토큰 danger 추가 | 동의를 받으려면 무엇에 동의하는지 보여야 함, 폼이 서버 계약을 제대로 해석하는지 자동으로 지키기 위해
- 2026-11-30 | 신청에서 취약 유형(weakTypes)을 받지 않음 — 폼·스키마·저장 타입·API 명세·테스트에서 제거(6유형 표시용 상수는 `src/lib/weak-types.ts`), 정의되지 않은 필드는 무시 | 약점은 앱이 시선으로 찾아 준다는 메시지와 어긋나고, 받은 값을 쓸 곳이 없어 최소 수집 원칙에 맞게
- 2026-11-30 | Hero 시선 비주얼을 재생형으로 바꾸고 읽은 부분 색칠·평균 비교 추가, 애니메이션 라이브러리는 쓰지 않음 | 첫 화면에서 시선추적을 체험하게, 이벤트 STEP 1(평균과 비교한 리포트)과 연결. Motion은 62.8KB로 필요한 기능 대비 큼
- 2026-11-30 | Hero 시선 카드를 참고 이미지 방향으로 단순화: 비교 전환·재생/정지 버튼 제거, 1회 재생, 작은 학습·리포트 카드와 하이라이트 줄 제거 | 하나의 메시지(다시 읽은 곳 = 독해의 단서)에 집중
- 2026-11-30 | Hero 카드: 되돌아감 곡선 제거, 읽은 자리 칠하기, 라벨 "눈이 멈춘 곳"(재생 후 페이드인), 출처는 카드 머리 "2013 6월 모의평가 · 과학"으로 옮기고 아래 예시·출처 줄 제거 | 제목이 묻고 카드가 답하게, 군더더기 제거
- 2026-11-30 | 디자인 다듬기: 낱말 단위 줄바꿈, 섹션 여백 축소·통일, 지문 자간 정상화, 라벨 칩화 | 실제 화면 캡처로 확인한 문제 수정
- 2026-11-30 | 접근성 자동 검사로 Playwright + @axe-core/playwright 도입(CI·verify에 `test:a11y`), "하지 않는 것"의 E2E는 사용자 흐름 E2E로 범위 축소 | 사용자 결정(선택지 C). 푸시마다 WCAG 위반·포커스 가림 회귀를 막고, 평가의 CI/CD 구성에 반영
- 2026-11-30 | 학년 선택지에 예비 고1 추가(예비 고1·고2·고3·N수생, 낮은 학년부터), 중학생은 받지 않음 | 고등학생 전체로 넓히되, 만 14세 미만 법정대리인 동의 절차·추가 개인정보 수집을 피함. 기본 선택은 주 타깃인 예비 고3 유지
- 2026-11-30 | 신청 완료 토스트에 sonner 2.0.8 사용 | aria-live 알림·움직임 줄이기 기본 지원(패키지 코드로 확인), 의존성 0개. 직접 구현보다 접근성 처리 부담이 적고 react-hot-toast(CSS-in-JS)·react-toastify(과함)보다 맞음
- 2026-11-30 | Problem 되돌아가는 선·Features 다시 물 주기에 1회 재생 애니메이션 추가(라이브러리 없음), 전 섹션 fade-up은 하지 않음 | 시선 이야기(멈춤 → 되돌아감 → 다시 읽기)와 이어지는 곳에만 움직임을 둬 산만하지 않게
- 2026-11-30 | "6개 유형 약점 분석"을 "5개 분야 기출 지문(인문·사회·과학·기술·예술)"로, How 3단계를 "내 읽기 흐름을 확인해요"로 변경(`weak-types.ts` → `passage-domains.ts`). 다시 물 주기는 이벤트 구성이라 유지 | 6유형은 참고 시안 문구로 실제 앱에서 확인되지 않음. 분야는 지문 구성(앱 화면에 분야 표시 있음)이라 없는 분석 기능을 말하지 않음
- 2026-11-30 | Features 세 카드 모두 1회 재생(월→화→수 체크, 분야 도넛 조각 순서대로, 다시 물 주기는 세 점 모두 채워지고 새싹이 점점 크게) | 카드끼리 결을 맞추고, 다시 물 주기는 완주까지 보여 줘야 이벤트 메시지가 완성됨
- 2026-11-30 | 공유 미리보기 이미지는 코드 생성(`opengraph-image.tsx`) 대신 정적 PNG, 사이트 주소는 하드코딩 대신 Vercel 프로덕션 도메인 환경변수 | 한글 글꼴 파일을 저장소에 넣지 않고 사이트와 같은 글꼴로 정확히 렌더링, 도메인이 바뀌어도 코드 수정 불필요
- 2026-11-30 | 이벤트 초점을 35일 챌린지에서 막 치른 2027학년도 수능 비문학 다시 읽기(지문 공개 + 응시자 평균과 비교한 시선 리포트)로, 이름 "2027학년도 수능 비문학, 내 눈으로 다시 읽기", CTA "수능 비문학 다시 읽기 신청", 헤더 메뉴 "수능 이벤트", 35일은 STEP 2 "이어서"로. 연도는 "2027학년도"로 표기 | 수능 직후라는 가장 강한 계기를 앞세우고 Hero 질문(어디서 멈췄을까)과 CTA를 한 메시지로. "2026 수능"·"2027 수능"은 시험 시점이 헷갈림
- 2026-11-30 | 전체 점검 반영: Hero 설명은 한 줄 요약 유지("맞힌 정답만이 아니라, 지문을 읽는 흐름까지."), CTA 아래 "무료 · 1월 4일까지 신청"(이벤트 데이터에서 계산), STEP 1 배지 "처음 공개", Features 앱 버튼은 글자 링크, Event 중복 문구(무료 칩·아래 안내 문장) 제거, 폼 제목 "무료 신청" | 첫 화면에서 무엇을 받는지·비용·기한이 보이게, 주 CTA와 겨루는 버튼과 반복 문구를 줄임
- 2026-11-30 | How를 Problem의 해결로: 머리말 "다시 읽은 곳을 찾으면, 시간이 돌아와요.", 단계 "시선이 되돌아간 문장을 찾아요"·"그 문장을 다시 연습해요", Problem 설명은 문제 쪽 문장("시간이 새는 곳은 … 되돌아가는 순간일 수 있어요")으로 | 앱 사용 순서 나열 대신 문제(다시 읽기) → 해결(찾아서 연습) 흐름. "다른 요인보다 크다"는 근거가 없어 단정하지 않음
- 2026-11-30 | How 카드 그림을 막대 대신 실제 문장 세 개로(같은 문장에 단계별 강조: 그대로 → 되돌아간 문장 칠 + 점 → 그 문장만 진하게 + ✓) | 사용자 참고 이미지. 추상 막대보다 "다시 읽은 문장"이 바로 읽힘
- 2026-11-30 | Features 섹션을 How에 합침: 단계 카드 아래 기능 한 줄(01 매일 3개·5개 분야 칩 / 02 시선으로 자동 표시 / 03 다시 물 주기 타임라인), 맺음말 대신 앱 링크, 요일 체크·도넛 그림 제거 | 같은 이야기(읽기·연습)를 두 번 하던 섹션을 하나로, 읽기 → 찾기 → 연습이 한 번에 이어지고 Event까지 짧아짐
- 2026-11-30 | FAQ 펼침에 스프링 전환(`::details-content` + `interpolate-size` + `linear()` 곡선, 미지원 브라우저는 바로 열림). 섹션 스냅(약한 스냅·섹션 화면 채우기)은 적용해 본 뒤 제거 | 자연스러운 펼침은 살리고, 스냅은 실제 스크롤 느낌이 어색하다는 사용자 판단
- 2026-11-30 | Problem 섹션을 Hero에 합침: 카드 아래 안내 칸을 "시간이 부족했던 게 아니라, 이 문장을 다시 읽고 있었어요."로, Problem 섹션·되돌아감 정지 그림·선 그리기 애니메이션 제거, 새싹 구분선은 How 머리로 | Hero 카드 재생과 같은 장면을 두 번 보여 주던 섹션을 합쳐 문제 제기가 첫 화면에서 끝나고 바로 How(해결)로 이어지게
- 2026-11-30 | Hero 카드 안내 칸 문구를 "비문학 시간이 모자란 이유, 다시 읽는 데 있어요."로 | 사용자 선택. 원인을 한 문장으로 짧게 짚음
- 2026-12-01 | 영역을 면으로 구분: 페이지 바탕 흰색(surface), Hero 연두 띠(지문 카드가 띠 경계에 걸침), How 오프화이트·FAQ 연두 둥근 패널(`--radius-panel` 2rem), 새싹 구분선·머리말 양옆 선·Event·FAQ 잎 장식·FAQ 밑줄 제거, 머리말은 칩 하나 | 사용자 참고 이미지(색 띠 + 둥근 패널). 선 장식이 겹쳐 경계가 흐리던 것을 면 대비로 직관적이게
- 2026-12-01 | Hero: 연두 띠가 Hero 전체를 덮고 위아래 여백 확대, How 위에도 섹션 간격, 지문 카드는 기존 "시선으로 읽는 지문" 카드 유지(분야 "과학" 표기 제거, 출처 "2013학년도 6월 모의평가"), 안내 문장은 카드 밖 한 줄. How: 카드 속 문장 목업 제거 → 아이콘 + 짧은 제목(지문을 읽어요/멈춘 곳을 찾아요/다시 연습해요) + 한 줄 설명 + 기능. FAQ: 스프링 제거, 열림·닫힘 같은 시간·곡선. 하단: CTA 띠 언덕 장식 제거, 푸터를 같은 네이비로 합쳐 한 블록 | 사용자 피드백(카드 띠 안, 패널 움찔거림, 하단 두 개처럼 보임, 카드 속 실제 문장이 시선을 뺏고 지저분함, 제목 두 줄). 시험지 모양 카드는 시도 후 되돌림(국어인데 "과학" 표기로 다른 과목처럼 보임)
- 2026-12-01 | Hero 카드에 시험지 느낌을 가볍게만: 가운데 "국어 영역" + 굵은·얇은 줄, 굵은 지시문 "[1~3] 다음 글을 읽고 물음에 답하시오.", 앱의 "시선 추적 중" 칩, 출처는 머리 오른쪽 | 사용자 참고(실제 시험지). 교시·분야 상자·지시문 테두리 등 과한 요소는 제외
- 2026-12-01 | Hero 시선 재생을 1회에서 반복으로(완성 상태 2.5초 머묾 → 칠 페이드아웃 → 처음부터, 화면 밖이면 멈춤, 움직임 줄이기면 완성 상태), 멈춤 버튼은 두지 않음 | 사용자 결정: 자연스러운 반복이 첫 화면에 낫다. 5초 넘는 자동 움직임에 멈춤 수단을 요구하는 WCAG 2.2.2 대신 디자인 우선(은은한 장식성 반복, 실무에서 흔함)
- 2026-12-01 | How를 실제 앱 캡처(사용자 제공, 상태바·시스템 버튼 잘라 webp 720px, `src/assets/app/`) 3줄 구성으로: 좌우 번갈아 연한 패널 + 폰 테두리, 768px+는 폰이 패널 위아래로 걸침, 모바일은 화면 윗부분만. STEP 03을 "약한 유형부터 연습해요"(앱의 "집중할 유형" 화면)로, 다시 물 주기 타임라인·RevealOnView·관련 keyframe 제거 | 사용자 참고 이미지(한집). How는 앱 작동 방식, 이벤트 혜택은 Event가 맡도록 역할 분리. 앱 캡처에 "집중할 유형: 핵심 주장"이 있어 유형 기반 연습은 실제 기능으로 확인됨(닉네임 노출은 과제용이라 사용자 허용)
- 2026-12-01 | Hero 지문 카드에 검정 테두리(2px, 모서리 거의 직각), 헤더 메뉴 "학습 방식" → "How it works"(섹션 머리말과 같게)·구분점 대신 알약 hover, 섹션 간격 64→120px(모든 섹션 위아래 동일)·Event 전체 폭 오프화이트 띠(흰색과 번갈아), How 뒤에 세 폰을 잇는 점선 시선 곡선(768px+) | 사용자 피드백: 실제 수능 지문 느낌, 메뉴 이름이 섹션과 달라 못 찾음·점 때문에 탭으로 안 보임, 영역 구분을 배경색과 상하 거리로 뚜렷하게(참고 이미지), 시선 느낌으로 폰을 잇는 곡선
- 2026-12-01 | Hero 카드 전체 검정 테두리 → 원래 카드 + 지문만 검정 텍스트 박스, STEP 02 "눈이 멈춘 곳" 말풍선 제거, How 시선 곡선은 스크롤한 만큼 진한 선이 채워지고 지나간 폰 점이 켜짐(클라이언트 `GazeTrail`, 움직임 줄이기면 다 채움), Event 두 열 높이 맞춤(왼쪽 머리 위·타임라인 아래), 헤더·머리말 한글(이용 방법 / 수능 이벤트 / 자주 묻는 질문) | 사용자 피드백(지문 상자 느낌, 영·한 혼용, 열 길이 불일치)
- 2026-12-01 | How 제목 "읽고, 찾고, 다시 연습해요.", 시선 곡선은 점선 자체가 스크롤만큼 그려지고 위로 올리면 지워짐(실선 마스크), 폰 옆면에서 나와 글·폰 사이 여백을 지나 다음 폰 옆면으로 들어가는 호 두 개(실제 px 크기로 그림) | 사용자 선택. 폰이 세로로 맞닿아 폰 사이를 잇는 곡선은 직선처럼 보였음
- 2026-12-01 | 시선 곡선 두 호를 순서대로(전체 진행도 앞 절반 첫 호, 뒤 절반 두 번째 호), Hero 지문 카드 폭 축소(2열 30rem·그 외 32rem, 열 비율 1:0.85)·줄 간격 균일(58, "눈이 멈춘 곳"은 1줄을 살짝 덮음)·출처는 제목 아래 | 사용자 피드백: 두 호가 동시에 나타남, 지문이 주인공이 아닌데 너무 큼, 1·2줄 간격 벌어짐
- 2026-12-01 | 신청 폼: 라벨 위·테두리 없는 연한 칸·플레이스홀더, 학년은 알약 라디오(fieldset/legend), 동의는 연한 칸, 라임 제출 버튼, 카드 머리 "무료 · 1월 4일 마감 / 신청하고 내 시선 리포트 받기". How: 폰을 외곽선 프레임(사용자 제공 무료 일러스트 모양, CSS)으로, 폰 옆 떠 있는 정보 카드(캡처 속 정보, STEP 02는 예시 표기), 글·폰·카드 스크롤 연동 등장(`animation-timeline: view()`, 미지원·움직임 줄이기는 효과 없음) | 사용자 피드백: 폼이 서식 같고 안 예쁨, 참고 GIF(화면 위에 UI 카드가 겹쳐 떠오름)
- 2026-12-01 | 전체 점검: 안 쓰는 SproutDivider 삭제, How 떠 있는 카드·시선 곡선은 1024px+만(768px에서 글을 덮음), 디자인 원칙(바탕·비주얼)과 주석·테스트 설명을 현재 구성에 맞춤 | 점검에서 발견
- 2026-12-01 | 글꼴을 Pretendard → 나눔스퀘어라운드(400·700, hangeul.pstatic.net 공식 파일을 굵기별 @font-face로), 제목 800 → 700 + 자간 -2%, 칩·머리말·작은 칩·떠 있는 카드 라벨은 보통 굵기 | 사용자: 글자가 딱딱해 보임 → 굵기·자간 다듬기(A) + 둥근 글꼴(C) 병행. 라이선스 페이지는 이 환경에서 열리지 않아 미확인
- 2026-12-01 | 글꼴을 Pretendard 메인 + 설명 문장만 나눔스퀘어라운드(400 하나)로 조정(Hero 한 줄 설명, 섹션 설명, How 단계 설명, Event 항목, FAQ 답변, CTA 띠 설명) | 사용자: 전체를 둥근 글꼴로 하니 너무 가벼움. 힘이 필요한 곳은 단단하게, 설명만 부드럽게
- 2026-12-01 | 신청 성공 시 폼을 완료 화면으로 바꾸지 않고 토스트(제목 + "앱에서 확인해 보세요" 보조 문구)로 알린 뒤 폼을 비움, 동의 "자세히"는 말풍선 | 사용자: 랜딩 페이지라 폼은 그대로가 낫다. 자세히를 펼치면 폼이 길어져 옆 열 타임라인이 밀림
- 2026-12-01 | 폴더 정리: `components/form` → `components/application`(lib/applications와 짝), `assets/app` → `assets/app-screens`(app 라우트 폴더와 혼동 방지), `lib/applications/server-errors.ts` → `response.ts`(클라이언트 응답 해석임을 이름으로), `lib/passage-domains.ts`는 How 안으로 | 목적이 이름에 드러나게, 한 곳에서만 쓰는 상수는 쓰는 곳 옆에. 전면 기능별 개편은 범위 대비 이점이 작아 하지 않음
- 2026-12-01 | `assets/app-screens` → `assets/images`, 폴더 구조는 현재(app / components: sections·application·gaze·ui / lib: 도메인별) 유지 | 사용자 결정. 기능 폴더 안 components·hooks·types 분리는 파일이 1~2개라 깊이만 늘어 하지 않음
- 2026-12-01 | 호버·커서 정리(버튼 손가락 커서·채운 버튼 살짝 떠오름·글자 링크 글자색, 로고·햄버거·FAQ 아이콘(연두 배경으로 살짝)·자세히 호버), 성공 토스트를 흰 카드 + 초록 체크 + 폭 420px로 | 사용자: 호버 효과 점검, 토스트가 성공처럼 안 보이고 줄바꿈이 거슬림. Tailwind 4는 button 기본 커서가 화살표
- 2026-12-01 | How STEP 02 칩 "전면 카메라로 시선만 기록" → "전면 카메라로 시선을 기록" | 기능 소개 자리라 무엇을 하는지를 말하고, "만"(개인정보 안심)은 FAQ가 맡음
- 2026-12-01 | 색을 새싹 초록 → 앱 보라 주색 + 새싹 초록 포인트(C안)로. 토큰 이름 leaf → accent, 새싹 전용 sprout 추가, 보라 위 글자는 흰색, CTA 띠는 흰 버튼(light 변형) | 사용자 선택. 실제 앱(보라)·How 앱 캡처와 색 체계를 맞추고, 성장(새싹) 이야기는 초록으로 남김
- 2026-12-01 | Hero 반복 재생을 없애고 화면에 들어올 때마다 1회로, STEP 01·02 설명 한 문장("매일 새로 열리는 실제 수능·모의평가 기출 지문을 읽어요.", "읽는 동안 시선을 따라가 되돌아간 문장을 찾아요.") | 평가 기준 "모션의 절제"·WCAG 2.2.2: 저절로 계속 움직이는 건 Hero 반복뿐이었음. How 효과는 스크롤 연동이라 유지. 설명 두 줄 → 한 줄(STEP 03과 결을 맞춤)
- 2026-12-01 | 다시 풀기 간격 3·14·35일 → 3·7·14일(3일 뒤·일주일 뒤·2주 뒤), STEP 2 과정도 35일 → 14일(2027-01-05 ~ 01-18) | 사용자: 사흘·일주일·이주일이 더 직관적, 마지막 다시 풀기(14일째)에 맞춰 기간도 14일
- 2026-12-01 | 배경 장식(정적): Hero에 번진 색 빛 2개(보라·새싹 초록 blur) + 아주 옅은 공책 줄무늬(아래로 흐려짐), How 단계·FAQ 패널은 연보라 → 흰색 대각선 그라데이션(처음 위→아래 반투명은 티가 안 나 강화) | 사용자: 배경이 심심함. 단색 면만이라 평평 → 주제(읽기·공부)와 이어지는 은은한 장치만, 움직임 없음
- 2026-12-01 | 패널 그라데이션은 옅게(흰색 → 연보라 60%), How·FAQ 흰 바탕과 Event 띠(폼 뒤)에도 번진 빛(10~15%), Event 폼·타임라인 간격 축소로 두 열 높이 706 → 645px(새싹이 그만큼 위로) | 사용자: 패널은 준 듯 만 듯, 흰 바탕도 심심함, 새싹을 올리고 폼 세로를 줄이기
- 2026-12-01 | 번진 빛 세기 절반(5~10%), 카드 그라데이션 더 옅게(연보라 35~40%), How·FAQ 섹션은 overflow-hidden 대신 overflow-clip | 사용자: 번짐이 셈, 그라데이션 더 줄이기, 이용 방법 페이드인이 안 보임 → overflow-hidden이 섹션을 스크롤 영역으로 만들어 view() 타임라인이 멈췄던 것
- 2026-12-02 | Hero 라벨 "눈이 멈춘 곳" → "다시 읽은 곳", 위치는 다시 읽은 구절 끝의 오른쪽 위(꼬리가 구절 끝을 가리킴) | 사용자: 장면(되돌아가 다시 읽음)을 더 정확히 말하고, 가운데 위에서 1줄 글자를 덜 가리게
- 2026-12-02 | Event 띠에도 Hero와 같은 공책 줄무늬(공통 부품 `ui/RuledLines`), 규칙: 색 있는 띠(Hero·Event)는 줄무늬 + 번진 빛, 흰 바탕(How·FAQ)은 번진 빛만 | 사용자: 배경 장식을 색별로 동일하게
- 2026-12-02 | "다시 읽은 곳" 칩을 구절 안 "가시" 위 가운데로, 꼬리를 테두리 삼각형으로 | 사용자: 꼬리가 깨져 보임(돌린 네모가 둥근 모서리·그림자와 어긋남), 위치는 구절 가운데 쪽이 자연스러움
- 2026-12-02 | Hero의 "무료 · 1월 4일까지 신청"을 버튼 아래 회색 글씨 → 버튼 줄 바로 위 알약 배지("무료 · 1월 4일 마감")로 | 사용자: 위치가 어색함. 누르기 직전에 조건이 보이고 버튼 줄이 깔끔해짐
- 2026-12-02 | Hero의 무료·마감 배지 제거 | 사용자: Event 섹션(신청 기간 칩·폼 머리)에 같은 정보가 있고 Hero에서는 예쁘지 않음
- 2026-12-02 | Hero 설명을 "맞힌 정답만이 아니라, 지문을 읽는 흐름까지." → "비문학 시간이 모자란 이유, 다시 읽는 데 있어요.", 카드 아래 같은 문장 제거 | 사용자: 핵심 메시지를 제목 바로 아래로. 질문(제목) → 답(설명) → 증거(카드)로 한 번에 읽힘, 반복 제거
- 2026-12-02 | 이용 방법 끝의 "나의 읽기 흐름, 천지문에서 보기" 링크 제거 | 사용자: 같은 앱 링크가 Hero(앱 살펴보기)·푸터에 있어 영역을 한 번 더 차지할 필요 없음
- 2026-12-02 | Event STEP 2 날짜 칩을 "처음 공개"와 같은 보라 테두리 배지로, 폼 뒤 번진 빛은 1024px+만(STEP 라벨·아이콘 원은 연보라 유지) | 사용자: 모바일에서 STEP 2 배지가 흐려 보였는데 흰색으로 바꾸면 계층이 사라짐 → 원인(모바일에서 빛이 타임라인에 깔림)을 없앰
- 2026-12-02 | 신청 폼 맨 아래 "휴대폰 번호 없이 신청할 수 있어요" 제거 , 왼쪽 열 간격도 함께 줄여 두 열 645 → 613px | 사용자: 폼 높이를 줄여 Event 타임라인 끝 새싹을 올리기(두 열 높이 맞춤 구조라 더 긴 왼쪽도 줄여야 함)
