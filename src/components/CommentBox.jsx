import { useState } from "react";

export default function CommentBox({ initialComments = [], currentUser }) {
  const [comments, setComments] = useState(initialComments);
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    const label = currentUser ? `${currentUser}: ${trimmed}` : trimmed;
    setComments((prev) => [...prev, label]);
    setText("");
  }

  return (
    <div className="comments">
      <h3>Comments</h3>

      {currentUser ? (
        <form className="comment-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder={`Comment as ${currentUser}`}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btn" type="submit">
            Post
          </button>
        </form>
      ) : (
        <p>Please log in to leave a comment.</p>
      )}

      <div className="existing">
        <ul>
          {comments.map((c, index) => (
            <li key={index}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
