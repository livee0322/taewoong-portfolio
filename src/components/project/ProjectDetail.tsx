"use client";

import { usePortfolioContent } from "@/content/ContentProvider";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { TextLink } from "@/components/ui/TextLink";
import { notFound } from "next/navigation";

type ProjectDetailProps = {
  slug: string;
};

export function ProjectDetail({ slug }: ProjectDetailProps) {
  const { projects } = usePortfolioContent();
  const visibleProjects = projects.filter((item) => item.visible).sort((a, b) => a.sortOrder - b.sortOrder);
  const project = visibleProjects.find((item) => item.slug === slug);

  if (!project) notFound();

  const currentIndex = visibleProjects.findIndex((item) => item.slug === project.slug);
  const nextProject = visibleProjects[(currentIndex + 1) % visibleProjects.length];
  const previousProject = visibleProjects[(currentIndex - 1 + visibleProjects.length) % visibleProjects.length];

  return (
    <main data-cms-section="projects.index">
      <section className="project-hero page-shell">
        <div className="project-hero-intro">
          <p className="eyebrow">{project.number} / {project.type} / {project.year}</p>
          <h1>{project.title}</h1>
          <p className="project-subtitle">{project.subtitle}</p>
          <p className="project-summary">{project.summary}</p>
        </div>
        {project.thumbnail.src ? <MediaPlaceholder media={project.thumbnail} priority className="project-hero-media" fitToOrientation={project.slug === "shopping-live"} /> : project.slug === "outdoor-quotation" ? <div className="quote-demo-slots" aria-label="견적 프로그램의 공개용 데모 화면 구성">
          <p className="eyebrow">Demo / 예시 데이터</p>
          <div><span>01</span><strong>규격 · 소재 · 수량 · 후가공</strong><small>입력 화면 캡처 슬롯</small></div>
          <div><span>02</span><strong>계산 결과 → 견적서</strong><small>출력 화면 캡처 슬롯</small></div>
          <p>사내 단가와 거래처 정보는 제외한 뒤 실제 데모 캡처로 교체합니다.</p>
        </div> : <div className="project-unpictured project-hero-unpictured">
          <span className="eyebrow">{project.type}</span>
          <strong>웹·앱 QA<br />UI 컴포넌트</strong>
          <span>공개 가능한 화면 자료 없음</span>
        </div>}
      </section>

      <section className="project-overview section page-shell">
        <div className="overview-lead">
          <p className="eyebrow">Overview</p>
          <p>{project.intro}</p>
        </div>
        <dl className="project-facts">
          <div><dt>Role</dt><dd>{project.roles.join(" / ")}</dd></div>
          <div><dt>Tools</dt><dd>{project.tools.join(" / ")}</dd></div>
          <div><dt>Type</dt><dd>{project.type}</dd></div>
        </dl>
      </section>

      <section className="project-story section page-shell">
        {project.sections.map((section, index) => (
          <article className="story-section" key={section.label}>
            <div>
              <p className="eyebrow">{String(index + 1).padStart(2, "0")} / {section.label}</p>
            </div>
            <div>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
              {section.items ? (
                <ul className="detail-list">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
            </div>
          </article>
        ))}
      </section>

      {project.gallery.length ? <section className="project-gallery page-shell section" aria-labelledby="gallery-title">
        <div className="gallery-heading">
          <p className="eyebrow">Selected material</p>
          <h2 id="gallery-title">{project.slug === "livbee" ? "탐색에서 매칭까지 이어지는 운영 화면" : "확인 가능한 작업 화면"}</h2>
          {project.slug === "livbee" ? (
            <p className="gallery-note">메인·커뮤니티의 반응형 화면과 실제 운영 중인 쇼호스트 프로필·브랜드 공고 상세. 조건을 확인한 뒤 제안과 지원으로 이어지는 동선을 담았습니다.</p>
          ) : null}
        </div>
        {project.slug === "livbee" ? (
          <>
          <div className="responsive-pairs">
            <article className="responsive-pair" data-reveal>
              <div className="responsive-pair-copy"><p className="eyebrow">01 / Main</p><h3>넓은 탐색 화면과 한 손의 탐색 흐름</h3><p>데스크톱의 좌측 탐색과 콘텐츠 영역을 모바일 상단 정보·하단 내비게이션으로 재배치.</p></div>
              <figure className="pair-desktop"><MediaPlaceholder media={project.thumbnail} /><figcaption>Main · Desktop</figcaption></figure>
              <figure className="pair-mobile"><MediaPlaceholder media={project.gallery[1]} /><figcaption>Main · Mobile</figcaption></figure>
            </article>
            <article className="responsive-pair responsive-pair-reverse" data-reveal>
              <div className="responsive-pair-copy"><p className="eyebrow">02 / Community</p><h3>목록의 밀도는 유지하고, 조작은 단순하게</h3><p>게시글과 카테고리 맥락을 유지하면서 모바일 검색·탐색 위치를 조정.</p></div>
              <figure className="pair-desktop"><MediaPlaceholder media={project.gallery[0]} /><figcaption>Community · Desktop</figcaption></figure>
              <figure className="pair-mobile"><MediaPlaceholder media={project.gallery[2]} /><figcaption>Community · Mobile</figcaption></figure>
            </article>
          </div>
          <div className="livbee-operational-screens" aria-label="실제 운영 중인 매칭 화면">
            {project.gallery.slice(3).map((media, index) => (
              <article className="livbee-operational-screen" data-reveal key={media.caption}>
                <div className="livbee-operational-copy"><p className="eyebrow">0{index + 3} / Live screen</p><h3>{index === 0 ? "쇼호스트의 이력에서 제안까지" : "브랜드 조건에서 지원까지"}</h3><p>{index === 0 ? "경력·출연 이력·대표 영상과 문의 동선을 하나의 웹 프로필로 정리." : "모집 역할·출연료·일정·조건을 먼저 확인하고 지원 흐름으로 연결."}</p></div>
                <figure><MediaPlaceholder media={media} fit="contain" /><figcaption>{media.caption} · <a href={media.src} target="_blank" rel="noreferrer">캡처 원본 보기</a></figcaption></figure>
              </article>
            ))}
          </div>
          </>
        ) : (
          <div className="project-gallery-grid">
            {project.gallery.map((media) => (
              <figure className="project-gallery-item" data-reveal key={media.caption}>
                <MediaPlaceholder media={media} zoom />
                <figcaption>{media.caption}</figcaption>
                {media.ratio === "detail" && media.src ? (
                  <a className="detail-view-link" href={media.src} target="_blank" rel="noreferrer">
                    원본 전체 보기
                  </a>
                ) : null}
              </figure>
            ))}
          </div>
        )}
        {project.externalUrl ? (
          <TextLink className="project-live-link" href={project.externalUrl} target="_blank" rel="noreferrer">
            외부 사이트 보기
          </TextLink>
        ) : null}
      </section> : project.externalUrl ? <section className="project-gallery page-shell section"><TextLink className="project-live-link" href={project.externalUrl} target="_blank" rel="noreferrer">외부 사이트 보기</TextLink></section> : null}

      <nav className="next-project page-shell section" aria-label="프로젝트 이동">
        <div><p className="eyebrow">Previous project</p><TextLink href={`/projects/${previousProject.slug}`} className="next-project-link">{previousProject.title}</TextLink></div>
        <div><p className="eyebrow">Next project</p><TextLink href={`/projects/${nextProject.slug}`} className="next-project-link">{nextProject.title}</TextLink></div>
      </nav>
    </main>
  );
}
