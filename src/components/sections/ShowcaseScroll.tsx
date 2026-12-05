import React, { useEffect, useRef } from "react";
import { SHOW_BEFORE_TELL as COPY } from "../../data/home";
import { IMAGES, imageSize } from "../../assets/images";
import { GrowthJourney } from "./GrowthJourney";

/**
 * "See it in action" as a pinned, scroll-driven sequence:
 *  1. a full-bleed photo is cropped down to a thin strip while the background turns to paper;
 *  2. the strip tilts and shortens as "Imagine" / "Explore" close in on it;
 *  3. on a dark stage, the two halves of one storefront image spin in from opposite edges and lock together
 *     (gold seam flash, sparkle burst, shine sweep), then the card slowly pushes in;
 *  4. the pair scrolls away with a gradient closing panel attached to it.
 * Styles are written straight to the elements on each animation frame (no React re-renders).
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const range = (p: number, a: number, b: number) => smooth((p - a) / (b - a));

/** Dark start colour and the page's paper colour the background fades between. */
const DARK = [26, 15, 10];
/** Sparkles that burst out when the two halves lock together. */
const SPARKLES = 14;
const PAPER = [251, 248, 243];

export const ShowcaseScroll: React.FC = () => {
  const track = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const heroImg = useRef<HTMLImageElement>(null);
  const opener = useRef<HTMLHeadingElement>(null);
  const sideLeft = useRef<HTMLDivElement>(null);
  const sideRight = useRef<HTMLDivElement>(null);
  const duet = useRef<HTMLDivElement>(null);
  const panelLeft = useRef<HTMLDivElement>(null);
  const panelRight = useRef<HTMLDivElement>(null);
  const statement = useRef<HTMLParagraphElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const seam = useRef<HTMLSpanElement>(null);
  const shine = useRef<HTMLSpanElement>(null);
  const sparkles = useRef<(HTMLSpanElement | null)[]>([]);
  const finalPanel = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let queued = false;

    const draw = () => {
      queued = false;
      const t = track.current;
      if (!t || !hero.current || !heroImg.current || !bg.current || !opener.current) return;
      const vh = window.innerHeight;
      const max = Math.max(1, t.offsetHeight - vh);
      const p = clamp(-t.getBoundingClientRect().top / max);
      if (bar.current) bar.current.style.width = `${p * 100}%`;

      // Stage 1: the photo itself is cropped to a strip; background goes from dark to paper.
      const crop = range(p, 0, 0.22);
      const rotate = range(p, 0.2, 0.45);
      const h = hero.current.style;
      h.width = `${mix(100, 4.8, crop)}%`;
      h.height = `${mix(100, 40, rotate)}%`;
      h.left = `${mix(50, 52.2, rotate)}%`;
      h.transform = `translate(-50%,-50%) rotate(${mix(0, 55, rotate)}deg)`;
      h.borderRadius = `${crop * 1.5}px`;
      h.opacity = String(1 - range(p, 0.405, 0.49));
      heroImg.current.style.transform = `scale(${mix(1.025, 1.1, crop)})`;
      const paper = range(p, 0.06, 0.24);
      bg.current.style.background = `rgb(${DARK.map((c, i) => Math.round(mix(c, PAPER[i], paper))).join(",")})`;
      opener.current.style.opacity = String(1 - range(p, 0.045, 0.17));
      opener.current.style.transform = `translate(-50%,calc(-50% + ${mix(0, -24, range(p, 0.02, 0.18))}px))`;

      // Stage 2: the two labels close in on the strip as it tilts and shortens.
      const reveal = range(p, 0.075, 0.23);
      const close = range(p, 0.22, 0.44);
      const fade = 1 - range(p, 0.405, 0.47);
      [sideLeft.current, sideRight.current].forEach((el, i) => {
        if (!el) return;
        const s = el.style;
        s.opacity = String(reveal * fade);
        // "Imagine" / "Explore" are wider than the original's words, so they stop a little further out.
        s[i === 0 ? "left" : "right"] = `${mix(3.6, window.innerWidth < 640 ? 7 : 17, close)}%`;
        s.width = `${mix(31, 22, close)}%`;
        s.transform = `translateY(-50%) translateX(${mix(i === 0 ? -18 : 18, 0, reveal)}px)`;
      });

      // Stage 3: the halves spin in from opposite edges, lock together, then the card pushes in.
      const arrive = range(p, 0.405, 0.585);
      const leave = range(p, 0.755, 0.935);
      if (duet.current) {
        duet.current.style.opacity = String(range(p, 0.385, 0.435));
        duet.current.style.transform = `translateY(${-vh * leave}px)`;
      }
      if (glow.current) glow.current.style.opacity = String(range(p, 0.45, 0.6));
      const spin = (dir: number) =>
        `translateY(${dir * vh * (1 - arrive)}px) rotate(${mix(dir * 14, 0, arrive)}deg) scale(${mix(1.25, 1, arrive)})`;
      if (panelLeft.current) panelLeft.current.style.transform = spin(-1);
      if (panelRight.current) panelRight.current.style.transform = spin(1);
      const push = range(p, 0.6, 0.76);
      if (card.current) card.current.style.transform = `perspective(1400px) rotateX(${mix(10, 0, arrive)}deg) scale(${mix(0.94, 1, arrive) * mix(1, 1.04, push)})`;
      // The lock-in moment: a gold flash runs down the seam and sparkles burst outwards.
      const lock = range(p, 0.565, 0.6);
      const flash = lock * (1 - range(p, 0.6, 0.67));
      if (seam.current) {
        seam.current.style.opacity = String(flash);
        seam.current.style.transform = `translateX(-50%) scaleY(${lock})`;
      }
      const burst = range(p, 0.575, 0.65);
      sparkles.current.forEach((el, i) => {
        if (!el) return;
        const a = (i / SPARKLES) * Math.PI * 2;
        const d = mix(0, 1, burst);
        el.style.opacity = String(flash);
        el.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * d * 42}vmin, ${Math.sin(a) * d * 30}vmin) scale(${mix(0.2, 1.3, burst)}) rotate(${burst * 180}deg)`;
      });
      const sweep = range(p, 0.6, 0.7);
      if (shine.current) {
        shine.current.style.opacity = sweep > 0 && sweep < 1 ? "1" : "0";
        shine.current.style.transform = `translateX(${mix(-150, 450, sweep)}%) skewX(-18deg)`;
      }
      // The statement lives inside the pair, so it scrolls away with the photos.
      const textIn = range(p, 0.575, 0.695);
      if (statement.current) {
        statement.current.style.opacity = String(textIn);
        statement.current.style.transform = `translateY(${mix(vh * 0.86, vh * 0.12, textIn)}px)`;
      }

      // Stage 4: the closing panel shares the pair's exact range, so there is never a gap.
      if (finalPanel.current) {
        finalPanel.current.style.transform = `translateY(${mix(100, 0, leave)}%)`;
        // Keep its button out of the tab order until the panel is on screen.
        finalPanel.current.style.visibility = leave > 0 ? "visible" : "hidden";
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
  }, []);

  const [left, right] = COPY.sides;
  const sideCls = "absolute z-[3] top-1/2 w-[36%] sm:w-[31%] opacity-0 [will-change:left,right,width,opacity,transform]";
  const sideWord = "font-serif uppercase text-[#B8741A] text-[clamp(25px,5.7vw,82px)] leading-[0.82] tracking-[-0.04em] font-medium mb-2 sm:mb-3";
  const sideText = "max-w-[150px] sm:max-w-[260px] text-[9px] sm:text-[clamp(9px,0.72vw,11px)] uppercase tracking-[0.045em] leading-[1.35] text-[#6B5B4E]";

  return (
    <section ref={track} id="see-it-in-action" aria-label={COPY.eyebrow} className="relative h-[780vh] bg-[#FBF8F3]">
      <div className="sticky top-0 h-[100svh] min-h-[520px] overflow-hidden isolate">
        <div ref={bg} className="absolute inset-0 z-0" style={{ background: `rgb(${DARK.join(",")})` }} />

        {/* One photo that becomes the strip */}
        <div
          ref={hero}
          className="absolute z-[2] top-1/2 left-1/2 w-full h-full overflow-hidden origin-center [will-change:width,height,transform,opacity] shadow-[0_0_0_1px_rgba(43,16,13,0.07)] after:absolute after:inset-0 after:bg-gradient-to-b after:from-[#1A0F0A]/10 after:via-[#1A0F0A]/5 after:to-[#1A0F0A]/60 after:pointer-events-none"
          style={{ transform: "translate(-50%,-50%)" }}
        >
          <img
            ref={heroImg}
            src={IMAGES.bridalPortrait}
            alt="Bride wearing traditional gold and pearl jewellery"
            loading="lazy"
            className="block w-full h-full object-cover object-[52%_30%] [will-change:transform] contrast-[1.035] saturate-[1.08]"
            style={{ transform: "scale(1.025)" }}
          />
        </div>

        <h2
          ref={opener}
          className="absolute z-[4] left-1/2 top-[66%] sm:top-[68%] w-[88vw] sm:w-[min(78vw,900px)] m-0 text-center font-serif uppercase text-white text-[clamp(21px,3.4vw,48px)] leading-[0.95] tracking-[-0.03em] font-medium [text-shadow:0_2px_18px_rgba(0,0,0,0.25)] [will-change:opacity,transform]"
          style={{ transform: "translate(-50%,-50%)" }}
        >
          <span className="block text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.25em] text-[#F3D19C] mb-4">{COPY.eyebrow}</span>
          {COPY.opening.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <div ref={sideLeft} className={`${sideCls} left-[3%] sm:left-[3.6%] text-left`}>
          <p className={sideWord}>{left.word}</p>
          <p className={sideText}>{left.text}</p>
        </div>
        <div ref={sideRight} className={`${sideCls} right-[3%] sm:right-[3.6%] text-right`}>
          <p className={sideWord}>{right.word}</p>
          <p className={`${sideText} ml-auto`}>{right.text}</p>
        </div>

        {/* The storefront image, split in two, on a dark stage */}
        <div ref={duet} className="absolute inset-0 z-[6] flex items-center justify-center overflow-hidden opacity-0 bg-[radial-gradient(ellipse_at_center,#3A2412_0%,#1A0F0A_58%,#0E0806_100%)] [will-change:transform,opacity]">
          <div ref={glow} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vmin] h-[70vmin] rounded-full bg-[#D9A95A]/30 blur-[110px] opacity-0 pointer-events-none" />
          <div
            ref={card}
            className="relative grid grid-cols-2 w-[min(90vw,1320px,calc((100svh-240px)*1.5))] aspect-[3/4] sm:aspect-[3/2] mt-[84px] rounded-[1.75rem] shadow-[0_50px_110px_-40px_rgba(0,0,0,0.9)] [will-change:transform]"
          >
            {[
              // Two halves of one image, each anchored to the shared seam so they join seamlessly.
              { ref: panelLeft, src: IMAGES.multiDeviceLeft, alt: "Jewellery storefront shown on tablet and phone", pos: "object-right", round: "rounded-l-[1.75rem]" },
              { ref: panelRight, src: IMAGES.multiDeviceRight, alt: "Jewellery storefront shown on a laptop", pos: "object-left", round: "rounded-r-[1.75rem]" },
            ].map(({ ref, src, alt, pos, round }) => (
              <div
                key={src}
                ref={ref}
                className={`relative min-w-0 overflow-hidden ${round} bg-[#1A0F0A] [will-change:transform]`}
              >
                <img src={src} {...imageSize(src)} alt={alt} loading="lazy" className={`block w-full h-full object-cover ${pos}`} />
              </div>
            ))}
            {/* Shine sweep across the joined card */}
            <span className="absolute inset-0 overflow-hidden rounded-[1.75rem] pointer-events-none">
              <span ref={shine} className="absolute inset-y-[-20%] left-0 w-1/4 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0" />
            </span>
            {/* Gold seam flash */}
            <span
              ref={seam}
              className="absolute left-1/2 top-0 bottom-0 w-[4px] origin-top bg-gradient-to-b from-[#FFF8E6] via-[#F3D19C] to-[#D9A95A] shadow-[0_0_30px_10px_rgba(243,209,156,0.9),0_0_80px_24px_rgba(217,169,90,0.5)] opacity-0 pointer-events-none"
            />
            {/* Sparkle burst */}
            {Array.from({ length: SPARKLES }, (_, i) => (
              <span
                key={i}
                ref={(el) => {
                  sparkles.current[i] = el;
                }}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 text-[#FFE7B8] text-[clamp(20px,3vw,46px)] leading-none opacity-0 [text-shadow:0_0_18px_rgba(243,209,156,1),0_0_40px_rgba(217,169,90,0.8)] pointer-events-none"
              >
                ✦
              </span>
            ))}
          </div>
          <p
            ref={statement}
            className="absolute z-[8] left-[4%] right-[4%] sm:left-[5%] sm:right-[5%] top-[51%] m-0 opacity-0 pointer-events-none text-center font-serif uppercase text-white text-[clamp(24px,4.2vw,62px)] leading-[0.95] tracking-[-0.03em] font-medium [will-change:transform,opacity]"
            style={{ transform: "translateY(100%)" }}
          >
            {/* Dark frosted panel so the statement reads over the bright, busy image. */}
            <span className="inline-block rounded-[2rem] bg-[#1A0F0A]/70 backdrop-blur-md ring-1 ring-white/15 px-6 py-6 sm:px-12 sm:py-10 shadow-[0_30px_80px_-24px_rgba(26,15,10,0.6)]">
              {COPY.statement.map((line, i) => (
                <span key={line} className={`block ${i === 0 ? "text-[#F3D19C] italic normal-case mb-2" : ""}`}>
                  {line}
                </span>
              ))}
            </span>
          </p>
        </div>

        {/* Closing panel */}
        <div
          ref={finalPanel}
          className="absolute z-10 inset-0 flex items-center justify-center overflow-hidden bg-white [will-change:transform] invisible"
          style={{ transform: "translateY(100%)" }}
        >
          <GrowthJourney />
        </div>

        {/* <div className="absolute z-[12] top-[96px] left-[3.6%] right-[3.6%] flex justify-between gap-5 text-[8px] sm:text-[10px] uppercase tracking-[0.13em] text-[#F9F1EC] mix-blend-difference pointer-events-none">
          <span>Imagine / Explore</span>
          <span>Demo storefront — sample data</span>
        </div> */}
        <div className="absolute z-[13] right-[2.1%] bottom-[3%] text-[9px] uppercase tracking-[0.16em] text-[#8C817B] [writing-mode:vertical-rl] mix-blend-difference pointer-events-none">
          Scroll to explore ↓
        </div>
        <div aria-hidden="true" className="absolute z-[14] left-0 bottom-0 w-full h-[3px] bg-[#1A0F0A]/10 pointer-events-none">
          <span ref={bar} className="block h-full w-0 bg-[#B8741A]" />
        </div>
      </div>
    </section>
  );
};
