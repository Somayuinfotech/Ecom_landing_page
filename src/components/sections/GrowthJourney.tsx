import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, type Variants } from "motion/react";
import {
  BarChart3,
  Camera,
  Check,
  CloudUpload,
  Eye,
  Globe2,
  MessageCircle,
  Search,
  Settings,
  ShoppingCart,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { IMAGES } from "../../assets/images";
import { useReducedMotion } from "../motion/useReducedMotion";

type Step = {
  title: string;
  text: string;
  visual: React.ReactNode;
};

const GoldSparkle = ({ className = "" }: { className?: string }) => (
  <Sparkles aria-hidden="true" className={`absolute h-4 w-4 text-[#D99A24] ${className}`} />
);

const StorefrontVisual = () => (
  <div className="relative mx-auto flex h-full w-[84%] items-center justify-center">
    <div className="relative w-[76%] overflow-hidden rounded-md border-[3px] border-[#11172F] bg-[#11172F] shadow-xl">
      <div className="flex h-3 items-center gap-1 bg-white px-2"><i className="h-1 w-1 rounded-full bg-[#D99A24]" /><i className="h-1 w-1 rounded-full bg-slate-200" /></div>
      <img src={IMAGES.multiDevice} alt="" className="aspect-[16/9] w-full object-cover" />
      <div className="mx-auto h-1.5 w-1/3 rounded-b bg-slate-400" />
    </div>
    <motion.div whileHover={{ y: -3, rotate: -1 }} className="absolute bottom-[9%] right-[2%] w-[25%] rounded-[9px] border-[3px] border-[#171A2D] bg-white p-1 shadow-xl">
      <img src={IMAGES.roseGoldChoker} alt="" className="aspect-[3/4] w-full rounded object-cover" />
    </motion.div>
  </div>
);

const UploadVisual = () => (
  <div className="relative flex h-full flex-col items-center justify-center gap-2">
    <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 2.6, repeat: Infinity }} className="rounded-2xl bg-white p-2 text-[#E99A11] shadow-lg ring-1 ring-[#E8D7B8]">
      <CloudUpload className="h-10 w-10 sm:h-12 sm:w-12" strokeWidth={1.7} />
    </motion.div>
    <div className="flex gap-2">
      {[IMAGES.ringOnStone, IMAGES.luxuryRingBox, IMAGES.roseGoldChoker].map((src, i) => (
        <motion.div key={src} initial={{ y: 8, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.12 }} className="relative h-10 w-12 rounded-lg bg-white p-1 shadow-md ring-1 ring-slate-100 sm:h-12 sm:w-14">
          <img src={src} alt="" className="h-full w-full rounded object-cover" />
          <span className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-[#07134B] text-white"><Check className="h-2.5 w-2.5" /></span>
        </motion.div>
      ))}
    </div>
  </div>
);

const ImageryVisual = () => (
  <div className="relative mx-auto h-full w-[78%]">
    <div className="absolute inset-x-0 bottom-[7%] top-[8%] overflow-hidden rounded-2xl bg-[#121212] shadow-xl">
      <img src={IMAGES.roseGoldChoker} alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/5" />
    </div>
    <motion.div animate={{ rotate: [0, -4, 0] }} transition={{ duration: 3.5, repeat: Infinity }} className="absolute bottom-[10%] right-[-5%] rounded-xl bg-[#171A22] p-2 text-white shadow-xl"><Camera className="h-8 w-8" /></motion.div>
    <GoldSparkle className="right-[2%] top-[3%]" />
  </div>
);

