import FieldPath from "../components/FieldPath.jsx";
import { profile } from "../data/profile.js";
import { asset } from "../utils/asset.js";

// onSelectRoute sets the project filter, so each route jumps
// straight to the matching projects.
export default function Hero({ onSelectRoute }) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1 id="hero-title" className="hero-name">
            <span>{profile.firstName}</span>
            <span>{profile.middleName}</span>
            <span>{profile.lastName}</span>
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <ul className="hero-routes" aria-label="Career focus">
            {profile.routes.map((route) => (
              <li key={route.label}>
                <a href="#projects" onClick={() => onSelectRoute(route.category)}>
                  {route.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="hero-intro">{profile.intro}</p>
          <div className="button-row">
            <a className="button button--primary" href="#projects" onClick={() => onSelectRoute("All")}>
              View projects
            </a>
            <a className="button button--secondary" href={asset(profile.resume)} target="_blank" rel="noreferrer">
              Résumé (PDF)
            </a>
          </div>
        </div>
        <FieldPath />
      </div>
    </section>
  );
}
