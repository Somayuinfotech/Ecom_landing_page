import React from "react";
import { Badge } from "../ui/Badge";
import { Reveal } from "../motion/Reveal";
import { cn } from "../../utils/cn";

const TONES = {
  white: "bg-white",
  ivory: "bg-[#FBF8F3]",
  mist: "bg-gradient-to-b from-[#F8F9FC] to-[#F4F6FA]",
  lavender: "bg-gradient-to-b from-[#F7F7FB] to-[#F2F0FA]",
  dark: "bg-gradient-to-br from-[#0D111C] via-[#16121A] to-[#2A1C14] text-white",
};

interface SectionProps {
  id?: string;
  tone?: keyof typeof TONES;
  className?: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ id, tone = "white", className, children }) => (
  <section id={id} className={cn("relative py-16 sm:py-24 overflow-hidden", TONES[tone], className)}>
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
  </section>
);

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  lead,
  align = "left",
  dark = false,
  className,
}) => (
  <div className={cn(align === "center" ? "max-w-2xl mx-auto text-center" : "max-w-2xl", "mb-10 sm:mb-14", className)}>
    {eyebrow && (
      <Reveal direction="down" delay={0.05}>
        <Badge variant={dark ? "dark" : "pink"}>{eyebrow}</Badge>
      </Reveal>
    )}
    <Reveal direction="up" delay={0.1}>
      <h2
        className={cn(
          "font-serif text-3xl sm:text-[2.4rem] font-medium tracking-tight leading-[1.15]",
          eyebrow && "mt-4",
          dark ? "text-white" : "text-[#0F172A]"
        )}
      >
        {title}
      </h2>
    </Reveal>
    {lead && (
      <Reveal direction="up" delay={0.15}>
        <p className={cn("text-[15px] leading-relaxed mt-4", dark ? "text-slate-300" : "text-slate-500")}>{lead}</p>
      </Reveal>
    )}
  </div>
);
