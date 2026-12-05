import type { LucideIcon } from "lucide-react";
import {
  Store,
  BookOpen,
  Layers,
  Search,
  ImageIcon,
  Workflow,
  BarChart3,
  Database,
  Activity,
  Eye,
  Users,
  HeartPulse,
  Settings2,
  TrendingUp,
} from "lucide-react";

/**
 * Platform page copy (blueprint sections 06-12).
 * Do not list a capability the product cannot demonstrate: if one is still being
 * developed, set its `status` to "Coming soon" or remove it until confirmed.
 */

export const PLATFORM_HERO = {
  eyebrow: "The Aristocarat platform",
  title: "A Better Digital Foundation for Jewellery Commerce.",
  lead: "Your storefront, product catalogue, customer enquiries and digital workflows - organised around the needs of your jewellery business.",
  primaryCta: "See the Platform in Action",
  secondaryCta: "Explore Storefront Examples",
};

export interface PlatformCapability {
  id: string;
  Icon: LucideIcon;
  title: string;
  text: string;
  status?: "Coming soon";
}

export const CAPABILITIES: PlatformCapability[] = [
  { id: "storefront", Icon: Store, title: "Brand & storefront builder", text: "How your business presents its brand, pages, collections and mobile layouts." },
  { id: "catalogue", Icon: BookOpen, title: "Jewellery catalogue management", text: "Product information, images, categories, attributes and batch operations." },
  { id: "bulk-upload", Icon: Layers, title: "Bulk product upload", text: "Import many products at once, map fields, validate data and fix errors." },
  { id: "seo", Icon: Search, title: "SEO foundation", text: "Page titles, descriptions, canonical URLs, indexable pages and structured data where relevant." },
  { id: "image-studio", Icon: ImageIcon, title: "Image Studio", text: "Background creation and image preparation for ecommerce use." },
  { id: "integrations", Icon: Workflow, title: "Integrations & automation", text: "Supported APIs, messaging and event-driven workflows." },
  { id: "analytics", Icon: BarChart3, title: "Analytics & decisions", text: "Available performance metrics, trend charts and action prompts." },
];

export const STOREFRONT = {
  eyebrow: "Brand & storefront builder",
  title: "Present your brand, pages and collections - on every screen.",
  lead: "Present your brand and collections through a mobile-friendly website built for jewellery discovery: brand-led home pages, category and collection pages, detailed product pages and clear enquiry actions.",
};

export const BULK_UPLOAD = {
  eyebrow: "Bulk product upload",
  title: "Hundreds of Products. One Smarter Workflow.",
  lead: "Bring product data into your catalogue in batches instead of creating every listing one by one. Use structured templates, field mapping and clear validation feedback to reduce repetitive effort and keep your catalogue more consistent.",
  steps: [
    { title: "Prepare", text: "CSV / XLSX" },
    { title: "Map fields", text: "Match columns" },
    { title: "Validate", text: "Flag errors" },
    { title: "Preview", text: "Check listings" },
    { title: "Publish", text: "Batch import" },
  ],
  benefit:
    "Spend less time repeating the same catalogue tasks. Aristocarat bulk tools are designed to help teams move product data into a structured storefront more efficiently, catch common errors before publishing and maintain a more consistent catalogue.",
};

export const SEO = {
  eyebrow: "SEO foundation",
  title: "Give Your Jewellery Products a Better Chance to Be Discovered.",
  lead: "Build on a search-friendly foundation with organised category pages, descriptive product information, sensible page metadata, clean URL structures and technical settings designed to help search engines understand your website.",
  explainTitle: "A beautiful website should also be understandable to search engines.",
  explain:
    "Organise your products and pages so people can find the right information and search engines can interpret it more clearly. Strong foundations support discoverability; rankings still depend on many factors, including competition, content quality and ongoing optimisation.",
  points: [
    "Editable title tags and meta descriptions for key pages and product pages",
    "Readable URLs and canonical tags",
    "Indexable category and product pages where appropriate",
    "XML sitemap and robots.txt rules",
    "Relevant structured data where eligible",
    "Alt text fields and image optimisation",
    "Internal links between categories, products and guides",
    "Mobile usability and performance",
  ],
};

export const INTEGRATIONS = {
  eyebrow: "Integrations & automation",
  title: "Connect the Customer Journey to the Work Behind It.",
  lead: "Use supported integrations and APIs to reduce manual hand-offs between product discovery, enquiries and follow-up. Connect the right events to the right team or system, with visibility into what was sent and what still needs attention.",
  workflows: [
    { trigger: "Product enquiry submitted", action: "Create lead record and notify the assigned team through a supported channel." },
    { trigger: "Customer selects WhatsApp contact", action: "Open the supported WhatsApp conversation or send an approved template through an authorised integration." },
    { trigger: "Bulk upload completed", action: "Send completion summary with success and error counts." },
    { trigger: "Product/catalogue updated", action: "Send event to a connected system if the API supports it." },
    { trigger: "Demo request submitted", action: "Send acknowledgement and route the lead to CRM or sales inbox." },
  ],
};

export const IMAGE_STUDIO = {
  eyebrow: "Image Studio",
  title: "Create a Consistent Look Across Your Jewellery Catalogue.",
  lead: "Prepare product imagery for ecommerce with supported background removal, background replacement and background-generation workflows. Create a more consistent presentation across collections while keeping the jewellery itself true to the source image.",
  visuals: [
    { title: "Before / after", text: "The same jewellery item with its original and prepared background." },
    { title: "Batch workflow", text: "Multiple items processed with status labels and a review queue." },
    { title: "Style presets", text: "Neutral options appropriate for product listings." },
  ],
  principle:
    "Enhance presentation, not the product facts. Images are prepared without generating different stones, changing colour or shape, or adding missing details.",
};

export const DATA_QUALITY = {
  eyebrow: "Product data & catalogue quality",
  title: "Turn Scattered Product Information into a Catalogue Your Team Can Use.",
  lead: "Bring product information into a more consistent structure. Standardise fields, improve category organisation, reduce avoidable inconsistencies and make product information easier to maintain across your storefront and supported integrations.",
  Icon: Database,
  indicators: [
    { metric: "Catalogue completeness", tells: "How many products have the required information.", action: "Prioritise incomplete listings." },
    { metric: "Image coverage", tells: "How many products have usable images.", action: "Queue image preparation." },
    { metric: "Duplicate / invalid records", tells: "How much data needs review.", action: "Correct the source or run bulk cleanup." },
    { metric: "Last updated", tells: "Whether key products are current.", action: "Review ageing data." },
  ],
};

export const ANALYTICS = {
  eyebrow: "Analytics & decisions",
  title: "Make Better Decisions with a Clearer View of Your Digital Activity.",
  lead: "Bring the available signals from your storefront into a clear view of product interest, customer enquiries and website activity. Understand patterns over time and use them to prioritise the next action.",
  modules: [
    { Icon: Activity, title: "Store activity", text: "Visits, top pages, device mix and traffic sources where analytics is connected." },
    { Icon: Eye, title: "Product interest", text: "Viewed products, popular categories and enquiry activity where tracked." },
    { Icon: Users, title: "Lead performance", text: "Enquiries, response status and lead source when CRM tracking is enabled." },
    { Icon: HeartPulse, title: "Catalogue health", text: "Data completeness, image coverage and recent updates." },
    { Icon: Settings2, title: "Operations", text: "Bulk upload results, import failures and integration delivery status." },
    { Icon: TrendingUp, title: "Trends over time", text: "Weekly/monthly charts with clear date ranges and comparison periods." },
  ],
};
