import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, MoveRight, Store, Truck, Hammer } from "lucide-react";
import { Breadcrumbs } from "../components/page/Breadcrumbs";
import { LinkButton } from "../components/ui/LinkButton";
import { AccentHeading, Eyebrow } from "../components/motion/AccentHeading";
import { IMAGES } from "../assets/images";
import { SITE } from "../seo/site";

const EXAMPLES = [
  {
    id: "retail",
    Icon: Store,
    label: "Retail jeweller",
    title: "Retail storefront",
    sees: "Brand-led homepage, product categories, detailed product pages, store details and enquiry actions.",
    cta: "Explore Retail Demo",
    href: SITE.demos.retail,
    solution: "/solutions/retail-jewellers",
  },
  {
    id: "wholesale",
    Icon: Truck,
    label: "Wholesaler",
    title: "Wholesale catalogue",
    sees: "Trade-oriented product organisation, bulk enquiry journey and restricted-access concept if supported.",
    cta: "Explore Wholesale Demo",
    href: SITE.demos.wholesale,
    solution: "/solutions/jewellery-wholesalers",
  },
  {
    id: "manufacturer",
    Icon: Hammer,
    label: "Manufacturer",
    title: "Manufacturer portfolio",
    sees: "Product range, capability pages, brand story and business enquiry flow.",
    cta: "Explore Manufacturer Demo",
    href: SITE.demos.manufacturer,
    solution: "/solutions/jewellery-manufacturers",
  },
] as const;

/** Size of the full-page desktop screenshot the wall is cropped from. */
const SHOT = { w: 1200, h: 4667 };

/**
 * The "artworks" on the gallery wall. Each crops a band of the desktop screenshot (`from`/`to`
 * are fractions of its height), or shows the phone screenshot. `height` is the frame height
 * in svh and `drop` lowers the frame for a salon-style hang. Update the bands if the screenshot changes.
 */
