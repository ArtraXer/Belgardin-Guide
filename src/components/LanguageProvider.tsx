"use client";

import { createContext, useContext } from "react";
import { usePathname, useRouter } from "next/navigation";

export type Language = "es" | "en";

type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: "es",
  toggleLanguage: () => { },
});

export function LanguageProvider({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Language;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const language = locale;

  const toggleLanguage = () => {
    const segments = (pathname ?? "/").split("/");
    segments[1] = language === "es" ? "en" : "es";

    router.push(segments.join("/") || `/${language === "es" ? "en" : "es"}`);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}