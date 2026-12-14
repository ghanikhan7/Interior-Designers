"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Hero3DExperience from "@/components/Hero3DExperience";
import ProjectCard from "@/components/ProjectCard";
import SectionReveal from "@/components/SectionReveal";
import { projectsData } from "@/data/projects";
import { servicesData } from "@/data/services";

export default function HomePage() {
  const { lang, t } = useLanguage();
  const featuredProjects = projectsData.filter((p) => p.featured);
  const highlightedServices = servicesData.slice(0, 6);

  const whatsappUrl = `https://wa.me/971500000192?text=${encodeURIComponent(
    t.contactPage.whatsappCard.prefill
  )}`;

  return (
    <div className="bg-[#F7F3EC]">
      {/* 1. Immersive 3D Living Room Hero */}
      <Hero3DExperience />

      {/* 2. Studio Introduction */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A88452]">
              {t.home.intro.eyebrow}
            </p>
            <h2 className="font-editorial mt-4 text-4xl leading-[1.12] font-light text-[#1A1917] sm:text-5xl">
              {t.home.intro.title}
            </h2>
            <p className="mt-7 text-base leading-relaxed text-[#5C554D]">
              {t.home.intro.p1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5C554D]">
              {t.home.intro.p2}
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-y border-[#5A4332]/15 py-6">
              {t.home.intro.pillars.map((pillar, idx) => (
                <div key={idx}>
                  <div className="font-editorial text-2xl font-medium text-[#5A4332] sm:text-3xl">
                    {pillar.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#6C655D]">
                    {pillar.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-[#1A1917] transition hover:text-[#5A4332]"
              >
                <span className="border-b border-[#1A1917]/40 pb-1 transition group-hover:border-[#5A4332]">
                  {t.home.intro.cta}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.12} className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl bg-[#EAE1D3] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
                  alt={t.brand.fullName}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              {/* Floating Editorial Accent Frame */}
              <div className="absolute -bottom-6 start-6 hidden max-w-[240px] rounded-2xl border border-[#5A4332]/15 bg-[#FBF9F5]/95 p-5 shadow-xl backdrop-blur-md sm:block">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DFD5C5] ring-1 ring-[#5A4332]/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#5A4332]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#A88452]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1A1917]" />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#5C554D]">
                  {t.brand.tagline}
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <div className="hairline mx-auto max-w-7xl" />

      {/* 3. Featured Interior Projects */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
        <SectionReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A88452]">
              {t.home.featured.eyebrow}
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-light text-[#1A1917] sm:text-5xl">
              {t.home.featured.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6C655D] sm:text-base">
              {t.home.featured.subtitle}
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#5A4332]/25 px-6 py-3 text-sm font-medium text-[#1A1917] transition hover:border-[#1A1917] hover:bg-[#1A1917] hover:text-[#F7F3EC]"
          >
            <span>{t.home.featured.viewAll}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </SectionReveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <SectionReveal key={project.slug} delay={idx * 0.08}>
              <ProjectCard project={project} />
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="bg-[#EAE1D3]/60 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <SectionReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A88452]">
                {t.home.services.eyebrow}
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-light text-[#1A1917] sm:text-5xl">
                {t.home.services.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C554D] sm:text-base">
                {t.home.services.subtitle}
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1A1917] px-6 py-3 text-sm font-medium text-[#F7F3EC] transition hover:bg-[#5A4332]"
            >
              <span>{t.home.services.exploreAll}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          </SectionReveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlightedServices.map((service, idx) => {
              const s = service[lang];
              return (
                <SectionReveal key={service.id} delay={idx * 0.05}>
                  <Link
                    href="/services"
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#5A4332]/12 bg-[#FBF9F5] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#A88452]/50 hover:shadow-lg"
                  >
                    <div>
                      <span className="font-editorial text-2xl text-[#A88452]">
                        {service.number}
                      </span>
                      <h3 className="font-editorial mt-4 text-2xl font-medium text-[#1A1917] transition-colors group-hover:text-[#5A4332]">
                        {s.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#6C655D]">
                        {s.description}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#5A4332]">
                      <span>{s.subtitle}</span>
                    </div>
                  </Link>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Design Philosophy */}
      <section className="relative overflow-hidden bg-[#1A1917] py-28 text-[#F7F3EC]">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <SectionReveal className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C6A87D]">
              {t.home.philosophy.eyebrow}
            </p>
            <blockquote className="font-editorial mt-6 text-3xl leading-snug font-light text-[#F7F3EC] sm:text-5xl">
              “{t.home.philosophy.quote}”
            </blockquote>
          </SectionReveal>

          <div className="mt-16 grid gap-8 border-t border-[#F7F3EC]/15 pt-12 md:grid-cols-3">
            {t.home.philosophy.principles.map((item, idx) => (
              <SectionReveal key={idx} delay={idx * 0.08}>
                <span className="font-editorial text-2xl text-[#C6A87D]">
                  {item.num}
                </span>
                <h3 className="font-editorial mt-3 text-2xl font-normal text-[#F7F3EC]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D5C5AE]/85">
                  {item.desc}
                </p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Consultation CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
        <SectionReveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#5A4332]/15 bg-[#EAE1D3] px-8 py-16 text-center sm:px-16 lg:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5A4332]">
              {t.home.cta.eyebrow}
            </p>
            <h2 className="font-editorial mx-auto mt-4 max-w-2xl text-4xl font-light text-[#1A1917] sm:text-5xl">
              {t.home.cta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#5C554D] sm:text-base">
              {t.home.cta.subtitle}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#1A1917] px-8 py-4 text-sm font-medium text-[#F7F3EC] transition hover:bg-[#5A4332]"
              >
                <span>{t.home.cta.primary}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#5A4332]/30 bg-[#FBF9F5] px-8 py-4 text-sm font-medium text-[#1A1917] transition hover:border-[#1A1917]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                <span>{t.home.cta.whatsapp}</span>
              </a>
            </div>
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}
