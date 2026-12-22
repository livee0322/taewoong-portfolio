"use client";

import { useState } from "react";
import { GalleryLightbox, GalleryThumb, availableImages, type GalleryImage } from "./PortfolioGallery";
import type { Project } from "@/types/content";

export function PortfolioProjects({ projects }: { projects: Project[] }) {
  const [gallery, setGallery] = useState<{ title: string; images: GalleryImage[]; initialIndex: number } | null>(null);
  const open = (title: string, images: GalleryImage[], first: GalleryImage) =>
    setGallery({ title, images, initialIndex: images.findIndex((image) => image.src === first.src) });

  return (
    <div className="portfolio-projects">
      {projects.map((project) => {
        const images = availableImages([project.homeThumbnail ?? project.thumbnail, project.thumbnail, ...project.gallery]);
        const primary = images[0];
        const story = project.caseStudy;
        const isLivbee = project.slug === "livbee";
        const isLive = project.slug === "shopping-live";
        const screens = isLivbee ? images.filter((image) => image.src.includes("host-profile") || image.src.includes("campaign-detail")) : [];
        return (
          <article key={project.id} className={`portfolio-project${isLivbee ? " is-livbee" : ""}${isLive ? " is-shopping" : ""}`} data-reveal>
            <div className="portfolio-project-visual">
              {primary && <GalleryThumb image={primary} className={isLivbee ? "portfolio-directory" : isLive ? "portfolio-live" : ""} priority={isLivbee} onOpen={() => open(project.title, images, primary)} />}
              {isLive && <div className="portfolio-live-stack">{images.slice(1, 3).map((image) => <GalleryThumb key={image.src} image={image} className="portfolio-live-extra" onOpen={() => open(project.title, images, image)} />)}</div>}
            </div>
            <div className="portfolio-project-copy">
              <p className="portfolio-kicker">{project.category}</p>
              <h3>{project.title}</h3>
              <dl className="portfolio-case-study">
                <div><dt>역할 · 기간 · 기여도</dt><dd>{story?.role || project.roles.join(" · ")}{story ? <small>{story.period} · {story.contribution}</small> : null}</dd></div>
                <div><dt>문제</dt><dd>{story?.problem || "[직접 입력]"}</dd></div>
                <div><dt>해결</dt><dd>{story?.solution || "[직접 입력]"}</dd></div>
                <div><dt>결과</dt><dd>{story?.result || "[실제 수치 입력]"}</dd></div>
              </dl>
              <div className="portfolio-project-links">
                {primary && <button type="button" className="portfolio-link" onClick={() => open(project.title, images, primary)}>화면 보기 <span>({images.length}) ↗</span></button>}
                {isLivbee && project.externalUrl && <a className="portfolio-link portfolio-link-primary" href={project.externalUrl} target="_blank" rel="noopener noreferrer">라이브 사이트 ↗</a>}
              </div>
            </div>
            {screens.length > 0 && <div className="portfolio-flow">
              <div className="portfolio-flow-heading"><h4>매칭 핵심 화면</h4><p>프로필 탐색 → 출연 조건 확인 → 제안·지원</p></div>
              <div className="portfolio-flow-grid">
                {screens.map((image) => <figure key={image.src}><GalleryThumb image={image} className="portfolio-flow-image" onOpen={() => open(project.title, images, image)} /><figcaption>{image.caption.replace("운영 화면 · ", "")}</figcaption></figure>)}
              </div>
            </div>}
          </article>
        );
      })}
      {gallery && <GalleryLightbox title={gallery.title} images={gallery.images} initialIndex={gallery.initialIndex} onClose={() => setGallery(null)} />}
    </div>
  );
}
