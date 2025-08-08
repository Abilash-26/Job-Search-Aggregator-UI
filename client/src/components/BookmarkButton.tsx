import React from "react";
import { useBookmarks } from "../context/BookmarkContext";

const BookmarkButton = ({ jobId }: { jobId: string }) => {
  const { bookmarks, toggleBookmark } = useBookmarks();
  const isBookmarked = bookmarks.includes(jobId);

  return (
    <button
      className={`btn btn-${isBookmarked ? "warning" : "outline-secondary"} btn-sm`}
      onClick={() => toggleBookmark(jobId)}
    >
      {isBookmarked ? "Bookmarked" : "Bookmark"}
    </button>
  );
};

export default BookmarkButton;
