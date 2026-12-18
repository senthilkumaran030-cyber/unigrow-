import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Globe2,
  Leaf,
  MapPin,
  Sprout,
  UserCheck,
} from "lucide-react";
import { siteConfig } from "@/lib/cms";

export const metadata: Metadata = {
  title: "About Us | Established 2013",
  description:
    "Learn about UNIGROW Garden Shop & Landscapes, founded by Dr. P. Vimalanathan in 2013 and associated with Aginex Business Ventures Pvt. Ltd. and Agile India Exports.",
  openGraph: {
    title: "About UNIGROW Garden Shop & Landscapes",
    description:
      "Growing with Nature. Building a Greener Tomorrow. Our history since 2013, leadership, capabilities, and Coimbatore & Dharmapuri locations.",
    images: ["/images/project-courtyard.jpg"],
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#10291B] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#78B83F]">
              About UNIGROW
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold leading-tight">
              Growing with Nature. Building a Greener Tomorrow.
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              Established in {siteConfig.establishedYear}, UNIGROW Garden Shop &amp;
              Landscapes has developed its business around landscaping, gardening,
              horticulture and garden-related solutions. Our focus is to help customers
              create beautiful outdoor spaces and support healthy plant growth through
              suitable products and professional services.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-[16/11] rounded-3xl overflow-hidden border border-white/15 shadow-xl">
            <Image
              src="/images/project-courtyard.jpg"
              alt="Residential courtyard garden greenery and lighting"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* History & Founder */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
                Our Journey Since {siteConfig.establishedYear}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#10291B]">
                Company Heritage &amp; Evolution
              </h2>
            </div>
            <p className="text-base text-[#556157] leading-relaxed">
              {siteConfig.corporateGroup.relationshipSummary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-5">
                <p className="font-heading text-2xl font-bold text-[#174D2A]">2013</p>
                <p className="mt-1 text-xs text-[#556157] leading-relaxed">
                  Enterprise founded with agricultural &amp; organic input supply via
                  Agile India Exports.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-5">
                <p className="font-heading text-2xl font-bold text-[#174D2A]">2018</p>
                <p className="mt-1 text-xs text-[#556157] leading-relaxed">
                  Corporate evolution into {siteConfig.corporateGroup.parentEntity},
                  scaling domestic &amp; international reach.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-5">
                <p className="font-heading text-2xl font-bold text-[#174D2A]">
                  UNIGROW
                </p>
                <p className="mt-1 text-xs text-[#556157] leading-relaxed">
                  Dedicated Garden Shop &amp; Landscapes hubs in Coimbatore &amp;
                  Dharmapuri.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#F7F9F4] border border-[#E1E8DC] p-7 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#174D2A] text-white flex items-center justify-center">
                <UserCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F47721]">
                  {siteConfig.founder.role}
                </p>
                <h3 className="font-heading text-2xl font-bold text-[#10291B]">
                  {siteConfig.founder.name}
                </h3>
              </div>
              <p className="text-sm text-[#556157] leading-relaxed">
                {siteConfig.founder.bio}
              </p>

              <div className="pt-4 border-t border-[#E1E8DC] space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#174D2A]">
                  <Building2 className="w-4 h-4 text-[#2E7D32]" />
                  <span>{siteConfig.corporateGroup.parentEntity}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#174D2A]">
                  <Globe2 className="w-4 h-4 text-[#2E7D32]" />
                  <Link href="/exports" className="underline hover:text-[#F47721]">
                    Associated Export Arm: {siteConfig.corporateGroup.exportArmName}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-14 bg-[#F7F9F4] border-y border-[#E1E8DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-white border border-[#E1E8DC] p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#78B83F]/15 text-[#174D2A] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#10291B]">Our Vision</h2>
            <p className="text-sm sm:text-base text-[#556157] leading-relaxed">
              To enrich residential, commercial, and community environments across Tamil
              Nadu with sustainable green spaces and dependable horticultural inputs that
              keep plants happy and healthy.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#E1E8DC] p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#78B83F]/15 text-[#174D2A] flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#10291B]">Our Mission</h2>
            <p className="text-sm sm:text-base text-[#556157] leading-relaxed">
              To combine practical landscape planning, attentive execution, organic soil
              nutrition, and customer-first guidance—offering both turnkey landscaping
              services and authentic gardening supplies under one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities & Locations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-[#E1E8DC] p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Sprout className="w-5 h-5 text-[#2E7D32]" />
                <h2 className="font-heading text-xl font-bold text-[#10291B]">
                  Landscaping Expertise
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-[#556157]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                  <span>2D landscape layouts and 3D garden visualization concepts</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                  <span>Residential, courtyard, rock, topiary, and flower gardens</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                  <span>Indoor/outdoor fountains, artificial waterfalls &amp; lotus ponds</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                  <span>Drip/sprinkler irrigation setup &amp; Annual Maintenance Contracts (AMC)</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E1E8DC] p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Leaf className="w-5 h-5 text-[#F47721]" />
                <h2 className="font-heading text-xl font-bold text-[#10291B]">
                  Product &amp; Supply Capabilities
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm text-[#556157]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                  <span>Live indoor/outdoor plants, plant gifts &amp; designer planters</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                  <span>Organic manures: neem cake, cow dung manure, bone meal, seaweed, biochar &amp; perlite</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                  <span>Microbial bio-fertilizers: Pseudomonas fluorescens, Phosphobacteria &amp; Trichoderma viride</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                  <span>Cocopeat, terrace grow bags, garden tools &amp; greenhouse materials</span>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#10291B] mb-5">
              Our Verified Locations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {siteConfig.contact.locations.map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#174D2A] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-[#10291B]">
                      {loc.label}
                    </h3>
                    <p className="mt-1 text-sm text-[#556157] leading-relaxed">
                      {loc.address}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#174D2A] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-2xl font-bold">
                Start a Conversation with UNIGROW
              </h2>
              <p className="mt-1 text-sm text-white/80">
                Discuss your landscaping project, garden maintenance, or supply enquiry.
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
    </>
  );
}
