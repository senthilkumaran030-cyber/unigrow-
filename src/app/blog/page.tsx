import type { Metadata } from "next";
import { blogPosts } from "@/lib/cms";
import { BlogCatalogClient } from "@/components/BlogCatalogClient";

export const metadata: Metadata = {
  title: "Gardening & Landscaping Blog",
  description:
    "Practical gardening guides from UNIGROW: best plants in Tamil Nadu, residential landscape design, cocopeat benefits, drip vs sprinkler irrigation, lawn care, organic fertilizers, and terrace gardens.",
  openGraph: {
    title: "UNIGROW Gardening & Landscaping Knowledge Centre",
    description:
      "Expert guides on Tamil Nadu plants, landscaping, cocopeat, irrigation, lawn care, and organic nutrition.",
    images: ["/images/blog-terrace-garden.jpg"],
  },
};

export default function BlogPage() {
  return (
    <section className="bg-[#F7F9F4] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2E7D32]">
            Knowledge Centre
          </p>
          <h1 className="mt-2 font-heading text-4xl sm:text-5xl font-bold text-[#10291B] tracking-tight leading-[1.08]">
            Gardening &amp; Landscaping Guides
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#556157] max-w-2xl mx-auto leading-relaxed">
            Practical horticultural insights on plant selection for Tamil Nadu,
            residential landscape planning, irrigation efficiency, cocopeat media, and
            organic soil nutrition.
          </p>
        </div>

        <BlogCatalogClient posts={blogPosts} />
      </div>
    </section>
  );
}
