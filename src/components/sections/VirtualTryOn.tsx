import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, CircleDot, ScanFace, Sparkles } from "lucide-react";
import { SITE } from "../../seo/site";
import { AccentHeading, Eyebrow } from "../motion/AccentHeading";
import { Reveal } from "../motion/Reveal";
import { useReducedMotion } from "../motion/useReducedMotion";
import { LinkButton } from "../ui/LinkButton";

const CATEGORIES = ["Earrings", "Necklaces", "Nose pins"];

/** A premium introduction to the live virtual try-on experience in the demo store. */
export const VirtualTryOn: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#F6F0E8] py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(224,194,150,0.38),transparent_43%),linear-gradient(135deg,#FBF8F3_0%,#F4EBDD_100%)]" />
      <div aria-hidden="true" className="absolute -right-32 top-12 h-[30rem] w-[30rem] rounded-full border border-[#C99A4E]/15" />
      <div aria-hidden="true" className="absolute -right-20 top-24 h-[26rem] w-[26rem] rounded-full border border-[#C99A4E]/10" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Eyebrow>Jewellery, made personal</Eyebrow>
          <AccentHeading text="A little magic. A much closer look." accent="closer look." className="mt-4 text-[2.2rem] sm:text-[2.8rem] lg:text-[3rem] [&_.italic]:text-[#B8741A]" />
          <Reveal delay={0.18}>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#62584D] sm:text-base">
              The piece you love, in your own reflection. Explore selected jewellery with virtual try-on and see how it feels before you make it yours.
            </p>
          </Reveal>

          <Reveal delay={0.28} className="mt-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A6A3E]">Try on in a few moments</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {CATEGORIES.map((category, i) => (
                <motion.span key={category} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.35 + i * 0.1, duration: 0.45 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8C8B2] bg-white/70 px-3.5 py-2 text-[12px] font-medium text-[#463A2D] shadow-[0_4px_12px_-8px_rgba(54,39,19,0.3)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8741A]" />{category}
                </motion.span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.42} className="mt-8 flex flex-wrap items-center gap-4">
            <LinkButton to={SITE.demoUrl} external variant="primary" className="!bg-[#17130F] !text-white px-6 py-3.5 hover:!bg-[#352719]">
              Discover your look <ArrowUpRight className="h-3.5 w-3.5" />
            </LinkButton>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#766B5F]"><Check className="h-3.5 w-3.5 text-[#9A6C2C]" /> On selected products</span>
          </Reveal>

          <Reveal delay={0.52} className="mt-10 border-t border-[#CDB99D]/60 pt-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9DCC8] text-[#8A5E26]"><ScanFace className="h-4 w-4" /></span>
              <p className="text-[12px] leading-relaxed text-[#766B5F]">Choose a product, tap <span className="font-semibold text-[#44372B]">Try On</span>, and see the details come to life.</p>
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[700px] [perspective:1200px]">
            {/* Warm halo behind the visual */}
            <motion.div aria-hidden="true" className="absolute inset-[8%] rounded-[3rem] bg-[#C99A4E]/25 blur-[70px]"
              animate={reduce ? undefined : { opacity: [0.45, 0.8, 0.45], scale: [0.94, 1.04, 0.94] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />

            <div className="relative overflow-hidden rounded-[1.7rem] border border-white/80 bg-[#E5D2BA] p-2 shadow-[0_35px_90px_-38px_rgba(72,47,19,0.5)] sm:rounded-[2rem] sm:p-3">
              <div className="relative aspect-square overflow-hidden rounded-[1.25rem] bg-[#D8C2A6] [clip-path:inset(0_round_1.25rem)] sm:rounded-[1.5rem] sm:[clip-path:inset(0_round_1.5rem)]">
                <img src="/tryon.png" alt="Virtual jewellery try-on experience" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#20170F]/48 via-transparent to-white/10" />

                {/* Subtle, camera-inspired tracking frame */}
                <div aria-hidden="true" className="absolute inset-[7%] rounded-[1.2rem] border border-white/35 sm:inset-[8%] sm:rounded-[1.5rem]">
                  {[["left-0", "top-0", "border-l-2 border-t-2"], ["right-0", "top-0", "border-r-2 border-t-2"], ["left-0", "bottom-0", "border-l-2 border-b-2"], ["right-0", "bottom-0", "border-r-2 border-b-2"]].map(([x, y, border], i) => (
                    <motion.span key={i} className={`absolute ${x} ${y} h-5 w-5 border-[#F7E2B5] sm:h-7 sm:w-7 ${border}`}
                      animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }} transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.18 }} />
                  ))}
                </div>

                {/* Scanner line */}
                <motion.div aria-hidden="true" className="absolute inset-x-[8%] h-[1px] bg-gradient-to-r from-transparent via-[#FFF0C9] to-transparent shadow-[0_0_16px_4px_rgba(255,232,183,0.42)]"
                  animate={reduce ? undefined : { top: ["17%", "82%", "17%"], opacity: [0.15, 0.9, 0.15] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} />

                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#6B4A27]/15 bg-[#FFF9F1]/95 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#39291A] shadow-[0_8px_24px_-10px_rgba(63,41,19,0.4)] sm:left-6 sm:top-6 sm:px-4 sm:text-[10px]">
                  <motion.span className="relative flex h-2 w-2"><motion.span className="absolute h-full w-full rounded-full bg-emerald-500" animate={reduce ? undefined : { scale: [1, 2], opacity: [0.7, 0] }} transition={{ duration: 1.8, repeat: Infinity }} /><span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                  </motion.span> TRY-ON STUDIO
                </div>

                <motion.div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#6B4A27]/15 bg-[#FFF9F1]/90 text-[#8B5B22] shadow-md backdrop-blur-md sm:right-6 sm:top-6"
                  animate={reduce ? undefined : { rotate: [0, 8, 0, -8, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
                  <Sparkles className="h-4 w-4" />
                </motion.div>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
                  <div className="text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#F5DDAF]">The fitting room, reimagined</p>
                    <p className="mt-1 font-serif text-2xl sm:text-3xl">Made to feel like you.</p>
                  </div>
                  <motion.span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md"
                    animate={reduce ? undefined : { scale: [1, 1.08, 1] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}><CircleDot className="h-4 w-4" /></motion.span>
                </div>
              </div>
            </div>

            {/* Floating experience cards */}
            <motion.div className="absolute -left-2 top-[19%] flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 p-2 pr-4 shadow-[0_16px_40px_-18px_rgba(47,31,14,0.45)] backdrop-blur-xl sm:-left-8 sm:gap-3 sm:p-2.5 sm:pr-5"
              animate={reduce ? undefined : { y: [0, -8, 0], rotate: [-2, 0, -2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1E4D0] text-[#94652D] sm:h-11 sm:w-11"><ScanFace className="h-4 w-4 sm:h-5 sm:w-5" /></span>
              <span><span className="block text-[10px] font-semibold text-[#33291E] sm:text-[11px]">Find your fit</span><span className="mt-0.5 block text-[9px] text-[#88796A]">A view that feels personal</span></span>
            </motion.div>

            <motion.div className="absolute -right-2 bottom-[19%] flex items-center gap-2.5 rounded-2xl border border-[#E7D4B7] bg-[#211A13]/95 p-2.5 pr-4 text-white shadow-[0_18px_45px_-18px_rgba(36,22,8,0.7)] sm:-right-6 sm:gap-3 sm:p-3 sm:pr-5"
              animate={reduce ? undefined : { y: [0, 7, 0], rotate: [1, 0, 1] }} transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A95F]/20 text-[#F0D18F]"><Check className="h-4 w-4" /></span>
              <span><span className="block text-[10px] font-medium sm:text-[11px]">Your look, instantly</span><span className="mt-0.5 block text-[9px] text-white/50">Try before you decide</span></span>
            </motion.div>

            <motion.span aria-hidden="true" className="absolute -right-1 top-[12%] text-[#B8741A]"
              animate={reduce ? undefined : { scale: [0.75, 1.15, 0.75], rotate: [0, 25, 0], opacity: [0.35, 1, 0.35] }} transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}><Sparkles className="h-7 w-7" /></motion.span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
