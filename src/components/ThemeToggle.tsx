import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/context/LanguageProvider";

const ThemeToggle = () => {
  const { t } = useLanguage();
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-sm font-medium text-card-foreground">
        {dark ? <Moon size={16} /> : <Sun size={16} />}
        <span>{t("toggles.theme.label")}</span>
      </div>
      <button
        onClick={() => setDark(!dark)}
        className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer ${
          dark ? "bg-primary" : "bg-secondary"
        }`}
        aria-label={t("toggles.theme.aria_toggle")}
      >
        <span
          className={`absolute top-0.5 h-6 w-6 rounded-full bg-primary-foreground shadow-md transition-all duration-300 ${
            dark ? "left-[calc(100%-1.625rem)]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
};

export default ThemeToggle;
