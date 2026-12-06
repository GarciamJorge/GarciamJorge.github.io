import { profile } from "../data/profile.js";
import { asset } from "../utils/asset.js";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <img
          className="about-photo"
          src={asset(profile.photo)}
          alt={profile.photoAlt}
          width="400"
          height="500"
          loading="lazy"
        />
        <div className="about-text">
          <h2 id="about-title" className="section-title">
            About
          </h2>
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
