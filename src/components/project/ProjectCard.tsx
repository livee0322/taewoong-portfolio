import type { Project } from "@/types/content";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const thumbnail = project.homeThumbnail ?? project.thumbnail;
  const hasImage = Boolean(thumbnail.src);

  const media = (
    <MediaPlaceholder
      media={thumbnail}
      priority={project.sortOrder === 1}
      fit="contain"
      imageSizes={featured ? "(max-width: 767px) 100vw, (max-width: 1600px) 92vw, 1440px" : undefined}
      className={project.slug === "livbee" && project.homeThumbnail ? "livbee-directory-capture" : undefined}
      hoverCaption={{ label: project.category, title: project.title, description: project.summary }}
    />
  );

  return (
    <article className={`project-card${featured ? " project-card--featured" : ""}${hasImage ? "" : " project-card--unpictured"}`}>
      {hasImage ? <div className="project-card-media">{media}</div> : null}
      <div className="project-card-meta">
        <p className="eyebrow">{project.number} / {project.category} / {project.year}</p>
        <h3>{project.title}</h3>
        <p className="project-card-summary">{project.summary}</p>
        <ul className="project-card-tags" aria-label={`${project.title} 역할`}>
          {project.roles.slice(0, 3).map((role) => <li key={role}>{role}</li>)}
        </ul>
      </div>
    </article>
  );
}
