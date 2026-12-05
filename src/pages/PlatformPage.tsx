import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { PlatformHero } from "../components/sections/PlatformHero";
import { CAPABILITY_ART } from "../components/sections/ConnectedWorkflows";
import { HomeFaq } from "../components/sections/HomeFaq";
import { AccentHeading, Eyebrow } from "../components/motion/AccentHeading";
import { Reveal } from "../components/motion/Reveal";
import { cn } from "../utils/cn";
import {
  CAPABILITIES,
  STOREFRONT,
  BULK_UPLOAD,
  SEO,
  INTEGRATIONS,
  IMAGE_STUDIO,
  DATA_QUALITY,
  ANALYTICS,
} from "../data/platform";
import { FAQ } from "../data/faqs";

const PLATFORM_FAQS = [FAQ.bulkUpload, FAQ.seo, FAQ.whatsapp, FAQ.backgrounds, FAQ.migration];

/** Big looping artwork panel, the same pieces used on the homepage feature cards. */
const ArtPanel: React.FC<{ Art: React.FC; dark?: boolean }> = ({ Art, dark }) => (
  <Reveal direction="up" delay={0.1} className="lg:sticky lg:top-28">
    <div
      className={cn(
        "relative aspect-[4/3] w-full max-w-[600px] mx-auto rounded-[2rem] [container-type:inline-size] overflow-hidden ring-1",
        dark
          ? "bg-gradient-to-br from-[#2A1D11] via-[#22180F] to-[#17120D] ring-white/10 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]"
          : "bg-gradient-to-br from-[#FBF4EA] via-[#F7EBDA] to-[#F0E0C8] ring-[#EFE4D4] shadow-[0_40px_90px_-50px_rgba(120,80,30,0.55)]"
      )}
    >
      <Art />
    </div>
  </Reveal>
);

interface ChapterProps {
  id: string;
  index: number;
  eyebrow: string;
  title: string;
  /** Part of `title` set in gold italics. */
  accent: string;
  lead: string;
  /** Right-hand visual; text and visual swap sides when `flip` is set. */
  aside: React.ReactNode;
  flip?: boolean;
  dark?: boolean;
  children?: React.ReactNode;
}

