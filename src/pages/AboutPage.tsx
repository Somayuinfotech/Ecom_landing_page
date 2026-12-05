import React, { useRef, useState } from "react";
import { Link } from "react-router";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "../components/motion/useReducedMotion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "../components/page/Breadcrumbs";
import { LinkButton } from "../components/ui/LinkButton";
import { SpinBadge } from "../components/ui/SpinBadge";
import { Eyebrow } from "../components/motion/AccentHeading";
import { RiseAccent, RiseWords, riseDelay } from "../components/motion/RiseText";
import { IMAGES, imageSize } from "../assets/images";
import { SOLUTIONS } from "../data/solutions";
import { CHALLENGE } from "../data/home";
import { SITE } from "../seo/site";
import { cn } from "../utils/cn";

const LEAD =
  "Aristocarat is a digital commerce platform focused on the unique needs of the jewellery industry. We help jewellery businesses build their digital presence, present their collections professionally and create better ways for customers and business partners to discover and engage with their products.";

const APPROACH =
  "Our approach is simple: jewellery businesses should not have to force their unique products, workflows and customer relationships into a generic digital experience. We aim to make digital commerce more accessible, practical and relevant to retail jewellers, wholesalers and manufacturers.";

/** Core audiences (blueprint section 01). */
const AUDIENCES: Record<string, string> = {
  "retail-jewellers": "Build a compelling digital storefront, showcase collections and convert product interest into visits, enquiries or online orders.",
  "jewellery-wholesalers": "Present large catalogues to trade buyers and create more structured product discovery and bulk-enquiry journeys.",
  "jewellery-manufacturers": "Turn design ranges, capabilities and product data into a professional portfolio for retail and trade prospects.",
};

const HELPS = [
  { title: "Product presentation", text: "Branded storefronts, organised collections and consistent product imagery that present jewellery professionally." },
  { title: "Catalogue operations", text: "Bulk upload, structured product data and quality checks that reduce repetitive catalogue work." },
  { title: "Customer engagement", text: "Clear enquiry paths, supported messaging integrations and discoverability foundations that help people connect with you." },
];

const NEXT_STEPS = [
  { label: "See the platform", text: "How the capabilities fit together", to: "/platform", image: IMAGES.multiDevice },
  { label: "Browse the showcase", text: "Storefront examples by business type", to: "/showcase", image: IMAGES.demoDesktop },
  { label: "Book a demo", text: "A walkthrough focused on your goals", to: "/book-a-demo", image: IMAGES.luxuryRingBox },
  { label: "Explore the live demo", text: "A sample jewellery storefront", to: SITE.demoUrl, image: IMAGES.demoMobile, external: true },
];

/* ---------- Hero ---------- */

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.08, 1.2]);
  const archY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -80]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#FBF7F1] pt-28 sm:pt-32 pb-16 sm:pb-24">
      <div aria-hidden="true" className="absolute right-0 top-0 w-[60%] h-full bg-gradient-to-l from-[#F3E5D1]/70 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-end">
        <div className="lg:col-span-7 relative z-10">
          <Breadcrumbs />
          <span className="animate-rise mt-8 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8741A]" style={riseDelay(0)}>
            About Aristocarat
          </span>
          <h1 className="font-serif font-medium text-[#16130F] tracking-tight mt-5 [perspective:600px]">
            <span className="block text-[clamp(3rem,8.5vw,8rem)] leading-[0.95]">
              <RiseWords text="Built around" start={1} />
            </span>
            <span className="block text-[clamp(3rem,8.5vw,8rem)] leading-[1.05] lg:pl-[12%]">
              <RiseAccent text="jewellery." start={3} />
            </span>
            <span className="block text-[clamp(1.4rem,2.6vw,2.3rem)] leading-tight text-slate-600 mt-4 lg:pl-[12%]">
              <RiseWords text="Designed for digital growth." start={4} />
            </span>
          </h1>
          <p className="animate-rise text-[15px] sm:text-base text-slate-600 leading-relaxed mt-8 max-w-xl lg:ml-[12%]" style={riseDelay(8)}>
            {LEAD}
          </p>
          <div className="animate-rise flex flex-wrap gap-3 mt-8 lg:ml-[12%]" style={riseDelay(9)}>
            <LinkButton to="/book-a-demo" className="bg-[#16130F] hover:bg-[#2A241C] px-7">
              Book Your Personalised Demo
            </LinkButton>
            <LinkButton to="/contact" variant="outline" className="px-7">
              Contact us
            </LinkButton>
          </div>
        </div>

        {/* Arched portrait with a turning badge */}
        <motion.div style={{ y: archY }} className="lg:col-span-5 relative mx-auto w-full max-w-[420px]">
          <div className="animate-rise !block w-full relative aspect-[3/4] rounded-t-full overflow-hidden bg-[#1B1412] shadow-[0_40px_80px_-40px_rgba(60,40,20,0.6)]" style={riseDelay(3)}>
            <motion.img
              src={IMAGES.bridalPortrait}
              {...imageSize(IMAGES.bridalPortrait)}
              alt="Bride wearing traditional gold and pearl jewellery"
              fetchPriority="high"
              style={{ y: imageY, scale: imageScale }}
              className="absolute inset-0 w-full h-full object-cover object-[30%_20%]"
            />
          </div>
          <span aria-hidden="true" className="absolute -inset-3 rounded-t-full border border-[#D9A95A]/50 pointer-events-none" />
          <SpinBadge className="absolute -left-10 bottom-10 sm:-left-14" />
          <span aria-hidden="true" className="hidden lg:block absolute -right-10 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] text-[10px] font-semibold uppercase tracking-[0.4em] text-[#8A6A3E]">
            Retail · Wholesale · Manufacturing
          </span>
        </motion.div>
      </div>
    </section>
  );
};

