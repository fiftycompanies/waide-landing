import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "와이드(WAIDE) - 인테리어 업체 전용 AI 홈페이지 서비스",
  description:
    "AI가 만드는 전문 인테리어 홈페이지. 시공사례, 블로그, SEO까지 자동으로. 월 99,000원부터 시작하세요.",
  keywords: [
    "인테리어 홈페이지",
    "인테리어 업체 홈페이지",
    "AI 홈페이지",
    "시공사례 포트폴리오",
    "인테리어 SEO",
  ],
  openGraph: {
    title: "와이드(WAIDE) - 인테리어 업체 전용 AI 홈페이지 서비스",
    description:
      "AI가 만드는 전문 인테리어 홈페이지. 시공사례, 블로그, SEO까지 자동으로.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
