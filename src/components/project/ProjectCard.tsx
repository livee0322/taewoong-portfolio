"use client";

import { useState } from "react";
import type { Project } from "@/types/content";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const [view, setView] = useState(0);
  const views = [project.homeThumbnail ?? project.thumbnail];
  if (project.slug === "livbee") {
    views.push(...project.gallery.filter(item => /host-profile|campaign-detail/.test(item.src ?? "")));
  }
  const thumbnail = views[view] ?? views[0];
  const hasImage = Boolean(thumbnail.src);

  const media = (
    <MediaPlaceholder
      key={thumbnail.src}
      media={thumbnail}
      priority={false}
      fit="contain"
      imageSizes={featured ? "(max-width: 767px) 100vw, (max-width: 1600px) 92vw, 1440px" : undefined}
      className={project.slug === "livbee" && project.homeThumbnail ? "livbee-directory-capture" : undefined}
      hoverCaption={{ label: project.title, title: project.slug === "livbee" ? thumbnail.caption.replace("운영 화면 · ", "").replace("LIVBEE · ", "") : project.summary }}
      zoom
    />
  );

  return (
    <article className={`project-card${featured ? " project-card--featured" : ""}${hasImage ? "" : " project-card--unpictured"}`}>
      {hasImage ? <div className="project-card-media">
        {views.length > 1 && <div className="screen-picker" role="group" aria-label="LIVBEE 화면 선택">
          {views.map((item, i) => <button key={item.src} type="button" aria-pressed={view === i} onClick={() => setView(i)}>
            {["쇼호스트 목록", "프로필 상세", "공고 상세"][i]}
          </button>)}
        </div>}
        {media}
      </div> : null}
      <div className="project-card-meta">
        <p className="eyebrow">{project.number} / {project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-card-summary">{project.summary}</p>
      </div>
    </article>
  );
}
