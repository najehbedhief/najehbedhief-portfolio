import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "1CDN",
    category: "Web Development",
    description:
      "A modern CDN management platform built with React and Node.js, focused on performance, file delivery and API-based services.",
    technologies: ["React", "Node.js", "REST API", "JavaScript"],
    image: "src/assets/projects/1cdn.webp",
    live: "https://1cdn.app/",
    github: "#",
  },
  {
    number: "02",
    title: "Lumberjack",
    category: "Backend Development",
    description:
      "A complete learning management system API with authentication, courses, subscriptions, progress tracking and certificates.",
    technologies: ["React", "Node.js", "REST API", "JavaScript"],
    image: "src/assets/projects/lumberjack.webp",
    live: "https://lum.galloni-si.com/",
    github: "#",
  },
  {
    number: "03",
    title: "Vitrolles",
    category: "Backend Development",
    description:
      "A Laravel-based API for managing smart lists, meals and image uploads with a clean service-oriented architecture.",
    technologies: ["WordPress", "PHP", "Gutenberg", "ACF"],
    image: "src/assets/projects/vitrolles--13.webp",
    live: "https://www.vitrolles13.fr/",
    github: "#",
  },

  {
    number: "03",
    title: "Etnafes",
    category: "Full Stack Development",
    description:
      "A Laravel-based API for managing smart lists, meals and image uploads with a clean service-oriented architecture.",
    technologies: ["WordPress", "PHP", "Gutenberg", "ACF"],
    image: "src/assets/projects/etnafes-banner.webp",
    live: "https://etnafes.com/",
    github: "#",
  },
  /*   {
      number: "04",
      title: "Bidhook",
      category: "Frontend Development",
      description:
        "The BidHook Online Auction Platform is an advanced system designed to facilitate online auctions, product listings, bidding processes, and transaction management.",
      technologies: ["React", "TypeScript", "JavaScript"],
      image: "src/assets/projects/bidhook.jpeg",
      live: "https://1cdn.app/",
      github: "#",
    }, */

  {
    number: "04",
    title: "FAST Consulting",
    category: "Frontend Development",
    description:
      "The BidHook Online Auction Platform is an advanced system designed to facilitate online auctions, product listings, bidding processes, and transaction management.",
    technologies: ["React", "TypeScript", "JavaScript"],
    image: "src/assets/projects/fast-consulting-company.webp",
    live: "https://fast-consulting-co.com/",
    github: "#",
  },
  {
    number: "05",
    title: "Lacqorthez Commune",
    category: "Backend Development",
    description:
      "CA digital platform providing public services, local information, administrative resources, and community engagement tools for residents and businesses.",
    technologies: ["WordPress", "PHP", "Gutenberg", "ACF"],
    image: "src/assets/projects/cc-lacqorthez.webp",
    live: "https://www.cc-lacqorthez.fr/",
    github: "#",
  },
  {
    number: "06",
    title: "DMP Mayotte",
    category: "Backend Development",
    description:
      "A Laravel-based API for managing smart lists, meals and image uploads with a clean service-oriented architecture.",
    technologies: ["WordPress", "PHP", "Gutenberg", "ACF"],
    image: "src/assets/projects/dmp-mayotte.webp",
    live: "https://dmp.mayotte.fr/",
    github: "#",
  },
  {
    number: "06",
    title: "Media Web Services",
    category: "Backend Development",
    description:
      "A Laravel-based API for managing smart lists, meals and image uploads with a clean service-oriented architecture.",
    technologies: ["WordPress", "PHP", "MySQL"],
    image: "src/assets/projects/mws.webp",
    live: "https://mws-services.com/",
    github: "#",
  },
  /*   {
      number: "07",
      title: "Power BI Dashboard",
      category: "Data Analytics",
      description:
        "An interactive business intelligence dashboard transforming raw data into meaningful KPIs and visual insights.",
      technologies: ["Power BI", "DAX", "Power Query", "SQL"],
      image: "src/assets/projects/dashboard.jpg",
      live: "#",
      github: "#",
    }, */
  {
    number: "03",
    title: "Ramatuelle",
    category: "Backend Development",
    description:
      "A Laravel-based API for managing smart lists, meals and image uploads with a clean service-oriented architecture.",
    technologies: ["WordPress", "PHP", "Gutenberg", "ACF"],
    image: "src/assets/projects/ramatuelle.webp",
    live: "https://www.ramatuelle.fr/",
    github: "#",
  },

  {
    number: "03",
    title: "Paris School of Economics",
    category: "Backend Development",
    description:
      "A Laravel-based API for managing smart lists, meals and image uploads with a clean service-oriented architecture.",
    technologies: ["WordPress", "PHP", "Gutenberg", "ACF"],
    image: "src/assets/projects/paris-school.webp",
    live: "https://www.parisschoolofeconomics.eu/",
    github: "#",
  },
  {
    number: "03",
    title: "Batiment Ferjani",
    category: "Backend Development",
    description:
      "A Laravel-based API for managing smart lists, meals and image uploads with a clean service-oriented architecture.",
    technologies: ["WordPress", "PHP", "Gutenberg", "ACF"],
    image: "src/assets/projects/pb-ferjani.webp",
    live: "https://pbferjani.com/",
    github: "#",
  },
  {
    number: "03",
    title: "Ussel19",
    category: "Backend Development",
    description:
      "A Laravel-based API for managing smart lists, meals and image uploads with a clean service-oriented architecture.",
    technologies: ["WordPress", "PHP", "Gutenberg", "ACF"],
    image: "src/assets/projects/ussel19.webp",
    live: "https://www.ussel19.fr/",
    github: "#",
  },
  {
    number: "03",
    title: "Mairie Athis Mons",
    category: "Backend Development",
    description:
      "A Laravel-based API for managing smart lists, meals and image uploads with a clean service-oriented architecture.",
    technologies: ["WordPress", "PHP", "Gutenberg", "ACF"],
    image: "src/assets/projects/mairie-athis-mons.webp",
    live: "http://mairie-athis-mons.fr/",
    github: "#",
  },
  /*   {
      number: "08",
      title: "WordPress Solutions",
      category: "CMS Development",
      description:
        "Custom WordPress websites and solutions using advanced content management, custom fields and modern development practices.",
      technologies: ["WordPress", "PHP", "ACF", "Gutenberg"],
      image: "/images/projects/wordpress.webp",
      live: "#",
      github: "#",
    }, */
  /* {
    number: "09",
    title: "React Applications",
    category: "Frontend Development",
    description:
      "Responsive React applications with reusable components, API integration and modern frontend architecture.",
    technologies: ["React", "JavaScript", "Vite", "REST API"],
    image: "/images/projects/react.webp",
    live: "#",
    github: "#",
  }, */
];

const projectImages = import.meta.glob(
  "/src/assets/projects/*",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="section-container">

        <div className="section-heading">
          <div>
            <span className="section-number">02 — PROJECTS</span>

            <h2>
              Things I've <span>built.</span>
            </h2>
          </div>

          <p>
            A selection of projects demonstrating my experience
            across backend, frontend, APIs and data analytics.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>

              {/* Image */}
              <div className="project-card-image">
                {project.image ? (
                  <img
                    src={projectImages[`/${project.image}`]}
                    alt={`${project.title} project screenshot`}
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="750"
                  />
                ) : (
                  <div className="project-image-placeholder">
                    {project.number}
                  </div>
                )}

                {/* <span className="project-card-number">
                  {project.number}
                </span> */}
              </div>

              {/* Content */}
              <div className="project-card-content">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-links">

                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Project ↗
                    </a>
                  )}

                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub ↗
                    </a>
                  )}

                </div>

              </div>
            </article>
          ))}
        </div>

        {/* <div className="projects-footer">
          <p>Want to see more of my work?</p>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub Profile ↗
          </a>
        </div> */}

      </div>
    </section>
  );
}

export default Projects;