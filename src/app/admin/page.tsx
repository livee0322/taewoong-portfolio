import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "콘텐츠 관리 안내", robots: { index: false, follow: false } };

export default function AdminPage() {
  return <main className="page-shell" style={{ minHeight: "70svh", paddingBlock: "clamp(5rem, 12vw, 10rem)" }}>
    <p className="eyebrow">Portfolio content</p>
    <h1 style={{ maxWidth: "17ch", marginTop: "1.5rem", fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>콘텐츠는 GitHub에서 관리합니다.</h1>
    <p style={{ maxWidth: "36rem", marginTop: "2rem" }}>이미지는 public/images에 추가하고, 프로젝트와 작업물은 src/data의 파일을 수정해 주세요. 공개 페이지는 저장소의 콘텐츠를 사용합니다.</p>
    <Link className="text-link" href="/" style={{ marginTop: "2rem" }}>포트폴리오로 돌아가기 ↗</Link>
  </main>;
}
