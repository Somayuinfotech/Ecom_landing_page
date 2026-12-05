import React from "react";
import { IMAGES, imageSize } from "../../assets/images";
import { Reveal } from "../motion/Reveal";
import { LinkButton } from "../ui/LinkButton";
import { SITE } from "../../seo/site";

interface CtaAction {
  label: string;
  to: string;
  external?: boolean;
}

interface CtaBandProps {
  title?: React.ReactNode;
  text?: string;
  primary?: CtaAction;
  /** Pass `null` to show only the primary action. */
  secondary?: CtaAction | null;
}

/** Dark closing call-to-action used at the bottom of pages. */
export const CtaBand: React.FC<CtaBandProps> = ({
  title = "Let Us Show You What Aristocarat Could Look Like for Your Business.",
  text,
  primary = { label: "Book Your Personalised Demo", to: "/book-a-demo" },
  secondary = { label: "Explore the Live Demo", to: SITE.demoUrl, external: true },
}) => (
  <section className="py-16 sm:py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal direction="up">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-[#0D111C] px-6 sm:px-12 py-12 sm:py-16">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D111C] via-[#16121A] to-[#2A1C14] pointer-events-none" />
          <img
            src={IMAGES.ringOnStone}
            {...imageSize(IMAGES.ringOnStone)}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="hidden md:block absolute -right-10 -bottom-12 w-[42%] max-w-[520px] h-auto pointer-events-none select-none"
            style={{
              WebkitMaskImage: "linear-gradient(to left, #000 60%, transparent 100%)",
              maskImage: "linear-gradient(to left, #000 60%, transparent 100%)",
            }}
          />
          <div className="relative max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white tracking-tight leading-[1.15]">{title}</h2>
            {text && <p className="text-slate-300 text-[15px] leading-relaxed mt-4">{text}</p>}
            <div className="flex flex-wrap gap-3 mt-8">
              <LinkButton to={primary.to} external={primary.external} variant="light">
                {primary.label}
              </LinkButton>
              {secondary && (
                <LinkButton
                  to={secondary.to}
                  external={secondary.external}
                  variant="outline"
                  className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:border-white/40"
                >
                  {secondary.label}
                </LinkButton>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
