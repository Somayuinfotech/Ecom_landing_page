import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "../motion/useReducedMotion";
import { Check, MessageCircle, FileSpreadsheet, Folder } from "lucide-react";
import { CHALLENGE } from "../../data/home";
import { IMAGES } from "../../assets/images";
import { AccentHeading, Eyebrow } from "../motion/AccentHeading";
import { Reveal } from "../motion/Reveal";
import { Tilt } from "../motion/Tilt";

/**
 * "The challenge": scattered product data drifting on the left of a stage, streaming along a
 * gold path into a laptop on the right whose dashboard assembles itself.
 * The stage is sized in container units (cqw) so it scales as one picture.
 */

type Scatter = { x: number; y: number; r: number; z: number };

/** Where each chaos card sits (in % of the stage), and how far it flies out before scrolling settles it. */
const CHAOS: { key: string; at: Scatter; out: Scatter; node: React.ReactNode }[] = [
  {
    key: "ring",
    at: { x: 6, y: 18, r: -12, z: 30 },
    out: { x: -6, y: -4, r: -28, z: 0 },
    node: <Polaroid src={IMAGES.ringOnStone} />,
  },
  {
    key: "sheet",
    at: { x: 20, y: 6, r: 4, z: 10 },
    out: { x: 22, y: -14, r: 18, z: 0 },
    node: <Spreadsheet />,
  },
  {
    key: "choker",
    at: { x: 25, y: 38, r: 9, z: 40 },
    out: { x: 34, y: 52, r: 26, z: 0 },
    node: <Polaroid src={IMAGES.roseGoldChoker} />,
  },
  {
    key: "chat",
    at: { x: 2, y: 52, r: -5, z: 50 },
    out: { x: -10, y: 70, r: -18, z: 0 },
    node: <Chat />,
  },
  {
    key: "price",
    at: { x: 30, y: 62, r: -9, z: 60 },
    out: { x: 40, y: 80, r: -30, z: 0 },
    node: <PriceTag />,
  },
  {
    key: "box",
    at: { x: 13, y: 30, r: 15, z: 20 },
    out: { x: 4, y: 26, r: 40, z: 0 },
    node: <Polaroid src={IMAGES.luxuryRingBox} small />,
  },
  {
    key: "folder",
    at: { x: 33, y: 16, r: -6, z: 5 },
    out: { x: 44, y: 2, r: -24, z: 0 },
    node: <FileChip />,
  },
];

function Polaroid({ src, small }: { src: string; small?: boolean }) {
  return (
    <div className={`bg-white p-[0.6cqw] pb-[1.6cqw] rounded-[0.4cqw] shadow-[0_1cqw_2.5cqw_-0.6cqw_rgba(60,40,20,0.35)] ${small ? "w-[9cqw]" : "w-[11cqw]"}`}>
      <img src={src} alt="" className="w-full aspect-square object-cover rounded-[0.2cqw]" draggable={false} />
    </div>
  );
}

function Spreadsheet() {
  return (
    <div className="w-[15cqw] bg-white rounded-[0.6cqw] shadow-[0_1cqw_2.5cqw_-0.6cqw_rgba(60,40,20,0.3)] overflow-hidden">
      <div className="flex items-center gap-[0.5cqw] bg-[#1E7A46] px-[0.8cqw] py-[0.5cqw] text-white text-[1cqw] font-medium">
        <FileSpreadsheet className="w-[1.2cqw] h-[1.2cqw]" /> stock_final_v7.xlsx
      </div>
      <div className="grid grid-cols-4 text-[0.75cqw] text-slate-500">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} className={`border-r border-b border-slate-100 px-[0.4cqw] py-[0.25cqw] truncate ${i < 4 ? "bg-slate-50 font-semibold text-slate-700" : ""}`}>
            {["SKU", "Metal", "Wt (g)", "Price"][i] ?? ["AR-1", "22K", "4.2", "?", "AR-2", "18K", "—", "₹ ?"][i % 8]}
          </span>
        ))}
      </div>
    </div>
  );
}

