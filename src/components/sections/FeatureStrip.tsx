import React, { lazy, useRef } from "react";
import { Link } from "react-router";
import { motion, useMotionTemplate, useMotionValue, type Variants } from "motion/react";
import { useReducedMotion } from "../motion/useReducedMotion";
import { ArrowRight } from "lucide-react";
import { FEATURE_STRIP } from "../../data/home";
import { SceneMount } from "../three/SceneMount";

const GoldDustScene = lazy(() => import("../three/GoldDustScene"));

type IconKey = (typeof FEATURE_STRIP)[number]["key"];

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ease = [0.22, 1, 0.36, 1] as const;

/** Each icon idles with a small loop and plays a bigger move when its item is hovered. */
const StorefrontIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-full h-full overflow-visible">
    <path d="M7 15 L10 7 H30 L33 15" {...stroke} />
    <motion.path
      d="M7 15 q 3.25 5 6.5 0 q 3.25 5 6.5 0 q 3.25 5 6.5 0 q 3.25 5 6.5 0"
      {...stroke}
      style={{ originY: "15px" }}
      variants={{ idle: { scaleY: [1, 1.15, 1], transition: { duration: 3, repeat: Infinity } }, hover: { scaleY: [1, 1.5, 0.9, 1.2], transition: { duration: 0.8 } } }}
    />
    <path d="M9 19 V33 H31 V19" {...stroke} />
    <motion.rect x="17" y="24" width="6" height="9" rx="0.5" {...stroke} style={{ originX: "17px" }} variants={{ idle: { scaleX: 1 }, hover: { scaleX: 0.35, transition: { duration: 0.5, ease } } }} />
    <motion.path
      d="M33 4 l1 2.2 2.2 1 -2.2 1 -1 2.2 -1 -2.2 -2.2 -1 2.2 -1z"
      fill="currentColor"
      variants={{ idle: { opacity: [0, 1, 0], scale: [0.4, 1, 0.4], transition: { duration: 2.4, repeat: Infinity, delay: 0.5 } }, hover: { opacity: 1, scale: 1.3, rotate: 90 } }}
    />
  </svg>
);

const BulkIcon: React.FC = () => {
  const layer = (i: number): Variants => ({
    idle: { y: [0, (i - 1) * 1.5, 0], transition: { duration: 2.8, repeat: Infinity, delay: i * 0.15 } },
    hover: { y: (i - 1) * 5, transition: { type: "spring", stiffness: 300, damping: 12 } },
  });
  return (
    <svg viewBox="0 0 40 40" className="w-full h-full overflow-visible">
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d={`M20 ${10 + i * 7} L33 ${16 + i * 7} L20 ${22 + i * 7} L7 ${16 + i * 7} Z`} {...stroke} fill={i === 0 ? "currentColor" : "none"} fillOpacity={0.18} variants={layer(i)} />
      ))}
    </svg>
  );
};

const SeoIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-full h-full overflow-visible">
    <motion.g
      variants={{
        idle: { x: 0, y: 0 },
        hover: { x: [0, 3, 0, -3, 0], y: [0, -2, -4, -2, 0], transition: { duration: 1.2, repeat: Infinity, ease: "linear" } },
      }}
    >
      <circle cx="17" cy="17" r="9" {...stroke} />
      <path d="M24 24 L32 32" {...stroke} strokeWidth={2.4} />
      <motion.path
        d="M12 20 L15.5 16.5 L18 18.5 L22 13.5"
        {...stroke}
        variants={{ idle: { pathLength: [0, 1, 1], transition: { duration: 2.6, repeat: Infinity, times: [0, 0.5, 1] } }, hover: { pathLength: 1 } }}
      />
    </motion.g>
    <motion.circle cx="31" cy="8" r="1.6" fill="currentColor" variants={{ idle: { opacity: [0.2, 1, 0.2], transition: { duration: 1.8, repeat: Infinity } }, hover: { scale: 1.8 } }} />
  </svg>
);

