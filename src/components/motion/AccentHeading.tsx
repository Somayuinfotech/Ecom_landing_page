import React from "react";
import { motion, type Variants } from "motion/react";
import { useReducedMotion } from "./useReducedMotion";
import { cn } from "../../utils/cn";

interface AccentHeadingProps {
  text: string;
  /** Part of `text` set in gold italics with a hand-drawn underline. */
  accent?: string;
  /** Start the accent on its own line. */
  breakBeforeAccent?: boolean;
  as?: "h2" | "h3";
  dark?: boolean;
  className?: string;
}

const word: Variants = {
  hidden: { opacity: 0, y: "0.6em", rotateX: -70, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const underline: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, delay: 0.25, ease: "easeInOut" } },
};

/** Serif section heading that rises word by word, with an optional gold italic accent. */
export const AccentHeading: React.FC<AccentHeadingProps> = ({
  text,
  accent,
  breakBeforeAccent = false,
  as = "h2",
  dark = false,
  className,
}) => {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const at = accent ? text.indexOf(accent) : -1;
  const before = at >= 0 ? text.slice(0, at) : text;
  const after = at >= 0 ? text.slice(at + accent!.length) : "";

  const words = (s: string, keyPrefix: string) =>
    s
      .split(" ")
      .filter(Boolean)
      .map((w, i) => (
        <React.Fragment key={`${keyPrefix}${i}`}>
          <motion.span variants={word} className="inline-block origin-bottom will-change-transform">
            {w}
          </motion.span>{" "}
        </React.Fragment>
      ));

  return (
    <Tag
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.06 }}
      className={cn(
        "font-serif font-medium tracking-tight leading-[1.15] [perspective:600px]",
        dark ? "text-white" : "text-[#16130F]",
        className
      )}
    >
      {words(before, "b")}
      {accent && breakBeforeAccent && <br />}
      {accent && (
        <motion.span variants={word} className="relative inline-block italic text-[#B8741A] origin-bottom">
          {accent}
          <svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute left-0 -bottom-1 w-full h-[0.3em] overflow-visible">
            <motion.path
              variants={underline}
              d="M2 8 C 50 2, 120 2, 198 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </motion.span>
      )}
      {after && <> {words(after, "a")}</>}
    </Tag>
  );
};

/** Small uppercase label above a section heading. */
export const Eyebrow: React.FC<{ children: React.ReactNode; dark?: boolean; className?: string }> = ({ children, dark, className }) => (
  <motion.p
    initial={{ opacity: 0, letterSpacing: "0.5em" }}
    whileInView={{ opacity: 1, letterSpacing: "0.24em" }}
    viewport={{ once: true }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    className={cn("text-[10px] sm:text-[11px] font-semibold uppercase", dark ? "text-[#D9B676]" : "text-[#8A6A3E]", className)}
  >
    {children}
  </motion.p>
);
