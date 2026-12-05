import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, ChevronDown, ArrowUpRight } from "lucide-react";
import { Logo } from "../ui/Logo";
import { PRIMARY_NAV, NavItem } from "../../data/navigation";
import { SITE } from "../../seo/site";

const isActivePath = (pathname: string, item: NavItem) =>
  item.to ? pathname === item.to : !!item.children?.some((c) => pathname === c.to);

/** Desktop dropdown: opens on hover or click, closes on Escape, outside click or navigation. */
const Dropdown: React.FC<{ item: NavItem; active: boolean }> = ({ item, active }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const isSolutions = item.label === "Solutions";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`relative flex items-center gap-1 text-[13px] font-medium py-1 transition-colors cursor-pointer ${
          active || open ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        {item.label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        {active && <span className="absolute -bottom-0.5 left-0 right-4 h-0.5 bg-[#B8741A] rounded-full" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-4 z-50"
          >
            <div className={`rounded-2xl bg-white shadow-[0_20px_50px_-12px_rgba(15,23,42,0.25)] ring-1 ring-slate-900/5 p-2 ${isSolutions ? "w-[340px]" : "w-[290px]"}`}>
              {item.children!.map(({ label, to, text, Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-start gap-3 p-3 rounded-xl transition-colors ${isActive ? "bg-[#FBF6EE]" : "hover:bg-slate-50"}`
                  }
                >
                  <span className="w-9 h-9 rounded-lg bg-[#FBF1E4] text-[#B8741A] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-[13px] font-semibold text-slate-900">{label}</span>
                    <span className="block text-[12px] text-slate-500 mt-0.5">{text}</span>
                  </span>
                </NavLink>
              ))}
              {isSolutions && (
                <a
                  href={SITE.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-[#F7F5FD] text-[12px] text-slate-700 hover:bg-[#EFEBFB] transition-colors"
                >
                  <span>
                    <span className="inline-block px-1.5 py-0.5 mr-2 rounded bg-[#E4DEFA] text-[10px] font-semibold uppercase tracking-wide text-[#4B3FA0]">
                      Demo
                    </span>
                    Try the demo jewellery store
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setExpanded(null);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled || mobileOpen ? "bg-white/90 backdrop-blur-md shadow-md shadow-slate-900/5" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 h-[72px]">
          {/* Logo + links share one white panel */}
          <div
            className={`flex items-center gap-10 h-full pr-8 -ml-4 sm:-ml-6 lg:-ml-8 pl-4 sm:pl-6 lg:pl-8 xl:[margin-left:calc((100vw-80rem)/-2-2rem)] xl:[padding-left:calc((100vw-80rem)/2+2rem)] rounded-br-[2rem] transition-colors duration-300 ${
              isScrolled || mobileOpen ? "bg-transparent" : "bg-white/85 backdrop-blur-sm"
            }`}
          >
            <div className="shrink-0">
              <Logo size="md" />
            </div>

            <nav aria-label="Primary" className="hidden xl:flex items-center gap-7">
              {PRIMARY_NAV.map((item) =>
                item.children ? (
                  <Dropdown key={item.label} item={item} active={isActivePath(pathname, item)} />
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to!}
                    className={({ isActive }) =>
                      `relative text-[13px] font-medium py-1 transition-colors ${
                        isActive ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {isActive && <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-[#B8741A] rounded-full" />}
                      </>
                    )}
                  </NavLink>
                )
              )}
            </nav>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/book-a-demo"
              className="hidden sm:inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-[#0F172A] text-white text-[13px] font-medium hover:bg-slate-800 transition-colors group"
            >
              Book a Demo
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="xl:hidden p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 sm:inset-x-6 top-[80px] z-40 max-h-[calc(100dvh-96px)] overflow-y-auto bg-white rounded-2xl p-3 shadow-2xl ring-1 ring-slate-900/5 xl:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {PRIMARY_NAV.map((item) =>
                item.children ? (
                  <div key={item.label} className="border-b border-slate-100 last:border-0">
                    <button
                      onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      aria-expanded={expanded === item.label}
                      className="w-full flex items-center justify-between px-3 py-3.5 text-[15px] font-medium text-slate-800 cursor-pointer"
                    >
                      {item.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${expanded === item.label ? "rotate-180" : ""}`} />
                    </button>
                    {expanded === item.label && (
                      <div className="pb-2 px-1">
                        {item.children.map(({ label, to, text, Icon }) => (
                          <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                              `flex items-center gap-3 px-2 py-2.5 rounded-xl ${isActive ? "bg-[#FBF6EE]" : ""}`
                            }
                          >
                            <span className="w-8 h-8 rounded-lg bg-[#FBF1E4] text-[#B8741A] flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" />
                            </span>
                            <span>
                              <span className="block text-sm font-medium text-slate-900">{label}</span>
                              <span className="block text-xs text-slate-500">{text}</span>
                            </span>
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to!}
                    className={({ isActive }) =>
                      `px-3 py-3.5 text-[15px] font-medium border-b border-slate-100 ${isActive ? "text-[#B8741A]" : "text-slate-800"}`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>

            <a
              href={SITE.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-between px-3 py-3 rounded-xl bg-[#F7F5FD] text-sm text-slate-700"
            >
              <span>
                <span className="inline-block px-1.5 py-0.5 mr-2 rounded bg-[#E4DEFA] text-[10px] font-semibold uppercase tracking-wide text-[#4B3FA0]">
                  Demo
                </span>
                Try the demo store
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              to="/book-a-demo"
              className="block mt-3 py-3 text-sm font-medium text-white bg-[#0F172A] rounded-full text-center"
            >
              Book a Demo
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