const SearchVisual = () => (
  <div className="flex h-full flex-col items-center justify-center gap-2 px-3">
    <div className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-md"><Globe2 className="h-8 w-8 text-[#2563EB]" /></div>
    <div className="flex w-full items-center gap-2 rounded-full bg-white px-3 py-2 text-[9px] text-slate-600 shadow-md ring-1 ring-slate-100"><Search className="h-3 w-3" /> diamond necklace</div>
    <div className="flex w-[88%] items-center gap-2 rounded-lg bg-white p-1.5 shadow-md">
      <img src={IMAGES.roseGoldChoker} alt="" className="h-8 w-8 rounded object-cover" />
      <div className="flex-1 space-y-1"><i className="block h-1.5 w-3/4 rounded bg-slate-200" /><i className="block h-1.5 w-1/2 rounded bg-slate-100" /><span className="text-[9px] text-[#E99A11]">★★★★★</span></div>
      <motion.span animate={{ y: [3, -3, 3] }} transition={{ duration: 2.4, repeat: Infinity }} className="text-lg font-bold text-emerald-500">↗</motion.span>
    </div>
  </div>
);

const ConnectVisual = () => (
  <div className="relative mx-auto h-full w-[78%]">
    <div className="absolute inset-y-[6%] left-1/2 w-[42%] -translate-x-1/2 rounded-[20px] border-[4px] border-[#151928] bg-white shadow-xl" />
    <span className="absolute left-[3%] top-[27%] rounded-lg bg-white px-2 py-1.5 text-[8px] font-medium text-slate-700 shadow-md">Enquiry about<br />this product</span>
    <motion.span animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute left-[40%] top-[34%] grid h-10 w-10 place-items-center rounded-full bg-[#22C55E] text-white shadow-lg"><MessageCircle className="h-6 w-6" fill="currentColor" /></motion.span>
    <span className="absolute bottom-[18%] right-[-3%] rounded-lg bg-[#16A34A] px-2 py-1.5 text-[8px] text-white shadow-md">We're here<br />to help! ✓</span>
  </div>
);

const IntegrationVisual = () => (
  <div className="relative mx-auto grid h-full w-[66%] grid-cols-2 place-content-center gap-1.5">
    {[Settings, ShoppingCart, MessageCircle, CloudUpload].map((Icon, i) => (
      <motion.div key={i} whileHover={{ scale: 1.08, rotate: i % 2 ? 3 : -3 }} className={`grid aspect-square place-items-center rounded-xl text-white shadow-lg ${i % 2 ? "bg-[#F0A21C]" : "bg-[#07134B]"}`}><Icon className="h-7 w-7" /></motion.div>
    ))}
    <motion.span animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute inset-[9%] rounded-full border border-dashed border-[#E5A32A]" />
  </div>
);

const AnalyticsVisual = () => (
  <div className="mx-auto flex h-[82%] w-[85%] flex-col rounded-xl border-[4px] border-[#161A29] bg-white p-2 shadow-xl">
    <div className="mb-1 flex items-center justify-between text-[7px] font-semibold text-slate-600"><span>Sales overview</span><span>Top categories</span></div>
    <div className="grid flex-1 grid-cols-[1.6fr_1fr] gap-2">
      <div className="relative rounded bg-slate-50 p-1"><svg viewBox="0 0 100 45" className="h-full w-full"><motion.path d="M2 38 L18 31 L35 33 L51 20 L67 24 L82 11 L98 5" fill="none" stroke="#E99A11" strokeWidth="3" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.4 }} /></svg></div>
      <div className="grid place-items-center rounded bg-slate-50"><BarChart3 className="h-9 w-9 text-[#E99A11]" /></div>
      <div className="flex items-end gap-1 rounded bg-slate-50 p-2">{[35, 55, 42, 75, 88].map((h, i) => <i key={i} className="flex-1 bg-[#E99A11]" style={{ height: `${h}%` }} />)}</div>
      <div className="grid place-items-center rounded bg-slate-50 text-sm font-bold text-emerald-500">+28%</div>
    </div>
  </div>
);

const TryOnVisual = () => (
  <div className="relative mx-auto h-full w-[86%] overflow-hidden rounded-2xl bg-[#F7E0BF]">
    <img src={IMAGES.bridalPortrait} alt="" className="h-full w-full object-cover object-[50%_24%]" />
    <motion.div whileHover={{ rotate: -4, scale: 1.04 }} className="absolute bottom-[7%] left-[7%] w-[32%] rounded-[12px] border-[4px] border-[#171A29] bg-white p-1 shadow-xl">
      <img src={IMAGES.bridalPortrait} alt="" className="aspect-[3/4] w-full rounded-md object-cover" />
      <div className="mt-1 flex justify-center gap-1"><Eye className="h-2.5 w-2.5" /><Smartphone className="h-2.5 w-2.5" /></div>
    </motion.div>
    <GoldSparkle className="right-[8%] top-[8%]" />
  </div>
);

const STEPS: Step[] = [
  { title: "Your own premium website", text: "Build a professional online store for your brand.", visual: <StorefrontVisual /> },
  { title: "Bulk product upload", text: "Manage thousands of products with less effort.", visual: <UploadVisual /> },
  { title: "Stunning product images", text: "Make every jewellery design stand out.", visual: <ImageryVisual /> },
  { title: "Get found on Google", text: "Improve visibility and product discoverability.", visual: <SearchVisual /> },
  { title: "Connect with customers", text: "Turn website visitors into valuable enquiries.", visual: <ConnectVisual /> },
  { title: "Smart business integrations", text: "Automate tasks and simplify operations.", visual: <IntegrationVisual /> },
  { title: "Business growth insights", text: "Make smarter decisions with useful analytics.", visual: <AnalyticsVisual /> },
  { title: "Virtual jewellery try-on", text: "Let customers virtually try before they enquire.", visual: <TryOnVisual /> },
];

const card: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: (i: number) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] } }),
};

