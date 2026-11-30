"use client";

import { usePortfolioContent } from "@/content/ContentProvider";
import { ProjectCard } from "@/components/project/ProjectCard";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { FolioMark, ContactSymbol } from "@/components/ui/FolioMark";
import { WorkTitle } from "@/components/ui/WorkTitle";

function Lines({ value, manual = true }: { value: string; manual?: boolean }) {
  const lines = value.split("\n");
  if (!manual) return <>{value.replace(/\n/g, " ")}</>;
  return <>{lines.map((line, index) => <span key={`${line}-${index}`}>{line}{index < lines.length - 1 ? <br /> : null}</span>)}</>;
}

export function HomeSections() {
  const content = usePortfolioContent();
  const { home } = content;
  const capabilities = home.about.capabilities.filter((item) => item.visible);
  const featuredWork = content.works.find((work) => work.published && work.showOnHome && work.homeFeatured)
    ?? content.works.find((work) => work.published && work.showOnHome)
    ?? content.works[0];
  const selectedWorkIds = ["danawa-brand-banner", "product-box-artwork", "recycle-bin-detail-02"];
  const selectedWorks = selectedWorkIds.map((id) => content.works.find((work) => work.id === id && work.published)).filter((work) => work !== undefined);
  const homeProjects = content.projects
    .filter((project) => project.visible && project.showOnHome)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const heroPieces = [
    { id: "livbee", category: "웹 UI", title: "LIVBEE · 서비스 화면", href: "/projects/livbee", media: content.projects.find((project) => project.slug === "livbee")?.thumbnail },
    { id: "promotion", category: "프로모션", title: "이노스 브랜드 데이", href: "/works", media: content.works.find((work) => work.id === "innos-brand-day-banner") },
    { id: "thumbnail", category: "썸네일", title: "제주 바다를 지키는 어벤져스", href: "/works", media: content.works.find((work) => work.id === "ocean-content-thumbnail") },
  ].filter((piece) => piece.media?.src);
  const [name, role] = home.hero.eyebrow.split("·").map((part) => part.trim());

  return (
    <main>
      <section className="gallery-hero page-shell" aria-labelledby="hero-title">
        <div className="folio-colophon"><p>{home.hero.eyebrow}</p><p>Selected work / {home.hero.period}</p></div>
        <div className="folio-cover">
          <div className="folio-name-block">
            <h1 id="hero-title" className="gallery-name" aria-label="TAEWOONG LEE"><span data-reveal>TAEWOONG</span><span data-reveal>LEE<span className="name-period">.</span></span></h1>
            <div className="folio-signature"><FolioMark /><p>기획 · 디자인<br />콘텐츠 · 커머스</p></div>
          </div>
          <div className="folio-introduction">
            <p className="gallery-position">{home.hero.title}</p>
            <p className="folio-description">{home.hero.description}</p>
            <nav className="folio-index" aria-label="프로젝트 목차">
              {homeProjects.map((project) => <a href={`/projects/${project.slug}`} key={project.id}><span>{project.number}</span><span>{project.title}</span><svg className="folio-index-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" /></svg></a>)}
            </nav>
          </div>
        </div>
        <div className="hero-exhibition" aria-label="대표 작업 미리보기">
          {heroPieces.map((piece, index) => <a className="exhibition-piece" href={piece.href} key={piece.id} data-reveal data-cursor="VIEW">
            <MediaPlaceholder media={{ src: piece.media!.src, alt: piece.media!.alt, tone: piece.media!.tone, ratio: "wide", caption: piece.title }} priority={index === 0} />
            <span className="gallery-hover"><span>{piece.category}</span><strong>{piece.title}</strong><span>작업 보기</span></span>
            <span className="exhibition-caption"><span>0{index + 1}</span><span>{piece.category}</span></span>
          </a>)}
        </div>
        <div className="folio-image-note"><span>서로 다른 매체, 하나의 작업 기록.</span><span>Web UI / Promotion / Content</span></div>
      </section>

      <section id="projects" className="selected-projects section page-shell" data-cms-section="home.projects">
        <SectionHeading eyebrow={home.projects.eyebrow} title={home.projects.title} description={home.projects.description} />
        <div className="projects-list">{homeProjects.map((project) => <div data-reveal key={project.id}><ProjectCard project={project} /></div>)}</div>
      </section>

      <section id="about" className="identity section page-shell" data-cms-section="home.about">
        <SectionHeading eyebrow={home.about.eyebrow} title={home.about.title} description={home.about.description} />
        <div className="identity-layout" data-reveal>
          <div className="capability-list">
            {capabilities.map((item, index) => <article key={item.id} className="capability-item"><p className="eyebrow">{String(index + 1).padStart(2, "0")}</p><h3>{item.title}</h3><p>{item.description}</p></article>)}
          </div>
        </div>
      </section>

      <section id="experience" className="career section page-shell" data-cms-section="home.career">
        <SectionHeading eyebrow={home.career.eyebrow} title={home.career.title} description={home.career.description} />
        <div className="career-route">{capabilities.map((item) => <span key={item.id}>{item.title}</span>)}</div>
        <ol className="career-list">{content.career.filter((entry) => entry.visible).reverse().map((entry) => <li className={`career-item${entry.entryType === "personal-project" ? " career-item-personal" : ""}`} key={entry.id}><p className="career-period">{entry.period}</p><div className="career-company"><h3>{entry.company}</h3><p>{entry.team}</p></div><div className="career-detail"><p className="career-role">{entry.role}</p><p>{entry.description}</p></div></li>)}</ol>
      </section>

      <section id="workflow" className="workflow section page-shell" data-cms-section="home.workflow">
        <SectionHeading eyebrow={home.workflow.eyebrow} title={home.workflow.title} description={home.workflow.description} />
        <div className="workflow-list">{content.workflow.filter((item) => item.visible).map((item) => <article className="workflow-item" key={item.id}><h3>{item.title}</h3><p>{item.description}</p><p className="workflow-tools">{item.tools.join(" · ")}</p></article>)}</div>
      </section>

      <section id="works" className="selected-works section page-shell" data-cms-section="home.works">
        <div className="works-heading-row"><SectionHeading eyebrow={home.works.eyebrow} title={home.works.title} description={home.works.description} /></div>
        <div className="home-work-grid">
          {featuredWork ? <article className={`home-work-card${featuredWork.src.startsWith("/images/commerce-archive/") ? " is-original-artwork" : ""}`} data-reveal>
            <MediaPlaceholder media={{ src: featuredWork.src, alt: featuredWork.alt, tone: featuredWork.tone, ratio: "wide", caption: featuredWork.title, focus: featuredWork.focus }} fit={featuredWork.src.startsWith("/images/commerce-archive/") ? "contain" : undefined} />
            <p className="eyebrow">{featuredWork.category} {featuredWork.year ? ` / ${featuredWork.year} / ${featuredWork.role}` : ""}</p><h3><WorkTitle title={featuredWork.title} /></h3>
          </article> : null}
          {selectedWorks.map((work) => <article className={`home-work-card${work.src.startsWith("/images/commerce-archive/") ? " is-original-artwork" : ""}`} data-reveal key={work.id}>
            <MediaPlaceholder media={{ src: work.src, alt: work.alt, tone: work.tone, ratio: work.ratio, caption: work.title, focus: work.focus }} fit={work.src.startsWith("/images/commerce-archive/") ? "contain" : undefined} />
            <p className="eyebrow">{work.category} {work.year ? ` / ${work.year} / ${work.role}` : ""}</p><h3><WorkTitle title={work.title} /></h3>
          </article>)}
        </div>
        <div className="works-footer-link"><TextLink href="/works">작업 전체 보기 <sup className="folio-count">{content.works.filter((work) => work.published).length}</sup></TextLink></div>
      </section>

      <section id="contact" className="contact section page-shell" data-cms-section="home.contact">
        <div className="contact-ending">
          <div className="contact-copy">
            <p className="eyebrow"><ContactSymbol />{home.contact.eyebrow}</p>
            <h2><Lines value={home.contact.title} /></h2>
            <p className="contact-intro">{home.contact.description}</p>
          </div>
          <div className="contact-card">
            <p className="contact-name">{name}</p>
            {role ? <p className="contact-role">{role}</p> : null}
            {home.contact.email ? <p className="contact-line"><span>Email</span><a href={`mailto:${home.contact.email}`}>{home.contact.email}</a></p> : null}
            <p className="contact-line"><span>GitHub</span><a href="https://github.com/livee0322" target="_blank" rel="noopener noreferrer">github.com/livee0322</a></p>
          </div>
        </div>
      </section>
    </main>
  );
}
