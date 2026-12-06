import { useState } from "react";
import FilterButtons from "../components/FilterButtons.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectDialog from "../components/ProjectDialog.jsx";
import { projects } from "../data/projects.js";
import { profile } from "../data/profile.js";
import { asset } from "../utils/asset.js";

// Category buttons are built from the data, so a new category in
// projects.js shows up here automatically.
export const categories = ["All", ...new Set(projects.map((project) => project.category))];

// category and onCategoryChange come from App, so the hero's route
// links can set the filter too.
export default function Projects({ category, onCategoryChange }) {
  const [openId, setOpenId] = useState(null);

  const visible = category === "All" ? projects : projects.filter((project) => project.category === category);
  const featured = visible.find((project) => project.featured);
  const others = visible.filter((project) => project !== featured);
  const openProject = projects.find((project) => project.id === openId) || null;

  // A route-specific résumé if one is set for this filter, else the main one.
  const routeResume = profile.resumeByCategory?.[category];
  const resumeHref = asset(routeResume || profile.resume);
  const resumeLabel = routeResume ? `Résumé for ${category} (PDF)` : "Résumé (PDF)";

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects-header">
          <h2 id="projects-title" className="section-title">
            Projects
          </h2>
          <FilterButtons options={categories} selected={category} onSelect={onCategoryChange} />
          <p className="projects-status">
            <span aria-live="polite">
              Showing {visible.length} of {projects.length} projects
            </span>
            <a href={resumeHref} target="_blank" rel="noreferrer">
              {resumeLabel}
            </a>
          </p>
        </div>

        {featured && <ProjectCard project={featured} featured onOpen={setOpenId} />}

        {others.length > 0 && (
          <div className="card-grid">
            {others.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setOpenId} />
            ))}
          </div>
        )}
      </div>

      <ProjectDialog project={openProject} onClose={() => setOpenId(null)} />
    </section>
  );
}
