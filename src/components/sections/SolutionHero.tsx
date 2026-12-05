import React, { useEffect, useRef } from "react";
import { Breadcrumbs } from "../page/Breadcrumbs";
import { LinkButton } from "../ui/LinkButton";
import { imageSize } from "../../assets/images";
import type { Solution } from "../../data/solutions";

/**
 * Solution page hero: headline on the left, the solution photo framed in a tall arch on the
 * right. Scrolling opens the arch out into a near full-screen frame while the headline drifts
 * away, ending on the solution's one-line promise. Styles are written straight to the
 * elements on each animation frame.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const range = (p: number, a: number, b: number) => smooth((p - a) / (b - a));

/** Splits off the last `n` words (the gold italic accent). */
const splitAccent = (text: string, n: number) => {
  const words = text.split(" ");
  return [words.slice(0, -n), words.slice(-n).join(" ")] as const;
};

/** Gap kept around the opened frame, so the photo (1024px source) never has to fill the whole screen. */
const END_INSET = 16;

export const SolutionHero: React.FC<{ solution: Solution; index: number; total: number }> = ({ solution, index, total }) => {
  const track = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let queued = false;
    // The arch starts exactly where the (invisible) slot sits in the layout.
    let start = { top: 0, right: 0, bottom: 0, left: 0, arch: 0 };
    const measure = () => {
      const s = slot.current?.getBoundingClientRect();
      const box = sticky.current?.getBoundingClientRect();
      if (!s || !box) return;
      start = {
        top: s.top - box.top,
        right: box.right - s.right,
        bottom: box.bottom - s.bottom,
        left: s.left - box.left,
        arch: Math.min(s.width / 2, s.height * 0.6),
      };
    };

    const draw = () => {
      queued = false;
      const t = track.current;
      if (!t) return;
      const max = Math.max(1, t.offsetHeight - window.innerHeight);
      const p = clamp(-t.getBoundingClientRect().top / max);
      const open = range(p, 0.08, 0.75);

      if (frame.current) {
        const e = END_INSET;
        const top = mix(start.arch, 28, open);
        frame.current.style.clipPath = `inset(${mix(start.top, e + 64, open)}px ${mix(start.right, e, open)}px ${mix(start.bottom, e, open)}px ${mix(start.left, e, open)}px round ${top}px ${top}px 28px 28px)`;
      }
      if (img.current) img.current.style.transform = `scale(${mix(1.18, 1.02, open)})`;
      if (copy.current) {
        copy.current.style.opacity = String(1 - range(p, 0.03, 0.3));
        copy.current.style.transform = `translateX(${mix(0, -50, range(p, 0, 0.4))}px)`;
      }
      if (shade.current) shade.current.style.opacity = String(range(p, 0.55, 0.85));
      if (caption.current) {
        const c = range(p, 0.7, 0.95);
        caption.current.style.opacity = String(c);
        caption.current.style.transform = `translateY(${mix(30, 0, c)}px)`;
      }
    };

    const request = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(draw);
      }
    };
    // Measure with the page at the top of this hero, so the slot is in its resting place.
    const onResize = () => {
      measure();
      request();
    };
    measure();
    draw();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const [lead, accent] = splitAccent(solution.h1, 2);
  const delay = (i: number) => ({ animationDelay: `${(0.1 + i * 0.06).toFixed(2)}s` });
  const { primaryCta, secondaryCta } = solution;

  return (
    <section ref={track} className="relative h-[230vh] bg-[#FBF7F1]">
      <div ref={sticky} className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-4 lg:pb-0 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-14">
          {/* Headline */}
          <div ref={copy} className="relative z-10 lg:flex-1 [will-change:transform,opacity]">
            <Breadcrumbs />
            <span className="animate-rise mt-5 sm:mt-7 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8741A]" style={delay(0)}>
              {solution.eyebrow}
            </span>
            <h1 className="font-serif text-[1.9rem] sm:text-5xl lg:text-[3.4rem] font-medium text-[#16130F] tracking-tight leading-[1.08] mt-3 sm:mt-4 [perspective:600px]">
              {lead.map((word, i) => (
                <React.Fragment key={i}>
                  <span className="animate-rise" style={delay(i + 1)}>
                    {word}
                  </span>{" "}
                </React.Fragment>
              ))}
              <span className="relative inline-block">
                <span className="animate-rise italic text-[#B8741A]" style={delay(lead.length + 1)}>
                  {accent}
                </span>
                <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute left-0 -bottom-2 w-full h-3 overflow-visible">
                  <path d="M2 9 C 60 2, 120 13, 180 6 S 270 4, 298 8" pathLength={1} fill="none" stroke="#D9A95A" strokeWidth="2.5" strokeLinecap="round" className="animate-draw" />
                </svg>
              </span>
            </h1>
            <p className="animate-rise text-[15px] sm:text-[16px] lg:text-[17px] text-slate-600 leading-relaxed mt-6 max-w-xl" style={delay(lead.length + 3)}>
              {solution.lead}
            </p>
            <div className="animate-rise flex flex-wrap gap-3 mt-5 sm:mt-8" style={delay(lead.length + 4)}>
              <LinkButton to={primaryCta.to} external={primaryCta.external} className="px-6 sm:px-7 text-sm">
                {primaryCta.label}
              </LinkButton>
              {secondaryCta && (
                <LinkButton to={secondaryCta.to} external={secondaryCta.external} variant="outline" className="px-6 sm:px-7 text-sm">
                  {secondaryCta.label}
                </LinkButton>
              )}
            </div>
          </div>

          {/* Where the arch rests before it opens */}
          <div ref={slot} aria-hidden="true" className="flex-1 min-h-[200px] lg:flex-none lg:w-[38%] lg:h-[72svh]" />
        </div>

        {/* The arch frame (sits over the slot, then opens) */}
        <div ref={frame} className="absolute inset-0 overflow-hidden bg-[#1A0F0A] [will-change:clip-path]" style={{ clipPath: "inset(14% 8% 14% 56% round 280px 280px 28px 28px)" }}>
          <img
            ref={img}
            src={solution.image}
            {...imageSize(solution.image)}
            alt={solution.imageAlt}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover [will-change:transform]"
            style={{ transform: "scale(1.18)" }}
          />
          <div ref={shade} className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A]/90 via-[#1A0F0A]/30 to-transparent opacity-0" />
          <div ref={caption} className="absolute inset-x-0 bottom-[10%] opacity-0">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 text-white">
              <span className="font-serif italic text-xl text-[#F0C878]">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {solution.label}
              </span>
              <p className="font-serif text-[clamp(30px,5vw,72px)] leading-[1.02] tracking-tight mt-3 max-w-4xl">{solution.menuText}.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
