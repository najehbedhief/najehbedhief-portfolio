import "./Skills.css";

const skills = [
	{
		category: "Backend",
		description: "Building robust APIs and scalable server-side applications.",
		technologies: ["PHP", "Laravel", "Node.js", "REST APIs"],
	},
	{
		category: "Frontend",
		description: "Creating responsive and modern user interfaces with a focus on usability and performance.",
		technologies: ["React", "JavaScript", "TypeScript", "Vue.js"],
	},
	{
		category: "CMS",
		description: "Developing and customizing professional WordPress solutions.",
		technologies: ["WordPress", "Elementor", "ACF", "Gutenberg"],
	},
	{
		category: "Database",
		description: "Building, managing, and optimizing relational databases.",
		technologies: ["Microsoft SQL Server", "MySQL", "PostgreSQL", "SQL"],
	},
	{
		category: "DevOps",
		description: "Managing development environments and deployment workflows.",
		technologies: ["Docker", "Git", "GitHub", "Linux"],
	},
	{
		category: "Data",
		description: "Transforming data into useful insights and dashboards.",
		technologies: ["Power BI", "DAX", "Power Query", "Data Analysis"],
	},
];

const technologyColors = {
	PHP: { background: "#777bb4", color: "#fff" },
	Laravel: { background: "#ef4444", color: "#fff" },
	"Node.js": { background: "#5fa04e", color: "#fff" },
	"REST APIs": { background: "#2563eb", color: "#fff" },
	React: { background: "#61dafb", color: "#0f172a" },
	JavaScript: { background: "#f7df1e", color: "#1f2937" },
	TypeScript: { background: "#3178c6", color: "#fff" },
	"Vue.js": { background: "#42b883", color: "#fff" },
	WordPress: { background: "#21759b", color: "#fff" },
	Elementor: { background: "#92003b", color: "#fff" },
	ACF: { background: "#00699c", color: "#fff" },
	Gutenberg: { background: "#6d5bd0", color: "#fff" },
	MySQL: { background: "#00758f", color: "#fff" },
	PostgreSQL: { background: "#336791", color: "#fff" },
	SQL: { background: "#0ea5e9", color: "#fff" },
	Prisma: { background: "#2d3748", color: "#fff" },
	Docker: { background: "#2496ed", color: "#fff" },
	Git: { background: "#f05032", color: "#fff" },
	GitHub: { background: "#24292f", color: "#fff" },
	Linux: { background: "#f6c343", color: "#1f2937" },
	"Power BI": { background: "#f2c811", color: "#1f2937" },
	DAX: { background: "#ed7d31", color: "#fff" },
	"Power Query": { background: "#00a1f1", color: "#fff" },
	"Data Analysis": { background: "#14b8a6", color: "#fff" },
};

function Skills() {
	return (
		<section id="skills" className="skills section">
			<div className="section-container">
				<div className="section-heading">
					<div>
						<span className="section-number">01 — SKILLS</span>
						<h2>
							What I <span>work with.</span>
						</h2>
					</div>

					<p>
						A combination of backend development, frontend engineering, databases,
						CMS development and data analytics.
					</p>
				</div>

				<div className="skills-grid">
					{skills.map((skill, index) => (
						<article className="skill-card" key={skill.category}>
							{/* <div className="skill-card-number">0{index + 1}</div> */}

							<h3>{skill.category}</h3>

							<p>{skill.description}</p>

							<div className="skill-technologies">
								{skill.technologies.map((technology) => (
									<span
										key={technology}
										style={{
											...technologyColors[technology],
											borderColor: technologyColors[technology]?.background,
										}}
									>
										{technology}
									</span>
								))}
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

export default Skills;