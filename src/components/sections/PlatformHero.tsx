import React, { useEffect, useRef } from "react";
import { Breadcrumbs } from "../page/Breadcrumbs";
import { LinkButton } from "../ui/LinkButton";
import { IMAGES, imageSize } from "../../assets/images";
import { PLATFORM_HERO } from "../../data/platform";

/** Part of the H1 set in gold italics with a hand-drawn underline. */
const ACCENT = "Jewellery Commerce.";

/**
 * Platform page hero, deliberately quiet: a centred headline over cream, and one image card
 * below it. As the visitor scrolls, the card opens up to fill the whole screen while the
 * headline drifts away, ending on a single caption. Styles are written straight to the
 * elements on each animation frame.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const range = (p: number, a: number, b: number) => smooth((p - a) / (b - a));
   
export const PlatformHero: React.FC = () => {
  const track = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let queued = false;
    // Where the card starts, measured from the copy so it always sits just below the buttons.
    let start = { top: 0, side: 16, bottom: 24 };
    const measure = () => {
      const c = copy.current;
      const vw = window.innerWidth;
      const top = c ? c.offsetTop + c.offsetHeight + (vw < 640 ? 28 : 44) : window.innerHeight * 0.55;
      start = { top, side: Math.max(16, (vw - Math.min(vw - 32, 1180)) / 2), bottom: vw < 640 ? 16 : 28 };
    };

    const draw = () => {
      queued = false;
      const t = track.current;
      if (!t) return;
      const max = Math.max(1, t.offsetHeight - window.innerHeight);
      const p = clamp(-t.getBoundingClientRect().top / max);
      const open = range(p, 0.05, 0.75);

      if (frame.current) {
        const r = mix(28, 0, open);
        frame.current.style.clipPath = `inset(${mix(start.top, 0, open)}px ${mix(start.side, 0, open)}px ${mix(start.bottom, 0, open)}px round ${r}px)`;
      }
      if (img.current) img.current.style.transform = `scale(${mix(1.12, 1, open)})`;
      if (copy.current) {
        copy.current.style.opacity = String(1 - range(p, 0.02, 0.32));
        copy.current.style.transform = `translateY(${mix(0, -60, range(p, 0, 0.4))}px)`;
      }
      if (shade.current) shade.current.style.opacity = String(range(p, 0.6, 0.9));
      if (caption.current) {
        const c = range(p, 0.72, 0.95);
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

  const before = PLATFORM_HERO.title.slice(0, PLATFORM_HERO.title.indexOf(ACCENT)).trim().split(" ");
  const delay = (i: number) => ({ animationDelay: `${(0.1 + i * 0.07).toFixed(2)}s` });

  return (
    <section ref={track} className="relative h-[230vh] bg-[#FBF7F1]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Image card that opens to full screen */}
        <div
          ref={frame}
          className="absolute inset-0 overflow-hidden bg-[#1A0F0A] [will-change:clip-path]"
          style={{ clipPath: "inset(62% 6% 3% 6% round 28px)" }}
        >
          <img
            ref={img}
            src={IMAGES.multiDevice}
            {...imageSize(IMAGES.multiDevice)}
            alt="A jewellery storefront shown across laptop, tablet and phone"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover [will-change:transform]"
            style={{ transform: "scale(1.12)" }}
          />
          <div ref={shade} className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A]/85 via-[#1A0F0A]/20 to-transparent opacity-0" />
          <p
            ref={caption}
            className="absolute left-0 right-0 bottom-[9%] px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto font-serif text-white text-[clamp(28px,4.4vw,64px)] leading-[1.05] tracking-tight opacity-0"
          >
            One platform.
            <br />
            <span className="italic text-[#F0C878]">Every screen your customers use.</span>
          </p>
        </div>

        {/* Headline */}
        <div ref={copy} className="relative pt-28 sm:pt-32 px-4 sm:px-6 max-w-4xl mx-auto text-center [will-change:transform,opacity]">
          <div className="flex justify-center">
            <Breadcrumbs />
          </div>
          <span className="animate-rise mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8741A]" style={delay(0)}>
            {PLATFORM_HERO.eyebrow}
          </span>
          <h1 className="font-serif text-[2.2rem] sm:text-5xl lg:text-[3.6rem] font-medium text-[#16130F] tracking-tight leading-[1.08] mt-4 [perspective:600px]">
            {before.map((word, i) => (
              <React.Fragment key={i}>
                <span className="animate-rise" style={delay(i + 1)}>
                  {word}
                </span>{" "}
              </React.Fragment>
            ))}
            <span className="relative inline-block">
              <span className="animate-rise italic text-[#B8741A]" style={delay(before.length + 1)}>
                {ACCENT}
              </span>
              <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute left-0 -bottom-2 w-full h-3 overflow-visible">
                <path d="M2 9 C 60 2, 120 13, 180 6 S 270 4, 298 8" pathLength={1} fill="none" stroke="#D9A95A" strokeWidth="2.5" strokeLinecap="round" className="animate-draw" />
              </svg>
            </span>
          </h1>
          <p className="animate-rise text-[15px] sm:text-[17px] text-slate-600 leading-relaxed mt-6 max-w-2xl mx-auto" style={delay(before.length + 3)}>
            {PLATFORM_HERO.lead}
          </p>
          <div className="animate-rise flex flex-wrap justify-center gap-3 mt-8" style={delay(before.length + 4)}>
            <LinkButton to="/book-a-demo" className="px-7 text-sm">
              {PLATFORM_HERO.primaryCta}
            </LinkButton>
            <LinkButton to="/showcase" variant="outline" className="px-7 text-sm">
              {PLATFORM_HERO.secondaryCta}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
};
