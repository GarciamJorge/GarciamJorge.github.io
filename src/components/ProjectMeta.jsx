// Small shared pieces used by the project cards and the dialog.

export function ProjectMeta({ project }) {
  return (
    <p className="project-meta">
      <span>{project.category}</span>
      {project.period && <span className="project-period">{project.period}</span>}
      {project.status && <span className="badge">{project.status}</span>}
    </p>
  );
}

export function TechTags({ items }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// The five parts every card shows: problem, what I built, result, stack.
// (Links sit in the card's button row.)
export function ProjectFacts({ project }) {
  return (
    <dl className="facts">
      <div>
        <dt>Problem</dt>
        <dd>{project.problem}</dd>
      </div>
      <div>
        <dt>What I built</dt>
        <dd>{project.built}</dd>
      </div>
      <div className="facts-result">
        <dt>Result</dt>
        <dd>{project.result}</dd>
      </div>
      <div>
        <dt>Stack</dt>
        <dd>
          <TechTags items={project.technologies} />
        </dd>
      </div>
    </dl>
  );
}

// aria-label gives screen readers the full name ("View code for ..."),
// so the visible text can stay short.
export function ProjectLinks({ project }) {
  return (
    <>
      {project.live && (
        <a
          className="button button--primary"
          href={project.live}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.liveLabel || "Open demo"} for ${project.title} (opens in a new tab)`}
        >
          {project.liveLabel || "Open demo"}
        </a>
      )}
      {project.repository && (
        <a
          className="button button--secondary"
          href={project.repository}
          target="_blank"
          rel="noreferrer"
          aria-label={`View code for ${project.title} (opens in a new tab)`}
        >
          View code
        </a>
      )}
    </>
  );
}

export function hasMoreDetails(project) {
  return project.details?.length > 0 || project.highlights?.length > 0;
}
