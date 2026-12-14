"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { projectsData, type ProjectCategory } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import SectionReveal from "@/components/SectionReveal";

type FilterValue = "all" | ProjectCategory;

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");

  const categories: { id: FilterValue; label: string }[] = [
    { id: "all", label: t.projectsPage.categories.all },
    { id: "villas", label: t.projectsPage.categories.villas },
    { id: "apartments", label: t.projectsPage.categories.apartments },
    { id: "homes", label: t.projectsPage.categories.homes },
    { id: "offices", label: t.projectsPage.categories.offices },
    { id: "commercial", label: t.projectsPage.categories.commercial },
  ];

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <div className="bg-[#F7F3EC] pt-28">
      <section className="mx-auto max-w-7xl px-6 pb-28 pt-10 sm:px-10 lg:px-12">
        <SectionReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A88452]">
              {t.projectsPage.eyebrow}
            </p>
            <h1 className="font-editorial mt-4 text-4xl leading-[1.1] font-light text-[#1A1917] sm:text-6xl">
              {t.projectsPage.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C554D] sm:text-lg">
              {t.projectsPage.subtitle}
            </p>
          </div>
          <span className="inline-block self-start rounded-full border border-[#5A4332]/20 bg-[#EAE1D3]/70 px-4 py-1.5 text-xs text-[#5A4332] lg:self-end">
            {t.projectsPage.demoNote}
          </span>
        </SectionReveal>

        {/* Category Filter Bar */}
        <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#5A4332]/12 pb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`rounded-full px-5 py-2.5 text-xs font-medium transition-all ${
                filter === cat.id
                  ? "bg-[#1A1917] text-[#F7F3EC] shadow-sm"
                  : "border border-[#5A4332]/20 bg-[#FBF9F5] text-[#5C554D] hover:border-[#1A1917] hover:text-[#1A1917]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <SectionReveal key={project.slug} delay={idx * 0.05}>
              <ProjectCard project={project} />
            </SectionReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
