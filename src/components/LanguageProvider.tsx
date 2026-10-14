"use client";
import { createContext, useContext, useState } from "react";

type Language = "es" | "en";
type LanguageContextValue = { language: Language; toggleLanguage: () => void };
const LanguageContext = createContext<LanguageContextValue>({ language: "es", toggleLanguage: () => {} });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");
  const toggleLanguage = () => setLanguage((current) => current === "es" ? "en" : "es");
  return <LanguageContext.Provider value={{ language, toggleLanguage }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { return useContext(LanguageContext); }
