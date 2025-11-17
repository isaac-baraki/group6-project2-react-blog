import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();

  return (
    <main>
      <section
        className="container"
        style={{
          padding: "56px 0 40px",
        }}
      >
        <div
          style={{
            textAlign: "left",
            maxWidth: 720,
            margin: "0 auto",
          }}
        >
          <h1 style={{ fontSize: "2.5rem", marginBottom: 16 }}>
            {isAuthenticated
              ? `Welcome back, ${user.username}!`
              : "Welcome to My Blog"}
          </h1>

          <p style={{ marginBottom: 24, color: "var(--muted)" }}>
            A simple React blog where you can explore posts, read details, and
            share your thoughts in the comments. Log in to start commenting and
            fully explore the app.
          </p>

          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <Link
              to={isAuthenticated ? "/posts" : "/login"}
              className="btn"
            >
              {isAuthenticated ? "Go to Blog Posts" : "Login to Continue"}
            </Link>

            <Link to="/contact" className="btn like-btn">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
