"use client";

import { usePortfolioContent } from "@/content/ContentProvider";
import { WorkCover } from "./WorkCover";
import { ProjectCard } from "@/components/project/ProjectCard";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkTitle } from "@/components/ui/WorkTitle";

export function HomeSections() {
  const content = usePortfolioContent();
  const { home } = content;
  const capabilities = home.about.capabilities.filter((item) => item.visible);
  const workCategories = [...content.categories, { id: "live-highlights", label: "쇼핑라이브 콘텐츠", frame: "video", visible: true }].filter((category) =>
    category.visible && content.works.some((work) => work.published && work.category === category.label),
  );
  const workGroups = workCategories.map((category) => ({
    ...category,
    works: content.works.filter((work) => work.published && !work.homeFeatured && work.category === category.label && (category.id !== "live-highlights" || work.id === "shopping-live-studio")),
  }));
  const featuredWork = content.works.find((work) => work.published && work.homeFeatured);
  const homeProjects = content.projects
    .filter((project) => project.visible && project.showOnHome)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const phone = home.contact.phone.replace(/\D/g, "");
  const [name, role] = home.hero.eyebrow.split("·").map((part) => part.trim());

  return (
    <main className="folio-home">
      <WorkCover />

      <section id="projects" className="selected-projects section page-shell" data-cms-section="home.projects">
        <SectionHeading eyebrow={home.projects.eyebrow} title={home.projects.title} description={home.projects.description} />
        <div className="projects-list">{homeProjects.map((project, index) => <div data-reveal key={project.id}><ProjectCard project={project} featured={index === 0} /></div>)}</div>
      </section>

      <div className="home-context-band">
      <section id="about" className="identity section page-shell" data-cms-section="home.about">
        <SectionHeading eyebrow={home.about.eyebrow} title={home.about.title} description={home.about.description} />
        <div className="identity-layout">
          <div className="capability-list">
            {capabilities.map((item, index) => <article key={item.id} className="capability-item" data-reveal><p className="eyebrow">{String(index + 1).padStart(2, "0")}</p><h3>{item.title}</h3><p>{item.description}</p></article>)}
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
        <div className="workflow-list">{content.workflow.filter((item) => item.visible).map((item) => <article className="workflow-item" data-reveal key={item.id}><h3>{item.title}</h3><p>{item.description}</p><p className="workflow-tools">{item.tools.join(" · ")}</p></article>)}</div>
      </section>
      </div>

      <section id="works" className="selected-works section" data-cms-section="home.works">
        <div className="page-shell">
        <div className="works-heading-row"><SectionHeading eyebrow={home.works.eyebrow} title={home.works.title} description={home.works.description} /></div>
        {featuredWork ? (
          <article className="featured-work-showcase" data-reveal>
            <MediaPlaceholder media={{ src: featuredWork.src, alt: featuredWork.alt, tone: featuredWork.tone, ratio: "wide", caption: featuredWork.title, focus: featuredWork.focus }} priority fit="contain" zoom />
            <div className="featured-work-showcase-copy">
              <p>{featuredWork.category}</p>
              <h3><WorkTitle title={featuredWork.title} /></h3>
              {featuredWork.description ? <p>{featuredWork.description}</p> : null}
            </div>
          </article>
        ) : null}
        </div>
        <div className="home-work-groups">
          {workGroups.map((group, categoryIndex) => <section className={`home-work-category home-work-category--${group.frame}`} key={group.id} aria-labelledby={`home-work-${group.id}`}>
            <div className="page-shell">
            <div className="home-work-category-heading" data-reveal>
              <p className="eyebrow">{String(categoryIndex + 1).padStart(2, "0")}</p>
              <h3 id={`home-work-${group.id}`}>{group.label}</h3>
              <p>{String(group.works.length).padStart(2, "0")} works</p>
            </div>
            <div className="home-work-grid">
              {group.works.map((work, workIndex) => {
                const isOriginalArtwork = work.src.startsWith("/images/commerce-archive/");
                return <article className={`home-work-card home-work-card--${work.ratio}${isOriginalArtwork ? " is-original-artwork" : ""}`} data-reveal key={work.id}>
                  <MediaPlaceholder media={{ src: work.src, alt: work.alt, tone: work.tone, ratio: work.ratio, caption: work.title, focus: work.focus }} priority={categoryIndex === 0 && workIndex < 1} fit="contain" zoom />
                  <h4><WorkTitle title={work.title} /></h4>
                </article>;
              })}
            </div>
            </div>
          </section>)}
        </div>
      </section>

      <div className="book-end">
        <section id="contact" className="page-shell" data-cms-section="home.contact">
          <h2 data-reveal>{home.contact.title}.</h2>
          <div className="book-contacts" data-reveal>
            <p>{name} · {role}</p>
            {home.contact.email && <a href={`mailto:${home.contact.email}`}>{home.contact.email}</a>}
            {phone && <a href={`tel:${phone}`}>{phone.replace(/^(\d{3})(\d{4})(\d{4})$/, "$1-$2-$3")}</a>}
          </div>
        </section>
      </div>
    </main>
  );
}
