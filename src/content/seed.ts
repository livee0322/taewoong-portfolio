import { careerEntries } from "@/data/career";
import { projects } from "@/data/projects";
import { visualWorks } from "@/data/works";
import type { AssetRecord, PortfolioSnapshot } from "./schema";

const featuredId = "ocean-content-thumbnail";
const reelIds = [
  "traffic-safety-thumbnail",
  "innos-tv-showroom-thumbnail",
  "tv-purchase-thumbnail",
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
      title: "디자인에서 시작해 콘텐츠, 커머스, 서비스 QA까지 직접 다뤘습니다.",
      description: "상세페이지·썸네일부터 쇼핑라이브 운영, 웹·앱 UI/UX와 출시 검수까지 실무로 작업합니다.",
      period: "2019 — NOW",
      disciplines: "Design · Content · Commerce · Product",
      lineBreaks: "auto",
    },
    about: {
      eyebrow: "About",
      title: "디자인을 중심으로 넓혀온 실무 영역",
      description: "상세페이지·콘텐츠 제작에서 쇼핑라이브 운영, 웹·앱 UI와 화면 검수까지 이어진 작업.",
      image: aboutImage,
      capabilities: [
        { id: "design", title: "Design", description: "매뉴얼 · DVD 커버 · 제안서 포스터 · 이벤트/대판 배너 · 카드뉴스", visible: true },
        { id: "content", title: "Content", description: "유튜브 썸네일 · 영상 타이틀/자막 · 보도자료 이미지 · 일러스트 캐릭터", visible: true },
        { id: "commerce", title: "Commerce", description: "상세페이지 · 프로모션 배너 · 쇼핑라이브 이미지 · 제품 촬영", visible: true },
        { id: "product", title: "Product", description: "UI/UX · 화면 QA · Figma 컴포넌트 · 서비스 기획 · 개발 협업", visible: true },
      ],
    },
    projects: {
      eyebrow: "Selected projects",
      title: "주요 프로젝트",
      description: "직접 기획했거나 실무에서 끝까지 맡았던 작업입니다.",
    },
    works: {
      eyebrow: "작업 모음",
      title: "작업 모음",
      description: "형식이 다른 작업 네 가지를 골랐습니다. 나머지는 전체 보기에서 확인할 수 있습니다.",
    },
    career: {
      eyebrow: "경력",
      title: "경력 (2019 — 현재)",
      description: "제품 촬영과 디자인에서 콘텐츠·커머스, 웹·앱 화면 검수로 이어진 경력입니다.",
    },
    workflow: {
      eyebrow: "Workflow",
      title: "일하는 방식",
      description: "기획부터 제작, 브라우저 검수까지 직접 확인하고 수정합니다.",
    },
    contact: {
      eyebrow: "Contact",
      title: "작업이나 협업 문의는 아래로 연락 주세요.",
      description: "작업 범위와 일정은 메일로 편하게 보내 주세요.",
      ctaLabel: "작업 모음 보기",
      ctaUrl: "/works",
      email: "dlxodnd6564@naver.com",
      resumeUrl: "",
    },
  },
  categories: [
    { id: "event-banner", label: "카드뉴스 및 배너", frame: "square", visible: true },
    { id: "detail-page", label: "상세페이지", frame: "detail", visible: true },
    { id: "graphic-editorial", label: "그래픽·편집 디자인", frame: "video", visible: true },
    { id: "product-guide", label: "제품·매뉴얼 디자인", frame: "video", visible: true },
    { id: "shopping-live", label: "쇼핑라이브 콘텐츠", frame: "video", visible: true },
    { id: "youtube-thumbnail", label: "유튜브 썸네일", frame: "video", visible: true },
    { id: "caption-title", label: "타이틀 및 자막 스타일 제작", frame: "video", visible: true },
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
      period: "Personal project",
      company: "LIVBEE",
      team: "Product",
      position: "Product",
      role: "서비스 기획 / UX UI / AI Workflow / Browser QA / Project Management",
      description: "쇼핑라이브 매칭 흐름과 화면을 기획하고 브라우저에서 구현 결과를 검수합니다.",
      highlights: [],
      visible: true,
    },
  ],
  workflow: [
    { id: "planning", title: "기획", description: "문제와 우선순위, 작업 범위를 먼저 정리합니다.", tools: ["Asana", "Obsidian", "ChatGPT"], visible: true },
    { id: "production", title: "제작", description: "디자인·촬영·영상 편집을 필요한 형식으로 제작합니다.", tools: ["Figma", "Photoshop", "Illustrator", "Premiere Pro"], visible: true },
    { id: "collaboration", title: "협업", description: "개발·MD·촬영팀과 필요한 자료와 수정 사항을 공유합니다.", tools: ["Figma", "Asana", "GitHub"], visible: true },
    { id: "review", title: "검토", description: "화면 크기와 운영 환경에서 결과물을 다시 확인합니다.", tools: ["Browser QA", "Vercel", "Figma"], visible: true },
  ],
  assets: [aboutImage, ...projectAssets, ...workAssets].filter((asset, index, all) => all.findIndex((item) => item.src === asset.src) === index),
};
