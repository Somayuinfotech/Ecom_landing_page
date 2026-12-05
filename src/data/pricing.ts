/**
 * Pricing plans and comparison matrix for Aristocarat.
 * Standardised tier-based plans with transparent one-time platform pricing and optional maintenance.
 */

export interface Plan {
  id: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  tagline: string;
  bestFor: string;
  oneTimePrice: string;
  oneTimePriceRaw: number;
  taxNote: string;
  maintenanceFee: string;
  maintenanceNote: string;
  productLimit: string;
  usersLocations: string;
  supportLevel: string;
  features: string[];
  ctaLabel: string;
  ctaParam: string;
  deliveryTime: string;
}

export const PLANS: Plan[] = [
  {
    id: "essential",
    name: "Essential",
    badge: "Foundational Tier",
    isPopular: false,
    tagline: "Premier digital commerce and catalogue foundation for independent jewellery boutiques and emerging designers.",
    bestFor: "Independent boutiques, single-store jewelers & emerging designers",
    oneTimePrice: "₹ 1,00,000",
    oneTimePriceRaw: 100000,
    taxNote: "+ GST",
    maintenanceFee: "₹ 5,000 / month",
    maintenanceNote: "Recurring Maintenance charges (if applicable)",
    productLimit: "Up to 1,500 products",
    usersLocations: "Up to 3 staff accounts",
    supportLevel: "Standard email & WhatsApp support",
    deliveryTime: "7 - 10 business days",
    features: [
      "Custom branded luxury jewellery storefront & digital catalogue",
      "Catalogue capacity for up to 1,500 jewellery pieces",
      "Dynamic daily gold, silver & gemstone rate calculator",
      "Direct customer WhatsApp enquiry & instant lead routing",
      "Mobile-first responsive design for high-end smartphones",
      "High-resolution jewellery showcase & multi-image zoom",
      "Product categorization by metal, purity, stone & collection",
      "Custom domain connection with high-grade SSL security",
      "Standard search engine optimization (SEO) setup",
      "Complete platform onboarding & product upload walkthrough",
    ],
    ctaLabel: "Select Essential Plan",
    ctaParam: "essential",
  },
  {
    id: "professional",
    name: "Professional",
    badge: "Most Popular",
    isPopular: true,
    tagline: "Comprehensive platform with bulk management tools, B2B wholesale access, and sales acceleration features.",
    bestFor: "Growing showrooms, multi-category retailers & trade wholesalers",
    oneTimePrice: "₹ 1,30,000",
    oneTimePriceRaw: 130000,
    taxNote: "+ GST",
    maintenanceFee: "₹ 5,000 / month",
    maintenanceNote: "Recurring Maintenance charges (if applicable)",
    productLimit: "Up to 7,500 products",
    usersLocations: "Up to 10 staff accounts with role permissions",
    supportLevel: "Priority WhatsApp & dedicated onboarding manager",
    deliveryTime: "10 - 14 business days",
    features: [
      "Everything in Essential, plus:",
      "Expanded catalogue capacity up to 7,500 products",
      "Bulk product upload via Excel/CSV with instant image mapping",
      "B2B wholesale portal with gated trade client logins",
      "Custom wholesale pricing tiers & trade quotation generator",
      "Jewellery image studio & background enhancement tools",
      "Multi-staff role management (Admin, Sales Staff, Inventory)",
      "Advanced enquiry CRM & customer interaction log",
      "Enhanced SEO schema markup & Google Rich Snippets",
      "Priority assistance for bulk data import and setup",
    ],
    ctaLabel: "Select Professional Plan",
    ctaParam: "professional",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Complete Suite",
    isPopular: false,
    tagline: "Uncapped scale, custom ERP integrations, multi-branch routing, and bespoke engineering for industry leaders.",
    bestFor: "Established jewellery houses, manufacturers & export chains",
    oneTimePrice: "₹ 1,60,000",
    oneTimePriceRaw: 160000,
    taxNote: "+ GST",
    maintenanceFee: "₹ 5,000 / month",
    maintenanceNote: "Recurring Maintenance charges (if applicable)",
    productLimit: "Unlimited products & collections",
    usersLocations: "Unlimited logins & multi-branch locations",
    supportLevel: "24/7 VIP priority support & dedicated technical lead",
    deliveryTime: "Tailored project schedule",
    features: [
      "Everything in Professional, plus:",
      "Unlimited products, collections, categories & SKUs",
      "Custom ERP, POS, and accounting software integration",
      "Multi-store & multi-warehouse inventory routing",
      "Bespoke jewellery customiser & 3D CAD render viewer",
      "Dedicated high-speed cloud infrastructure & global CDN",
      "Restricted trade buyer portal with custom RFQ engine",
      "Complete historical product catalogue data migration",
      "Tailored UI customization & bespoke feature additions",
      "Dedicated technical account manager with 24/7 SLA",
    ],
    ctaLabel: "Select Enterprise Plan",
    ctaParam: "enterprise",
  },
];

