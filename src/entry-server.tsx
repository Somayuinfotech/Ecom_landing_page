import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { ROUTE_META, NOT_FOUND_META, getRouteMeta } from "./seo/pages";
import { buildHead, headToHtml } from "./seo/head";
import { SITE } from "./seo/site";

/** Renders one route to HTML plus its <head> tags. Used by scripts/prerender.mjs at build time. */
export const render = (url: string) => {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
  const meta = url === NOT_FOUND_META.path ? NOT_FOUND_META : getRouteMeta(url);
  return { html, head: headToHtml(buildHead(meta)) };
};

export const routes = ROUTE_META;
export const notFoundPath = NOT_FOUND_META.path;
export { SITE };
