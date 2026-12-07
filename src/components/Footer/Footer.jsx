import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-logo">
          NB<span>.</span>
        </div>

        <p>
          © {new Date().getFullYear()} Najeh Bedhief.
          All rights reserved.
        </p>

        <a href="#home">
          Back to top ↑
        </a>

      </div>
    </footer>
  );
}

export default Footer;