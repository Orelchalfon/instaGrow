import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageProvider";

const LanguageToggle = () => {
  const { language, setLanguage, t } = useLanguage();
  const isHebrew = language === "he";

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-sm font-medium text-card-foreground">
        <Globe size={16} />
        <span>{t("toggles.language.label")}</span>
      </div>
      <button
        onClick={() => setLanguage(isHebrew ? "en" : "he")}
        className={`relative w-12 h-7 rounded-full transition-colors overflow-hidden cursor-pointer ${
          isHebrew ? "bg-primary" : "bg-secondary"
        }`}
        aria-label={t("toggles.language.aria_toggle")}
      >
        <span
          className={`absolute top-0.5 h-6 w-6 rounded-full bg-primary-foreground shadow-md transition-all duration-300 ${
            isHebrew ? "left-[calc(100%-1.625rem)]" : "left-0.5"
          }`}
        />
        <span
          className={`absolute left-1.5 top-1/2 -translate-y-1/2 text-[10px] font-bold transition-colors ${
            !isHebrew ? "text-primary-foreground" : "text-secondary-foreground/60"
          }`}
        >EN</span>
        <span
          className={`absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] font-bold transition-colors ${
            isHebrew ? "text-primary-foreground" : "text-secondary-foreground/60"
          }`}
        >HE</span>
      </button>
    </div>
  );
};

export default LanguageToggle;