/** Kept for backwards compatibility if needed */
export const PLAN_PREVIEWS = [
  { slug: "retail-jewellers", name: "Retail Storefront", type: "retail", cta: "Discuss the Retail plan" },
  { slug: "jewellery-wholesalers", name: "Wholesale Catalogue", type: "wholesale", cta: "Discuss the Wholesale plan" },
  { slug: "jewellery-manufacturers", name: "Manufacturer Portfolio", type: "manufacturer", cta: "Discuss the Manufacturer plan" },
];

export const PLAN_FIELDS = [
  { key: "oneTimePrice", label: "Setup & Platform Fee" },
  { key: "maintenanceFee", label: "Recurring Maintenance" },
  { key: "productLimit", label: "Catalogue Capacity" },
  { key: "usersLocations", label: "Users / Locations" },
  { key: "supportLevel", label: "Support Tier" },
  { key: "deliveryTime", label: "Estimated Launch" },
] as const;

export interface ComparisonRow {
  feature: string;
  category: string;
  /** One entry per plan: [Essential, Professional, Enterprise]. */
  included: (boolean | string)[];
  notes: string | null;
}

export const FEATURE_COMPARISON: ComparisonRow[] = [
  {
    feature: "Custom Branded Luxury Storefront",
    category: "Storefront & Experience",
    included: [true, true, true],
    notes: "Mobile-first, high-definition jewellery presentation",
  },
  {
    feature: "Dynamic Metal & Diamond Rate Calculation",
    category: "Storefront & Experience",
    included: [true, true, true],
    notes: "Live daily gold, silver, and diamond pricing updates",
  },
  {
    feature: "Direct WhatsApp Enquiry & Quotation Flow",
    category: "Storefront & Experience",
    included: [true, true, true],
    notes: "Direct lead routing to your sales team",
  },
  {
    feature: "Product Catalogue Capacity",
    category: "Catalogue Management",
    included: ["1,500 Products", "7,500 Products", "Unlimited Products"],
    notes: "Easily expandable as collections grow",
  },
  {
    feature: "Bulk Product Upload (Excel / CSV)",
    category: "Catalogue Management",
    included: [false, true, true],
    notes: "Batch import products with automatic image matching",
  },
  {
    feature: "B2B Trade & Wholesale Gated Portal",
    category: "Sales & Wholesale",
    included: [false, true, true],
    notes: "Private catalogue access for verified trade buyers",
  },
  {
    feature: "Jewellery Image Enhancement Studio",
    category: "Catalogue Management",
    included: [false, true, true],
    notes: "Studio background tools for consistent product images",
  },
  {
    feature: "Custom Domain & SSL Encryption",
    category: "Security & Cloud",
    included: [true, true, true],
    notes: "Full brand ownership with secure HTTPS certificate",
  },
  {
    feature: "Staff Logins & Role Permissions",
    category: "Administration",
    included: ["3 Accounts", "10 Accounts", "Unlimited Accounts"],
    notes: "Role-based controls for admin, sales, and inventory",
  },
  {
    feature: "Search Engine Optimization (SEO)",
    category: "Growth & Visibility",
    included: ["Standard SEO", "Advanced Schema", "Full Custom Schema"],
    notes: "Google Rich Snippets for jewellery products",
  },
  {
    feature: "Custom ERP & Inventory Integration",
    category: "Enterprise Scale",
    included: [false, false, true],
    notes: "Direct integration with your existing ERP or billing system",
  },
  {
    feature: "Multi-Store & Warehouse Routing",
    category: "Enterprise Scale",
    included: [false, false, true],
    notes: "Route stock & inquiries across multiple showroom locations",
  },
  {
    feature: "Assisted Historical Data Migration",
    category: "Support & Onboarding",
    included: [false, "Guided", "Full Hands-on"],
    notes: "Zero-downtime catalogue migration from old website",
  },
  {
    feature: "Dedicated Account & Technical Manager",
    category: "Support & Onboarding",
    included: [false, true, true],
    notes: "Priority technical assistance & ongoing consultation",
  },
];
