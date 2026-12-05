import React, { useEffect, useRef } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { imageSize } from "../../assets/images";
import { BUSINESS_TYPES } from "../../data/home";
import { findSolution } from "../../data/solutions";
import { AccentHeading, Eyebrow } from "../motion/AccentHeading";

/**
 * Pinned, scroll-driven gallery: the three business types are tall photo panels. The active one
 * opens wide (photo zooms out of a close-up and fades from dim greyscale to full colour, copy
 * rises in) while the others shrink to slim strips with vertical labels. Scrolling hands the
 * spotlight from Retail to Wholesale to Manufacturing. On phones the panels stack as rows.
 * Styles are written straight to the elements on each animation frame (no React re-renders).
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** How wide the open panel is compared with a closed one. */
const OPEN_GROW = 6;

/** All per-panel styles for an "openness" b between 0 (closed strip) and 1 (fully open). */
const panelStyles = (b: number) => ({
  grow: mix(1, OPEN_GROW, b),
  image: `scale(${mix(1.3, 1.04, b)})`,
  filter: `grayscale(${mix(0.75, 0, b)}) brightness(${mix(0.55, 1, b)})`,
  // Copy only appears once the panel is mostly open, so two half-open panels never show squeezed text.
  content: { opacity: smooth((b - 0.85) / 0.15), transform: `translateY(${mix(40, 0, smooth((b - 0.8) / 0.2))}px)` },
  label: 1 - smooth(b * 1.6),
});

type Item = (typeof BUSINESS_TYPES.items)[number];

export const BusinessTypes: React.FC = () => {
  const track = useRef<HTMLElement>(null);
  const panels = useRef<(HTMLAnchorElement | null)[]>([]);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const contents = useRef<(HTMLDivElement | null)[]>([]);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  const items = BUSINESS_TYPES.items
    .map((item) => ({ item, solution: findSolution(item.slug) }))
    .filter((x): x is { item: Item; solution: NonNullable<ReturnType<typeof findSolution>> } => !!x.solution);
  const n = items.length;

  useEffect(() => {
    let queued = false;
    const draw = () => {
      queued = false;
      const t = track.current;
      if (!t) return;
      const max = Math.max(1, t.offsetHeight - window.innerHeight);
      const p = clamp(-t.getBoundingClientRect().top / max);
      const q = p * (n - 1);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (counter.current) counter.current.textContent = String(Math.round(q) + 1).padStart(2, "0");
      for (let i = 0; i < n; i++) {
        // Openness peaks when the scroll position reaches this panel, with a short hold.
        const b = smooth((1 - Math.abs(q - i)) * 1.35);
        const s = panelStyles(b);
        const panel = panels.current[i];
        if (panel) panel.style.flexGrow = String(s.grow);
        const img = images.current[i];
        if (img) {
          img.style.transform = s.image;
          img.style.filter = s.filter;
        }
        const c = contents.current[i];
        if (c) {
          c.style.opacity = String(s.content.opacity);
          c.style.transform = s.content.transform;
          c.style.visibility = b < 0.85 ? "hidden" : "visible";
        }
        const l = labels.current[i];
        if (l) l.style.opacity = String(s.label);
      }
    };
    const request = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(draw);
      }
    };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    draw();
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [n]);

  return (
    <section ref={track} id="solutions" className="relative h-[320vh] bg-gradient-to-b from-[#F7EEE2] to-[#FBF7F1] scroll-mt-16">
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col pt-24 sm:pt-28 pb-6 sm:pb-10">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-end justify-between gap-6">
          <div>
            <Eyebrow>{BUSINESS_TYPES.eyebrow}</Eyebrow>
            <AccentHeading text={BUSINESS_TYPES.title} accent="business type" className="text-3xl sm:text-[2.4rem] mt-4" />
          </div>
          <div aria-hidden="true" className="hidden sm:flex items-baseline gap-2 font-serif text-[#16130F] shrink-0">
            <span ref={counter} className="text-5xl lg:text-6xl italic leading-none text-[#B8741A]">
              01
            </span>
            <span className="text-lg text-slate-400">/ {String(n).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 min-h-0 mt-6 sm:mt-8">
          <div className="h-full flex flex-col md:flex-row gap-2.5 sm:gap-3">
            {items.map(({ item, solution }, i) => {
              const s = panelStyles(i === 0 ? 1 : 0);
              return (
                <Link
                  key={item.slug}
                  to={solution.path}
                  ref={(el) => {
                    panels.current[i] = el;
                  }}
                  className="group relative min-w-0 min-h-0 basis-0 overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-[#1A0F0A] shadow-[0_30px_70px_-35px_rgba(60,40,20,0.7)]"
                  style={{ flexGrow: s.grow }}
                >
                  <img
                    ref={(el) => {
                      images.current[i] = el;
                    }}
                    src={solution.image}
                    {...imageSize(solution.image)}
                    alt={solution.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover [will-change:transform,filter]"
                    style={{ transform: s.image, filter: s.filter }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A]/90 via-[#1A0F0A]/25 to-transparent md:bg-gradient-to-tr md:from-[#1A0F0A]/90 md:via-[#1A0F0A]/30 md:to-transparent pointer-events-none" />

                  {/* Closed-strip label */}
                  <span
                    ref={(el) => {
                      labels.current[i] = el;
                    }}
                    className="absolute left-5 top-1/2 -translate-y-1/2 md:top-auto md:translate-y-0 md:left-1/2 md:-translate-x-1/2 md:bottom-7 flex md:flex-col items-center gap-3 text-white pointer-events-none"
                    style={{ opacity: s.label }}
                  >
                    <span className="font-serif italic text-2xl text-[#F3D19C]">0{i + 1}</span>
                    <span className="md:[writing-mode:vertical-rl] md:rotate-180 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.25em] whitespace-nowrap">
                      {solution.label}
                    </span>
                  </span>

                  {/* Open-panel content */}
                  <div
                    ref={(el) => {
                      contents.current[i] = el;
                    }}
                    className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10 text-white [will-change:transform,opacity]"
                    style={{ ...s.content, visibility: i === 0 ? "visible" : "hidden" }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-serif italic text-4xl sm:text-6xl leading-none text-[#F3D19C]">0{i + 1}</span>
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur ring-1 ring-white/25 text-[10px] font-semibold uppercase tracking-[0.2em]">
                        {item.audience}
                      </span>
                    </div>
                    <h3 className="font-serif text-[1.7rem] sm:text-[2.6rem] lg:text-[3rem] font-medium leading-[1.05] mt-4 sm:mt-5">{solution.label}</h3>
                    <p className="text-[15px] sm:text-[18px] text-white/90 mt-2 sm:mt-3 max-w-xl">{item.title}</p>
                    <p className="hidden sm:block text-[14px] text-white/70 leading-relaxed mt-2 max-w-lg">{item.text}</p>
                    <span className="inline-flex items-center gap-2.5 mt-4 sm:mt-6 pl-5 pr-1.5 py-1.5 rounded-full bg-white text-[#16130F] text-[13px] font-semibold transition-colors group-hover:bg-[#F3D19C]">
                      {item.cta}
                      <span className="w-8 h-8 rounded-full bg-[#16130F] text-white flex items-center justify-center">
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-45" />
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div aria-hidden="true" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-5">
          <div className="h-[2px] rounded-full bg-[#E9DCC8] overflow-hidden">
            <span ref={bar} className="block h-full origin-left bg-gradient-to-r from-[#E9C27F] to-[#B8741A]" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
      </div>
    </section>
  );
};
