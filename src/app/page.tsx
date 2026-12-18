import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Globe2,
  Leaf,
  Mail,
  MapPin,
  MessageSquareQuote,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  services,
  products,
  projects,
  testimonialsConfig,
  siteConfig,
} from "@/lib/cms";
import { LucideIconMap } from "@/components/LucideIconMap";
import { PalazzoHero } from "@/components/PalazzoHero";
import { ProductEnquiryButton } from "@/components/ProductEnquiryButton";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { EnquiryForm } from "@/components/EnquiryForm";

export default function HomePage() {

  const businessHighlights = [
    {
      title: `Established in ${siteConfig.establishedYear}`,
      subtitle: "Over a decade of horticultural & agro experience",
    },
    {
      title: "Landscaping & Gardening",
      subtitle: "Design, execution, water features & AMC care",
    },
    {
      title: "Residential & Commercial",
      subtitle: "Homes, villas, courtyards & institutional sites",
    },
    {
      title: "Horticultural Supplies",
      subtitle: "Live plants, cocopeat, organic manures & tools",
    },
    {
      title: "International Supply Experience",
      subtitle: "Backed by Aginex Business Ventures Pvt. Ltd.",
    },
  ];

  const whyChoosePoints = [
    {
      icon: Compass,
      title: "Customized Solutions",
      description:
        "Every garden is planned around its unique space, purpose and requirements.",
    },
    {
      icon: ShieldCheck,
      title: "Quality Workmanship",
      description:
        "We focus on thoughtful planning, suitable materials and professional execution.",
    },
    {
      icon: Sparkles,
      title: "Complete Gardening Solutions",
      description:
        "From design and development to garden products and maintenance.",
    },
    {
      icon: Leaf,
      title: "Sustainable Practices",
      description:
        "Promoting responsible gardening and efficient use of natural resources.",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Consultation",
      description:
        "Understand the customer's garden requirements, preferences and available space.",
    },
    {
      step: "02",
      title: "Planning and Design",
      description:
        "Develop suitable landscaping concepts and garden plans.",
    },
    {
      step: "03",
      title: "Implementation",
      description:
        "Execute the approved landscaping and gardening work.",
    },
    {
      step: "04",
      title: "Maintenance and Care",
      description:
        "Provide ongoing gardening guidance and maintenance services where contracted.",
    },
  ];

  return (
    <>
      {/* SECTION 03: HERO SECTION */}
      <PalazzoHero />

      {/* SECTION 04: TRUST AND BUSINESS HIGHLIGHTS */}
      <section className="bg-white border-y border-[#E1E8DC] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2E7D32]">
                Verified Company Profile
              </p>
              <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-[#10291B]">
                Growing Green Spaces. Building Lasting Relationships.
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D2A] hover:text-[#F47721] transition-colors shrink-0"
            >
              <span>About UNIGROW &amp; Our Heritage</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {businessHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-4 flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#174D2A]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#556157] leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: OUR SERVICES */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
                Our Services
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#10291B]">
                Complete Landscaping &amp; Gardening Solutions
              </h2>
              <p className="mt-3 text-base text-[#556157] leading-relaxed">
                Discover professional landscaping, garden development, irrigation and
                maintenance solutions designed to bring beauty, functionality and
                sustainability to your outdoor spaces.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D2A] hover:text-[#F47721] transition-colors shrink-0"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <article
                key={service.slug}
                className="group rounded-2xl bg-white border border-[#E1E8DC] overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="relative aspect-[16/10] overflow-hidden bg-[#F7F9F4]"
                >
                  <Image
                    src={service.cardImage}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 rounded-xl bg-[#F7F9F4] border border-[#E1E8DC] text-[#174D2A] group-hover:bg-[#174D2A] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <LucideIconMap name={service.iconName} className="w-5 h-5" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#10291B] group-hover:text-[#174D2A]">
                      <Link href={`/services/${service.slug}`}>{service.title}</Link>
                    </h3>
                  </div>

                  <p className="text-sm text-[#556157] leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E1E8DC] flex items-center justify-between">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D2A] group-hover:text-[#F47721] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: WHY CHOOSE UNIGROW */}
      <section className="relative overflow-hidden bg-[#10291B] text-white py-16 lg:py-20">
        <Image
          src="/images/foliage-dark-bg.jpg"
          alt="Rich dark forest-green natural garden foliage"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#10291B] via-[#10291B]/92 to-[#174D2A]/85"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#78B83F]">
                Why Choose UNIGROW
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-tight">
                Beautiful Landscapes. Healthy Gardens. Lasting Value.
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                At UNIGROW, we combine creative landscaping, professional expertise and
                quality horticultural solutions to create green spaces that inspire and
                last.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#78B83F] hover:bg-[#F47721] text-[#10291B] hover:text-white font-semibold text-sm px-6 py-3 shadow-md transition-colors"
                >
                  <span>Discover UNIGROW</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChoosePoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="rounded-2xl bg-white/8 backdrop-blur-xs border border-white/12 p-6 hover:border-[#78B83F]/50 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#78B83F]/15 text-[#78B83F] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/75 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: OUR PRODUCTS */}
      <section className="py-16 lg:py-20 bg-[#F7F9F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
                Our Products
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#10291B]">
                Everything You Need to Grow Beautiful Gardens
              </h2>
              <p className="mt-3 text-base text-[#556157] leading-relaxed">
                Explore UNIGROW&apos;s range of gardening and horticultural products for
                homeowners, gardening enthusiasts, landscapers and agricultural
                professionals.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D2A] hover:text-[#F47721] transition-colors shrink-0"
            >
              <span>Explore All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <article
                key={product.slug}
                className="group rounded-2xl bg-white border border-[#E1E8DC] overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[16/10] overflow-hidden bg-white"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#78B83F]/15 text-[#174D2A] flex items-center justify-center shrink-0">
                      <LucideIconMap name={product.iconName} className="w-4 h-4" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#10291B] group-hover:text-[#174D2A]">
                      <Link href={`/products/${product.slug}`}>{product.title}</Link>
                    </h3>
                  </div>

                  <p className="text-sm text-[#556157] leading-relaxed flex-1">
                    {product.shortDescription}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#E1E8DC] flex items-center justify-between gap-2">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#174D2A] hover:text-[#2E7D32] transition-colors"
                    >
                      <span>Explore Products</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <ProductEnquiryButton productName={product.title} label="Enquire" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: OUR PROJECTS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
                Our Work
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#10291B]">
                Bringing Green Dreams to Life
              </h2>
              <p className="mt-3 text-base text-[#556157] leading-relaxed">
                Explore landscaping and gardening projects that demonstrate our approach
                to creating beautiful, functional and sustainable outdoor spaces.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174D2A] hover:text-[#F47721] transition-colors shrink-0"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ProjectsShowcase projects={projects} limit={6} />
        </div>
      </section>

      {/* SECTION 09: OUR PROCESS */}
      <section className="py-16 lg:py-20 bg-[#F7F9F4] border-y border-[#E1E8DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
              Our Process
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#10291B]">
              From Your Garden Idea to a Beautiful Reality
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-white border border-[#E1E8DC] p-6 shadow-xs relative"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#174D2A] text-white font-heading font-bold text-sm mb-4">
                  {step.step}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#10291B]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#556157] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: CUSTOMER TESTIMONIALS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
                Client Feedback
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#10291B]">
                Trusted for Creating Beautiful Green Spaces
              </h2>
            </div>

            <div className="lg:col-span-8">
              {testimonialsConfig.verifiedReviews.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {testimonialsConfig.verifiedReviews.map((review) => (
                    <blockquote
                      key={review.id}
                      className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-6 flex flex-col justify-between"
                    >
                      <p className="text-sm text-[#242B25] leading-relaxed">
                        &ldquo;{review.feedback}&rdquo;
                      </p>
                      <footer className="mt-4 pt-3 border-t border-[#E1E8DC] text-xs">
                        <strong className="text-[#174D2A] block">
                          {review.customerName}
                        </strong>
                        <span className="text-[#556157]">{review.relatedService}</span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-[#F7F9F4] border border-dashed border-[#2E7D32]/35 p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#174D2A]/10 text-[#174D2A] flex items-center justify-center shrink-0">
                    <MessageSquareQuote className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading text-lg font-bold text-[#174D2A]">
                      {testimonialsConfig.placeholderNotice.heading}
                    </h3>
                    <p className="text-sm text-[#556157] leading-relaxed">
                      {testimonialsConfig.placeholderNotice.description}
                    </p>
                    <p className="text-xs font-medium text-[#2E7D32]">
                      {testimonialsConfig.placeholderNotice.note}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: CALL TO ACTION */}
      <section className="relative overflow-hidden bg-[#10291B] text-white py-14 lg:py-16">
        <Image
          src="/images/foliage-dark-bg.jpg"
          alt="Natural green foliage canopy"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#10291B]/95 via-[#174D2A]/90 to-[#10291B]/95"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold">
              Ready to Transform Your Outdoor Space?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-white/80 leading-relaxed">
              Whether you are planning a new garden, redesigning your landscape or
              looking for professional garden maintenance, UNIGROW is here to help.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="#quote-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#78B83F] hover:bg-[#F47721] text-[#10291B] hover:text-white font-semibold text-sm px-6 py-3.5 shadow-md transition-colors"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm px-6 py-3.5 transition-colors"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 12: CONTACT SECTION */}
      <section id="quote-form" className="py-16 lg:py-20 bg-[#F7F9F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
                  Contact &amp; Free Quotation
                </p>
                <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#10291B]">
                  Let&apos;s Create Something Green Together
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#556157] leading-relaxed">
                  Reach out to our Coimbatore or Dharmapuri teams for residential or
                  commercial landscaping consultations, AMC maintenance, or horticultural
                  product enquiries.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#E1E8DC] p-6 space-y-4">
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
                    Direct Contact
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {siteConfig.contact.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#174D2A] hover:text-[#F47721] transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                        <span>{phone}</span>
                      </a>
                    ))}
                  </div>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#174D2A] hover:text-[#F47721] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-[#E1E8DC] space-y-4">
                  {siteConfig.contact.locations.map((loc) => (
                    <div key={loc.id} className="flex items-start gap-2.5">
                      <MapPin
                        className="w-4 h-4 text-[#2E7D32] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-semibold text-[#10291B]">{loc.label}</p>
                        <p className="text-[#556157] text-xs leading-relaxed mt-0.5">
                          {loc.address}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#E1E8DC] flex items-center gap-2 text-xs text-[#556157]">
                  <Globe2 className="w-4 h-4 text-[#2E7D32] shrink-0" aria-hidden="true" />
                  <span>
                    Agricultural exports handled separately by{" "}
                    <Link
                      href="/exports"
                      className="font-semibold text-[#174D2A] underline hover:text-[#F47721]"
                    >
                      Agile India Exports
                    </Link>
                    .
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                heading="Request a Free Garden Quote"
                subheading="Fill in your project or product details below and our team will respond promptly."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
