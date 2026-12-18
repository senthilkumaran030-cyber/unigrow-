"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/types/cms";
import { LucideIconMap } from "@/components/LucideIconMap";

const ICON_BADGE_COLORS = [
  "text-[#2E7D32]",
  "text-[#174D2A]",
  "text-[#0284C7]",
  "text-[#0D9488]",
  "text-[#F47721]",
  "text-[#65A30D]",
];

export function ServicesAccordionShowcase({
  services,
}: {
  services: ServiceItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(1); // Landscape Design / center-left active on load

  const activeService = services[activeIndex] ?? services[0];

  return (
    <div className="mt-10 lg:mt-12">
      {/* Desktop Horizontal Expanding Pill-Slice Accordion (matching reference screenshot) */}
      <div className="hidden md:flex items-stretch justify-center gap-3 lg:gap-4 h-[410px] lg:h-[440px] max-w-5xl mx-auto">
        {services.map((service, idx) => {
          const isActive = idx === activeIndex;
          const iconColor = ICON_BADGE_COLORS[idx % ICON_BADGE_COLORS.length];

          return (
            <div
              key={service.slug}
              onMouseEnter={() => setActiveIndex(idx)}
              className={`relative overflow-hidden transition-all duration-500 ease-out shadow-[0_18px_45px_rgba(16,41,27,0.12)] ${
                isActive
                  ? "flex-[5.5] rounded-[34px]"
                  : "flex-[0.72] min-w-[66px] max-w-[82px] rounded-full cursor-pointer hover:opacity-95"
              }`}
            >
              {isActive ? (
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative block w-full h-full"
                >
                  <Image
                    src={service.cardImage}
                    alt={service.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 60vw, 560px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1710]/88 via-[#0B1710]/20 to-transparent"
                  />

                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center shrink-0 ${iconColor}`}
                      >
                        <LucideIconMap name={service.iconName} className="w-5 h-5" />
                      </span>
                      <div className="min-w-0 text-white">
                        <h2 className="font-heading text-lg lg:text-xl font-bold leading-tight drop-shadow-xs truncate">
                          {service.title}
                        </h2>
                        <p className="mt-0.5 text-xs text-white/85 line-clamp-1 max-w-md">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>

                    <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-white group-hover:bg-[#F47721] flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Preview ${service.title}`}
                  className="relative block w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174D2A]"
                >
                  <Image
                    src={service.cardImage}
                    alt={service.title}
                    fill
                    sizes="90px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10"
                  />
                  <span
                    className={`absolute bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center ${iconColor}`}
                  >
                    <LucideIconMap name={service.iconName} className="w-4 h-4" />
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile Compact Expanded Showcase + Pill Selector Dots */}
      <div className="md:hidden space-y-4">
        <Link
          href={`/services/${activeService.slug}`}
          className="relative block aspect-[4/3] rounded-[28px] overflow-hidden shadow-lg"
        >
          <Image
            src={activeService.cardImage}
            alt={activeService.title}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1710]/90 via-[#0B1710]/25 to-transparent"
          />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 text-white">
            <span
              className={`w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 ${
                ICON_BADGE_COLORS[activeIndex % ICON_BADGE_COLORS.length]
              }`}
            >
              <LucideIconMap name={activeService.iconName} className="w-4 h-4" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-heading text-base font-bold truncate">
                {activeService.title}
              </h2>
              <p className="text-xs text-white/80 line-clamp-1">
                {activeService.shortDescription}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </div>
        </Link>

        <div className="flex items-center justify-center gap-2.5">
          {services.map((service, idx) => {
            const isActive = idx === activeIndex;
            const iconColor = ICON_BADGE_COLORS[idx % ICON_BADGE_COLORS.length];
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${service.title}`}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#174D2A] text-white border-[#174D2A] scale-110 shadow-sm"
                    : `bg-white border-[#E1E8DC] ${iconColor}`
                }`}
              >
                <LucideIconMap name={service.iconName} className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
