import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg px-4"
      style={{ background: "#e9dfd3" }}
    >
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/" style={{ color: "#7b5e44" }}>
          🐾 AnimalsWorld
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" style={{ color: "#5c4634" }} to="/">
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" style={{ color: "#5c4634" }} to="/login">
                Login / Registro
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" style={{ color: "#5c4634" }} to="/contact">
                Contacto
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
