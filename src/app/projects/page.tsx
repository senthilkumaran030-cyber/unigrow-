import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { projects } from "@/lib/cms";
import { ProjectsGalleryWall } from "@/components/ProjectsGalleryWall";

export const metadata: Metadata = {
  title: "Our Landscaping Projects & Case Studies",
  description:
    "Browse UNIGROW Garden Shop & Landscapes portfolio scopes across residential landscaping, commercial greenery, gardening, irrigation, fountains, and maintenance.",
  openGraph: {
    title: "Our Projects | UNIGROW Garden Shop & Landscapes",
    description:
      "Landscaping, courtyard garden, fountain, irrigation, and AMC maintenance case-study structures.",
    images: ["/images/hero-garden.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <div
      className="bg-gradient-to-b from-[#F7F9F4] via-[#F2F5EE] to-[#E9EFE4]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(23,77,42,0.08) 1px, transparent 1px), linear-gradient(to bottom, #F8FAF6, #EDF2E8)",
        backgroundSize: "18px 18px, 100% 100%",
      }}
    >
      {/* Minimal Architectural Gallery Header matching Reference Top Strip */}
      <section className="border-b border-[#DCE3D6] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
              Our Projects
            </p>
            <h1 className="mt-2 font-heading text-3xl sm:text-5xl font-bold text-[#10291B] max-w-3xl leading-tight">
              Bringing Green Dreams to Life
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#556157] max-w-xl leading-relaxed">
            Explore landscaping and gardening project categories that demonstrate our
            methodology across residential gardens, commercial grounds, fountains,
            irrigation systems, and ongoing maintenance.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-white/90 backdrop-blur-xs border border-[#DCE3D6] p-5 flex items-start gap-3.5 text-sm text-[#556157] shadow-2xs">
            <Info className="w-5 h-5 text-[#F47721] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-[#174D2A]">Portfolio Transparency Notice:</strong>{" "}
              The items below use illustrative concept photography and structured
              case-study templates rather than misrepresenting reference imagery as
              completed UNIGROW site photos. Genuine UNIGROW project photographs and
              before-and-after comparisons can be added directly via{" "}
              <code className="text-xs bg-[#F7F9F4] px-1.5 py-0.5 rounded">
                src/data/projects.json
              </code>
              .
            </p>
          </div>

          <ProjectsGalleryWall projects={projects} />

          <div className="rounded-3xl bg-[#174D2A] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-md">
            <div>
              <h2 className="font-heading text-2xl font-bold">
                Planning a Similar Landscape or Garden Project?
              </h2>
              <p className="mt-1 text-sm text-white/80">
                Request a site consultation with our Coimbatore or Dharmapuri team.
              </p>
            </div>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#78B83F] hover:bg-[#F47721] text-[#10291B] hover:text-white font-semibold text-sm px-6 py-3 transition-colors shrink-0"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
