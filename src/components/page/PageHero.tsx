import React from "react";
import { Badge } from "../ui/Badge";
import { Reveal } from "../motion/Reveal";
import { Breadcrumbs } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  actions?: React.ReactNode;
  /** Optional right-hand visual. Without one, the text is centred. */
  visual?: React.ReactNode;
  children?: React.ReactNode;
}

/** Hero used at the top of every inner page: breadcrumbs, eyebrow, H1, lead, actions and an optional visual. */
export const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, lead, actions, visual, children }) => {
  const centered = !visual;

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 pb-14 sm:pb-20 bg-gradient-to-br from-[#FCFCFD] via-[#FAF7F3] to-[#F3EAE0]">
      {/* Soft studio light */}
      <div className="absolute -top-24 right-0 w-[55%] h-[130%] bg-gradient-to-l from-[#F1E4D4]/70 via-[#F7EFE6]/30 to-transparent pointer-events-none" />
      <div className="absolute -left-40 top-10 w-[480px] h-[480px] bg-[#EEF1F8]/80 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-[10%] bottom-0 w-[420px] h-[300px] bg-[#E9E3FA]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={centered ? "max-w-3xl mx-auto text-center" : "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"}>
          <div className={centered ? "" : "lg:col-span-6"}>
            <Reveal direction="down" delay={0.05}>
              <div className={centered ? "flex justify-center" : ""}>
                <Breadcrumbs />
              </div>
            </Reveal>
            <Reveal direction="down" delay={0.1} className="mt-6">
              <Badge variant="hero">{eyebrow}</Badge>
            </Reveal>
            <Reveal direction="up" delay={0.15}>
              <h1 className="font-serif text-[2.1rem] sm:text-5xl lg:text-[3.2rem] font-medium text-[#0F172A] tracking-tight leading-[1.12] mt-5">
                {title}
              </h1>
            </Reveal>
            <Reveal direction="up" delay={0.2}>
              <p className={`text-slate-500 text-[15px] sm:text-base leading-relaxed mt-5 ${centered ? "max-w-2xl mx-auto" : "max-w-xl"}`}>
                {lead}
              </p>
            </Reveal>
            {actions && (
              <Reveal direction="up" delay={0.25}>
                <div className={`flex flex-wrap gap-3 mt-8 ${centered ? "justify-center" : ""}`}>{actions}</div>
              </Reveal>
            )}
            {children}
          </div>

          {visual && (
            <Reveal direction="up" delay={0.2} className="lg:col-span-6">
              {visual}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
};
