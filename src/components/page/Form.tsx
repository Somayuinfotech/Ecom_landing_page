import React from "react";
import { ChevronDown } from "lucide-react";
import { SITE } from "../../seo/site";
import { cn } from "../../utils/cn";

export const inputCls =
  "w-full h-12 px-4 text-[15px] text-slate-900 rounded-xl border border-slate-300 bg-white placeholder:text-slate-400 focus:outline-none focus:border-[#0F172A] focus:ring-1 focus:ring-[#0F172A] transition-colors";

export const getInputCls = (hasError?: boolean) =>
  cn(
    "w-full h-12 px-4 text-[15px] rounded-xl bg-white placeholder:text-slate-400 focus:outline-none transition-colors",
    hasError
      ? "border-2 border-rose-500 bg-rose-50/40 text-rose-950 focus:border-rose-600 focus:ring-1 focus:ring-rose-400/40"
      : "border border-slate-300 text-slate-900 focus:border-[#0F172A] focus:ring-1 focus:ring-[#0F172A]"
  );

export const Field: React.FC<{
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ id, label, error, className = "", children }) => (
  <div className={className}>
    <label htmlFor={id} className="block text-[13px] font-medium text-slate-700 mb-1.5">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-[12px] font-medium text-rose-600">
        {error}
      </p>
    )}
  </div>
);

export const Select: React.FC<
  React.SelectHTMLAttributes<HTMLSelectElement> & { options: string[]; error?: string }
> = ({ options, error, className = "", ...props }) => (
  <div className="relative">
    <select {...props} className={cn(getInputCls(Boolean(error)), "appearance-none pr-10 cursor-pointer", className)}>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
    <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
  </div>
);

export const BUSINESS_TYPE_OPTIONS = ["Retailer", "Wholesaler", "Manufacturer", "Other"];

/** Consent / privacy acknowledgement shown on every data-collection form. */
export const ConsentField: React.FC<{
  id: string;
  checked: boolean;
  error?: string;
  onChange: (checked: boolean) => void;
}> = ({ id, checked, error, onChange }) => (
  <div>
    <label htmlFor={id} className="flex items-start gap-3 text-[13px] text-slate-600 leading-relaxed cursor-pointer">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className={cn(
          "mt-0.5 w-4 h-4 rounded border-slate-300 accent-[#0F172A] shrink-0",
          error && "border-rose-500 ring-2 ring-rose-400"
        )}
      />
      <span>
        I agree that Aristocarat may use these details to respond to my enquiry
        {SITE.legal.privacy ? (
          <>
            , as described in the{" "}
            <a href={SITE.legal.privacy} className="font-medium text-slate-900 underline underline-offset-2">
              privacy policy
            </a>
            {SITE.legal.terms && (
              <>
                {" "}and{" "}
                <a href={SITE.legal.terms} className="font-medium text-slate-900 underline underline-offset-2">
                  terms
                </a>
              </>
            )}
          </>
        ) : null}
        .
      </span>
    </label>
    {error && (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-[12px] font-medium text-rose-600">
        {error}
      </p>
    )}
  </div>
);

/** Error shown when a submission fails, so the visitor can retry. */
export const SubmitError: React.FC = () => (
  <p role="alert" className="mt-4 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-[13px] text-rose-700">
    Sorry, we couldn't send your request. Please check your connection and try again.
  </p>
);
