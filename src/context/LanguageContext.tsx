
import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
interface LanguageState {
  language: "español" | "inglés";
  switchLanguage: () => void;
}

const LanguageContext = createContext<LanguageState | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<"español" | "inglés">("español");

  const switchLanguage = () => {
    setLanguage((prev) => (prev === "español" ? "inglés" : "español"));
  };

  return (
    <LanguageContext.Provider value={{ language, switchLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguageContext = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguageContext debe usarse dentro de un LanguageProvider");
  return context;
};
