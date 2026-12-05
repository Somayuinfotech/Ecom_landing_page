/**
 * Site-wide settings used for canonical URLs, social cards, structured data and the sitemap.
 * Update `url` if the production domain is different.
 */
export const SITE = {
  name: "Aristocarat",
  url: "https://aristocarat.com",
  tagline: "Digitizing Jewellery Business",
  description:
    "A smarter digital growth platform for jewellery businesses - bringing together branded storefronts, jewellery catalogues, discoverability, customer enquiries and workflow automation.",
  demoUrl: "https://demo.aristocarat.com/",
  /**
   * Demo storefront per business type (Showcase page and solution pages).
   * Point each at its own demo once a wholesale / manufacturer demo exists.
   */
  demos: {
    retail: "https://demo.aristocarat.com/",
    wholesale: "https://demo.aristocarat.com/",
    manufacturer: "https://demo.aristocarat.com/",
  },
  /**
   * Backend URL that receives contact and demo-request submissions (JSON POST),
   * stored as form enquiries and shown in the admin panel. Always the live API,
   * so forms submitted while developing also create real enquiries.
   */
  leadEndpoint: "https://api.aristocarat.com/form-enquiries",
  /** Legal pages linked from every data-collection form. Leave empty until published. */
  legal: {
    privacy: "",
    terms: "",
  },
  locale: "en_IN",
  defaultOgImage: "/og/aristocarat-og.jpg",
  logo: "/favicon.png",
  /**
   * Social profiles. Add only genuine profile URLs; empty values are hidden in the footer
   * and left out of structured data.
   */
  social: {
    linkedin: "",
    instagram: "",
    youtube: "",
    x: "",
  },
};

/**
 * Public contact details. Leave a value empty to hide it everywhere (contact page,
 * footer and structured data). Fill these in before launch.
 */
export const CONTACT = {
  email: "",
  phone: "",
  whatsapp: "",
  address: "",
  hours: "",
};

export const absoluteUrl = (path: string) => (path.startsWith("http") ? path : `${SITE.url}${path}`);
