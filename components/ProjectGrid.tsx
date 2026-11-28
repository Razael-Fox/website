import type { Project } from "@/types";
import { ProjectCard } from "@/components/ProjectCard";

interface ProjectGridProps {
  projects: Project[];
}

/** Card group berisi repo proyek (GitHub/GitLab/Codeberg) dari file JSON. */
export function ProjectGrid({ projects }: ProjectGridProps) {
  if (projects.length === 0) {
    return <p className="empty-state">Belum ada proyek.</p>;
  }

  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.url} project={project} />
      ))}
    </div>
  );
}
