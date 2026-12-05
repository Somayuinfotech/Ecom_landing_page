/**
 * FAQ answer bank (blueprint section 21). Product and commercial answers must be
 * verified before publication. Pages reuse individual questions via `FAQ`.
 */
export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export const FAQ = {
  jewelleryFocus: {
    q: "Is Aristocarat designed specifically for jewellery businesses?",
    a: "Aristocarat is positioned around the needs of jewellery retailers, wholesalers and manufacturers, including product presentation, catalogue organisation and jewellery-focused customer journeys. The exact capabilities available to your business depend on the configured solution.",
  },
  domain: {
    q: "Can I use my own domain and branding?",
    a: "Domain and branding options should be confirmed against the selected plan and setup. The sales team can explain the domain process, required access and any related fees.",
  },
  bulkUpload: {
    q: "Can I upload many products at once?",
    a: "Bulk product upload is designed to help reduce repetitive catalogue entry. The supported file format, field mapping, image mapping, product limits and validation workflow should be specified in the current product documentation.",
  },
  seo: {
    q: "Will my website be SEO-friendly?",
    a: "The platform aims to provide SEO-ready foundations such as structured pages and metadata controls where supported. Search rankings and indexing depend on many factors and cannot be guaranteed.",
  },
  whatsapp: {
    q: "Can I connect WhatsApp or other systems?",
    a: "Available integrations depend on the supported provider, API access, configuration and applicable messaging rules. Confirm the required workflow with the Aristocarat team.",
  },
  backgrounds: {
    q: "Can I create ecommerce-ready product backgrounds?",
    a: "Image preparation and background workflows should be described according to the tools available in the selected setup. Product imagery must remain faithful to the real item.",
  },
  purchase: {
    q: "Can customers purchase products online?",
    a: "Online enquiry, cart, checkout and payment capabilities should be stated separately. Availability depends on the product configuration and enabled integrations.",
  },
  cost: {
    q: "How much does Aristocarat cost?",
    a: "Aristocarat offers three standardized plans: Essential at ₹1,00,000 + GST, Professional at ₹1,30,000 + GST, and Enterprise at ₹1,60,000 + GST as a one-time setup and platform investment. An ongoing Recurring Maintenance charge of ₹5,000 applies if managed cloud hosting, automated daily backups, rate API updates, and continuous support are required.",
  },
  setupTime: {
    q: "How long does setup take?",
    a: "Timing depends on the chosen design, catalogue size, product data quality, integrations and the availability of required content. A realistic estimate should be provided after a scoping discussion.",
  },
  migration: {
    q: "Can I move my existing catalogue?",
    a: "Migration options depend on the current data format, quality and volume. Ask the team to review a sample export and confirm the migration scope.",
  },
} satisfies Record<string, FaqItem>;

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "platform",
    title: "The platform",
    items: [FAQ.jewelleryFocus, FAQ.domain, FAQ.purchase],
  },
  {
    id: "catalogue-features",
    title: "Catalogue, SEO & integrations",
    items: [FAQ.bulkUpload, FAQ.seo, FAQ.whatsapp, FAQ.backgrounds],
  },
  {
    id: "pricing-setup",
    title: "Pricing, setup & migration",
    items: [FAQ.cost, FAQ.setupTime, FAQ.migration],
  },
];

export const ALL_FAQS = FAQ_GROUPS.flatMap((g) => g.items);
