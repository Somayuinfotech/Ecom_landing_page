// Prerenders every route to static HTML with its own <head> (title, meta, canonical,
// Open Graph, JSON-LD), then writes sitemap.xml and robots.txt.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, routes, notFoundPath, SITE } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

/** "/" -> index.html, "/platform" -> platform.html, "/resources/x" -> resources/x.html (clean URLs without trailing slash). */
const fileFor = (p) => (p === "/" ? "index.html" : `${p.slice(1)}.html`);

const writePage = (url, file) => {
  const { html, head } = render(url);
  const out = template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, out);
};

for (const r of routes) writePage(r.path, fileFor(r.path));
writePage(notFoundPath, "404.html");

// sitemap.xml — canonical, indexable pages of this site only (the demo subdomain is never listed).
// lastmod is emitted only where a page declares a real content-change date, not the build date.
const urls = routes
  .filter((r) => !r.noindex)
  .map(
    (r) => `  <url>
    <loc>${SITE.url}${r.path}</loc>${r.lastmod ? `\n    <lastmod>${r.lastmod}</lastmod>` : ""}${r.changefreq ? `\n    <changefreq>${r.changefreq}</changefreq>` : ""}${
      r.priority != null ? `\n    <priority>${r.priority.toFixed(1)}</priority>` : ""
    }
  </url>`
  )
  .join("\n");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages + 404, sitemap.xml and robots.txt`);
