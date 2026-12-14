"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { projectsData } from "@/data/projects";
import SectionReveal from "@/components/SectionReveal";

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const { lang, t } = useLanguage();
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) {
    notFound();
  }

  const project = projectsData[projectIndex];
  const content = project[lang];
  const prevProject =
    projectsData[(projectIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <div className="bg-[#F7F3EC] pt-24">
      {/* Top Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 py-6 sm:px-10 lg:px-12">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5A4332] transition hover:text-[#1A1917]"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          <span>{t.projectsPage.backToProjects}</span>
        </Link>
      </div>

      {/* Hero Title + Full-Bleed Image */}
      <section className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full border border-[#5A4332]/20 bg-[#EAE1D3] px-3.5 py-1 text-xs font-medium text-[#5A4332]">
            {t.projectsPage.categories[project.category]}
          </span>
          <h1 className="font-editorial mt-4 text-4xl font-light text-[#1A1917] sm:text-6xl">
            {content.title}
          </h1>
          <p className="mt-3 text-lg text-[#5C554D]">{content.subtitle}</p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl bg-[#EAE1D3] shadow-2xl">
          <img
            src={project.heroImage}
            alt={content.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Architectural Specs Grid */}
        <div className="mt-10 grid gap-6 rounded-2xl border border-[#5A4332]/12 bg-[#FBF9F5] p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A88452]">
              {t.projectsPage.specs.location}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#1A1917]">
              {content.location}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A88452]">
              {t.projectsPage.specs.area}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#1A1917]">
              {project.area[lang]}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A88452]">
              {t.projectsPage.specs.year}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#1A1917]">
              {project.year}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A88452]">
              {t.projectsPage.specs.scope}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#1A1917]">
              {content.scope}
            </p>
          </div>
        </div>
      </section>

      {/* Narrative + Material Palette */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionReveal className="space-y-5 lg:col-span-7">
            <p className="text-lg leading-relaxed text-[#1A1917]">
              {content.summary}
            </p>
            {content.narrative.map((para, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[#5C554D]"
              >
                {para}
              </p>
            ))}
          </SectionReveal>

          <SectionReveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-[#5A4332]/12 bg-[#EAE1D3]/60 p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5A4332]">
                {t.projectsPage.materialPalette}
              </h2>
              <div className="mt-6 space-y-4">
                {project.materials.map((mat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 rounded-xl bg-[#FBF9F5] p-3"
                  >
                    <span
                      className="h-10 w-10 shrink-0 rounded-lg border border-[#1A1917]/10 shadow-inner"
                      style={{ backgroundColor: mat.color }}
                    />
                    <span className="text-sm font-medium text-[#1A1917]">
                      {mat[lang]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1917] px-6 py-3.5 text-sm font-medium text-[#F7F3EC] transition hover:bg-[#5A4332]"
                >
                  <span>{t.projectsPage.inquireSimilar}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Interactive Image Gallery */}
      <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-12">
        <h2 className="font-editorial text-3xl font-light text-[#1A1917] sm:text-4xl">
          {t.projectsPage.galleryTitle}
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {project.gallery.map((imgUrl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setLightboxImage(imgUrl)}
              className="group relative overflow-hidden rounded-2xl bg-[#EAE1D3] text-start focus:outline-none"
            >
              <img
                src={imgUrl}
                alt={`${content.title} - ${idx + 1}`}
                loading="lazy"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-4 end-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1917]/70 text-[#F7F3EC] opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Previous / Next Project Navigation */}
      <section className="border-t border-[#5A4332]/15 bg-[#EAE1D3]/45">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#5A4332]/15 px-6 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-10 lg:px-12 rtl:sm:divide-x-reverse">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col py-10 pe-6 transition hover:opacity-80"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-[#A88452]">
              {t.projectsPage.prevProject}
            </span>
            <span className="font-editorial mt-2 text-2xl text-[#1A1917] sm:text-3xl">
              {prevProject[lang].title}
            </span>
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end py-10 ps-6 text-end transition hover:opacity-80"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-[#A88452]">
              {t.projectsPage.nextProject}
            </span>
            <span className="font-editorial mt-2 text-2xl text-[#1A1917] sm:text-3xl">
              {nextProject[lang].title}
            </span>
          </Link>
        </div>
      </section>

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A1917]/92 p-6 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label={t.nav.close}
              className="absolute end-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F3EC]/25 text-[#F7F3EC] hover:bg-[#F7F3EC]/10"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxImage}
              alt={content.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
