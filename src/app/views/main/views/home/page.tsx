import PostList from "@/components/modules/posts";
import { Post } from "@/types/post";
import { useEffect, useState } from "react";

const Home = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // Load posts from chrome.storage on mount
  useEffect(() => {
    loadPosts();
    
    // Listen for storage changes
    const handleStorageChange = () => {
      loadPosts();
    };
    
    chrome.storage.onChanged.addListener(handleStorageChange);
    
    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
  }, []);

  // Filter posts whenever search query or posts change
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredPosts(posts);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = posts.filter((post) =>
        post.content.toLowerCase().includes(query) ||
        post.keywords.some((kw) => kw.toLowerCase().includes(query))
      );
      setFilteredPosts(filtered);
    }
  }, [searchQuery, posts]);

  const loadPosts = async () => {
    try {
      const result = await chrome.storage.local.get(["posts"]);
      const loadedPosts: Post[] = (result.posts as Post[]) || [];
      setPosts(loadedPosts);
      setFilteredPosts(loadedPosts);
    } catch (error) {
      console.error("Error loading posts:", error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="scanner-container">
      <header className="scanner-header">
        <h1>🔍 Facebook Post Scanner</h1>
        <p className="subtitle">
          Tìm kiếm posts từ Facebook feed của bạn
        </p>
      </header>

      {loading ? (
        <div className="loading">Đang tải dữ liệu...</div>
      ) : (
        <PostList posts={filteredPosts} />
      )}
    </div>
  );
}

export default Home