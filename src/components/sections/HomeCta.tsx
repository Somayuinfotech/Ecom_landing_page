import React, { lazy } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "../motion/useReducedMotion";
import { FINAL_CTA } from "../../data/home";
import { IMAGES, imageSize } from "../../assets/images";
import { AccentHeading, Eyebrow } from "../motion/AccentHeading";
import { Reveal } from "../motion/Reveal";
import { Magnetic } from "../motion/Magnetic";
import { Petals } from "../motion/Petals";
import { LinkButton } from "../ui/LinkButton";
import { SceneMount } from "../three/SceneMount";

const RingScene = lazy(() => import("../three/RingScene"));

interface HomeCtaProps {
  eyebrow?: string;
  title?: string;
  /** Part of `title` set in gold italics on its own line. */
  accent?: string;
  text?: string;
  cta?: { label: string; to: string; external?: boolean };
}

/** Closing call to action: dark band with a 3D solitaire, gold silk and drifting dust. Defaults to the homepage copy. */
export const HomeCta: React.FC<HomeCtaProps> = ({
  eyebrow = FINAL_CTA.eyebrow,
  title = FINAL_CTA.title,
  accent = "be looking for you online.",
  text = FINAL_CTA.text,
  cta = { label: FINAL_CTA.cta, to: "/book-a-demo" },
}) => {
  const reduce = !!useReducedMotion();

  const poster = (
    <img
      src={IMAGES.ringOnStone}
      {...imageSize(IMAGES.ringOnStone)}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className="absolute inset-0 w-full h-full object-contain object-right-bottom"
      style={{ WebkitMaskImage: "linear-gradient(to left, #000 60%, transparent)", maskImage: "linear-gradient(to left, #000 60%, transparent)" }}
    />
  );

  return (
    <section className="relative overflow-hidden bg-[#0E0C0B] text-white">
      <div className="absolute inset-0 bg-gradient-to-r from-[#0E0C0B] via-[#17120D] to-[#2A1D11]" />
      <motion.div
        aria-hidden="true"
        className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#C99A4E]/20 blur-[120px]"
        animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <Petals count={7} color="#E7A6A0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 py-16 sm:py-24 relative z-10">
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <AccentHeading dark text={title} accent={accent} breakBeforeAccent className="text-3xl sm:text-[2.8rem] mt-4 [&_.italic]:text-[#F0C878]" />
          <Reveal direction="up" delay={0.3}>
            {text && <p className="text-[15px] text-white/65 leading-relaxed mt-5 max-w-lg">{text}</p>}
          </Reveal>
          <Reveal direction="up" delay={0.45} className="mt-9">
            <Magnetic>
              <LinkButton to={cta.to} external={cta.external} variant="gold" className="px-8 py-3.5 text-[14px]">
                {cta.label}
              </LinkButton>
            </Magnetic>
          </Reveal>
        </div>

        <div className="lg:col-span-6 relative h-[360px] sm:h-[460px] lg:h-[560px] -mx-4 sm:mx-0">
          <SceneMount className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent,#000_22%,#000_78%,transparent)]" fallback={poster}>
            {(active) => <RingScene variant="dark" active={active && !reduce} />}
          </SceneMount>
        </div>
      </div>
    </section>
  );
};