function Chat() {
  return (
    <div className="w-[14cqw] bg-white rounded-[0.8cqw] p-[0.8cqw] shadow-[0_1cqw_2.5cqw_-0.6cqw_rgba(60,40,20,0.3)] space-y-[0.5cqw]">
      <div className="flex items-center gap-[0.5cqw] text-[0.9cqw] font-semibold text-slate-700">
        <span className="w-[1.8cqw] h-[1.8cqw] rounded-full bg-[#25D366] text-white flex items-center justify-center">
          <MessageCircle className="w-[1.1cqw] h-[1.1cqw]" />
        </span>
        Customer
      </div>
      <p className="bg-[#F1F5F2] rounded-[0.5cqw] px-[0.6cqw] py-[0.4cqw] text-[0.85cqw] text-slate-600">Is this available in 18K?</p>
      <p className="ml-auto w-fit bg-[#DCF8C6] rounded-[0.5cqw] px-[0.6cqw] py-[0.4cqw] text-[0.85cqw] text-slate-600">Let me check the sheet…</p>
    </div>
  );
}

function PriceTag() {
  return (
    <div className="relative bg-[#F26B3A] text-white rounded-[0.5cqw] pl-[1.6cqw] pr-[0.9cqw] py-[0.5cqw] text-[1.1cqw] font-bold shadow-[0_1cqw_2cqw_-0.6cqw_rgba(200,80,30,0.5)]">
      <span className="absolute left-[0.5cqw] top-1/2 -translate-y-1/2 w-[0.6cqw] h-[0.6cqw] rounded-full bg-white/80" />
      ₹ 2,4_ ?
    </div>
  );
}

function FileChip() {
  return (
    <div className="flex items-center gap-[0.5cqw] bg-white rounded-[0.6cqw] px-[0.8cqw] py-[0.6cqw] text-[0.9cqw] text-slate-600 shadow-[0_1cqw_2cqw_-0.6cqw_rgba(60,40,20,0.3)]">
      <Folder className="w-[1.3cqw] h-[1.3cqw] text-[#E0A63A]" fill="#F7D58A" /> photos_new (3)
    </div>
  );
}

const ChaosCard: React.FC<{ card: (typeof CHAOS)[number]; progress: MotionValue<number>; index: number; reduce: boolean }> = ({
  card,
  progress,
  index,
  reduce,
}) => {
  const { at, out } = card;
  const left = useTransform(progress, [0, 1], [`${out.x}%`, `${at.x}%`]);
  const top = useTransform(progress, [0, 1], [`${out.y}%`, `${at.y}%`]);
  const rotate = useTransform(progress, [0, 1], [out.r, at.r]);
  const opacity = useTransform(progress, [0, 0.35], [0, 1]);

  return (
    <motion.div className="absolute" style={reduce ? { left: `${at.x}%`, top: `${at.y}%`, rotate: at.r } : { left, top, rotate, opacity, zIndex: at.z }}>
      <motion.div
        animate={reduce ? undefined : { y: [0, -6, 0, 4, 0], rotate: [0, 1.5, 0, -1.5, 0] }}
        transition={{ duration: 6 + (index % 3), repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
        whileHover={{ scale: 1.12, rotate: 0, zIndex: 80 }}
        className="cursor-grab"
      >
        {card.node}
      </motion.div>
    </motion.div>
  );
};

/** Little thumbnails that keep travelling along the path from the chaos into the laptop. */
const Stream: React.FC = () => {
  const thumbs = [IMAGES.ringOnStone, IMAGES.roseGoldChoker, IMAGES.luxuryRingBox, IMAGES.bridalPortrait];
  return (
    <>
      {thumbs.map((src, i) => (
        <motion.img
          key={src}
          src={src}
          alt=""
          className="absolute w-[3.4cqw] aspect-square rounded-[0.4cqw] object-cover ring-2 ring-white shadow-lg z-[70]"
          initial={{ left: "30%", top: "44%", opacity: 0 }}
          animate={{
            left: ["30%", "44%", "58%", "66%"],
            top: ["44%", "30%", "34%", "40%"],
            opacity: [0, 1, 1, 0],
            scale: [1, 1.15, 0.8, 0.3],
            rotate: [-10, 6, 0, 0],
          }}
          transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.8, ease: "easeInOut" }}
        />
      ))}
    </>
  );
};

