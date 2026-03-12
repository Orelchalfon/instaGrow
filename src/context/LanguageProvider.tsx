import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import en from "@/translation/en.json";
import he from "@/translation/he.json";

type Language = "en" | "he";

type TranslationMap = typeof en;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = "app:language";

const translations: Record<Language, TranslationMap> = {
  en,
  he,
};

function resolveTranslation(map: TranslationMap, key: string): string | undefined {
  const segments = key.split(".");
  let current: any = map;

  for (const segment of segments) {
    if (current && typeof current === "object" && segment in current) {
      current = current[segment];
    } else {
      return undefined;
    }
  }

  return typeof current === "string" ? current : undefined;
}

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "en";

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "he") {
    return stored;
  }

  const browserLang = window.navigator.language?.toLowerCase() ?? "";
  if (browserLang.startsWith("he")) return "he";

  return "en";
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    if (typeof window === "undefined") return;

    window.localStorage.setItem(STORAGE_KEY, language);

    const root = document.documentElement;
    const dir = language === "he" ? "rtl" : "ltr";
    const langAttr = language === "he" ? "he" : "en";

    root.setAttribute("dir", dir);
    root.setAttribute("lang", langAttr);
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage: (lang) => setLanguageState(lang),
      t: (key: string) => {
        const map = translations[language];
        const resolved = resolveTranslation(map, key);
        if (resolved !== undefined) return resolved;
        return key;
      },
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
};

