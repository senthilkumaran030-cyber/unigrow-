import type { Metadata } from "next";
import { products } from "@/lib/cms";
import { ProductsHangingGallery } from "@/components/ProductsHangingGallery";

export const metadata: Metadata = {
  title: "Garden Products & Horticultural Supplies",
  description:
    "Browse UNIGROW Garden Shop products: live plants, plant gifts, designer pots, organic manures (neem cake, cow dung, bone meal, seaweed, perlite, biochar), bio-fertilizers, cocopeat, grow bags, garden tools, and greenhouse materials.",
  openGraph: {
    title: "Our Products | UNIGROW Garden Shop & Landscapes",
    description:
      "Complete horticultural products for home gardeners, landscapers, and agricultural buyers in Tamil Nadu.",
    images: ["/images/product-live-plants.jpg"],
  },
};

export default function ProductsPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F7F9F4] to-[#E5ECE0] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Two-Column Editorial Header matching reference layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-7 space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#556157]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
              <span>Our Products</span>
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.05] text-[#10291B]">
              Everything You Need{" "}
              <span className="block font-medium text-[#2E7D32]">
                to Grow Beautiful Gardens
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base text-[#556157] leading-relaxed">
              From healthy indoor and outdoor live plants to organic manures,
              bio-fertilizers, cocopeat, grow bags, garden tools, and greenhouse
              supplies—explore our full product catalog and submit retail or bulk
              enquiries.
            </p>
          </div>
        </div>

        {/* Hanging Lanyard-String Interactive Badge Cards */}
        <ProductsHangingGallery products={products} />
      </div>
    </section>
  );
}
