import React, { createContext, useContext, useState } from "react";

const BookmarkContext = createContext<any>(null);

export const useBookmarks = () => useContext(BookmarkContext);

export const BookmarkProvider = ({ children }: { children: React.ReactNode }) => {
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem("bookmarks") || "[]")
  );

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const updated = prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id];
      localStorage.setItem("bookmarks", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, toggleBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
};
