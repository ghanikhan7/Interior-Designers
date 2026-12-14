"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const whatsappUrl = `https://wa.me/971500000192?text=${encodeURIComponent(
    t.contactPage.whatsappCard.prefill
  )}`;

  return (
    <footer className="border-t border-[#5A4332]/15 bg-[#1A1917] text-[#EAE1D3]">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col">
              <span className="font-editorial text-3xl font-light tracking-[0.22em] text-[#F7F3EC]">
                {t.brand.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.36em] text-[#C6A87D]">
                {t.brand.sub}
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#D5C5AE]/80">
              {t.footer.about}
            </p>
            <div className="mt-6 inline-block rounded-full border border-[#C6A87D]/30 bg-[#C6A87D]/10 px-3.5 py-1.5 text-[11px] text-[#DFC9A8]">
              {t.brand.demoNotice}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A87D]">
              {t.footer.navigation}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#EAE1D3]/80">
              <li>
                <Link href="/" className="transition hover:text-[#F7F3EC]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#F7F3EC]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-[#F7F3EC]">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition hover:text-[#F7F3EC]">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#F7F3EC]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Disciplines */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A87D]">
              {t.footer.disciplines}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#EAE1D3]/80">
              <li>
                <Link href="/services" className="transition hover:text-[#F7F3EC]">
                  {t.projectsPage.categories.villas}
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-[#F7F3EC]">
                  {t.projectsPage.categories.apartments}
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-[#F7F3EC]">
                  {t.projectsPage.categories.offices}
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-[#F7F3EC]">
                  {t.projectsPage.categories.commercial}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info (Demo) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A87D]">
              {t.footer.connect}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#EAE1D3]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A87D]" />
                <span>{t.contactPage.details.dubai}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A87D]" />
                <span dir="ltr">{t.contactPage.details.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A87D]" />
                <span>{t.contactPage.details.email}</span>
              </li>
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#C6A87D]/40 bg-[#C6A87D]/10 px-4 py-2 text-xs font-medium text-[#F7F3EC] transition hover:bg-[#C6A87D] hover:text-[#1A1917]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.contactPage.whatsappCard.button}</span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#F7F3EC]/10 pt-8 text-xs text-[#D5C5AE]/65 sm:flex-row">
          <p>{t.footer.rights}</p>
          <p>{t.footer.privacy}</p>
        </div>
      </div>
    </footer>
  );
}
