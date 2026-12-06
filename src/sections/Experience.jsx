import { certifications, education, work } from "../data/experience.js";
import { skills } from "../data/skills.js";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="section-title">
          Experience
        </h2>

        <div className="experience-grid">
          <div>
            <h3 className="subhead">Work</h3>
            <ol className="timeline">
              {work.map((job) => (
                <li key={job.role + job.org} className="timeline-item">
                  <p className="timeline-period">{job.period || job.type}</p>
                  <div>
                    <p className="timeline-role">{job.role}</p>
                    <p className="timeline-org">
                      {job.org}
                      {job.location && <span className="timeline-location">{job.location}</span>}
                    </p>
                    <ul className="timeline-points">
                      {job.points.map((point) => (
                        <li key={point.slice(0, 24)}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="subhead">Education</h3>
            <ol className="timeline">
              {education.map((item) => (
                <li key={item.school} className="timeline-item">
                  <p className="timeline-period">{item.period}</p>
                  <div>
                    <p className="timeline-role">{item.school}</p>
                    <p className="timeline-org">{item.degree}</p>
                    {item.note && <p>{item.note}</p>}
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="subhead">Certifications</h3>
            <ul className="timeline">
              {certifications.map((item) => (
                <li key={item.name} className="timeline-item">
                  <p className="timeline-period">{item.period}</p>
                  <div>
                    <p className="timeline-role">{item.name}</p>
                    <p className="timeline-org">{item.issuer}</p>
                    {item.note && <p>{item.note}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="subhead">Skills</h3>
        <dl className="skills">
          {skills.map((group) => (
            <div key={group.group} className="skills-group">
              <dt>{group.group}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
