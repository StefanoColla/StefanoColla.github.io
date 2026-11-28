
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

import type { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const projectRoutes: Record<string, string> = {
    febris: "/projects/febris",
    prognosis: "/projects/prognosis",
    daneion: "/projects/daneion",
    voxchater: "/projects/voxchater",
  };

  const projectRoute = projectRoutes[project.id];

  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>

        <span
          className={`project-status ${
            project.status === "In use" ? "status-active" : ""
          }`}
        >
          <span className="status-dot" />
          {project.status}
        </span>
      </div>

      <div className="project-card-content">
        <p className="project-category">{project.category}</p>

        <h3>{project.name}</h3>

        <p className="project-description">{project.description}</p>
      </div>

      <div className="project-card-bottom">
        <div className="technology-list">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        {projectRoute ? (
          <Link
            to={projectRoute}
            className="project-link"
            aria-label={`View ${project.name} case study`}
          >
            <FiArrowUpRight />
          </Link>
        ) : (
          <a
            href={`mailto:stefanocolla@hotmail.com?subject=${encodeURIComponent(
              `Project inquiry: ${project.name}`
            )}`}
            className="project-link"
            aria-label={`Ask about ${project.name}`}
          >
            <FiArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}
