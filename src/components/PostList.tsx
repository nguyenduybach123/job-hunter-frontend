import { Post } from "../types/post";
import PostCard from "./PostCard.tsx";
import "./PostList.css";

interface PostListProps {
  posts: Post[];
}

export default function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h2>Chưa có posts nào</h2>
        <p>
          Vào Facebook và cuộn xuống để extension tự động scan posts
        </p>
        <a 
          href="https://www.facebook.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="go-facebook-btn"
        >
          Mở Facebook →
        </a>
      </div>
    );
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
