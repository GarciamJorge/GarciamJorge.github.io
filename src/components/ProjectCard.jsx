import { asset } from "../utils/asset.js";
import { ProjectFacts, ProjectLinks, ProjectMeta, hasMoreDetails } from "./ProjectMeta.jsx";

// One project card. The featured card uses a wider two-column layout.
export default function ProjectCard({ project, featured = false, onOpen }) {
  const titleId = `project-${project.id}`;
  const showDetails = hasMoreDetails(project);
  const hasLinks = project.live || project.repository;

  return (
    <article className={featured ? "card card--featured" : "card"} aria-labelledby={titleId}>
      <img
        className="card-image"
        src={asset(project.image)}
        alt=""
        width="800"
        height="500"
        loading={featured ? "eager" : "lazy"}
      />
      <div className="card-body">
        <h3 id={titleId} className="card-title">
          {project.title}
        </h3>
        <ProjectMeta project={project} />
        <ProjectFacts project={project} />
        {(hasLinks || showDetails) && (
          <div className="button-row">
            <ProjectLinks project={project} />
            {showDetails && (
              <button
                type="button"
                className="button button--secondary"
                onClick={() => onOpen(project.id)}
                aria-label={`More details about ${project.title}`}
              >
                More details
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
