import { useState } from "react";

export default function SearchBar({ onSearch }) {
  // Tự quản lý nội dung gõ ngay tại nội bộ Component con, không cần mượn useReducer của cha
  const [keyword, setKeyword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(keyword); // Bắn từ khóa ngược lên cho Component cha xử lý
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar-form">
      <input
        type="text"
        placeholder="Search for first name, last name..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <button type="submit" className="btn-go">
        Go!
      </button>
    </form>
  );
}
