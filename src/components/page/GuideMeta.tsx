import React from "react";
import { Clock } from "lucide-react";
import type { Guide } from "../../data/resources";

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/** Category pill, read time and last-updated date for a guide. */
export const GuideMeta: React.FC<{ guide: Guide; light?: boolean }> = ({ guide, light }) => (
  <div className={`flex flex-wrap items-center gap-3 text-[12px] ${light ? "text-white/75" : "text-slate-500"}`}>
    <span
      className={`px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide text-[10px] ${
        light ? "bg-white/15 text-white" : "bg-[#FBF1E4] text-[#B8741A]"
      }`}
    >
      {guide.category}
    </span>
    <span className="inline-flex items-center gap-1">
      <Clock className="w-3.5 h-3.5" />
      {guide.readMinutes} min read
    </span>
    <time dateTime={guide.updated}>Updated {formatDate(guide.updated)}</time>
  </div>
);
