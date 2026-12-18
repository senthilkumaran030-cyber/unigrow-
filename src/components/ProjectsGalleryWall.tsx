"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Expand,
  Info,
  LayoutGrid,
  MapPin,
  Plus,
  Sparkles,
} from "lucide-react";
import type { ProjectCaseStudy, ProjectCategory } from "@/types/cms";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Residential",
  "Commercial",
  "Gardening",
  "Irrigation",
  "Fountains",
  "Maintenance",
];

export function ProjectsGalleryWall({
  projects,
}: {
  projects: ProjectCaseStudy[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [viewMode, setViewMode] = useState<"cards" | "spatial">("cards");
  const [focusedIndex, setFocusedIndex] = useState(0);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const safeIndex =
    filtered.length > 0 ? Math.min(focusedIndex, filtered.length - 1) : 0;
  const activeProject = filtered[safeIndex] ?? projects[0];
  const prevProject =
    filtered.length > 1
      ? filtered[(safeIndex - 1 + filtered.length) % filtered.length]
      : null;
  const nextProject =
    filtered.length > 1
      ? filtered[(safeIndex + 1) % filtered.length]
      : null;

  return (
    <div className="space-y-8">
      {/* Top Filter & View Mode Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setFocusedIndex(0);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#174D2A] text-white shadow-xs"
                    : "bg-white/90 text-[#242B25] border border-[#DCE3D6] hover:border-[#2E7D32] hover:text-[#174D2A]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Reference-style View Mode Switcher (Cards Grid vs Spatial Wall) */}
        <div className="inline-flex items-center gap-2 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            aria-pressed={viewMode === "cards"}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold border transition-all cursor-pointer ${
              viewMode === "cards"
                ? "bg-[#10291B] text-white border-[#10291B] shadow-xs"
                : "bg-white/90 text-[#242B25] border-[#DCE3D6] hover:border-[#174D2A]"
            }`}
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            <span>Gallery Cards</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("spatial")}
            aria-pressed={viewMode === "spatial"}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold border transition-all cursor-pointer ${
              viewMode === "spatial"
                ? "bg-[#10291B] text-white border-[#10291B] shadow-xs"
                : "bg-white/90 text-[#242B25] border-[#DCE3D6] hover:border-[#174D2A]"
            }`}
          >
            <Expand className="w-4 h-4" aria-hidden="true" />
            <span>View larger</span>
          </button>
        </div>
      </div>

      {/* MODE A: Misty Architectural Portrait Cards (Reference Image 2) */}
      {viewMode === "cards" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project, idx) => (
            <article
              key={project.slug}
              className="group relative rounded-[24px] bg-white border border-[#DCE3D6] shadow-[0_24px_60px_rgba(16,41,27,0.08)] overflow-hidden flex flex-col min-h-[460px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_rgba(16,41,27,0.13)]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(23,77,42,0.08) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            >
              {/* Centered Minimal Top Header inside card (matching Design / Places / Apogee) */}
              <div className="relative z-10 px-6 pt-7 pb-3 text-center bg-gradient-to-b from-white via-white/95 to-transparent">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E7D32] mb-2">
                  <span>{project.category}</span>
                  {project.isTemplatePlaceholder && (
                    <span className="inline-flex items-center gap-1 text-[#F47721]">
                      · <Info className="w-3 h-3" aria-hidden="true" /> Concept Showcase
                    </span>
                  )}
                </div>

                <h2 className="font-heading text-xl sm:text-2xl font-medium text-[#10291B] group-hover:text-[#2E7D32] transition-colors leading-snug">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h2>

                <p className="mt-1.5 inline-flex items-center justify-center gap-1 text-xs text-[#556157]">
                  <MapPin className="w-3.5 h-3.5 text-[#F47721] shrink-0" aria-hidden="true" />
                  <span>{project.location}</span>
                </p>
              </div>

              {/* Lower Feathered / Mist-Blended Photography Zone */}
              <Link
                href={`/projects/${project.slug}`}
                className="relative flex-1 min-h-[220px] w-full overflow-hidden block"
              >
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Soft upward white mist fade into top dotted card surface */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white via-white/70 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#10291B]/80 via-[#10291B]/25 to-transparent"
                />

                {/* Bottom-left circular avatar/thumbnail badge (matching reference card bottom-left circle) */}
                <div className="absolute bottom-4 left-5 flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-white shadow-md shrink-0 bg-[#174D2A]">
                    <Image
                      src={project.heroImage}
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <span className="text-xs font-semibold text-white drop-shadow-xs">
                    {project.scopeOfWork.length} scope deliverables
                  </span>
                </div>

                {/* Bottom-right action pill */}
                <span className="absolute bottom-4 right-5 inline-flex items-center gap-1 rounded-full bg-white/95 group-hover:bg-[#78B83F] text-[#10291B] px-3.5 py-1.5 text-xs font-semibold shadow-sm transition-colors">
                  <span>View Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>

              {/* Concise Summary Footer */}
              <div className="relative z-10 bg-white px-6 py-4 border-t border-[#E1E8DC] flex items-center justify-between gap-3">
                <p className="text-xs text-[#556157] leading-relaxed line-clamp-2 flex-1">
                  {project.summary}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFocusedIndex(idx);
                    setViewMode("spatial");
                  }}
                  aria-label={`Inspect ${project.title} in spatial wall view`}
                  title="View larger"
                  className="w-9 h-9 rounded-xl bg-[#F7F9F4] hover:bg-[#174D2A] text-[#10291B] hover:text-white border border-[#E1E8DC] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* MODE B: Spatial Panoramic Mist Wall View (Reference Image 1) */
        <div
          className="relative rounded-[28px] border border-[#DCE3D6] bg-white overflow-hidden shadow-[0_24px_70px_rgba(16,41,27,0.10)] min-h-[540px] flex flex-col justify-between p-6 sm:p-10"
          style={{
            backgroundImage:
              "radial-gradient(rgba(23,77,42,0.09) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          {/* Floating Spatial Waypoints along the top (matching Base Camp / Apogee / Explorer) */}
          <div className="relative z-20 grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
            {filtered.slice(0, 3).map((wp, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={wp.slug}
                  type="button"
                  onClick={() => setFocusedIndex(idx)}
                  className={`text-center p-3 rounded-2xl transition-all cursor-pointer ${
                    active
                      ? "bg-white/95 shadow-sm ring-1 ring-[#2E7D32]/25"
                      : "hover:bg-white/70 opacity-75 hover:opacity-100"
                  }`}
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-[#174D2A]/25 text-[#174D2A] mb-1.5">
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <p className="font-heading text-sm sm:text-base font-semibold text-[#10291B] leading-snug">
                    {wp.title}
                  </p>
                  <p className="text-[11px] text-[#556157] mt-0.5">{wp.location}</p>
                </button>
              );
            })}
          </div>

          {/* Center Misty-Feathered Active Project Landscape + Side Edge Peeks */}
          <div className="relative my-6 flex items-center justify-center">
            {prevProject && (
              <button
                type="button"
                onClick={() =>
                  setFocusedIndex(
                    (safeIndex - 1 + filtered.length) % filtered.length
                  )
                }
                aria-label={`Previous project: ${prevProject.title}`}
                className="hidden lg:block absolute -left-16 w-28 h-52 rounded-2xl overflow-hidden border border-[#DCE3D6] shadow-md opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Image
                  src={prevProject.heroImage}
                  alt={prevProject.title}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            )}

            <div className="relative w-full max-w-3xl aspect-[16/9] rounded-3xl overflow-hidden shadow-lg border border-[#E1E8DC]">
              <Image
                src={activeProject.heroImage}
                alt={activeProject.title}
                fill
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-cover"
              />
              {/* Soft outer mist edge blend matching Reference Image 1 */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/80 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/90 via-white/30 to-transparent"
              />

              {/* Focal Coral/Orange '+' Action Dot matching Image 1 */}
              <Link
                href={`/projects/${activeProject.slug}`}
                aria-label={`View Scope for ${activeProject.title}`}
                className="absolute left-6 bottom-6 w-11 h-11 rounded-full bg-[#F47721] hover:bg-[#174D2A] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-110"
              >
                <Plus className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>

            {nextProject && (
              <button
                type="button"
                onClick={() =>
                  setFocusedIndex((safeIndex + 1) % filtered.length)
                }
                aria-label={`Next project: ${nextProject.title}`}
                className="hidden lg:block absolute -right-16 w-28 h-52 rounded-2xl overflow-hidden border border-[#DCE3D6] shadow-md opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Image
                  src={nextProject.heroImage}
                  alt={nextProject.title}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            )}
          </div>

          {/* Bottom Spatial Footer & Floating Controls (matching bottom-left Story + bottom-right View Larger icons) */}
          <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
            <div className="space-y-1 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#174D2A]">
                <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#78B83F] to-[#174D2A] inline-block" />
                <span>
                  {activeProject.category} · {activeProject.location}
                </span>
                {activeProject.isTemplatePlaceholder && (
                  <span className="text-[#F47721]">· Concept Showcase</span>
                )}
              </div>
              <h3 className="font-heading text-xl font-bold text-[#10291B]">
                {activeProject.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#556157]">
                {activeProject.summary} · {activeProject.scopeOfWork.length} scope
                deliverables
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href={`/projects/${activeProject.slug}`}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#174D2A] hover:bg-[#2E7D32] text-white font-semibold text-xs sm:text-sm px-5 py-3 shadow-sm transition-colors"
              >
                <span>View Scope</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                aria-label="Switch back to Gallery Cards view"
                title="Gallery Cards"
                className="w-11 h-11 rounded-2xl bg-[#F7F9F4] hover:bg-[#E1E8DC] border border-[#DCE3D6] text-[#10291B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setFocusedIndex((safeIndex + 1) % filtered.length)
                }
                aria-label="Cycle featured project"
                title="Next showcase"
                className="w-11 h-11 rounded-2xl bg-[#F7F9F4] hover:bg-[#E1E8DC] border border-[#DCE3D6] text-[#10291B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
