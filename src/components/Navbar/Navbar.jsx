import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBrain } from "react-icons/fa6";
import "./Navbar.css";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <Link to="/" className="navbar-logo">
        <FaBrain className="logo-icon" />
        <span>BrainVerse OS</span>
      </Link>

      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/">Features</Link>
        <Link to="/">About</Link>
        <Link to="/">Contact</Link>
      </nav>

      <div className="navbar-actions">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/signup" className="signup-btn">
          Get Started
        </Link>
      </div>
    </header>
  );
}

export default Navbar;