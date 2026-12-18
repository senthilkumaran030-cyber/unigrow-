import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Info, MapPin } from "lucide-react";
import { projects, services, getProjectBySlug } from "@/lib/cms";
import { EnquiryForm } from "@/components/EnquiryForm";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.seo.title,
    description: project.seo.description,
    openGraph: {
      title: project.seo.title,
      description: project.seo.description,
      images: [project.heroImage],
    },
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-24 max-w-4xl mx-auto px-4 text-sm text-[#556157]">
          Loading project details...
        </div>
      }
    >
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const relatedServices = services.filter((s) =>
    project.relatedServiceSlugs.includes(s.slug)
  );

  return (
    <>
      <section className="bg-[#F7F9F4] border-b border-[#E1E8DC] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#556157] mb-5 flex items-center gap-2">
            <Link href="/" className="hover:text-[#174D2A]">
              Home
            </Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-[#174D2A]">
              Our Projects
            </Link>
            <span>/</span>
            <span className="text-[#174D2A] font-semibold">{project.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-[#174D2A] text-white text-xs font-semibold">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#556157]">
              <MapPin className="w-3.5 h-3.5 text-[#F47721]" />
              {project.location}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#10291B] max-w-4xl leading-tight">
            {project.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#556157] max-w-3xl leading-relaxed">
            {project.summary}
          </p>

          {project.isTemplatePlaceholder && (
            <div className="mt-6 rounded-2xl bg-white border border-[#F47721]/30 p-4 flex items-start gap-3 max-w-3xl text-xs sm:text-sm text-[#556157]">
              <Info className="w-5 h-5 text-[#F47721] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#174D2A]">{project.templateNotice}:</strong>{" "}
                Photographs shown here illustrate UNIGROW&apos;s landscaping scope and
                are marked as editable slots for genuine project imagery.
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            {/* Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#E1E8DC]">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
              {project.galleryImages.length > 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.galleryImages.slice(1).map((img) => (
                    <figure
                      key={img.caption}
                      className="rounded-2xl overflow-hidden border border-[#E1E8DC] bg-[#F7F9F4]"
                    >
                      <div className="relative aspect-[16/10]">
                        <Image
                          src={img.src}
                          alt={img.caption}
                          fill
                          sizes="(max-width: 640px) 100vw, 30vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="p-3 text-xs text-[#556157]">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>

            {/* Project Narrative */}
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#10291B]">
                Project Approach &amp; Overview
              </h2>
              {project.description.map((para) => (
                <p key={para} className="text-base text-[#556157] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {/* Scope of Work */}
            <div className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-6 sm:p-7">
              <h2 className="font-heading text-xl font-bold text-[#174D2A] mb-4">
                Scope of Work
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-[#242B25]">
                {project.scopeOfWork.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Before & After Comparison Slot */}
            <div className="rounded-2xl border border-dashed border-[#2E7D32]/35 bg-[#F7F9F4]/60 p-6">
              <h2 className="font-heading text-xl font-bold text-[#10291B] mb-3">
                Before &amp; After Comparison
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white border border-[#E1E8DC] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F47721]">
                    {project.beforeAfterNotes.beforeLabel}
                  </p>
                  <p className="mt-1.5 text-sm text-[#556157]">
                    {project.beforeAfterNotes.beforeSummary}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-[#E1E8DC] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
                    {project.beforeAfterNotes.afterLabel}
                  </p>
                  <p className="mt-1.5 text-sm text-[#556157]">
                    {project.beforeAfterNotes.afterSummary}
                  </p>
                </div>
              </div>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-[#10291B] mb-4">
                  Services Involved
                </h2>
                <div className="flex flex-wrap gap-3">
                  {relatedServices.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F9F4] border border-[#E1E8DC] hover:border-[#2E7D32] px-4 py-2 text-sm font-semibold text-[#174D2A] transition-colors"
                    >
                      <span>{s.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <EnquiryForm
                compact
                defaultServiceOrProduct={relatedServices[0]?.title ?? "Landscape Design Services"}
                heading="Discuss a Project Like This"
                subheading="Share your site location and requirements for a personalized consultation."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
