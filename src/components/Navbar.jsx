import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/" className="navbar-logo">
          <img
            src="/images/spotbylogo.jpg"
            alt="Zaalverhuur logo"
            className="logo"
          />
        </Link>
      </div>

      <div className="navbar-section">
        <ul className="navbar-links">
          <li className="contactnav">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        <div className="dropdown">
          <button
            className="dropdown-btn"
            onClick={() => setOpen(!open)}
          >
            Account ▾
          </button>

          {open && (
            <div className="dropdown-menu">
              {!isLoggedIn ? (
                <>
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                  >
                    Inloggen
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                  >
                    Registreren
                  </Link>
                </>
              ) : (
                <Link
                  to="/logout"
                  onClick={() => setOpen(false)}
                >
                  Uitloggen
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;