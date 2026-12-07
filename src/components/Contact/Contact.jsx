import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="contact-container">

        <div className="contact-number">
          04 — CONTACT
        </div>

        <div className="contact-content">

          <p className="contact-label">
            HAVE A PROJECT IN MIND?
          </p>

          <h2>
            Let's build something
            <span> great together.</span>
          </h2>

          <p className="contact-description">
            I'm open to freelance projects, remote opportunities
            and interesting collaborations in web development,
            backend engineering and data.
          </p>

          <a
            href="mailto:najah.bedhief@gmail.com"
            className="contact-email"
          >
            najah.bedhief@gmail.com
            <span>↗</span>
          </a>

          <div className="contact-links">

            <a
              href="https://github.com/najehbedhief/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/najeh-bedhief/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;