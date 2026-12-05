import React from "react";
import { Link } from "react-router";
import { LinkButton } from "../components/ui/LinkButton";

const POPULAR = [
  { label: "Platform", to: "/platform" },
  { label: "Showcase", to: "/showcase" },
  { label: "Pricing", to: "/pricing" },
  { label: "Resources", to: "/resources" },
];

export const NotFoundPage: React.FC = () => (
  <section className="relative overflow-hidden min-h-[80vh] flex items-center pt-28 pb-20 bg-gradient-to-br from-[#FCFCFD] via-[#FAF7F3] to-[#F3EAE0]">
    <div className="absolute right-[10%] top-1/3 w-[420px] h-[420px] bg-[#E9E3FA]/60 rounded-full blur-3xl pointer-events-none" />
    <div className="relative max-w-2xl mx-auto px-4 text-center">
      <p className="font-serif text-[7rem] sm:text-[9rem] leading-none text-gold-gradient">404</p>
      <h1 className="font-serif text-3xl sm:text-4xl font-medium text-slate-900 mt-4">This page has gone missing</h1>
      <p className="text-[15px] text-slate-500 mt-4">The page you're looking for doesn't exist or has moved.</p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <LinkButton to="/">Back to home</LinkButton>
        <LinkButton to="/contact" variant="outline" arrow={false}>
          Contact us
        </LinkButton>
      </div>
      <div className="mt-10 text-[13px] text-slate-500">
        Popular pages:{" "}
        {POPULAR.map((p, i) => (
          <React.Fragment key={p.to}>
            <Link to={p.to} className="text-slate-800 underline underline-offset-2 hover:text-[#B8741A]">
              {p.label}
            </Link>
            {i < POPULAR.length - 1 && " · "}
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);
