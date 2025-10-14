// src/App.tsx
import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import ThemeSwitcher from "./components/ThemeSwitcher";
import Settings from "./components/Settings";

const App: React.FC = () => {
  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    gap: "1.5rem",
    textAlign: "center",
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div style={containerStyle}>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Ejercicios de Context en React</h1>
          <ThemeSwitcher />
          <Settings />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
