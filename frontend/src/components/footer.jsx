
import { Link, useLocation } from "react-router-dom";

function Footer() {
  const location = useLocation();
  const currentPath = location.pathname;

  let linkText = "";
  let linkPath = "";

  if (currentPath === "/") {
    linkText = "Home";
    linkPath = "/";
  } else if (currentPath === "/login") {
    linkText = "Login";
    linkPath = "/login";
  } else if (currentPath === "/contact") {
    linkText = "Contacto";
    linkPath = "/contact";
  }

  return (
    <footer
      className="text-center py-3"
      style={{ background: "#e9dfd3", color: "#5c4634" }}
    >
      © {new Date().getFullYear()} AnimalsWorld ·{" "}
      {linkText && (
        <Link
          to={linkPath}
          className="fw-bold"
          style={{ textDecoration: "none", color: "#7b5e44" }}
        >
          {linkText}
        </Link>
      )}
    </footer>
  );
}

export default Footer;