const JourneyCard: React.FC<{
  step: Step;
  index: number;
  active: boolean;
  reduce: boolean;
  onActivate: () => void;
}> = ({ step, index, active, reduce, onActivate }) => {
  const ref = useRef<HTMLLIElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(35);
  const rotateX = useSpring(rawY, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawX, { stiffness: 220, damping: 24 });
  const glow = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(245,199,97,0.24), transparent 62%)`;

  const onMove = (event: React.PointerEvent<HTMLLIElement>) => {
    if (reduce) return;
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rawX.set((x - 0.5) * 5);
    rawY.set((0.5 - y) * 5);
    glowX.set(x * 100);
    glowY.set(y * 100);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.li
      ref={ref}
      custom={index}
      variants={card}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      onPointerEnter={onActivate}
      onFocusCapture={onActivate}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={`group relative min-h-0 overflow-hidden rounded-xl border bg-[#F8F3E9] [transform-style:preserve-3d] sm:rounded-2xl ${
          active
          ? "z-10 border-[#E7B44E] shadow-[0_18px_42px_-22px_rgba(231,180,78,0.75)]"
          : "border-[#E9DFC9] shadow-[0_12px_28px_-24px_rgba(52,35,13,0.65)]"
      }`}
    >
      <motion.div
        animate={reduce ? undefined : { scale: active ? 1.055 : 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 origin-center"
      >
        <div className="absolute inset-x-0 top-0 h-[76%] overflow-hidden bg-gradient-to-br from-[#FFFDF8] to-[#EEE4D4] p-2 sm:p-3">{step.visual}</div>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#FFF9EE] via-[#FFF9EE]/95 via-[27%] to-transparent to-[61%]" />
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glow }} />

      <div className="absolute left-3 top-3 z-20 flex items-center gap-2 sm:left-4 sm:top-4">
        <motion.span
          animate={reduce ? undefined : active ? { scale: [1, 1.12, 1], boxShadow: ["0 0 0 0 rgba(231,180,78,0)", "0 0 0 7px rgba(231,180,78,0.16)", "0 0 0 0 rgba(231,180,78,0)"] } : {}}
          transition={{ duration: 1.5, repeat: active ? Infinity : 0 }}
          className="grid h-7 w-7 place-items-center rounded-full bg-[#07134B] text-[10px] font-bold text-[#F5C761] ring-1 ring-[#F5C761]/70 sm:h-9 sm:w-9 sm:text-xs"
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>
        <span className={`hidden text-[8px] font-bold uppercase tracking-[0.2em] transition-opacity sm:block ${active ? "text-[#9A6411] opacity-100" : "opacity-0"}`}>Feature {index + 1}</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex h-[38%] flex-col justify-end px-3 pb-3 sm:px-5 sm:pb-4 [transform:translateZ(24px)]">
        <motion.span animate={{ width: active ? 50 : 24 }} className="mb-2 h-px bg-[#E7B44E]" />
        <h3 className="text-[10px] font-extrabold uppercase leading-[1.08] tracking-[0.01em] text-[#07134B] sm:text-sm lg:text-[clamp(12px,1vw,16px)]">{step.title}</h3>
        <p className="mt-1 line-clamp-2 text-[8px] leading-[1.3] text-[#5F6474] sm:text-[10px] lg:text-xs">{step.text}</p>
      </div>

      <motion.span
        aria-hidden="true"
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left bg-gradient-to-r from-[#D99A24] via-[#F8D886] to-[#D99A24]"
      />
    </motion.li>
  );
};

/** Responsive, accessible replacement for the former flat eight-step infographic. */
export const GrowthJourney: React.FC = () => {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % STEPS.length), 2200);
    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#080D1F] px-3 pb-3 pt-[76px] sm:px-5 sm:pb-5 sm:pt-[88px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(217,169,90,0.18),transparent_28%),radial-gradient(circle_at_82%_78%,rgba(40,60,130,0.2),transparent_32%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.22)_1px,transparent_1px)] [background-size:42px_42px]" />
      <header className="relative mb-2 flex shrink-0 items-end justify-between gap-4 px-1 sm:mb-3">
        <div><p className="text-[8px] font-bold uppercase tracking-[0.25em] text-[#E7B44E] sm:text-[10px]">More than just a website</p><h2 className="font-serif text-lg leading-tight text-white sm:text-2xl">Everything your jewellery business needs to <em className="font-normal text-[#F3D19C]">grow online.</em></h2></div>
        <p className="hidden max-w-sm text-right text-[10px] leading-relaxed text-white/45 lg:block">Eight powerful features, built for jewellery businesses and designed to work beautifully together.</p>
      </header>
      <div className="relative mb-2 h-px shrink-0 overflow-hidden bg-white/10">
        <motion.span animate={{ x: [`-20%`, `520%`] }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-[#F3D19C] to-transparent" />
      </div>
      <ol className="relative grid min-h-0 flex-1 grid-cols-2 grid-rows-4 gap-2 [perspective:1200px] sm:gap-3 lg:grid-cols-4 lg:grid-rows-2">
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible lg:block" viewBox="0 0 1000 500" preserveAspectRatio="none">
          <defs>
            <linearGradient id="feature-connection" x1="0" x2="1"><stop stopColor="#8F5B12" stopOpacity=".35" /><stop offset=".5" stopColor="#F3D19C" /><stop offset="1" stopColor="#8F5B12" stopOpacity=".35" /></linearGradient>
          </defs>
          <path d="M120 125 H880 Q930 125 930 175 V325 Q930 375 880 375 H120" fill="none" stroke="url(#feature-connection)" strokeWidth="2" strokeDasharray="4 7" />
          <motion.circle r="5" fill="#F3D19C" filter="drop-shadow(0 0 7px #E7B44E)" animate={{ offsetDistance: ["0%", "100%"] }} transition={{ duration: 9, repeat: Infinity, ease: "linear" }} style={{ offsetPath: `path("M120 125 H880 Q930 125 930 175 V325 Q930 375 880 375 H120")` }} />
        </svg>
        {Array.from({ length: 6 }, (_, i) => (
          <motion.span
            key={`connector-${i}`}
            aria-hidden="true"
            animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.28 }}
            className={`pointer-events-none absolute z-20 hidden h-9 w-9 items-center justify-center lg:flex ${
              i < 3 ? "top-1/4 -translate-y-1/2" : "top-3/4 -translate-y-1/2"
            }`}
            style={{ left: `${25 * ((i % 3) + 1)}%`, translate: "-50% -50%" }}
          >
            <span className="absolute left-[-10px] right-[-10px] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#C88A25] to-transparent" />
            <motion.span
              animate={reduce ? undefined : { rotate: [0, 90, 90, 180], scale: [1, 1.15, 1.15, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: i * 0.2, times: [0, 0.18, 0.82, 1] }}
              className="relative h-5 w-5"
            >
              <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#F3D19C] to-transparent" />
              <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-[#F3D19C] to-transparent" />
              <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#FFF0C5] bg-[#B8741A] shadow-[0_0_9px_2px_rgba(231,180,78,.75)]" />
            </motion.span>
          </motion.span>
        ))}
        {STEPS.map((step, i) => (
          <JourneyCard
            key={step.title}
            step={step}
            index={i}
            active={active === i}
            reduce={reduce}
            onActivate={() => setActive(i)}
          />
        ))}
      </ol>
    </div>
  );
};