/* ---------- Manifesto: words light up as you scroll ---------- */

const Word: React.FC<{ word: string; progress: MotionValue<number>; range: [number, number] }> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
};

const Manifesto: React.FC = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = APPROACH.split(" ");

  return (
    <section className="relative bg-[#16130F] text-white py-24 sm:py-36 overflow-hidden">
      <div aria-hidden="true" className="absolute -left-40 top-1/3 w-[520px] h-[520px] rounded-full bg-[#C99A4E]/15 blur-[120px]" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow dark>Our approach</Eyebrow>
        <p ref={ref} className="font-serif text-[clamp(1.6rem,3.6vw,3.1rem)] leading-[1.3] tracking-tight mt-8">
          {reduce
            ? APPROACH
            : words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
        </p>
      </div>
    </section>
  );
};

/* ---------- Why we exist: rows light up as they pass the middle of the screen ---------- */

const WhyWeExist: React.FC = () => (
  <section className="bg-[#FBF7F1] py-20 sm:py-32">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <Eyebrow>Why Aristocarat exists</Eyebrow>
          <h2 className="font-serif text-3xl sm:text-[2.6rem] font-medium tracking-tight leading-[1.12] text-[#16130F] mt-4">
            Jewellery is your business. Digital growth should be <span className="italic text-[#B8741A]">simpler.</span>
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed mt-5">{CHALLENGE.lead}</p>
        </div>
      </div>
      <ol className="lg:col-span-7 lg:col-start-6">
        {CHALLENGE.points.map((p, i) => (
          <motion.li
            key={p}
            initial={{ opacity: 0.25 }}
            whileInView={{ opacity: 1 }}
            viewport={{ margin: "-35% 0px -35% 0px" }}
            transition={{ duration: 0.4 }}
            className="group flex gap-6 sm:gap-10 border-t border-[#E6D8C3] py-8 sm:py-10 last:border-b"
          >
            <span className="font-serif italic text-[#B8741A] text-2xl sm:text-3xl leading-none pt-1">0{i + 1}</span>
            <p className="font-serif text-xl sm:text-[1.7rem] leading-snug text-[#16130F]">{p}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  </section>
);

/* ---------- Who we serve: panels that widen on hover ---------- */

const WhoWeServe: React.FC = () => {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-[#F7EEE2] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Eyebrow>Who we serve</Eyebrow>
            <h2 className="font-serif text-3xl sm:text-[2.6rem] font-medium tracking-tight leading-[1.12] text-[#16130F] mt-4 max-w-2xl">
              Different business models, <span className="italic text-[#B8741A]">one jewellery-focused platform.</span>
            </h2>
          </div>
        </div>

        <div className="mt-12 flex flex-col lg:flex-row gap-3 lg:h-[540px]">
          {SOLUTIONS.map((s, i) => {
            const isActive = active === i;
            return (
              <Link
                key={s.slug}
                to={s.path}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group relative overflow-hidden rounded-[1.5rem] h-80 lg:h-auto lg:min-w-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive ? "lg:flex-[3.2]" : "lg:flex-[1]"
                )}
              >
                <img
                  src={s.image}
                  {...imageSize(s.image)}
                  alt={s.imageAlt}
                  loading="lazy"
                  className={cn("absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s]", isActive ? "scale-100" : "lg:scale-110")}
                />
                <div className={cn("absolute inset-0 transition-colors duration-700", isActive ? "bg-gradient-to-t from-[#16130F]/85 via-[#16130F]/20 to-transparent" : "bg-[#16130F]/55")} />

                {/* Collapsed: vertical label */}
                <span
                  className={cn(
                    "hidden lg:block absolute left-1/2 bottom-8 -translate-x-1/2 [writing-mode:vertical-rl] rotate-180 font-serif text-2xl text-white whitespace-nowrap transition-opacity duration-500",
                    isActive ? "opacity-0" : "opacity-100"
                  )}
                >
                  {s.label}
                </span>
                <span className="absolute left-6 top-6 font-serif italic text-white/80 text-3xl">0{i + 1}</span>

                {/* Expanded: full story */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white transition-all duration-700",
                    isActive ? "opacity-100 translate-y-0 delay-200" : "lg:opacity-0 lg:translate-y-6"
                  )}
                >
                  <h3 className="font-serif text-2xl sm:text-[2rem] leading-tight">{s.label}</h3>
                  <p className="text-[14px] text-white/75 leading-relaxed mt-2 max-w-md">{AUDIENCES[s.slug]}</p>
                  <span className="inline-flex items-center gap-2 mt-5 text-[13px] font-medium text-[#F0C878]">
                    Explore {s.label.replace("Jewellery ", "").toLowerCase()} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ---------- How it helps: three quiet pillars ---------- */

const HowItHelps: React.FC = () => (
  <section className="bg-[#FBF7F1] py-20 sm:py-28">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <Eyebrow>How the platform helps</Eyebrow>
        <h2 className="font-serif text-3xl sm:text-[2.6rem] font-medium tracking-tight leading-[1.12] text-[#16130F] mt-4">
          Presentation, operations and engagement - <span className="italic text-[#B8741A]">connected.</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 mt-14 md:divide-x divide-[#E6D8C3]">
        {HELPS.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group px-0 md:px-10 py-8 md:py-4 first:md:pl-0 last:md:pr-0 border-t md:border-t-0 border-[#E6D8C3]"
          >
            <span
              aria-hidden="true"
              className="block font-serif text-[6rem] leading-none text-transparent [-webkit-text-stroke:1px_#C99A4E] transition-colors duration-500 group-hover:text-[#F0C878]/40"
            >
              0{i + 1}
            </span>
            <h3 className="font-serif text-2xl text-[#16130F] mt-4">{h.title}</h3>
            <p className="text-[14px] text-slate-600 leading-relaxed mt-3">{h.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Next steps: oversized links with a preview that follows the cursor ---------- */

const NextSteps: React.FC = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 22 });
  const sy = useSpring(y, { stiffness: 200, damping: 22 });

  return (
    <section
      className="relative bg-[#FBF7F1] pb-24 sm:pb-32"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow>Where to next</Eyebrow>
        <ul className="mt-8" onPointerLeave={() => setHovered(null)}>
          {NEXT_STEPS.map((n, i) => {
            const inner = (
              <>
                <span className="font-serif text-[clamp(1.9rem,5vw,4.2rem)] leading-none tracking-tight text-[#16130F] transition-all duration-500 group-hover:translate-x-4 group-hover:italic group-hover:text-[#B8741A]">
                  {n.label}
                </span>
                <span className="flex items-center gap-6">
                  <span className="hidden md:block text-[13px] text-slate-500">{n.text}</span>
                  <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#D9C3A0] flex items-center justify-center shrink-0 transition-all duration-500 group-hover:bg-[#16130F] group-hover:border-[#16130F] group-hover:text-[#F0C878]">
                    {n.external ? <ArrowUpRight className="w-5 h-5" /> : <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:-rotate-45" />}
                  </span>
                </span>
              </>
            );
            const cls = "group flex items-center justify-between gap-6 border-t border-[#E6D8C3] py-7 sm:py-9";
            return (
              <li key={n.label} onPointerEnter={() => setHovered(i)} className="last:border-b last:border-[#E6D8C3]">
                {n.external ? (
                  <a href={n.to} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link to={n.to} className={cls}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Floating preview (pointer devices only) */}
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="hidden [@media(pointer:fine)]:block fixed left-0 top-0 z-40 pointer-events-none"
      >
        <motion.div
          animate={{ opacity: hovered === null ? 0 : 1, scale: hovered === null ? 0.6 : 1, rotate: hovered === null ? -8 : -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="-translate-x-1/2 -translate-y-[115%] w-64 h-44 rounded-2xl overflow-hidden shadow-[0_30px_60px_-20px_rgba(60,40,20,0.6)] bg-white"
        >
          {NEXT_STEPS.map((n, i) => (
            <img
              key={n.label}
              src={n.image}
              alt=""
              loading="lazy"
              className={cn("absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300", hovered === i ? "opacity-100" : "opacity-0")}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export const AboutPage: React.FC = () => (
  <>
    <Hero />
    <Manifesto />
    <WhyWeExist />
    <WhoWeServe />
    <HowItHelps />
    <NextSteps />
  </>
);
