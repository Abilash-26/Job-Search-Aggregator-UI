import React from "react";
import { useTheme } from "../context/ThemeContext";


const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      className="btn btn-outline-light rounded-circle shadow-sm d-flex align-items-center justify-content-center"
      style={{ width: 40, height: 40 }}
      title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      onClick={toggleTheme}
    >
      {theme === "light" ? (
        <span role="img" aria-label="dark"><svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M6 0a.5.5 0 0 1 .5.5V2a.5.5 0 0 1-1 0V.5A.5.5 0 0 1 6 0zm3.364 1.05a.5.5 0 0 1 .707 0l1.06 1.06a.5.5 0 1 1-.707.708l-1.06-1.06a.5.5 0 0 1 0-.708zM16 6a.5.5 0 0 1-.5.5H14a.5.5 0 0 1 0-1h1.5A.5.5 0 0 1 16 6zm-1.05 3.364a.5.5 0 0 1 0 .707l-1.06 1.06a.5.5 0 1 1-.708-.707l1.06-1.06a.5.5 0 0 1 .708 0zM6 16a.5.5 0 0 1-.5-.5V14a.5.5 0 0 1 1 0v1.5a.5.5 0 0 1-.5.5zm-3.364-1.05a.5.5 0 0 1-.707 0l-1.06-1.06a.5.5 0 1 1 .707-.708l1.06 1.06a.5.5 0 0 1 0 .708zM0 10a.5.5 0 0 1 .5-.5H2a.5.5 0 0 1 0 1H.5A.5.5 0 0 1 0 10zm1.05-3.364a.5.5 0 0 1 0-.707l1.06-1.06a.5.5 0 1 1 .708.707l-1.06 1.06a.5.5 0 0 1-.708 0zM8 4a4 4 0 1 0 0 8A4 4 0 0 0 8 4z"/></svg></span>
      ) : (
        <span role="img" aria-label="light"><svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M12.293 9.293a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 7 15V1a1 1 0 0 1 1.707-.707l4 4a1 1 0 0 1 0 1.414l-4 4z"/></svg></span>
      )}
    </button>
  );
};

export default ThemeToggle;
