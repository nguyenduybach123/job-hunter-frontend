import { useState } from "react";
import "./SearchBar.css";

interface SearchBarProps {
  onSearch: (query: string) => void;
  totalPosts: number;
  filteredPosts: number;
  onClear: () => void;
}

export default function SearchBar({ 
  onSearch, 
  totalPosts, 
  filteredPosts,
  onClear 
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <div className="search-bar-container">
      <div className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="Tìm kiếm posts... (vd: tuyển dụng, job, intern)"
          value={query}
          onChange={handleChange}
        />
        {query && (
          <button className="clear-btn" onClick={handleClear}>
            ✕
          </button>
        )}
      </div>
      
      <div className="stats">
        <span className="stat-item">
          📊 Tổng: <strong>{totalPosts}</strong> posts
        </span>
        <span className="stat-item">
          ✅ Hiển thị: <strong>{filteredPosts}</strong> posts
        </span>
        <button className="danger-btn" onClick={onClear}>
          🗑️ Xóa tất cả
        </button>
      </div>
    </div>
  );
}
