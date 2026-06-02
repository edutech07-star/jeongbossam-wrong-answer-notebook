import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "임하율의 오답노트",
  description: "AI가 문제 사진을 분석하고 유사 문제와 빈칸 문제를 생성해주는 스마트 오답노트",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
