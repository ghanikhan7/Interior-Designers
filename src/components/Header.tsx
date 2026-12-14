"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/contact", label: t.nav.contact },
  ];

  const useDarkText = !isHome || scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#5A4332]/12 bg-[#F7F3EC]/92 py-3.5 shadow-sm backdrop-blur-xl"
            : isHome
              ? "bg-gradient-to-b from-[#1A1917]/75 to-transparent py-5"
              : "border-b border-[#5A4332]/10 bg-[#F7F3EC]/95 py-4 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12">
          {/* Brand Wordmark */}
          <Link href="/" className="group flex flex-col">
            <span
              className={`font-editorial text-2xl font-medium tracking-[0.22em] transition-colors ${
                useDarkText ? "text-[#1A1917]" : "text-[#F7F3EC]"
              }`}
            >
              {t.brand.name}
            </span>
            <span
              className={`text-[9px] font-medium uppercase tracking-[0.34em] transition-colors ${
                useDarkText ? "text-[#7A6652]" : "text-[#D5C5AE]"
              }`}
            >
              {t.brand.sub}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm font-medium transition-colors ${
                    useDarkText
                      ? active
                        ? "text-[#5A4332]"
                        : "text-[#1A1917]/80 hover:text-[#5A4332]"
                      : active
                        ? "text-[#DFC9A8]"
                        : "text-[#F7F3EC]/85 hover:text-[#F7F3EC]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute -bottom-1.5 inset-x-0 h-[1.5px] ${
                        useDarkText ? "bg-[#5A4332]" : "bg-[#DFC9A8]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions: Language Switcher + CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* EN / العربية Switcher */}
            <div
              role="group"
              aria-label="Language Switcher"
              className={`inline-flex items-center rounded-full border p-0.5 text-xs font-medium transition-colors ${
                useDarkText
                  ? "border-[#5A4332]/25 bg-[#EAE1D3]/70"
                  : "border-[#F7F3EC]/30 bg-[#1A1917]/45 backdrop-blur-md"
              }`}
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  lang === "en"
                    ? useDarkText
                      ? "bg-[#1A1917] text-[#F7F3EC]"
                      : "bg-[#F7F3EC] text-[#1A1917]"
                    : useDarkText
                      ? "text-[#5A4332] hover:text-[#1A1917]"
                      : "text-[#F7F3EC]/80 hover:text-[#F7F3EC]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ar")}
                className={`rounded-full px-2.5 py-1 font-arabic transition-all ${
                  lang === "ar"
                    ? useDarkText
                      ? "bg-[#1A1917] text-[#F7F3EC]"
                      : "bg-[#F7F3EC] text-[#1A1917]"
                    : useDarkText
                      ? "text-[#5A4332] hover:text-[#1A1917]"
                      : "text-[#F7F3EC]/80 hover:text-[#F7F3EC]"
                }`}
              >
                العربية
              </button>
            </div>

            <Link
              href="/contact"
              className={`hidden rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-all md:inline-flex ${
                useDarkText
                  ? "bg-[#1A1917] text-[#F7F3EC] hover:bg-[#5A4332]"
                  : "bg-[#F7F3EC] text-[#1A1917] hover:bg-[#DFC9A8]"
              }`}
            >
              {t.nav.bookConsultation}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.menu}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition lg:hidden ${
                useDarkText
                  ? "border-[#5A4332]/25 text-[#1A1917] hover:bg-[#EAE1D3]"
                  : "border-[#F7F3EC]/30 text-[#F7F3EC] hover:bg-[#F7F3EC]/10"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-[#1A1917] text-[#F7F3EC]"
          >
            <div className="flex items-center justify-between border-b border-[#F7F3EC]/12 px-6 py-5">
              <div className="flex flex-col">
                <span className="font-editorial text-2xl tracking-[0.22em]">
                  {t.brand.name}
                </span>
                <span className="text-[9px] uppercase tracking-[0.34em] text-[#D5C5AE]">
                  {t.brand.sub}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t.nav.close}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F3EC]/25 text-[#F7F3EC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-6 px-8">
              {navLinks.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx }}
                >
                  <Link
                    href={item.href}
                    className={`font-editorial text-3xl font-light transition-colors ${
                      pathname === item.href
                        ? "text-[#DFC9A8]"
                        : "text-[#F7F3EC] hover:text-[#DFC9A8]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-[#F7F3EC]/12 px-8 py-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setLang(lang === "en" ? "ar" : "en")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F7F3EC]/25 px-4 py-2 text-sm text-[#F7F3EC]"
                >
                  <Globe className="h-4 w-4 text-[#C6A87D]" />
                  <span>{t.nav.switchLabel}</span>
                </button>
                <Link
                  href="/contact"
                  className="rounded-full bg-[#F7F3EC] px-6 py-2.5 text-sm font-medium text-[#1A1917]"
                >
                  {t.nav.bookConsultation}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
