"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem } from "@/data/projects";

export default function ProjectCard({ project }: { project: ProjectItem }) {
  const { lang, t } = useLanguage();
  const content = project[lang];
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="overflow-hidden rounded-2xl border border-[#5A4332]/12 bg-[#FBF9F5] shadow-sm transition-shadow duration-500 group-hover:shadow-xl"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE1D3]">
          <img
            src={project.heroImage}
            alt={content.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1917]/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />

          {/* Category Pill */}
          <span className="absolute start-4 top-4 rounded-full border border-[#F7F3EC]/30 bg-[#1A1917]/55 px-3.5 py-1 text-[11px] font-medium text-[#F7F3EC] backdrop-blur-md">
            {t.projectsPage.categories[project.category]}
          </span>

          {/* Corner Action */}
          <span className="absolute bottom-4 end-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F3EC] text-[#1A1917] transition-transform duration-300 group-hover:scale-110">
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </span>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between gap-2 text-xs text-[#6C655D]">
            <span>{content.location}</span>
            <span>{project.area[lang]}</span>
          </div>
          <h3 className="font-editorial mt-2 text-2xl font-medium text-[#1A1917] transition-colors group-hover:text-[#5A4332]">
            {content.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6C655D]">
            {content.summary}
          </p>
        </div>
      </div>
    </Link>
  );
}
