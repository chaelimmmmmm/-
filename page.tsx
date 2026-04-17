import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "채용현황 관리 앱",
  description: "공고, 지원자, 면접 단계를 한눈에 볼 수 있는 HR용 채용현황 대시보드"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
