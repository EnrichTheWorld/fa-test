import type { Metadata } from "next";
import "./styles/globals.css";
import { themeClass } from "./styles/theme.css";

export const metadata: Metadata = {
  title: "나의 지구식단러 레벨은? - 기후솔루션 저탄소 식단 테스트",
  description: "나는 레벨 몇의 지구식단러일까? 간단한 설문으로 나의 식탁 캐릭터를 알아보세요!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={themeClass}>
      <head>
        <link rel="stylesheet" as="style" crossOrigin="anonymous" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
