import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { services, projects, getServiceBySlug } from "@/lib/cms";
import { LucideIconMap } from "@/components/LucideIconMap";
import { FAQAccordion } from "@/components/FAQAccordion";
import { EnquiryForm } from "@/components/EnquiryForm";

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      images: [service.heroImage],
    },
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-24 max-w-4xl mx-auto px-4 text-sm text-[#556157]">
          Loading service details...
        </div>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = services.filter((s) =>
    service.relatedServiceSlugs.includes(s.slug)
  );
  const relatedProjects = projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: {
      "@type": "LocalBusiness",
      name: "UNIGROW Garden Shop & Landscapes",
      areaServed: "Coimbatore, Dharmapuri, Tamil Nadu",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Service Hero */}
      <section className="relative overflow-hidden bg-[#10291B] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center min-h-[420px]">
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
            <nav aria-label="Breadcrumb" className="text-xs text-white/70 mb-4 flex items-center gap-2">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white">
                Our Services
              </Link>
              <span>/</span>
              <span className="text-[#78B83F] font-semibold">{service.title}</span>
            </nav>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#78B83F] text-xs font-semibold mb-4">
              <LucideIconMap name={service.iconName} className="w-4 h-4" />
              <span>UNIGROW Professional Service</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-bold leading-tight">
              {service.title}
            </h1>
            <p className="mt-4 text-base text-white/85 leading-relaxed max-w-xl">
              {service.introduction}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#service-quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#78B83F] hover:bg-[#F47721] text-[#10291B] hover:text-white font-semibold text-sm px-6 py-3 transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3 transition-colors"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-[280px] sm:h-[360px] lg:h-[440px]">
            <Image
              src={service.heroImage}
              alt={service.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#10291B] to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            {/* Detailed Description */}
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10291B]">
                Service Overview &amp; Scope
              </h2>
              <div className="mt-4 space-y-4 text-base text-[#556157] leading-relaxed">
                {service.detailedDescription.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            {/* Coverage Areas */}
            <div className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-6 sm:p-7">
              <h3 className="font-heading text-xl font-bold text-[#174D2A] mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#F47721]" />
                <span>What We Cover</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.coverageAreas.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#242B25]">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits & Applications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-[#E1E8DC] p-6">
                <h3 className="font-heading text-lg font-bold text-[#10291B] mb-3">
                  Key Benefits
                </h3>
                <ul className="space-y-2.5 text-sm text-[#556157]">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#78B83F] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E1E8DC] p-6">
                <h3 className="font-heading text-lg font-bold text-[#10291B] mb-3">
                  Ideal Applications
                </h3>
                <ul className="space-y-2.5 text-sm text-[#556157]">
                  {service.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F47721] shrink-0 mt-2" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Work Process */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#10291B] mb-5">
                How We Execute {service.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.workProcess.map((wp) => (
                  <div
                    key={wp.step}
                    className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-5"
                  >
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#174D2A] text-white text-xs font-bold mb-3">
                      0{wp.step}
                    </span>
                    <h3 className="font-heading font-bold text-base text-[#10291B]">
                      {wp.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#556157] leading-relaxed">
                      {wp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#10291B] mb-4">
                Frequently Asked Questions
              </h2>
              <FAQAccordion items={service.faqs} />
            </div>
          </div>

          {/* Sticky Quote Sidebar */}
          <div id="service-quote" className="lg:col-span-5 space-y-6">
            <div className="lg:sticky lg:top-24">
              <EnquiryForm
                compact
                defaultServiceOrProduct={service.title}
                heading={`Get a Quote for ${service.title}`}
                subheading="Share your location and garden dimensions for a tailored consultation."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-14 bg-[#F7F9F4] border-t border-[#E1E8DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-7">
              <h2 className="font-heading text-2xl font-bold text-[#10291B]">
                Related Scope Showcases
              </h2>
              <Link
                href="/projects"
                className="text-sm font-semibold text-[#174D2A] hover:text-[#F47721] inline-flex items-center gap-1"
              >
                All Projects <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((pr) => (
                <Link
                  key={pr.slug}
                  href={`/projects/${pr.slug}`}
                  className="group rounded-2xl bg-white border border-[#E1E8DC] overflow-hidden flex flex-col sm:flex-row hover:shadow-md transition-all"
                >
                  <div className="relative sm:w-48 aspect-[16/10] sm:aspect-auto shrink-0">
                    <Image
                      src={pr.heroImage}
                      alt={pr.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 200px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2E7D32]">
                      {pr.category} · Showcase Template
                    </span>
                    <h3 className="mt-1 font-heading font-bold text-lg text-[#10291B] group-hover:text-[#174D2A]">
                      {pr.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#556157] line-clamp-2">
                      {pr.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="py-14 bg-white border-t border-[#E1E8DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#10291B] mb-6">
            Explore Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group rounded-2xl border border-[#E1E8DC] bg-[#F7F9F4]/60 p-5 hover:border-[#2E7D32] hover:bg-white transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E1E8DC] text-[#174D2A] flex items-center justify-center mb-3">
                  <LucideIconMap name={rel.iconName} className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#10291B] group-hover:text-[#174D2A]">
                  {rel.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#556157] line-clamp-2">
                  {rel.shortDescription}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#174D2A] group-hover:text-[#F47721]">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
