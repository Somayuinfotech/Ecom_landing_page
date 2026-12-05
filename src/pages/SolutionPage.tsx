import React, { useRef } from "react";
import { Link, useParams } from "react-router";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SolutionHero } from "../components/sections/SolutionHero";
import { HomeFaq } from "../components/sections/HomeFaq";
import { AccentHeading, Eyebrow } from "../components/motion/AccentHeading";
import { imageSize } from "../assets/images";
import { findSolution, SOLUTIONS, type Solution, type SolutionSection } from "../data/solutions";
import { cn } from "../utils/cn";
import { NotFoundPage } from "./NotFoundPage";

/** The last `n` words of a heading, used as its gold italic accent. */
const lastWords = (text: string, n: number) => text.split(" ").slice(-n).join(" ");

/** A pain point set in large serif type that lights up as it scrolls into the reading line. */
const NeedLine: React.FC<{ text: string; index: number }> = ({ text, index }) => {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "start 48%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.15, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -24, 0]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.li ref={ref} style={{ opacity, x }} className="relative grid grid-cols-[3.5rem_1fr] sm:grid-cols-[5rem_1fr] gap-2 py-7 sm:py-9 border-t border-[#EADFCF]">
      <motion.span aria-hidden="true" style={{ scaleX: bar }} className="absolute left-0 top-[-1px] h-px w-full origin-left bg-[#B8741A]" />
      <span className="font-serif italic text-2xl sm:text-3xl text-[#B8741A]">{String(index + 1).padStart(2, "0")}</span>
      <p className="font-serif text-[1.45rem] sm:text-[2.1rem] leading-[1.25] text-[#16130F] tracking-tight">{text}</p>
    </motion.li>
  );
};

/** Card colourways cycled through the stacking deck. */
const DECK_TONES = [
  { card: "bg-[#FBF4EA] ring-[#EFE4D4]", title: "text-[#16130F]", body: "text-slate-600", num: "text-[#D9B98A]", icon: "text-[#B8741A]/15", chip: "bg-white text-[#B8741A]" },
  { card: "bg-[#16120E] ring-white/10", title: "text-white", body: "text-white/65", num: "text-[#F0C878]/70", icon: "text-[#F0C878]/10", chip: "bg-white/10 text-[#F0C878]" },
  { card: "bg-gradient-to-br from-[#F3D19C] via-[#D9A95A] to-[#B8741A] ring-[#D9A95A]/40", title: "text-[#1A1408]", body: "text-[#1A1408]/75", num: "text-[#1A1408]/40", icon: "text-white/20", chip: "bg-[#1A1408]/10 text-[#1A1408]" },
  { card: "bg-white ring-[#EFE4D4]", title: "text-[#16130F]", body: "text-slate-600", num: "text-[#D9B98A]", icon: "text-[#B8741A]/12", chip: "bg-[#FBF4EA] text-[#B8741A]" },
];

