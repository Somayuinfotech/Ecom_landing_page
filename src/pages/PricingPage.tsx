import React from "react";
import { motion } from "motion/react";
import {
  Check,
  Minus,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Gem,
  Store,
  Layers,
} from "lucide-react";
import { Breadcrumbs } from "../components/page/Breadcrumbs";
import { HomeFaq } from "../components/sections/HomeFaq";
import { LinkButton } from "../components/ui/LinkButton";
import { PLANS, FEATURE_COMPARISON, type Plan } from "../data/pricing";
import { FAQ } from "../data/faqs";

const PRICING_FAQS = [FAQ.cost, FAQ.domain, FAQ.setupTime, FAQ.migration];

const ACCENT = "Fits Your Jewellery Business.";
const TITLE = `Choose the Digital Platform That ${ACCENT}`;

/** Shared plan card shell: gentle zoom on hover, staggered rise on scroll. */
const PlanShell: React.FC<{
  index: number;
  isPopular?: boolean;
  children: React.ReactNode;
}> = ({ index, isPopular, children }) => (
  <motion.article
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    className={`group relative flex h-full flex-col rounded-[2rem] bg-white p-6 sm:p-7 transition-[scale,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] ${
      isPopular
        ? "ring-2 ring-[#B8741A] shadow-[0_35px_80px_-25px_rgba(184,116,26,0.35)]"
        : "ring-1 ring-[#EFE4D4] shadow-[0_25px_60px_-35px_rgba(120,80,30,0.35)] hover:shadow-[0_35px_75px_-35px_rgba(120,80,30,0.5)]"
    } motion-reduce:hover:scale-100`}
  >
    {children}
  </motion.article>
);

