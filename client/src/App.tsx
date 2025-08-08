
import React from "react";
import Home from "./pages/Home";
import { BookmarkProvider } from "./context/BookmarkContext";
import { ThemeProvider } from "./context/ThemeContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/App.css";

function App() {
  return (
    <ThemeProvider>
      <BookmarkProvider>
        <div className="app-bg min-vh-100">
          <header
            className="navbar sticky-top mb-4"
            style={{
              background: "linear-gradient(90deg, #4f8cff 0%, #6f6fff 100%)",
              borderRadius: "0 0 22px 22px",
              boxShadow: "0 4px 24px rgba(79,140,255,0.10)",
              padding: "0.5rem 0",
              minHeight: 72,
              zIndex: 1020,
            }}
          >
            <div className="container-fluid d-flex align-items-center justify-content-between">
              <span
                className="navbar-brand fw-bold fs-3"
                style={{
                  color: "#fff",
                  letterSpacing: "1px",
                  textShadow: "0 2px 8px rgba(0,0,0,0.10)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{fontSize:'1.7em', marginRight:8}}>💼</span> JobFinder
              </span>
              <div className="d-flex align-items-center ms-auto" style={{gap:16}}>
                {/* Theme toggle will be placed here by Home */}
              </div>
            </div>
          </header>
          <main className="container pb-5">
            <Home />
          </main>
        </div>
      </BookmarkProvider>
    </ThemeProvider>
  );
}

export default App;
