import React from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "../../utils/cn";

interface LinkButtonProps {
  to: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "light" | "gold";
  /** Opens in a new tab with an external-link arrow. */
  external?: boolean;
  arrow?: boolean;
  className?: string;
}

const styles = {
  primary: "bg-[#0F172A] text-white hover:bg-slate-800 shadow-sm",
  outline: "border border-[#E3D3BF] bg-white/70 text-slate-800 hover:bg-white hover:border-[#D2BB9C]",
  light: "bg-white text-[#0F172A] hover:bg-[#FBF6EE]",
  gold: "relative overflow-hidden bg-gradient-to-r from-[#F7E1A8] via-[#EFC97A] to-[#F7E1A8] bg-[length:200%_100%] bg-left hover:bg-right text-[#1A1408] font-semibold shadow-[0_12px_35px_-10px_rgba(240,200,120,0.6)] transition-[background-position,box-shadow] duration-700",
};

/** A router link (or external link) styled like a button. */
export const LinkButton: React.FC<LinkButtonProps> = ({
  to,
  children,
  variant = "primary",
  external = false,
  arrow = true,
  className,
}) => {
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8741A] focus-visible:ring-offset-2",
    styles[variant],
    className
  );
  const icon = external ? (
    <ArrowUpRight className="w-3.5 h-3.5" />
  ) : (
    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
  );

  return external ? (
    <a href={to} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
      {arrow && icon}
    </a>
  ) : (
    <Link to={to} className={cls}>
      {children}
      {arrow && icon}
    </Link>
  );
};
