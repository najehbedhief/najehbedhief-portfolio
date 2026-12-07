import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-grid"></div>
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">

          <div className="hero-status">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="hero-intro">
            Hi, I'm
          </p>

          <h1>
            Najeh <span>Bedhief</span>
          </h1>

          <h2>
            Full-Stack <span>Developer</span>
          </h2>

          <p className="hero-description">
            I build scalable web applications, APIs and modern digital
            experiences using Laravel, Node.js, WordPress, React, Vue.js and modern
            web technologies. I also integrate AI features into real-world products. IBM-certified AI Developer. Open to freelance and contract work.</p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects
              <span>↗</span>
            </a>

            <a href="#contact" className="btn btn-secondary">
              Let's Work Together
            </a>
          </div>

          <div className="hero-stack">
            <span>PHP</span>
            <span>Laravel</span>
            <span>React</span>
            <span>Node.js</span>
            <span>WordPress</span>
            <span>Vue.js</span>
          </div>
        </div>

        <div className="hero-side">
          <div className="hero-card">
            <div className="hero-card-top">
              <span>01</span>
              <span>DEVELOPER</span>
            </div>

            <div className="hero-code">
              <span className="code-purple">const</span>{" "}
              <span className="code-blue">developer</span> = {"{"}
              <br />
              &nbsp;&nbsp;name:{" "}
              <span className="code-green">"Najeh"</span>,
              <br />
              &nbsp;&nbsp;role:{" "}
              <span className="code-green">
                "Full-Stack Developer"
              </span>,
              <br />
              &nbsp;&nbsp;stack: [
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;
              <span className="code-green">"Laravel"</span>,
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;
              <span className="code-green">"React"</span>,
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;
              <span className="code-green">"Node.js"</span>
              <br />
              &nbsp;&nbsp;]
              <br />
              {"}"};
            </div>
          </div>
        </div>
      </div>

      {/* <a href="#about" className="hero-scroll">
        <span>Scroll to explore</span>
        <span className="scroll-arrow">↓</span>
      </a> */}
    </section>
  );
}

export default Hero;