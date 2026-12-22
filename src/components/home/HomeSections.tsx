"use client";

import { usePortfolioContent } from "@/content/ContentProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioProjects } from "./PortfolioProjects";
import { PortfolioWorks } from "./PortfolioWorks";

export function HomeSections() {
  const content = usePortfolioContent();
  const { home } = content;
  const capabilities = home.about.capabilities.filter((item) => item.visible);
  const projects = content.projects
    .filter((project) => project.visible && project.showOnHome)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const [name, role] = home.hero.eyebrow.split("·").map((part) => part.trim());
  const keywords = home.hero.disciplines.split("·").map((item) => item.trim()).filter(Boolean);
  const phone = home.contact.phone.replace(/\D/g, "");

  return (
    <main className="one-page-portfolio">
      <section className="portfolio-hero page-shell" aria-labelledby="hero-title" data-cms-section="home.hero">
        <div className="portfolio-hero-top"><p>{home.hero.eyebrow}</p><p>{home.hero.period}</p></div>
        <div className="portfolio-hero-main">
          <h1 id="hero-title"><span className="portfolio-name-mask"><span>TAEWOONG</span></span><span className="portfolio-name-mask"><span>LEE<span className="portfolio-blue">.</span></span></span></h1>
          <div className="portfolio-hero-position">
            <p>{home.hero.title}</p>
            {home.hero.description && <p className="portfolio-hero-description">{home.hero.description}</p>}
          </div>
        </div>
        <div className="portfolio-hero-bottom">
          <ul aria-label="핵심 역량">{keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}</ul>
          <a href="#projects">주요 프로젝트 <span>↓</span></a>
        </div>
      </section>

      <section id="projects" className="portfolio-section page-shell" data-cms-section="home.projects">
        <SectionHeading eyebrow={home.projects.eyebrow} title={home.projects.title} description={home.projects.description} />
        <PortfolioProjects projects={projects} />
      </section>

      <section id="works" className="portfolio-section page-shell" data-cms-section="home.works">
        <SectionHeading eyebrow={home.works.eyebrow} title={home.works.title} description={home.works.description} />
        <PortfolioWorks works={content.works} categories={content.categories} />
      </section>

      <div className="portfolio-context">
        <section id="about" className="identity portfolio-section page-shell" data-cms-section="home.about">
          <SectionHeading eyebrow={home.about.eyebrow} title={home.about.title} description={home.about.description} />
          <div className="identity-layout">
            <div className="capability-list">
              {capabilities.map((item) => <article key={item.id} className="capability-item" data-reveal><h3>{item.title}</h3><p>{item.description}</p></article>)}
            </div>
          </div>
        </section>

        <section id="experience" className="career portfolio-section page-shell" data-cms-section="home.career">
          <SectionHeading eyebrow={home.career.eyebrow} title={home.career.title} description={home.career.description} />
          <ol className="career-list">{content.career.filter((entry) => entry.visible).reverse().map((entry) => <li className={`career-item${entry.entryType === "personal-project" ? " career-item-personal" : ""}`} key={entry.id}><p className="career-period">{entry.period}</p><div className="career-company"><h3>{entry.company}</h3><p>{entry.team}</p></div><div className="career-detail"><p className="career-role">{entry.role}</p></div></li>)}</ol>
        </section>

        <section id="workflow" className="workflow portfolio-section page-shell" data-cms-section="home.workflow">
          <SectionHeading eyebrow={home.workflow.eyebrow} title={home.workflow.title} description={home.workflow.description} />
          <div className="workflow-list">{content.workflow.filter((item) => item.visible).map((item) => <article className="workflow-item" data-reveal key={item.id}><h3>{item.title}</h3><p>{item.description}</p><p className="workflow-tools">{item.tools.join(" · ")}</p></article>)}</div>
        </section>
      </div>

      <section id="contact" className="portfolio-contact portfolio-section page-shell" data-cms-section="home.contact">
        <div className="contact-ending">
          <div className="contact-copy" data-reveal>
            <p className="eyebrow">{home.contact.eyebrow}</p>
            <h2>{home.contact.title}</h2>
            {home.contact.description && <p className="contact-intro">{home.contact.description}</p>}
            {home.contact.resumeUrl ? <a className="portfolio-link portfolio-resume" href={home.contact.resumeUrl} download target="_blank" rel="noopener noreferrer">PDF 이력서 다운로드 ↓</a> : <button className="portfolio-link portfolio-resume" type="button" disabled>PDF 이력서 · 등록 예정</button>}
          </div>
          <div className="contact-card" data-reveal>
            <p className="contact-name">{name}</p>
            {role && <p className="contact-role">{role}</p>}
            {home.contact.email && <p className="contact-line"><span>Email</span><a href={`mailto:${home.contact.email}`}>{home.contact.email}</a></p>}
            {phone && <p className="contact-line"><span>Phone</span><a href={`tel:${phone}`}>{phone.replace(/^(\d{3})(\d{4})(\d{4})$/, "$1-$2-$3")}</a></p>}
            <p className="contact-line"><span>GitHub</span><a href="https://github.com/livee0322" target="_blank" rel="noopener noreferrer">github.com/livee0322</a></p>
          </div>
        </div>
      </section>
    </main>
  );
}
