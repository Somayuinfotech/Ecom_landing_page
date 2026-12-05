import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CLIENT_PROJECTS } from "../../data/projects";
import { SITE } from "../../seo/site";
import { cn } from "../../utils/cn";
import { imageSize } from "../../assets/images";

const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

interface DemoPreviewProps {
  href?: string;
  /** Show the phone screenshot overlapping the browser window. */
  withPhone?: boolean;
  dark?: boolean;
  className?: string;
  eager?: boolean;
}

/**
 * Real screenshot of the demo storefront in a browser frame, labelled as a demo with sample data.
 * The full-page screenshot scrolls slowly on hover so visitors can flip through it.
 */
export const DemoPreview: React.FC<DemoPreviewProps> = ({
  href = SITE.demoUrl,
  withPhone = false,
  dark = false,
  className,
  eager = false,
}) => {
  const demo = CLIENT_PROJECTS[0];
  if (!demo) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open the demo storefront in a new tab"
      className={cn("group relative block", withPhone && "pr-10 sm:pr-16 pb-10", className)}
    >
      <div
        className={cn(
          "rounded-xl overflow-hidden shadow-[0_24px_60px_-12px_rgba(15,23,42,0.25)]",
          dark ? "ring-1 ring-white/10" : "bg-white ring-1 ring-slate-900/5"
        )}
      >
        <div className={cn("flex items-center gap-3 px-3.5 h-9 border-b", dark ? "bg-[#1B1A22] border-white/5" : "bg-[#F3F1EE] border-slate-200/70")}>
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div
            className={cn(
              "flex-1 max-w-xs mx-auto h-5 rounded-md text-[10px] flex items-center justify-center gap-2 truncate px-2",
              dark ? "bg-white/5 text-slate-400" : "bg-white/90 text-slate-500"
            )}
          >
            {hostOf(href)}
            <span className="px-1.5 rounded bg-[#E4DEFA] text-[8px] font-semibold uppercase text-[#4B3FA0]">Demo</span>
          </div>
          <ArrowUpRight className={cn("w-4 h-4 transition-colors", dark ? "text-slate-500 group-hover:text-white" : "text-slate-400 group-hover:text-slate-900")} />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-white [container-type:size]">
          <img
            src={demo.desktopShot}
            {...imageSize(demo.desktopShot)}
            alt="Aristocarat demo jewellery storefront with sample products"
            loading={eager ? "eager" : "lazy"}
            className="absolute inset-x-0 top-0 w-full h-auto transition-transform duration-[7000ms] ease-in-out group-hover:translate-y-[calc(-100%+100cqh)]"
          />
          <span className="absolute left-3 bottom-3 px-2.5 py-1 rounded-full bg-[#0F172A]/85 text-white text-[10px] font-medium backdrop-blur-sm">
            Demo storefront · Sample data
          </span>
        </div>
      </div>

      {withPhone && demo.mobileShot && (
        <div className="absolute right-0 bottom-0 w-[26%] min-w-[110px] rounded-[1.6rem] bg-[#111827] p-1.5 shadow-[0_24px_50px_-10px_rgba(15,23,42,0.45)] transition-transform duration-500 group-hover:-translate-y-2">
          <div className="relative rounded-[1.25rem] overflow-hidden aspect-[390/844] bg-white">
            <img
              src={demo.mobileShot}
              {...imageSize(demo.mobileShot)}
              alt="Demo storefront on mobile"
              loading={eager ? "eager" : "lazy"}
              className="w-full h-full object-cover object-top"
            />
            <span className="absolute top-1.5 left-1/2 -translate-x-1/2 w-14 h-3.5 rounded-full bg-[#111827]" />
          </div>
        </div>
      )}
    </a>
  );
};
