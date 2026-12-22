import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { ContentProvider } from "@/content/ContentProvider";
import { CmsPreviewBridge } from "@/content/CmsPreviewBridge";

export const metadata: Metadata = {
  title: {
    default: "TAEWOONG LEE — Planning, Design, Content, Commerce",
    template: "%s — TAEWOONG LEE",
  },
  description: "이태웅의 디자인 포트폴리오. LIVBEE 서비스 기획과 웹·앱 디자인, 쇼핑라이브 및 콘텐츠 제작 사례.",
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
