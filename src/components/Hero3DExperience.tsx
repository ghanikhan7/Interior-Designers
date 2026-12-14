"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Box,
  Camera,
  Image as ImageIcon,
  Sparkles,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { CameraViewId, HotspotId } from "./LivingRoomScene";

const LivingRoomScene = dynamic(() => import("./LivingRoomScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#E8DFD2]">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#5A4332]/20 border-t-[#5A4332]" />
        <span className="text-xs uppercase tracking-[0.22em] text-[#5A4332]">
          LUMORA 3D
        </span>
      </div>
    </div>
  ),
});

const HOTSPOT_TO_VIEW: Record<HotspotId, CameraViewId> = {
  sofa: "lounge",
  table: "lounge",
  fireplace: "fireplace",
  chandelier: "lighting",
  wall: "fireplace",
};

const PHOTO_HOTSPOT_POS: Record<HotspotId, { top: string; left: string }> = {
  sofa: { top: "68%", left: "34%" },
  table: { top: "74%", left: "48%" },
  fireplace: { top: "48%", left: "78%" },
  chandelier: { top: "24%", left: "53%" },
  wall: { top: "36%", left: "90%" },
};

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function Hero3DExperience() {
  const { t, isArabic } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [viewMode, setViewMode] = useState<"3d" | "photo">("3d");
  const [activeView, setActiveView] = useState<CameraViewId>("overview");
  const [activeHotspot, setActiveHotspot] = useState<HotspotId | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const supported = detectWebGLSupport();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setWebglReady(supported);
    if (!supported || prefersReducedMotion) {
      setViewMode("photo");
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelectHotspot = (id: HotspotId | null) => {
    setActiveHotspot(id);
    if (id) {
      setActiveView(HOTSPOT_TO_VIEW[id]);
    }
  };

  const hotspotLabels: Record<HotspotId, string> = {
    sofa: t.hero.hotspots.sofa.title,
    table: t.hero.hotspots.table.title,
    fireplace: t.hero.hotspots.fireplace.title,
    chandelier: t.hero.hotspots.chandelier.title,
    wall: t.hero.hotspots.wall.title,
  };

  const activeHotspotData = activeHotspot ? t.hero.hotspots[activeHotspot] : null;

  const cameraButtons: { id: CameraViewId; label: string }[] = [
    { id: "overview", label: t.hero.cameraViews.overview },
    { id: "lounge", label: t.hero.cameraViews.lounge },
    { id: "fireplace", label: t.hero.cameraViews.fireplace },
    { id: "lighting", label: t.hero.cameraViews.lighting },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] w-full overflow-hidden bg-[#1A1917] pt-20"
    >
      {/* 3D Canvas OR High-Res Editorial Photo Fallback */}
      <div className="absolute inset-0">
        {viewMode === "3d" && webglReady ? (
          <LivingRoomScene
            activeView={activeView}
            activeHotspot={activeHotspot}
            onSelectHotspot={handleSelectHotspot}
            scrollProgress={scrollProgress}
            hotspotLabels={hotspotLabels}
          />
        ) : (
          <div className="relative h-full w-full">
            <img
              src="/images/villa-hero.jpg"
              alt={t.brand.fullName}
              className="h-full w-full object-cover object-center transition-transform duration-700"
              style={{
                transform: `scale(${1.02 + scrollProgress * 0.08})`,
              }}
            />
            {/* Interactive hotspots on editorial photo fallback */}
            {(Object.keys(PHOTO_HOTSPOT_POS) as HotspotId[]).map((id) => {
              const pos = PHOTO_HOTSPOT_POS[id];
              const isSelected = activeHotspot === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectHotspot(isSelected ? null : id)}
                  style={{ top: pos.top, left: pos.left }}
                  aria-label={hotspotLabels[id]}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform duration-300 ${
                      isSelected
                        ? "scale-125 border-[#F7F3EC] bg-[#A88452]/70"
                        : "border-[#F7F3EC]/80 bg-[#1A1917]/50 group-hover:scale-125"
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F7F3EC]" />
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Editorial Vignette Gradients for effortless legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1917]/85 via-[#1A1917]/25 to-[#1A1917]/40" />
        <div
          className={`pointer-events-none absolute inset-0 ${
            isArabic
              ? "bg-gradient-to-l from-[#1A1917]/75 via-[#1A1917]/25 to-transparent"
              : "bg-gradient-to-r from-[#1A1917]/75 via-[#1A1917]/25 to-transparent"
          }`}
        />
      </div>

      {/* Foreground Editorial Overlay */}
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[calc(92vh-5rem)] max-w-7xl flex-col justify-between px-6 py-10 sm:px-10 lg:px-12">
        {/* Top Row: Interactive Badge + 3D/Photo Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#F7F3EC]/25 bg-[#1A1917]/55 px-4 py-2 text-xs font-medium tracking-wider text-[#F7F3EC] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#C6A87D]" />
            <span>{t.hero.interactiveBadge}</span>
          </div>

          {webglReady && (
            <div className="pointer-events-auto inline-flex items-center rounded-full border border-[#F7F3EC]/20 bg-[#1A1917]/60 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  viewMode === "3d"
                    ? "bg-[#F7F3EC] text-[#1A1917]"
                    : "text-[#F7F3EC]/80 hover:text-[#F7F3EC]"
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                <span>{t.hero.mode3D}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("photo")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  viewMode === "photo"
                    ? "bg-[#F7F3EC] text-[#1A1917]"
                    : "text-[#F7F3EC]/80 hover:text-[#F7F3EC]"
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>{t.hero.modePhoto}</span>
              </button>
            </div>
          )}
        </div>

        {/* Middle/Bottom Editorial Content + Hotspot Card */}
        <div className="mt-auto grid items-end gap-8 pb-4 pt-12 lg:grid-cols-12">
          {/* Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto lg:col-span-7"
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.26em] text-[#D5C5AE]">
              {t.hero.eyebrow}
            </p>
            <h1 className="font-editorial text-4xl leading-[1.08] font-light text-[#F7F3EC] sm:text-6xl lg:text-7xl">
              {t.hero.titleLine1}
              <br />
              <span className="text-[#DFC9A8]">{t.hero.titleLine2}</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#EAE1D3]/90 sm:text-base">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F7F3EC] px-7 py-3.5 text-sm font-medium text-[#1A1917] transition-all hover:bg-[#DFC9A8]"
              >
                <span>{t.hero.exploreProjects}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#F7F3EC]/40 bg-[#1A1917]/40 px-7 py-3.5 text-sm font-medium text-[#F7F3EC] backdrop-blur-md transition-all hover:border-[#F7F3EC] hover:bg-[#1A1917]/70"
              >
                <span>{t.hero.requestConsultation}</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Active Hotspot Inspector + Camera Presets */}
          <div className="pointer-events-auto flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <AnimatePresence mode="wait">
              {activeHotspotData && (
                <motion.div
                  key={activeHotspot}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="w-full max-w-sm rounded-2xl border border-[#F7F3EC]/20 bg-[#1A1917]/82 p-5 text-[#F7F3EC] shadow-2xl backdrop-blur-xl"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C6A87D]">
                        {activeHotspotData.category}
                      </span>
                      <h3 className="font-editorial mt-1 text-xl font-medium text-[#F7F3EC]">
                        {activeHotspotData.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveHotspot(null)}
                      aria-label={t.nav.close}
                      className="rounded-full p-1 text-[#EAE1D3]/70 transition hover:bg-[#F7F3EC]/10 hover:text-[#F7F3EC]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#EAE1D3]/85">
                    {activeHotspotData.description}
                  </p>
                  <div className="mt-4 border-t border-[#F7F3EC]/15 pt-3 text-[11px] font-medium text-[#D5C5AE]">
                    {activeHotspotData.material}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Camera View Presets (shown in 3D mode) */}
            {viewMode === "3d" && webglReady && (
              <div className="flex flex-col items-start gap-2.5 lg:items-end">
                <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#F7F3EC]/20 bg-[#1A1917]/60 p-1.5 backdrop-blur-md">
                  <span className="flex items-center px-2 text-[#C6A87D]">
                    <Camera className="h-3.5 w-3.5" />
                  </span>
                  {cameraButtons.map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => {
                        setActiveView(btn.id);
                        setActiveHotspot(null);
                      }}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                        activeView === btn.id
                          ? "bg-[#F7F3EC] text-[#1A1917]"
                          : "text-[#EAE1D3]/85 hover:bg-[#F7F3EC]/10 hover:text-[#F7F3EC]"
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] tracking-wide text-[#EAE1D3]/75">
                  {t.hero.dragHint}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