/** Plan Card with price breakdown, maintenance callout, and feature list. */
const PlanCard: React.FC<{ plan: Plan; index: number }> = ({ plan, index }) => (
  <PlanShell index={index} isPopular={plan.isPopular}>
    {plan.isPopular && (
      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#B8741A] via-[#D9A441] to-[#B8741A] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-md">
          <Sparkles className="h-3 w-3" />
          {plan.badge ?? "Most Popular"}
        </span>
      </div>
    )}

    {/* Header & Number */}
    <div className="flex items-start justify-between gap-4">
      <div>
        <span className="font-serif text-3xl sm:text-4xl italic leading-none text-[#D9B98A]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 className="mt-2 font-serif text-2xl sm:text-[1.85rem] font-medium leading-tight text-[#16130F]">
          {plan.name}
        </h2>
      </div>
      {!plan.isPopular && plan.badge && (
        <span className="rounded-full bg-[#F6EBDA] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B8741A]">
          {plan.badge}
        </span>
      )}
    </div>

    {/* Description */}
    <p className="mt-2 text-[14px] leading-relaxed text-slate-600 min-h-[42px]">
      {plan.tagline}
    </p>

    {/* Best For Tag */}
    <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-[#FBF4EA] px-3.5 py-2 text-[12.5px] text-[#8A6A3E]">
      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B8741A]" />
      <span className="leading-snug">
        <strong className="font-semibold text-[#16130F]">Best for:</strong> {plan.bestFor}
      </span>
    </div>

    {/* Pricing Box */}
    <div
      className={`mt-6 rounded-2xl p-5 ${
        plan.isPopular
          ? "bg-[#FBF4EA]/90 ring-1 ring-[#E2B25C]/80"
          : "bg-[#FAF7F2] ring-1 ring-[#EFE4D4]"
      }`}
    >
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8A6A3E]">
          One-Time Setup & Platform
        </p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-serif text-3xl sm:text-[2.25rem] font-bold tracking-tight text-[#16130F]">
            {plan.oneTimePrice}
          </span>
          <span className="text-[14px] font-semibold text-slate-600">{plan.taxNote}</span>
        </div>
        <p className="mt-1 text-[11.5px] text-slate-500">
          Complete platform licence, design & configuration
        </p>
      </div>

      {/* Maintenance Box */}
      <div className="mt-4 border-t border-[#E5D7C3] pt-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#8A6A3E]">
            Recurring Maintenance
          </span>
          <span className="rounded-full bg-[#F3E5D0] px-2.5 py-0.5 text-[10px] font-semibold text-[#8A6A3E]">
            If applicable
          </span>
        </div>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="font-serif text-base font-normal text-slate-900">
            {plan.maintenanceFee}
          </span>
        </div>
        <p className="mt-0.5 text-[11.5px] text-slate-500 leading-snug">
          {plan.maintenanceNote}
        </p>
      </div>
    </div>

    {/* Key Metrics Pill Grid */}
    <div className="mt-4 grid grid-cols-2 gap-2 text-[12px]">
      <div className="rounded-xl bg-[#F8F5EE] p-2.5">
        <span className="block text-[11px] text-slate-500">Catalogue Limit</span>
        <span className="font-semibold text-slate-800">{plan.productLimit}</span>
      </div>
      <div className="rounded-xl bg-[#F8F5EE] p-2.5">
        <span className="block text-[11px] text-slate-500">Users & Access</span>
        <span className="font-semibold text-slate-800">{plan.usersLocations}</span>
      </div>
    </div>

    {/* Inclusions list */}
    <div className="mt-6 flex-1">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-800">
        What's Included
      </p>
      <ul className="mt-3.5 space-y-2.5">
        {plan.features.map((feat, idx) => {
          const isHeader = feat.startsWith("Everything in");
          return (
            <li
              key={idx}
              className={`flex items-start gap-2.5 text-[13.5px] leading-snug ${
                isHeader ? "font-semibold text-slate-900 pt-1" : "text-slate-700"
              }`}
            >
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#F6EBDA] text-[#B8741A]">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span>{feat}</span>
            </li>
          );
        })}
      </ul>
    </div>

    {/* Call to action */}
    <div className="mt-8 pt-4">
      <LinkButton
        to={`/book-a-demo?plan=${plan.ctaParam}`}
        variant={plan.isPopular ? "gold" : "primary"}
        className="w-full justify-center py-3.5 text-[14px]"
      >
        {plan.ctaLabel}
      </LinkButton>
      <div className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-slate-500">
        <Clock className="h-3 w-3" />
        <span>Estimated launch: {plan.deliveryTime}</span>
      </div>
    </div>
  </PlanShell>
);

export const PricingPage: React.FC = () => {
  const plans = PLANS;
  const before = TITLE.slice(0, TITLE.indexOf(ACCENT)).trim().split(" ");

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#FBF7F1] pt-28 sm:pt-36 pb-6 sm:pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center">
            <Breadcrumbs />
          </div>
          <span
            className="animate-rise mt-6 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8741A]"
            style={{ animationDelay: "0.1s" }}
          >
            <Gem className="h-3.5 w-3.5" />
            Pricing & Plans
          </span>
          <h1 className="font-serif text-[2.2rem] sm:text-5xl lg:text-[3.6rem] font-medium text-[#16130F] tracking-tight leading-[1.08] mt-4 [perspective:600px]">
            {before.map((w, i) => (
              <React.Fragment key={i}>
                <span
                  className="animate-rise"
                  style={{ animationDelay: `${(0.15 + i * 0.06).toFixed(2)}s` }}
                >
                  {w}
                </span>{" "}
              </React.Fragment>
            ))}
            <span className="relative inline-block">
              <span
                className="animate-rise italic text-[#B8741A]"
                style={{ animationDelay: `${(0.15 + before.length * 0.06).toFixed(2)}s` }}
              >
                {ACCENT}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute left-0 -bottom-2 w-full h-3 overflow-visible"
              >
                <path
                  d="M2 9 C 60 2, 120 13, 180 6 S 270 4, 298 8"
                  pathLength={1}
                  fill="none"
                  stroke="#D9A95A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-draw"
                />
              </svg>
            </span>
          </h1>
          <p
            className="animate-rise text-[15px] sm:text-[17px] text-slate-600 leading-relaxed mt-6 max-w-2xl mx-auto"
            style={{ animationDelay: "0.85s" }}
          >
            Transparent, all-inclusive digital commerce plans designed for jewellery businesses.
            One-time setup with complete platform ownership and optional ongoing maintenance.
          </p>

          {/* Value Pillars Banner */}
          <div
            className="animate-rise mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[12.5px] font-medium text-slate-700"
            style={{ animationDelay: "0.95s" }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-[#EFE4D4]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#B8741A]" />
              No Transaction Commissions
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-[#EFE4D4]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#B8741A]" />
              100% Brand & Data Ownership
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-[#EFE4D4]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#B8741A]" />
              Complete Onboarding Included
            </span>
          </div>

          <div className="mt-8">
            <div className="animate-rise" style={{ animationDelay: "1.05s" }}>
              <a
                href="#plans"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#16130F]"
              >
                Explore the plans
                <span className="w-8 h-8 rounded-full bg-[#16130F] text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-y-0.5 rotate-90">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="relative scroll-mt-20 bg-[#FBF7F1] pb-20 pt-10 sm:pb-28 sm:pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-7">
            {plans.map((plan, i) => (
              <PlanCard key={plan.id} plan={plan} index={i} />
            ))}
          </div>

          {/* Maintenance Charge Explanation Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="mt-14 rounded-3xl bg-white p-6 sm:p-9 shadow-[0_20px_50px_-30px_rgba(120,80,30,0.3)] ring-1 ring-[#EFE4D4]"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#EADFCF] pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FBF4EA] text-[#B8741A] shadow-inner">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-[#16130F]">
                    Understanding the Recurring Maintenance Charge (₹5,000 / month)
                  </h3>
                  <p className="text-[13px] text-slate-500">
                    Transparent terms: what's covered and when it is applicable
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#F6EBDA] px-3.5 py-1 text-[12px] font-semibold text-[#8A6A3E]">
                Optional / AMC
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-[13.5px] text-slate-600 leading-relaxed">
              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F6EBDA] text-[#B8741A] mt-0.5">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <div>
                  <strong className="block font-medium text-slate-900">
                    Managed Cloud & Infrastructure
                  </strong>
                  Includes high-speed cloud hosting, daily automated database backups, CDN asset delivery, and SSL certificate renewals.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F6EBDA] text-[#B8741A] mt-0.5">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <div>
                  <strong className="block font-medium text-slate-900">
                    Live Rates & Platform Updates
                  </strong>
                  Ongoing synchronization of daily gold, silver, and gemstone calculation APIs, bug fixes, and continuous security patches.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F6EBDA] text-[#B8741A] mt-0.5">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <div>
                  <strong className="block font-medium text-slate-900">
                    Priority Support & Catalogue Help
                  </strong>
                  Assistance with new seasonal collection launches, catalogue updates, staff onboarding, and priority troubleshooting.
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-[#FAF7F2] p-4 text-[12.5px] text-slate-600 border border-[#EFE4D4]/80">
              <p>
                <strong className="font-semibold text-slate-900">Notice on Self-Hosting:</strong>{" "}
                If your business operates its own internal cloud infrastructure, DevOps team, and server management, the Recurring Maintenance charge of ₹5,000 is waived. You retain full ownership of your code and platform configuration.
              </p>
            </div>
          </motion.div>

          {/* Feature Comparison Table */}
          <div className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8741A]">
                Feature Breakdown
              </span>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#16130F]">
                Compare Plans Side-by-Side
              </h2>
              <p className="mt-2 text-[14px] text-slate-600">
                Detailed comparison of catalogue sizes, integrations, and capabilities across tiers.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white shadow-[0_25px_60px_-35px_rgba(120,80,30,0.35)] ring-1 ring-[#EFE4D4]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#EADFCF] bg-[#FAF7F2] text-[12px] font-semibold uppercase tracking-wider text-slate-600">
                      <th scope="col" className="py-5 px-6">
                        Plan Inclusions
                      </th>
                      {plans.map((p) => (
                        <th key={p.id} scope="col" className="px-5 py-5 text-center">
                          <span className="block font-serif text-lg font-medium text-[#16130F] capitalize tracking-normal">
                            {p.name}
                          </span>
                          <span className="block text-[13px] font-semibold text-[#B8741A] mt-0.5">
                            {p.oneTimePrice}
                          </span>
                          <span className="block text-[10px] font-normal text-slate-500">
                            + ₹5k/mo maint.
                          </span>
                        </th>
                      ))}
                      <th scope="col" className="py-5 px-6">
                        Details & Limits
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EADFCF]">
                    {FEATURE_COMPARISON.map((row) => (
                      <tr key={row.feature} className="hover:bg-[#FAF7F2]/50 transition-colors">
                        <th
                          scope="row"
                          className="py-4 px-6 text-[14px] font-medium text-slate-900"
                        >
                          {row.feature}
                        </th>
                        {row.included.map((val, i) => (
                          <td key={i} className="px-5 py-4 text-center">
                            {typeof val === "boolean" ? (
                              val ? (
                                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F6EBDA] text-[#B8741A]">
                                  <Check className="h-3.5 w-3.5 stroke-[3]" aria-label="Included" />
                                </span>
                              ) : (
                                <Minus
                                  className="inline h-4 w-4 text-slate-300"
                                  aria-label="Not included"
                                />
                              )
                            ) : (
                              <span className="inline-block text-[13px] font-semibold text-slate-800 bg-[#FBF4EA] px-2.5 py-1 rounded-md">
                                {val}
                              </span>
                            )}
                          </td>
                        ))}
                        <td className="py-4 px-6 text-[13px] text-slate-500">
                          {row.notes ?? ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <HomeFaq
        items={PRICING_FAQS}
        eyebrow="Pricing FAQs"
        title="Frequently asked questions about pricing"
        accent="pricing"
      />
    </>
  );
};
