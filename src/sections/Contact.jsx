import { profile } from "../data/profile.js";
import { asset } from "../utils/asset.js";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="section-title">
          Get in touch
        </h2>
        <p className="contact-note">{profile.contactNote}</p>
        <p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
        <ul className="contact-links">
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={asset(profile.resume)} target="_blank" rel="noreferrer">
              Résumé (PDF)
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
