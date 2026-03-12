import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Filter, RefreshCw, MessageCircle, Headphones } from "lucide-react";
import { useLanguage } from "@/context/LanguageProvider";

const features = [
  {
    icon: Zap,
    titleKey: "features.cards.active_lead_capture.title",
    descriptionKey: "features.cards.active_lead_capture.description",
  },
  {
    icon: Filter,
    titleKey: "features.cards.smart_filtering.title",
    descriptionKey: "features.cards.smart_filtering.description",
  },
  {
    icon: RefreshCw,
    titleKey: "features.cards.seamless_crm_sync.title",
    descriptionKey: "features.cards.seamless_crm_sync.description",
  },
  {
    icon: MessageCircle,
    titleKey: "features.cards.automatic_follow_up.title",
    descriptionKey: "features.cards.automatic_follow_up.description",
  },
  {
    icon: Headphones,
    titleKey: "features.cards.customer_service.title",
    descriptionKey: "features.cards.customer_service.description",
  },
];

const FeatureCard = ({ feature, index, t }: { feature: (typeof features)[0]; index: number; t: (key: string) => string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="group relative rounded-2xl border border-border bg-card p-6 sm:p-8 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <feature.icon size={24} />
      </div>
      <h3 className="text-lg font-bold text-card-foreground mb-2">{t(feature.titleKey)}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{t(feature.descriptionKey)}</p>
    </motion.div>
  );
};

const Features = () => {
  const { t } = useLanguage();
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-wide uppercase text-primary">
            {t("features.section.badge")}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
            {t("features.section.title")}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            {t("features.section.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.titleKey} feature={feature} index={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
