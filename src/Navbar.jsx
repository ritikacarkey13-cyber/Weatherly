import { Link, useLocation } from "react-router-dom";
function Navbar() {
  const location = useLocation();
return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <span className="nav-brand-icon">☀</span>
        Weatherly
      </Link>

      <div className="nav-links">
        <Link
          to="/"
          className={location.pathname === "/" ? "nav-link active" : "nav-link"}
        >
          Home
        </Link>

        <Link
          to="/about"
          className={location.pathname === "/about" ? "nav-link active" : "nav-link"}
        >
          About
        </Link>

        <Link
          to="/contact"
          className={location.pathname === "/contact" ? "nav-link active" : "nav-link"}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;