"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, RotateCw } from "lucide-react";
import type { ProductCategory } from "@/types/cms";
import { LucideIconMap } from "@/components/LucideIconMap";
import { ProductEnquiryButton } from "@/components/ProductEnquiryButton";

const HANG_TILTS = [
  "lg:-rotate-[2deg]",
  "lg:rotate-[1.25deg] lg:translate-y-2",
  "lg:-rotate-[1.5deg]",
];

function HangingProductCard({
  product,
  index,
  tiltClass,
}: {
  product: ProductCategory;
  index: number;
  tiltClass: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const numLabel = `#${String(index + 1).padStart(2, "0")}`;

  return (
    <div className="relative flex flex-col items-center w-full">
      {/* Vertical drop string + metallic clip (desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex flex-col items-center -mb-2 z-20 pointer-events-none"
      >
        <span className="w-2 h-2 rounded-full bg-[#9AA59C] ring-2 ring-white shadow-xs" />
        <span className="w-[1.5px] h-7 bg-[#8D998F]/70" />
        <span className="w-7 h-3 rounded-t-md bg-gradient-to-b from-[#DCE2DC] to-[#A9B3AA] border border-[#8D998F]/50 shadow-xs flex items-center justify-center">
          <span className="w-2.5 h-1 rounded-full bg-[#556157]/60" />
        </span>
      </div>

      {/* Hanging Badge Card Container with 3D Flip */}
      <div
        className={`group w-full max-w-[360px] mx-auto transition-transform duration-500 ease-out hover:rotate-0 hover:-translate-y-1.5 ${tiltClass}`}
        style={{ perspective: "1200px" }}
      >
        <div
          className="relative w-full h-[480px] transition-transform duration-700"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* FRONT FACE (Hanging Badge Card) */}
          <article
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 w-full h-full rounded-[26px] bg-white border border-[#DCE3D6] shadow-[0_22px_50px_rgba(16,41,27,0.10)] p-5 flex flex-col overflow-hidden"
          >
            {/* Subtle hover sheen overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/35 via-transparent to-[#78B83F]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />

            {/* Badge Top Slot & Header */}
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-[#556157] mb-3">
              <span>Our Products</span>
              <div className="flex items-center gap-2">
                <span className="text-[#174D2A]">{numLabel}</span>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  aria-label={`Flip ${product.title} card for variants`}
                  title="Flip card"
                  className="p-1 rounded-full hover:bg-[#F7F9F4] text-[#556157] hover:text-[#174D2A] transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Framed Product Photo */}
            <Link
              href={`/products/${product.slug}`}
              className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#F7F9F4] border border-[#E1E8DC] shrink-0"
            >
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </Link>

            {/* Title & Description */}
            <div className="mt-4 flex-1 flex flex-col">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#78B83F]/15 text-[#174D2A] flex items-center justify-center shrink-0">
                  <LucideIconMap name={product.iconName} className="w-3.5 h-3.5" />
                </span>
                <h2 className="font-heading text-lg font-bold text-[#10291B] leading-snug">
                  <Link
                    href={`/products/${product.slug}`}
                    className="hover:text-[#2E7D32] transition-colors"
                  >
                    {product.title}
                  </Link>
                </h2>
              </div>

              <p className="mt-2 text-xs sm:text-sm text-[#556157] leading-relaxed line-clamp-3 flex-1">
                {product.shortDescription}
              </p>

              {/* Footer Action Row */}
              <div className="mt-4 pt-3.5 border-t border-[#E1E8DC] flex items-center justify-between gap-2">
                <ProductEnquiryButton
                  productName={product.title}
                  label="Bulk / Retail Enquiry"
                  enquiryType="bulk"
                />
                <Link
                  href={`/products/${product.slug}`}
                  aria-label={`View Details for ${product.title}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#174D2A] hover:text-[#F47721] transition-colors"
                >
                  <span>View Details</span>
                  <span className="w-7 h-7 rounded-full bg-[#10291B] text-white flex items-center justify-center group-hover:bg-[#2E7D32] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </article>

          {/* BACK FACE (Iridescent Card Back inspired by Card #2 in reference) */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background:
                "linear-gradient(135deg, #F7F9F4 0%, #E7F2DF 40%, #F9EFE7 75%, #EEF4EC 100%)",
            }}
            className="absolute inset-0 rounded-[26px] border border-[#DCE3D6] shadow-[0_22px_50px_rgba(16,41,27,0.14)] p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-[#556157] mb-3">
                <span>
                  {product.title} · {numLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setFlipped(false)}
                  aria-label={`Flip ${product.title} card back to front`}
                  className="p-1 rounded-full bg-white/70 hover:bg-white text-[#174D2A] transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3 pb-3 border-b border-[#174D2A]/12">
                <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-white shrink-0">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-[#10291B]">
                    {product.title}
                  </h3>
                  <p className="text-xs text-[#556157] line-clamp-1">
                    {product.shortDescription}
                  </p>
                </div>
              </div>

              {product.confirmedVariants.length > 0 && (
                <div className="mt-4 space-y-2">
                  <ul className="space-y-2">
                    {product.confirmedVariants.slice(0, 4).map((v) => (
                      <li
                        key={v.name}
                        className="rounded-xl bg-white/70 backdrop-blur-xs border border-white px-3 py-2"
                      >
                        <p className="text-xs font-bold text-[#174D2A]">{v.name}</p>
                        <p className="text-[11px] text-[#556157] line-clamp-1">
                          {v.summary}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#174D2A]/12 flex items-center justify-between gap-2">
              <ProductEnquiryButton
                productName={product.title}
                label="Bulk / Retail Enquiry"
                enquiryType="bulk"
              />
              <Link
                href={`/products/${product.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white text-xs font-semibold px-4 py-2 transition-colors"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductsHangingGallery({
  products,
}: {
  products: ProductCategory[];
}) {
  const rows: ProductCategory[][] = [];
  for (let i = 0; i < products.length; i += 3) {
    rows.push(products.slice(i, i + 3));
  }

  return (
    <div className="space-y-14 lg:space-y-16">
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className="relative">
          {/* Catenary Hanging String across top of row on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 44"
            preserveAspectRatio="none"
            className="hidden lg:block w-full h-11 -mb-1 pointer-events-none"
          >
            <path
              d="M 40 4 Q 600 44 1160 4"
              fill="none"
              stroke="#9AA59C"
              strokeWidth="1.5"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-start">
            {row.map((product, colIdx) => (
              <HangingProductCard
                key={product.slug}
                product={product}
                index={rowIdx * 3 + colIdx}
                tiltClass={HANG_TILTS[colIdx % HANG_TILTS.length]}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
