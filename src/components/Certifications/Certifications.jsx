import "./Certifications.css";
import archiday from "../../assets/certifications/attestation-data-day.pdf";
import gomycode from "../../assets/certifications/Data-Analytics.pdf";
import softwareAI from "../../assets/certifications/software_ai.pdf";
import ethicalAI from "../../assets/certifications/ethical_ai.pdf";
import generativeAI from "../../assets/certifications/generative_ai.pdf";
import llm from "../../assets/certifications/LLM.pdf";
import sql from "../../assets/certifications/certificat_sql.pdf";

const certifications = [
  {
    year: " Juin 2026",
    title: "Data Analytics",
    organization: "GOMYCODE",
    link:"https://diploma.gomycode.com/?id=31781013652716891",
    image: gomycode,
    description:
      "Gaining hands-on experience in relational database design (SQL Server), data warehousing (SSIS/SSAS), data transformation (Power Query), DAX modeling, Python, and building interactive Power BI dashboards.",
  },
  {
    year: "Aout 2026",
    title: "PL-300 | PRO DATA & AI",
    organization: "ARCHIA365",
    link:"https://www.archialearn.com/attestations/ae12324d-a4a2-4f9a-a1ff-dc790fe02c33",
    image: archiday,
    description:
      "Validating practical competencies in Microsoft Power BI data preparation, DAX data modeling, interactive dashboard creation, and workspace security management.",
  },
  {
    year: "Juin 2026",
    title: "Use Generative AI for Software Development",
    organization: "IBM SkillsBuild",
    link:"https://skills.yourlearning.ibm.com/certificate/share/17795f63a0ewogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIsCiAgImxlYXJuZXJDTlVNIiA6ICI2NDAwMTkxUkVHIiwKICAib2JqZWN0SWQiIDogIkFMTS1DT1VSU0VfNDA1ODg4NCIKfQab8f6cc0ba-10",
    image: softwareAI,
    description:
      "Practical experience using prompt-driven AI tools for code generation, language translation, and debugging.",
  },
  {
    year: "Aout 2026",
    title: "Foundations in Generative AI",
    organization: "IBM SkillsBuild",
    link:"https://skills.yourlearning.ibm.com/certificate/share/ea38f03932ewogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIsCiAgImxlYXJuZXJDTlVNIiA6ICI2NDAwMTkxUkVHIiwKICAib2JqZWN0SWQiIDogIkFMTS1DT1VSU0VfMzk1NTA3OSIKfQ0c709d1314-10",
    image: generativeAI,
    description:
      "Foundational knowledge of generative AI systems, content creation workflows, and practical AI integration.",
  },
  {
    year: "Aout 2026",
    title: "Ethical Considerations for Generative AI",
    organization: "IBM SkillsBuild",
    link:"https://skills.yourlearning.ibm.com/certificate/share/03ea4a89d9ewogICJsZWFybmVyQ05VTSIgOiAiNjQwMDE5MVJFRyIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAib2JqZWN0SWQiIDogIkFMTS1DT1VSU0VfNDA1ODkxNiIKfQfe4eb92922-10",
    image: ethicalAI,
    description:
      "Ethical risks of creating content with generative AI and how to manage them.",
  },
  {
    year: "Aout 2026",
    title: "Introduction to Large Language Models",
    organization: "IBM SkillsBuild",
    link:"https://skills.yourlearning.ibm.com/certificate/share/ae0f1ea798ewogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIsCiAgImxlYXJuZXJDTlVNIiA6ICI2NDAwMTkxUkVHIiwKICAib2JqZWN0SWQiIDogIkFMTS1DT1VSU0VfNDA1ODkxNSIKfQ8ac8b5e2ba-10",
    image: llm,
    description:
      "Advanced practical work with React, Node.js, REST APIs, Laravel, TypeScript and modern development workflows.",
  },
  {
    year: "Décembre 2025",
    title: "SQL from A to Z",
    organization: "Cursa",
    link:"https://cursa.app/fr/mon-certificat/certe0510d6042a9703953db846935e4258a",
    image: sql,
    description:
      "Advanced practical work with React, Node.js, REST APIs, Laravel, TypeScript and modern development workflows.",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="certifications section"
    >
      <div className="section-container">

        <div className="section-heading">
          <div>
            <span className="section-number">
              03 — CERTIFICATIONS
            </span>

            <h2>
              Always <span>learning.</span>
            </h2>
          </div>

          <p>
            Continuous learning and professional development across
            software engineering, AI and data analytics.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <article className="certification-card" key={cert.title}>

              <div className="certification-top">
                <span>0{index + 1}</span>
                <span>{cert.year}</span>
              </div>

              <div className="certification-image">
                {cert.image.endsWith(".pdf") ? (
                  <a href="https://www.archialearn.com/attestations/ae12324d-a4a2-4f9a-a1ff-dc790fe02c33"><iframe
                    src={`${cert.image}#page=1&view=FitH&toolbar=1&navpanes=0`}
                    title={`${cert.title} certificate`}
                    className="certification-pdf"
                    scrolling="yes"
                  /></a>
                ) : (
                  <img src={cert.image} alt={`${cert.organization} logo`} />
                )}
              </div>

              <h3>{cert.title}</h3>

              <h4>{cert.organization}</h4>

              <p>{cert.description}</p>
              <div className="project-links">
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Check Online ↗
                    </a>

                </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certifications;