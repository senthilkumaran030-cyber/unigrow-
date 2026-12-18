"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import type { BlogCategory, BlogPost } from "@/types/cms";

const BLOG_CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "Landscaping",
  "Gardening",
  "Plant Care",
  "Irrigation",
  "Garden Maintenance",
  "Organic Fertilizers",
  "Horticulture",
  "Sustainable Gardening",
];

export function BlogCatalogClient({ posts }: { posts: BlogPost[] }) {
  const [selected, setSelected] = useState<"All" | BlogCategory>("All");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered =
    selected === "All" ? posts : posts.filter((p) => p.category === selected);

  const safeIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  // Compute 5 slots (-2, -1, 0, +1, +2) around activeIndex when multiple posts exist
  const slotOffsets =
    filtered.length >= 5
      ? [-2, -1, 0, 1, 2]
      : filtered.length >= 3
      ? [-1, 0, 1]
      : [0];

  return (
    <div className="space-y-14">
      {/* Upper Matte Sage-Forest Green Collection Showcase (matching reference) */}
      <div className="rounded-3xl bg-[#38533A] text-white px-4 sm:px-8 lg:px-10 py-10 lg:py-12 shadow-lg">
        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter articles by topic"
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {BLOG_CATEGORIES.map((category) => {
            const active = selected === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelected(category);
                  setActiveIndex(0);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-white text-[#10291B] shadow-xs"
                    : "bg-white/10 text-white/85 border border-white/15 hover:bg-white/20"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white/10 border border-white/15 p-10 text-center space-y-3 max-w-2xl mx-auto">
            <p className="font-heading text-lg font-bold text-white">
              Articles for &ldquo;{selected}&rdquo; Coming Soon
            </p>
            <p className="text-sm text-white/80">
              Explore our published guides across Gardening, Landscaping, Horticulture,
              Irrigation, Garden Maintenance, Organic Fertilizers, and Sustainable Gardening.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelected("All");
                setActiveIndex(0);
              }}
              className="px-5 py-2 rounded-full bg-[#78B83F] text-[#10291B] text-sm font-semibold cursor-pointer"
            >
              View All Articles
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Horizontal Collection Strip: Narrow Side Slices + Wide Center Featured Card */}
            <div className="flex items-stretch justify-center gap-2.5 sm:gap-3.5 h-[340px] sm:h-[390px] lg:h-[420px]">
              {slotOffsets.map((offset) => {
                const idx =
                  (safeIndex + offset + filtered.length) % filtered.length;
                const post = filtered[idx];
                const isCenter = offset === 0;
                const isOuter = Math.abs(offset) === 2;

                return (
                  <div
                    key={`${post.slug}-${offset}`}
                    className={`relative rounded-2xl overflow-hidden transition-all duration-500 ${
                      isCenter
                        ? "flex-[5] min-w-[260px] shadow-[0_24px_60px_rgba(0,0,0,0.4)] ring-1 ring-white/20"
                        : isOuter
                        ? "hidden lg:block flex-[0.65] opacity-70 hover:opacity-100 cursor-pointer"
                        : "hidden sm:block flex-[1.05] opacity-85 hover:opacity-100 cursor-pointer"
                    }`}
                  >
                    {isCenter ? (
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group relative block w-full h-full"
                      >
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          priority
                          sizes="(max-width: 768px) 100vw, 720px"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0B1710]/92 via-[#0B1710]/25 to-transparent"
                        />
                        <div className="absolute inset-x-5 sm:inset-x-7 bottom-5 sm:bottom-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                          <div className="space-y-1.5 max-w-xl">
                            <div className="flex items-center gap-2 text-xs text-[#78B83F] font-semibold">
                              <span>{post.category}</span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1 text-white/80">
                                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                {post.readTime}
                              </span>
                            </div>
                            <h2 className="font-heading text-xl sm:text-2xl lg:text-[26px] font-bold text-white leading-snug drop-shadow-xs">
                              {post.title}
                            </h2>
                            <p className="text-xs sm:text-sm text-white/80 line-clamp-1">
                              {post.excerpt}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white group-hover:bg-[#78B83F] text-[#10291B] text-xs font-semibold px-4 py-2 shrink-0 self-start sm:self-auto transition-colors">
                            <span>Read Article</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Select article: ${post.title}`}
                        className="relative block w-full h-full cursor-pointer"
                      >
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="180px"
                          className="object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
                        />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Centered Prev/Next Circular Buttons + Pagination Dots (matching reference bottom controls) */}
            {filtered.length > 1 && (
              <div className="flex flex-col items-center gap-3 pt-1">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (safeIndex - 1 + filtered.length) % filtered.length
                      )
                    }
                    aria-label="Previous article"
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((safeIndex + 1) % filtered.length)
                    }
                    aria-label="Next article"
                    className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5" aria-label="Article slides">
                  {filtered.map((post, idx) => (
                    <button
                      key={post.slug}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Jump to ${post.title}`}
                      className={`rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? "w-2.5 h-2.5 bg-white"
                          : "w-1.5 h-1.5 bg-white/35 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
