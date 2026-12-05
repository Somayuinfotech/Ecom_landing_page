import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  MotionValue,
} from "motion/react";
import { ChevronDown } from "lucide-react";
import { Badge } from "../ui/Badge";
import { LinkButton } from "../ui/LinkButton";
import { HERO, HERO_BEATS, HERO_FINALE } from "../../data/home";
import { SITE } from "../../seo/site";

/**
 * Homepage hero: a pinned, full-screen film that scrubs frame by frame as the visitor scrolls,
 * with text beats fading in and out on top.
 *
 * Frames live in public/hero-frames/{1920,1280}/001.webp … (16:9, numbered from 001).
 */
const FRAME_COUNT = 80;
/** Dark frosted-glass panel behind each text block, so it reads on every frame without washing out the film. */
const PANEL =
  "max-w-xl rounded-3xl bg-[#0F172A]/55 backdrop-blur-md ring-1 ring-white/15 p-6 sm:p-9 shadow-[0_30px_80px_-24px_rgba(15,23,42,0.55)]";
const frameUrl = (width: 1920 | 1280, i: number) =>
  `/hero-frames/${width}/${String(i + 1).padStart(3, "0")}.webp`;

/** Draws an image onto the canvas like CSS object-fit: cover. */
const drawCover = (canvas: HTMLCanvasElement, img: HTMLImageElement) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width: cw, height: ch } = canvas;
  const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
};

/** 4-point Diamond Star Glint SVG for jewellery sparkle effects. */
const DiamondGlint: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg
    viewBox="0 0 40 40"
    style={{ width: size, height: size }}
    className="drop-shadow-[0_0_15px_rgba(255,255,255,0.95)]"
    aria-hidden="true"
  >
    {/* Primary 4-point rays */}
    <path
      d="M20 0 C20 12, 12 20, 0 20 C12 20, 20 28, 20 40 C20 28, 28 20, 40 20 C28 20, 20 12, 20 0 Z"
      fill="url(#glintGradient)"
    />
    {/* Secondary 45-deg cross rays */}
    <path
      d="M20 6 C20 15, 15 20, 6 20 C15 20, 20 25, 20 34 C20 25, 25 20, 34 20 C25 20, 20 15, 20 6 Z"
      fill="#FFFFFF"
      transform="rotate(45 20 20)"
      opacity="0.8"
    />
    <circle cx="20" cy="20" r="2.5" fill="#FFFFFF" />
    <defs>
      <linearGradient id="glintGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#FFF4D4" />
        <stop offset="100%" stopColor="#FFFFFF" />
      </linearGradient>
    </defs>
  </svg>
);

/** Fade a block in around `at` and out again; `hold` is how long it stays fully visible. */
const useBeat = (
  progress: MotionValue<number>,
  at: number,
  reduce: boolean,
  hold = 0.08,
  fade = 0.07
) => {
  const opacity = useTransform(
    progress,
    [at - hold / 2 - fade, at - hold / 2, at + hold / 2, at + hold / 2 + fade],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    progress,
    [at - hold / 2 - fade, at, at + hold / 2 + fade],
    reduce ? [0, 0, 0] : [40, 0, -40]
  );
  const visibility = useTransform(opacity, (o) => (o < 0.02 ? "hidden" : "visible"));
  return { opacity, y, visibility };
};

