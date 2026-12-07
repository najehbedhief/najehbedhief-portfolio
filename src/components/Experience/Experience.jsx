import "./Experience.css";

const experiences = [
  {
    period: "2023 — 2025",
    company: "STRATIS WorldWide",
    role: "PHP / Laravel Developer",
    description:
      "Developed and maintained web applications using PHP, Laravel and WordPress. Worked on backend architecture, APIs, database integration and custom WordPress solutions.",
    technologies: ["PHP", "Laravel", "WordPress", "MySQL", "REST API"],
  },
  {
    period: "2022 — 2023",
    company: "Pinkswan",
    role: "Freelance Web Developer",
    description:
      "Worked on custom WordPress development and backend solutions for international projects, including plugins, APIs and content management features.",
    technologies: ["PHP", "WordPress", "JavaScript", "APIs"],
  },
  {
    period: "2020 — 2022",
    company: "STARTUP ETNAFES",
    role: "Web Developer",
    description:
      "Contributed to web application development and digital products, working across backend development, databases and web technologies.",
    technologies: ["PHP", "Laravel", "JavaScript", "MySQL"],
  },
  {
    period: "2018 — 2020",
    company: "Media Web Services",
    role: "PHP / WordPress Developer",
    description:
      "Developed websites and web applications with PHP and WordPress, implementing custom features and database-driven functionality.",
    technologies: ["PHP", "WordPress", "MySQL", "JavaScript"],
  },
];

function Experience() {
  return (
    <section id="experience" className="experience section">
      <div className="section-container">

        <div className="section-heading">
          <div>
            <span className="section-number">02 — EXPERIENCE</span>

            <h2>
              Where I've <span>worked.</span>
            </h2>
          </div>

          <p>
            Professional experience building web applications,
            backend systems and WordPress solutions.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-item" key={experience.company}>

              <div className="experience-index">
                0{index + 1}
              </div>

              <div className="experience-period">
                {experience.period}
              </div>

              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <h3>{experience.role}</h3>
                    <h4>{experience.company}</h4>
                  </div>

                  <span className="experience-arrow">↗</span>
                </div>

                <p>{experience.description}</p>

                <div className="experience-technologies">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;