import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LandingPage() {
  const { isAuthenticated, user } = useAuth();

  return (
    <main className="main">
      <div className="container">
        <h1>Welcome to My Blog</h1>
        <p>A simple React blog where you can read posts and share your thoughts.</p>
        {isAuthenticated && <p>Logged in as {user.username}.</p>}
        <div
          style={{
            marginTop: "24px",
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <Link className="btn" to={isAuthenticated ? "/posts" : "/login"}>
            {isAuthenticated ? "Go to Posts" : "Login to Get Started"}
          </Link>
          <Link className="btn like-btn" to="/posts">
            Explore Blog
          </Link>
        </div>
      </div>
    </main>
  );
}
