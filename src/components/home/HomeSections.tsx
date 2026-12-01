"use client";

import { usePortfolioContent } from "@/content/ContentProvider";
import { ProjectCard } from "@/components/project/ProjectCard";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
  const workCategories = content.categories.filter((category) =>
    category.visible && content.works.some((work) => work.published && work.category === category.label),
  );
  const workGroups = workCategories.map((category) => ({
    ...category,
    works: content.works.filter((work) => work.published && work.category === category.label),
  }));
  const homeProjects = content.projects
    .filter((project) => project.visible && project.showOnHome)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const [name, role] = home.hero.eyebrow.split("·").map((part) => part.trim());

  return (
    <main>
      <section className="gallery-hero page-shell" aria-labelledby="hero-title">
        <div className="folio-colophon"><p>{home.hero.eyebrow}</p><p>Selected work / {home.hero.period}</p></div>
        <div className="folio-cover">
          <div className="folio-name-block">
            <h1 id="hero-title" className="gallery-name" aria-label="TAEWOONG LEE"><span data-reveal>TAEWOONG</span><span data-reveal>LEE<span className="name-period">.</span></span></h1>
            <div className="folio-signature"><FolioMark /><p>{home.hero.disciplines}</p></div>
          </div>
          <div className="folio-introduction">
            <p className="gallery-position">{home.hero.title}</p>
            {home.hero.description ? <p className="folio-description">{home.hero.description}</p> : null}
            <div className="folio-index" aria-label="프로젝트 목차">
              {homeProjects.map((project) => <div className="folio-index-row" key={project.id}><span>{project.number}</span><span>{project.title}</span></div>)}
            </div>
          </div>
        </div>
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
        <ol className="career-list">{content.career.filter((entry) => entry.visible).reverse().map((entry) => <li className={`career-item${entry.entryType === "personal-project" ? " career-item-personal" : ""}`} key={entry.id}><p className="career-period">{entry.period}</p><div className="career-company"><h3>{entry.company}</h3><p>{entry.team}</p></div><div className="career-detail"><p className="career-role">{entry.role}</p></div></li>)}</ol>
      </section>

      <section id="workflow" className="workflow section page-shell" data-cms-section="home.workflow">
        <SectionHeading eyebrow={home.workflow.eyebrow} title={home.workflow.title} description={home.workflow.description} />
        <div className="workflow-list">{content.workflow.filter((item) => item.visible).map((item) => <article className="workflow-item" key={item.id}><h3>{item.title}</h3><p>{item.description}</p><p className="workflow-tools">{item.tools.join(" · ")}</p></article>)}</div>
      </section>

      <section id="works" className="selected-works section page-shell" data-cms-section="home.works">
        <div className="works-heading-row"><SectionHeading eyebrow={home.works.eyebrow} title={home.works.title} description={home.works.description} /></div>
        <div className="home-work-groups">
          {workGroups.map((group, categoryIndex) => <section className="home-work-category" key={group.id} aria-labelledby={`home-work-${group.id}`}>
            <div className="home-work-category-heading">
              <p className="eyebrow">{String(categoryIndex + 1).padStart(2, "0")}</p>
              <h3 id={`home-work-${group.id}`}>{group.label}</h3>
              <p>{String(group.works.length).padStart(2, "0")} works</p>
            </div>
            <div className="home-work-grid">
              {group.works.map((work, workIndex) => {
                const isOriginalArtwork = work.src.startsWith("/images/commerce-archive/");
                return <article className={`home-work-card${isOriginalArtwork ? " is-original-artwork" : ""}`} data-reveal key={work.id}>
                  <MediaPlaceholder media={{ src: work.src, alt: work.alt, tone: work.tone, ratio: work.ratio, caption: work.title, focus: work.focus }} priority={categoryIndex === 0 && workIndex < 2} fit={isOriginalArtwork ? "contain" : undefined} />
                  <h4><WorkTitle title={work.title} /></h4>
                </article>;
              })}
            </div>
          </section>)}
        </div>
      </section>

      <section id="contact" className="contact section page-shell" data-cms-section="home.contact">
        <div className="contact-ending">
          <div className="contact-copy">
            <p className="eyebrow"><ContactSymbol />{home.contact.eyebrow}</p>
            <h2><Lines value={home.contact.title} /></h2>
            {home.contact.description ? (
              <p className="contact-intro">{home.contact.description}</p>
            ) : null}
          </div>
          <div className="contact-card">
            <p className="contact-name">{name}</p>
            {role ? <p className="contact-role">{role}</p> : null}
            {home.contact.email ? <p className="contact-line"><span>Email</span><a href={`mailto:${home.contact.email}`}>{home.contact.email}</a></p> : null}
            {home.contact.phone ? (
              <p className="contact-line"><span>Phone</span><a href={`tel:${home.contact.phone}`}>010-3074-6564</a></p>
            ) : null}
            <p className="contact-line"><span>GitHub</span><a href="https://github.com/livee0322" target="_blank" rel="noopener noreferrer">github.com/livee0322</a></p>
          </div>
        </div>
      </section>
    </main>
  );
}
