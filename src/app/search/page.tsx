import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/components/SearchClient";

export const metadata: Metadata = {
  title: "Search UNIGROW",
  description:
    "Search across UNIGROW Garden Shop & Landscapes services, horticultural products, project showcases, and gardening blog guides.",
};

export default function SearchPage() {
  return (
    <>
      <section className="bg-[#10291B] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#78B83F]">
            Site Search
          </p>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-bold">
            Find Services, Garden Products &amp; Guides
          </h1>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F7F9F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-2xl bg-white border border-[#E1E8DC] p-8 text-sm text-[#556157]">
                Loading search...
              </div>
            }
          >
            <SearchClient />
          </Suspense>
        </div>
      </section>
    </>
  );
}
