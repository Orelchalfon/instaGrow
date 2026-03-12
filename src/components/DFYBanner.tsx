import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, Shield } from "lucide-react";
import { useLanguage } from "@/context/LanguageProvider";

const inclusions = [
  "dfy_banner.inclusions.full_account_setup",
  "dfy_banner.inclusions.custom_automation_flows",
  "dfy_banner.inclusions.crm_integration_data_pipeline",
  "dfy_banner.inclusions.monthly_performance_reports",
  "dfy_banner.inclusions.dedicated_account_manager",
  "dfy_banner.inclusions.priority_support_sla",
];

const DFYBanner = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5 p-8 sm:p-12 overflow-hidden"
        >
          {/* Decorative glow */}
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary/10 blur-[80px]" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="text-primary" size={28} />
              <span className="text-xs font-semibold tracking-wide uppercase text-primary">
                {t("dfy_banner.badge.done_for_you_promise")}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
              {t("dfy_banner.title.line1")}
              <br />
              <span className="text-primary">{t("dfy_banner.title.line2")}</span>
            </h2>

            <p className="text-muted-foreground max-w-lg mb-8">
              {t("dfy_banner.subtitle")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {inclusions.map((key, i) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={18} className="text-primary shrink-0" />
                  <span className="text-sm font-medium">{t(key)}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DFYBanner;
