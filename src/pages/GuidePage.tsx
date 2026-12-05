import React from "react";
import { Link, useParams } from "react-router";
import { ArrowRight, Lightbulb } from "lucide-react";
import { Breadcrumbs } from "../components/page/Breadcrumbs";
import { GuideMeta } from "../components/page/GuideMeta";
import { CtaBand } from "../components/page/CtaBand";
import { LinkButton } from "../components/ui/LinkButton";
import { Reveal } from "../components/motion/Reveal";
import { imageSize } from "../assets/images";
import { findGuide, GUIDES, Block } from "../data/resources";
import { NotFoundPage } from "./NotFoundPage";

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const renderBlock = (b: Block, i: number) => {
  switch (b.type) {
    case "h2":
      return (
        <h2 key={i} id={slugify(b.text)} className="font-serif text-2xl sm:text-[1.7rem] font-medium text-slate-900 tracking-tight mt-12 mb-4 scroll-mt-28">
          {b.text}
        </h2>
      );
    case "p":
      return (
        <p key={i} className="text-[16px] sm:text-[17px] text-slate-700 leading-[1.8] mb-5">
          {b.text}
        </p>
      );
    case "ul":
      return (
        <ul key={i} className="mb-6 space-y-2.5">
          {b.items.map((it) => (
            <li key={it} className="flex gap-3 text-[16px] text-slate-700 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B8741A] mt-[0.7em] shrink-0" />
              {it}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} className="mb-6 space-y-3">
          {b.items.map((it, n) => (
            <li key={it} className="flex gap-3 text-[16px] text-slate-700 leading-relaxed">
              <span className="w-6 h-6 rounded-full bg-[#FBF1E4] text-[#B8741A] text-[12px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                {n + 1}
              </span>
              {it}
            </li>
          ))}
        </ol>
      );
    case "tip":
      return (
        <aside key={i} className="my-10 flex gap-4 rounded-2xl bg-[#FBF6EE] border border-[#F0E2CC] p-6">
          <Lightbulb className="w-5 h-5 text-[#B8741A] shrink-0 mt-0.5" />
          <p className="text-[15px] text-slate-800 leading-relaxed font-medium">{b.text}</p>
        </aside>
      );
  }
};

export const GuidePage: React.FC = () => {
  const { slug = "" } = useParams();
  const guide = findGuide(slug);
  if (!guide) return <NotFoundPage />;

  const headings = guide.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  const related = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <article>
        {/* Header */}
        <header className="relative overflow-hidden pt-28 sm:pt-32 pb-10 bg-gradient-to-br from-[#FCFCFD] via-[#FAF7F3] to-[#F3EAE0]">
          <div className="absolute -left-40 top-10 w-[480px] h-[480px] bg-[#EEF1F8]/80 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs />
            <div className="mt-7">
              <GuideMeta guide={guide} />
            </div>
            <h1 className="font-serif text-[2rem] sm:text-5xl font-medium text-[#0F172A] tracking-tight leading-[1.15] mt-5">
              {guide.title}
            </h1>
            <p className="text-[16px] sm:text-lg text-slate-500 leading-relaxed mt-5 max-w-3xl">{guide.description}</p>
          </div>
        </header>

        <div className="bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal direction="up" className="-mt-0 pt-2">
              <div className="aspect-[21/9] rounded-[1.75rem] overflow-hidden shadow-[0_30px_60px_-30px_rgba(15,23,42,0.4)]">
                <img src={guide.image} {...imageSize(guide.image)} alt={guide.imageAlt} className="w-full h-full object-cover" fetchPriority="high" />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 py-12 sm:py-16">
              {/* Body */}
              <div className="lg:col-span-8 max-w-[680px]">{guide.body.map(renderBlock)}</div>

              {/* Sidebar */}
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-28 space-y-6">
                  {headings.length > 2 && (
                    <nav aria-label="On this page" className="hidden lg:block rounded-2xl border border-slate-200/80 p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">On this page</p>
                      <ul className="mt-4 space-y-2.5">
                        {headings.map((h) => (
                          <li key={h.text}>
                            <a href={`#${slugify(h.text)}`} className="text-[13px] text-slate-500 hover:text-[#B8741A] transition-colors leading-snug block">
                              {h.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  )}
                  <div className="rounded-2xl bg-[#0D111C] p-6 text-white">
                    <p className="font-serif text-xl font-medium leading-snug">Launch your jewellery store with Aristocarat</p>
                    <p className="text-[13px] text-slate-400 mt-2 leading-relaxed">Website, admin panel and CRM — set up with help from our team.</p>
                    <LinkButton to="/book-a-demo" variant="light" className="mt-5 w-full">
                      Book a Demo
                    </LinkButton>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-[#FBF8F3] py-14 sm:py-20" aria-labelledby="related-heading">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="related-heading" className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 mb-8">
              More guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {related.map((g) => (
                <Link
                  key={g.slug}
                  to={g.path}
                  className="group flex gap-5 rounded-2xl bg-white p-4 border border-[#F0E6D8] hover:shadow-md transition-shadow"
                >
                  <img src={g.image} {...imageSize(g.image)} alt="" loading="lazy" className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0" />
                  <div className="min-w-0 py-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-[#B8741A]">{g.category}</span>
                    <h3 className="font-serif text-lg font-medium text-slate-900 leading-snug mt-1 group-hover:text-[#B8741A] transition-colors">
                      {g.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[12px] text-slate-500 mt-2">
                      {g.readMinutes} min read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
};
