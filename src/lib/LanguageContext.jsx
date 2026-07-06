import React, { createContext, useContext, useState, useEffect } from "react";
import { translations, LANGUAGES } from "./translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved =
      typeof window !== "undefined" &&
      window.localStorage.getItem("portfolio-lang");
    return saved || "en";
  });

  useEffect(() => {
    window.localStorage.setItem("portfolio-lang", lang);
  }, [lang]);

  const t = translations[lang];
  const changeLang = (code) => setLang(code);

  return (
    <LanguageContext.Provider
      value={{ lang, t, changeLang, languages: LANGUAGES }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
