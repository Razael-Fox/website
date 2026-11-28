import { ArrowUpRight, Tag } from "reicon-react";
import type { Project } from "@/types";
import { BrandIcon, platformBrand } from "@/components/BrandIcon";

interface ProjectCardProps {
  project: Project;
}

/** Kartu proyek: Title, Url (tombol Visit), Description, Tags. */
export function ProjectCard({ project }: ProjectCardProps) {
  const { title, url, description, tags, platform } = project;

  return (
    <article className="glass card project-card">
      <header className="project-card__header">
        <span className="project-card__platform" aria-hidden="true">
          <BrandIcon name={platformBrand(platform)} size={18} />
        </span>
        <h3 className="project-card__title">{title}</h3>
      </header>

      {description ? (
        <p className="project-card__description">{description}</p>
      ) : null}

      {tags.length > 0 ? (
        <ul className="tag-list" aria-label="Tags">
          {tags.map((tag) => (
            <li key={tag} className="tag">
              <Tag size={12} aria-hidden="true" />
              <span>{tag}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <a
        className="button button--primary project-card__visit"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Visit</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}
