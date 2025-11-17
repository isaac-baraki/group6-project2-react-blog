import { useParams } from "react-router-dom";
import { posts } from "../data/posts";
import CommentBox from "../components/CommentBox";
import { useAuth } from "../context/AuthContext";

export default function IndividualPostPage() {
  const { id } = useParams();
  const { user } = useAuth();

  const postId = Number(id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <main className="main">
        <div className="container">
          <h1>Post not found</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="main">
      <div className="container">
        <article className="card">
          <h1 className="card-title">{post.title}</h1>
          <p className="card-content">{post.content}</p>

          <div className="meta">
            <div>
              <strong>Author:</strong> {post.author}
            </div>
            <div>
              <strong>Date:</strong> {post.date}
            </div>
          </div>
        </article>

        <CommentBox
          initialComments={post.comments}
          currentUser={user ? user.username : null}
        />
      </div>
    </main>
  );
}
