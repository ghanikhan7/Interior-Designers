"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionReveal from "@/components/SectionReveal";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#F7F3EC] pt-28">
      {/* Editorial Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-10 sm:px-10 lg:px-12">
        <SectionReveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A88452]">
            {t.about.eyebrow}
          </p>
          <h1 className="font-editorial mt-4 text-4xl leading-[1.1] font-light text-[#1A1917] sm:text-6xl">
            {t.about.title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-[#5C554D] sm:text-lg">
            {t.about.subtitle}
          </p>
        </SectionReveal>

        {/* Wide Architectural Banner */}
        <SectionReveal delay={0.1} className="mt-14">
          <div className="overflow-hidden rounded-3xl bg-[#EAE1D3] shadow-xl">
            <img
              src="/images/villa-hero.jpg"
              alt={t.about.title}
              className="aspect-[16/8] w-full object-cover"
            />
          </div>
        </SectionReveal>
      </section>

      {/* Studio Narrative */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-4">
            <h2 className="font-editorial text-3xl font-light text-[#1A1917] sm:text-4xl">
              {t.about.storyTitle}
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.08} className="space-y-6 lg:col-span-8">
            <p className="text-lg leading-relaxed text-[#2C2A27]">
              {t.about.storyP1}
            </p>
            <p className="text-base leading-relaxed text-[#5C554D]">
              {t.about.storyP2}
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Design Philosophy Pillars */}
      <section className="bg-[#EAE1D3]/65 py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <SectionReveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A88452]">
              {t.about.philosophyEyebrow}
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-light text-[#1A1917] sm:text-5xl">
              {t.about.philosophyTitle}
            </h2>
          </SectionReveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.pillars.map((pillar, idx) => (
              <SectionReveal key={idx} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#5A4332]/12 bg-[#FBF9F5] p-7">
                  <span className="font-editorial text-3xl text-[#A88452]">
                    {pillar.num}
                  </span>
                  <h3 className="font-editorial mt-4 text-2xl font-medium text-[#1A1917]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C554D]">
                    {pillar.desc}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Process */}
      <section className="bg-[#1A1917] py-24 text-[#F7F3EC]">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <SectionReveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C6A87D]">
              {t.about.processEyebrow}
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-light text-[#F7F3EC] sm:text-5xl">
              {t.about.processTitle}
            </h2>
          </SectionReveal>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {t.about.steps.map((step, idx) => (
              <SectionReveal key={idx} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-[#F7F3EC]/12 bg-[#252320] p-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A87D]">
                    {step.phase}
                  </span>
                  <h3 className="font-editorial mt-4 text-2xl font-normal text-[#F7F3EC]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D5C5AE]/85">
                    {step.desc}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section (Clearly Fictional Demo Content) */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
        <SectionReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A88452]">
              {t.about.teamEyebrow}
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-light text-[#1A1917] sm:text-5xl">
              {t.about.teamTitle}
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#6C655D]">{t.about.teamNote}</p>
        </SectionReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.team.map((member, idx) => (
            <SectionReveal key={idx} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#5A4332]/12 bg-[#FBF9F5] p-7">
                <div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAE1D3] font-editorial text-xl font-medium text-[#5A4332]">
                    {member.initials}
                  </div>
                  <h3 className="font-editorial mt-5 text-2xl font-medium text-[#1A1917]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#A88452]">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#5C554D]">
                    {member.bio}
                  </p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <SectionReveal className="mt-20 text-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#1A1917] px-8 py-4 text-sm font-medium text-[#F7F3EC] transition hover:bg-[#5A4332]"
          >
            <span>{t.home.cta.primary}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </SectionReveal>
      </section>
    </div>
  );
}
