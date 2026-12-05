import { SITE, absoluteUrl } from "./site";
import type { JsonLd } from "./schema";

/** Everything a page needs in <head>. */
export interface PageMeta {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
  jsonLd?: JsonLd[];
  /** Sitemap hints; pages with noindex are left out of the sitemap. */
  priority?: number;
  changefreq?: "daily" | "weekly" | "monthly" | "yearly";
  /** YYYY-MM-DD of the last material content change. Leave unset rather than guessing. */
  lastmod?: string;
}

export interface HeadTag {
  tag: "meta" | "link" | "script";
  attrs: Record<string, string>;
  content?: string;
}

/** Builds the managed <head> tags for a page. Used by the prerender step and by <Seo /> in the browser. */
export const buildHead = (meta: PageMeta): { title: string; tags: HeadTag[] } => {
  const url = absoluteUrl(meta.path);
  const image = absoluteUrl(meta.ogImage ?? SITE.defaultOgImage);
  const robots = meta.noindex
    ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1";

  const tags: HeadTag[] = [
    { tag: "meta", attrs: { name: "description", content: meta.description } },
    { tag: "meta", attrs: { name: "robots", content: robots } },
    // Only indexable pages get a (self-referencing) canonical.
    ...(!meta.noindex ? [{ tag: "link" as const, attrs: { rel: "canonical", href: url } }] : []),
    { tag: "meta", attrs: { property: "og:type", content: meta.ogType ?? "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: SITE.name } },
    { tag: "meta", attrs: { property: "og:locale", content: SITE.locale } },
    { tag: "meta", attrs: { property: "og:title", content: meta.title } },
    { tag: "meta", attrs: { property: "og:description", content: meta.description } },
    { tag: "meta", attrs: { property: "og:url", content: url } },
    { tag: "meta", attrs: { property: "og:image", content: image } },
    // Dimensions are only known for the default 1200×630 share image.
    ...(!meta.ogImage
      ? [
          { tag: "meta" as const, attrs: { property: "og:image:width", content: "1200" } },
          { tag: "meta" as const, attrs: { property: "og:image:height", content: "630" } },
        ]
      : []),
    { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
    { tag: "meta", attrs: { name: "twitter:title", content: meta.title } },
    { tag: "meta", attrs: { name: "twitter:description", content: meta.description } },
    { tag: "meta", attrs: { name: "twitter:image", content: image } },
  ];

  for (const ld of meta.jsonLd ?? []) {
    tags.push({
      tag: "script",
      attrs: { type: "application/ld+json" },
      // Escape "<" so JSON can never close the script tag early.
      content: JSON.stringify(ld).replace(/</g, "\\u003c"),
    });
  }

  return { title: meta.title, tags };
};

const escapeAttr = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Serialises head tags to HTML. Every managed tag carries data-seo so the browser can replace it on navigation. */
export const headToHtml = (head: { title: string; tags: HeadTag[] }) =>
  [
    `<title>${escapeAttr(head.title)}</title>`,
    ...head.tags.map(({ tag, attrs, content }) => {
      const a = Object.entries(attrs)
        .map(([k, v]) => `${k}="${escapeAttr(v)}"`)
        .join(" ");
      return tag === "script" ? `<script data-seo ${a}>${content}</script>` : `<${tag} data-seo ${a}>`;
    }),
  ].join("\n    ");
