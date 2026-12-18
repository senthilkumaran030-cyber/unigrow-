"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Info } from "lucide-react";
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

interface ProjectsShowcaseProps {
  projects: ProjectCaseStudy[];
  limit?: number;
}

export function ProjectsShowcase({ projects, limit }: ProjectsShowcaseProps) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.category === selected);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-[#174D2A] text-white shadow-xs"
                  : "bg-[#F7F9F4] text-[#242B25] border border-[#E1E8DC] hover:border-[#2E7D32] hover:text-[#174D2A]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayed.map((project) => (
          <article
            key={project.slug}
            className="group rounded-2xl bg-white border border-[#E1E8DC] overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
          >
            <Link
              href={`/projects/${project.slug}`}
              className="relative aspect-[16/10] overflow-hidden bg-[#F7F9F4]"
            >
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-[#10291B]/85 backdrop-blur-xs text-white text-[11px] font-semibold">
                  {project.category}
                </span>
                {project.isTemplatePlaceholder && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/92 text-[#174D2A] text-[10px] font-semibold shadow-xs">
                    <Info className="w-3 h-3 text-[#F47721]" />
                    Concept Showcase
                  </span>
                )}
              </div>
            </Link>

            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-1.5 text-xs text-[#556157] mb-2">
                <MapPin className="w-3.5 h-3.5 text-[#F47721] shrink-0" aria-hidden="true" />
                <span>{project.location}</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-[#174D2A] group-hover:text-[#2E7D32] transition-colors">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
              <p className="mt-2 text-sm text-[#556157] leading-relaxed line-clamp-2 flex-1">
                {project.summary}
              </p>

              <div className="mt-4 pt-4 border-t border-[#E1E8DC] flex items-center justify-between">
                <span className="text-xs font-medium text-[#556157]">
                  {project.scopeOfWork.length} scope deliverables
                </span>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#174D2A] hover:text-[#F47721] transition-colors"
                >
                  <span>View Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
