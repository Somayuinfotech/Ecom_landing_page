import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Seo } from "../seo/Seo";

/** Scrolls to the top (or to #hash) on every route change. */
const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
};

export const SiteLayout: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) setScrollProgress((window.scrollY / total) * 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
      <div className="min-h-screen bg-[#FBF8F3] text-slate-900 font-sans selection:bg-[#B8741A]/20 selection:text-[#0F172A] relative overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:shadow-lg"
        >
          Skip to content
        </a>

        {/* Gold scroll progress bar */}
        <div
          className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#B8741A] to-[#D9A441] z-50 transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <Seo />
        <ScrollManager />
        <Navbar />

        <main id="main">
          <Outlet />
        </main>

        <Footer />
      </div>
  );
};
