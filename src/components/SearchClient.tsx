"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { searchSiteContent } from "@/lib/cms";

export function SearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") ?? "";
  const [input, setInput] = useState(initialQuery);

  const activeQuery = initialQuery || input;
  const results = useMemo(() => searchSiteContent(activeQuery), [activeQuery]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.replace(`/search?q=${encodeURIComponent(input.trim())}`);
  }

  const quickTags = [
    "Landscape Design",
    "Cocopeat",
    "Bio-fertilizers",
    "Fountain",
    "Irrigation",
    "Terrace Garden",
    "Organic Manures",
  ];

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#556157] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search services, organic manures, cocopeat, blogs..."
              aria-label="Search UNIGROW catalog and guides"
              className="w-full pl-11 pr-4 py-3 rounded-full border border-[#E1E8DC] bg-white text-sm text-[#242B25] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
          <button
            type="submit"
            className="px-7 py-3 rounded-full bg-[#174D2A] hover:bg-[#2E7D32] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Search
          </button>
        </div>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[#556157]">Popular topics:</span>
        {quickTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              setInput(tag);
              router.replace(`/search?q=${encodeURIComponent(tag)}`);
            }}
            className="px-3 py-1 rounded-full bg-white border border-[#E1E8DC] hover:border-[#2E7D32] text-xs font-medium text-[#174D2A] cursor-pointer"
          >
            {tag}
          </button>
        ))}
      </div>

      {activeQuery.trim() ? (
        <div className="space-y-4">
          <p className="text-sm text-[#556157]">
            Found <strong className="text-[#174D2A]">{results.length}</strong>{" "}
            {results.length === 1 ? "result" : "results"} for &ldquo;{activeQuery.trim()}&rdquo;
          </p>

          {results.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E1E8DC] p-8 text-center space-y-3">
              <p className="font-heading text-lg font-bold text-[#10291B]">
                No matching items found
              </p>
              <p className="text-sm text-[#556157]">
                Try searching with broader keywords like &ldquo;gardening&rdquo;,
                &ldquo;irrigation&rdquo;, &ldquo;cocopeat&rdquo;, or{" "}
                <Link href="/contact" className="text-[#174D2A] font-semibold underline">
                  contact our team directly
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((item) => (
                <Link
                  key={`${item.type}-${item.href}`}
                  href={item.href}
                  className="group rounded-2xl bg-white border border-[#E1E8DC] overflow-hidden hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-[#F7F9F4]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#10291B]/85 text-white text-[11px] font-semibold">
                      {item.type} · {item.badge}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h2 className="font-heading font-bold text-lg text-[#10291B] group-hover:text-[#174D2A]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#556157] line-clamp-2 flex-1">
                      {item.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#174D2A] group-hover:text-[#F47721]">
                      Open Page <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
