"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Leaf, Sprout, Users } from "lucide-react";

const WHEEL_SCENES = [
  {
    src: "/images/hero-garden.jpg",
    alt: "Luxury residential landscaped garden with green lawn, stone pathway, outdoor seating pergola, and warm garden lighting",
  },
  {
    src: "/images/service-landscape-design.jpg",
    alt: "Custom residential courtyard landscape with curved stone pathways and lawn",
  },
  {
    src: "/images/service-fountain.jpg",
    alt: "Outdoor natural stone tiered fountain and lotus garden pond",
  },
  {
    src: "/images/service-gardening.jpg",
    alt: "Vibrant residential garden flower beds and ornamental shrubs",
  },
  {
    src: "/images/service-irrigation.jpg",
    alt: "Efficient lawn sprinkler and garden irrigation system",
  },
  {
    src: "/images/project-courtyard.jpg",
    alt: "Serene courtyard garden with tropical palms and evening lighting",
  },
];

const TRUST_INDICATORS = [
  { icon: Compass, label: "Professional Landscaping Solutions" },
  { icon: Users, label: "Experienced Gardening Team" },
  { icon: Leaf, label: "Sustainable Green Practices" },
  { icon: Sprout, label: "Complete Garden Solutions" },
];

export function PalazzoHero() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Active plate sits at 180deg (9 o'clock — pointing directly toward the left editorial copy)
  const stepAngle = 360 / WHEEL_SCENES.length;
  const wheelRotation = -activeIndex * stepAngle;

  return (
    <section className="relative overflow-hidden bg-[#0E1E15] text-white">
      {/* Tactile dark background inspired by Palazzo's moody fabric canvas */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/images/foliage-dark-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1710]/96 via-[#10291B]/86 to-[#0E1E15]/88" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 72% 48%, rgba(244,119,33,0.08) 0%, rgba(120,184,63,0.08) 38%, transparent 70%)",
          }}
        />
      </div>

      {/* Main Palazzo Split + Cropped Giant Turntable Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:py-0 lg:min-h-[640px] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center w-full">
          {/* Left Editorial Column (100% original UNIGROW copy preserved) */}
          <div className="lg:col-span-6 lg:py-16 relative z-20 space-y-6">
            {/* Palazzo-style step indicator line paired with original eyebrow */}
            <div className="flex flex-wrap items-center gap-3.5">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-white/75">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
                <span>Landscaping · Gardening · Horticultural Solutions</span>
              </p>

              <div
                className="flex items-center gap-1.5"
                role="group"
                aria-label="Rotate garden showcase wheel"
              >
                {WHEEL_SCENES.map((scene, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={scene.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show garden view ${idx + 1}`}
                      aria-pressed={isActive}
                      className={`h-[2px] rounded-full transition-all cursor-pointer ${
                        isActive
                          ? "w-5 bg-[#F7F9F4]"
                          : "w-2.5 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* High-contrast Palazzo Editorial Serif Headline with italic phrase */}
            <h1
              style={{ fontFamily: "var(--font-editorial)" }}
              className="text-4xl sm:text-5xl lg:text-[62px] font-medium text-[#F7F9F4] leading-[1.03] tracking-[-0.015em]"
            >
              Transform Your Outdoor Space Into a{" "}
              <span className="italic font-normal text-[#78B83F]">
                Beautiful Green Paradise
              </span>
            </h1>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-md">
              From creative landscape design to professional garden development and
              maintenance, UNIGROW brings your dream garden to life with sustainable
              gardening solutions and expert care.
            </p>

            {/* Palazzo-inspired refined CTA row */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F9F4] hover:bg-[#78B83F] text-[#10291B] font-semibold text-sm px-6 py-3 shadow-md transition-colors"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 hover:border-white bg-transparent hover:bg-white/10 text-white font-medium text-sm px-6 py-3 transition-colors"
              >
                <span>Explore Our Services</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Mobile Clean Medallion + Desktop Giant Cropped Turntable */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:h-[640px]">
            {/* Mobile / Tablet Responsive Showcase (clean circular stage) */}
            <div className="lg:hidden relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full p-4 bg-[#17271E] ring-1 ring-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.65)]">
              <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-[#F7F9F4]/25">
                <Image
                  src={WHEEL_SCENES[activeIndex].src}
                  alt={WHEEL_SCENES[activeIndex].alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, 360px"
                  className="object-cover transition-all duration-500"
                />
              </div>
            </div>

            {/* Desktop Palazzo Giant Concentric Turntable bleeding off the right edge */}
            <div
              className="hidden lg:block relative w-[860px] h-[860px] translate-x-[230px] shrink-0 select-none"
              aria-label="Interactive garden showcase wheel"
            >
              <div
                className="relative w-full h-full rounded-full transition-transform duration-700 ease-out shadow-[-30px_20px_90px_rgba(0,0,0,0.75)] ring-1 ring-white/15"
                style={{
                  transform: `rotate(${wheelRotation}deg)`,
                  backgroundColor: "#1E261E",
                  backgroundImage:
                    "repeating-radial-gradient(circle at center, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, rgba(0,0,0,0.22) 2px, rgba(0,0,0,0.22) 12px), radial-gradient(circle at 28% 45%, rgba(120,184,63,0.14) 0%, rgba(23,77,42,0.45) 42%, #131B15 80%)",
                }}
              >
                {/* Center Hub Ring (matching Palazzo's recessed brass/earth ring) */}
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border-[5px] border-[#8D7B56]/45 bg-[#121914] shadow-inner"
                />

                {/* 6 Circular Plate Discs arranged around the outer rim */}
                {WHEEL_SCENES.map((scene, idx) => {
                  // Angle 180deg puts idx=0 at 9 o'clock (pointing left toward the headline)
                  const angleDeg = 180 + idx * stepAngle;
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const radiusPct = 35.5;
                  const leftPct = (50 + radiusPct * Math.cos(angleRad)).toFixed(2);
                  const topPct = (50 + radiusPct * Math.sin(angleRad)).toFixed(2);
                  const isActive = idx === activeIndex;

                  return (
                    <button
                      key={scene.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Focus ${scene.alt}`}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        transform: `translate(-50%, -50%) rotate(${Math.round(-wheelRotation)}deg)`,
                      }}
                      className={`group absolute rounded-full overflow-hidden transition-all duration-700 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#78B83F] ${
                        isActive
                          ? "w-[295px] h-[295px] z-20 ring-[10px] ring-[#F7F9F4]/90 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
                          : "w-[215px] h-[215px] z-10 ring-[8px] ring-[#D6D9CE]/80 opacity-85 hover:opacity-100 hover:scale-105 shadow-[0_18px_45px_rgba(0,0,0,0.6)]"
                      }`}
                    >
                      <Image
                        src={scene.src}
                        alt={scene.alt}
                        fill
                        priority={idx === 0}
                        sizes="300px"
                        className="object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-full ring-1 ring-inset ${
                          isActive ? "ring-black/15" : "ring-black/25"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip (preserving all 4 exact trust indicators) */}
      <div className="relative z-20 border-t border-white/12 bg-[#0B1710]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            {TRUST_INDICATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="py-4 sm:py-5 px-2 sm:px-4 lg:px-6 flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-full bg-white/6 border border-white/15 text-[#78B83F] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-white/90 leading-snug">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
