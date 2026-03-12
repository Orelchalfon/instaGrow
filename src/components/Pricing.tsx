import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageProvider";

const plans = [
  {
    nameKey: "pricing.plans.starter.name",
    setup: "₪2,400",
    monthly: "₪350",
    descriptionKey: "pricing.plans.starter.description",
    featureKeys: [
      "pricing.plans.starter.features.one_instagram_account",
      "pricing.plans.starter.features.basic_lead_capture",
      "pricing.plans.starter.features.email_crm_sync",
      "pricing.plans.starter.features.weekly_reports",
      "pricing.plans.starter.features.email_support",
    ],
    highlighted: false,
  },
  {
    nameKey: "pricing.plans.growth.name",
    setup: "₪3,800",
    monthly: "₪650",
    descriptionKey: "pricing.plans.growth.description",
    featureKeys: [
      "pricing.plans.growth.features.up_to_3_instagram_accounts",
      "pricing.plans.growth.features.advanced_lead_capture_filtering",
      "pricing.plans.growth.features.full_crm_integration",
      "pricing.plans.growth.features.auto_follow_up_sequences",
      "pricing.plans.growth.features.bi_weekly_strategy_calls",
      "pricing.plans.growth.features.priority_support",
    ],
    highlighted: true,
    badgeKey: "pricing.plans.growth.badge.most_popular",
  },
  {
    nameKey: "pricing.plans.elite.name",
    setup: "₪5,800",
    monthly: "₪1,200",
    descriptionKey: "pricing.plans.elite.description",
    featureKeys: [
      "pricing.plans.elite.features.unlimited_instagram_accounts",
      "pricing.plans.elite.features.ai_powered_smart_filtering",
      "pricing.plans.elite.features.multi_crm_sync",
      "pricing.plans.elite.features.custom_automation_flows",
      "pricing.plans.elite.features.dedicated_account_manager",
      "pricing.plans.elite.features.priority_support_24_7",
      "pricing.plans.elite.features.monthly_performance_reviews",
    ],
    highlighted: false,
  },
];

const PricingCard = ({
  plan,
  index,
  t,
}: {
  plan: (typeof plans)[0];
  index: number;
  t: (key: string) => string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
      className={`relative rounded-2xl border p-6 sm:p-8 flex flex-col ${
        plan.highlighted
          ? "border-primary bg-card shadow-2xl shadow-primary/15 scale-[1.03] lg:scale-105 z-10"
          : "border-border bg-card"
      }`}
    >
      {/* Glow effect for highlighted */}
      {plan.highlighted && (
        <>
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-primary/40 via-primary/10 to-transparent -z-10 blur-sm" />
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
            <Star size={12} fill="currentColor" />
            {plan.badgeKey ? t(plan.badgeKey) : null}
          </div>
        </>
      )}

      <h3 className="text-xl font-bold mt-2">{t(plan.nameKey)}</h3>
      <p className="text-sm text-muted-foreground mt-1 mb-6">{t(plan.descriptionKey)}</p>

      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-extrabold">{plan.setup}</span>
          <span className="text-sm text-muted-foreground">
            {t("pricing.labels.setup")}
          </span>
        </div>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-lg font-bold text-primary">{plan.monthly}</span>
          <span className="text-sm text-muted-foreground">
            {t("pricing.labels.per_month")}
          </span>
        </div>
      </div>

      <ul className="flex-1 space-y-3 mb-8">
        {plan.featureKeys.map((key) => (
          <li key={key} className="flex items-start gap-2 text-sm">
            <Check size={16} className="text-primary shrink-0 mt-0.5" />
            <span>{t(key)}</span>
          </li>
        ))}
      </ul>

      <button
        className={`w-full h-12 rounded-lg font-semibold text-sm transition-all ${
          plan.highlighted
            ? "bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/25"
            : "border border-border hover:bg-muted text-foreground"
        }`}
      >
        {t("pricing.cta.get_started")}
      </button>
    </motion.div>
  );
};

const Pricing = () => {
  const { t } = useLanguage();
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-wide uppercase text-primary">
            {t("pricing.section.badge")}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
            {t("pricing.section.title")}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            {t("pricing.section.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, i) => (
            <PricingCard key={plan.nameKey} plan={plan} index={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
