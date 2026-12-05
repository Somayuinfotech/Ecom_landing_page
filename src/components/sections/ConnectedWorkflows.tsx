import React, { useRef } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useReducedMotion } from "../motion/useReducedMotion";
import { ArrowRight, Check, CreditCard, Database, Gem, Mail, MessageCircle, Search, Webhook } from "lucide-react";
import { WORKFLOWS } from "../../data/home";
import { IMAGES } from "../../assets/images";
import { AccentHeading, Eyebrow } from "../motion/AccentHeading";

/** Each card's artwork is a small looping animation, sized in container units of its frame. */

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

const StorefrontArt: React.FC = () => {
  const shots = [IMAGES.roseGoldChoker, IMAGES.ringOnStone, IMAGES.luxuryRingBox];
  return (
    <div className="absolute inset-[10%_8%_12%_8%]">
      <div className="absolute inset-y-0 left-0 w-[78%] rounded-[3cqw] bg-white shadow-[0_4cqw_8cqw_-3cqw_rgba(60,40,20,0.35)] overflow-hidden">
        <div className="flex gap-[1.5cqw] px-[3cqw] py-[2.5cqw] border-b border-slate-100">
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <span key={c} className="w-[2.5cqw] h-[2.5cqw] rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="relative h-[55%]">
          {shots.map((src, i) => (
            <motion.img
              key={src}
              src={src}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              animate={{ opacity: [0, 1, 1, 0], scale: [1.15, 1, 1, 1.05] }}
              transition={{ duration: 7.5, times: [0, 0.1, 0.33, 0.43], repeat: Infinity, delay: i * 2.5 - 0.75 }}
            />
          ))}
          <span className="absolute left-[6%] bottom-[10%] font-serif text-[5cqw] text-white drop-shadow">New in</span>
        </div>
        <div className="grid grid-cols-3 gap-[2cqw] p-[3cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[6cqw] rounded-[1cqw] bg-[#F4ECE1]" />
          ))}
        </div>
      </div>
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={loop(4)}
        className="absolute right-0 bottom-[-6%] w-[30%] aspect-[9/18] rounded-[3cqw] bg-[#15161B] p-[1cqw] shadow-xl"
      >
        <div className="relative w-full h-full rounded-[2.2cqw] overflow-hidden bg-white">
          <img src={IMAGES.demoMobile} alt="" className="w-full" />
        </div>
      </motion.div>
    </div>
  );
};

const BulkArt: React.FC = () => (
  <div className="absolute inset-[12%_8%] rounded-[3cqw] bg-white shadow-[0_4cqw_8cqw_-3cqw_rgba(60,40,20,0.3)] p-[4cqw] flex flex-col gap-[2.4cqw]">
    <div className="flex items-center justify-between text-[4.2cqw] font-semibold text-slate-700">
      products.csv
      <span className="text-[3.4cqw] font-medium text-[#3B6FD8] bg-[#E8EEFB] rounded-full px-[2cqw]">Bulk</span>
    </div>
    {[0, 1, 2, 3].map((i) => (
      <motion.div
        key={i}
        className="flex items-center gap-[2cqw]"
        animate={{ opacity: [0.25, 1, 1, 0.25], x: [-8, 0, 0, 0] }}
        transition={{ duration: 4, times: [0, 0.12, 0.85, 1], repeat: Infinity, delay: i * 0.35 }}
      >
        <motion.span
          className="w-[5cqw] h-[5cqw] rounded-full bg-[#2EAA63] text-white flex items-center justify-center"
          animate={{ scale: [0, 0, 1.2, 1, 1, 0] }}
          transition={{ duration: 4, times: [0, 0.1, 0.18, 0.24, 0.9, 1], repeat: Infinity, delay: i * 0.35 }}
        >
          <Check className="w-[3cqw] h-[3cqw]" strokeWidth={3} />
        </motion.span>
        <span className="h-[2.6cqw] rounded-full bg-slate-200" style={{ width: `${70 - i * 9}%` }} />
      </motion.div>
    ))}
    <div className="mt-auto h-[3cqw] rounded-full bg-slate-100 overflow-hidden">
      <motion.span
        className="block h-full rounded-full bg-gradient-to-r from-[#3B6FD8] to-[#7FA3F0] origin-left"
        animate={{ scaleX: [0, 1, 1] }}
        transition={{ duration: 4, times: [0, 0.8, 1], repeat: Infinity }}
      />
    </div>
  </div>
);