const Beat: React.FC<{
  progress: MotionValue<number>;
  beat: (typeof HERO_BEATS)[number];
  reduce: boolean;
}> = ({ progress, beat, reduce }) => {
  const style = useBeat(progress, beat.at, reduce);
  return (
    <motion.div
      style={style}
      className="absolute inset-x-0 bottom-[14%] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
    >
      <div className="px-5 sm:px-8 lg:px-12">
        <div className={PANEL}>
          <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#E8B86D]">
            {beat.eyebrow}
          </span>
          <h2 className="font-serif text-[2rem] sm:text-5xl font-medium text-white tracking-tight leading-[1.12] mt-3">
            {beat.title}
          </h2>
          <p className="text-[15px] sm:text-[17px] text-white/85 leading-relaxed mt-4 max-w-md">
            {beat.text}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export const ScrollHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentRef = useRef(0);
  const reduce = !!useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useMotionValue(0);

  // Draws the requested frame, or the nearest earlier one that has loaded.
  const render = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    for (let i = index; i >= 0; i--) {
      const img = framesRef.current[i];
      if (img?.complete && img.naturalWidth) {
        drawCover(canvas, img);
        return;
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = window.innerWidth < 768 ? 1280 : 1920;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      render(currentRef.current);
    };

    const frames = Array.from({ length: FRAME_COUNT }, () => new Image());
    framesRef.current = frames;
    frames.forEach((img, i) => {
      img.decoding = "async";
      img.onload = () => {
        if (i <= currentRef.current) render(currentRef.current);
      };
    });
    frames[0].src = frameUrl(width, 0);
    const rest = () => frames.slice(1).forEach((img, i) => (img.src = frameUrl(width, i + 1)));
    if (document.readyState === "complete") rest();
    else window.addEventListener("load", rest, { once: true });

    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("load", rest);
    };
  }, []);

  useEffect(() => progress.set(scrollYProgress.get()), [progress, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    progress.set(p);
    const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(p * (FRAME_COUNT - 1))));
    if (index === currentRef.current) return;
    currentRef.current = index;
    requestAnimationFrame(() => render(index));
  });

  const introOpacity = useTransform(progress, [0, 0.12, 0.2], [1, 1, 0]);
  const introY = useTransform(progress, [0, 0.2], reduce ? [0, 0] : [0, -60]);
  const introVisibility = useTransform(introOpacity, (o) => (o < 0.02 ? "hidden" : "visible"));
  const hintOpacity = useTransform(progress, [0, 0.05], [1, 0]);
  const finaleOpacity = useTransform(progress, [0.9, 0.97], [0, 1]);
  const finaleY = useTransform(progress, [0.9, 0.97], reduce ? [0, 0] : [40, 0]);
  const finaleVisibility = useTransform(finaleOpacity, (o) => (o < 0.02 ? "hidden" : "visible"));

  return (
    <section ref={sectionRef} id="home" aria-label="Introduction" className="relative h-[420vh] bg-[#F3EAE0]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Background Film & Canvas with cinematic zoom-in entrance */}
        <motion.div
          initial={{ scale: 1.1, filter: "blur(4px)" }}
          animate={{ scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <picture>
            <source media="(max-width: 767px)" srcSet={frameUrl(1280, 0)} />
            <img
              src={frameUrl(1920, 0)}
              width={1920}
              height={1080}
              alt=""
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </picture>
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />
        </motion.div>

        {/* Ambient Diamond Sparkles on Necklace */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 hidden sm:block">
          {/* Glint 1: Main Center Solitaire Pendant */}
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -30 }}
            animate={{
              scale: [0, 1.4, 0.8, 0],
              opacity: [0, 1, 0.7, 0],
              rotate: [-30, 15, 45, 60],
            }}
            transition={{ delay: 0.8, duration: 1.4, ease: "easeInOut" }}
            className="absolute top-[68%] left-[64%] -translate-x-1/2 -translate-y-1/2"
          >
            <DiamondGlint size={48} />
          </motion.div>

          {/* Glint 2: Right necklace collar */}
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: 0 }}
            animate={{
              scale: [0, 1.25, 0],
              opacity: [0, 1, 0],
              rotate: [0, 45, 90],
            }}
            transition={{ delay: 1.2, duration: 1.2, ease: "easeInOut" }}
            className="absolute top-[28%] left-[82%] -translate-x-1/2 -translate-y-1/2"
          >
            <DiamondGlint size={38} />
          </motion.div>

          {/* Glint 3: Left necklace collar */}
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: 15 }}
            animate={{
              scale: [0, 1.3, 0],
              opacity: [0, 1, 0],
              rotate: [15, 60, 105],
            }}
            transition={{ delay: 1.5, duration: 1.3, ease: "easeInOut" }}
            className="absolute top-[32%] left-[46%] -translate-x-1/2 -translate-y-1/2"
          >
            <DiamondGlint size={42} />
          </motion.div>

          {/* Floating Gold Sparkle Dust particles */}
          {[
            { top: "20%", left: "15%", delay: 0.3, size: 4 },
            { top: "60%", left: "10%", delay: 0.6, size: 5 },
            { top: "25%", left: "70%", delay: 0.5, size: 3 },
            { top: "75%", left: "80%", delay: 0.8, size: 4 },
            { top: "45%", left: "90%", delay: 0.4, size: 5 },
          ].map((dot, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0, y: 15 }}
              animate={{ opacity: [0, 0.9, 0.4, 0.9], scale: [0, 1.2, 0.9, 1.1], y: [15, 0, -10, 0] }}
              transition={{ duration: 2.2, delay: dot.delay, ease: "easeOut" }}
              style={{ top: dot.top, left: dot.left, width: dot.size, height: dot.size }}
              className="absolute rounded-full bg-[#FFE5B4] shadow-[0_0_10px_#F0C46E]"
            />
          ))}
        </div>

        {/* Opening block: the page's H1 and primary actions, with crazy entrance animation on load */}
        <motion.div
          style={{ opacity: introOpacity, y: introY, visibility: introVisibility }}
          className="absolute inset-x-0 bottom-[10%] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 pt-20 z-20"
        >
          <div className="px-5 sm:px-8 lg:px-12">
            <motion.div
              initial={{ opacity: 0, x: -70, scale: 0.94, filter: "blur(12px)" }}
              animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`relative overflow-hidden ${PANEL} space-y-6`}
            >
              {/* Moving Light Shimmer Beam across the Glass Panel */}
              <motion.div
                initial={{ x: "-120%", opacity: 0 }}
                animate={{ x: "220%", opacity: [0, 0.6, 0] }}
                transition={{ duration: 1.8, delay: 0.6, ease: "easeInOut" }}
                className="pointer-events-none absolute -inset-y-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Badge variant="hero">{HERO.eyebrow}</Badge>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium text-white tracking-tight leading-[1.1]"
              >
                Your Jewellery Business Deserves{" "}
                <span className="relative inline-block">
                  <em className="italic bg-clip-text text-transparent bg-gradient-to-r from-[#FCE5B8] via-[#F3D19C] to-[#E2B25C] drop-shadow-[0_2px_15px_rgba(243,209,156,0.35)]">
                    More Than Just a Website.
                  </em>
                </span>
              </motion.h1>

              {/* Lead Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-white/85 text-[15px] sm:text-[17px] leading-relaxed max-w-lg"
              >
                {HERO.lead}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <LinkButton
                  to={SITE.demoUrl}
                  external
                  variant="light"
                  className="px-7 text-sm shadow-[0_4px_20px_rgba(255,255,255,0.2)]"
                >
                  {HERO.primaryCta}
                </LinkButton>
                <LinkButton
                  to="#solutions"
                  variant="outline"
                  className="px-7 text-sm border-white/40 bg-white/10 text-white hover:bg-white/20 hover:border-white/60 backdrop-blur-sm"
                >
                  {HERO.secondaryCta}
                </LinkButton>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {HERO_BEATS.map((beat) => (
          <Beat key={beat.title} progress={progress} beat={beat} reduce={reduce} />
        ))}

        {/* Finale: stays on the last frame. */}
        <motion.div
          style={{ opacity: finaleOpacity, y: finaleY, visibility: finaleVisibility }}
          className="absolute inset-x-0 bottom-[14%] sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
        >
          <div className="px-5 sm:px-8 lg:px-12">
            <div className={PANEL}>
              <h2 className="font-serif text-[2rem] sm:text-5xl font-medium text-white tracking-tight leading-[1.12]">
                {HERO_FINALE.title}
              </h2>
              <div className="flex flex-wrap items-center gap-4 mt-7">
                <LinkButton to={SITE.demoUrl} external variant="light" className="px-7 text-sm">
                  {HERO_FINALE.cta}
                </LinkButton>
                <LinkButton
                  to="/book-a-demo"
                  variant="outline"
                  className="px-7 text-sm border-white/40 bg-white/10 text-white hover:bg-white/20 hover:border-white/60"
                >
                  {HERO_FINALE.secondary}
                </LinkButton>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll hint and progress line */}
        <motion.div
          style={{ opacity: hintOpacity }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-600 pointer-events-none z-20"
        >
          Scroll to explore
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </motion.div>
        <motion.div
          style={{ scaleX: progress }}
          className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-[#B8741A] z-20"
        />
      </div>
    </section>
  );
};
