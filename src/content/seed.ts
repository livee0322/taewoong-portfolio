import { careerEntries } from "@/data/career";
import { projects } from "@/data/projects";
import { visualWorks } from "@/data/works";
import type { AssetRecord, PortfolioSnapshot } from "./schema";

const featuredId = "ocean-content-thumbnail";
const reelIds = [
  "traffic-safety-thumbnail",
  "safety-ga-sister-thumbnail",
  "pyojoon-gobaek-thumbnail",
  "seobu-hope-concert-thumbnail",
  "traffic-safety-title",
  "editor-pick-dochi-caption",
  "ocean-content-title",
  "golf-swing-caption",
  "gomindeulgo-caption",
  "safe-tv-event-open",
  "standards-event",
  "mobis-umbrella-event",
  "energy-agency-event",
];

const aboutImage: AssetRecord = {
  id: "about-creative-workflow-studio",
  filename: "creative-workflow-studio.jpg",
  src: "/images/about/creative-workflow-studio.jpg",
  alt: "촬영 스튜디오에서 제품을 촬영하며 그래픽과 영상 편집 화면을 함께 확인하는 작업 장면",
  caption: "Design · Photo · Video",
  category: "Home",
  source: "library",
  objectPosition: "center",
};

const workAssets: AssetRecord[] = visualWorks.map((work) => ({
  id: `work-${work.id}`,
  filename: work.src.split("/").pop() ?? work.id,
  src: work.src,
  alt: work.alt,
  caption: work.category,
  category: "Works",
  source: "library",
  objectPosition: work.focus ?? "center",
}));

const projectAssets: AssetRecord[] = projects.flatMap((project) => project.thumbnail.src ? [{
  id: `project-${project.id}`,
  filename: project.thumbnail.src.split("/").pop() ?? project.id,
  src: project.thumbnail.src,
  alt: project.thumbnail.alt,
  caption: project.thumbnail.caption,
  category: "Projects",
  source: "library" as const,
  objectPosition: project.thumbnail.focus ?? "center",
}] : []);

export const seedSnapshot: PortfolioSnapshot = {
  schemaVersion: 2,
  home: {
    hero: {
      eyebrow: "이태웅 · 디자이너",
      title: "문제를 정리하고, 화면으로 만들고, 직접 검증합니다.",
      description: "",
      period: "2019 — 현재",
      disciplines: "기획 · UI/UX · QA",
      lineBreaks: "auto",
    },
    about: {
      eyebrow: "About",
      title: "실무 영역",
      description: "",
      image: aboutImage,
      capabilities: [
        { id: "design", title: "시각 디자인", description: "매뉴얼 · DVD 커버 · 제안서 포스터 · 이벤트/대판 배너 · 카드뉴스", visible: true },
        { id: "content", title: "콘텐츠", description: "유튜브 썸네일 · 영상 타이틀/자막 · 보도자료 이미지 · 일러스트 캐릭터", visible: true },
        { id: "commerce", title: "커머스", description: "상세페이지 · 프로모션 배너 · 쇼핑라이브 이미지 · 제품 촬영", visible: true },
        { id: "product", title: "서비스 기획", description: "UI/UX · 화면 QA · Figma 컴포넌트 · 서비스 기획 · 개발 협업", visible: true },
      ],
    },
    projects: {
      eyebrow: "Selected projects",
      title: "주요 프로젝트",
      description: "",
    },
    works: {
      eyebrow: "Works",
      title: "작업 모음",
      description: "",
    },
    career: {
      eyebrow: "Career",
      title: "경력 (2019 — 현재)",
      description: "",
    },
    workflow: {
      eyebrow: "Workflow",
      title: "업무 방식 및 도구",
      description: "",
    },
    contact: {
      eyebrow: "Contact",
      title: "연락처",
      description: "",
      ctaLabel: "작업 모음 보기",
      ctaUrl: "/works",
      email: "dlxodnd6564@naver.com",
      phone: "01030746564",
      resumeUrl: "",
    },
  },
  categories: [
    { id: "youtube-thumbnail", label: "유튜브 썸네일", frame: "video", visible: true },
    { id: "caption-title", label: "타이틀 및 자막 스타일 제작", frame: "video", visible: true },
    { id: "graphic-editorial", label: "그래픽·편집 디자인", frame: "video", visible: true },
    { id: "detail-page", label: "상세페이지", frame: "detail", visible: true },
    { id: "event-banner", label: "카드뉴스 및 배너", frame: "square", visible: true },
  ],
  works: visualWorks.map((work) => ({
    ...work,
    caption: work.category,
    published: true,
    homeFeatured: work.id === featuredId,
    showOnHome: work.id === featuredId || reelIds.includes(work.id),
  })),
  projects,
  career: [
    ...careerEntries.map((entry, index) => ({ ...entry, id: `career-${index + 1}`, entryType: "career" as const, visible: true })),
    {
      id: "livbee-personal",
      entryType: "personal-project",
      period: "개인 프로젝트",
      company: "LIVBEE",
      team: "서비스 기획",
      position: "서비스 기획",
      role: "서비스 기획 · UI/UX · 브라우저 QA",
      description: "",
      highlights: [],
      visible: true,
    },
  ],
  workflow: [
    { id: "planning", title: "기획", description: "문제 정의 · 우선순위 · 작업 범위", tools: ["Asana", "Obsidian", "ChatGPT"], visible: true },
    { id: "production", title: "제작", description: "화면 설계 · 콘텐츠 제작 · 직접 구현", tools: ["Figma", "Photoshop", "Illustrator", "Premiere Pro"], visible: true },
    { id: "collaboration", title: "협업", description: "개발·MD·촬영팀 시안 및 수정사항 공유", tools: ["Figma", "Asana", "GitHub"], visible: true },
    { id: "review", title: "검토", description: "PC·모바일 화면 · 동선 QA", tools: ["Browser QA", "Vercel", "Figma"], visible: true },
  ],
  assets: [aboutImage, ...projectAssets, ...workAssets].filter((asset, index, all) => all.findIndex((item) => item.src === asset.src) === index),
};
