import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Noto_Serif_KR } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

/** 지문 영역 전용 명조 (수능 시험지 느낌). 지문에만 쓰므로 미리 받지 않는다. */
const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  weight: ["400", "600"],
  preload: false,
  display: "swap",
});

/**
 * 메인 글꼴 Pretendard (SIL OFL). Google Fonts에 없어서 CDN의 동적 서브셋을 버전 고정으로 불러온다.
 * 페이지에 쓰인 글자 범위의 조각만 받는다. 실패하면 globals.css의 시스템 고딕으로 대체된다.
 */
const PRETENDARD_CSS =
  "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css";

/** 설명 문장 글꼴(나눔스퀘어라운드)을 받는 네이버 공식 CDN. 선언은 globals.css @font-face, 여기서는 연결만 미리 연다. */
const ROUND_FONT_ORIGIN = "https://hangeul.pstatic.net";

const TITLE = "2027학년도 수능 비문학, 내 눈으로 다시 읽기 | 천지문";
const DESCRIPTION =
  "올해 수능 비문학, 당신의 눈은 어디서 멈췄을까. 2027학년도 수능 비문학 지문을 다시 읽고, 응시자 평균과 비교한 내 시선 리포트를 받아 보세요.";

/**
 * 공유 미리보기·대표 주소에 쓰는 사이트 주소. 주소를 코드에 적지 않고 Vercel이 넣어 주는 프로덕션 도메인을 쓴다.
 * 로컬·CI에서는 localhost (미리보기 이미지는 배포된 주소에서만 의미가 있다).
 */
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

/**
 * 링크가 카카오톡·메신저로 퍼질 때 보이는 미리보기가 첫인상이라, 제목·설명·이미지를 페이지 첫 화면과 같은 말로 맞춘다.
 * 아이콘(icon.svg·favicon.ico·apple-icon.png)과 미리보기 이미지(opengraph-image.png)는 app/ 파일 규칙으로 자동 연결된다.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "천지문",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

/** 모바일 브라우저 주소창 색을 헤더·페이지 바탕(surface 토큰)과 맞춘다. */
export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSerifKr.variable} h-full antialiased`}>
      <head>
        <link rel="stylesheet" href={PRETENDARD_CSS} crossOrigin="anonymous" />
        <link rel="preconnect" href={ROUND_FONT_ORIGIN} crossOrigin="anonymous" />
      </head>
      {/* 모바일 하단 고정 CTA(MobileCta)에 본문이 가려지지 않게 하단 여백 */}
      <body className="flex min-h-full flex-col pb-20 md:pb-0">
        {/* 본문 바로가기: 키보드 사용자가 헤더 메뉴를 건너뛰게. 평소엔 숨기고 포커스될 때만 왼쪽 위에 보인다. */}
        <a
          href="#main"
          className="sr-only rounded-chip bg-navy text-body font-bold text-surface focus:not-sr-only focus:fixed focus:px-5 focus:py-3 focus:top-3 focus:left-3 focus:z-[60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          본문으로 건너뛰기
        </a>
        {children}
        {/*
          알림(토스트). 아래엔 모바일 하단 CTA가 있어 위 가운데, 고정 헤더(64px) 바로 아래에 띄운다.
          기본 스타일을 끄고 디자인 토큰으로 그린다: 흰 카드 + 초록 체크(성공이 한눈에), 폭 420px로 제목·설명이 한 줄씩.
          알림 영역은 aria-live="polite", 움직임 줄이기면 애니메이션 없음(sonner 기본).
        */}
        <Toaster
          position="top-center"
          offset={{ top: 80 }}
          mobileOffset={{ top: 76 }}
          containerAriaLabel="알림"
          style={{ "--width": "420px" } as CSSProperties}
          icons={{
            success: (
              <span className="flex size-8 items-center justify-center rounded-full bg-accent text-surface">
                <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-4 fill-none stroke-current" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </span>
            ),
          }}
          toastOptions={{
            unstyled: true,
            classNames: {
              toast:
                "flex w-full items-center gap-3.5 rounded-card border border-accent/30 bg-surface px-5 py-4 font-sans text-ink shadow-[0_18px_40px_-16px_rgb(19_35_63/0.4)]",
              title: "text-body font-bold",
              description: "mt-0.5 text-caption text-muted",
              icon: "flex shrink-0 items-center",
            },
          }}
        />
      </body>
    </html>
  );
}