/** One capability, told as a quiet two-column chapter with a large gold number. */
const Chapter: React.FC<ChapterProps> = ({ id, index, eyebrow, title, accent, lead, aside, flip, dark, children }) => (
  <section
    id={id}
    className={cn("relative scroll-mt-20 py-20 sm:py-28", dark ? "bg-[#0E0C0B] text-white" : index % 2 ? "bg-white" : "bg-[#FBF7F1]")}
  >
    {dark && <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#0E0C0B] via-[#17120D] to-[#2A1D11]" />}
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div className={cn("lg:col-span-6", flip && "lg:order-2")}>
        <Reveal direction="up">
          <span className={cn("font-serif italic text-6xl sm:text-7xl leading-none", dark ? "text-[#F0C878]/80" : "text-[#D9B98A]")}>
            {String(index).padStart(2, "0")}
          </span>
        </Reveal>
        <Eyebrow dark={dark} className="mt-6">
          {eyebrow}
        </Eyebrow>
        <AccentHeading
          text={title}
          accent={accent}
          dark={dark}
          className={cn("text-3xl sm:text-[2.6rem] mt-4", dark && "[&_.italic]:text-[#F0C878]")}
        />
        <Reveal direction="up" delay={0.15}>
          <p className={cn("text-[15px] sm:text-[17px] leading-relaxed mt-6 max-w-xl", dark ? "text-white/65" : "text-slate-600")}>{lead}</p>
        </Reveal>
        {children && <div className="mt-10">{children}</div>}
      </div>
      <div className={cn("lg:col-span-6", flip && "lg:order-1")}>{aside}</div>
    </div>
  </section>
);

/** Hairline list used for steps, checks and workflows inside a chapter. */
const Lines: React.FC<{ dark?: boolean; children: React.ReactNode; className?: string }> = ({ dark, children, className }) => (
  <ul className={cn("border-t", dark ? "border-white/10 divide-white/10" : "border-[#EADFCF] divide-[#EADFCF]", "divide-y", className)}>{children}</ul>
);

const Row: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => (
  <li>
    <Reveal direction="up" delay={0.04 * i} className="py-4">
      {children}
    </Reveal>
  </li>
);

/** Artwork shown in the index preview for each capability (catalogue shares the bulk-tools art). */
const INDEX_ART: Record<string, React.FC> = {
  storefront: CAPABILITY_ART.storefront,
  catalogue: CAPABILITY_ART.bulk,
  "bulk-upload": CAPABILITY_ART.bulk,
  seo: CAPABILITY_ART.seo,
  "image-studio": CAPABILITY_ART.imagery,
  integrations: CAPABILITY_ART.integrations,
  analytics: CAPABILITY_ART.analytics,
};

/** Numbered capability list; hovering a row swaps the sticky preview on the left to that capability's artwork. */
const CapabilityIndex: React.FC = () => {
  const [active, setActive] = useState(0);
  const current = CAPABILITIES[active];
  const Art = INDEX_ART[current.id] ?? CAPABILITY_ART.storefront;

  return (
    <section className="relative bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <Eyebrow>Capabilities</Eyebrow>
          <AccentHeading text="Everything behind a jewellery storefront, organised in one place." accent="organised in one place." className="text-3xl sm:text-[2.6rem] mt-4" />
          <Reveal direction="up" delay={0.15}>
            <p className="text-[15px] text-slate-600 leading-relaxed mt-5 max-w-md">
              Seven connected capabilities, one platform. Hover a capability to preview it, or select it to read the details.
            </p>
          </Reveal>
          <Reveal direction="up" delay={0.2} className="hidden lg:block mt-10">
            <div className="relative aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-[#FBF4EA] via-[#F7EBDA] to-[#F0E0C8] ring-1 ring-[#EFE4D4] shadow-[0_40px_90px_-50px_rgba(120,80,30,0.55)] overflow-hidden [container-type:inline-size]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.06, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Art />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between mt-4 text-[13px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="font-medium text-[#16130F]"
                >
                  <span className="font-serif italic text-[#B8741A] mr-2">{String(active + 1).padStart(2, "0")}</span>
                  {current.title}
                </motion.span>
              </AnimatePresence>
              <span className="flex gap-1.5" aria-hidden="true">
                {CAPABILITIES.map((c, i) => (
                  <span key={c.id} className={cn("h-1.5 rounded-full transition-all duration-500", i === active ? "w-6 bg-[#B8741A]" : "w-1.5 bg-[#E3D3BF]")} />
                ))}
              </span>
            </div>
          </Reveal>
        </div>

        <ol className="lg:col-span-7 border-t border-[#EADFCF] divide-y divide-[#EADFCF]">
          {CAPABILITIES.map(({ id, title, text, status }, i) => (
            <li key={id}>
              <Reveal direction="up" delay={0.04 * i}>
                <a
                  href={`#${id}`}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group relative grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6"
                >
                  <span className={cn("font-serif italic text-xl transition-colors", i === active ? "text-[#B8741A]" : "text-[#D9B98A]")}>{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className={cn("block font-serif text-xl sm:text-2xl text-[#16130F] transition-transform duration-500", i === active && "lg:translate-x-1.5")}>
                      {title}
                      {status && <span className="ml-2 align-middle px-2 py-0.5 rounded-full bg-slate-100 font-sans text-[10px] font-semibold uppercase text-slate-600">{status}</span>}
                    </span>
                    <span className="block text-[14px] text-slate-500 mt-1">{text}</span>
                  </span>
                  <ArrowRight className={cn("w-4 h-4 transition-all duration-500", i === active ? "text-[#B8741A] translate-x-1" : "text-slate-400")} />
                  <span aria-hidden="true" className={cn("absolute left-0 bottom-[-1px] h-px bg-[#B8741A] transition-all duration-700", i === active ? "w-full" : "w-0")} />
                </a>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export const PlatformPage: React.FC = () => (
  <>
    <PlatformHero />

    <CapabilityIndex />

    <Chapter
      id="storefront"
      index={1}
      eyebrow={STOREFRONT.eyebrow}
      title={STOREFRONT.title}
      accent="on every screen."
      lead={STOREFRONT.lead}
      aside={<ArtPanel Art={CAPABILITY_ART.storefront} />}
    />

    <Chapter
      id="catalogue"
      index={2}
      flip
      eyebrow={DATA_QUALITY.eyebrow}
      title={DATA_QUALITY.title}
      accent="Your Team Can Use."
      lead={DATA_QUALITY.lead}
      aside={
        <Reveal direction="up" delay={0.1} className="lg:sticky lg:top-28">
          <dl className="rounded-[2rem] bg-[#FBF7F1] ring-1 ring-[#EFE4D4] p-6 sm:p-9 divide-y divide-[#EADFCF]">
            {DATA_QUALITY.indicators.map((row) => (
              <div key={row.metric} className="py-5 first:pt-0 last:pb-0">
                <dt className="font-serif text-xl text-[#16130F]">{row.metric}</dt>
                <dd className="text-[14px] text-slate-600 mt-1">{row.tells}</dd>
                <dd className="text-[13px] font-medium text-[#B8741A] mt-2 inline-flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5" /> {row.action}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      }
    />

    <Chapter
      id="bulk-upload"
      index={3}
      eyebrow={BULK_UPLOAD.eyebrow}
      title={BULK_UPLOAD.title}
      accent="One Smarter Workflow."
      lead={BULK_UPLOAD.lead}
      aside={<ArtPanel Art={CAPABILITY_ART.bulk} />}
    >
      <Lines>
        {BULK_UPLOAD.steps.map((s, i) => (
          <Row key={s.title} i={i}>
            <span className="flex items-baseline gap-4">
              <span className="font-serif italic text-[#D9B98A] w-6">{i + 1}</span>
              <span className="text-[15px] font-medium text-[#16130F]">{s.title}</span>
              <span className="ml-auto text-[13px] text-slate-500">{s.text}</span>
            </span>
          </Row>
        ))}
      </Lines>
      <p className="text-[14px] text-slate-500 leading-relaxed mt-6 max-w-xl">{BULK_UPLOAD.benefit}</p>
    </Chapter>

    <Chapter
      id="seo"
      index={4}
      flip
      eyebrow={SEO.eyebrow}
      title={SEO.title}
      accent="Be Discovered."
      lead={SEO.lead}
      aside={<ArtPanel Art={CAPABILITY_ART.seo} />}
    >
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
        {SEO.points.map((p, i) => (
          <li key={p}>
            <Reveal direction="up" delay={0.03 * i} className="flex items-start gap-2.5 text-[14px] text-slate-700">
              <Check className="w-4 h-4 text-[#B8741A] shrink-0 mt-0.5" />
              {p}
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal direction="up" delay={0.2}>
        <blockquote className="mt-10 border-l-2 border-[#D9A95A] pl-5">
          <p className="font-serif italic text-xl text-[#16130F]">{SEO.explainTitle}</p>
          <p className="text-[14px] text-slate-500 leading-relaxed mt-2">{SEO.explain}</p>
        </blockquote>
      </Reveal>
    </Chapter>

    <Chapter
      id="image-studio"
      index={5}
      eyebrow={IMAGE_STUDIO.eyebrow}
      title={IMAGE_STUDIO.title}
      accent="Consistent Look"
      lead={IMAGE_STUDIO.lead}
      aside={<ArtPanel Art={CAPABILITY_ART.imagery} />}
    >
      <Lines>
        {IMAGE_STUDIO.visuals.map((v, i) => (
          <Row key={v.title} i={i}>
            <span className="block text-[15px] font-medium text-[#16130F]">{v.title}</span>
            <span className="block text-[14px] text-slate-500 mt-0.5">{v.text}</span>
          </Row>
        ))}
      </Lines>
      <Reveal direction="up" delay={0.2}>
        <p className="flex items-start gap-3 mt-8 text-[14px] text-slate-600 leading-relaxed max-w-xl">
          <ShieldCheck className="w-5 h-5 text-[#B8741A] shrink-0 mt-0.5" />
          {IMAGE_STUDIO.principle}
        </p>
      </Reveal>
    </Chapter>

    <Chapter
      id="integrations"
      index={6}
      flip
      dark
      eyebrow={INTEGRATIONS.eyebrow}
      title={INTEGRATIONS.title}
      accent="Work Behind It."
      lead={INTEGRATIONS.lead}
      aside={<ArtPanel Art={CAPABILITY_ART.integrations} dark />}
    >
      <Lines dark>
        {INTEGRATIONS.workflows.map((w, i) => (
          <Row key={w.trigger} i={i}>
            <span className="block text-[15px] font-medium text-white">{w.trigger}</span>
            <span className="flex items-start gap-2 text-[14px] text-white/55 mt-1">
              <ArrowRight className="w-3.5 h-3.5 text-[#F0C878] shrink-0 mt-1" />
              {w.action}
            </span>
          </Row>
        ))}
      </Lines>
    </Chapter>

    <Chapter
      id="analytics"
      index={7}
      eyebrow={ANALYTICS.eyebrow}
      title={ANALYTICS.title}
      accent="Clearer View"
      lead={ANALYTICS.lead}
      aside={<ArtPanel Art={CAPABILITY_ART.analytics} />}
    >
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
        {ANALYTICS.modules.map(({ Icon, title, text }, i) => (
          <li key={title} className="border-t border-[#EADFCF]">
            <Reveal direction="up" delay={0.04 * i} className="flex items-start gap-3 py-4">
              <Icon className="w-4 h-4 text-[#B8741A] shrink-0 mt-1" />
              <span>
                <span className="block text-[15px] font-medium text-[#16130F]">{title}</span>
                <span className="block text-[13px] text-slate-500 mt-0.5">{text}</span>
              </span>
            </Reveal>
          </li>
        ))}
      </ul>
    </Chapter>

    <HomeFaq items={PLATFORM_FAQS} eyebrow="FAQs" title="Platform questions, answered" accent="answered" />
  </>
);
