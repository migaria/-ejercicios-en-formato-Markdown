// src/components/Settings.tsx
import React from "react";
import { useThemeContext } from "../context/ThemeContext";
import { useLanguageContext } from "../context/LanguageContext";

const Settings: React.FC = () => {
  const { theme, toggleTheme } = useThemeContext();
  const { language, switchLanguage } = useLanguageContext();

  const cardStyle: React.CSSProperties = {
    backgroundColor: theme === "light" ? "#f5f5f5" : "#2d2d2d",
    border: `1px solid ${theme === "light" ? "#dddddd" : "#444"}`,
    borderRadius: "12px",
    padding: "1.5rem",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    width: "fit-content",
    marginTop: "1rem",
  };

  const buttonStyle: React.CSSProperties = {
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "0.6rem 1.2rem",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "background-color 0.3s ease, transform 0.1s ease",
  };

  const buttonThemeStyle = {
    ...buttonStyle,
    backgroundColor: theme === "light" ? "#2563eb" : "#3b82f6",
  };

  const buttonLangStyle = {
    ...buttonStyle,
    backgroundColor: theme === "light" ? "#16a34a" : "#22c55e",
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ fontSize: "1.3rem", marginBottom: "10px" }}>Configuración</h2>
      <p>Tema actual: <b>{theme}</b></p>
      <p>Idioma actual: <b>{language}</b></p>
      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "1rem" }}>
        <button
          style={buttonThemeStyle}
          onClick={toggleTheme}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Cambiar tema
        </button>
        <button
          style={buttonLangStyle}
          onClick={switchLanguage}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Cambiar idioma
        </button>
      </div>
    </div>
  );
};

export default Settings;
