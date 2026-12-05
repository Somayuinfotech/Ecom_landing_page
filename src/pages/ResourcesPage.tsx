import React, { useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "../components/page/Breadcrumbs";
import { Reveal } from "../components/motion/Reveal";
import { imageSize } from "../assets/images";
import { GUIDES, type Guide } from "../data/resources";
import { formatDate } from "../components/page/GuideMeta";
import { cn } from "../utils/cn";

/**
 * Resources as a print-style journal: a masthead, a contents page whose rows summon a
 * cursor-following photo on hover, a feature spread with a drop cap and pull quote, and
 * editorial columns for the rest of the issue.
 */

const firstText = (g: Guide) => g.body.find((b) => b.type === "p")?.text ?? g.description;
const tipText = (g: Guide) => g.body.find((b) => b.type === "tip")?.text;
const issueDate = () => {
  const latest = GUIDES.map((g) => g.updated).sort().at(-1)!;
  return new Date(latest + "T00:00:00").toLocaleDateString("en-IN", { month: "long", year: "numeric" });
};

const FILTERS = ["All", "Guide", "Checklist"] as const;
type Filter = (typeof FILTERS)[number];

/** The contents page. Hovering a row brings up that guide's photo, which trails the cursor and leans with its movement. */
const Contents: React.FC = () => {
  const [filter, setFilter] = useState<Filter>("All");
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 24, mass: 0.6 });
  const vx = useMotionValue(0);
  const rotate = useSpring(useTransform(vx, [-40, 40], [-8, 8]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const nx = e.clientX - r.left;
    vx.set(nx - x.get());
    x.set(nx);
    y.set(e.clientY - r.top);
  };

  const shown = GUIDES.filter((g) => filter === "All" || g.category === filter);
  const hovered = hover !== null ? GUIDES[hover] : null;

  return (
    <section className="relative bg-[#FBF7F1] pt-6 pb-20 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#16130F] pb-4">
          <h2 className="font-serif italic text-2xl text-[#16130F]">In this issue</h2>
          <LayoutGroup>
            <div role="tablist" aria-label="Filter guides" className="flex gap-1.5">
              {FILTERS.map((f) => {
                const on = f === filter;
                return (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(f)}
                    className={cn("relative px-4 py-1.5 rounded-full text-[13px] font-medium cursor-pointer transition-colors", on ? "text-white" : "text-slate-600 hover:text-[#16130F]")}
                  >
                    {on && <motion.span layoutId="journal-filter" className="absolute inset-0 rounded-full bg-[#16130F]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                    <span className="relative">{f === "All" ? "All" : `${f}s`}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <div ref={box} onPointerMove={onMove} onPointerLeave={() => setHover(null)} className="relative">
          <ol>
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((g) => {
                const i = GUIDES.indexOf(g);
                return (
                  <motion.li
                    key={g.slug}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-[#EADFCF]"
                  >
                    <Link
                      to={g.path}
                      onPointerEnter={() => setHover(i)}
                      onFocus={() => setHover(i)}
                      onBlur={() => setHover(null)}
                      className="group relative grid grid-cols-[2.5rem_1fr] sm:grid-cols-[4.5rem_1fr_auto] items-center gap-x-4 gap-y-2 py-7 sm:py-9"
                    >
                      <span className="font-serif italic text-xl sm:text-3xl text-[#D9B98A] transition-colors duration-500 group-hover:text-[#B8741A]">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A6A3E]">
                          {g.category}
                          <span className="w-6 h-px bg-[#D9B98A]" />
                          {g.readMinutes} min read
                        </span>
                        <span className="block font-serif text-[1.6rem] sm:text-[2.6rem] lg:text-[3.2rem] leading-[1.05] tracking-tight text-[#16130F] mt-2 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
                          {g.title}
                        </span>
                      </span>
                      <span className="hidden sm:flex w-14 h-14 rounded-full ring-1 ring-[#D9C3A0] items-center justify-center text-[#16130F] transition-all duration-500 group-hover:bg-[#16130F] group-hover:text-white group-hover:ring-[#16130F] group-hover:rotate-45">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                      {/* Phones get a small thumbnail instead of the hover photo */}
                      <img src={g.image} {...imageSize(g.image)} alt="" loading="lazy" className="sm:hidden col-start-2 w-full aspect-[16/9] object-cover rounded-xl mt-2" />
                    </Link>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>

          {/* Cursor-following photo (pointer devices only) */}
          <motion.div aria-hidden="true" style={{ x: sx, y: sy, rotate }} className="hidden sm:block pointer-events-none absolute left-0 top-0 z-20 -translate-x-1/2 -translate-y-1/2">
            <AnimatePresence>
              {hovered && (
                <motion.div
                  key={hovered.slug}
                  initial={{ opacity: 0, scale: 0.6, clipPath: "inset(50% 50% 50% 50% round 24px)" }}
                  animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
                  exit={{ opacity: 0, scale: 0.8, clipPath: "inset(50% 50% 50% 50% round 24px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-[300px] aspect-[4/5] shadow-[0_40px_80px_-30px_rgba(40,25,10,0.6)]"
                >
                  <img src={hovered.image} alt="" className="w-full h-full object-cover" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/** The lead guide as a magazine spread: big photo, drop-cap excerpt and a pull quote. */
const FeatureSpread: React.FC<{ guide: Guide }> = ({ guide }) => {
  const tip = tipText(guide);
  return (
    <section className="relative bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8741A]">The feature</p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mt-6 items-start">
          <Reveal direction="up" className="lg:col-span-6">
            <Link to={guide.path} className="group block relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <img src={guide.image} {...imageSize(guide.image)} alt={guide.imageAlt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
              <span className="absolute left-5 top-5 px-3 py-1 rounded-full bg-white/90 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A6A3E]">{guide.category}</span>
            </Link>
          </Reveal>
          <div className="lg:col-span-6 lg:pt-6">
            <Reveal direction="up">
              <h2 className="font-serif text-[2rem] sm:text-[3rem] leading-[1.05] tracking-tight text-[#16130F]">
                <Link to={guide.path} className="hover:text-[#B8741A] transition-colors">
                  {guide.title}
                </Link>
              </h2>
              <p className="flex flex-wrap items-center gap-3 text-[12px] text-slate-500 mt-5">
                <span>{guide.readMinutes} min read</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <time dateTime={guide.updated}>Updated {formatDate(guide.updated)}</time>
              </p>
            </Reveal>
            <Reveal direction="up" delay={0.1}>
              <p className="text-[16px] sm:text-[17px] text-slate-700 leading-[1.8] mt-8 first-letter:float-left first-letter:font-serif first-letter:text-[4.6rem] first-letter:leading-[0.8] first-letter:mr-3 first-letter:mt-1.5 first-letter:text-[#B8741A]">
                {firstText(guide)}
              </p>
            </Reveal>
            {tip && (
              <Reveal direction="up" delay={0.15}>
                <blockquote className="mt-10 border-y border-[#D9A95A] py-6">
                  <p className="font-serif italic text-[1.35rem] sm:text-[1.6rem] leading-snug text-[#16130F]">“{tip}”</p>
                </blockquote>
              </Reveal>
            )}
            <Reveal direction="up" delay={0.2}>
              <Link to={guide.path} className="group inline-flex items-center gap-3 mt-10 text-[14px] font-semibold text-[#16130F]">
                Read the full {guide.category.toLowerCase()}
                <span className="w-10 h-10 rounded-full bg-[#16130F] text-white flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

/** Remaining guides as editorial columns with an excerpt. */
const MoreFromIssue: React.FC<{ guides: Guide[] }> = ({ guides }) => (
  <section className="relative bg-[#FBF7F1] py-20 sm:py-28">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between border-b border-[#16130F] pb-4">
        <h2 className="font-serif italic text-2xl text-[#16130F]">More from this issue</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-14 mt-12">
        {guides.map((g, i) => (
          <Reveal key={g.slug} direction="up" delay={0.08 * i}>
            <Link to={g.path} className="group block">
              <div className="aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                <img src={g.image} {...imageSize(g.image)} alt={g.imageAlt} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
              </div>
              <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8A6A3E] mt-6">
                {g.category}
                <span className="w-6 h-px bg-[#D9B98A]" />
                {g.readMinutes} min read
              </p>
              <h3 className="font-serif text-[1.7rem] sm:text-[2.1rem] leading-[1.1] tracking-tight text-[#16130F] mt-3 transition-colors group-hover:text-[#B8741A]">{g.title}</h3>
              <p className="text-[15px] text-slate-600 leading-relaxed mt-4 line-clamp-3">{firstText(g)}</p>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#16130F] mt-5">
                Continue reading <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const ResourcesPage: React.FC = () => {
  const [featured, ...rest] = GUIDES;

  return (
    <>
      {/* Masthead */}
      <section className="relative bg-[#FBF7F1] pt-28 sm:pt-32 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs />
          <div className="mt-8 border-t-2 border-[#16130F] pt-1">
            <div className="border-t border-[#16130F]" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8A6A3E]">
            <span>Issue 01</span>
            <span className="hidden sm:inline">Guides & checklists for jewellers</span>
            <span>{issueDate()}</span>
          </div>
          <div className="border-t border-[#16130F]" />

          <p aria-hidden="true" className="font-serif text-[16vw] sm:text-[13vw] lg:text-[11.5rem] leading-[0.9] tracking-[-0.04em] text-[#16130F] text-center mt-6 [perspective:600px]">
            <span className="animate-rise" style={{ animationDelay: "0.1s" }}>
              The
            </span>{" "}
            <span className="animate-rise italic text-[#B8741A]" style={{ animationDelay: "0.22s" }}>
              Journal
            </span>
          </p>
          <div className="border-t border-[#16130F] mt-6" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mt-8 items-end">
            <h1 className="lg:col-span-7 font-serif text-[1.9rem] sm:text-[2.6rem] leading-[1.1] tracking-tight text-[#16130F]">
              Guides & checklists <span className="italic text-[#B8741A]">for jewellers.</span>
            </h1>
            <p className="lg:col-span-5 text-[15px] sm:text-[16px] text-slate-600 leading-relaxed">
              Practical, no-jargon advice for running a modern jewellery business — from taking your store online to building product pages customers trust.
            </p>
          </div>
        </div>
      </section>

      <Contents />
      <FeatureSpread guide={featured} />
      {rest.length > 0 && <MoreFromIssue guides={rest} />}
    </>
  );
};
