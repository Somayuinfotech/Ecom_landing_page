import React from "react";
import { Link } from "react-router";
import { ArrowUpRight, MoveRight } from "lucide-react";
import { Logo } from "../ui/Logo";
import { SOLUTIONS } from "../../data/solutions";
import { SITE, CONTACT } from "../../seo/site";

const SOCIAL_PATHS: Record<keyof typeof SITE.social, string> = {
  linkedin: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  youtube: "M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z",
  x: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
};

const SOCIAL_LABELS: Record<keyof typeof SITE.social, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  youtube: "YouTube",
  x: "X",
};

const COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Platform", to: "/platform" },
      { label: "Showcase", to: "/showcase" },
      { label: "Pricing", to: "/pricing" },
      { label: "Book a Demo", to: "/book-a-demo" },
    ],
  },
  {
    title: "Solutions",
    links: SOLUTIONS.map((s) => ({ label: s.label, to: s.path })),
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "FAQs", to: "/faqs" },
      { label: "Resources", to: "/resources" },
    ],
  },
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 pb-10 border-b border-slate-100">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <Logo size="lg" tagline={SITE.tagline} />
            <p className="text-[13px] text-slate-500 leading-relaxed mt-5 max-w-xs">
              A digital commerce platform built for retail jewellers, wholesalers and manufacturers.
            </p>
            {(CONTACT.email || CONTACT.phone) && (
              <div className="mt-4 space-y-1 text-[13px]">
                {CONTACT.email && (
                  <a href={`mailto:${CONTACT.email}`} className="block text-slate-700 hover:text-[#B8741A]">
                    {CONTACT.email}
                  </a>
                )}
                {CONTACT.phone && (
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="block text-slate-700 hover:text-[#B8741A]">
                    {CONTACT.phone}
                  </a>
                )}
              </div>
            )}
            <div className="flex items-center gap-5 mt-6">
              {(Object.keys(SITE.social) as (keyof typeof SITE.social)[])
                .filter((k) => SITE.social[k])
                .map((k) => (
                  <a
                    key={k}
                    href={SITE.social[k]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={SOCIAL_LABELS[k]}
                    className={`w-6 h-6 flex items-center justify-center transition-colors hover:text-[#B8741A] ${
                      k === "x" ? "text-[#C98A3E]" : "text-[#0F172A]"
                    }`}
                  >
                    <svg className={k === "x" ? "w-4 h-4 fill-current" : "w-[18px] h-[18px] fill-current"} viewBox="0 0 24 24" aria-hidden="true">
                      <path d={SOCIAL_PATHS[k]} />
                    </svg>
                  </a>
                ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="md:col-span-2">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-[13px] text-slate-500 hover:text-[#B8741A] transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Demo store */}
          <div className="col-span-2 md:col-span-2">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">Try it</h2>
            <a
              href={SITE.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[13px] text-slate-500 hover:text-[#B8741A] transition-colors"
            >
              <span className="px-1.5 py-0.5 rounded bg-[#ECE8FB] text-[10px] font-semibold uppercase tracking-wide text-[#4B3FA0]">Demo</span>
              Demo store
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-3">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Smarter Business. Brighter Future.</span>
            <MoveRight className="w-4 h-4 text-[#C98A3E]" />
          </div>
        </div>
      </div>
    </footer>
  );
};
