import type { LucideIcon } from "lucide-react";
import { Store, Layers, Search, ImageIcon, Workflow, BarChart3 } from "lucide-react";
import { FAQ } from "./faqs";

/** Homepage copy (blueprint sections 04-05). */

export const HERO = {
  eyebrow: "BUILT EXCLUSIVELY FOR THE JEWELLERY INDUSTRY",
  title: "Your Jewellery Business Deserves More Than Just a Website.",
  lead: "Aristocarat is a jewellery website and digital commerce platform for retail jewellers, wholesalers and manufacturers. Build your brand, showcase your collections, get discovered online and connect with customers.",
  primaryCta: "Explore the Live Demo",
  secondaryCta: "Find Your Solution",
  trustLine: ["For Retail Jewellers", "Wholesalers", "Manufacturers"],
};

/**
 * Text that appears over the scroll-driven hero film, after the opening H1 block.
 * `at` is the point in the hero's scroll (0 = top, 1 = end) where the beat is fully visible.
 */
export const HERO_BEATS = [
  {
    at: 0.36,
    eyebrow: "Storefront",
    title: "Every Collection, Presented the Way It Deserves.",
    text: "A storefront built around how jewellery is discovered - by collection, metal, occasion and style.",
  },
  {
    at: 0.6,
    eyebrow: "Catalogue & imagery",
    title: "Upload in Bulk. Present It Like a Studio.",
    text: "Bulk product upload and image workflows keep large catalogues consistent without the repetitive work.",
  },
  {
    at: 0.84,
    eyebrow: "Discoverability",
    title: "Get Found by the Customers Looking for You.",
    text: "SEO foundations on every product and collection page help your designs surface in search.",
  },
];

export const HERO_FINALE = {
  title: "See It in a Live Storefront.",
  cta: "Explore the Live Demo",
  secondary: "Book a Demo",
};

export const CHALLENGE = {
  eyebrow: "The challenge",
  title: "Jewellery is your business. Digital growth should be simpler.",
  lead: "Your designs, collections and customer relationships are valuable. Your digital tools should help you present them beautifully and manage the work behind them - not create more repetitive tasks.",
  points: [
    "Collections spread across images, spreadsheets and chats are difficult to keep consistent.",
    "A generic website may not reflect the way jewellery buyers browse, compare and enquire.",
    "Manual product uploads and repetitive edits consume time that could be spent on customers.",
    "Being online is only the beginning; customers also need a clear next step.",
  ],
};

export interface Capability {
  Icon: LucideIcon;
  /** Short card label on the homepage. */
  label: string;
  tagline: string;
  title: string;
  text: string;
  /** Section on /platform that explains it in detail. */
  anchor: string;
}

export const WORKFLOWS = {
  eyebrow: "Powerful features",
  title: "From product data to customer discovery - bring the journey together.",
  items: [
    { Icon: Store, label: "Storefront", tagline: "Your brand, your store, your story.", title: "Create your storefront", text: "Present your brand and collections through a mobile-friendly website built for jewellery discovery.", anchor: "storefront" },
    { Icon: Layers, label: "Bulk Tools", tagline: "Upload, manage, update - at scale.", title: "Work smarter with bulk tools", text: "Upload or update large product sets in batches to reduce repetitive manual work.", anchor: "bulk-upload" },
    { Icon: Search, label: "SEO Foundations", tagline: "Get found, grow organically.", title: "Get discovered online", text: "Build on-page and technical SEO foundations so product and category pages are easier for search engines to understand.", anchor: "seo" },
    { Icon: ImageIcon, label: "Product Imagery", tagline: "High quality visuals that sell.", title: "Create better product imagery", text: "Use supported background creation and ecommerce-ready image workflows to standardise product presentation.", anchor: "image-studio" },
    { Icon: Workflow, label: "Integrations", tagline: "Connect your existing tools and workflows.", title: "Connect your workflows", text: "Explore API and messaging integrations for enquiries, notifications and supported operational automation.", anchor: "integrations" },
    { Icon: BarChart3, label: "Analytics", tagline: "Better insights. Smarter decisions.", title: "Make better decisions", text: "Use available dashboards and charts to understand catalogue, enquiry and performance trends.", anchor: "analytics" },
  ] satisfies Capability[],
};

export const BUSINESS_TYPES = {
  eyebrow: "Solutions",
  title: "Built around your business type",
  items: [
    { slug: "retail-jewellers", audience: "Retail", title: "Make your showroom discoverable online.", text: "Present collections, answer product questions and encourage enquiries or visits.", cta: "Explore Retail" },
    { slug: "jewellery-wholesalers", audience: "Wholesale", title: "Make your catalogue easier for trade buyers to explore.", text: "Organise ranges and create a clearer route for trade enquiries.", cta: "Explore Wholesale" },
    { slug: "jewellery-manufacturers", audience: "Manufacturing", title: "Turn your portfolio into a business development channel.", text: "Showcase capabilities and designs to prospective retail and trade partners.", cta: "Explore Manufacturing" },
  ],
};

export const SHOW_BEFORE_TELL = {
  eyebrow: "See it in action",
  title: "Do not just imagine your jewellery website. Explore one.",
  lead: "Browse a sample storefront and see how products, collections, navigation and customer actions can work together. Use the demo to understand the experience before choosing a plan.",
  cta: "Explore the Demo Storefront",
  /** Copy for the scroll-driven "Imagine / Explore" sequence on the homepage. */
  opening: ["Do not just imagine", "your jewellery website."],
  sides: [
    { word: "Imagine", text: "Picturing your collections online, one product at a time." },
    { word: "Explore", text: "A real storefront you can browse before you decide." },
  ],
  statement: ["Explore one.", "A real storefront,", "before you decide."],
  closing: ["Browse the collections.", "Try the journey.", "Then choose."],
};

export const FINAL_CTA = {
  title: "Your next customer could be looking for you online.",
  text: "Give your jewellery business a digital presence designed to showcase your work, communicate your value and make it easier for people to connect with you.",
  cta: "Book Your Personalised Demo",
  eyebrow: "Let's grow together",
};

/** The dark strip directly under the hero. `anchor` is the matching section on /platform. */
export const FEATURE_STRIP = [
  { key: "storefront", title: "Storefront", text: "Beautiful & customisable", anchor: "storefront" },
  { key: "bulk", title: "Bulk Tools", text: "Manage at scale", anchor: "bulk-upload" },
  { key: "seo", title: "Get Discovered", text: "Boost your visibility", anchor: "seo" },
  { key: "imagery", title: "Product Imagery", text: "Stunning visuals, better sales", anchor: "image-studio" },
] as const;

export const HOME_FAQ_HEADER = {
  eyebrow: "Frequently asked questions",
  title: "Everything you need to know",
};

/** Answer-bank questions reused on the homepage. */
export const HOME_FAQS = [FAQ.jewelleryFocus, FAQ.bulkUpload, FAQ.seo, FAQ.cost];
