import { useEffect } from "react";
import { useLocation } from "react-router";
import { getRouteMeta } from "../../seo/pages";
import { buildHead } from "../../seo/head";

/**
 * Keeps <head> in sync with the current route during client-side navigation.
 * The first page load already has the right tags from the prerendered HTML;
 * this replaces every tag marked data-seo when the route changes.
 */
export const Seo: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const head = buildHead(getRouteMeta(pathname));
    document.title = head.title;
    document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
    for (const { tag, attrs, content } of head.tags) {
      const el = document.createElement(tag);
      el.setAttribute("data-seo", "");
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      if (content) el.textContent = content;
      document.head.appendChild(el);
    }
  }, [pathname]);

  return null;
};
