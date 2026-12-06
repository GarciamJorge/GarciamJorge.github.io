import { useEffect, useRef } from "react";
import { ProjectLinks, ProjectMeta, TechTags } from "./ProjectMeta.jsx";

// Uses the browser's built-in <dialog>, which handles the keyboard for us:
// focus moves into the dialog, Tab stays inside it, Esc closes it, and
// focus returns to the button that opened it.
export default function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  // Clicking the dark backdrop (outside the panel) closes the dialog.
  function handleClick(event) {
    if (event.target === dialogRef.current) dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={handleClick}
    >
      {project && (
        <div className="dialog-panel">
          <div className="dialog-header">
            <h2 id="dialog-title" className="dialog-title">
              {project.title}
            </h2>
            <button type="button" className="button button--secondary dialog-close" onClick={() => dialogRef.current.close()}>
              Close
            </button>
          </div>

          <ProjectMeta project={project} />
          {project.role && <p className="dialog-role">{project.role}</p>}

          {project.details.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}

          {project.highlights?.length > 0 && (
            <>
              <h3 className="dialog-subhead">Highlights</h3>
              <ul className="dialog-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}

          <h3 className="dialog-subhead">Stack</h3>
          <TechTags items={project.technologies} />

          {(project.repository || project.live) && (
            <div className="button-row">
              <ProjectLinks project={project} />
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
