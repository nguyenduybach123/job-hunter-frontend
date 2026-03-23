import { Post } from "../types/post";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const handleClick = () => {
    window.open(post.link, "_blank");
  };

  // Truncate long text
  const truncateText = (text: string, maxLength: number = 300) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <div className="post-card" onClick={handleClick}>
      <div className="post-header">
        {post.author && (
          <div className="post-author">👤 {post.author}</div>
        )}
        {post.timestamp && (
          <div className="post-time">🕐 {post.timestamp}</div>
        )}
      </div>

      <div className="post-content">
        <p>{truncateText(post.text)}</p>
      </div>

      <div className="post-footer">
        <div className="keywords">
          {post.foundKeywords.map((keyword) => (
            <span key={keyword} className="keyword-tag">
              {keyword}
            </span>
          ))}
        </div>
        <div className="open-link">
          Mở post →
        </div>
      </div>
    </div>
  );
}
