import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { ContentProvider } from "@/content/ContentProvider";
import { CmsPreviewBridge } from "@/content/CmsPreviewBridge";

export const metadata: Metadata = {
  title: {
    default: "TAEWOONG LEE — 기획 · UI/UX · QA",
    template: "%s — TAEWOONG LEE",
  },
  description: "문제 정의, 화면 설계, 직접 구현과 QA. 이태웅 포트폴리오.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <ContentProvider>
          <Header />
          <RevealObserver />
          <CmsPreviewBridge />
          {children}
          <Footer />
        </ContentProvider>
      </body>
    </html>
  );
}
