import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLoginClick() {
    navigate("/login");
  }

  function handleLogoutClick() {
    logout();
    navigate("/");
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink
          to="/"
          className="logo"
          style={{ color: "white", textDecoration: "none" }}
        >
          My Blog
        </NavLink>

        <nav className="nav" style={{ display: "flex", gap: 16 }}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/posts"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Blog
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Contact
          </NavLink>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {isAuthenticated && <span>Hi, {user.username}</span>}
          {isAuthenticated ? (
            <button className="btn" onClick={handleLogoutClick}>
              Logout
            </button>
          ) : (
            <button className="btn" onClick={handleLoginClick}>
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
