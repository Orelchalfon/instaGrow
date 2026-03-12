import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageProvider";

const Hero = () => {
  const { t } = useLanguage();
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Gradient Blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/30 blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-block mb-6 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-primary/10 text-primary border border-primary/20">
            {t("hero.badge.instagram_automation_done_for_you")}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight tracking-tighter"
        >
          {t("hero.title.turn_your_instagram")}
          <br />
          {t("hero.title.lead_machine_prefix")}{" "}
          <span className="bg-linear-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
            {t("hero.title.lead_machine")}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          {t("hero.description.main")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#pricing")}
            className="h-12 px-8 rounded-lg bg-primary text-primary-foreground font-semibold text-base flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
          >
            {t("hero.buttons.choose_your_plan")}
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => scrollTo("#how-it-works")}
            className="h-12 px-8 rounded-lg border border-border text-foreground font-semibold text-base flex items-center gap-2 hover:bg-muted transition-colors"
          >
            <Play size={16} />
            {t("hero.buttons.how_it_works")}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
