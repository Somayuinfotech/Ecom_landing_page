import React from "react";
import { Plus } from "lucide-react";

/**
 * Accessible FAQ accordion built on <details>/<summary>, so every answer
 * is present in the HTML for search engines and works without JavaScript.
 */
export const FaqList: React.FC<{ items: { q: string; a: string }[] }> = ({ items }) => (
  <div className="divide-y divide-slate-200 border-y border-slate-200">
    {items.map((f) => (
      <details key={f.q} className="group py-1">
        <summary className="flex items-center justify-between gap-6 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
          <h3 className="text-[15px] font-medium text-slate-900">{f.q}</h3>
          <span className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center shrink-0 text-slate-600 transition-all group-open:rotate-45 group-open:bg-[#0F172A] group-open:text-white group-open:border-[#0F172A]">
            <Plus className="w-4 h-4" />
          </span>
        </summary>
        <p className="text-[14px] text-slate-600 leading-relaxed pb-5 pr-12">{f.a}</p>
      </details>
    ))}
  </div>
);
