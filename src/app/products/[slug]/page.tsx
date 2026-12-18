import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Mail, Phone, Sprout } from "lucide-react";
import { products, siteConfig, getProductBySlug } from "@/lib/cms";
import { LucideIconMap } from "@/components/LucideIconMap";
import { EnquiryForm } from "@/components/EnquiryForm";

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: [product.image],
    },
  };
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-24 max-w-4xl mx-auto px-4 text-sm text-[#556157]">
          Loading product details...
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = products.filter((p) =>
    product.relatedProductSlugs.includes(p.slug)
  );

  return (
    <>
      <section className="bg-[#F7F9F4] border-b border-[#E1E8DC] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#556157] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[#174D2A]">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#174D2A]">
              Our Products
            </Link>
            <span>/</span>
            <span className="text-[#174D2A] font-semibold">{product.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E1E8DC] text-[#174D2A] text-xs font-semibold">
                <LucideIconMap name={product.iconName} className="w-4 h-4 text-[#2E7D32]" />
                <span>UNIGROW Horticultural Supply</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#10291B] leading-tight">
                {product.title}
              </h1>
              <p className="text-base sm:text-lg text-[#556157] leading-relaxed">
                {product.introduction}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="#bulk-enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white font-semibold text-sm px-6 py-3 shadow-sm transition-colors"
                >
                  <span>Bulk &amp; Retail Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${siteConfig.contact.phones[0].replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E1E8DC] text-[#174D2A] hover:border-[#2E7D32] font-semibold text-sm px-5 py-3 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F47721]" />
                  <span>{siteConfig.contact.phones[0]}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[16/11] rounded-3xl overflow-hidden border border-[#E1E8DC] shadow-md bg-white">
              <Image
                src={product.image}
                alt={product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            {/* Confirmed Variants */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#10291B] mb-4">
                Available Product Range &amp; Variants
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.confirmedVariants.map((variant) => (
                  <div
                    key={variant.name}
                    className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-5"
                  >
                    <h3 className="font-heading font-bold text-base text-[#174D2A]">
                      {variant.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#556157] leading-relaxed">
                      {variant.summary}
                    </p>
                  </div>
                ))}
              </div>
              {product.variantsNote && (
                <p className="mt-3 text-xs text-[#556157] italic">
                  {product.variantsNote}
                </p>
              )}
            </div>

            {/* Benefits */}
            <div className="rounded-2xl border border-[#E1E8DC] p-6 sm:p-7">
              <h2 className="font-heading text-xl font-bold text-[#10291B] mb-4">
                Key Benefits
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-[#556157]">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications & Usage Guidance */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-6">
                <h3 className="font-heading text-lg font-bold text-[#10291B] mb-3">
                  Applications
                </h3>
                <ul className="space-y-2.5 text-sm text-[#556157]">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F47721] shrink-0 mt-2" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F7F9F4] border border-[#E1E8DC] p-6">
                <h3 className="font-heading text-lg font-bold text-[#10291B] mb-3 flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-[#2E7D32]" />
                  <span>Usage Guidance</span>
                </h3>
                <ul className="space-y-2.5 text-sm text-[#556157]">
                  {product.usageGuidance.map((guide) => (
                    <li key={guide} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#78B83F] shrink-0 mt-0.5" />
                      <span>{guide}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Block */}
            <div className="rounded-2xl bg-[#10291B] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading text-lg font-bold">
                  Need Stock Confirmation or Bulk Pricing?
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-white/75">
                  Speak directly with our Coimbatore or Dharmapuri supply desks.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={`tel:${siteConfig.contact.phones[0].replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#78B83F] text-[#10291B] font-semibold text-xs px-4 py-2.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{siteConfig.contact.phones[0]}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-xs px-4 py-2.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Team</span>
                </a>
              </div>
            </div>
          </div>

          <div id="bulk-enquiry" className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <EnquiryForm
                compact
                enquiryType="bulk"
                defaultServiceOrProduct={`Product: ${product.title}`}
                heading={`Enquire About ${product.title}`}
                subheading="Specify approximate quantity, city, and whether your requirement is for home gardening or bulk landscaping."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-14 bg-[#F7F9F4] border-t border-[#E1E8DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#10291B] mb-6">
            Related Garden Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/products/${rel.slug}`}
                className="group rounded-2xl bg-white border border-[#E1E8DC] overflow-hidden hover:shadow-md transition-all"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-lg text-[#10291B] group-hover:text-[#174D2A]">
                    {rel.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#556157] line-clamp-2">
                    {rel.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
