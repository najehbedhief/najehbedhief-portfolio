import "./Education.css";

const education = [
  {
    period: "2013 — 2015",
    degree: "Master's Degree in Computer Networks",
    school: "Institut Supérieur d'Informatiques et des Technologies de Communication",
    description:
      "Research-oriented master's degree focused on computer networks, distributed systems and information technologies.",
  },
  {
    period: "2009 — 2012",
    degree: "Bachelor's Degree in Applied Telecommunications",
    school: "Institut Supérieur d'Informatiques et des Technologies de Communication",
    description:
      "University degree focused on telecommunications, computer networks and information technologies.",
  },
];

function Education() {
  return (
    <section id="education" className="education section">
      <div className="section-container">

        <div className="section-heading">
          <div>
            <span className="section-number">04 — EDUCATION</span>

            <h2>
              My <span>background.</span>
            </h2>
          </div>

          <p>
            Academic training in telecommunications, computer
            networks and information technology.
          </p>
        </div>

        <div className="education-list">
          {education.map((item, index) => (
            <article className="education-item" key={item.degree}>

              <div className="education-number">
                0{index + 1}
              </div>

              <div className="education-period">
                {item.period}
              </div>

              <div className="education-content">
                <h3>{item.degree}</h3>

                <h4>{item.school}</h4>

                <p>{item.description}</p>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;