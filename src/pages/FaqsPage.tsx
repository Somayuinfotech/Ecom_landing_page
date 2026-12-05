import React, { useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "../components/motion/useReducedMotion";
import { ArrowRight, Plus, Search, X } from "lucide-react";
import { Breadcrumbs } from "../components/page/Breadcrumbs";
import { RiseAccent, RiseWords, riseDelay } from "../components/motion/RiseText";
import { FAQ_GROUPS, ALL_FAQS } from "../data/faqs";
import { cn } from "../utils/cn";

const ALL = "all";

/** Highlights the search term inside a question. */
const Mark: React.FC<{ text: string; term: string }> = ({ text, term }) => {
  if (!term) return <>{text}</>;
  const at = text.toLowerCase().indexOf(term.toLowerCase());
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-[#F6E2B8] text-inherit rounded px-0.5">{text.slice(at, at + term.length)}</mark>
      {text.slice(at + term.length)}
    </>
  );
};

const Question: React.FC<{ q: string; a: string; n: number; term: string; open: boolean; onToggle: () => void; id: string }> = ({
  q,
  a,
  n,
  term,
  open,
  onToggle,
  id,
}) => (
  <motion.li
    layout
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    className="border-t border-[#E6D8C3]"
  >
    <h3>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="group w-full flex items-start gap-5 sm:gap-8 py-6 sm:py-7 text-left"
      >
        <span className="font-serif italic text-[#B8741A] text-lg leading-[1.6] w-7 shrink-0">{String(n).padStart(2, "0")}</span>
        <span
          className={cn(
            "flex-1 font-serif text-[1.25rem] sm:text-[1.55rem] leading-snug tracking-tight transition-colors duration-300",
            open ? "text-[#B8741A]" : "text-[#16130F] group-hover:text-[#8A6A3E]"
          )}
        >
          <Mark text={q} term={term} />
        </span>
        <motion.span
          animate={{ rotate: open ? 135 : 0, backgroundColor: open ? "#16130F" : "rgba(0,0,0,0)", color: open ? "#F0C878" : "#16130F" }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="mt-1 w-10 h-10 rounded-full border border-[#D9C3A0] flex items-center justify-center shrink-0"
        >
          <Plus className="w-4 h-4" />
        </motion.span>
      </button>
    </h3>
    {/* Answers stay in the HTML while collapsed so search engines can read them. */}
    <motion.div
      id={id}
      initial={false}
      animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <p className="pl-12 sm:pl-[3.75rem] pr-14 pb-7 text-[15px] text-slate-600 leading-relaxed max-w-2xl">{a}</p>
    </motion.div>
  </motion.li>
);

export const FaqsPage: React.FC = () => {
  const reduce = useReducedMotion();
  const [term, setTerm] = useState("");
  const [group, setGroup] = useState(ALL);
  const [open, setOpen] = useState<string | null>(ALL_FAQS[0]?.q ?? null);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const glyphRotate = useTransform(scrollYProgress, [0, 1], reduce ? [12, 12] : [12, 60]);
  const glyphY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 160]);

  const groups = useMemo(() => {
    const t = term.trim().toLowerCase();
    return FAQ_GROUPS.filter((g) => group === ALL || g.id === group)
      .map((g) => ({ ...g, items: g.items.filter((f) => !t || f.q.toLowerCase().includes(t) || f.a.toLowerCase().includes(t)) }))
      .filter((g) => g.items.length > 0);
  }, [term, group]);
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  // Running number across groups, matching the order on screen.
  let n = 0;

  return (
    <>
      <section ref={heroRef} className="relative overflow-hidden bg-[#FBF7F1] pt-28 sm:pt-32 pb-12 sm:pb-16">
        {/* Giant outlined question mark */}
        <motion.span
          aria-hidden="true"
          style={{ rotate: glyphRotate, y: glyphY }}
          className="absolute -right-10 sm:right-[4%] -top-6 opacity-50 sm:opacity-100 font-serif italic text-[22rem] sm:text-[34rem] leading-none text-transparent [-webkit-text-stroke:1.5px_#E2C99C] select-none pointer-events-none"
        >
          ?
        </motion.span>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs />
          <span className="animate-rise mt-8 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8741A]" style={riseDelay(0)}>
            FAQs
          </span>
          <h1 className="font-serif font-medium text-[#16130F] tracking-tight mt-5 [perspective:600px]">
            <span className="block text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.98]">
              <RiseWords text="Frequently asked" start={1} />
            </span>
            <span className="block text-[clamp(2.6rem,7vw,6.5rem)] leading-[1.08] sm:pl-[10%]">
              <RiseAccent text="questions." start={3} />
            </span>
          </h1>
          <p className="animate-rise text-[15px] sm:text-base text-slate-600 leading-relaxed mt-6 max-w-xl sm:ml-[10%]" style={riseDelay(5)}>
            Answers about the Aristocarat platform, catalogue tools, SEO, integrations, pricing and setup. Capabilities depend on the configured solution - ask the team to
            confirm your workflow.
          </p>

          {/* Search + categories */}
          <div className="animate-rise !block mt-10 sm:ml-[10%] max-w-2xl" style={riseDelay(6)}>
            <label htmlFor="faq-search" className="sr-only">
              Search questions
            </label>
            <div className="relative">
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8741A]" />
              <input
                id="faq-search"
                type="search"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Search - try “bulk”, “domain” or “pricing”"
                className="w-full bg-transparent border-b-2 border-[#E2CFAF] focus:border-[#B8741A] outline-none pl-9 pr-10 py-3 font-serif text-xl sm:text-2xl text-[#16130F] placeholder:text-[#C2AE8E] placeholder:italic transition-colors [&::-webkit-search-cancel-button]:hidden"
              />
              {term && (
                <button type="button" onClick={() => setTerm("")} aria-label="Clear search" className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-[#16130F]">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div role="tablist" aria-label="FAQ categories" className="flex flex-wrap gap-2 mt-6">
              {[{ id: ALL, title: "All" }, ...FAQ_GROUPS].map((g) => {
                const active = group === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGroup(g.id)}
                    className={cn("relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors", active ? "text-[#F0C878]" : "text-slate-600 hover:text-[#16130F]")}
                  >
                    {active && <motion.span layoutId="faq-pill" className="absolute inset-0 rounded-full bg-[#16130F]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                    <span className="relative">{g.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7F1] pb-24 sm:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sticky counter */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32 flex lg:block items-end gap-4">
              <div aria-live="polite" className="flex items-baseline gap-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={count}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-serif text-[5.5rem] sm:text-[7rem] leading-none text-[#16130F] tabular-nums"
                  >
                    {String(count).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
                <span className="text-[12px] uppercase tracking-[0.2em] text-[#8A6A3E]">{count === 1 ? "answer" : "answers"}</span>
              </div>
              <Link to="/contact" className="group hidden lg:inline-flex items-center gap-2 mt-8 text-[13px] font-medium text-[#16130F]">
                <span className="relative">
                  Still have a question?
                  <span className="absolute left-0 -bottom-0.5 h-px w-full bg-[#B8741A] origin-left scale-x-50 transition-transform duration-500 group-hover:scale-x-100" />
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {groups.length === 0 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border-t border-[#E6D8C3] py-14">
                <p className="font-serif text-2xl text-[#16130F]">Nothing matches “{term}”.</p>
                <p className="text-[15px] text-slate-600 mt-2">
                  Ask the team directly -{" "}
                  <Link to="/contact" className="text-[#B8741A] underline underline-offset-4">
                    send us a message
                  </Link>
                  .
                </p>
              </motion.div>
            )}
            <AnimatePresence initial={false}>
              {groups.map((g) => (
                <motion.section
                  key={g.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  id={g.id}
                  aria-labelledby={`${g.id}-title`}
                  className="scroll-mt-28 mb-14 last:mb-0"
                >
                  <h2 id={`${g.id}-title`} className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A6A3E] mb-2">
                    {g.title}
                    <span className="flex-1 h-px bg-[#E6D8C3]" />
                    <span className="tabular-nums">{g.items.length}</span>
                  </h2>
                  <ul className="border-b border-[#E6D8C3]">
                    <AnimatePresence initial={false}>
                      {g.items.map((f) => {
                        n += 1;
                        return (
                          <Question
                            key={f.q}
                            q={f.q}
                            a={f.a}
                            n={n}
                            term={term.trim()}
                            id={`faq-${g.id}-${n}`}
                            open={open === f.q}
                            onToggle={() => setOpen(open === f.q ? null : f.q)}
                          />
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                </motion.section>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
};
