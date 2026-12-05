import type { LucideIcon } from "lucide-react";
import { Store, Truck, Hammer, Info, HelpCircle, Mail } from "lucide-react";
import { SOLUTIONS } from "./solutions";

export interface NavChild {
  label: string;
  to: string;
  text: string;
  Icon: LucideIcon;
}

export interface NavItem {
  label: string;
  to?: string;
  children?: NavChild[];
}

const SOLUTION_ICONS: Record<string, LucideIcon> = {
  "retail-jewellers": Store,
  "jewellery-wholesalers": Truck,
  "jewellery-manufacturers": Hammer,
};

/** Primary navigation order: Platform | Solutions | Showcase | Pricing | Resources | About | [Book a Demo] */
export const PRIMARY_NAV: NavItem[] = [
  { label: "Platform", to: "/platform" },
  {
    label: "Solutions",
    children: SOLUTIONS.map((s) => ({
      label: s.label,
      to: s.path,
      text: s.menuText,
      Icon: SOLUTION_ICONS[s.slug] ?? Store,
    })),
  },
  { label: "Showcase", to: "/showcase" },
  { label: "Pricing", to: "/pricing" },
  { label: "Resources", to: "/resources" },
  {
    label: "About",
    children: [
      { label: "About us", to: "/about", text: "Who we are and what we build", Icon: Info },
      { label: "FAQs", to: "/faqs", text: "Answers to common questions", Icon: HelpCircle },
      { label: "Contact", to: "/contact", text: "Sales, partnerships and support", Icon: Mail },
    ],
  },
];
