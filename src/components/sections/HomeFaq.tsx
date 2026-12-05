import React, { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { HOME_FAQS, HOME_FAQ_HEADER } from "../../data/home";
import type { FaqItem } from "../../data/faqs";
import { AccentHeading, Eyebrow } from "../motion/AccentHeading";

interface HomeFaqProps {
  items?: FaqItem[];
  eyebrow?: string;
  title?: string;
  /** Part of `title` set in gold italics. */
  accent?: string;
}

/** FAQ block: heading and links on the left, an animated accordion on the right. Defaults to the homepage questions. */
export const HomeFaq: React.FC<HomeFaqProps> = ({
  items = HOME_FAQS,
  eyebrow = HOME_FAQ_HEADER.eyebrow,
  title = HOME_FAQ_HEADER.title,
  accent = "know",
}) => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-[#FBF7F1] py-16 sm:py-24">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Eyebrow>{eyebrow}</Eyebrow>
            <AccentHeading text={title} accent={accent} className="text-3xl sm:text-[2.4rem] mt-4" />
            <p className="text-[15px] text-slate-600 leading-relaxed mt-5 max-w-md">
              Quick answers about the platform, setup and pricing. Can't find what you're looking for? We're happy to help.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-7">
              <Link to="/faqs" className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-slate-900 hover:text-[#B8741A]">
                See all FAQs <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#B8741A] hover:text-[#8A5512]">
                Ask us a question <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="space-y-3">
              {items.map((f, i) => {
                const isOpen = open === i;
                return (
                  <motion.li
                    key={f.q}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative rounded-2xl border transition-colors duration-300 overflow-hidden ${isOpen ? "bg-white border-[#E9D3AE] shadow-[0_20px_40px_-25px_rgba(120,80,30,0.5)]" : "bg-white/50 border-[#EFE4D4] hover:bg-white"}`}
                  >
                    <motion.span
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#E9C27F] to-[#B8741A] origin-top"
                      animate={{ scaleY: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                    />
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`home-faq-${i}`}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="w-full flex items-center justify-between gap-6 text-left px-5 sm:px-6 py-4 sm:py-5 text-[15px] font-medium text-slate-900"
                      >
                        {f.q}
                        <motion.span
                          animate={{ rotate: isOpen ? 135 : 0, backgroundColor: isOpen ? "#16130F" : "rgba(255,255,255,0)", color: isOpen ? "#F0C878" : "#475569" }}
                          transition={{ type: "spring", stiffness: 260, damping: 18 }}
                          className="w-8 h-8 rounded-full border border-[#E3D3BF] flex items-center justify-center shrink-0"
                        >
                          <Plus className="w-4 h-4" />
                        </motion.span>
                      </button>
                    </h3>
                    {/* Answers stay in the HTML when collapsed so search engines can read them. */}
                    <motion.div
                      id={`home-faq-${i}`}
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 pr-14 text-[14px] text-slate-600 leading-relaxed">{f.a}</p>
                    </motion.div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
