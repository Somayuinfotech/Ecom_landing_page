import React from "react";
import { Link, useLocation } from "react-router";
import { ChevronRight } from "lucide-react";
import { getRouteMeta } from "../../seo/pages";

/** Visible breadcrumb trail for the current route (matches the BreadcrumbList structured data). */
export const Breadcrumbs: React.FC<{ tone?: "light" | "dark" }> = ({ tone = "light" }) => {
  const { pathname } = useLocation();
  const crumbs = getRouteMeta(pathname).crumbs;
  if (!crumbs) return null;

  const muted = tone === "dark" ? "text-white/60 hover:text-white" : "text-slate-500 hover:text-slate-900";
  const current = tone === "dark" ? "text-white" : "text-slate-800";

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[12px]">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.name} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={`${current} font-medium line-clamp-1`}>
                  {c.name}
                </span>
              ) : c.path ? (
                <Link to={c.path} className={`${muted} transition-colors`}>
                  {c.name}
                </Link>
              ) : (
                <span className={muted.split(" ")[0]}>{c.name}</span>
              )}
              {!last && <ChevronRight className={`w-3 h-3 ${tone === "dark" ? "text-white/40" : "text-slate-400"}`} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
