import PostList from "../components/PostList";
import { posts } from "../data/posts";

export default function BlogPostsPage() {
  return (
    <main className="main">
      <div className="container">
        <h1>All Blog Posts</h1>
        <PostList posts={posts} />
      </div>
    </main>
  );
}
