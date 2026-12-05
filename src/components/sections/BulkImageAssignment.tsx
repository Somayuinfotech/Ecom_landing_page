import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, FileImage, Layers3, Upload, WandSparkles } from "lucide-react";
import { IMAGES } from "../../assets/images";
import { AccentHeading, Eyebrow } from "../motion/AccentHeading";
import { Reveal } from "../motion/Reveal";
import { useReducedMotion } from "../motion/useReducedMotion";
import { LinkButton } from "../ui/LinkButton";

const FILES = [
  { src: IMAGES.ringOnStone, code: "AR-2048", product: "Solitaire ring" },
  { src: IMAGES.roseGoldChoker, code: "NK-1182", product: "Rose gold choker" },
  { src: IMAGES.luxuryRingBox, code: "ER-6301", product: "Diamond studs" },
];

/** Shows how batches of jewellery images are matched to existing products by design code/SKU. */
export const BulkImageAssignment: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#111113] py-16 text-white sm:py-24 lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_50%,rgba(150,103,49,0.2),transparent_42%),linear-gradient(115deg,#111113,#191510_70%,#21180F)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A95A]/35 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <Eyebrow dark>Product imagery, at scale</Eyebrow>
          <AccentHeading dark text="A whole collection. Matched in moments." accent="Matched in moments." className="mt-4 text-[2.1rem] sm:text-[2.7rem] [&_.italic]:text-[#F0C878]" />
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/65">
              Upload your jewellery photos together, then assign the batch to the right products by design code. Images with matching SKUs join their product galleries in one action.
            </p>
          </Reveal>

          <div className="mt-8 space-y-4">
            {[
              { Icon: Upload, title: "Upload the image batch", text: "Select multiple product photos at once." },
              { Icon: WandSparkles, title: "Match by design code", text: "Use the code in each filename, or choose a product." },
              { Icon: Check, title: "Assign in one action", text: "Matched photos are added to the correct product galleries." },
            ].map(({ Icon, title, text }, i) => (
              <motion.div key={title} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ delay: reduce ? 0 : 0.18 + i * 0.12, duration: 0.55 }} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D9A95A]/25 bg-[#D9A95A]/10 text-[#E8C47E]"><Icon className="h-4 w-4" /></span>
                <span><span className="block text-[13px] font-semibold text-white/90">{title}</span><span className="mt-1 block text-[12px] leading-relaxed text-white/50">{text}</span></span>
              </motion.div>
            ))}
          </div>

          <Reveal delay={0.45} className="mt-8">
            <LinkButton to="/platform#bulk-upload" variant="gold" className="px-6 py-3.5">Explore bulk tools <ArrowRight className="h-3.5 w-3.5" /></LinkButton>
          </Reveal>
          <p className="mt-4 text-[11px] text-white/40">Images without a matching product stay ready for review.</p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative mx-auto max-w-[700px] rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-4 shadow-[0_35px_100px_-45px_rgba(0,0,0,0.9)] backdrop-blur sm:rounded-[2rem] sm:p-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9A95A]/12 text-[#E8C47E]"><Layers3 className="h-5 w-5" /></span>
                <span><span className="block text-[12px] font-semibold text-white/90">Bulk image assignment</span><span className="mt-0.5 block text-[10px] text-white/45">3 of 3 design codes matched</span></span>
              </div>
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-200">Ready</span>
            </div>

            <div className="relative mt-5 grid grid-cols-3 gap-2.5 sm:gap-4">
              {FILES.map((file, i) => (
                <motion.div key={file.code} initial={{ opacity: 0, y: 16, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: reduce ? 0 : 0.18 + i * 0.12, duration: 0.55 }} className="overflow-hidden rounded-xl border border-white/10 bg-[#151413] sm:rounded-2xl">
                  <div className="relative aspect-square overflow-hidden bg-[#28221A]">
                    <img src={file.src} alt={file.product} loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur"><FileImage className="h-3 w-3" /></span>
                    <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-[#102016] shadow-lg"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                  </div>
                  <div className="p-2.5 sm:p-3">
                    <p className="truncate font-mono text-[9px] font-semibold tracking-wide text-[#E8C47E] sm:text-[10px]">{file.code}.jpg</p>
                    <p className="mt-1 truncate text-[10px] text-white/55 sm:text-[11px]">{file.product}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="relative my-5 flex items-center justify-center" aria-hidden="true">
              <span className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D9A95A]/40 to-transparent" />
              <motion.span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#D9A95A]/30 bg-[#21190F] text-[#E8C47E] shadow-[0_0_28px_rgba(217,169,90,0.2)]"
                animate={reduce ? undefined : { scale: [1, 1.08, 1], rotate: [0, 90, 180, 270, 360] }} transition={{ scale: { duration: 2.8, repeat: Infinity }, rotate: { duration: 18, repeat: Infinity, ease: "linear" } }}><ArrowRight className="h-4 w-4" /></motion.span>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0F0F10]/75 p-3 sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">Matched products</span>
                <span className="text-[9px] text-white/35">Exact design code / SKU</span>
              </div>
              <div className="space-y-2">
                {FILES.map((file, i) => (
                  <motion.div key={file.code} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: reduce ? 0 : 0.45 + i * 0.12, duration: 0.45 }} className="flex items-center gap-2.5 rounded-xl bg-white/[0.045] px-2.5 py-2 sm:gap-3 sm:px-3">
                    <img src={file.src} alt="" loading="lazy" className="h-8 w-8 rounded-lg object-cover sm:h-9 sm:w-9" />
                    <span className="min-w-0 flex-1"><span className="block truncate text-[10px] font-medium text-white/85">{file.product}</span><span className="mt-0.5 block text-[9px] text-white/40">SKU {file.code} · image added</span></span>
                    <span className="flex items-center gap-1 text-[9px] font-medium text-emerald-200"><Check className="h-3 w-3" /> Assigned</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8C47E]/25 bg-[#20180F] text-[#E8C47E] shadow-xl sm:-right-4 sm:-top-4"
              animate={reduce ? undefined : { y: [0, -6, 0], rotate: [0, 7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><WandSparkles className="h-5 w-5" /></motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
