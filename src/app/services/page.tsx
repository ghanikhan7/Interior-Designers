"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { servicesData, type ServiceGroup } from "@/data/services";
import SectionReveal from "@/components/SectionReveal";

export default function ServicesPage() {
  const { lang, t } = useLanguage();
  const [activeGroup, setActiveGroup] = useState<"all" | ServiceGroup>("all");

  const filtered =
    activeGroup === "all"
      ? servicesData
      : servicesData.filter((s) => s.group === activeGroup);

  const tabs: { id: "all" | ServiceGroup; label: string }[] = [
    { id: "all", label: t.servicesPage.allCategories },
    { id: "residential", label: t.servicesPage.residential },
    { id: "commercial", label: t.servicesPage.commercial },
    { id: "specialized", label: t.servicesPage.specialized },
  ];

  return (
    <div className="bg-[#F7F3EC] pt-28">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-10 sm:px-10 lg:px-12">
        <SectionReveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A88452]">
            {t.servicesPage.eyebrow}
          </p>
          <h1 className="font-editorial mt-4 text-4xl leading-[1.1] font-light text-[#1A1917] sm:text-6xl">
            {t.servicesPage.title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-[#5C554D] sm:text-lg">
            {t.servicesPage.subtitle}
          </p>
        </SectionReveal>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveGroup(tab.id)}
              className={`rounded-full px-5 py-2.5 text-xs font-medium transition-all ${
                activeGroup === tab.id
                  ? "bg-[#1A1917] text-[#F7F3EC]"
                  : "border border-[#5A4332]/20 bg-[#FBF9F5] text-[#5C554D] hover:border-[#1A1917] hover:text-[#1A1917]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Services Editorial List */}
      <section className="mx-auto max-w-7xl px-6 pb-28 sm:px-10 lg:px-12">
        <div className="space-y-10">
          {filtered.map((service, idx) => {
            const s = service[lang];
            const isEven = idx % 2 === 1;
            return (
              <SectionReveal key={service.id}>
                <article className="overflow-hidden rounded-3xl border border-[#5A4332]/12 bg-[#FBF9F5] shadow-sm transition-shadow duration-500 hover:shadow-xl">
                  <div className="grid items-stretch lg:grid-cols-12">
                    <div
                      className={`relative min-h-[280px] overflow-hidden bg-[#EAE1D3] lg:col-span-5 ${
                        isEven ? "lg:order-2" : ""
                      }`}
                    >
                      <img
                        src={service.image}
                        alt={s.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <span className="absolute start-5 top-5 rounded-full bg-[#1A1917]/75 px-3.5 py-1 font-editorial text-sm text-[#F7F3EC] backdrop-blur-md">
                        {service.number}
                      </span>
                    </div>

                    <div
                      className={`flex flex-col justify-between p-8 sm:p-10 lg:col-span-7 ${
                        isEven ? "lg:order-1" : ""
                      }`}
                    >
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A88452]">
                          {s.subtitle}
                        </p>
                        <h2 className="font-editorial mt-2.5 text-3xl font-medium text-[#1A1917] sm:text-4xl">
                          {s.title}
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-[#5C554D] sm:text-base">
                          {s.description}
                        </p>

                        <div className="mt-7 border-t border-[#5A4332]/12 pt-6">
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5A4332]">
                            {t.servicesPage.deliverablesLabel}
                          </p>
                          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                            {s.deliverables.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm text-[#2C2A27]"
                              >
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A88452]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-8 pt-2">
                        <Link
                          href="/contact"
                          className="group inline-flex items-center gap-2 text-sm font-medium text-[#1A1917] transition hover:text-[#5A4332]"
                        >
                          <span className="border-b border-[#1A1917]/35 pb-0.5 transition group-hover:border-[#5A4332]">
                            {t.servicesPage.enquireService}
                          </span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
