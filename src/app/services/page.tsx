import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/cms";
import { ServicesAccordionShowcase } from "@/components/ServicesAccordionShowcase";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Our Landscaping & Gardening Services",
  description:
    "Explore UNIGROW's complete landscaping services in Coimbatore and Tamil Nadu: gardening, landscape design, fountain installations, irrigation setup, garden maintenance (AMC), and 2D/3D design.",
  openGraph: {
    title: "Landscaping & Gardening Services | UNIGROW Garden Shop & Landscapes",
    description:
      "Gardening, landscape design, water features, drip & sprinkler irrigation, AMC maintenance, and 2D/3D visualization.",
    images: ["/images/service-landscape-design.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Studio White Showcase with Expanding Pill-Slice Accordion (matching reference) */}
      <section className="relative overflow-hidden bg-white border-b border-[#E1E8DC] pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 rounded-full bg-[#F7F9F4] border border-[#E1E8DC] shadow-2xs pl-2 pr-4 py-1.5 mb-6">
              <div className="flex -space-x-2">
                {services.slice(0, 3).map((s) => (
                  <div
                    key={s.slug}
                    className="relative w-6 h-6 rounded-full overflow-hidden ring-2 ring-white"
                  >
                    <Image
                      src={s.cardImage}
                      alt=""
                      fill
                      sizes="24px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <span className="text-xs font-semibold tracking-wide text-[#242B25]">
                Our Services
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2E7D32] pl-2 border-l border-[#E1E8DC]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
                <span>Coimbatore &amp; Tamil Nadu</span>
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#10291B] leading-[1.08] tracking-tight">
              Complete Landscaping &amp;{" "}
              <span className="text-[#F47721]">Gardening Solutions</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#556157] max-w-2xl mx-auto leading-relaxed">
              From 2D/3D landscape concepts and customized residential gardens to
              fountains, automated irrigation, and Annual Maintenance Contracts (AMC),
              UNIGROW delivers end-to-end outdoor care across Coimbatore, Dharmapuri, and
              Tamil Nadu.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#service-quote"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F47721] hover:bg-[#174D2A] text-white font-semibold text-sm px-6 py-3 shadow-sm transition-colors"
              >
                <span>Request Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="#services-overview"
                className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-[#174D2A] text-[#10291B] hover:text-white border border-[#E1E8DC] font-semibold text-sm px-6 py-3 shadow-2xs transition-colors"
              >
                <span>View Service Details</span>
              </Link>
            </div>
          </div>

          <div id="services-overview">
            <ServicesAccordionShowcase services={services} />
          </div>
        </div>
      </section>

      <section id="service-quote" className="py-16 bg-[#F7F9F4] border-t border-[#E1E8DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            heading="Plan Your Landscaping or Maintenance Project"
            subheading="Tell us about your property and selected service, and our team will schedule a consultation."
          />
        </div>
      </section>
    </>
  );
}
