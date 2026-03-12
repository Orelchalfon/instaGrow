import { useLanguage } from "@/context/LanguageProvider";

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-lg font-bold tracking-tight">
            <span className="text-primary">{t("footer.brand.insta")}</span>
            {t("footer.brand.grow")}
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">
              {t("footer.links.features")}
            </a>
            <a href="#pricing" className="hover:text-foreground transition-colors">
              {t("footer.links.pricing")}
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              {t("footer.links.privacy")}
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              {t("footer.links.terms")}
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {t("footer.brand.insta")}
            {t("footer.brand.grow")}. {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
