import type { PageMeta } from "./head";
import {
  Crumb,
  organizationSchema,
  websiteSchema,
  breadcrumbSchema,
  faqSchema,
  articleSchema,
  serviceSchema,
} from "./schema";
import { SOLUTIONS } from "../data/solutions";
import { GUIDES } from "../data/resources";
import { ALL_FAQS } from "../data/faqs";

export interface RouteMeta extends PageMeta {
  /** Visible breadcrumb trail (also emitted as BreadcrumbList). Home has none. */
  crumbs?: Crumb[];
}

const HOME: Crumb = { name: "Home", path: "/" };

/** Adds the BreadcrumbList schema from `crumbs` to a page's JSON-LD. */
const withCrumbs = (meta: RouteMeta): RouteMeta =>
  meta.crumbs ? { ...meta, jsonLd: [...(meta.jsonLd ?? []), breadcrumbSchema(meta.crumbs)] } : meta;

const pages: RouteMeta[] = [
  {
    path: "/",
    title: "Jewellery Website Platform for Jewellers | Aristocarat",
    description:
      "Build a jewellery business website, organise collections, simplify bulk product uploads and help customers discover your brand. Explore Aristocarat.",
    jsonLd: [organizationSchema(), websiteSchema()],
    priority: 1,
    changefreq: "weekly",
  },
  {
    path: "/platform",
    title: "Jewellery Website Software & Tools | Aristocarat",
    description:
      "Explore Aristocarat tools for jewellery storefronts, product catalogues, bulk uploads, SEO foundations, image workflows and supported integrations.",
    crumbs: [HOME, { name: "Platform", path: "/platform" }],
    priority: 0.9,
    changefreq: "monthly",
  },
  {
    path: "/showcase",
    title: "Jewellery Website Examples & Demo | Aristocarat",
    description:
      "Explore a sample jewellery storefront and see how collections, product pages, navigation and customer enquiry journeys can work together.",
    crumbs: [HOME, { name: "Showcase", path: "/showcase" }],
    priority: 0.8,
    changefreq: "monthly",
  },
  ...SOLUTIONS.map<RouteMeta>((s) => ({
    path: s.path,
    title: s.seoTitle,
    description: s.seoDescription,
    crumbs: [HOME, { name: "Solutions" }, { name: s.label, path: s.path }],
    jsonLd: [
      serviceSchema({ name: `Aristocarat for ${s.audience}`, description: s.seoDescription, path: s.path, audience: s.audience }),
      faqSchema(s.faqs),
    ],
    priority: 0.9,
    changefreq: "monthly",
  })),
  {
    path: "/pricing",
    title: "Jewellery Website Platform Pricing | Aristocarat",
    description:
      "Transparent pricing plans for jewellery businesses: Essential (₹1,00,000), Professional (₹1,30,000), and Enterprise (₹1,60,000) with complete setup and optional Recurring Maintenance.",
    crumbs: [HOME, { name: "Pricing", path: "/pricing" }],
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: "/resources",
    title: "Resources: Guides & Checklists for Jewellers | Aristocarat",
    description:
      "Practical guides and checklists for jewellery businesses — taking your store online, photographing jewellery and building better product pages.",
    crumbs: [HOME, { name: "Resources", path: "/resources" }],
    priority: 0.7,
    changefreq: "weekly",
  },
  ...GUIDES.map<RouteMeta>((g) => ({
    path: g.path,
    title: `${g.seoTitle} | Aristocarat`,
    description: g.description,
    ogType: "article",
    lastmod: g.updated,
    crumbs: [HOME, { name: "Resources", path: "/resources" }, { name: g.title, path: g.path }],
    jsonLd: [
      articleSchema({
        title: g.title,
        description: g.description,
        path: g.path,
        image: g.image,
        published: g.published,
        modified: g.updated,
      }),
    ],
    priority: 0.6,
    changefreq: "monthly",
  })),
  {
    path: "/about",
    title: "About Aristocarat | Digital Commerce for Jewellery",
    description:
      "Learn about Aristocarat and our focus on helping retail jewellers, wholesalers and manufacturers build a stronger digital presence.",
    crumbs: [HOME, { name: "About", path: "/about" }],
    jsonLd: [organizationSchema()],
    priority: 0.6,
    changefreq: "yearly",
  },
  {
    path: "/contact",
    title: "Contact Aristocarat | Jewellery Website Platform",
    description:
      "Contact Aristocarat about your jewellery business website, catalogue workflows, integrations or platform questions.",
    crumbs: [HOME, { name: "Contact", path: "/contact" }],
    priority: 0.6,
    changefreq: "yearly",
  },
  {
    path: "/faqs",
    title: "Aristocarat FAQs | Jewellery Website Platform",
    description:
      "Find answers about Aristocarat, jewellery storefronts, bulk product upload, SEO foundations, demos and pricing.",
    crumbs: [HOME, { name: "FAQs", path: "/faqs" }],
    jsonLd: [faqSchema(ALL_FAQS)],
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    path: "/book-a-demo",
    title: "Book a Jewellery Website Platform Demo | Aristocarat",
    description:
      "Request a personalised Aristocarat demo to explore jewellery storefronts, catalogue workflows and solutions for your business type.",
    crumbs: [HOME, { name: "Book a Demo", path: "/book-a-demo" }],
    priority: 0.8,
    changefreq: "yearly",
  },
];

export const NOT_FOUND_META: RouteMeta = {
  path: "/404",
  title: "Page Not Found | Aristocarat",
  description: "The page you're looking for doesn't exist or has moved.",
  noindex: true,
};

export const ROUTE_META: RouteMeta[] = pages.map(withCrumbs);

const byPath = new Map(ROUTE_META.map((m) => [m.path, m]));

/** Normalises a pathname (lowercase, no trailing slash) and returns its meta, or the 404 meta. */
export const normalizePath = (pathname: string) => {
  const p = pathname.toLowerCase().replace(/\/+$/, "");
  return p === "" ? "/" : p;
};

export const getRouteMeta = (pathname: string): RouteMeta =>
  byPath.get(normalizePath(pathname)) ?? NOT_FOUND_META;
