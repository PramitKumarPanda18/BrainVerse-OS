import "./Footer.css";

import { Link } from "react-router-dom";

import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <h2>BrainVerse OS</h2>

        <p>
          Your AI Powered Second Brain for managing notes,
          tasks and productivity in one intelligent workspace.
        </p>

      </div>

      <div className="footer-links">

        <Link to="/">Home</Link>

        <Link to="/">Features</Link>

        <Link to="/">About</Link>

        <Link to="/">Contact</Link>

      </div>

      <div className="footer-social">

        <a href="https://github.com" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>

        <a href="https://twitter.com" target="_blank" rel="noreferrer">
          <FaTwitter />
        </a>

        <a href="mailto:example@gmail.com">
          <FaEnvelope />
        </a>

      </div>

      <div className="footer-bottom">

        © {new Date().getFullYear()} BrainVerse OS. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;