const ImageryIcon: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-full h-full overflow-visible">
    <rect x="6" y="9" width="28" height="22" rx="3" {...stroke} />
    <path d="M6 27 L14 19 L20 24 L25 20 L34 27" {...stroke} />
    <motion.path
      d="M27 12.5 l2.5 2 -2.5 3.5 -2.5 -3.5z"
      {...stroke}
      fill="currentColor"
      fillOpacity={0.3}
      variants={{ idle: { rotate: [0, 10, 0], transition: { duration: 3, repeat: Infinity } }, hover: { rotate: 360, scale: 1.3, transition: { duration: 0.7, ease } } }}
    />
    <motion.rect
      x="6"
      y="9"
      width="28"
      height="22"
      rx="3"
      fill="#FFF4DC"
      variants={{ idle: { opacity: 0 }, hover: { opacity: [0, 0.8, 0], transition: { duration: 0.45 } } }}
    />
  </svg>
);

const ICONS: Record<IconKey, React.FC> = { storefront: StorefrontIcon, bulk: BulkIcon, seo: SeoIcon, imagery: ImageryIcon };

const item: Variants = {
  hidden: { opacity: 0, y: 30, rotateX: -40, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

/** Dark band of headline capabilities directly under the hero. */
export const FeatureStrip: React.FC = () => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(217,169,90,0.16), transparent 70%)`;

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => mx.set(-500)}
      aria-label="Platform highlights"
      className="relative overflow-hidden bg-[#111216] text-white"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#17140F] via-[#101116] to-[#17140F]" />
      <SceneMount className="absolute inset-0 opacity-70 pointer-events-none">
        {(active) => <GoldDustScene active={active && !reduce} className="!absolute inset-0" />}
      </SceneMount>
      <motion.div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: spotlight }} />

      {/* Gold hairlines with a travelling highlight */}
      {["top-0", "bottom-0"].map((pos, i) => (
        <div key={pos} className={`absolute ${pos} inset-x-0 h-px bg-[#D9A95A]/20 overflow-hidden`}>
          <motion.div
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F2CF83] to-transparent"
            animate={reduce ? undefined : { x: i ? ["300%", "-100%"] : ["-100%", "300%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      ))}

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        transition={{ staggerChildren: 0.12 }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 [perspective:900px]"
      >
        {FEATURE_STRIP.map((f, i) => {
          const Icon = ICONS[f.key];
          return (
            <motion.li key={f.key} variants={item} className={i > 0 ? "lg:border-l border-white/[0.07]" : ""}>
              <motion.div initial="idle" animate="idle" whileHover="hover" className="h-full">
                <Link to={`/platform#${f.anchor}`} className="group relative flex items-center gap-4 px-2 sm:px-6 py-6 sm:py-8 h-full">
                  <span className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl text-[#E3BC74] flex items-center justify-center p-2.5 bg-gradient-to-br from-[#2A2218] to-[#15130F] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_-10px_rgba(217,169,90,0.4)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
                    {/* Border that draws itself in, then glows on hover */}
                    <svg aria-hidden="true" className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 56 56" preserveAspectRatio="none">
                      <motion.rect
                        x="0.75"
                        y="0.75"
                        width="54.5"
                        height="54.5"
                        rx="15"
                        fill="none"
                        stroke="#D9A95A"
                        strokeOpacity="0.55"
                        strokeWidth="1.2"
                        vectorEffect="non-scaling-stroke"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, delay: 0.3 + i * 0.15, ease: "easeInOut" }}
                      />
                    </svg>
                    <span className="absolute inset-0 rounded-2xl bg-[#D9A95A]/0 blur-md transition-colors duration-500 group-hover:bg-[#D9A95A]/25" />
                    <span className="relative w-full h-full">
                      <Icon />
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] sm:text-[15px] font-semibold tracking-wide">{f.title}</span>
                    <span className="block text-[11px] sm:text-[12px] text-white/55 mt-0.5">{f.text}</span>
                    <span className="mt-2 hidden sm:flex items-center gap-1 text-[11px] font-medium text-[#E3BC74] opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                      Learn more <ArrowRight className="w-3 h-3" />
                    </span>
                  </span>
                  <span className="absolute left-6 right-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#E3BC74] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </motion.div>
            </motion.li>
          );
        })}
      </motion.ul>
    </section>
  );
};