const SeoArt: React.FC = () => (
  <div className="absolute inset-[12%_8%] flex flex-col gap-[3cqw]">
    <div className="flex items-center gap-[2cqw] rounded-full bg-white px-[4cqw] py-[3cqw] shadow-[0_3cqw_6cqw_-2cqw_rgba(60,40,20,0.3)] text-[3.8cqw] text-slate-600">
      <Search className="w-[4.5cqw] h-[4.5cqw] text-[#B8741A] shrink-0" />
      <span className="relative overflow-hidden whitespace-nowrap">
        <motion.span className="block" animate={{ clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)", "inset(0 0% 0 0)"] }} transition={{ duration: 4, times: [0, 0.4, 1], repeat: Infinity, ease: "linear" }}>
          bridal gold necklace
        </motion.span>
      </span>
      <motion.span className="w-[0.6cqw] h-[4.5cqw] bg-[#B8741A]" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }} />
    </div>
    <div className="relative flex-1">
      {[0, 1, 2].map((slot) => (
        <div key={slot} className="absolute inset-x-0 h-[26%] rounded-[2cqw] bg-white/70 border border-slate-100" style={{ top: `${slot * 34}%` }} />
      ))}
      {/* Your listing climbs from third to first */}
      <motion.div
        className="absolute inset-x-0 h-[26%] rounded-[2cqw] bg-white border border-[#E9C27F] shadow-[0_3cqw_6cqw_-2cqw_rgba(185,116,26,0.45)] flex items-center gap-[2cqw] px-[3cqw]"
        animate={{ top: ["68%", "68%", "0%", "0%"] }}
        transition={{ duration: 4, times: [0, 0.45, 0.7, 1], repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="w-[6cqw] h-[6cqw] rounded-[1.2cqw] bg-[#F6E7CC] flex items-center justify-center">
          <Gem className="w-[3.5cqw] h-[3.5cqw] text-[#B8741A]" />
        </span>
        <span className="flex-1 space-y-[1cqw]">
          <span className="block h-[2cqw] w-3/4 rounded-full bg-[#E9C27F]" />
          <span className="block h-[1.6cqw] w-1/2 rounded-full bg-slate-200" />
        </span>
      </motion.div>
    </div>
  </div>
);

const ImageryArt: React.FC = () => (
  <div className="absolute inset-[10%_10%] rounded-[3cqw] overflow-hidden shadow-[0_4cqw_8cqw_-3cqw_rgba(60,40,20,0.35)]">
    <img src={IMAGES.roseGoldChoker} alt="" className="absolute inset-0 w-full h-full object-cover" />
    {/* "Before": a dull, cluttered take wiped away by the studio pass */}
    <motion.div
      className="absolute inset-0"
      animate={{ clipPath: ["inset(0 0% 0 0)", "inset(0 0% 0 0)", "inset(0 0 0 100%)", "inset(0 0 0 100%)"] }}
      transition={{ duration: 5, times: [0, 0.3, 0.7, 1], repeat: Infinity, ease: "easeInOut" }}
    >
      <img src={IMAGES.roseGoldChoker} alt="" className="absolute inset-0 w-full h-full object-cover grayscale-[0.6] brightness-75 contrast-75 blur-[1px]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(80,60,40,0.18)_0_6px,transparent_6px_14px)]" />
    </motion.div>
    <motion.span
      className="absolute inset-y-0 w-[1.2cqw] bg-white shadow-[0_0_6cqw_2cqw_rgba(255,236,200,0.9)]"
      animate={{ left: ["0%", "0%", "100%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 5, times: [0, 0.3, 0.7, 0.75], repeat: Infinity, ease: "easeInOut" }}
    />
    {[18, 62, 80].map((x, i) => (
      <motion.span
        key={x}
        className="absolute text-white text-[6cqw] leading-none drop-shadow"
        style={{ left: `${x}%`, top: `${20 + i * 22}%` }}
        animate={{ scale: [0, 1.2, 0], rotate: [0, 90] }}
        transition={{ duration: 5, times: [0.7, 0.8, 0.95], repeat: Infinity, delay: i * 0.15 }}
      >
        ✦
      </motion.span>
    ))}
  </div>
);

const IntegrationsArt: React.FC = () => {
  const nodes = [
    { Icon: MessageCircle, bg: "#25D366" },
    { Icon: Mail, bg: "#3B6FD8" },
    { Icon: CreditCard, bg: "#F26B3A" },
    { Icon: Database, bg: "#8B5CF6" },
    { Icon: Webhook, bg: "#E14F8A" },
  ];
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {[0, 1].map((i) => (
        <motion.span
          key={i}
          className="absolute w-[26cqw] h-[26cqw] rounded-full border border-[#D9A95A]"
          animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 1.5, ease: "easeOut" }}
        />
      ))}
      <span className="absolute w-[54cqw] h-[54cqw] rounded-full border border-dashed border-[#D9C3A0]" />
      <motion.div className="absolute w-[54cqw] h-[54cqw]" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>
        {nodes.map(({ Icon, bg }, i) => {
          const a = (i / nodes.length) * Math.PI * 2;
          return (
            <motion.span
              key={i}
              className="absolute w-[13cqw] h-[13cqw] -ml-[6.5cqw] -mt-[6.5cqw] rounded-full text-white flex items-center justify-center shadow-lg"
              style={{ left: `${50 + Math.cos(a) * 50}%`, top: `${50 + Math.sin(a) * 50}%`, background: bg }}
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            >
              <Icon className="w-[6.5cqw] h-[6.5cqw]" />
            </motion.span>
          );
        })}
      </motion.div>
      <span className="relative w-[22cqw] h-[22cqw] rounded-[6cqw] bg-gradient-to-br from-[#1C1A17] to-[#3A2D1C] text-[#F0C878] flex items-center justify-center shadow-[0_4cqw_8cqw_-2cqw_rgba(60,40,20,0.6)]">
        <Gem className="w-[10cqw] h-[10cqw]" />
      </span>
    </div>
  );
};

const AnalyticsArt: React.FC = () => {
  const bars = [0.35, 0.55, 0.45, 0.7, 0.6, 0.9];
  return (
    <div className="absolute inset-[12%_8%] rounded-[3cqw] bg-white shadow-[0_4cqw_8cqw_-3cqw_rgba(60,40,20,0.3)] p-[4cqw] flex flex-col">
      <div className="flex items-center justify-between">
        <span className="text-[3.8cqw] font-semibold text-slate-700">Enquiries</span>
        <span className="flex gap-[1cqw]">
          <span className="w-[6cqw] h-[2cqw] rounded-full bg-[#3B6FD8]" />
          <span className="w-[4cqw] h-[2cqw] rounded-full bg-[#E9C27F]" />
        </span>
      </div>
      <div className="relative flex-1 flex items-end gap-[2.5cqw] mt-[3cqw]">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-t-[1.2cqw] bg-gradient-to-t from-[#3B6FD8] to-[#8DB0F5] origin-bottom"
            style={{ height: `${h * 100}%` }}
            animate={{ scaleY: [0.15, 1, 1, 0.15] }}
            transition={{ duration: 4.5, times: [0, 0.3, 0.85, 1], repeat: Infinity, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible">
          <motion.path
            d="M2 50 L20 38 L38 42 L56 24 L74 30 L98 6"
            fill="none"
            stroke="#D9A95A"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            animate={{ pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 4.5, times: [0.1, 0.45, 0.85, 1], repeat: Infinity }}
          />
        </svg>
      </div>
    </div>
  );
};

const ART = [StorefrontArt, BulkArt, SeoArt, ImageryArt, IntegrationsArt, AnalyticsArt];

/** The looping capability artworks, for reuse elsewhere (e.g. the Platform page). Parent needs container-type: inline-size. */
export const CAPABILITY_ART = {
  storefront: StorefrontArt,
  bulk: BulkArt,
  seo: SeoArt,
  imagery: ImageryArt,
  integrations: IntegrationsArt,
  analytics: AnalyticsArt,
};

const card: Variants = {
  hidden: { opacity: 0, y: 80, rotateY: -35, rotateX: 20 },
  show: { opacity: 1, y: 0, rotateY: 0, rotateX: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const FeatureCard: React.FC<{ item: (typeof WORKFLOWS.items)[number]; Art: React.FC; index: number }> = ({ item, Art, index }) => {
  const { Icon, label, tagline, title, text, anchor } = item;
  return (
    <motion.div variants={card} className="h-full">
      <Link
        to={`/platform#${anchor}`}
        className="group relative flex h-full flex-col rounded-[1.75rem] bg-white/90 border border-[#EFE4D4] p-3 shadow-[0_18px_50px_-30px_rgba(60,40,20,0.45)] hover:shadow-[0_40px_80px_-36px_rgba(120,80,30,0.55)] hover:border-[#E3CBA6] hover:scale-[1.03] [will-change:scale] [backface-visibility:hidden] transition-[scale,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden motion-reduce:hover:scale-100"
      >
        <div className="relative aspect-[4/3] rounded-[1.25rem] bg-gradient-to-br from-[#FBF4EA] via-[#F7EBDA] to-[#F0E0C8] [container-type:inline-size] overflow-hidden">
          <Art />
          <span className="absolute left-4 top-4 font-serif text-[13px] font-medium text-[#B8741A]/80 tracking-wider">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="relative flex flex-1 flex-col px-4 pt-6 pb-4 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#F6EBDA] text-[#B8741A] flex items-center justify-center shrink-0 transition-colors duration-500 group-hover:bg-[#B8741A] group-hover:text-white">
              <Icon className="w-5 h-5" />
            </span>
            <h3 className="font-serif text-[1.4rem] font-medium text-slate-900 leading-tight">
              <span className="sr-only">{title}: </span>
              {label}
            </h3>
          </div>
          <p className="text-[15px] font-medium text-slate-700 mt-4">{tagline}</p>
          <p className="text-[14px] text-slate-500 leading-relaxed mt-2">{text}</p>
          <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#B8741A]">
            Learn more <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
        <span className="absolute -inset-y-10 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-[450%] transition-transform duration-1000 pointer-events-none" />
      </Link>
    </motion.div>
  );
};

export const ConnectedWorkflows: React.FC = () => {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ["start 85%", "end 50%"] });
  const thread = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="platform" className="relative overflow-hidden bg-[#FBF7F1] pt-16 pb-24 sm:pt-24 sm:pb-44">
      <div aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 top-0 w-[900px] h-[400px] rounded-full bg-[#F6E4C8]/60 blur-[120px]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow>{WORKFLOWS.eyebrow}</Eyebrow>
        <AccentHeading text={WORKFLOWS.title} accent="bring the journey together." breakBeforeAccent className="text-3xl sm:text-[2.4rem] mt-4 max-w-3xl" />

        <div ref={gridRef} className="relative mt-14">
          {/* Gold thread that draws through each row of cards as you scroll */}
          {["top-[22%]", "top-[72%]"].map((pos) => (
            <svg key={pos} aria-hidden="true" viewBox="0 0 1200 100" preserveAspectRatio="none" className={`hidden lg:block absolute left-0 right-0 ${pos} w-full h-24 -z-0`}>
              <motion.path
                d="M0 50 C 100 0, 200 100, 300 50 S 500 0, 600 50 S 800 100, 900 50 S 1100 0, 1200 50"
                fill="none"
                stroke="#D9A95A"
                strokeWidth="2"
                style={{ pathLength: reduce ? 1 : thread }}
              />
            </svg>
          ))}

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ staggerChildren: 0.1 }}
            className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 [perspective:1400px]"
          >
            {WORKFLOWS.items.map((item, i) => (
              <FeatureCard key={item.anchor} item={item} Art={ART[i]} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
