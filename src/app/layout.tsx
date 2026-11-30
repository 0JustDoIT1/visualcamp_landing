import type { Metadata } from "next";
import { Noto_Serif_KR } from "next/font/google";
import "./globals.css";

/** 지문 영역 전용 명조 (수능 시험지 느낌). 지문에만 쓰므로 미리 받지 않는다. */
const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  weight: ["400", "600"],
  preload: false,
  display: "swap",
});

/**
 * 본문 글꼴 Pretendard (SIL OFL). Google Fonts에 없어서 CDN의 동적 서브셋을 버전 고정으로 불러온다.
 * 페이지에 쓰인 글자 범위의 조각만 받는다. 실패하면 globals.css의 시스템 고딕으로 대체된다.
 */
const PRETENDARD_CSS =
  "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css";

/** 상세 메타데이터(Open Graph, favicon)는 F2에서 추가한다. */
export const metadata: Metadata = {
  title: "2027 수능 비문학, 35일 다시 읽기 | 천지문",
  description:
    "올해 수능 비문학, 당신의 눈은 어디서 멈췄을까. 시선추적 리포트로 내 읽기를 확인하고 35일 동안 다시 읽어 보세요.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSerifKr.variable} h-full antialiased`}>
      <head>
        <link rel="stylesheet" href={PRETENDARD_CSS} crossOrigin="anonymous" />
      </head>
      {/* 모바일 하단 고정 CTA(MobileCta)에 본문이 가려지지 않게 하단 여백 */}
      <body className="flex min-h-full flex-col pb-20 md:pb-0">
        {/* 본문 바로가기: 키보드 사용자가 헤더 메뉴를 건너뛰게. 평소엔 숨기고 포커스될 때만 왼쪽 위에 보인다. */}
        <a
          href="#main"
          className="sr-only rounded-chip bg-navy text-body font-bold text-primary focus:not-sr-only focus:fixed focus:px-5 focus:py-3 focus:top-3 focus:left-3 focus:z-[60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
        >
          본문으로 건너뛰기
        </a>
        {children}
      </body>
    </html>
  );
}