const ARTWORKS = [
  { title: "Campaign-led homepage", text: "Seasonal banners and category navigation put new collections first.", from: 0, to: 0.155, height: 46, drop: 0 },
  { title: "Trending products", text: "Prices, wishlist and cart actions on every product card.", from: 0.14, to: 0.265, height: 34, drop: 14 },
  { title: "Curated collections", text: "For her, for him and unisex — each with its own page.", from: 0.31, to: 0.47, height: 50, drop: -4 },
  { title: "On every phone", text: "The same storefront, designed for the screen most customers use.", phone: true, height: 52, drop: 2 },
  { title: "Diamonds & gemstones", text: "Dedicated sections for diamond and gemstone ranges.", from: 0.535, to: 0.62, height: 30, drop: 18 },
  { title: "Shop by metal", text: "Gold, silver and every metal you stock, one tap away.", from: 0.635, to: 0.765, height: 42, drop: 4 },
  { title: "Coupon-ready picks", text: "Offers shown on the product itself, with the code already applied.", from: 0.79, to: 0.95, height: 46, drop: -2 },
] as const;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** A framed crop of the storefront: white mat, thin gold frame, spotlight above, museum caption below. */
const Artwork: React.FC<{ art: (typeof ARTWORKS)[number]; index: number; innerRef: (el: HTMLImageElement | null) => void }> = ({ art, index, innerRef }) => {
  const isPhone = "phone" in art;
  const aspect = isPhone ? 780 / 1688 : SHOT.w / ((art.to - art.from) * SHOT.h);

  return (
    <figure className="relative shrink-0 flex flex-col items-center" style={{ marginTop: `${art.drop}svh` }}>
      {/* Gallery spotlight */}
      <span aria-hidden="true" className="absolute -top-[18svh] left-1/2 -translate-x-1/2 w-[140%] h-[40svh] bg-[radial-gradient(ellipse_at_top,rgba(255,236,200,0.75),transparent_65%)] pointer-events-none" />
      <a
        href={SITE.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${art.title} — open the live demo`}
        className="group relative block bg-white p-[clamp(8px,1.2vw,18px)] ring-1 ring-[#D9B98A]/60 shadow-[0_30px_60px_-30px_rgba(60,40,20,0.45),0_2px_6px_rgba(60,40,20,0.08)] transition-[translate,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_45px_80px_-30px_rgba(60,40,20,0.55)]"
      >
        <span
          className="relative block overflow-hidden ring-1 ring-black/5"
          // Planned height, or less on narrow screens so the frame never gets wider than 80vw; keeps the crop exact.
          style={{ height: `min(${art.height}svh, calc(80vw / ${aspect.toFixed(4)}))`, width: `calc(min(${art.height}svh, calc(80vw / ${aspect.toFixed(4)})) * ${aspect.toFixed(4)})` }}
        >
          <img
            ref={innerRef}
            src={isPhone ? IMAGES.demoMobile : IMAGES.demoDesktop}
            alt=""
            loading={index < 3 ? "eager" : "lazy"}
            className="absolute left-[-4%] w-[108%] max-w-none [will-change:transform]"
            // margin-top % is measured against the frame's width, which is what the crop offset needs.
            style={isPhone ? { top: 0 } : { top: 0, marginTop: `-${(art.from * SHOT.h * 108) / SHOT.w}%`, aspectRatio: `${SHOT.w} / ${SHOT.h}` }}
          />
          <span className="absolute right-2 top-2 px-2 py-1 rounded-full bg-white/90 text-[9px] font-semibold uppercase tracking-wider text-[#8A6A3E] opacity-0 transition-opacity duration-500 group-hover:opacity-100 inline-flex items-center gap-1">
            Open demo <ArrowUpRight className="w-3 h-3" />
          </span>
        </span>
      </a>
      {/* Museum placard */}
      <figcaption className="mt-6 w-[min(260px,70vw)] bg-white/80 ring-1 ring-[#EADFCF] px-4 py-3 shadow-[0_6px_16px_-10px_rgba(60,40,20,0.3)]">
        <span className="font-serif italic text-[#B8741A] text-sm">No. {String(index + 1).padStart(2, "0")}</span>
        <span className="block font-serif text-[17px] text-[#16130F] leading-snug mt-0.5">{art.title}</span>
        <span className="block text-[12px] text-slate-500 leading-relaxed mt-1">{art.text}</span>
        <span className="block text-[9px] uppercase tracking-[0.2em] text-slate-400 mt-2">Demo storefront · Sample data</span>
      </figcaption>
    </figure>
  );
};

/** Pinned gallery: vertical scroll walks the visitor sideways along a wall of framed storefront crops. */
const GalleryWall: React.FC = () => {
  const track = useRef<HTMLElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const inners = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    let queued = false;
    let distance = 0;
    // The section is exactly as tall as the sideways distance, so one px down = one px along.
    const measure = () => {
      const w = wall.current;
      const t = track.current;
      if (!w || !t) return;
      distance = Math.max(0, w.scrollWidth - window.innerWidth);
      t.style.height = `${distance + window.innerHeight}px`;
    };
    const draw = () => {
      queued = false;
      const t = track.current;
      const w = wall.current;
      if (!t || !w) return;
      const p = clamp(-t.getBoundingClientRect().top / Math.max(1, distance));
      w.style.transform = `translate3d(${-p * distance}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      // Parallax inside each frame, and which artwork is nearest the centre of the screen.
      const mid = window.innerWidth / 2;
      let nearest = 0;
      let best = Infinity;
      inners.current.forEach((img, i) => {
        if (!img) return;
        const r = img.parentElement!.getBoundingClientRect();
        const offset = (r.left + r.width / 2 - mid) / window.innerWidth;
        img.style.transform = `translate3d(${offset * -6}%,0,0)`;
        if (Math.abs(offset) < best) {
          best = Math.abs(offset);
          nearest = i;
        }
      });
      if (counter.current) counter.current.textContent = p < 0.04 ? "Entrance" : `No. ${String(nearest + 1).padStart(2, "0")} / ${String(ARTWORKS.length).padStart(2, "0")}`;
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
    // Images loading can change the wall width.
    const ro = new ResizeObserver(onResize);
    if (wall.current) ro.observe(wall.current);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section ref={track} className="relative bg-[#F6EEE2]" style={{ height: "500vh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Wall texture and floor */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#FBF6EE_0%,#F3E8D8_70%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[14svh] bg-gradient-to-b from-[#E9DCC8] to-[#E2D2BB]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-[14svh] h-px bg-[#D9C3A0]" />

        <div ref={wall} className="relative h-full flex items-center gap-[clamp(48px,7vw,120px)] pl-[clamp(20px,6vw,96px)] pr-[clamp(40px,10vw,160px)] w-max [will-change:transform]">
          {/* Entrance placard */}
          <div className="shrink-0 w-[min(560px,84vw)] pt-16">
            <Breadcrumbs />
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8741A]">Showcase · The storefront collection</p>
            <h1 className="font-serif text-[2.3rem] sm:text-5xl lg:text-[3.6rem] font-medium text-[#16130F] tracking-tight leading-[1.05] mt-4">
              Do Not Just Imagine Your Jewellery Website. <span className="italic text-[#B8741A]">Explore One.</span>
            </h1>
            <p className="text-[15px] sm:text-[16px] text-slate-600 leading-relaxed mt-6 max-w-md">
              Preview how a jewellery-focused digital storefront can present your brand, organise collections and guide customers or trade buyers towards the next step.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <LinkButton to={SITE.demoUrl} external className="px-6 text-sm">
                Open the live demo
              </LinkButton>
              <LinkButton to="#examples" variant="outline" className="px-6 text-sm">
                Choose your business type
              </LinkButton>
            </div>
            <p className="mt-10 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-slate-500">
              Scroll to walk the gallery <MoveRight className="w-4 h-4 text-[#B8741A] animate-pulse" />
            </p>
          </div>

          {ARTWORKS.map((art, i) => (
            <Artwork
              key={art.title}
              art={art}
              index={i}
              innerRef={(el) => {
                inners.current[i] = el;
              }}
            />
          ))}

          {/* Exit placard */}
          <div className="shrink-0 w-[min(420px,80vw)]">
            <p className="font-serif italic text-[#B8741A] text-lg">End of the collection</p>
            <p className="font-serif text-[2rem] sm:text-[2.6rem] text-[#16130F] leading-[1.1] mt-2">Now walk through it yourself.</p>
            <LinkButton to={SITE.demoUrl} external variant="gold" className="mt-7 px-7 py-3 text-[14px]">
              Open the live demo
            </LinkButton>
          </div>
        </div>

        {/* Gallery progress */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-[4svh] px-[clamp(20px,6vw,96px)] flex items-center gap-5">
          <span ref={counter} className="font-serif italic text-[#8A6A3E] text-sm w-28 shrink-0">
            Entrance
          </span>
          <span className="relative flex-1 h-px bg-[#D9C3A0]">
            <span ref={bar} className="absolute inset-0 origin-left bg-[#B8741A]" style={{ transform: "scaleX(0)" }} />
          </span>
        </div>
      </div>
    </section>
  );
};

/** Small light pill that slides up once the visitor has walked the gallery. */
const FloatingCta: React.FC = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // Only after the gallery, so it never covers the gallery's counter.
    const onScroll = () => {
      const ex = document.getElementById("examples");
      setShow(!!ex && ex.getBoundingClientRect().top < window.innerHeight * 0.9);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="fixed z-30 bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] sm:w-auto"
        >
          <div className="flex items-center justify-between gap-4 rounded-full bg-white/90 backdrop-blur-md ring-1 ring-[#EADFCF] shadow-[0_20px_50px_-20px_rgba(60,40,20,0.5)] pl-5 pr-1.5 py-1.5">
            <span className="hidden sm:block text-[13px] text-slate-700">Want to see this with your own collections?</span>
            <span className="sm:hidden text-[13px] text-slate-700">Your collections, live?</span>
            <LinkButton to="/book-a-demo" className="px-5 py-2.5 text-[13px]">
              Book a demo
            </LinkButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const ShowcasePage: React.FC = () => (
  <>
    <GalleryWall />

    {/* Business types */}
    <section id="examples" className="relative bg-[#FBF7F1] py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow>Interactive examples</Eyebrow>
        <AccentHeading text="Open the demo for your business type" accent="your business type" className="text-3xl sm:text-[2.6rem] mt-4" />
        <p className="text-[15px] text-slate-600 leading-relaxed mt-4 max-w-xl">Demo products and business information are sample data, shown to illustrate the experience.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {EXAMPLES.map(({ id, Icon, label, title, sees, cta, href, solution }, i) => (
            <motion.article
              key={id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col rounded-[2rem] bg-white ring-1 ring-[#EFE4D4] p-7 sm:p-9 shadow-[0_30px_70px_-50px_rgba(120,80,30,0.6)] transition-[box-shadow,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:shadow-[0_40px_90px_-45px_rgba(120,80,30,0.7)] overflow-hidden"
            >
              <Icon aria-hidden="true" strokeWidth={1} className="absolute -right-8 -top-8 w-44 h-44 text-[#B8741A]/[0.07] transition-transform duration-700 group-hover:rotate-6 group-hover:scale-110" />
              <span className="font-serif italic text-5xl text-[#D9B98A] leading-none">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6A3E]">{label}</span>
              <h3 className="font-serif text-[1.8rem] font-medium text-[#16130F] leading-tight mt-2">{title}</h3>
              <p className="text-[14px] text-slate-600 leading-relaxed mt-4 flex-1">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 mb-1.5">What you will see</span>
                {sees}
              </p>
              <div className="mt-8 flex flex-col gap-3 items-start">
                <LinkButton to={href} external className="px-6 text-sm">
                  {cta}
                </LinkButton>
                <Link to={solution} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-700 hover:text-[#B8741A]">
                  Read about this solution <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <ArrowUpRight aria-hidden="true" className="absolute right-7 top-8 w-5 h-5 text-slate-300 transition-all duration-500 group-hover:text-[#B8741A] group-hover:rotate-45" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <FloatingCta />
  </>
);
