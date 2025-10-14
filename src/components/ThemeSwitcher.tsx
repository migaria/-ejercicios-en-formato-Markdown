// src/components/ThemeSwitcher.tsx
import React from "react";
import { useThemeContext } from "../context/ThemeContext";

const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useThemeContext();

  const cardStyle: React.CSSProperties = {
    backgroundColor: theme === "light" ? "#f5f5f5" : "#2d2d2d",
    border: `1px solid ${theme === "light" ? "#dddddd" : "#444"}`,
    borderRadius: "12px",
    padding: "1.5rem",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    width: "fit-content",
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: theme === "light" ? "#2563eb" : "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "0.6rem 1.4rem",
    cursor: "pointer",
    fontSize: "1rem",
    marginTop: "10px",
    transition: "background-color 0.3s ease, transform 0.1s ease",
  };

  return (
    <div style={cardStyle}>
      <p style={{ fontSize: "1.1rem" }}>Tema actual: <b>{theme}</b></p>
      <button
        style={buttonStyle}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        onClick={toggleTheme}
      >
        Cambiar tema
      </button>
    </div>
  );
};

export default ThemeSwitcher;
