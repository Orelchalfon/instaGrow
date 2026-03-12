import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageProvider";

const navLinks = [
  { key: "navbar.links.features", href: "#features" },
  { key: "navbar.links.how_it_works", href: "#how-it-works" },
  { key: "navbar.links.pricing", href: "#pricing" },
];

const Navbar = () => {
  const { t ,language} = useLanguage();
  const isHebrew = language === "he";
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div dir={"ltr"} className="flex items-center justify-between h-16 ltr:flex-row-reverse rtl:flex-row ">
          {/* Logo */}
          <a href="#" className="text-xl font-bold tracking-tight">
            <span className="text-primary">{t("navbar.brand.insta")}</span>
            {t("navbar.brand.grow")}
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {t(link.key)}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <button
            onClick={() => scrollTo("#pricing")}
            className="hidden md:inline-flex h-10 px-6 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            {t("navbar.cta.get_started")}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground "
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-background border-b border-border"
          >
            <div className="px-4 py-4 flex flex-col  gap-3 ">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground text-left rtl:text-right transition-colors py-2 cursor-pointer"
                >
                  {t(link.key)}
                </button>
              ))}
              <button
                onClick={() => scrollTo("#pricing")}
                className="mt-2 h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-semibold cursor-pointer"
              >
                {t("navbar.mobile.cta.get_started")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