/** One card in the deck: it sticks near the top and shrinks back as later cards slide over it. */
const DeckCard: React.FC<{ item: SolutionSection; index: number; total: number; progress: MotionValue<number> }> = ({ item, index, total, progress }) => {
  const reduce = useReducedMotion();
  const tone = DECK_TONES[index % DECK_TONES.length];
  const behind = total - 1 - index;
  const scale = useTransform(progress, [index / total, 1], [1, reduce ? 1 : 1 - behind * 0.045]);
  const { Icon } = item;

  return (
    <div className="sticky h-[64svh] min-h-[380px] max-h-[620px] mb-6 sm:mb-10" style={{ top: `calc(104px + ${index * 18}px)` }}>
      <motion.article
        style={{ scale }}
        className={cn("relative h-full origin-top rounded-[2rem] ring-1 overflow-hidden shadow-[0_30px_80px_-40px_rgba(40,25,10,0.6)]", tone.card)}
      >
        <Icon aria-hidden="true" strokeWidth={1} className={cn("absolute -right-10 -bottom-12 w-[55%] h-auto max-w-[460px]", tone.icon)} />
        <div className="relative h-full flex flex-col justify-between p-7 sm:p-12 lg:p-14">
          <div className="flex items-center justify-between">
            <span className={cn("font-serif italic text-5xl sm:text-7xl leading-none", tone.num)}>{String(index + 1).padStart(2, "0")}</span>
            <span className={cn("w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center", tone.chip)}>
              <Icon className="w-6 h-6" />
            </span>
          </div>
          <div className="max-w-2xl">
            <h3 className={cn("font-serif text-[1.9rem] sm:text-5xl font-medium leading-[1.06] tracking-tight", tone.title)}>{item.title}</h3>
            <p className={cn("text-[15px] sm:text-[18px] leading-relaxed mt-4 sm:mt-5 max-w-xl", tone.body)}>{item.text}</p>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

const BenefitDeck: React.FC<{ solution: Solution }> = ({ solution }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = solution.sections.length;

  return (
    <section className="relative bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow>How Aristocarat helps</Eyebrow>
        <AccentHeading text={solution.sectionsTitle} accent={lastWords(solution.sectionsTitle, 3)} className="text-3xl sm:text-[2.6rem] mt-4 max-w-3xl" />
        <div ref={ref} className="relative mt-12 sm:mt-16">
          {solution.sections.map((item, i) => (
            <DeckCard key={item.title} item={item} index={i} total={n} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const SolutionPage: React.FC = () => {
  const { slug = "" } = useParams();
  const solution = findSolution(slug);
  if (!solution) return <NotFoundPage />;

  const index = SOLUTIONS.findIndex((s) => s.slug === solution.slug);
  const others = SOLUTIONS.filter((s) => s.slug !== solution.slug);

  return (
    <>
      <SolutionHero key={solution.slug} solution={solution} index={index} total={SOLUTIONS.length} />

      {/* Pain points / business-specific needs */}
      {solution.needs.length > 0 && (
        <section className="relative bg-[#FBF7F1] py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <Eyebrow>{solution.audience}</Eyebrow>
              <AccentHeading text={solution.needsTitle} accent={lastWords(solution.needsTitle, solution.needsTitle.split(" ").length > 3 ? 3 : 1)} className="text-3xl sm:text-[2.6rem] mt-4" />
            </div>
            <ol className="lg:col-span-8 border-b border-[#EADFCF]">
              {solution.needs.map((need, i) => (
                <NeedLine key={need} text={need} index={i} />
              ))}
            </ol>
          </div>
        </section>
      )}

      <BenefitDeck key={`deck-${solution.slug}`} solution={solution} />

      <HomeFaq items={solution.faqs} eyebrow="FAQs" title="Questions we're often asked" accent="often asked" />

      {/* Other solutions */}
      <section className="relative bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow>Solutions</Eyebrow>
          <AccentHeading text="Explore other solutions" accent="other solutions" className="text-3xl sm:text-[2.4rem] mt-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
            {others.map((s, i) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={s.path} className="group relative block aspect-[16/10] rounded-[2rem] overflow-hidden bg-[#1A0F0A]">
                  <img
                    src={s.image}
                    {...imageSize(s.image)}
                    alt={s.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A]/90 via-[#1A0F0A]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 flex items-end justify-between gap-4 text-white">
                    <div>
                      <span className="font-serif italic text-[#F0C878]">{String(SOLUTIONS.indexOf(s) + 1).padStart(2, "0")}</span>
                      <h3 className="font-serif text-2xl sm:text-4xl font-medium mt-1">{s.label}</h3>
                      <p className="text-[14px] text-white/70 mt-1">{s.menuText}</p>
                    </div>
                    <span className="w-12 h-12 rounded-full bg-white text-[#16130F] flex items-center justify-center shrink-0 transition-all duration-500 group-hover:bg-[#F3D19C] group-hover:rotate-45">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