const TILES = [IMAGES.ringOnStone, IMAGES.roseGoldChoker, IMAGES.luxuryRingBox, IMAGES.bridalPortrait, IMAGES.roseGoldChoker, IMAGES.ringOnStone];

/** Laptop and phone with a storefront admin that builds itself once in view. */
const UnifiedDevice: React.FC = () => (
  <Tilt max={8} glare={false} className="absolute left-[50%] top-[10%] w-[47%]">
    <motion.div initial="off" whileInView="on" viewport={{ once: true, margin: "-80px" }} className="[transform-style:preserve-3d]">
      {/* Screen */}
      <div className="relative rounded-t-[1.2cqw] bg-[#15161B] p-[0.7cqw] shadow-[0_3cqw_5cqw_-2cqw_rgba(60,40,20,0.45)] [transform:rotateY(-10deg)_rotateX(4deg)]">
        <div className="aspect-[16/10] rounded-[0.5cqw] overflow-hidden bg-[#FBF8F3] flex">
          <div className="w-[16%] bg-white border-r border-slate-100 p-[0.8cqw] space-y-[0.7cqw]">
            <span className="block text-[0.8cqw] font-semibold tracking-[0.15em] text-[#8A6A3E]">ARISTO</span>
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                variants={{ off: { scaleX: 0 }, on: { scaleX: 1, transition: { delay: 0.2 + i * 0.08 } } }}
                className={`block h-[0.6cqw] rounded-full origin-left ${i === 1 ? "bg-[#D9A95A]" : "bg-slate-200"}`}
              />
            ))}
          </div>
          <div className="flex-1 p-[1cqw]">
            <div className="flex items-center justify-between">
              <motion.span variants={{ off: { opacity: 0, x: -10 }, on: { opacity: 1, x: 0, transition: { delay: 0.3 } } }} className="text-[1.2cqw] font-serif text-slate-800">
                Collections
              </motion.span>
              <motion.span
                variants={{ off: { opacity: 0 }, on: { opacity: 1, transition: { delay: 1.4 } } }}
                className="flex items-center gap-[0.3cqw] text-[0.7cqw] text-[#1E7A46] bg-[#E6F4EC] rounded-full px-[0.6cqw] py-[0.2cqw]"
              >
                <Check className="w-[0.8cqw] h-[0.8cqw]" /> 248 synced
              </motion.span>
            </div>
            <div className="grid grid-cols-3 gap-[0.7cqw] mt-[0.9cqw]">
              {TILES.map((src, i) => (
                <motion.div
                  key={i}
                  variants={{ off: { opacity: 0, scale: 0.6, y: 12 }, on: { opacity: 1, scale: 1, y: 0, transition: { delay: 0.5 + i * 0.12, type: "spring", stiffness: 260, damping: 18 } } }}
                  className="bg-white rounded-[0.4cqw] p-[0.35cqw] shadow-sm"
                >
                  <img src={src} alt="" className="w-full aspect-[4/3] object-cover rounded-[0.25cqw]" />
                  <span className="block h-[0.4cqw] w-2/3 bg-slate-200 rounded-full mt-[0.35cqw]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Base */}
      <div className="relative h-[1.4cqw] mx-[-4%] rounded-b-[1.2cqw] bg-gradient-to-b from-[#D9D4CC] to-[#A9A39A] [transform:rotateY(-10deg)_rotateX(4deg)]">
        <span className="absolute left-1/2 -translate-x-1/2 top-0 w-[16%] h-[0.5cqw] rounded-b-[0.5cqw] bg-[#9B958C]" />
      </div>

      {/* Phone */}
      <motion.div
        variants={{ off: { opacity: 0, x: 40, z: 120, rotateY: -40 }, on: { opacity: 1, x: 0, z: 120, rotateY: -14, transition: { delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] } } }}
        className="absolute -right-[10%] bottom-[-14%] w-[22%] z-10 rounded-[1.6cqw] bg-[#15161B] p-[0.45cqw] shadow-[0_2cqw_4cqw_-1cqw_rgba(60,40,20,0.5)]"
      >
        <div className="relative rounded-[1.2cqw] overflow-hidden aspect-[9/19] bg-white">
          <motion.img
            src={IMAGES.demoMobile}
            alt=""
            className="absolute inset-x-0 top-0 w-full"
            animate={{ y: ["0%", "-55%", "0%"] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="absolute top-[3%] left-1/2 -translate-x-1/2 w-[34%] h-[4%] rounded-full bg-[#15161B]" />
        </div>
      </motion.div>
    </motion.div>
  </Tilt>
);

export const Challenge: React.FC = () => {
  const reduce = !!useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", "center 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const arrowDraw = useTransform(scrollYProgress, [0.5, 1], [0, 1]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FBF6EF] to-[#F7EEE2] py-16 sm:py-24">
      <div aria-hidden="true" className="absolute -right-40 top-10 w-[700px] h-[700px] rounded-full bg-[#F3DDBD]/50 blur-[140px]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div className="lg:col-span-4">
          <Eyebrow>{CHALLENGE.eyebrow}</Eyebrow>
          <AccentHeading text={CHALLENGE.title} accent="simpler." className="text-3xl sm:text-[2.5rem] mt-4" />
          <Reveal direction="up" delay={0.3}>
            <p className="text-[15px] text-slate-600 leading-relaxed mt-5 max-w-md">{CHALLENGE.lead}</p>
          </Reveal>
          <ul className="mt-6 space-y-3">
            {CHALLENGE.points.map((point, i) => (
              <Reveal key={point} direction="right" delay={0.35 + i * 0.08}>
                <li className="flex gap-3 text-[13px] text-slate-600 leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 shrink-0 rotate-45 bg-[#C99A4E]" />
                  {point}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <div ref={stageRef} className="lg:col-span-8 [container-type:inline-size]">
          <div className="relative aspect-[16/9.5] [perspective:1400px]">
            {/* Gold silk swoosh behind the laptop */}
            <svg aria-hidden="true" viewBox="0 0 800 500" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="silk" x1="0" x2="1">
                  <stop offset="0" stopColor="#F3D9A9" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#E9C27F" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#F3D9A9" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 1, 2].map((i) => (
                <motion.path
                  key={i}
                  initial={{ d: `M300 ${470 - i * 18} C 450 ${330 - i * 30}, 620 ${520 - i * 10}, 800 ${300 - i * 30}` }}
                  d={`M300 ${470 - i * 18} C 450 ${330 - i * 30}, 620 ${520 - i * 10}, 800 ${300 - i * 30}`}
                  fill="none"
                  stroke="url(#silk)"
                  strokeWidth={26 - i * 8}
                  strokeLinecap="round"
                  animate={reduce ? undefined : { d: [`M300 ${470 - i * 18} C 450 ${330 - i * 30}, 620 ${520 - i * 10}, 800 ${300 - i * 30}`, `M300 ${450 - i * 18} C 460 ${380 - i * 30}, 600 ${460 - i * 10}, 800 ${330 - i * 30}`] }}
                  transition={{ duration: 6 + i, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
                />
              ))}
              {/* Path from chaos to platform */}
              <motion.path d="M270 230 C 330 150, 380 150, 420 200" fill="none" stroke="#C99A4E" strokeWidth="2" strokeDasharray="6 8" style={{ pathLength: reduce ? 1 : arrowDraw }} />
              <motion.path d="M408 186 L 422 202 L 402 206" fill="none" stroke="#C99A4E" strokeWidth="2" strokeLinecap="round" style={{ opacity: reduce ? 1 : arrowDraw }} />
            </svg>

            {CHAOS.map((c, i) => (
              <ChaosCard key={c.key} card={c} progress={progress} index={i} reduce={reduce} />
            ))}
            {!reduce && <Stream />}
            <UnifiedDevice />

            <span className="absolute left-[14%] bottom-[2%] font-script text-[2.2cqw] text-[#8A6A3E]">From chaos…</span>
            <span className="absolute right-[10%] bottom-[2%] font-script text-[2.2cqw] text-[#8A6A3E]">…to one unified platform.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
